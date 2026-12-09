# P05-S01 - Purchase order Drafts, issue and cancellation

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-07 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_05_Purchasing_and_Receiving/P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md\
> Phase: P05 - Purchasing and receiving\
> Milestone(s): M2 - Purchase to receipt\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Deliver real private purchase Draft create/complete replacement/list/detail UI and API, reviewed expected-only issue, and eligible wholly unreceived cancellation. Preserve original line identity and commercial snapshots, integrate actual source/eligibility/currency controls, and qualify the first real public K action's accepted lookup/marker/outcome recovery before its browser form can submit.

Use the existing P04 accepted coordinator/runner/operation evidence/client outcome owner. S01 does not create a temporary purchasing engine or expose opening as a browser action. Its actual normal issue/cancel results replace P04's controlled shared public transport fixtures as evidence for these real purchasing consumers.

The central P05-S01 allowance is **2 / 3 / 3 effort days** (low/base/high), reference **D038–D040**. P05 overall is 5 / 7 / 8, D038–D044; S02 is 3 / 4 / 5, D041–D044. These are planning assumptions, not calendar dates, measured capacity, fixed task durations or acceptance waivers. Reforecast centrally if necessary; twelve scoped tasks do not imply twelve independent owners or concurrency.

Required observable sprint outcomes:

- One exact PO storage/input/query/DTO boundary and real ordinary valid Draft services with stable line identity/select-retain snapshots and no stock/incoming/posting effect.
- Real issued source with frozen facts, expected quantity and permanent currency provenance; valid Draft/Issued cancellation with retained history, zero expected supply and no physical effect.
- Actual current-authorized PO list/detail/incoming/dependency/source-read integration and safe accepted public source lookup/history/replay on the same P04 core.
- Real source/Draft pages and deliberate issue/cancel review with minimal marker before Fetch, frozen in-memory intent, truthful accepted/unknown/refresh feedback and access epochs.
- Independent required current API/schema/replica/fault/race/recovery/browser/keyboard/NVDA/style/privacy checks with sanitized actual evidence.
- Exact actual issued-source/API/control/lookup/client handoff to S02, with all receipt/closure/global/host/restore obligations explicit and unqualified.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Exact contracts, PO model and current source reads | Canonical bounded six-state schema understood; real normal producers here create Draft/Issued/Cancelled only; exact DTO/list/source/incoming/dependency readers | FR-PUR-001/004 contribution; D29 section 8.1; D30 sections 4–6/9 |
| Ordinary valid Draft create/replace | Complete 1–100 distinct product lines, supplier/address/one warehouse/date/currency/cost, deliberate select/retain/refresh, stable IDs and metadata assignments | FR-PUR-001; BR-003/004/005/006/020/024 |
| Issue and wholly unreceived cancel | Exact keyed source CAS/stamps/history/lock/expectation, accepted identity/replay, no physical effects | FR-PUR-002/005; BR-002/008/021/023/025 |
| Actual API/UI/security/recovery | Both private plans, source binding/CSRF/scope/demo denial, real first K normal API/lookup/storage/frozen intent/outcome lifetime before dispatch enablement | SG-04; AS-005 scoped; AS-010 scoped; AS-017-C05/C07–C10 |
| Current verification/records and handoff | Required current source/evidence/controls/real replica/browser/AT/read/consumer assertions and exact next action | P05 current VERIFY/EXIT contributions; D34; D37 section 14 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Partial/final receiving, bin placements, receipt history/queue and full reasoned remainder closure | Required S02 normal implementation, including real actual post-receipt cancel rejection, receipt/cancel/close races and receipt-specific lookup/markers | [P05-S02 planned](P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md); no fake endpoints or accepted receipt/partial rows here |
| Full FR-PUR-004 / AS-001 / AS-002 / AS-005 global completion | S01 provides current PO detail, issue/unreceived cancel and real lifecycle recovery contribution only | Complete receiving S02, shipment/count P06–P09 and integrated P12 remain required |
| Complete reports/CSV/sample/public/landing/billing delivery | Source facts/interfaces now; full P10 reporting and P11 normal-service seed/public projection/capture/plan delivery later | C32-01 owning report correction before affected P10; no sibling update in current authoring |
| Actual host/native extension/provider/failover/backup/restore/release certification | Required current local API/replica/browser/AT checks cannot defer; actual host/recovery qualification remains P13 | D35/D36; local restart is not restore/election/native evidence |
| Extra product scope or operational authority | No approvals hierarchy/supplier portal/email/returns/accounting/invoice/tax/freight/multicurrency/over-receipt/reopen, generic stock writer or public test/seed/reset action | POC roadmap/AGENTS; no branch/commit/push/deploy/provider/subagent action added |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| [Parent P05](00_Phase_Plan.md) sections 3–9/12; master section 7.6; schedule P05-S01 and SG-04 | Exact S01/S02 scope, actual producer entry, first real public K safety and downstream handoff | All tasks; no reverse S02-success dependency |
| [D18 purchasing](../../18_Purchase_Orders_and_Partial_Receiving_Spec.md) sections 3–5/8.1/8.3/9–13 | Valid Draft fields/line/snapshot semantics, issue, eligible unreceived cancellation and current reads/UI | T002–T010; D29–D31 resolve older forward references |
| [D29 data](../../29_Data_Model_Spec.md) sections 2–4/6/8.1/13/15–18; [D30 API](../../30_API_Contract_Spec.md) sections 2–6/9/13/14/17 | Exact raw fields/constraints/identity/reference/query/select-retain/DTO/status/error/action/key/result contracts | T002–T007/T009/T011; no invented source state or JSON shape |
| [D31 consistency](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) sections 4–7/9.1/14–18 | Genuine shared controls, sequential same-session mutation, original-intent accepted lookup/recheck/reconfirmation and bounded uncertainty | T003–T007/T009/T011; same P04 implementation |
| [D12 workspace](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13 isolation](../../13_Security_Privacy_and_Workspace_Isolation.md), [D14 products](../../14_Product_Catalog_Spec.md), [D15 contacts](../../15_Suppliers_and_Customers_Spec.md), [D16 locations](../../16_Warehouses_and_Bins_Spec.md) | Current owner/workspace/session/currency and trusted scoped selection/unit-use/snapshots/archive/dependency controls | T001–T009; suppliers remain business records, not app users |
| [D17 inventory](../../17_Inventory_Balances_Movements_and_Audit_Spec.md), [D23 reports](../../23_Dashboard_Reports_and_CSV_Export_Spec.md) | Incoming positive source predicates, physical separation and recorded/current reader integration | T004–T011 current consumers; complete report/CSV P10 |
| [D07 state](../../07_State_Management_Architecture.md), [D08 UX](../../08_UI_UX_Guidelines.md), [D26 tokens](../../26_Design_Tokens.md), [D27 components](../../27_Shared_Component_Spec.md), [D28 routes](../../28_Web_Routes_Screens_and_Form_Behavior.md) sections 3–6/10 | Dirty/revision/select-retain/local identity, exact source routes/shared feedback/markers/scoped outcome/recovery/current accessibility | T008–T010; no new operations/opening or future receiving stub route |
| [D04 structure](../../04_Project_Structure.md) sections 4–6, [D33 standards](../../33_Development_and_Agent_Coding_Standards.md), [D34 testing](../../34_Testing_Strategy_and_Test_Data.md) sections 4/7–11/13/16–18 | Canonical owners, actual scripts and independent real current schema/API/replica/race/recovery/browser/AT assertions | T001–T012; planned paths are not existing tooling |
| [D35 environment](../../35_Deployment_and_Environment_Standards.md), [D36 operations](../../36_Monitoring_Backup_and_Recovery.md), [Evidence guide](../Evidence/README.md), [D37 traceability](../../37_Requirements_Traceability_Matrix.md) section 14 | Owned targets/late settlement, safe actual evidence/context and exact forward-reverse assertion/record handoff | T001/T007/T010–T012; no host/backup/restore run by authoring |

Use the central P05-S01 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-PUR-001; BR-003/004/005/006; AS-009-C01/C05; AS-015-C04/C05/C06; AS-017-C05 | Primary valid Draft save/UI and supporting exact scalar/unit/data/snapshot behavior | T002/T003/T008/T011 local AC/VERIFY rows | SO and posted receipt/shipment historical consumers remain their normal owners; full global money/currency suite not completed here |
| FR-PUR-002; BR-002/005; AS-001-C01 | Primary real issue PO100/open100 with H/R/A0, no movement and exact source/lock evidence | T004/T005/T007/T009/T011 local AC/VERIFY | Full receive-to-ship-to-count AS-001 remains S02/P06–P09/P12; reports P10 |
| FR-PUR-005; BR-008; AS-002-C06 cancellation contribution | Primary Draft/Issued wholly unreceived cancellation, preserved source origin/facts, zero incoming/no physical effect | T006/T007/T009/T011 local AC/VERIFY | S02 owns actual received/partial cancel denial, first receipt/cancel race and closure branch; family AS-002 not globally passed |
| FR-PUR-004; BR-019; NFR-017; AS-017-C05 | Basic PO list/detail/source/incoming/dependency read contribution, exact historical-versus-current facts | T002/T004/T008/T011 local AC/VERIFY | S02 completes receivable/receipt history/placement/progress routes and P10 full metrics/reporting |
| BR-020/021/022/024/025; NFR-001/002/003/004/005/012; AS-009-C06; AS-010-C01/C05/C06 | Actual current source/schema/controls/atomicity/identity/foreign-family/security/plan/demo qualification | T001–T007/T009–T011 local AC/VERIFY | Normal receipt/closure/other source/plan/sample-public/native/host/restore branches remain unqualified |
| BR-023; NFR-007/008/014; AS-005-C02–C08; AS-017-C07/C08 | Real lifecycle source lookup/replay/marker/response-loss/accepted-refresh/dirty/epoch/no-queue contribution | T005–T011 local AC/VERIFY; SG-04 | AS-005-C01 specifically needs actual receipt and shipment later; source-specific receive/close adapters need their own qualification before dispatch |
| NFR-006/018; AS-017-C09/C10; AS-018-C07 | Required current browser/keyboard/NVDA/style and actual source/check/evidence/record handoff | T010–T012 local AC/VERIFY | Every remaining screen/global acceptance/host/release association remains open until actual owner qualifies it |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.


### 3.1 Exact current action, source and physical boundaries

The following locates the owning D29/D30/D31 contracts; it does not create another schema or action classifier.

| Current surface | Exact contract and result | Required unchanged/no-effect boundary |
| --- | --- | --- |
| GET /api/v1/purchase-orders and /:id | Exact POQuery/POListRow and scoped PO DTO; D30 methods/headers/metadata/observation | No GET materialization or invented stock/progress; current read failures are not zero |
| POST /api/v1/purchase-orders | Ordinary private protected POCreate, new/select identities, 201 PO and Location/meta.assignments under D30 | Non-K; Idempotency-Key forbidden; no incoming/physical effect/accepted-operation journal or newly established posting lock |
| PATCH /api/v1/purchase-orders/:id | Ordinary complete PODraftReplace plus original expectedRevision, Draft-only; exact retain/select/new row variants | No invalid partial autosave/status/progress patch; fresh unchanged edit has changed=false/material revision rules, stale still conflicts |
| POST /api/v1/purchase-orders/:id/issue | K(purchase.issue), exact Expected body, 200 AcceptedOperation | Freeze saved facts; expected-only source transition/stamp/lock; no balance/receipt/reservation/movement effect |
| POST /api/v1/purchase-orders/:id/cancel | K(purchase.cancel), exact Expected body, 200 AcceptedOperation | Whole entirely unreceived Draft/Issued source only; preserve nullable issued origin/original facts and existing unit/currency lock, zero incoming/no physical effect |
| POST /api/v1/operations/lookup and GET /operations/:operationId | Existing exact current-authorized PO-bound LookupResult/OperationHistory on the same P04 owner | No Idempotency-Key on lookup, key in URL, raw payload/digest leak, new-command state/revision/Pro gate on accepted history or absence-based no-effect oracle |

Persisted PO statuses remain draft/issued/partiallyReceived/received/cancelled/closed. D28 URL slug partially-received maps deliberately to D30 partiallyReceived. This sprint's normal source producers only reach Draft, Issued and Cancelled. Model/guard/query/type coverage of later states does not authorize fabricating positive committed partial/received/closed sources, receipts or accepted operations. S02 creates those through normal receipt/closure services and earns their actual source/API/race/effect checks.

One complete valid Draft has an active scoped supplier, one active receiving warehouse, required date-only expectedDate (past allowed), reviewed configured currency, and 1–100 distinct product lines. Positive whole ordered quantities and nonnegative exact minor-unit costs use D29 limits/checked bigint/Long arithmetic; deliberate zero differs from blank, no float/round/clamp. Stable line IDs survive reordering and same-product edits; replacement product uses a new identity, removed IDs cannot be recycled. D30 clientKey correlation and meta.assignments are not durable idempotency keys. Current product defaults may initialize new selection, never reprice dirty/saved values; saved 1250 stays1250 when the default becomes1500.

Retain preserves only an already saved unchanged same-source snapshot/address while applicable current eligibility remains enforced. Explicit new/refresh selection uses reviewed master revision/address identity. Supplier change cannot hide retained old address context. Issue freezes saved supplier/address/product/warehouse/date/quantity/cost/currency facts; current master metadata revision changes alone do not force undisclosed snapshot replacement. Future receipt must inherit this same frozen source.

Remaining=ordered−received−closedRemainder. Open receivable/incoming is positive remaining only in issued/partiallyReceived; Draft/Cancelled/Received/Closed contribute zero. Do not force original ordered=received+closed+open in Draft/Cancelled history, turn cancellation into closed quantity, sum unlike product units, or infer progress from one receipt page. Purchase owns source facts; inventory owns canonical physical state; reporting composes narrow authoritative readers.

### 3.2 Actual safety order and first public consumer gate

Every ordinary business mutation acquires D31 genuine current user→workspace and applicable currency/ordered old+retained+removed+new master controls, with the nonoptional same business-client session and sequential repositories. Product use is monotonic from persisted reference; grouped lock work must not stale its own reviewed input. Draft monetary-data admission already blocks a later effective currency change even before permanent currencyLock, and catalog products already carry monetary defaults. Use actual legal settings/source orderings; do not invent a currency-free product or a winning currency edit that merely relabels saved old-currency amounts.

K commands additionally use identity (workspaceId,action,operationKey), exact canonical V1 input/source digest, accepted-only immutable record and source-action constraints. Source belongs in semantic input, not another uniqueness partition. purchase.issue/cancel are protected source actions under the exact partial index; purchase.receive is deliberately excluded for legitimate later repeated receipts. No pending claim, TTL, raw input/response/after-balances, sequence ledger, generic audit collection or alternate runner is introduced.

Current auth/security/strict ingress/scoped source precedes majority accepted preflight; matching original accepted identity precedes today's new-action state/revision/master gates. Mandatory in-transaction accepted recheck follows genuine user/workspace controls. A hit aborts provisional fences and requires fresh current-authorized primary-majority reconfirmation; missing/unavailable evidence stays unresolved. Matching replay commits no new controls or source effects. Actual D31 Core transaction options, shared body/commit budgets, same-session commit-only retry after ambiguity and tracked late-command/resource settlement remain unchanged. Timeout, abort, endSession, NoSuchTransaction, process death and absent lookup do not prove original no effect.

T005/T006/T007 implement and qualify real normal source/API/accepted lookup. T009 develops and tests its real browser consumer within owned composition before enabling form dispatch; that action gate does not require its own future PASS before permitting the test which earns it. Both issue and cancellation are **public K** despite being nonphysical and require the exact minimal pre-dispatch marker. P04's earlier controlled transport/component evidence cannot replace this sprint's actual normal-source/API/lookup/storage/outcome qualification. No public opening action, production test endpoint, /app/operations or /app/opening workaround is added.

The exact minimal marker lives in sessionStorage stockroom.operations.v1 with version/principal/workspace/PublicAction/source/key/submittedAt/nullable operationId only. Twenty unresolved markers per tab and 2KiB UTF-8 each are hard D30 bounds. Full/corrupt/unavailable storage blocks a required new dispatch, not safe existing-result/source/history inspection. No payload/cost/quantity/reason/address/DTO/token/digest persistence, aged/foreign eviction, hidden fallback or separate queue. Current server-resolved access, never a stored ID/key, authorizes reading/reconciling matching markers.

Freeze exact original reviewed body/source/key/current epoch in memory above route/dialog; no expectedRevision rebase after refetch. Mutation retry:false/networkMode:'always', pre-dispatch connectivity guard and duplicate local target/action rejection prevent an offline/resume/reconnect queue. Known local not-sent differs from possible-dispatch unknown. Known acceptance is recorded before invalidation and remains accepted if view refresh fails; its historical result is separate from current complete source DTO.

Recovery performs at most four automatic **read-only** inspections after 1/2/4/8 seconds, honoring Retry-After and stopping under exact D30/D31 rules; exhaustion remains unresolved, deliberate recheck is another bounded read sequence. Later401/403/422/stale/rolledBack/notAdmitted concerns that attempt, not an earlier unknown intent. Explicit replay needs the exact surviving original in-memory input/key/source plus current security. Reload/payload loss permits authorized result/source/history/operator inspection with replay disabled and explanation; no reconstruction from marker/current form/source.

Closing a view/dialog or aborting Fetch is not business cancellation or a server rollback. Keep reachable Close view/Escape, one live announcement, persistent status/links and separate refresh feedback. Access retirement clears ordinary private forms/query/tokens and hides original unresolved minimal markers; every delayed cache/DTO/toast/navigation effect obeys its originating epoch. Ordinary non-K Draft create/save has its own inspection/uncertainty rules and cannot inherit posting replay, a K marker or deduplication by matching supplier/date/lines.

### 3.3 Independent current oracles and exact later obligations

| Current real scenario | Independent expected source / physical outcome | Required remaining owner |
| --- | --- | --- |
| No-opening normal Draft PO100 | draft, ordered100/received0/closed0/open0, H0/R0/A0, no receipt/movement/accepted K | T003/T008; not a saved invalid/incomplete autosave |
| Issue that valid source | issued, ordered100/received0/closed0/open100, H0/R0/A0, exact issued stamp/lock/accepted result and no movement | T005/T007/T009; AS-001-C01 current real contribution |
| Independent valid unreceived Draft cancel | cancelled, nullable issued remains null, original ordered facts/open0, no physical effect | T006/T007/T009; AS-002-C06 cancel contribution |
| Independent valid unreceived Issued cancel | cancelled, original issued stamp retained, ordered100/received0/closed0/open0, no physical effect or currency lock reset | T006/T007/T009; not closure of an unreceived order |
| Original accepted issue replay after legal cancellation/master metadata change | Original recorded issued result, current PO separately cancelled; no new source/control/lock/physical effect | T005–T009 actual original-key/API/lookup/current source proof |
| Normal receipt60, invalid41/valid40, partial close40 and receipt/cancel/close contention | Actual normal receipt source, placements, movements, progress and closure/race proof required | S02; guard policy/query/typed current proof is not an actual partial/received source scenario |
| Complete no-opening proposal scenario | issue100→receive60→reserve/pick/ship30→close40→count29; final H29/R0/A29/open0 and exactly +60/−30/−1 | S02/P06–P09/P12 actual full integration; S01 does not claim H30 closure or final H29 |
| Full D32 sample and actual host/recovery | Full 34 accepted/30 movement normal-service sample and separate real target/custody/restore/lost-tail procedures | P11/P12/P13; local source tests/restart are not public sample or restore acceptance |

Current real source/list/new/detail/edit and issue/cancel screens use exact D28 routes, actual API and current D34 browser/AT matrix. Receipt queue/history/detail/receive placement and closure are not success stubs or fabricated empty history in S01. The receiving sprint must implement and qualify its actual consumers on the exact source/stock/lookup/recovery interface handed off here.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Repository inspected 2026-12-07 (Asia/Calcutta) | 71 existing non-.git documentation/proposal/supporting files; master has no commits/HEAD; prior files staged and MASTER_EXECUTION_PROMPT.md untracked | Preserve index and all unrelated staged/untracked contents. Add only requested sprint; no commit/branch reset |
| P05 planning state | Parent phase exists with both planned sprint locators, current gates/checks NOT RUN; this sprint and S02 absent at inspection | This file defines T001–T012 only. Existing parent/index/traceability snapshots remain unchanged by current one-file request |
| Actual producer/task evidence | P00–P04 phase/sprint task plans exist, including P04-S02 T001–T014; no application/runtime evidence observed | Inspect usable actual producer capability and safe first-K path before implementation; planned predecessor does not prove readiness |
| Application/tooling/targets | No application manifests/lockfiles/source/tests or established owned replica/browser/AT/deployed target observed | Every implementation/test path/procedure here is planned. No application build/test, database/browser/provider or operational action performed |
| Authoring contract review | Existing source specifications/template/proposal/tree read in this chat, unchanged hashes compared with inspected baseline; current phase/template/root instructions inspected | Use existing selected contracts; no versions/providers/security configuration newly selected and no extra document created |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P05-S01-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P05-S01-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P05-S01-ENTRY-003 | Actual safe shared coordinator/runner/constraints/source lookup/client recovery consumable | Actual P04-S02 handoff and current P04/P02 interfaces; parent P05-ENTRY-003; SG-04 | NONE RECORDED | NOT RUN | T001 verifies actual source/context/evidence and missing capability, no temporary engine |
| P05-S01-ENTRY-004 | Actual supplier/address and product/warehouse/current session/currency/master-use/dependency interfaces consumable | Actual P03-S02 plus consumed P02/P03 capabilities; parent P05-ENTRY-004 | NONE RECORDED | NOT RUN | Verify only required source interface; no future receipt source prerequisite |
| P05-S01-ENTRY-005 | Independently owned safe mutation/verification context established before writes | D34 section 4/D35; actual harness/resource/target/worker/cleanup descriptors | NONE RECORDED | NOT RUN | Establish exact target authority; never private/deployed fallback |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P04-S02 + P03-S02 hard prerequisite | Entry | Actual producer handoffs -> T001–T009 | Real accepted core/recovery and scoped supplier/master/control contracts | NOT RUN; NONE RECORDED | Inspect actual source/evidence; authored predecessor only is insufficient |
| Draft source admission | Before action | T002 + actual controls -> T003 | Exact complete input/select-retain/identity/arithmetic/current authority and genuine user/workspace/currency/master mutation | NOT RUN; NONE RECORDED | Ordinary non-K service; no key/journal/autoreplay promise |
| Real source consumers | Entry to consuming task | T003/T004 -> T005/T006/T007 | Actual valid Draft/source-read interfaces and source state/revision/control contract | NOT RUN; NONE RECORDED | Create through normal service; no fake issued or accepted public row |
| SG-04 / P05-GATE-003 | Before enabling first issue/cancel form dispatch | Actual T005/T006/T007/T008 + T009 -> actual forms | Real source/API/accepted lookup/replay/minimal marker/frozen intent/epoch/error/outcome qualified before enablement | NOT RUN; NONE RECORDED | Develop and test within owned composition to earn gate; no self-cycle requiring future PASS before starting test |
| Current full browser/AT and integrations | Exit | T010/T011 -> T012/sprint | All required current lanes/checks pass with actual scoped evidence, no hidden later safety dependency | NOT RUN; NONE RECORDED | Current FAIL/NOT RUN remains open; do not defer blanket proof to P12 |
| S02 issued-source handoff | Downstream | Actual T012 -> [planned S02](P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md), atomic association UNBOUND | Real issued frozen PO/source/progress/currency and current stock/control/lookup/client interfaces | NOT RUN; NONE RECORDED | Qualify actual receive/close normal source/effect/marker/API/UI before those forms dispatch |
| M2 / P05 completion | Exit/downstream | Actual S01 + S02 -> parent phase/M2 | Both full sprint scopes and all current phase gates/evidence/traceability/records agree | NOT RUN; NONE RECORDED | S01 alone does not finish phase/milestone/global acceptance |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P05-S01-T001](#p05-s01-t001) | Verify actual producer readiness, instructions and owned execution context | Actual P04-S02/P03-S02 and current owned context | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 gates |
| [P05-S01-T002](#p05-s01-t002) | Implement exact purchase contracts, model constraints and DTO mappings | P05-S01-T001 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 gates |
| [P05-S01-T003](#p05-s01-t003) | Implement atomic non-keyed valid Draft creation and complete replacement | P05-S01-T002 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 gates |
| [P05-S01-T004](#p05-s01-t004) | Implement scoped PO reads and narrow source, incoming and dependency interfaces | P05-S01-T002, P05-S01-T003 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 gates |
| [P05-S01-T005](#p05-s01-t005) | Implement real keyed expected-only PO issue and accepted source lookup | P05-S01-T002, P05-S01-T003, P05-S01-T004 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 gates |
| [P05-S01-T006](#p05-s01-t006) | Implement real keyed whole unreceived cancellation and dependency release | P05-S01-T002, P05-S01-T003, P05-S01-T004, P05-S01-T005 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 gates |
| [P05-S01-T007](#p05-s01-t007) | Qualify actual server source, atomicity, identity and current producer races | P05-S01-T002, P05-S01-T003, P05-S01-T004, P05-S01-T005, P05-S01-T006 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 gates |
| [P05-S01-T008](#p05-s01-t008) | Deliver actual purchase list, recorded detail and stable Draft forms | P05-S01-T002, P05-S01-T003, P05-S01-T004, P05-S01-T007 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 gates |
| [P05-S01-T009](#p05-s01-t009) | Integrate and qualify real issue/cancel review, markers and outcome recovery before dispatch | P05-S01-T005, P05-S01-T006, P05-S01-T007, P05-S01-T008 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 gates |
| [P05-S01-T010](#p05-s01-t010) | Qualify current purchasing screens, keyboard, accessibility and access lifetimes | P05-S01-T008, P05-S01-T009 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 gates |
| [P05-S01-T011](#p05-s01-t011) | Run affected integration checks and audit current-to-S02 consumer readiness | P05-S01-T002, P05-S01-T003, P05-S01-T004, P05-S01-T005, P05-S01-T006, P05-S01-T007, P05-S01-T008, P05-S01-T009, P05-S01-T010 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 gates |
| [P05-S01-T012](#p05-s01-t012) | Reconcile sprint records and hand off exact issued-source capability | P05-S01-T001, P05-S01-T002, P05-S01-T003, P05-S01-T004, P05-S01-T005, P05-S01-T006, P05-S01-T007, P05-S01-T008, P05-S01-T009, P05-S01-T010, P05-S01-T011 | Unassigned / NOT STARTED | Exact current records and S02 handoff |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P05-S01-T001

**Verify actual producer readiness, instructions and owned execution context**

- [ ] P05-S01-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Establish the real P03/P04/P02 contracts, safe target and remaining implementation before consuming them for purchasing; documentation authoring is not starting an implementation session.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify actual producer readiness, instructions and owned execution context | Establish the real P03/P04/P02 contracts, safe target and remaining implementation before consuming them for purchasing; documentation authoring is not starting an implementation session. | FR-PUR-001/002/005; NFR-005/012/018; AS-018-C07; SG-04 |
| Receiving/downstream boundary | T002 onward consume actual verified capability. Missing current prerequisites remain explicit; no P05 runtime result or assigned implementer exists yet. | P05 sections 3/6/8/9/12; D29–D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-001/002/005; NFR-005/012/018; AS-018-C07; SG-04 | P05 sections 4/6; master section 7.6; schedule P05-S01; protocol; D34 section 4; D35 | Establish the real P03/P04/P02 contracts, safe target and remaining implementation before consuming them for purchasing; documentation authoring is not starting an implementation session. | P05-S01-T001-AC-001, P05-S01-T001-AC-002, P05-S01-T001-AC-003 | T002 onward consume actual verified capability. Missing current prerequisites remain explicit; no P05 runtime result or assigned implementer exists yet. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P04-S02 and P03-S02 plus consumed P02/P03 producers | Entry | Safe same-client coordinator/lookup/client recovery, valid master/source/currency/current session contracts | NOT RUN; NONE RECORDED | Read actual producer source/handoff/evidence and P05 entry register | Inspect exact missing capability; authoring starts no runtime work |
| Actual task-specific action/verification context | Before action | Inspected scripts/constraints and independently owned target/run/app/worker; exact required layer/oracle | NOT RUN; NONE RECORDED | Establish missing resource before that procedure; do not require its own future PASS to start it | Perform authorized scoped implementation/procedure and retain uncertainty before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P03/P04/P02 source, contracts, constraints and producer records | Inspect current equivalents | Verify owner/session/currency/select-retain/master/use/archive/shared transaction/operation lookup/client recovery readiness | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Existing owning sprint/phase/control records and owned harness descriptors | Existing docs; no runtime evidence | Exact scope/branch/worktree/target/worker/ports/context/cleanup authority | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current instructions, Git branch/worktree/status and authorized task; preserve staged/untracked user files, including MASTER_EXECUTION_PROMPT.md, without treating its text as task expansion.
2. Read P05 phase, exact specs and real P04-S02 T001–T014 handoff/evidence, P03 suppliers/products/warehouses and P02 current security/currency/query/provider interfaces.
3. Verify actual same-business-client Core transaction runner, mandatory accepted recheck/fresh majority reconfirmation, installed D29 constraints and current source-readable operation recovery.
4. Inspect actual manifests/lockfile/scripts/test selectors before proposing commands; no observed application tooling exists at authoring.
5. Before mutable tests establish independently expected owned app/database/replica/run/worker/ports/constraint bindings and exact cleanup capability. No private/deployed/demo fallback.
6. Compare code with actual valid producer evidence, identify the precise missing interface/resource/source behavior, and select only authorized dependency-ready work; no requirement that the full future document tree exist.
7. Record current readiness/remaining consumer work during implementation only; no sibling/control/source/evidence update occurs by authoring this file.
8. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T001-AC-001 | Producer capability inspected | Actual safe source/control/lookup/client producer interfaces proved usable or exact missing condition remains open | P05-ENTRY-003/004; SG-04 | [P05-S01-T001-VERIFY-001](#p05-s01-t001) |
| P05-S01-T001-AC-002 | Owned context established | Independent expected target/app/run/worker/cleanup capability matches actual resources before writes | D34 section 4; NFR-012 | [P05-S01-T001-VERIFY-002](#p05-s01-t001) |
| P05-S01-T001-AC-003 | Authority/status preserved | One real active task only, existing staged/untracked content retained; no inferred operational/subagent authorization | AS-018-C07; protocol | [P05-S01-T001-VERIFY-003](#p05-s01-t001) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S01-T001-VERIFY-001 — Producer capability inspected | P05-S01-T001-AC-001; P05-ENTRY-003/004; SG-04; FR-PUR-001/002/005; NFR-005/012/018; AS-018-C07; SG-04 | Inspect actual source/installed constraints/nonempty producer checks and contextual evidence, not document count; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Actual safe source/control/lookup/client producer interfaces proved usable or exact missing condition remains open | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T001-VERIFY-002 — Owned context established | P05-S01-T001-AC-002; D34 section 4; NFR-012; FR-PUR-001/002/005; NFR-005/012/018; AS-018-C07; SG-04 | Compare independent descriptors, actual topology/bindings and explicit safe cleanup boundaries; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Independent expected target/app/run/worker/cleanup capability matches actual resources before writes | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T001-VERIFY-003 — Authority/status preserved | P05-S01-T001-AC-003; AS-018-C07; protocol; FR-PUR-001/002/005; NFR-005/012/018; AS-018-C07; SG-04 | Review actual Git/instructions/claim/scope and selected next action; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | One real active task only, existing staged/untracked content retained; no inferred operational/subagent authorization | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim actual task; state/checkbox only after required implementation/checks/evidence | P05-S01-T001; P05-S01-T001-AC-001, P05-S01-T001-AC-002, P05-S01-T001-AC-003 | NOT STARTED; no run/evidence recorded |
| Parent phase and existing PROGRESS.md | Record actual task/exit contribution without counting prose as implementation | Exact actual phase/procedure/artifact context | Future authorized implementation only; no sibling update while authoring |
| D37 and affected owning specs; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result and resolve real discrepancy | FR-PUR-001/002/005; NFR-005/012/018; AS-018-C07; SG-04; cross-file associations UNBOUND until recorded | Preserve limits/FAIL/NOT RUN; no invented task/decision/result |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limit and precise receiving action | T002 onward consume actual verified capability. Missing current prerequisites remain explicit; no P05 runtime result or assigned implementer exists yet. | NONE RECORDED; no control/artifact file created by this request |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded | Documentation defines future work only | P05-S01-T001-AC-001, P05-S01-T001-AC-002, P05-S01-T001-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependencies before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T002 onward consume actual verified capability. Missing current prerequisites remain explicit; no P05 runtime result or assigned implementer exists yet. | NOT STARTED; no earned runtime capability | P05-S01-T001; FR-PUR-001/002/005; NFR-005/012/018; AS-018-C07; SG-04 | All applicable later receipt/closure/integrated/native/host/global assertions remain unqualified | Perform only next authorized dependency-ready action after its real prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S01-T002

**Implement exact purchase contracts, model constraints and DTO mappings**

- [ ] P05-S01-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement exact purchase contracts, model constraints and DTO mappings | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | FR-PUR-001/002/004/005; BR-003/004/006/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 |
| Receiving/downstream boundary | T003–T006 use the same contracts/model. S02 owns normal receipt/closure producers and complete immutable receipt history; no such acceptance is fabricated now. | P05 sections 3/6/8/9/12; D29–D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-001/002/004/005; BR-003/004/006/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | D18 sections 3–5/11/13; D29 sections 2–4/8.1/13/15–18; D30 sections 2–6/9/13/14; D04 | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | P05-S01-T002-AC-001, P05-S01-T002-AC-002, P05-S01-T002-AC-003 | T003–T006 use the same contracts/model. S02 owns normal receipt/closure producers and complete immutable receipt history; no such acceptance is fabricated now. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T001](#p05-s01-t001) | Entry | Establish the real P03/P04/P02 contracts, safe target and remaining implementation before consuming them for purchasing; documentation authoring is not starting an implementation session. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| Actual task-specific action/verification context | Before action | Inspected scripts/constraints and independently owned target/run/app/worker; exact required layer/oracle | NOT RUN; NONE RECORDED | Establish missing resource before that procedure; do not require its own future PASS to start it | Perform authorized scoped implementation/procedure and retain uncertainty before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/purchasing/ and existing operation/shared scalar exports | PLANNED; reuse exact export owners | POCreate/PODraftReplace/Expected/POQuery/PO/POListRow/Problem/AcceptedOperation types and schemas | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| backend/src/modules/purchasing/models/purchaseOrder.model.ts; purchasing.validation.ts; purchasing.mapper.ts | PLANNED per D04 | Closed exact PO schema/state/stamps/snapshots/raw types and safe derived DTOs | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Actual reviewed constraint manifest/migration and owned contract/persistence tests | PLANNED; reuse P01 owner | Exact PO reference/read/seed indexes and schema validators; no request/startup DDL | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement D29 PO common fields, six exact persisted states, null/stamp/progress arithmetic, bounded 1–100 unique line/product identities and exact BSON scalar representation.
2. Use HumanRef from the PO source _id with exact immutable PO-prefix format; no sequence/gap-free counter or new collection. Reuse actual migration/constraint owner and inspect installed options before writes.
3. Implement exact D30 create/select/retain/new-or-existing identity unions, complete replacement plus Expected, canonical numeric/revision strings, closed fields and duplicate-decoded-JSON-member handling at existing ingress.
4. Validate positive ordered quantity, nonnegative cost including zero, checked line product and order sum using exact scalar helpers; client totals/progress/snapshots/status/actor/workspace are never trusted input.
5. Map explicit PO and POListRow DTOs: recorded snapshots, status-sensitive openReceivable, counts rather than unlike-unit sum, no internal controls/party revision/seed/raw BSON/clientKey leak.
6. Keep all six model states understood for future S02; creating a valid partially received/received/closed record requires its actual normal producer, not a raw positive test write here.
7. Add independent boundary/type/null/state/duplicate identity/field/money/reference/schema/index/projection vectors. Receipt/closure schema owners remain exact and unchanged; no stub receive/close endpoint is mounted.
8. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T002-AC-001 | Exact closed schema/scalars | Correct raw types/nulls/stamps/line bounds/duplicate checks and exact costs; unsafe coercion or client state input denied | D29 sections 8.1/16; V31-15 | [P05-S01-T002-VERIFY-001](#p05-s01-t002) |
| P05-S01-T002-AC-002 | Identity/reference constraints | Stable source/line/ref identities and actual canonical index options; no sequence/receipt-to-PO uniqueness or runtime DDL | BR-025; D29 section 15 | [P05-S01-T002-VERIFY-002](#p05-s01-t002) |
| P05-S01-T002-AC-003 | Finite safe mappings | Exact DTO/list/open progress and recorded snapshots, no internal fields/arrays/key/digest/raw data leak | D30 sections 4/5/9; NFR-014 | [P05-S01-T002-VERIFY-003](#p05-s01-t002) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S01-T002-VERIFY-001 — Exact closed schema/scalars | P05-S01-T002-AC-001; D29 sections 8.1/16; V31-15; FR-PUR-001/002/004/005; BR-003/004/006/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | Independent raw BSON/schema and strict HTTP/compiled contract corpus, min/max/adjacent and zero/blank cases; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Correct raw types/nulls/stamps/line bounds/duplicate checks and exact costs; unsafe coercion or client state input denied | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T002-VERIFY-002 — Identity/reference constraints | P05-S01-T002-AC-002; BR-025; D29 section 15; FR-PUR-001/002/004/005; BR-003/004/006/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | Inspect installed manifests/indexes and independent exact reference/uniqueness/schema assertions; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Stable source/line/ref identities and actual canonical index options; no sequence/receipt-to-PO uniqueness or runtime DDL | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T002-VERIFY-003 — Finite safe mappings | P05-S01-T002-AC-003; D30 sections 4/5/9; NFR-014; FR-PUR-001/002/004/005; BR-003/004/006/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | Independent serializer/envelope/row/known-zero-progress vectors and import/runtime export checks; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Exact DTO/list/open progress and recorded snapshots, no internal fields/arrays/key/digest/raw data leak | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim actual task; state/checkbox only after required implementation/checks/evidence | P05-S01-T002; P05-S01-T002-AC-001, P05-S01-T002-AC-002, P05-S01-T002-AC-003 | NOT STARTED; no run/evidence recorded |
| Parent phase and existing PROGRESS.md | Record actual task/exit contribution without counting prose as implementation | Exact actual phase/procedure/artifact context | Future authorized implementation only; no sibling update while authoring |
| D37 and affected owning specs; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result and resolve real discrepancy | FR-PUR-001/002/004/005; BR-003/004/006/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02; cross-file associations UNBOUND until recorded | Preserve limits/FAIL/NOT RUN; no invented task/decision/result |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limit and precise receiving action | T003–T006 use the same contracts/model. S02 owns normal receipt/closure producers and complete immutable receipt history; no such acceptance is fabricated now. | NONE RECORDED; no control/artifact file created by this request |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded | Documentation defines future work only | P05-S01-T002-AC-001, P05-S01-T002-AC-002, P05-S01-T002-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependencies before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T003–T006 use the same contracts/model. S02 owns normal receipt/closure producers and complete immutable receipt history; no such acceptance is fabricated now. | NOT STARTED; no earned runtime capability | P05-S01-T002; FR-PUR-001/002/004/005; BR-003/004/006/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | All applicable later receipt/closure/integrated/native/host/global assertions remain unqualified | Perform only next authorized dependency-ready action after its real prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S01-T003

**Implement atomic non-keyed valid Draft creation and complete replacement**

- [ ] P05-S01-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement atomic non-keyed valid Draft creation and complete replacement | Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay. | FR-PUR-001; BR-003/004/005/006/020/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05; V31-11/12 |
| Receiving/downstream boundary | T004 reads real valid Drafts; T005/T006 transition these same records. Frontend T008 consumes actual meta assignments/revisions; future receipt uses only genuinely issued frozen source. | P05 sections 3/6/8/9/12; D29–D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-001; BR-003/004/005/006/020/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05; V31-11/12 | D18 sections 4/5.1/9/10; D29 sections 4/6/8.1; D30 sections 6/9; D31 sections 6/9.1/14 | Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay. | P05-S01-T003-AC-001, P05-S01-T003-AC-002, P05-S01-T003-AC-003, P05-S01-T003-AC-004 | T004 reads real valid Drafts; T005/T006 transition these same records. Frontend T008 consumes actual meta assignments/revisions; future receipt uses only genuinely issued frozen source. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T002](#p05-s01-t002) | Entry | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| Actual task-specific action/verification context | Before action | Inspected scripts/constraints and independently owned target/run/app/worker; exact required layer/oracle | NOT RUN; NONE RECORDED | Establish missing resource before that procedure; do not require its own future PASS to start it | Perform authorized scoped implementation/procedure and retain uncertainty before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/services/createPurchaseOrder.ts and complete Draft replacement service; purchaseOrder.repository.ts | PLANNED; inspect actual equivalent names | One non-keyed caller-owned transaction for source/control/use/snapshot writes | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Actual products/suppliers/warehouses/workspaces public collaborators and source routes/controller | PLANNED/reuse canonical producers | Trusted session/deadline, exact selection/retain/revision/old+new dependency participation | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| backend/tests/integration/ under actual purchasing test owner; independent policy tests | PLANNED; inspect selectors/scripts | Real ordinary mutation/snapshot/use/currency/rollback/no-physical oracle | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Require current trusted owner/private workspace/session/CSRF/origin under existing transport; Idempotency-Key is forbidden for these ordinary create/PATCH actions.
2. Use genuine user->workspace/currency control and sorted master dependency union for old, retained, removed and newly selected references in one same-session sequential transaction.
3. Validate required active supplier family, fixed active warehouse, required Day (past allowed), configured currency, full 1–100 unique valid product lines and exact arithmetic.
4. On create accept only new row identities/select modes. On replacement require Draft plus original source expectedRevision, preserve IDs for same product, allocate new IDs for replacement product and reject foreign/recycled identities.
5. Apply exact select to reviewed current master/address context or retain only same-source saved snapshot. Supplier change visibly invalidates old address; removed/foreign address cannot be newly selected.
6. Establish monotonic product unit use once per grouped product/reference without self-staling the reviewed version; persist data guard and source facts atomically. No permanent currency lock is newly established merely by Draft save.
7. Fresh semantically unchanged complete replacement follows changed=false/material revision/time rules while acquiring permitted internal controls; stale revision conflicts even if editable values happen to match.
8. Return exact PO/meta.assignments/Location/create versus PATCH result. No balances/reservations/movements/incoming/accepted operation or generic audit record is created by save.
9. Inject first/later source/control/use failures and verify complete definite abort. Save uncertainty remains non-keyed inspection/review, with no deduplication by supplier/date/lines/clientKey or automatic recreate.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T003-AC-001 | Valid complete create/replace | Only valid bounded complete Draft accepted; required date/currency/cost/product/supplier/warehouse and strict response metadata correct | FR-PUR-001; D30 sections 6/9 | [P05-S01-T003-VERIFY-001](#p05-s01-t003) |
| P05-S01-T003-AC-002 | Identity/snapshot deliberate | Reorder/quantity/cost same-product edit retains ID; replacing product new ID; select/retain/address changes preserve permitted saved facts without hidden substitution | BR-006; AS-009-C01/C05; AS-015-C05 | [P05-S01-T003-VERIFY-002](#p05-s01-t003) |
| P05-S01-T003-AC-003 | Use/data guard atomic | Genuine scoped old+new controls, monotonic grouped unit use and monetary-data boundary, no new posting lock or partial rollback | AS-009-C06; AS-015-C06; BR-021/024 | [P05-S01-T003-VERIFY-003](#p05-s01-t003) |
| P05-S01-T003-AC-004 | Ordinary no-effect/replay boundary | No incoming/physical/operation journal/key acceptance; lost create response not automatically retried/deduplicated | D31 section 9.1; NFR-008 | [P05-S01-T003-VERIFY-004](#p05-s01-t003) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S01-T003-VERIFY-001 — Valid complete create/replace | P05-S01-T003-AC-001; FR-PUR-001; D30 sections 6/9; FR-PUR-001; BR-003/004/005/006/020/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05; V31-11/12 | Actual Supertest/replica valid/invalid/create/PATCH/no-op/stale corpus with independent raw source oracle; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Only valid bounded complete Draft accepted; required date/currency/cost/product/supplier/warehouse and strict response metadata correct | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T003-VERIFY-002 — Identity/snapshot deliberate | P05-S01-T003-AC-002; BR-006; AS-009-C01/C05; AS-015-C05; FR-PUR-001; BR-003/004/005/006/020/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05; V31-11/12 | Independent saved 1250/current 1500/name/address/unit/warehouse label and row assignment before-after assertions; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Reorder/quantity/cost same-product edit retains ID; replacing product new ID; select/retain/address changes preserve permitted saved facts without hidden substitution | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T003-VERIFY-003 — Use/data guard atomic | P05-S01-T003-AC-003; AS-009-C06; AS-015-C06; BR-021/024; FR-PUR-001; BR-003/004/005/006/020/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05; V31-11/12 | Actual controls/source/use/currency observed under real transaction/failure and current legal writer overlap; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Genuine scoped old+new controls, monotonic grouped unit use and monetary-data boundary, no new posting lock or partial rollback | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T003-VERIFY-004 — Ordinary no-effect/replay boundary | P05-S01-T003-AC-004; D31 section 9.1; NFR-008; FR-PUR-001; BR-003/004/005/006/020/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05; V31-11/12 | Independent complete relevant collection/control observations plus exact header/retry/result behavior; existing lock preserved; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | No incoming/physical/operation journal/key acceptance; lost create response not automatically retried/deduplicated | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim actual task; state/checkbox only after required implementation/checks/evidence | P05-S01-T003; P05-S01-T003-AC-001, P05-S01-T003-AC-002, P05-S01-T003-AC-003, P05-S01-T003-AC-004 | NOT STARTED; no run/evidence recorded |
| Parent phase and existing PROGRESS.md | Record actual task/exit contribution without counting prose as implementation | Exact actual phase/procedure/artifact context | Future authorized implementation only; no sibling update while authoring |
| D37 and affected owning specs; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result and resolve real discrepancy | FR-PUR-001; BR-003/004/005/006/020/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05; V31-11/12; cross-file associations UNBOUND until recorded | Preserve limits/FAIL/NOT RUN; no invented task/decision/result |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limit and precise receiving action | T004 reads real valid Drafts; T005/T006 transition these same records. Frontend T008 consumes actual meta assignments/revisions; future receipt uses only genuinely issued frozen source. | NONE RECORDED; no control/artifact file created by this request |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded | Documentation defines future work only | P05-S01-T003-AC-001, P05-S01-T003-AC-002, P05-S01-T003-AC-003, P05-S01-T003-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependencies before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T004 reads real valid Drafts; T005/T006 transition these same records. Frontend T008 consumes actual meta assignments/revisions; future receipt uses only genuinely issued frozen source. | NOT STARTED; no earned runtime capability | P05-S01-T003; FR-PUR-001; BR-003/004/005/006/020/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05; V31-11/12 | All applicable later receipt/closure/integrated/native/host/global assertions remain unqualified | Perform only next authorized dependency-ready action after its real prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S01-T004

**Implement scoped PO reads and narrow source, incoming and dependency interfaces**

- [ ] P05-S01-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Expose actual safe purchase lists/details and composable current source/expectation/dependency readers needed by lookup, archive, inventory and future receiving, without fake history or report implementation.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement scoped PO reads and narrow source, incoming and dependency interfaces | Expose actual safe purchase lists/details and composable current source/expectation/dependency readers needed by lookup, archive, inventory and future receiving, without fake history or report implementation. | FR-PUR-004; BR-002/006/019/020/024; NFR-003/004/017; AS-017-C05; V34-08/13 |
| Receiving/downstream boundary | T005/T006/T009 consume real source reader and protected lookup binding. S02 completes positive received/closed state history and receivable/receipt endpoints; P10 owns full reports. | P05 sections 3/6/8/9/12; D29–D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-004; BR-002/006/019/020/024; NFR-003/004/017; AS-017-C05; V34-08/13 | D18 sections 3/9/11; D29 sections 8/15.2/17; D30 sections 4/5/9/13; D04 sections 5/6 | Expose actual safe purchase lists/details and composable current source/expectation/dependency readers needed by lookup, archive, inventory and future receiving, without fake history or report implementation. | P05-S01-T004-AC-001, P05-S01-T004-AC-002, P05-S01-T004-AC-003 | T005/T006/T009 consume real source reader and protected lookup binding. S02 completes positive received/closed state history and receivable/receipt endpoints; P10 owns full reports. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T002](#p05-s01-t002) | Entry | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T003](#p05-s01-t003) | Entry | Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| Actual task-specific action/verification context | Before action | Inspected scripts/constraints and independently owned target/run/app/worker; exact required layer/oracle | NOT RUN; NONE RECORDED | Establish missing resource before that procedure; do not require its own future PASS to start it | Perform authorized scoped implementation/procedure and retain uncertainty before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/repositories/purchaseOrder.repository.ts; purchasing.public.ts; mapper/controller/routes | PLANNED | Scoped POQuery/list/detail, exact source readers and nonterminal/incoming facts | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Existing inventory/contacts/warehouse read composition and protected operation source resolver | PLANNED/reuse actual narrow public interfaces | Current source binding and existing consumer facts without raw sibling models/controllers | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Actual purchasing API/read/index/observation tests and query plans | PLANNED | Independent scope/filter/date/pagination/progress/no-write oracle | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement GET /api/v1/purchase-orders and /:id exact finite query/method/no-store/DTO rules, no body/detail query, no invented sort/filter.
2. Use D30 literal normalized reference search, status enum adapter, supplier/W/expected-date bounds, default page 1/pageSize 25/max 100/expected-date ascending plus stable ID tie-break.
3. Scope source and linked IDs to current authorized workspace/family, distinguish unknown/foreign from valid same-scope context errors without leaking private canaries.
4. Compute exact status-sensitive openReceivable and full matching line counts/metadata from canonical source under bounded coherent observation; no page sums, unlike-unit quantity totals or today-master snapshot rewrite.
5. Provide narrow typed same-context PO identity/read/admission/current progress/nonterminal dependency interfaces for accepted lookup and P03 archive/current inventory composition; keep purchasing source ownership.
6. Incoming is positive remaining in issued/partiallyReceived only. Draft/cancelled/terminal contribute zero even with retained ordered quantity; invalid source arithmetic/read failure is not a fabricated successful zero.
7. Integrate actual existing supplier/inventory source consumers where this new source is needed, with correct observation/currency/date/scope behavior and no alternate reporting ledger.
8. Do not return fake empty receipt history or mount success stubs for future S02 routes; complete source-to-receipt history, receivable/history API and receive/closure pages remain explicit S02 output.
9. Verify actual exact constraints/read plans and read-only effects against independent valid Draft/issue/cancel records as producers become available; no GET materialization or forged terminal source fixture.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T004-AC-001 | Exact scoped list/detail | Finite queries/normalization/date/sort/page/metadata and full-source recorded DTOs correct; foreign/no-store/body/method cases safe | D30 sections 4/5/9; NFR-003/004 | [P05-S01-T004-VERIFY-001](#p05-s01-t004) |
| P05-S01-T004-AC-002 | Source/incoming/dependency honest | Exact narrow source and nonterminal/eligible incoming facts; no stock inclusion/page sum/read-as-zero or raw sibling owner access | BR-002/020/024; D31 section 14.1 | [P05-S01-T004-VERIFY-002](#p05-s01-t004) |
| P05-S01-T004-AC-003 | Future history boundary retained | No receipt/closure success stub or fabricated accepted later-state row, real current consumers usable | P05 sections 3.3/12; FR-PUR-004 contribution | [P05-S01-T004-VERIFY-003](#p05-s01-t004) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S01-T004-VERIFY-001 — Exact scoped list/detail | P05-S01-T004-AC-001; D30 sections 4/5/9; NFR-003/004; FR-PUR-004; BR-002/006/019/020/024; NFR-003/004/017; AS-017-C05; V34-08/13 | Actual Supertest/replica multi-page/literal/enum/date/missing/foreign/error and query plan corpus; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Finite queries/normalization/date/sort/page/metadata and full-source recorded DTOs correct; foreign/no-store/body/method cases safe | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T004-VERIFY-002 — Source/incoming/dependency honest | P05-S01-T004-AC-002; BR-002/020/024; D31 section 14.1; FR-PUR-004; BR-002/006/019/020/024; NFR-003/004/017; AS-017-C05; V34-08/13 | Independent complete source expected values and same-context composed read/failure/import/no-write assertions; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Exact narrow source and nonterminal/eligible incoming facts; no stock inclusion/page sum/read-as-zero or raw sibling owner access | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T004-VERIFY-003 — Future history boundary retained | P05-S01-T004-AC-003; P05 sections 3.3/12; FR-PUR-004 contribution; FR-PUR-004; BR-002/006/019/020/024; NFR-003/004/017; AS-017-C05; V34-08/13 | Actual mounted surface/current source link/interface review and explicit S02 handoff; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | No receipt/closure success stub or fabricated accepted later-state row, real current consumers usable | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim actual task; state/checkbox only after required implementation/checks/evidence | P05-S01-T004; P05-S01-T004-AC-001, P05-S01-T004-AC-002, P05-S01-T004-AC-003 | NOT STARTED; no run/evidence recorded |
| Parent phase and existing PROGRESS.md | Record actual task/exit contribution without counting prose as implementation | Exact actual phase/procedure/artifact context | Future authorized implementation only; no sibling update while authoring |
| D37 and affected owning specs; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result and resolve real discrepancy | FR-PUR-004; BR-002/006/019/020/024; NFR-003/004/017; AS-017-C05; V34-08/13; cross-file associations UNBOUND until recorded | Preserve limits/FAIL/NOT RUN; no invented task/decision/result |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limit and precise receiving action | T005/T006/T009 consume real source reader and protected lookup binding. S02 completes positive received/closed state history and receivable/receipt endpoints; P10 owns full reports. | NONE RECORDED; no control/artifact file created by this request |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded | Documentation defines future work only | P05-S01-T004-AC-001, P05-S01-T004-AC-002, P05-S01-T004-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependencies before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T005/T006/T009 consume real source reader and protected lookup binding. S02 completes positive received/closed state history and receivable/receipt endpoints; P10 owns full reports. | NOT STARTED; no earned runtime capability | P05-S01-T004; FR-PUR-004; BR-002/006/019/020/024; NFR-003/004/017; AS-017-C05; V34-08/13 | All applicable later receipt/closure/integrated/native/host/global assertions remain unqualified | Perform only next authorized dependency-ready action after its real prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S01-T005

**Implement real keyed expected-only PO issue and accepted source lookup**

- [ ] P05-S01-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Transition a real valid Draft to Issued through the existing accepted coordinator, freezing source facts and locking currency without physical stock, while integrating real accepted public source lookup.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement real keyed expected-only PO issue and accepted source lookup | Transition a real valid Draft to Issued through the existing accepted coordinator, freezing source facts and locking currency without physical stock, while integrating real accepted public source lookup. | FR-PUR-002; BR-002/005/006/021/023/024/025; AS-001-C01; AS-005-C02/C03/C04; AS-015-C03/C06; SG-04 |
| Receiving/downstream boundary | T007 verifies server integration; T009 wires real issue form/storage/recovery before enablement. S02 receives a genuinely issued source and exact original accepted evidence, never manually staged issued rows. | P05 sections 3/6/8/9/12; D29–D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-002; BR-002/005/006/021/023/024/025; AS-001-C01; AS-005-C02/C03/C04; AS-015-C03/C06; SG-04 | D18 sections 4/5.2/9/10; D29 sections 8.1/13/15; D30 sections 9/13/14; D31 sections 4–7/9.1/14–16 | Transition a real valid Draft to Issued through the existing accepted coordinator, freezing source facts and locking currency without physical stock, while integrating real accepted public source lookup. | P05-S01-T005-AC-001, P05-S01-T005-AC-002, P05-S01-T005-AC-003, P05-S01-T005-AC-004 | T007 verifies server integration; T009 wires real issue form/storage/recovery before enablement. S02 receives a genuinely issued source and exact original accepted evidence, never manually staged issued rows. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T002](#p05-s01-t002) | Entry | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T003](#p05-s01-t003) | Entry | Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T004](#p05-s01-t004) | Entry | Expose actual safe purchase lists/details and composable current source/expectation/dependency readers needed by lookup, archive, inventory and future receiving, without fake history or report implementation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| Actual task-specific action/verification context | Before action | Inspected scripts/constraints and independently owned target/run/app/worker; exact required layer/oracle | NOT RUN; NONE RECORDED | Establish missing resource before that procedure; do not require its own future PASS to start it | Perform authorized scoped implementation/procedure and retain uncertainty before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/services/issuePurchaseOrder.ts; public source adapter and repository | PLANNED; reuse same canonical coordinator | Exact issue source CAS/stamp/frozen facts/currency lock and accepted result | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Existing inventory-owned accepted coordinator/evidence routes and application source-reader composition | PLANNED/reuse P04 implementation | Real source-bound accepted lookup/history, no second ledger/runner | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Actual purchasing issue/operation lookup/fault/API tests | PLANNED | Real no-opening PO100/status/lock/evidence/control/no-physical oracle | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind POST /api/v1/purchase-orders/:id/issue to exact K(purchase.issue), Expected and current private auth/origin/CSRF; both Starter/Pro included, no mandatory extra reason.
2. Use real source ID/readers and strict accepted preflight before today's Draft/revision/master gates. Freeze meaningful source/workspace/action/input and attempt-stable operation/time identity under D31; no live source rebase.
3. Inside same actual transaction acquire genuine user/workspace currency/master controls in exact order and mandatory accepted recheck. If found abort provisional fences, fresh current-authorized primary-majority reconfirm before replay.
4. For a genuine new action require complete Draft/original revision and current active in-scope source eligibility; retain the already saved reviewed commercial/address/product/location snapshots rather than joining new defaults.
5. Apply one complete conditional PO issued transition/revision/stamp, establish currencyLock once with exact provenance if absent, and insert accepted evidence last; never overwrite an existing prior lock.
6. Return exact historical AcceptedOperation/source result with no receiptId/shipmentId/movement/reservation/event effects beyond owning result null/empty rules; do not fabricate a generic audit record.
7. Integrate real PO source binding into POST operations/lookup and safe result history; exact accepted/unresolved/security/KEY_REUSE handling and historical-versus-current source separation.
8. Qualify ordinary success and no-opening PO100 -> open100/H0/R0/A0 with zero receipts/movements; definite failures abort source/control/lock/evidence together.
9. Qualify actual original-key replay after current valid metadata/source progress (including later legal cancellation), changed original source/revision key conflict, fresh-key duplicate protected source action and actual lookup/reconfirmation branch.
10. Use real current settings/catalog constraints: existing currency-bearing products/Draft already prevent effective currency change. No fake currency-free product or claim that issue races can permit reinterpretation.
11. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T005-AC-001 | Expected-only issue complete | Real Draft becomes issued/open100, correct one source revision/stamp/lock, H/R/A0 and no balance/receipt/movement/reservation change | AS-001-C01; BR-002/005 | [P05-S01-T005-VERIFY-001](#p05-s01-t005) |
| P05-S01-T005-AC-002 | Original accepted result accessible | Current-authorized real accepted public lookup/history and same original-key replay before new-state gates; conflict/new-key repeat safe | AS-005-C03/C04; V31-05; SG-04 | [P05-S01-T005-VERIFY-002](#p05-s01-t005) |
| P05-S01-T005-AC-003 | Atomic source/currency/control failure | Definite applicable source/lock/accepted write failures leave no partial current-attempt effect; no replay control writes | BR-021; AS-015-C03/C06; V31-01 | [P05-S01-T005-VERIFY-003](#p05-s01-t005) |
| P05-S01-T005-AC-004 | Eligibility/history preserved | New issue checks current active scope/original review, saved metadata/address/cost stays frozen; no Pro/extra action/data fields | BR-006/024; D18 section 5.2 | [P05-S01-T005-VERIFY-004](#p05-s01-t005) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S01-T005-VERIFY-001 — Expected-only issue complete | P05-S01-T005-AC-001; AS-001-C01; BR-002/005; FR-PUR-002; BR-002/005/006/021/023/024/025; AS-001-C01; AS-005-C02/C03/C04; AS-015-C03/C06; SG-04 | Actual normal Draft->issue API/replica with independent full source/lock/evidence/physical before-after; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Real Draft becomes issued/open100, correct one source revision/stamp/lock, H/R/A0 and no balance/receipt/movement/reservation change | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T005-VERIFY-002 — Original accepted result accessible | P05-S01-T005-AC-002; AS-005-C03/C04; V31-05; SG-04; FR-PUR-002; BR-002/005/006/021/023/024/025; AS-001-C01; AS-005-C02/C03/C04; AS-015-C03/C06; SG-04 | Real source/API/evidence, metadata/edit/cancel progression, source-binding/changed revision and exact named constraint assertions; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Current-authorized real accepted public lookup/history and same original-key replay before new-state gates; conflict/new-key repeat safe | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T005-VERIFY-003 — Atomic source/currency/control failure | P05-S01-T005-AC-003; BR-021; AS-015-C03/C06; V31-01; FR-PUR-002; BR-002/005/006/021/023/024/025; AS-001-C01; AS-005-C02/C03/C04; AS-015-C03/C06; SG-04 | Real isolated replica faults and actual legal currency/control ordering with independent raw records; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Definite applicable source/lock/accepted write failures leave no partial current-attempt effect; no replay control writes | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T005-VERIFY-004 — Eligibility/history preserved | P05-S01-T005-AC-004; BR-006/024; D18 section 5.2; FR-PUR-002; BR-002/005/006/021/023/024/025; AS-001-C01; AS-005-C02/C03/C04; AS-015-C03/C06; SG-04 | Exact active/foreign/stale/saved-snapshot/endpoint/type/DTO matrix, actual current metadata changes; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | New issue checks current active scope/original review, saved metadata/address/cost stays frozen; no Pro/extra action/data fields | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim actual task; state/checkbox only after required implementation/checks/evidence | P05-S01-T005; P05-S01-T005-AC-001, P05-S01-T005-AC-002, P05-S01-T005-AC-003, P05-S01-T005-AC-004 | NOT STARTED; no run/evidence recorded |
| Parent phase and existing PROGRESS.md | Record actual task/exit contribution without counting prose as implementation | Exact actual phase/procedure/artifact context | Future authorized implementation only; no sibling update while authoring |
| D37 and affected owning specs; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result and resolve real discrepancy | FR-PUR-002; BR-002/005/006/021/023/024/025; AS-001-C01; AS-005-C02/C03/C04; AS-015-C03/C06; SG-04; cross-file associations UNBOUND until recorded | Preserve limits/FAIL/NOT RUN; no invented task/decision/result |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limit and precise receiving action | T007 verifies server integration; T009 wires real issue form/storage/recovery before enablement. S02 receives a genuinely issued source and exact original accepted evidence, never manually staged issued rows. | NONE RECORDED; no control/artifact file created by this request |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded | Documentation defines future work only | P05-S01-T005-AC-001, P05-S01-T005-AC-002, P05-S01-T005-AC-003, P05-S01-T005-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependencies before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T007 verifies server integration; T009 wires real issue form/storage/recovery before enablement. S02 receives a genuinely issued source and exact original accepted evidence, never manually staged issued rows. | NOT STARTED; no earned runtime capability | P05-S01-T005; FR-PUR-002; BR-002/005/006/021/023/024/025; AS-001-C01; AS-005-C02/C03/C04; AS-015-C03/C06; SG-04 | All applicable later receipt/closure/integrated/native/host/global assertions remain unqualified | Perform only next authorized dependency-ready action after its real prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S01-T006

**Implement real keyed whole unreceived cancellation and dependency release**

- [ ] P05-S01-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Cancel an entirely unreceived Draft or Issued PO without physical effect, retaining original facts/origin and ordering source/dependency cleanup through the existing accepted mechanism.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement real keyed whole unreceived cancellation and dependency release | Cancel an entirely unreceived Draft or Issued PO without physical effect, retaining original facts/origin and ordering source/dependency cleanup through the existing accepted mechanism. | FR-PUR-005; BR-008/020/021/022/023/024; AS-002-C06 cancellation contribution; AS-005-C03/C04; AS-009-C06 |
| Receiving/downstream boundary | T007/T009 consume real cancellation. S02 must prove normal receipt versus unreceived cancellation and actual partial/received cancellation denials; current policy proof is not that accepted source scenario. | P05 sections 3/6/8/9/12; D29–D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-005; BR-008/020/021/022/023/024; AS-002-C06 cancellation contribution; AS-005-C03/C04; AS-009-C06 | D18 sections 3/8.1/8.3/9/10; D29 section 8.1/13/15; D30 sections 9/13/14; D31 sections 6/7/9.1/14–16 | Cancel an entirely unreceived Draft or Issued PO without physical effect, retaining original facts/origin and ordering source/dependency cleanup through the existing accepted mechanism. | P05-S01-T006-AC-001, P05-S01-T006-AC-002, P05-S01-T006-AC-003 | T007/T009 consume real cancellation. S02 must prove normal receipt versus unreceived cancellation and actual partial/received cancellation denials; current policy proof is not that accepted source scenario. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T002](#p05-s01-t002) | Entry | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T003](#p05-s01-t003) | Entry | Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T004](#p05-s01-t004) | Entry | Expose actual safe purchase lists/details and composable current source/expectation/dependency readers needed by lookup, archive, inventory and future receiving, without fake history or report implementation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T005](#p05-s01-t005) | Entry | Transition a real valid Draft to Issued through the existing accepted coordinator, freezing source facts and locking currency without physical stock, while integrating real accepted public source lookup. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| Actual task-specific action/verification context | Before action | Inspected scripts/constraints and independently owned target/run/app/worker; exact required layer/oracle | NOT RUN; NONE RECORDED | Establish missing resource before that procedure; do not require its own future PASS to start it | Perform authorized scoped implementation/procedure and retain uncertainty before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/ cancellation service, source adapter/repository and routes/controller/public reads | PLANNED; actual equivalent name inspected | Whole-source zero-progress state predicate/CAS/stamp, history and dependency-ending controls | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Existing operation coordinator/current source readers and P03 archive public consumers | PLANNED/reuse | Current-authorized accepted replay/lookup and genuine removal dependency controls | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Actual purchasing cancel/source/rollback/lookup tests | PLANNED | Independent Draft/Issued cancel/terminal/replay/no-physical and guarded policy corpus | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind POST /api/v1/purchase-orders/:id/cancel to K(purchase.cancel), exact Expected and existing security for both plans; do not add required cancellation reason, DELETE or progress patch.
2. Apply same accepted lookup/current authority/mandatory gated recheck/fresh majority reconfirmation as issue; new source state gates do not preempt old accepted identity.
3. For a new cancellation require original revision and status Draft/Issued with all received/closedRemainder zero, not merely header total or no visible receipt page.
4. Acquire the complete documented dependency-removal controls for supplier/products/warehouse and current source; permitted in-scope inactive-reference cleanup follows D18/D31 without admitting stock or substituting source.
5. Conditionally set whole source Cancelled/cancel stamp/revision, preserve original quantities/cost/date/currency/snapshots and nullable issued origin, and insert exact accepted result last.
6. Eligible incoming goes to zero, but arithmetic ordered remains retained; no closed remainder receipt, movement, H/R/materialization/reservation effect or lock/unit reset.
7. Integrate accepted source lookup/history and source/current incoming/dependency reads. Source terminal cleanup must serialize with archive and ordinary edits/issue, not a read-only middleware precheck.
8. Verify independent Draft-origin and Issued-origin valid cancellation, empty expectation after each, current invalid/stale/foreign/terminal attempts, matching accepted replay/new-key duplicate and after-write aborts.
9. Exercise exact received/closed/stamp/state guard policy against independent vectors without committing fake partial/received/closed sources. Real post-receipt cancellation denial and receipt/cancel race are owned by S02 once a normal receipt exists.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T006-AC-001 | Both valid origins retained | Draft or Issued unreceived source cancelled exactly once; correct issued nullable history, ordered/cost facts, open0 and no physical effect | FR-PUR-005; AS-002-C06 contribution | [P05-S01-T006-VERIFY-001](#p05-s01-t006) |
| P05-S01-T006-AC-002 | Admission and replay distinct | Current invalid/stale/foreign/terminal new action denied, original accepted key returns recorded result; received/closed guard exact at policy layer | BR-008/023/024; AS-005-C03/C04 | [P05-S01-T006-VERIFY-002](#p05-s01-t006) |
| P05-S01-T006-AC-003 | Whole cleanup atomic/serialized | Genuine old-reference removal/source controls and accepted-last prevent partial cleanup/history deletion or archive bypass | BR-020/021/022; AS-009-C06 | [P05-S01-T006-VERIFY-003](#p05-s01-t006) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S01-T006-VERIFY-001 — Both valid origins retained | P05-S01-T006-AC-001; FR-PUR-005; AS-002-C06 contribution; FR-PUR-005; BR-008/020/021/022/023/024; AS-002-C06 cancellation contribution; AS-005-C03/C04; AS-009-C06 | Normal create/[issue]/cancel real API/replica and complete independent quantities/effects/history before-after; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Draft or Issued unreceived source cancelled exactly once; correct issued nullable history, ordered/cost facts, open0 and no physical effect | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T006-VERIFY-002 — Admission and replay distinct | P05-S01-T006-AC-002; BR-008/023/024; AS-005-C03/C04; FR-PUR-005; BR-008/020/021/022/023/024; AS-002-C06 cancellation contribution; AS-005-C03/C04; AS-009-C06 | Actual valid-state/terminal/replay HTTP plus independent exact all-state predicate/type assertions; actual received branch later S02; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Current invalid/stale/foreign/terminal new action denied, original accepted key returns recorded result; received/closed guard exact at policy layer | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T006-VERIFY-003 — Whole cleanup atomic/serialized | P05-S01-T006-AC-003; BR-020/021/022; AS-009-C06; FR-PUR-005; BR-008/020/021/022/023/024; AS-002-C06 cancellation contribution; AS-005-C03/C04; AS-009-C06 | Actual cancellation/edit/issue/archive overlap and definite transaction failure oracle with current legal fixtures; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Genuine old-reference removal/source controls and accepted-last prevent partial cleanup/history deletion or archive bypass | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim actual task; state/checkbox only after required implementation/checks/evidence | P05-S01-T006; P05-S01-T006-AC-001, P05-S01-T006-AC-002, P05-S01-T006-AC-003 | NOT STARTED; no run/evidence recorded |
| Parent phase and existing PROGRESS.md | Record actual task/exit contribution without counting prose as implementation | Exact actual phase/procedure/artifact context | Future authorized implementation only; no sibling update while authoring |
| D37 and affected owning specs; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result and resolve real discrepancy | FR-PUR-005; BR-008/020/021/022/023/024; AS-002-C06 cancellation contribution; AS-005-C03/C04; AS-009-C06; cross-file associations UNBOUND until recorded | Preserve limits/FAIL/NOT RUN; no invented task/decision/result |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limit and precise receiving action | T007/T009 consume real cancellation. S02 must prove normal receipt versus unreceived cancellation and actual partial/received cancellation denials; current policy proof is not that accepted source scenario. | NONE RECORDED; no control/artifact file created by this request |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded | Documentation defines future work only | P05-S01-T006-AC-001, P05-S01-T006-AC-002, P05-S01-T006-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependencies before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T007/T009 consume real cancellation. S02 must prove normal receipt versus unreceived cancellation and actual partial/received cancellation denials; current policy proof is not that accepted source scenario. | NOT STARTED; no earned runtime capability | P05-S01-T006; FR-PUR-005; BR-008/020/021/022/023/024; AS-002-C06 cancellation contribution; AS-005-C03/C04; AS-009-C06 | All applicable later receipt/closure/integrated/native/host/global assertions remain unqualified | Perform only next authorized dependency-ready action after its real prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S01-T007

**Qualify actual server source, atomicity, identity and current producer races**

- [ ] P05-S01-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Prove the current normal Draft/issue/cancel HTTP and shared source/lookup/control mechanism with real independent replica-set/fault/overlap assertions before browser action consumption.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify actual server source, atomicity, identity and current producer races | Prove the current normal Draft/issue/cancel HTTP and shared source/lookup/control mechanism with real independent replica-set/fault/overlap assertions before browser action consumption. | FR-PUR-001/002/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-001/002/003/004/005/012; V31-01/04/05/06/11/12/13/15; V34-08/13/21 |
| Receiving/downstream boundary | T008/T009 consume actual current server source/lookup evidence. Missing required current assertion remains open; receipt/closure/source-effect qualification stays explicitly S02 and later global owners. | P05 sections 3/6/8/9/12; D29–D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-001/002/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-001/002/003/004/005/012; V31-01/04/05/06/11/12/13/15; V34-08/13/21 | P05-VERIFY-001/002/003/004/007/008/009/010/011 current branches; D34 sections 4/7/8/9/10/11; D35/D36 | Prove the current normal Draft/issue/cancel HTTP and shared source/lookup/control mechanism with real independent replica-set/fault/overlap assertions before browser action consumption. | P05-S01-T007-AC-001, P05-S01-T007-AC-002, P05-S01-T007-AC-003, P05-S01-T007-AC-004, P05-S01-T007-AC-005 | T008/T009 consume actual current server source/lookup evidence. Missing required current assertion remains open; receipt/closure/source-effect qualification stays explicitly S02 and later global owners. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T002](#p05-s01-t002) | Entry | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T003](#p05-s01-t003) | Entry | Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T004](#p05-s01-t004) | Entry | Expose actual safe purchase lists/details and composable current source/expectation/dependency readers needed by lookup, archive, inventory and future receiving, without fake history or report implementation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T005](#p05-s01-t005) | Entry | Transition a real valid Draft to Issued through the existing accepted coordinator, freezing source facts and locking currency without physical stock, while integrating real accepted public source lookup. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T006](#p05-s01-t006) | Entry | Cancel an entirely unreceived Draft or Issued PO without physical effect, retaining original facts/origin and ordering source/dependency cleanup through the existing accepted mechanism. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| Actual task-specific action/verification context | Before action | Inspected scripts/constraints and independently owned target/run/app/worker; exact required layer/oracle | NOT RUN; NONE RECORDED | Establish missing resource before that procedure; do not require its own future PASS to start it | Perform authorized scoped implementation/procedure and retain uncertainty before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual purchasing contract/model/ordinary/source/read/lookup tests and existing owned harness/barrier/fault/process support | PLANNED task outputs | Independent actual schema/API/transaction/current source/evidence oracle | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Actual source/repository/control code under T002–T006 and canonical producer owners | PLANNED | Fix introduced defects without alternate engine or relaxed guards | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Task-owned safe Evidence artifacts under existing Evidence conventions | NONE RECORDED; not created by authoring | Actual revision/target/layer/procedure/result/limits and retained failures | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual scripts/nonempty selectors/lockfile/constraints and owned run context; construct positive sources through actual Draft/issue/cancel services only.
2. Run exact schema/scalar/state/stamp/null/index/row assignment/select/retain/money/DTO/HTTP/method/header/no-store/limit/current auth/CSRF/origin/query/foreign-family/demo tests relevant to mounted current surface.
3. Compare coherent independent raw PO/control/unit/currency/accepted/physical records for Draft/issue/cancel; no production progress function as its own oracle or history-page sum.
4. Inject definite failures after each applicable user/workspace/master/unit/source/currency/accepted write and before commit, preserving original baseline and unrelated existing lock/use facts.
5. Overlap Draft edit versus issue/cancel, issue versus cancel, fresh-key repeated source action, same-key identical/changed-source intent and relevant selection/unit/source/archive/settings writers with separate real sessions.
6. Use A-first, B-first and genuinely simultaneous barriers before shared serialized fence, plus ten fresh-fixture overlaps per critical initial race under D34; do not require both actors past one exclusive gate.
7. Qualify real public accepted lookup/history/original revision replay after legal source/master change, mandatory in-transaction hit/abort/fresh majority reconfirmation and source/key conflict without replay writes.
8. Exercise genuine majority-commit/response loss/current evidence unavailable/restart/bounded runner/late settlement through real issue/cancel. Reuse valid unchanged P04 driver proofs; rerun affected branches, no fake timer as commit proof.
9. Verify both private plans and actual foreign/source-family/security/direct-demo denials without launching full P11 sample or external host tests.
10. Keep received/closed/receipt races/conservation/full AS-005 receipt-shipment branches with S02/later owners. No raw positive partial/receipt/operation row to claim current proof.
11. Capture actual failures/environment/source/resource/expected/actual/limits; quiesce/reconcile uncertain commands before independently owned cleanup, no private/deployed fallback.
12. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T007-AC-001 | Current strict API/model/source checks | Required exact current schemas/queries/scalars/security/family/plan/projection/index behavior passes or remains open | V34-01/02/08; V31-13/15 | [P05-S01-T007-VERIFY-001](#p05-s01-t007) |
| P05-S01-T007-AC-002 | Real definite rollback complete | No partial source/control/unit/currency/operation or physical effect at applicable write fault boundary | V31-01; BR-021 | [P05-S01-T007-VERIFY-002](#p05-s01-t007) |
| P05-S01-T007-AC-003 | Real current source races legal | One legal ordering under exact reviewed source/master/control predicates, no stale overwrite/duplicate source action or orphan active dependency | V31-04/11/12; AS-009-C06 | [P05-S01-T007-VERIFY-003](#p05-s01-t007) |
| P05-S01-T007-AC-004 | Actual identity/uncertainty qualified | Real accepted public source lookup/replay/reconfirmation/response loss safe; no replay writes/new body after ambiguous commit/new-key guess | V31-05/06; AS-005-C02/C03/C04/C07/C08 supporting | [P05-S01-T007-VERIFY-004](#p05-s01-t007) |
| P05-S01-T007-AC-005 | Scope/evidence honest | Current tests do not fabricate receipt/partial/closed acceptance, native/restore or global requirement completion | NFR-012/018; P05 section 12 | [P05-S01-T007-VERIFY-005](#p05-s01-t007) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S01-T007-VERIFY-001 — Current strict API/model/source checks | P05-S01-T007-AC-001; V34-01/02/08; V31-13/15; FR-PUR-001/002/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-001/002/003/004/005/012; V31-01/04/05/06/11/12/13/15; V34-08/13/21 | Inspected actual nonempty selectors with real scoped Supertest/replica and independent canaries/raw stored constraints; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Required exact current schemas/queries/scalars/security/family/plan/projection/index behavior passes or remains open | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T007-VERIFY-002 — Real definite rollback complete | P05-S01-T007-AC-002; V31-01; BR-021; FR-PUR-001/002/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-001/002/003/004/005/012; V31-01/04/05/06/11/12/13/15; V34-08/13/21 | Actual replica write-boundary faults, coherent independent pre/post snapshot and preserved failure observations; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | No partial source/control/unit/currency/operation or physical effect at applicable write fault boundary | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T007-VERIFY-003 — Real current source races legal | P05-S01-T007-AC-003; V31-04/11/12; AS-009-C06; FR-PUR-001/002/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-001/002/003/004/005/012; V31-01/04/05/06/11/12/13/15; V34-08/13/21 | Separate sessions/legal current writers/A-first/B-first/simultaneous/ten fresh overlaps with explicit fence and source oracle; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | One legal ordering under exact reviewed source/master/control predicates, no stale overwrite/duplicate source action or orphan active dependency | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T007-VERIFY-004 — Actual identity/uncertainty qualified | P05-S01-T007-AC-004; V31-05/06; AS-005-C02/C03/C04/C07/C08 supporting; FR-PUR-001/002/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-001/002/003/004/005/012; V31-01/04/05/06/11/12/13/15; V34-08/13/21 | Actual normal issue/cancel/driver/evidence/restart/fault observations and exact original-versus-current-attempt oracle; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Real accepted public source lookup/replay/reconfirmation/response loss safe; no replay writes/new body after ambiguous commit/new-key guess | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T007-VERIFY-005 — Scope/evidence honest | P05-S01-T007-AC-005; NFR-012/018; P05 section 12; FR-PUR-001/002/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-001/002/003/004/005/012; V31-01/04/05/06/11/12/13/15; V34-08/13/21 | Actual fixture/write-set/layer/resource/retained failures/remaining consumer map review; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Current tests do not fabricate receipt/partial/closed acceptance, native/restore or global requirement completion | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim actual task; state/checkbox only after required implementation/checks/evidence | P05-S01-T007; P05-S01-T007-AC-001, P05-S01-T007-AC-002, P05-S01-T007-AC-003, P05-S01-T007-AC-004, P05-S01-T007-AC-005 | NOT STARTED; no run/evidence recorded |
| Parent phase and existing PROGRESS.md | Record actual task/exit contribution without counting prose as implementation | Exact actual phase/procedure/artifact context | Future authorized implementation only; no sibling update while authoring |
| D37 and affected owning specs; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result and resolve real discrepancy | FR-PUR-001/002/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-001/002/003/004/005/012; V31-01/04/05/06/11/12/13/15; V34-08/13/21; cross-file associations UNBOUND until recorded | Preserve limits/FAIL/NOT RUN; no invented task/decision/result |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limit and precise receiving action | T008/T009 consume actual current server source/lookup evidence. Missing required current assertion remains open; receipt/closure/source-effect qualification stays explicitly S02 and later global owners. | NONE RECORDED; no control/artifact file created by this request |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded | Documentation defines future work only | P05-S01-T007-AC-001, P05-S01-T007-AC-002, P05-S01-T007-AC-003, P05-S01-T007-AC-004, P05-S01-T007-AC-005 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependencies before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T008/T009 consume actual current server source/lookup evidence. Missing required current assertion remains open; receipt/closure/source-effect qualification stays explicitly S02 and later global owners. | NOT STARTED; no earned runtime capability | P05-S01-T007; FR-PUR-001/002/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-001/002/003/004/005/012; V31-01/04/05/06/11/12/13/15; V34-08/13/21 | All applicable later receipt/closure/integrated/native/host/global assertions remain unqualified | Perform only next authorized dependency-ready action after its real prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S01-T008

**Deliver actual purchase list, recorded detail and stable Draft forms**

- [ ] P05-S01-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Provide real scoped list/detail/new/edit consumers of normal Draft APIs with deliberate historical snapshot handling and truthful save/stale/uncertain behavior, without an unqualified keyed action dispatch.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver actual purchase list, recorded detail and stable Draft forms | Provide real scoped list/detail/new/edit consumers of normal Draft APIs with deliberate historical snapshot handling and truthful save/stale/uncertain behavior, without an unqualified keyed action dispatch. | FR-PUR-001/004; BR-006; NFR-006/007/008; AS-009-C01/C05; AS-015-C05; AS-017-C05/C07/C08 |
| Receiving/downstream boundary | T009 adds only qualified real issue/cancel interaction to these actual source views. S02 completes receipt queue/placement/history/closure; source-only current forms remain verifiable independently. | P05 sections 3/6/8/9/12; D29–D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-001/004; BR-006; NFR-006/007/008; AS-009-C01/C05; AS-015-C05; AS-017-C05/C07/C08 | D07 sections 3–10; D18 sections 4/11/12; D26/D27; D28 sections 3–6/10; D30 sections 4–6/9 | Provide real scoped list/detail/new/edit consumers of normal Draft APIs with deliberate historical snapshot handling and truthful save/stale/uncertain behavior, without an unqualified keyed action dispatch. | P05-S01-T008-AC-001, P05-S01-T008-AC-002, P05-S01-T008-AC-003, P05-S01-T008-AC-004 | T009 adds only qualified real issue/cancel interaction to these actual source views. S02 completes receipt queue/placement/history/closure; source-only current forms remain verifiable independently. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T002](#p05-s01-t002) | Entry | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T003](#p05-s01-t003) | Entry | Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T004](#p05-s01-t004) | Entry | Expose actual safe purchase lists/details and composable current source/expectation/dependency readers needed by lookup, archive, inventory and future receiving, without fake history or report implementation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T007](#p05-s01-t007) | Entry | Prove the current normal Draft/issue/cancel HTTP and shared source/lookup/control mechanism with real independent replica-set/fault/overlap assertions before browser action consumption. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| Actual task-specific action/verification context | Before action | Inspected scripts/constraints and independently owned target/run/app/worker; exact required layer/oracle | NOT RUN; NONE RECORDED | Establish missing resource before that procedure; do not require its own future PASS to start it | Perform authorized scoped implementation/procedure and retain uncertainty before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/purchasing/ actual API/query-key/mapper/form/list/detail owners; frontend/src/pages/purchasing/ thin route wrappers | PLANNED; reuse actual P02 components/providers | Exact four source routes/list/detail/new/edit and ordinary save consumers | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Shared typed fields/selectors/date/currency/line table/error/read feedback components | PLANNED/reuse canonical P02/P03 UI | Same-name supplier identity, active selection/retain context, stable React versus persisted line IDs | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| frontend/tests/purchasing/ and actual isolated browser test owner | PLANNED | Independent source/form/dirty/revision/assignment/query/unknown-save oracle | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire only D28 exact /app/purchase-orders,/new,/:purchaseOrderId,/:purchaseOrderId/edit paths into actual navigation, thin wrappers and canonical feature/query owners.
2. Implement exact URL->POQuery translation including partially-received slug versus partiallyReceived wire value, applied filters/search/date/sort/page/reset and no cross-query/scope placeholder data.
3. Render exact source list rows/counts, recorded complete detail/line progress/cost/currency/source status and links only when the real destination/producer exists. No fake receipt history/receiving success stub.
4. Implement RHF raw text quantity/cost and required date editing, deliberate zero versus blank, scoped supplier/product/warehouse selectors and checked totals without float/repricing.
5. Keep local field-array keys distinct from server line IDs/new clientKey mapping; apply exact meta.assignments only to the originating successful save, preserving same-product identity/replacement/removal rules.
6. Initialize saved snapshots/source revision deliberately. Retain saved removed-address/name/default context visibly; explicit refresh/reselection uses reviewed current master, supplier change clears incompatible address context.
7. Background refresh/late master/default/source update never overwrites dirty values or adopts new expectedRevision. Stale rejection preserves useful input and requires deliberate reload/review.
8. Ordinary mutations retry:false/no persistence/reconnect queue. Lost response to create/save stays uncertain for that ordinary operation; inspect current authorized records/known source, no K marker, auto-recreate or deduplication by matching values.
9. Render actual loading/empty/no-matches/offline/invalid-filter/error/no-data/same-query-refresh/not-found/stale/save feedback and accessible summary/focus, preserving scope epochs/late response isolation.
10. Keep issue/cancel controls undispatchable until T009's real integration gate is met. Receipt/closure actions and history are planned S02 consumers, not production fake-disabled endpoints masquerading as complete feature.
11. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T008-AC-001 | Exact current routes/read views | Real list/detail/new/edit navigation/query/progress/snapshot/read states work with actual source DTOs | FR-PUR-004 contribution; AS-017-C05; D28 | [P05-S01-T008-VERIFY-001](#p05-s01-t008) |
| P05-S01-T008-AC-002 | Stable complete form save | Correct raw scalar/zero/blank/line identity/meta assignments/select-retain/address/default behavior, no hidden issue/stock | FR-PUR-001; AS-009-C01/C05; AS-015-C05 | [P05-S01-T008-VERIFY-002](#p05-s01-t008) |
| P05-S01-T008-AC-003 | Dirty/revision/scope protected | Background/late replies cannot reprice/adopt new revision/overwrite input or fill retired scope cache | AS-017-C07/C08; AS-010-C05 | [P05-S01-T008-VERIFY-003](#p05-s01-t008) |
| P05-S01-T008-AC-004 | Non-K uncertainty truthful | No posting marker/key/replay promise, queued retry or response-lost create guessed from matching values; safe read inspection retained | D30 sections 6/13; NFR-008 | [P05-S01-T008-VERIFY-004](#p05-s01-t008) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S01-T008-VERIFY-001 — Exact current routes/read views | P05-S01-T008-AC-001; FR-PUR-004 contribution; AS-017-C05; D28; FR-PUR-001/004; BR-006; NFR-006/007/008; AS-009-C01/C05; AS-015-C05; AS-017-C05/C07/C08 | Actual API-backed browser/component/query/header/date/enum/empty/error/navigation assertions; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Real list/detail/new/edit navigation/query/progress/snapshot/read states work with actual source DTOs | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T008-VERIFY-002 — Stable complete form save | P05-S01-T008-AC-002; FR-PUR-001; AS-009-C01/C05; AS-015-C05; FR-PUR-001/004; BR-006; NFR-006/007/008; AS-009-C01/C05; AS-015-C05; AS-017-C05/C07/C08 | Real normal create/reorder/replace/remove/no-op/stale saves and independent DOM/request/returned IDs/source values; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Correct raw scalar/zero/blank/line identity/meta assignments/select-retain/address/default behavior, no hidden issue/stock | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T008-VERIFY-003 — Dirty/revision/scope protected | P05-S01-T008-AC-003; AS-017-C07/C08; AS-010-C05; FR-PUR-001/004; BR-006; NFR-006/007/008; AS-009-C01/C05; AS-015-C05; AS-017-C05/C07/C08 | Actual provider/query/route/source/master delayed response and independent saved-versus-dirty before-after observations; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Background/late replies cannot reprice/adopt new revision/overwrite input or fill retired scope cache | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T008-VERIFY-004 — Non-K uncertainty truthful | P05-S01-T008-AC-004; D30 sections 6/13; NFR-008; FR-PUR-001/004; BR-006; NFR-006/007/008; AS-009-C01/C05; AS-015-C05; AS-017-C05/C07/C08 | Actual request-count/transport-loss/refresh/reconnect/memory/storage tests and safe user-visible feedback; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | No posting marker/key/replay promise, queued retry or response-lost create guessed from matching values; safe read inspection retained | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim actual task; state/checkbox only after required implementation/checks/evidence | P05-S01-T008; P05-S01-T008-AC-001, P05-S01-T008-AC-002, P05-S01-T008-AC-003, P05-S01-T008-AC-004 | NOT STARTED; no run/evidence recorded |
| Parent phase and existing PROGRESS.md | Record actual task/exit contribution without counting prose as implementation | Exact actual phase/procedure/artifact context | Future authorized implementation only; no sibling update while authoring |
| D37 and affected owning specs; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result and resolve real discrepancy | FR-PUR-001/004; BR-006; NFR-006/007/008; AS-009-C01/C05; AS-015-C05; AS-017-C05/C07/C08; cross-file associations UNBOUND until recorded | Preserve limits/FAIL/NOT RUN; no invented task/decision/result |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limit and precise receiving action | T009 adds only qualified real issue/cancel interaction to these actual source views. S02 completes receipt queue/placement/history/closure; source-only current forms remain verifiable independently. | NONE RECORDED; no control/artifact file created by this request |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded | Documentation defines future work only | P05-S01-T008-AC-001, P05-S01-T008-AC-002, P05-S01-T008-AC-003, P05-S01-T008-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependencies before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T009 adds only qualified real issue/cancel interaction to these actual source views. S02 completes receipt queue/placement/history/closure; source-only current forms remain verifiable independently. | NOT STARTED; no earned runtime capability | P05-S01-T008; FR-PUR-001/004; BR-006; NFR-006/007/008; AS-009-C01/C05; AS-015-C05; AS-017-C05/C07/C08 | All applicable later receipt/closure/integrated/native/host/global assertions remain unqualified | Perform only next authorized dependency-ready action after its real prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S01-T009

**Integrate and qualify real issue/cancel review, markers and outcome recovery before dispatch**

- [ ] P05-S01-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Wire actual issue/cancel forms to the qualified normal server source/API/accepted lookup and P04 route-lived client mechanism, earning the first-public-K safety gate before enabling dispatch.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Integrate and qualify real issue/cancel review, markers and outcome recovery before dispatch | Wire actual issue/cancel forms to the qualified normal server source/API/accepted lookup and P04 route-lived client mechanism, earning the first-public-K safety gate before enabling dispatch. | FR-PUR-002/005; BR-023; NFR-003/007/008/014; AS-005-C02/C03/C04/C05/C06/C07/C08; AS-010-C05/C06; AS-017-C07/C08; SG-04 |
| Receiving/downstream boundary | T010/T011 verify remaining required current browser/AT/cross-task branches; current safety failures keep controls gated. S02 reuses same exact owner and must qualify actual receive/close adapters before enabling their own forms. | P05 sections 3/6/8/9/12; D29–D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-002/005; BR-023; NFR-003/007/008/014; AS-005-C02/C03/C04/C05/C06/C07/C08; AS-010-C05/C06; AS-017-C07/C08; SG-04 | P05-GATE-003; P05-VERIFY-009/010/013; D07/D13; D18 sections 5.2/8.1/10/12; D27/D28; D30 section 13/14; D31 section 16 | Wire actual issue/cancel forms to the qualified normal server source/API/accepted lookup and P04 route-lived client mechanism, earning the first-public-K safety gate before enabling dispatch. | P05-S01-T009-AC-001, P05-S01-T009-AC-002, P05-S01-T009-AC-003, P05-S01-T009-AC-004, P05-S01-T009-AC-005 | T010/T011 verify remaining required current browser/AT/cross-task branches; current safety failures keep controls gated. S02 reuses same exact owner and must qualify actual receive/close adapters before enabling their own forms. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T005](#p05-s01-t005) | Entry | Transition a real valid Draft to Issued through the existing accepted coordinator, freezing source facts and locking currency without physical stock, while integrating real accepted public source lookup. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T006](#p05-s01-t006) | Entry | Cancel an entirely unreceived Draft or Issued PO without physical effect, retaining original facts/origin and ordering source/dependency cleanup through the existing accepted mechanism. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T007](#p05-s01-t007) | Entry | Prove the current normal Draft/issue/cancel HTTP and shared source/lookup/control mechanism with real independent replica-set/fault/overlap assertions before browser action consumption. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T008](#p05-s01-t008) | Entry | Provide real scoped list/detail/new/edit consumers of normal Draft APIs with deliberate historical snapshot handling and truthful save/stale/uncertain behavior, without an unqualified keyed action dispatch. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| Actual task-specific action/verification context | Before action | Inspected scripts/constraints and independently owned target/run/app/worker; exact required layer/oracle | NOT RUN; NONE RECORDED | Establish missing resource before that procedure; do not require its own future PASS to start it | Perform authorized scoped implementation/procedure and retain uncertainty before cleanup |
| SG-04 / P05-GATE-003 real source consumer | Before enabling issue/cancel form dispatch | This task's real normal-source/API/lookup/marker/recovery qualification must pass; code/tests can be developed within owned composition first | NOT RUN; NONE RECORDED | No unqualified production dispatch while readiness is being earned | Execute independent real safety assertions, then enable only when they pass |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/purchasing/ typed issue/cancel API adapters, dialogs/reviews and source result/cache bindings | PLANNED; consume actual T008 source views | Exact Expected body/original source/key, deliberate full review, action availability and normal accepted result links | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Existing frontend/src/lib/api/ operation owner, marker/recovery and app providers/query-key factories/OperationOutcomePanel | PLANNED/reuse actual P04/P02 outputs | Same frozen intent/epoch/persist-before-send/outcome/read-only recovery, no feature-owned second coordinator | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Actual issue/cancel API-backed browser/recovery tests under existing isolated test owner | PLANNED | Real server accepted/replayed/unknown result plus raw storage/request/lifetime oracle before enabling action | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Keep form dispatch gated while implementing; use actual normal source/API within owned test composition to earn readiness, not a production test endpoint or P04-only controlled transport fixture.
2. Build deliberate issue review of complete saved supplier/address/warehouse/date/product/quantity/cost/currency and expected-supply/no-physical message. Cancel review permits only current eligible wholly unreceived states and adds no mandatory reason.
3. Capture exact reviewed source revision and immutable Expected/source/action/key/current principal/workspace/epoch in canonical operation owner above route/dialog; never rebuild from refetched current source.
4. Validate/write exact minimal stockroom.operations.v1 marker before Fetch for BOTH nonphysical K actions, using PublicAction/current server-resolved scope and maximum 20 unresolved/2 KiB UTF-8 per marker.
5. Exercise raw stored closed fields and privacy. Full/corrupt/unavailable marker storage blocks new dispatch while safe existing-result/source/history inspection works; no eviction/fallback/persisted body/reasons/costs/DTO/tokens/digest.
6. Configure existing mutation retry:false/networkMode:always with pre-dispatch connectivity check and duplicate local target/action rejection, no offline/reconnect/persistence/resume/serialization queue.
7. Use real protected source-bound POST operations/lookup and GET safe result history; accepted action summary is recorded historical source status/revision, not a replacement current PO DTO.
8. Record valid acceptance before invalidation; refresh actual source/list/supplier/incoming/inventory/blocker/settings consumers where affected, using captured scope and implemented key factories. Failed view refresh remains separate from accepted business result.
9. Run real majority commit with suppressed browser response, authorized lookup, old-key explicit same-memory replay after later legal cancellation/master update and source/result links. No new key to guess original outcome.
10. Verify four bounded read-only lookups after 1/2/4/8 seconds, Retry-After/stop/unresolved/recheck behavior and no generic read-retry multiplier; missing record/later 401/403/422/stale/rolledBack cannot clear earlier unknown.
11. Verify exact original in-memory replay only by deliberate user action/current security. Reload/payload loss means read-only lookup/source/history/operator guidance and disabled replay explanation; no reconstructed Expected revision.
12. Verify route/dialog close/Escape, logout/demo/reauth/principal/workspace/epoch retirement and late accepted/cache/toast/navigation responses; preserve hidden original unresolved minimal marker and isolate new scope.
13. Qualify actual issue and cancel normal API/accepted lookup/storage/replay/negative/uncertainty procedures above before enabling their forms. T010 adds required full current browser/AT qualification; any failed current safety assertion keeps dispatch gated.
14. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T009-AC-001 | Real first K consumed safely | Actual issue/cancel normal source/API/accepted public lookup/replay and marker/outcome integration verified before form dispatch enablement | SG-04; P05-GATE-003; AS-005-C03/C04 | [P05-S01-T009-VERIFY-001](#p05-s01-t009) |
| P05-S01-T009-AC-002 | Marker bounds/privacy enforced | Exact minimal scoped record before Fetch; 20/2 KiB/Unicode/full/corrupt/unavailable cases block new dispatch, never inspection or payload privacy | AS-005-C06; AS-010-C06; D30 section 13 | [P05-S01-T009-VERIFY-002](#p05-s01-t009) |
| P05-S01-T009-AC-003 | Accepted/unknown/refresh separated | Real response loss reconciles original acceptance once; refresh failure stays accepted; later failure/absent lookup never settles prior unknown | AS-005-C02/C05/C07; V31-06/16 | [P05-S01-T009-VERIFY-003](#p05-s01-t009) |
| P05-S01-T009-AC-004 | Recovery bounded and explicit | Four read-only inspections/Retry-After/recheck; no mutation queue, implicit retry/new-key guess/rebase/reconstructed replay after reload | AS-005-C06/C08; NFR-008 | [P05-S01-T009-VERIFY-004](#p05-s01-t009) |
| P05-S01-T009-AC-005 | Access/lifetime/feedback safe | Scope retirement hides old marker/private data, late replies cannot populate new context; close view/Escape preserves truthful outcome and accessible guidance | AS-010-C05/C06; AS-017-C07/C08 | [P05-S01-T009-VERIFY-005](#p05-s01-t009) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S01-T009-VERIFY-001 — Real first K consumed safely | P05-S01-T009-AC-001; SG-04; P05-GATE-003; AS-005-C03/C04; FR-PUR-002/005; BR-023; NFR-003/007/008/014; AS-005-C02/C03/C04/C05/C06/C07/C08; AS-010-C05/C06; AS-017-C07/C08; SG-04 | Owned API-backed browser with real Draft/issue/cancel/evidence; independent request order/identity and current source/history results; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Actual issue/cancel normal source/API/accepted public lookup/replay and marker/outcome integration verified before form dispatch enablement | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T009-VERIFY-002 — Marker bounds/privacy enforced | P05-S01-T009-AC-002; AS-005-C06; AS-010-C06; D30 section 13; FR-PUR-002/005; BR-023; NFR-003/007/008/014; AS-005-C02/C03/C04/C05/C06/C07/C08; AS-010-C05/C06; AS-017-C07/C08; SG-04 | Actual raw sessionStorage bytes/fields/19-20-21/adjacent UTF-8/throw/parse/forged scope and no-network oracle; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Exact minimal scoped record before Fetch; 20/2 KiB/Unicode/full/corrupt/unavailable cases block new dispatch, never inspection or payload privacy | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T009-VERIFY-003 — Accepted/unknown/refresh separated | P05-S01-T009-AC-003; AS-005-C02/C05/C07; V31-06/16; FR-PUR-002/005; BR-023; NFR-003/007/008/014; AS-005-C02/C03/C04/C05/C06/C07/C08; AS-010-C05/C06; AS-017-C07/C08; SG-04 | Actual real commit/response/lookup/refetch faults and independently ordered original-versus-attempt/captured scope observations; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Real response loss reconciles original acceptance once; refresh failure stays accepted; later failure/absent lookup never settles prior unknown | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T009-VERIFY-004 — Recovery bounded and explicit | P05-S01-T009-AC-004; AS-005-C06/C08; NFR-008; FR-PUR-002/005; BR-023; NFR-003/007/008/014; AS-005-C02/C03/C04/C05/C06/C07/C08; AS-010-C05/C06; AS-017-C07/C08; SG-04 | Actual clock/request count/method/frozen body/storage/reconnect/reload/payload-loss/explicit click oracle; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Four read-only inspections/Retry-After/recheck; no mutation queue, implicit retry/new-key guess/rebase/reconstructed replay after reload | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T009-VERIFY-005 — Access/lifetime/feedback safe | P05-S01-T009-AC-005; AS-010-C05/C06; AS-017-C07/C08; FR-PUR-002/005; BR-023; NFR-003/007/008/014; AS-005-C02/C03/C04/C05/C06/C07/C08; AS-010-C05/C06; AS-017-C07/C08; SG-04 | Actual old/new principal/workspace/demo/reauth/provider/route/cache/toast/navigation/browser observations; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Scope retirement hides old marker/private data, late replies cannot populate new context; close view/Escape preserves truthful outcome and accessible guidance | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim actual task; state/checkbox only after required implementation/checks/evidence | P05-S01-T009; P05-S01-T009-AC-001, P05-S01-T009-AC-002, P05-S01-T009-AC-003, P05-S01-T009-AC-004, P05-S01-T009-AC-005 | NOT STARTED; no run/evidence recorded |
| Parent phase and existing PROGRESS.md | Record actual task/exit contribution without counting prose as implementation | Exact actual phase/procedure/artifact context | Future authorized implementation only; no sibling update while authoring |
| D37 and affected owning specs; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result and resolve real discrepancy | FR-PUR-002/005; BR-023; NFR-003/007/008/014; AS-005-C02/C03/C04/C05/C06/C07/C08; AS-010-C05/C06; AS-017-C07/C08; SG-04; cross-file associations UNBOUND until recorded | Preserve limits/FAIL/NOT RUN; no invented task/decision/result |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limit and precise receiving action | T010/T011 verify remaining required current browser/AT/cross-task branches; current safety failures keep controls gated. S02 reuses same exact owner and must qualify actual receive/close adapters before enabling their own forms. | NONE RECORDED; no control/artifact file created by this request |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded | Documentation defines future work only | P05-S01-T009-AC-001, P05-S01-T009-AC-002, P05-S01-T009-AC-003, P05-S01-T009-AC-004, P05-S01-T009-AC-005 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependencies before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T010/T011 verify remaining required current browser/AT/cross-task branches; current safety failures keep controls gated. S02 reuses same exact owner and must qualify actual receive/close adapters before enabling their own forms. | NOT STARTED; no earned runtime capability | P05-S01-T009; FR-PUR-002/005; BR-023; NFR-003/007/008/014; AS-005-C02/C03/C04/C05/C06/C07/C08; AS-010-C05/C06; AS-017-C07/C08; SG-04 | All applicable later receipt/closure/integrated/native/host/global assertions remain unqualified | Perform only next authorized dependency-ready action after its real prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S01-T010

**Qualify current purchasing screens, keyboard, accessibility and access lifetimes**

- [ ] P05-S01-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify the actual API-backed source/Draft/issue/cancel screens and required current browser/assistive/style states, preserving every missing required lane as open acceptance.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify current purchasing screens, keyboard, accessibility and access lifetimes | Verify the actual API-backed source/Draft/issue/cancel screens and required current browser/assistive/style states, preserving every missing required lane as open acceptance. | FR-PUR-001/002/004/005; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05/C06; V34-18/19 |
| Receiving/downstream boundary | T011/T012 consume actual current lane results and precise unavailable conditions. Required current failures remain open; S02 adds its own complete receive/history/closure screen qualification. | P05 sections 3/6/8/9/12; D29–D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-001/002/004/005; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05/C06; V34-18/19 | P05-VERIFY-012/013/014; D08/D26/D27/D28; D34 section 13; current route/query/recovery contracts | Verify the actual API-backed source/Draft/issue/cancel screens and required current browser/assistive/style states, preserving every missing required lane as open acceptance. | P05-S01-T010-AC-001, P05-S01-T010-AC-002, P05-S01-T010-AC-003, P05-S01-T010-AC-004 | T011/T012 consume actual current lane results and precise unavailable conditions. Required current failures remain open; S02 adds its own complete receive/history/closure screen qualification. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T008](#p05-s01-t008) | Entry | Provide real scoped list/detail/new/edit consumers of normal Draft APIs with deliberate historical snapshot handling and truthful save/stale/uncertain behavior, without an unqualified keyed action dispatch. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T009](#p05-s01-t009) | Entry | Wire actual issue/cancel forms to the qualified normal server source/API/accepted lookup and P04 route-lived client mechanism, earning the first-public-K safety gate before enabling dispatch. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| Actual task-specific action/verification context | Before action | Inspected scripts/constraints and independently owned target/run/app/worker; exact required layer/oracle | NOT RUN; NONE RECORDED | Establish missing resource before that procedure; do not require its own future PASS to start it | Perform authorized scoped implementation/procedure and retain uncertainty before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual purchasing pages/components/forms/dialogs/shared operation binding and targeted tests | PLANNED prior task outputs | Fix current view/error/review/history/context defects without adding S02 routes/stubs | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Actual tests/e2e/ owner and keyboard/NVDA/style procedure under D34 | PLANNED; inspect actual scripts/resources | Current engines/viewports/AT/lifetime evidence, not inferred DOM/native behavior | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual browser binaries/channels/versions/OS/DPR/viewport/input/AT/runtime source context and isolated app/session fixtures; identify required current lanes before testing.
2. Exercise real list/new/edit/detail and issue/cancel reviews with normal API data, recorded versus live master labels, long text/many lines/date/currency, empty/no-match/load/error/paused/stale/accepted/unknown/refresh-failed states.
3. Qualify supported stable Windows Chrome/Edge/Firefox and actual Playwright Chromium/Firefox/WebKit as selected in D34; do not infer one engine's pass for all.
4. Use applicable 320x800,390x844,768x1024,1024x768,1440x900; every evaluated screen at least 390/1440. Touch Chromium/WebKit390 portrait/landscape is explicitly emulation, not native device proof.
5. Use actual keyboard and NVDA+Edge for labeled supplier/product/date/quantity/cost controls, stable rows, summary/field errors, list navigation and review/dialog focus/announcement behavior.
6. Verify pending/unknown Close view/Escape and back-to-edit semantics, no focus/network prison or repeated polling live announcements/toasts; closing never claims server cancellation.
7. Check contrast, 200% text/zoom,320 CSS-pixel reflow, user spacing, forced colors, reduced motion and responsive complete reviews; no hidden unreviewed lines or inaccessible status.
8. Exercise actual dirty form/refetch/filter/history/back/route/unmount/storage/reload/access retirement and late current-result paths where affected; no cross-scope cache/link/toast or discarded original unknown.
9. Capture actual observations/limits safely; missing required current browser/AT/resource remains NOT RUN and blocks its acceptance, cannot be deferred wholesale to P12. Native/host extensions remain their actual later owners.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T010-AC-001 | Current engines/layout qualify | All required current supported lanes/screens/states pass with actual recorded environment or remain open | V34-18/19; D34 section 13 | [P05-S01-T010-VERIFY-001](#p05-s01-t010) |
| P05-S01-T010-AC-002 | Keyboard/assistive/style usable | Real labels/error/focus/announcements/reflow/contrast/spacing/motion and complete bounded review usable | AS-017-C09/C10; NFR-006 | [P05-S01-T010-VERIFY-002](#p05-s01-t010) |
| P05-S01-T010-AC-003 | Close/dirty/lifetimes truthful | Pending/unknown close, stale/dirty fields, old-epoch outcomes and accepted-refresh warning preserve safe source/intent/access | AS-017-C07/C08; AS-010-C05/C06 | [P05-S01-T010-VERIFY-003](#p05-s01-t010) |
| P05-S01-T010-AC-004 | Scope/evidence precise | No S02 receipt/closure, complete global AS, native/host/restore or mocked visual proof claimed | NFR-014/018; P05 section 12 | [P05-S01-T010-VERIFY-004](#p05-s01-t010) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S01-T010-VERIFY-001 — Current engines/layout qualify | P05-S01-T010-AC-001; V34-18/19; D34 section 13; FR-PUR-001/002/004/005; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05/C06; V34-18/19 | Actual API-backed browser/input/viewport/version/OS/DPR evidence; no static/engine/native substitution; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | All required current supported lanes/screens/states pass with actual recorded environment or remain open | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T010-VERIFY-002 — Keyboard/assistive/style usable | P05-S01-T010-AC-002; AS-017-C09/C10; NFR-006; FR-PUR-001/002/004/005; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05/C06; V34-18/19 | Actual keyboard/NVDA+Edge/manual/computed style observations and independent expected interactions; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Real labels/error/focus/announcements/reflow/contrast/spacing/motion and complete bounded review usable | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T010-VERIFY-003 — Close/dirty/lifetimes truthful | P05-S01-T010-AC-003; AS-017-C07/C08; AS-010-C05/C06; FR-PUR-001/002/004/005; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05/C06; V34-18/19 | Actual navigation/provider/storage/late response/error/review procedure, request/cache/DOM oracle; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Pending/unknown close, stale/dirty fields, old-epoch outcomes and accepted-refresh warning preserve safe source/intent/access | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T010-VERIFY-004 — Scope/evidence precise | P05-S01-T010-AC-004; NFR-014/018; P05 section 12; FR-PUR-001/002/004/005; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05/C06; V34-18/19 | Actual observed artifact/privacy/current-versus-later screen/assertion map; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | No S02 receipt/closure, complete global AS, native/host/restore or mocked visual proof claimed | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim actual task; state/checkbox only after required implementation/checks/evidence | P05-S01-T010; P05-S01-T010-AC-001, P05-S01-T010-AC-002, P05-S01-T010-AC-003, P05-S01-T010-AC-004 | NOT STARTED; no run/evidence recorded |
| Parent phase and existing PROGRESS.md | Record actual task/exit contribution without counting prose as implementation | Exact actual phase/procedure/artifact context | Future authorized implementation only; no sibling update while authoring |
| D37 and affected owning specs; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result and resolve real discrepancy | FR-PUR-001/002/004/005; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05/C06; V34-18/19; cross-file associations UNBOUND until recorded | Preserve limits/FAIL/NOT RUN; no invented task/decision/result |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limit and precise receiving action | T011/T012 consume actual current lane results and precise unavailable conditions. Required current failures remain open; S02 adds its own complete receive/history/closure screen qualification. | NONE RECORDED; no control/artifact file created by this request |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded | Documentation defines future work only | P05-S01-T010-AC-001, P05-S01-T010-AC-002, P05-S01-T010-AC-003, P05-S01-T010-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependencies before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T011/T012 consume actual current lane results and precise unavailable conditions. Required current failures remain open; S02 adds its own complete receive/history/closure screen qualification. | NOT STARTED; no earned runtime capability | P05-S01-T010; FR-PUR-001/002/004/005; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05/C06; V34-18/19 | All applicable later receipt/closure/integrated/native/host/global assertions remain unqualified | Perform only next authorized dependency-ready action after its real prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S01-T011

**Run affected integration checks and audit current-to-S02 consumer readiness**

- [ ] P05-S01-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Reconcile actual current code/contract/source/API/UI/check scope and fix introduced integration regressions before declaring the source handoff safe, without repeating valid unchanged unrelated suites.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Run affected integration checks and audit current-to-S02 consumer readiness | Reconcile actual current code/contract/source/API/UI/check scope and fix introduced integration regressions before declaring the source handoff safe, without repeating valid unchanged unrelated suites. | FR-PUR-001/002/004/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-08/13/19/21/24 |
| Receiving/downstream boundary | T012 reconciles current implementation/check/evidence records. No receiving sprint task is assigned by completing this review; actual S02 atomic bindings remain UNBOUND until authored. | P05 sections 3/6/8/9/12; D29–D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-001/002/004/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-08/13/19/21/24 | P05-VERIFY-001–004/007–015 applicable current branches; P05-EXIT-007/008/009/010/014–020 contributions; D34/D35/Evidence | Reconcile actual current code/contract/source/API/UI/check scope and fix introduced integration regressions before declaring the source handoff safe, without repeating valid unchanged unrelated suites. | P05-S01-T011-AC-001, P05-S01-T011-AC-002, P05-S01-T011-AC-003, P05-S01-T011-AC-004 | T012 reconciles current implementation/check/evidence records. No receiving sprint task is assigned by completing this review; actual S02 atomic bindings remain UNBOUND until authored. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T002](#p05-s01-t002) | Entry | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T003](#p05-s01-t003) | Entry | Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T004](#p05-s01-t004) | Entry | Expose actual safe purchase lists/details and composable current source/expectation/dependency readers needed by lookup, archive, inventory and future receiving, without fake history or report implementation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T005](#p05-s01-t005) | Entry | Transition a real valid Draft to Issued through the existing accepted coordinator, freezing source facts and locking currency without physical stock, while integrating real accepted public source lookup. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T006](#p05-s01-t006) | Entry | Cancel an entirely unreceived Draft or Issued PO without physical effect, retaining original facts/origin and ordering source/dependency cleanup through the existing accepted mechanism. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T007](#p05-s01-t007) | Entry | Prove the current normal Draft/issue/cancel HTTP and shared source/lookup/control mechanism with real independent replica-set/fault/overlap assertions before browser action consumption. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T008](#p05-s01-t008) | Entry | Provide real scoped list/detail/new/edit consumers of normal Draft APIs with deliberate historical snapshot handling and truthful save/stale/uncertain behavior, without an unqualified keyed action dispatch. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T009](#p05-s01-t009) | Entry | Wire actual issue/cancel forms to the qualified normal server source/API/accepted lookup and P04 route-lived client mechanism, earning the first-public-K safety gate before enabling dispatch. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T010](#p05-s01-t010) | Entry | Verify the actual API-backed source/Draft/issue/cancel screens and required current browser/assistive/style states, preserving every missing required lane as open acceptance. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| Actual task-specific action/verification context | Before action | Inspected scripts/constraints and independently owned target/run/app/worker; exact required layer/oracle | NOT RUN; NONE RECORDED | Establish missing resource before that procedure; do not require its own future PASS to start it | Perform authorized scoped implementation/procedure and retain uncertainty before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual changed contracts/backend/frontend/module graph/scripts/tests and current source/read consumers | PLANNED outputs of prior tasks | Relevant nonempty quality/build/type/API/replica/browser checks and exact source/DTO/consumer consistency | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Actual sanitized task-owned artifacts and independent source/control/evidence/query oracle | NONE RECORDED at authoring | Revision/worktree/date/target/layer/procedure/expected/actual/limits/failure history | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual diff/source/constraints/manifests/scripts/selectors and valid unchanged earlier evidence; reuse qualified unchanged proof and rerun affected/failed branches.
2. Run actual relevant format/lint/typecheck/build/export graph/unit/component/API/replica/browser checks with nonempty independent assertions appropriate to the changed code.
3. Trace a normal no-opening PO100 Draft->issue->read/open100 and independent eligible Draft/Issued cancellations through actual API/UI/lookup/current inventory/incoming/source result paths.
4. Audit source row/meta/assignments/selection/snapshots/material no-op and current revalidation/controls across server and client; status slug mapping and historical accepted summary never become current full DTO.
5. Confirm same P04 runner/identity/mandatory accepted recheck/reconfirmation and privacy/current-authority behavior remain valid; fix unsafe consumer rather than relax transaction/lookup/schema guarantees.
6. Verify actual first K forms qualified before enabling dispatch; review marker/frozen body/no queue/response loss/read-only recovery/payload loss/current epoch and browser/AT results. Preserve required FAIL/NOT RUN.
7. Inspect real module/public read composition for S02: actual source/locked facts/original progress/state/revision and trusted stock/master/accepted/lookup/client interfaces, not hand-built issued/partial fixture.
8. Audit all current source/strict/security/race/fault/resource/evidence assertions and independently owned cleanup after uncertain command quiescence; no payload/key/digest/credentials/session/private canary leak.
9. Preserve actual partial/received cancellation denial, receipt/cancel/close races, valid40/invalid41, physical receipt/closed effects and full AS-001/D32/report/host/native/restore obligations for exact receiving owners.
10. Do not require sprint/phase DONE as a prerequisite to this procedure. This task earns current verification and readiness, T012 reconciles final records afterward.
11. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T011-AC-001 | Actual relevant checks pass | Required current nonempty source/contract/API/replica/UI/browser/AT checks agree or exact required gap remains open | D34; V34-08/19/21/24 | [P05-S01-T011-VERIFY-001](#p05-s01-t011) |
| P05-S01-T011-AC-002 | Real current scenario coherent | Draft/issue/unreceived cancellation/lookup/UI/current incoming/source result agree with independent full record/effect oracle | AS-001-C01; AS-002-C06 contribution; V34-13 | [P05-S01-T011-VERIFY-002](#p05-s01-t011) |
| P05-S01-T011-AC-003 | Source handoff safe | S02 can consume actual issued frozen PO/control/stock/accepted/source-read/client interfaces without temporary bypass | P05-GATE-004; SG-04 | [P05-S01-T011-VERIFY-003](#p05-s01-t011) |
| P05-S01-T011-AC-004 | Scope/resource/privacy honest | No fake later accepted record/full-scenario pass/unsafe cleanup or sensitive evidence; failures retained | NFR-012/014/018; P05 section 12 | [P05-S01-T011-VERIFY-004](#p05-s01-t011) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S01-T011-VERIFY-001 — Actual relevant checks pass | P05-S01-T011-AC-001; D34; V34-08/19/21/24; FR-PUR-001/002/004/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-08/13/19/21/24 | Inspect actual scripts/assertions/results/revision/target/layer; no invented command exit or redundant unrelated rerun; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Required current nonempty source/contract/API/replica/UI/browser/AT checks agree or exact required gap remains open | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T011-VERIFY-002 — Real current scenario coherent | P05-S01-T011-AC-002; AS-001-C01; AS-002-C06 contribution; V34-13; FR-PUR-001/002/004/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-08/13/19/21/24 | Actual normal-source no-opening and independent cancellation browser/API/coherent DB end-to-end observations; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Draft/issue/unreceived cancellation/lookup/UI/current incoming/source result agree with independent full record/effect oracle | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T011-VERIFY-003 — Source handoff safe | P05-S01-T011-AC-003; P05-GATE-004; SG-04; FR-PUR-001/002/004/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-08/13/19/21/24 | Actual receiving interface/producer proof review, exact source/result identities and guarded future action boundary; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | S02 can consume actual issued frozen PO/control/stock/accepted/source-read/client interfaces without temporary bypass | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T011-VERIFY-004 — Scope/resource/privacy honest | P05-S01-T011-AC-004; NFR-012/014/018; P05 section 12; FR-PUR-001/002/004/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-08/13/19/21/24 | Actual fixture/write-set/context/artifact/ownership/late-settlement/forward-reverse mapping review; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | No fake later accepted record/full-scenario pass/unsafe cleanup or sensitive evidence; failures retained | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim actual task; state/checkbox only after required implementation/checks/evidence | P05-S01-T011; P05-S01-T011-AC-001, P05-S01-T011-AC-002, P05-S01-T011-AC-003, P05-S01-T011-AC-004 | NOT STARTED; no run/evidence recorded |
| Parent phase and existing PROGRESS.md | Record actual task/exit contribution without counting prose as implementation | Exact actual phase/procedure/artifact context | Future authorized implementation only; no sibling update while authoring |
| D37 and affected owning specs; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result and resolve real discrepancy | FR-PUR-001/002/004/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-08/13/19/21/24; cross-file associations UNBOUND until recorded | Preserve limits/FAIL/NOT RUN; no invented task/decision/result |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limit and precise receiving action | T012 reconciles current implementation/check/evidence records. No receiving sprint task is assigned by completing this review; actual S02 atomic bindings remain UNBOUND until authored. | NONE RECORDED; no control/artifact file created by this request |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded | Documentation defines future work only | P05-S01-T011-AC-001, P05-S01-T011-AC-002, P05-S01-T011-AC-003, P05-S01-T011-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependencies before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T012 reconciles current implementation/check/evidence records. No receiving sprint task is assigned by completing this review; actual S02 atomic bindings remain UNBOUND until authored. | NOT STARTED; no earned runtime capability | P05-S01-T011; FR-PUR-001/002/004/005; BR-002/005/006/008/020/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-08/13/19/21/24 | All applicable later receipt/closure/integrated/native/host/global assertions remain unqualified | Perform only next authorized dependency-ready action after its real prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S01-T012

**Reconcile sprint records and hand off exact issued-source capability**

- [ ] P05-S01-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Bind actual current source/check/evidence results to stable task/assertion/requirements records and state the precise ready S02 action and every unqualified later branch.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Reconcile sprint records and hand off exact issued-source capability | Bind actual current source/check/evidence results to stable task/assertion/requirements records and state the precise ready S02 action and every unqualified later branch. | NFR-018; AS-018-C07; FR-PUR-001/002/004/005; P05-EXIT-002/005/006/020 |
| Receiving/downstream boundary | Actual next authorized S02 dependency-ready task or exact missing capability/context; tasks UNBOUND until its sprint exists. Only this requested sprint file is written during current authoring. | P05 sections 3/6/8/9/12; D29–D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; FR-PUR-001/002/004/005; P05-EXIT-002/005/006/020 | Protocol; P05 sections 5/8/9/12; D37 section 14; existing PROGRESS/HANDOFF/DEC/BLK/Evidence; master/schedule | Bind actual current source/check/evidence results to stable task/assertion/requirements records and state the precise ready S02 action and every unqualified later branch. | P05-S01-T012-AC-001, P05-S01-T012-AC-002, P05-S01-T012-AC-003, P05-S01-T012-AC-004 | Actual next authorized S02 dependency-ready task or exact missing capability/context; tasks UNBOUND until its sprint exists. Only this requested sprint file is written during current authoring. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T001](#p05-s01-t001) | Entry | Establish the real P03/P04/P02 contracts, safe target and remaining implementation before consuming them for purchasing; documentation authoring is not starting an implementation session. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T002](#p05-s01-t002) | Entry | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T003](#p05-s01-t003) | Entry | Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T004](#p05-s01-t004) | Entry | Expose actual safe purchase lists/details and composable current source/expectation/dependency readers needed by lookup, archive, inventory and future receiving, without fake history or report implementation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T005](#p05-s01-t005) | Entry | Transition a real valid Draft to Issued through the existing accepted coordinator, freezing source facts and locking currency without physical stock, while integrating real accepted public source lookup. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T006](#p05-s01-t006) | Entry | Cancel an entirely unreceived Draft or Issued PO without physical effect, retaining original facts/origin and ordering source/dependency cleanup through the existing accepted mechanism. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T007](#p05-s01-t007) | Entry | Prove the current normal Draft/issue/cancel HTTP and shared source/lookup/control mechanism with real independent replica-set/fault/overlap assertions before browser action consumption. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T008](#p05-s01-t008) | Entry | Provide real scoped list/detail/new/edit consumers of normal Draft APIs with deliberate historical snapshot handling and truthful save/stale/uncertain behavior, without an unqualified keyed action dispatch. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T009](#p05-s01-t009) | Entry | Wire actual issue/cancel forms to the qualified normal server source/API/accepted lookup and P04 route-lived client mechanism, earning the first-public-K safety gate before enabling dispatch. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T010](#p05-s01-t010) | Entry | Verify the actual API-backed source/Draft/issue/cancel screens and required current browser/assistive/style states, preserving every missing required lane as open acceptance. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T011](#p05-s01-t011) | Entry | Reconcile actual current code/contract/source/API/UI/check scope and fix introduced integration regressions before declaring the source handoff safe, without repeating valid unchanged unrelated suites. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| Actual task-specific action/verification context | Before action | Inspected scripts/constraints and independently owned target/run/app/worker; exact required layer/oracle | NOT RUN; NONE RECORDED | Establish missing resource before that procedure; do not require its own future PASS to start it | Perform authorized scoped implementation/procedure and retain uncertainty before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint, parent P05 phase, Documents/37_Requirements_Traceability_Matrix.md and existing Implementation control records | Existing docs; update only during authorized implementation | Exact task/index/phase/progress/traceability/evidence/decision/blocker/handoff agreement | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Actual receiving source/stock/recovery interfaces and scoped artifact context | PLANNED task outputs; no evidence at authoring | Precise capability/remaining assertion/next task or UNBOUND association, no invented external task ID | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Review actual T001–T011 implementation/checks and all required sprint exits; do not require this task's own future DONE or phase DONE before starting the review.
2. Resolve genuine schema/wire/source/control/recovery discrepancy in owning specification and existing decisions/blockers during authorized implementation; no silent waiver or alternative duplicate contract.
3. Bind exact requirement/AS/task/local AC/VERIFY/V/source/revision-or-worktree/target/layer/result/safe artifact through D37 section 14. Preserve independent branch limits and original FAIL/NOT RUN history.
4. Update canonical task states/checkboxes only after required acceptance/evidence/records agree; derive sprint index and parent/progress summaries from actual records, no authoring count as implementation.
5. Record actual HANDOFF branch/worktree/current task, completed/pending procedures, exact blocker/resource/uncertain intent and next authorized dependency-ready task; unauthored S02 atomic association stays UNBOUND.
6. Hand actual S02 source/API/DTO/locked snapshots/original review/progress/control/lookup/client fixtures and exact consumed interfaces, including real source binding and known historical accepted versus current source separation.
7. Require S02 normal receipts and closure to qualify actual accepted source/effect/lookup/marker/API/UI/race/fault branches before their first dispatch; no reuse of an issue-only pass as full receiving safety.
8. Retain current partial contributions: FR-PUR-004 basic detail only; AS-002-C06 cancellation only; AS-005 lifecycle support not receipt/shipment global completion. Complete AS-001/S02/D32/report/native/host/restore gates remain open.
9. Keep P05 NOT STARTED/IN PROGRESS/BLOCKED/DONE derived from actual both-sprint phase scope; S01 completion alone does not complete M2 or release. No automatic commit/merge/push/deploy/next-file generation.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T012-AC-001 | Current records reconciled | Task/assertion/check/index/phase/progress/evidence and exact next action agree without fabricated pass or hidden gap | AS-018-C07; protocol completion rule | [P05-S01-T012-VERIFY-001](#p05-s01-t012) |
| P05-S01-T012-AC-002 | Traceability scoped | Real source/AS/task/AC/VERIFY/V/context/artifact forward-reverse associations, current versus later proof exact | D37 section 14; Evidence guide | [P05-S01-T012-VERIFY-002](#p05-s01-t012) |
| P05-S01-T012-AC-003 | S02 handoff concrete | Actual safe issued source/frozen facts/current source/stock/lookup/recovery interfaces and precise next ready task or UNBOUND dependency | P05-GATE-004; P05-EXIT-020 | [P05-S01-T012-VERIFY-003](#p05-s01-t012) |
| P05-S01-T012-AC-004 | Phase/global remainder retained | No claim of receipt/closure/full AS/global seed/report/native/host/restore or release completion from S01 | P05 sections 3/8/9/12 | [P05-S01-T012-VERIFY-004](#p05-s01-t012) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S01-T012-VERIFY-001 — Current records reconciled | P05-S01-T012-AC-001; AS-018-C07; protocol completion rule; NFR-018; AS-018-C07; FR-PUR-001/002/004/005; P05-EXIT-002/005/006/020 | Independent actual source/records/check/artifact comparison and retained failure history; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Task/assertion/check/index/phase/progress/evidence and exact next action agree without fabricated pass or hidden gap | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T012-VERIFY-002 — Traceability scoped | P05-S01-T012-AC-002; D37 section 14; Evidence guide; NFR-018; AS-018-C07; FR-PUR-001/002/004/005; P05-EXIT-002/005/006/020 | Actual record binding and artifact/privacy/revision/target/layer review; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Real source/AS/task/AC/VERIFY/V/context/artifact forward-reverse associations, current versus later proof exact | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T012-VERIFY-003 — S02 handoff concrete | P05-S01-T012-AC-003; P05-GATE-004; P05-EXIT-020; NFR-018; AS-018-C07; FR-PUR-001/002/004/005; P05-EXIT-002/005/006/020 | Inspect actual receiving record/interface/producer evidence and required new adapter/form qualification; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | Actual safe issued source/frozen facts/current source/stock/lookup/recovery interfaces and precise next ready task or UNBOUND dependency | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |
| P05-S01-T012-VERIFY-004 — Phase/global remainder retained | P05-S01-T012-AC-004; P05 sections 3/8/9/12; NFR-018; AS-018-C07; FR-PUR-001/002/004/005; P05-EXIT-002/005/006/020 | Exact remaining assertion/receiving owner map; no component/family-only PASS; use the actual inspected test owners/selectors in section 4 and independently expected source/target results. | No claim of receipt/closure/full AS/global seed/report/native/host/restore or release completion from S01 | NOT RUN | NONE RECORDED; no execution date/revision/target is claimed | Execute at the specified layer in owned context. Required current gaps remain open; precise later normal-source/native/host obligations are not credited. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim actual task; state/checkbox only after required implementation/checks/evidence | P05-S01-T012; P05-S01-T012-AC-001, P05-S01-T012-AC-002, P05-S01-T012-AC-003, P05-S01-T012-AC-004 | NOT STARTED; no run/evidence recorded |
| Parent phase and existing PROGRESS.md | Record actual task/exit contribution without counting prose as implementation | Exact actual phase/procedure/artifact context | Future authorized implementation only; no sibling update while authoring |
| D37 and affected owning specs; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result and resolve real discrepancy | NFR-018; AS-018-C07; FR-PUR-001/002/004/005; P05-EXIT-002/005/006/020; cross-file associations UNBOUND until recorded | Preserve limits/FAIL/NOT RUN; no invented task/decision/result |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limit and precise receiving action | Actual next authorized S02 dependency-ready task or exact missing capability/context; tasks UNBOUND until its sprint exists. Only this requested sprint file is written during current authoring. | NONE RECORDED; no control/artifact file created by this request |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded | Documentation defines future work only | P05-S01-T012-AC-001, P05-S01-T012-AC-002, P05-S01-T012-AC-003, P05-S01-T012-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependencies before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual next authorized S02 dependency-ready task or exact missing capability/context; tasks UNBOUND until its sprint exists. Only this requested sprint file is written during current authoring. | NOT STARTED; no earned runtime capability | P05-S01-T012; NFR-018; AS-018-C07; FR-PUR-001/002/004/005; P05-EXIT-002/005/006/020 | All applicable later receipt/closure/integrated/native/host/global assertions remain unqualified | Perform only next authorized dependency-ready action after its real prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P05-S01-INTEGRATION-001 — strict stored/wire/row identity | T002/T003/T004; P05-VERIFY-001/002; V34-01/02/08; V31-15 | Independent raw BSON/index/schema/scalar/reference/selection/meta/DTO corpus and actual API/replica; no expected value from production mapper | Exact D29/D30 fields/identity/bounds/no-op/assignments/no raw controls/key/digest leak | NOT RUN | NONE RECORDED; planned procedure; actual source/target/layer/environment/result/limits must be bound during implementation |
| P05-S01-INTEGRATION-002 — valid Draft/snapshot/unit/currency semantics | T003/T008; P05-VERIFY-002; AS-009-C01/C05; AS-015-C05/C06 | Normal source create/replace/reorder/product replacement/retain/select/saved 1250/current 1500/address removal/warehouse rename; actual API/form and independent records | Stable intended identities/snapshots, no repricing/dirty revision adoption, correct unit/data guard, no stock/incoming/new posting lock | NOT RUN | NONE RECORDED; planned procedure; actual source/target/layer/environment/result/limits must be bound during implementation |
| P05-S01-INTEGRATION-003 — real no-opening issue | T005/T007/T009/T011; P05-VERIFY-003; AS-001-C01 | Normal PO100 with H0/R0/A0, no opening; actual source/API/UI/accepted lookup/lock and complete independent physical/source oracle | Issued/open100 with exact stamp/lock and no receipt/balance materialization/reservation/movement effect | NOT RUN | NONE RECORDED; planned procedure; actual source/target/layer/environment/result/limits must be bound during implementation |
| P05-S01-INTEGRATION-004 — two cancel origins and history | T006/T007/T009/T011; P05-VERIFY-004 cancellation; AS-002-C06 contribution | Separate real Draft cancel and Issued cancel source fixtures; new invalid/stale/foreign/terminal versus old accepted replay | Cancelled/open0 with original ordered/cost/date/currency/nullable issued retained, no physical change or lock/use reset | NOT RUN | NONE RECORDED; planned procedure; actual source/target/layer/environment/result/limits must be bound during implementation |
| P05-S01-INTEGRATION-005 — source/master/dependency races | T003/T005/T006/T007; P05-VERIFY-007 current; V31-04/11/12; V34-21 | Actual legal edit/issue/cancel/archive/selection/settings writers, separate sessions, pre-fence A-first/B-first/simultaneous plus ten fresh overlaps per critical initial race | One legal ordering, no stale overwrite/duplicate lifecycle/orphan dependency, exact current control/frozen currency invariants | NOT RUN | NONE RECORDED; planned procedure; actual source/target/layer/environment/result/limits must be bound during implementation |
| P05-S01-INTEGRATION-006 — definite complete rollback | T003/T005/T006/T007; P05-VERIFY-008; V31-01 | Fault after each applicable user/workspace/master/unit/source/lock/operation write and before commit in real owned replica, independent coherent baseline | No partial current-attempt source/control/use/lock/evidence/physical effect; unrelated existing facts preserved | NOT RUN | NONE RECORDED; planned procedure; actual source/target/layer/environment/result/limits must be bound during implementation |
| P05-S01-INTEGRATION-007 — actual public lookup/key/replay/reconfirmation | T004/T005/T006/T007/T009; P05-VERIFY-009; V31-05/13; SG-04 | Actual accepted issue/cancel records/current scoped source reader and original input/key, changed source/revision, new-key repeat, preflight gap and fresh-majority fault | Safe accepted/unresolved/key conflict/source binding, old revision replay before new-state gates, no replay control writes or fabricated accepted public rows | NOT RUN | NONE RECORDED; planned procedure; actual source/target/layer/environment/result/limits must be bound during implementation |
| P05-S01-INTEGRATION-008 — commit/response loss/restart/late work | T005–T007/T009/T011; P05-VERIFY-010; V31-06/17 | Actual normal lifecycle majority commit/driver/transport/evidence outage/restart, actual measured same-runner resource budget/settlement and original-versus-attempt oracle | Ambiguity never starts new body/new key; old unknown survives later error/absence; known acceptance survives delivery/refetch failure | NOT RUN | NONE RECORDED; planned procedure; actual source/target/layer/environment/result/limits must be bound during implementation |
| P05-S01-INTEGRATION-009 — workspace/security/family/demo/both plans | T003–T007/T009; P05-VERIFY-011; V31-13 | Independent foreign source/contact/customer/product/location/filter/result canaries, current sessions/CSRF/origin/method/header/shape and explicit demo context with owner cookie | Both private plans support purchasing; no wrong-family/foreign disclosure/business writes, demo private lookup/write bypass or accidental Pro gate | NOT RUN | NONE RECORDED; planned procedure; actual source/target/layer/environment/result/limits must be bound during implementation |
| P05-S01-INTEGRATION-010 — source reads and current consumers | T004/T008/T011; P05-VERIFY-012 contribution; V34-08/13 | Real source/list/detail/incoming/archive/supplier composition, literal/date/enum/page/outage/query-plan/coherent observation tests and complete source oracle | Exact full matching rows/progress/status-sensitive incoming/recorded facts, no page sum/unlike-unit total/unavailable-as-zero/unbounded embedded history | NOT RUN | NONE RECORDED; planned procedure; actual source/target/layer/environment/result/limits must be bound during implementation |
| P05-S01-INTEGRATION-011 — first real K browser and storage/recovery | T008/T009; P05-VERIFY-013; V34-19; SG-04 | Actual normal issue/cancel API/accepted lookup/current source/browser storage/requests; independent marker/freeze/counts/epoch/accepted-refresh/reload/reauth/no-queue oracle | Required minimal marker before Fetch, 20/2KiB safe failure, explicit same-memory replay and four read-only lookups; no reconstruction/queue/new-scope leak | NOT RUN | NONE RECORDED; planned procedure; actual source/target/layer/environment/result/limits must be bound during implementation |
| P05-S01-INTEGRATION-012 — current browser/keyboard/AT/style | T008–T010; P05-VERIFY-014; V34-18/19 | Actual source/Draft/issue/cancel views across D34 current engine/viewport/input/keyboard/NVDA+Edge/style/state matrix; context recorded | All required current lanes pass or open NOT RUN; safe Close view/Escape, focus/labels/complete review/error/announcement/reflow and truthful feedback | NOT RUN | NONE RECORDED; planned procedure; actual source/target/layer/environment/result/limits must be bound during implementation |
| P05-S01-INTEGRATION-013 — relevant checks/evidence/handoff | T011/T012; P05-VERIFY-015; AS-018-C07; V34-24 | Inspected actual nonempty scripts/assertions/source/artifacts/revision/target/layer and independent forward-reverse trace/consumer/resource review | Required checks/records agree; exact S02 interface/remaining assertions; no current gap/secret/global-source/native-host overclaim | NOT RUN | NONE RECORDED; planned procedure; actual source/target/layer/environment/result/limits must be bound during implementation |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P05-S01-EXIT-001 | Actual valid Draft/list/detail/API/UI, expected-only issue and eligible unreceived cancellation work through canonical source/control/accepted/recovery interfaces with required independent current verification, ready for safe S02 consumption. | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P05-S01-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P05-S01-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P05-S01-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P05-S01-EXIT-005 | Exact current PO model/transport/identity/scalars/query/DTO constraints implemented and installed under canonical owners | T002–T004; P05-EXIT-007 contribution; INTEGRATION-001 | NONE RECORDED | NOT RUN | No invented schema/enum/number allocator/request-time DDL/unsupported future route |
| P05-S01-EXIT-006 | Complete ordinary valid Draft services/UI preserve select/retain/line identity, snapshots/dirty review/no-op/money/use/data guards with no stock/incoming/posting effect | T003/T008; P05-EXIT-008; INTEGRATION-002 | NONE RECORDED | NOT RUN | Real scalar/row/address/default/retain/no-op/stale/ordinary uncertainty branches required |
| P05-S01-EXIT-007 | Real issue creates correct expected supply/frozen facts/source revision/lock/result and no physical effect | T005/T007/T009; P05-EXIT-009; INTEGRATION-003 | NONE RECORDED | NOT RUN | Independent no-opening PO100/open100/H0/R0/A0 and actual legal currency/control proof |
| P05-S01-EXIT-008 | Both eligible unreceived cancellation origins preserve source history/zero expectation and no physical effect; current wrong-state/stale/replay handling correct | T006/T007/T009; P05-EXIT-010 cancellation contribution; INTEGRATION-004 | NONE RECORDED | NOT RUN | Actual post-receipt denial/receipt race/closure remains S02; no full AS-002-C06 PASS yet |
| P05-S01-EXIT-009 | Actual current source/control/schema/definite rollback/identity/key/master/archive/security/both-plan/demo checks qualify | T007/T011; INTEGRATION-005–010; V34-21 | NONE RECORDED | NOT RUN | Required real replica/overlap and independent oracle, no snapshot-precheck/no-op-fence/mock substitute |
| P05-S01-EXIT-010 | Real accepted source lookup/replay/reconfirmation/commit ambiguity/late settlement preserves original intent and current authority | T005–T007/T009; P05-EXIT-014/015 current contribution; INTEGRATION-007/008 | NONE RECORDED | NOT RUN | No replay control write, fresh body after unresolved commit, absent result/later denial no-effect guess or key replacement |
| P05-S01-EXIT-011 | Actual first issue/cancel forms safely consume source/API/accepted lookup/marker/frozen intent/outcomes/epoch/recovery before enabling dispatch | T009; SG-04; P05-GATE-003; INTEGRATION-011 | NONE RECORDED | NOT RUN | Actual normal purchasing source proof, no controlled shared fixture/opening form/test action substitute |
| P05-S01-EXIT-012 | Required current source/Draft/issue/cancel browser/layout/keyboard/NVDA/style/read/error/lifetime checks pass | T010/T011; P05-EXIT-019 current contribution; INTEGRATION-012 | NONE RECORDED | NOT RUN | Missing required current lane remains NOT RUN/open, not deferred to P12 |
| P05-S01-EXIT-013 | Actual source/stock/current reader/lookup/client interfaces and evidence ready for S02, exact records and remaining receiving/global/host assertions agree | T011/T012; P05-EXIT-020; INTEGRATION-013 | NONE RECORDED | NOT RUN | No S01-only phase/M2/receipt/global seed/report/restore/release completion claim |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| Exact shared purchasing contracts/model/index/read/DTO owners | PLANNED; inspect existing equivalents before work | T002–T004; EXIT-005/006 | NONE RECORDED |
| Actual normal Draft/issue/cancel source services and scoped source/incoming/dependency/accepted-lookup readers | PLANNED; same P04 engine, no physical stock writer in S01 | T003–T007; EXIT-006–010 | NONE RECORDED |
| Actual source list/detail/new/edit and qualified issue/cancel review/outcome/recovery consumers | PLANNED; exact D28 routes and canonical P02/P04 providers | T008–T010; EXIT-006/007/008/011/012 | NONE RECORDED |
| Real current source/API/replica/browser/AT/resource/privacy evidence and exact receiving/records handoff | PLANNED; no source/test/artifact/control sibling created now | T007/T010–T012; EXIT-009–013 | NONE RECORDED |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| [Planned P05-S02](P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md); actual atomic association UNBOUND | Real issued PO/frozen facts/locked currency/original revision/progress and exact trusted source/master/stock/accepted/lookup/client interfaces | T012 actual source/check/evidence when earned; D18/D29–D31 | Real partial/final receipts/placement/progress/immutable receipt history/closure, actual received cancellation denial/receipt-source races and new forms NOT RUN | Use real normal source services, qualify receive/close API/effects/lookup/replay/marker/outcome before enabling those forms |
| Actual P03 archive/supplier and P04 inventory/current readers | Narrow nonterminal dependency and exact status-sensitive positive incoming/source-history context, no physical issue/cancel effects | T004–T011 actual evidence when earned | Other source/received/closed/full report populations remain unqualified | Integrate actual current consumer; no duplicate read/write owner or page-sum expectation |
| P10 final metrics/report/CSV; planned atomic associations UNBOUND | Verified purchase source queries and exact incoming predicates/interface | P05 source/read contribution; complete P10-S01 hard prerequisite needs P05-S02/P07-S02/P08-S02/P09-S02 | Actual received/closed facts/full reports/export/workload and C32-01 correction NOT RUN | Compose canonical complete facts only when ready; resolve owning report discrepancy before affected implementation |
| P11 full sample/public and P12 integrated qualification | Normal valid Draft/issue/cancel service/accepted identity/lookup/client source boundary | D32/D34 plus actual S01 evidence, not full sample/proposal proof | Full 34 accepted/30 movements, no-opening +60/−30/−1, global receipt/shipment/count/security/report/native extension NOT RUN | Use real remaining domain services/frozen descriptors and exact independent full scenario oracles |
| P13 host/operations/backup/recovery/release | Tracked late work, exact persisted source/action identity and safe read-only operator uncertainty interfaces | D35/D36; actual tested local context only | Actual provider/proxy/multi-member/native/custody/coherent restore/old-prefix lost-tail/security/release NOT RUN | Establish authorized owned target and qualify; local restart/absent evidence never proves restore/no-effect |
| Actual phase/control record owners | Exact current capability/check/evidence limits and next ready action | T012/protocol/D37 section 14 actual association only | S01/S02/P05/M2/global/release states remain distinct | Synchronize authorized implementation records; authoring this file updates none |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Missing actual producer/source/targets; staged user work | T001 and entry/current verification | Verify precise producer/owned context and preserve staged/untracked files; record executing dependency in existing controls when applicable | All tasks NOT STARTED/checks NOT RUN; no runtime target or unrelated file change |
| Current Draft save confused with K replay/no-op | T002/T003/T008; ordinary uncertainty | D30 exact clientKey/assignments/changed/revision and Idempotency-Key-forbidden rules; safe inspection, no matching-values dedup or automatic recreate | Contract specified, actual proof NOT RUN |
| Saved snapshot/current master revision conflation | T003/T005/T008; BR-006 | Explicit select versus retain and source review; master metadata changes do not automatically replace saved facts or force hidden refresh | No new semantics; prove actual current services/forms |
| Nonphysical issue/cancel omitted from marker/lookup safety | T005/T006/T009; SG-04 | D30 all public K coverage; real normal-source/API/accepted lookup/marker/outcome before enabling action | Current owning contracts resolve older forward-reference wording; not an open product decision |
| Commit uncertainty or old epoch mistaken for failed posting | T007/T009; AS-005 scoped | D31/D36 ambiguity/original-versus-attempt/majority/current scope rules; no new key/body/automatic queue or absence-based no-effect | Planned real source/driver/browser proof; unknown remains visible |
| Receipt/closure/global proof fabricated to fill S01 coverage | T006/T007/T011/T012 | Keep real later normal-source assertions in S02; policy/query proof not actual partially received source acceptance | No fake positive partial/receipt/closed/operation row, no unsupported receiving endpoint |
| Currency/archive cleanup impossible fixture or safe history stranded | T003/T005/T006/T007 | Genuine current controls, monetary-data guard before first lock and allowed terminal in-scope inactive cleanup per D18/D31 | No currency-free product fiction, source substitution, history/unit/lock reset |
| Required current browser/AT/resource lane missing or schedule exceeded | T010/T011; sprint exits | Keep current required NOT RUN/FAIL open and exact resource/forecast in existing owners, no blanket P12 or paid fallback | 2/3/3 effort days planning only; no acceptance waiver |
| C32-01 / BLK-002 and full sample/host obligations | Downstream reporting/seed/global/recovery | Owning D23 correction before affected P10; full normal-service seed and actual P13 restore/lost-tail proof remain separate | Not a current S01 entry blocker; no sibling correction or operational action authorized |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

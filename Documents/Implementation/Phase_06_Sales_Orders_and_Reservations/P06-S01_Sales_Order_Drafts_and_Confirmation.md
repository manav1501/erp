# P06-S01 - Sales order Drafts and confirmation entry

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-07 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md\
> Phase: P06 - Sales orders and reservations\
> Milestone(s): M3 - Order to shipment\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Deliver actual valid ordinary sales Draft create/complete replacement/list/detail/timeline/API/UI, stable source/line identities, deliberate customer/shipping/price snapshots, one fulfillment warehouse and a real saved-source confirmation-entry/review contract. Every material Draft revision and its required event commit together; Draft save/entry review makes no stock reservation or physical effect.

The agreed schedule assigns **actual server allocation preview, complete confirmation/reservations/shortages and eligible cancellation to P06-S02**. This filename does not override that split. S01 hands real source/read/event/review interfaces to S02 without a successful stub preview/confirm, client stock engine, fake accepted order or unqualified K dispatch. Current saved-source review remains useful, and component/codec preview fixtures are labeled at their actual layer.

The central P06-S01 allowance is **2 / 3 / 3 effort days** (low/base/high), reference **D045–D047**. P06 overall is 5 / 7 / 8, D045–D051; S02 is 3 / 4 / 5, D048–D051. P06/P07 jointly contribute to M3. These are planning assumptions, not calendar dates, measured velocity, fixed task durations or acceptance waivers. Twelve tasks do not authorize more agents/parallel writers; reforecast centrally if required instead of dropping proof.

Required observable sprint outcomes:

- One exact ordinary SO/input/query/DTO/material event boundary, with stable line/reference identities, raw scalar/index/selection constraints and no competing reservation model.
- Real complete Draft create/replacement and finite timeline under genuine current user/workspace/currency/master/use/source controls, with exact material event/no-op/stale/rollback behavior.
- Actual nullable or deliberately selected same-customer shipping and faithful saved price/address/product/location snapshots; no hidden default-primary fallback/repricing/customer-change residue.
- Real scoped source/list/detail/event/read-dependency APIs and actual ordinary form/read consumers, including dirty/revision/assignment/access and non-keyed response-loss behavior.
- Actual saved-source confirmation entry plus exact typed future server review/input contract, no availability guess/preview success stub or dispatchable future action.
- Required current schema/API/real ordinary transaction/control races/browser/keyboard/NVDA/style/privacy/resource verification and scoped S02/record handoff, preserving all actual stock/accepted K/fulfillment/global gates.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Canonical ordinary source/event and typed entry contracts | Exact SOCreate/SODraftReplace/SOQuery/SO/SourceRow/EventQuery/Event/reference/line/meta plus exact future ConfirmationPreview/ConfirmInput types | FR-SAL-001/004 current contribution; FR-SAL-002 entry; D29/D30 |
| Valid Draft and deliberate snapshots | Active customer/one warehouse/date/currency/1–100 distinct lines, positive quantity/nonnegative price, nullable Draft destination/select-retain/row identity | BR-003/004/005/006; D19 section 4; AS-017-C05 |
| Atomic current ordinary controls/events | Source/create/edit/use/currency/old+new dependency and one material event per source revision, no-op no material event, no stock/posting effect | BR-019/020/021/024/025; D31 sections 6/10.1/14 |
| Actual current API/read/UI/ordinary uncertainty | Both private plans/current scope/CSRF/demo denial, real list/detail/finite timeline/new/edit/saved-entry and no automatic create replay | NFR-003/004/006/007/008/014/017; D07/D28/D30 |
| Required current verification/record handoff | Independent real current source/event/schema/ordinary rollback/control races/API/browser/AT checks and exact S02 future producer/consumer gate | P06 current VERIFY/EXIT contributions; AS-018-C07; D34/D37 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Actual server full candidate preview/confirmation/reservations/shortage/stale/complexity/last-unit and Draft/Confirmed cancel | Included S02 on this exact source/control/review contract; actual K source/API/lookup/marker/outcome proof before action dispatch | [Planned P06-S02](P06-S02_Bin_Reservations_Shortages_and_Cancellation.md); no fake accepted preview/confirm/cancel or client allocator here |
| Complete FR-SAL-002/003/004 and AS-003/004/005 K/006 acceptance | S01 current Draft/basic source/history/entry contribution only, no accepted confirmation/commitment or cancellation proof | S02 real stock/K consumers, P07 actual pick/return/ship and P12 integrated qualification |
| Fulfillment/source physical workflows | No picked/shipped/return acknowledgement/shipment/transfer/count producer or positive fake state/stock fixture | P07–P09 actual services and later cross-feature proof; no new physical/history endpoint |
| Full reports/CSV/sample/public/landing/billing/native/host/restore/release | Current source/read facts now, full owning phases later; C32-01 source reconciled, actual report runtime NOT RUN | P10/P11/P12/P13 and D35/D36; no full seed/publication/deploy action |
| Additional features/operational scope | No partial confirmation/ship/split warehouse/FIFO/manual allocation/backorder/reservation expiry/reallocation/portal/notifications/payments/tax/returns/reopen or new service | POC scope/AGENTS; no sibling file, P00/P01 resume, Git index/commit/branch/push/merge/provider/subagent action |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| [P06 parent](00_Phase_Plan.md) sections 3–9/12; master section 7.7; schedule P06-S01/S02, SG-04 | Actual S01 Draft/source/event/entry scope, hard P04-S02/P03-S02 producer interfaces and exact S02 actual stock/K handoff | All tasks; no future S02 accepted success dependency to build its entry contract |
| [D19 sales](../../19_Sales_Orders_and_Reservations_Spec.md) sections 3–5/9–12 | Valid Draft/nullable versus complete destination/snapshot/row/currency, current source history and later full policy/recovery boundary | T002–T012; later exact D29–D31 resolve older forward wording |
| [D29 data](../../29_Data_Model_Spec.md) sections 2–4/9.1/9.3/13/15–18; [D30 API](../../30_API_Contract_Spec.md) sections 2–6/10/13/14/17 | Exact raw source/event/scalars/indexes/reference/selection/row/query/DTO/no-op/current non-K and future preview/input/result contracts | T002–T006/T009/T011; no phase-invented schema/action or raw privacy fields |
| [D31 consistency](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) sections 4/6/10.1/14/16 | Genuine current mutation controls, same-session sequential ordinary Draft/source/event transaction, exact no-op/material revision and snapshots | T003–T006/T008; actual candidate/confirm/cancel coordinator remains S02 |
| [D12 workspace](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13 isolation](../../13_Security_Privacy_and_Workspace_Isolation.md), [D14 products](../../14_Product_Catalog_Spec.md), [D15 contacts](../../15_Suppliers_and_Customers_Spec.md), [D16 locations](../../16_Warehouses_and_Bins_Spec.md) | Current owner/security/currency-data/unit/reference/active scoped customer/address/product/warehouse selection and archive/dependency controls | T001–T008; customer is business record, no supplier/login/primary-address fallback |
| [D07 state](../../07_State_Management_Architecture.md), [D08 UX](../../08_UI_UX_Guidelines.md), [D26 tokens](../../26_Design_Tokens.md), [D27 components](../../27_Shared_Component_Spec.md), [D28 routes](../../28_Web_Routes_Screens_and_Form_Behavior.md) sections 3–6/11.1 | Real ordinary list/detail/Draft/events/saved-entry routes, typed future review, scoped Query/RHF/dirty/access/identity and no automatic mutation persistence | T007–T010; no implementation jargon or fake stock readiness in product flow |
| [D04 structure](../../04_Project_Structure.md) sections 4–6; [D33 standards](../../33_Development_and_Agent_Coding_Standards.md); [D34 testing](../../34_Testing_Strategy_and_Test_Data.md) sections 4/7/9/11/13/16–18 | Canonical sales/contract/source-event ownership, actual inspected scripts and independent current schema/API/replica/race/browser/AT proof | T001–T012; planned test/source paths not existing tooling/results |
| [D35 environment](../../35_Deployment_and_Environment_Standards.md), [D36 operations](../../36_Monitoring_Backup_and_Recovery.md), [Evidence guide](../Evidence/README.md), [D37 traceability](../../37_Requirements_Traceability_Matrix.md) section 14 | Owned targets/run/worker/late settlement/safe current evidence and precise requirement/AS/task/AC/VERIFY/V/source/context/artifact scope | T001/T006/T010–T012; no native/host/restore/source global acceptance by authoring |
| [D17 inventory](../../17_Inventory_Balances_Movements_and_Audit_Spec.md), [D20 fulfillment](../../20_Picking_and_Shipment_Confirmation_Spec.md), [D32 sample](../../32_Seed_Data_and_Demo_Dataset_Spec.md) | No current stock/commitment effect, actual later same-owner frozen source/stock/cancel/fulfillment/full sample boundaries | S02/P07/P11/P12 downstream; no extra source/seed/operation route |

Use the central P06-S01 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-SAL-001; BR-003/004/005/006; AS-009-C01/C05; AS-015-C04/C05/C06; AS-017-C05 | Primary actual valid Draft/input/UI/select-retain/nullable shipping/stable row/price/currency/unit/data guard | T002–T008/T010/T011 local AC/VERIFY | Actual confirmed destination/committed state/full shipment historical consumers and global currency suite remain S02/P07 |
| FR-SAL-004; BR-019; AS-017-C05 | Basic real list/detail/finite Draft event/current source/dependency contribution, one event per material revision | T002–T007/T011 local AC/VERIFY | S02 complete allocations/reservations/reserve-release events, P07 actual pick-list/shipment/history links; full FR-SAL-004 not passed here |
| FR-SAL-002; Q-001; AS-003-C04 contract support; AS-017-C07/C08 | Saved-source confirmation entry and exact future preview/ConfirmInput component/codec interfaces, no actual allocator/accepted stock effect | T002/T009/T011/T012 local AC/VERIFY; P06-GATE-003/005 | S02 actual full candidate preview/confirm/shortage/stale/complexity/last-unit/API/K form safety; no FR-SAL-002 completion from current review |
| BR-019/020/021/022/024/025; NFR-001/002/003/004/005/012/017; AS-009-C06; AS-010 scoped | Actual current ordinary source/event/constraint/current authority/selection/unit/archive/currency/query and transaction-fault/race verification | T001–T006/T010/T011 local AC/VERIFY | Actual stock/commitment/accepted K/source terminal/other plan/sample-public/host/native/restore branches remain their owners |
| NFR-006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05 | Real Draft/read/entry dirty/revision/ordinary uncertainty/lifetime/privacy/current browser/keyboard/AT/style contribution | T007–T011 local AC/VERIFY | AS-005 K marker/lookup/replay/unknown/accepted-refresh as posting behavior requires real S02 action; current ordinary save is not K |
| NFR-018; AS-018-C07 | Exact actual task/source/check/evidence/record/receiving contract mapping and current-versus-later handoff | T011/T012 local AC/VERIFY; D37 section 14 | Both P06 sprints required for phase, P07 for M3 and actual full global/sample/report/native/host/restore/release remain open |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.


### 3.1 Exact current scope and source/event contracts

The master/schedule split governs this file despite its agreed filename. Current production behavior is valid ordinary Draft/source/event/read/forms and saved-order confirmation entry. Actual server preview/confirmation/reservations/shortages/cancellation, full accepted history and K recovery are S02. No full FR-SAL-002/003/004 or AS-003/004/005 K/006 PASS can be earned by a rendered review/contract fixture.

| Current exact HTTP / browser surface | Observable S01 behavior | Explicit actual later integration |
| --- | --- | --- |
| POST /api/v1/sales-orders | Protected ordinary SOCreate ->201 SO+Location/assignments under D30; no key/journal/replay | No hidden confirmation/reservation/cancellation |
| PATCH /api/v1/sales-orders/:id | Draft-only complete SODraftReplace+Expected ->200 SO; fresh no-op material rules and stale conflict | No source status/price/shipping edit after actual confirmation; that normal source proof S02 |
| GET /api/v1/sales-orders,/sales-orders/:id,/sales-orders/:id/events | Exact current scoped SourceRow/list, SO detail, separately paginated EventQuery history | Actual accepted commitment/cancel/fulfillment population comes from normal S02/P07 sources |
| /app/sales-orders,/app/sales-orders/new,/app/sales-orders/:salesOrderId,/app/sales-orders/:salesOrderId/edit | Real current source/read/ordinary forms/finite event consumers | No fake committed allocations/shipments or unqualified action |
| /app/sales-orders/:salesOrderId/confirm | Actual saved-source/destination/warehouse/line/date/price review and back/edit paths; no unimplemented preview request | S02 binds real full server candidate preview and qualifies confirm source/API/lookup/marker/outcome before action enablement |
| ConfirmationPreview/ConfirmInput presentation/codec contract | Exact D30 typed ready/shortage/plan/review mapping proved only at declared component/schema layer | GET confirmation-preview/POST confirm actual server handlers and stock acceptance S02; no success stub/production fixture |
| CancelSalesInput and Pick/Ship contracts | Exact owning type references only as needed to keep source model/public graph compatible | Draft/Confirmed cancel S02, actual Picked return/pick/ship P07 on same sales owner |

D29 owns literal raw state/field/null/index/type representation. Current normal source producer reaches draft only, with allocations=[] and confirmation/pick/shipment/cancellation facts null. Schema/policy knowledge of confirmed/picked/shipped/cancelled is not permission to write accepted positive future-state records or reservations. Inventory retains canonical stock/reservation/physical movement/operation support; sales owns source/events and current services, no duplicate ledger/preview/claim/lock service.

Valid Draft means active scoped **customer**, one active fulfillment warehouse, required Day shipDate (past permitted), configured reviewed currency and 1–100 unique product/line rows. Quantity positive whole, price nonnegative exact minor units including deliberate zero, checked quantity×price/order sum under D29. Incomplete local fields are not accepted autosave. No current stock guarantee, reservation/preview hold, physical movement, accepted operation or newly established posting currencyLock from save.

SOCreate requires new/select identities. SODraftReplace requires original expectedRevision and complete fields; exact D30 retain is only for unchanged same-source snapshots. Same-product reorder/quantity/price edit keeps line ID, replacing product creates new ID, removed/foreign identities cannot be recycled. ClientKey/assignments are correlation only. Product defaults initialize new selection, never reprice dirty/saved 1250 after default 1500; retain saved source facts after legal master edits or explicitly select reviewed current facts.

ShippingAddress may deliberately be null in a valid Draft. A reviewed customer default shipping address may initialize selection; primary address alone is not a default. Explicit selection/refresh validates same-customer address/revision and complete copied values; changing customer invalidates old address. A previously saved complete address can remain retained after its master entry is removed. No hidden current-master replacement/foreign destination/current default, and no raw client snapshot authority. Confirmation later requires the saved complete destination.

Every material SO source revision creates one immutable header event. draftCreated/draftUpdated has operationId=null, reservationEffect=none, allocations=[],acknowledgements=[],shipmentId=null and trusted sourceRevision/actor/time. Source/event/use/control writes share one same-client sequential transaction. Fresh unchanged replacement has changed=false/no material revision/time/event (internal genuine controls can advance); stale no-op still conflicts. Event/source failure aborts all; no partial source revision without event, unbounded timeline, reservation pseudo-movement or generic audit record.

### 3.2 Current controls, ordinary uncertainty and honest entry gate

Ordinary create/replace uses D31 genuine current user→workspace/currency and sorted union of old/retained/removed/new master/source controls, current active scoped relationship/selection/unit checks and grouped monotonic product use. Monetary data, including zero prices, already guards effective currency changes. No self-stale grouped first reference, metadata-driven reprice, source relabeling or removing line/cancelling later to erase unit/money history. Same-session conditional source/update/event/index invariants remain required; a middleware read/no-op touch/schema minimum alone is not a concurrency guarantee.

Current saves are **non-K**: Idempotency-Key forbidden; no operation key, accepted posting record or sessionStorage recovery marker is allocated. Mutation retry:false/networkMode:'always' plus pre-dispatch connectivity/local duplicate guard; no persisted/resumed/offline/reconnect queue. A lost create response cannot be identified conclusively from matching customer/date/lines/clientKey. Inspect current authorized records/known source with deliberate review; never auto-create another copy, infer no effect from missing result or fabricate posting replay. A source PATCH's known ID/current read does not authorize automatic expectedRevision rebase. Generic reusable task-template posting/lookup/replay guidance is conditional on an actual K action; it does not turn current Draft saves into K.

Exact future PreviewAllocation carries source-line/product/bin label+revision/balance ID+revision/positive quantity; ConfirmInput preserves original reviewed source revision and plan identities/array order. Exact ready preview is a complete server plan; shortage has allocations=[]; shipping/stale/shortage/computed allocation-limit errors remain owning D30 contracts. S01 may test typed renderer/codec vectors but does not compute availability, call absent server endpoints, persist a preview token/lease, fabricate ready/accepted data or emit confirm/cancel. Saved-order review remains actual GET-source behavior with useful destination/edit/back context; product copy contains no phase/backend implementation details.

S02 must implement complete canonical bin-code/ID greedy candidate discovery/preview and actual whole-order reserve or shortage/stale/complexity result, genuine predicate/stock/source/event boundaries, own cancellation and real K browser integration. No candidate scan capped to first 200, manual bin override, cross-warehouse/incoming/transit fallback, partial reserve or automatic confirmation from refresh is permitted by the current typed contract. Full body/source/bin/balance revisions, accepted original-key lookup/replay, minimal marker/frozen in-memory intent/epoch/error/outcome qualified on **real normal S02 sources before enabling dispatch**. Shared component/controlled transport proof cannot substitute for those actions. Constructing the current interface does not require its future accepted producer to have passed first.

For future K consumers only, preserve D30 exact minimal stockroom.operations.v1 marker (twenty unresolved/tab,2KiB UTF-8 each; IDs/action/key/time/result reference only). Private quantities/prices/destination/allocations/acknowledgements/full payloads/DTOs/credentials/session/CSRF/digest cannot persist. Current saved-source entry creates none. Current ordinary private cache/forms/access state obey real server-resolved principal/workspace/epoch; late source/assignment/refetch/toast/navigation cannot populate a retired or new scope. Source read failure never becomes known zero stock/no reservations/accepted source.

### 3.3 Actual current evidence and remaining requirement ownership

| Current proof / procedure | Honest required layer | Scope not earned here |
| --- | --- | --- |
| Complete Draft/header/nullable-address/row/money/identity/reference/event/query model | Exact independent codec/schema/index/DTO; actual positive source/events via normal create/replace | Accepted Confirmed/cancelled/Picked/Shipped/reservation/physical source |
| Atomic create/change/no-op/stale event and dependency/unit/currency controls | Real owned replica/API/fault/current legal writer overlap plus independent coherent source/event/control/physical baseline | Last-unit/full candidate/reserve-release/terminal source race and commit-unknown K acceptance |
| List/detail/finite timeline/new/edit/saved confirmation entry | Actual ordinary API-backed browser and required current keyboard/AT/style/read/form/access states | Real server preview/stock ready/shortage/confirm/cancel/accepted lookup/recovery action UI |
| Ready/shortage/plan/error/revision/ConfirmInput review vectors | Explicitly labeled pure contract/component tests with no production fake data or dispatch | Normal business source/replica/stock/race acceptance; cannot become full AS-003/004 PASS |
| S02 exact receiving contract | Actual valid saved source/line/shipping/price/currency/use/control/event/read/entry interfaces and exact remaining owner | Actual stock/K/fulfillment/global/sample/report/native/host/restore/release evidence still NOT RUN |

Independent current oracle: normal Draft may save a complete core with shipping null or reviewed destination, retained line1250 minor units and no own allocation/commitment. Reordering same product retains line identity; replacement gets new identity. Material save adds one source revision/event, fresh no-op adds none, stale conflict/fault leaves existing source/event/stock at baseline. A price default 1500/address removal/name change does not rewrite saved 1250/destination. Stock H/R/A, physical movements/accepted operations are not evidence of any current sale commitment because none is posted.

P06-S02 must separately prove A5/B1 requesting A3/B2 whole-order shortage and independent sufficient B2 branch, true last-unit winner H1/R1/A0, full greedy/changed candidate/away-back/complexity, complete own cancellation H10/O1R4/O2R2 ->H10/R2/A8 and exact accepted source/event/API/client invariants. P07 adds actual pick/return/ship and same-owner cancellation integration. The full no-opening proposal (+60/−30/−1, final H29/R0/A29/open0), D32 full 34 accepted/30 movements and actual report/host/restore qualification remain their real owners, not current saved-entry proof.

Current reads follow exact SOQuery reference/customer/W/status/shipDate and EventQuery L-only created-at defaults/allowed sort/order with stable IDs,1-based page/default 25/maximum 100/full matching metadata and separately bounded histories. Planned Day dates and event instants preserve D30 conversion/observation rules; no unbounded event array/current page sum or invented timestamp filter. Actual current list/new/edit/detail/events/saved-entry qualification follows D34 supported stable Windows Chrome/Edge/Firefox plus Playwright Chromium/Firefox/WebKit, applicable 320×800/390×844/768×1024/1024×768/1440×900 and every evaluated screen390/1440. Touch Chromium/WebKit390 portrait/landscape is labeled emulation; actual keyboard/NVDA+Edge/contrast/200% text+zoom/320 CSS reflow/spacing/forced colors/reduced motion remain current requirements. Missing required current lane stays NOT RUN/open, not blanket S02/P12 or DOM/native inference.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Repository at authoring entry, 2026-12-07 (Asia/Calcutta) | 88 non-.git files observed; main tracks origin/main ahead 5, inspected HEAD 727cca9; existing blocker edit and untracked P05-S02/P06 phase document retained | Preserve actual branch/index/commits/user files. This request adds only S01, no stage/reset/commit or unrelated record change |
| P00/runtime record snapshot at entry | Current records show P00 planning/contracts DONE and its real content/arithmetic evidence; application code NOT STARTED and runtime checks NOT RUN | Do not erase P00 evidence or claim it proves usable sales/stock/browser runtime. No P06 execution performed by this request |
| P06 producer/task availability | Parent phase exists, both sprint locators planned; S01/S02 absent at inspection and no P06 atomic tasks bound | This file defines T001–T012 only. Parent/index/traceability/control snapshots remain unchanged by one-file authoring |
| Source/tooling/targets at authoring entry | No application manifests/lockfiles/source/tests or established owned replica/browser/AT/deployment target observed | All source/test locations/procedures planned; no build/database/browser/provider/runtime checks run now |
| Contracts and selected source baseline | Root/current phase/template/D19/D29 read; source proposal/tree/architecture/API/consistency/testing read in this chat and unchanged hashes confirmed against prior baseline | Reuse exact selected contracts; no versions/provider/roles/actions/new product policy chosen |
| Current report reconciliation | D23 legal open7+open2=incoming9 corrected under C32-01/DEC-019, BLK-002 source resolved; actual report runtime NOT RUN | Not a S01 correction blocker or authorization for sibling edits; older snapshots may retain earlier wording |
| Concurrent foundation bootstrap observed before delivery | Other work added root/package manifests, pnpm lockfile/workspace, tooling/TypeScript configs and P01-S01-T001 tool/context evidence under DEC-020/D03; current branch observed codex/p01-foundation-tooling. These are independent foundation changes, not this sprint's implementation | Preserve those files/records/branch and inspect current manifests/actual base source before executing tasks. No sales Draft/event/preview/confirmation/replica/browser acceptance follows from tool inventory or file presence; all P06 runtime checks remain NOT RUN |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P06-S01-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P06-S01-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P06-S01-ENTRY-003 | Actual safe shared ordinary transaction/source/current control/query and source-reader contracts usable | Actual P04-S02/P03-S02/P02 consumed capabilities; P06-ENTRY-003/004 | NONE RECORDED for P06 | NOT RUN | T001 verifies exact usable interface/evidence; authored predecessor and P00 content PASS insufficient |
| P06-S01-ENTRY-004 | Actual scoped customer/address/product/warehouse/currency/unit/select-retain/API/provider/scalar interfaces usable for selected work | D14–D16/D29–D31 and actual producer public interfaces | NONE RECORDED for P06 | NOT RUN | No supplier/login/hidden primary-address fallback or new universal P05 stock prerequisite |
| P06-S01-ENTRY-005 | Independently owned mutation/verification target/app/DB/replica/run/worker/ports/constraints/cleanup capability before writes | D34 section 4/D35; actual harness/resource descriptors | NONE RECORDED for P06 | NOT RUN | Establish exact capability before procedure; no private/deployed fallback |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| Hard producer readiness | Entry | Actual P04-S02 + P03-S02 and consumed P02/catalog/location -> T001–T008 | Usable trusted source/selection/address/currency/use/control/transaction/query/provider interfaces | NOT RUN; NONE RECORDED for P06 | Inspect actual consumed source/check/evidence, not plan count |
| Current valid source/event mutation | Before action | T002 and actual controls -> T003/T004 | Exact complete request/row/current scope/master/source review and source/event transaction | NOT RUN; NONE RECORDED | Ordinary non-K save, no key/marker/accepted replay/stock effect |
| Actual current reads/forms | Entry to consuming work | T003/T004/T005/T006 -> T007/T008/T009 | Real source/line identity/snapshots/events/revisions/assignments and tested scoped reads | NOT RUN; NONE RECORDED | No raw positive future states or fake history to satisfy consumer |
| S01 review contract -> S02 producer | Downstream | T002/T009/T012 -> planned S02 (atomic binding UNBOUND) | Exact saved source/review shapes with no future stock/API acceptance required to construct them | NOT RUN; NONE RECORDED | No reverse dependency requiring successful future confirmation to build entry contract |
| Actual confirmation dispatch / SG-04 | Downstream before enabling action | Actual S02 normal preview/confirm/cancel/source/API/lookup/core/client -> real K form | Full server candidate policy/reserve-release and real source-specific accepted lookup/replay/marker/frozen intent/epoch/outcome verified | NOT RUN; NONE RECORDED; S02 atomic association UNBOUND | Current S01 never dispatches. S02 earns complete normal action before enablement; component fixtures insufficient |
| Required current qualification/records | Exit | T006/T010/T011 -> T012/current sprint gates | Actual current schema/API/ordinary replica/control-race/browser/AT/privacy/resource/evidence/records agree | NOT RUN; NONE RECORDED | Current FAIL/NOT RUN stays open, not deferred to stock/fulfillment/global phase |
| P06/M3/global completion | Exit/downstream | Actual both P06 sprints -> phase; P06+P07 -> M3 | Complete exact current phase scope and separately earned fulfillment/global/sample/native/host/recovery | NOT RUN; NONE RECORDED | S01 alone not FR-SAL-002/003/complete004, phase, M3 or release |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P06-S01-T001](#p06-s01-t001) | Verify actual producer readiness and owned sales execution context | Actual P04-S02/P03-S02 and consumed owned context | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S01-T002](#p06-s01-t002) | Implement exact SO, Draft event and confirmation-entry contracts | P06-S01-T001 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S01-T003](#p06-s01-t003) | Implement atomic valid SO Draft creation with material source event | P06-S01-T002 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S01-T004](#p06-s01-t004) | Implement complete Draft replacement, retained snapshots and no-op events | P06-S01-T002, P06-S01-T003 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S01-T005](#p06-s01-t005) | Implement scoped SO lists, recorded detail, finite timeline and public source readers | P06-S01-T002, P06-S01-T003, P06-S01-T004 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S01-T006](#p06-s01-t006) | Qualify actual ordinary Draft API, source-event atomicity and current control races | P06-S01-T002, P06-S01-T003, P06-S01-T004, P06-S01-T005 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S01-T007](#p06-s01-t007) | Deliver actual sales list, recorded detail and finite Draft timeline UI | P06-S01-T002, P06-S01-T005, P06-S01-T006 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S01-T008](#p06-s01-t008) | Deliver complete create/edit forms with deliberate customer and shipping snapshots | P06-S01-T002, P06-S01-T003, P06-S01-T004, P06-S01-T005, P06-S01-T006, P06-S01-T007 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S01-T009](#p06-s01-t009) | Deliver saved-source confirmation entry and exact reviewed-plan integration contract | P06-S01-T002, P06-S01-T005, P06-S01-T006, P06-S01-T007, P06-S01-T008 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S01-T010](#p06-s01-t010) | Qualify current sales Draft/read/entry screens and accessibility lifetimes | P06-S01-T007, P06-S01-T008, P06-S01-T009 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S01-T011](#p06-s01-t011) | Run affected Draft/entry integration checks and audit actual S02 readiness | P06-S01-T002, P06-S01-T003, P06-S01-T004, P06-S01-T005, P06-S01-T006, P06-S01-T007, P06-S01-T008, P06-S01-T009, P06-S01-T010 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S01-T012](#p06-s01-t012) | Reconcile sprint records and exact S02 confirmation handoff | P06-S01-T001, P06-S01-T002, P06-S01-T003, P06-S01-T004, P06-S01-T005, P06-S01-T006, P06-S01-T007, P06-S01-T008, P06-S01-T009, P06-S01-T010, P06-S01-T011 | Unassigned / NOT STARTED | Actual scoped records and S02 handoff |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P06-S01-T001

**Verify actual producer readiness and owned sales execution context**

- [ ] P06-S01-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Establish usable actual customer/address/source/master/control/query/transaction/recovery contracts and safe owned context before implementing sales Drafts; P00 planning evidence does not establish sales runtime readiness.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify actual producer readiness and owned sales execution context | Establish usable actual customer/address/source/master/control/query/transaction/recovery contracts and safe owned context before implementing sales Drafts; P00 planning evidence does not establish sales runtime readiness. | FR-SAL-001; NFR-005/012/018; AS-018-C07; P06-GATE-001 |
| S02/fulfillment/global boundary | T002 onward consume verified actual producers. S01 defines no accepted confirmation, reservation, cancellation or physical stock effect. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001; NFR-005/012/018; AS-018-C07; P06-GATE-001 | P06 sections 4/6/12; master section 7.7; schedule P06-S01; protocol; D34 section 4; D35 | Establish usable actual customer/address/source/master/control/query/transaction/recovery contracts and safe owned context before implementing sales Drafts; P00 planning evidence does not establish sales runtime readiness. | P06-S01-T001-AC-001, P06-S01-T001-AC-002, P06-S01-T001-AC-003 | T002 onward consume verified actual producers. S01 defines no accepted confirmation, reservation, cancellation or physical stock effect. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P04-S02/P03-S02 and consumed P02/catalog/location producers | Entry | Trusted source/address/master/currency/use/query/transaction and safe owned context for selected work | NOT RUN; NONE RECORDED | Read actual source/handoff/constraints/evidence; unrelated P00 content PASS not runtime proof | Assess precise missing capability; no runtime task started by authoring |
| Task-specific mutable/verification procedure | Before action | Actual scripts/constraints and independently owned target/app/run/worker/resource/cleanup authority; exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before that procedure; do not require its own future PASS before starting it | Execute authorized scoped work, preserve uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P03-S02/P04-S02/P02 and consumed catalog/location source/contracts/tests/evidence | Inspect current equivalents | Real trusted current scope/select-retain/address/unit/currency/master/source/transaction/query/provider interfaces | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Existing owning task/phase/control/evidence and independent harness descriptors | Existing records; no P06 runtime evidence observed | Actual authorization/branch/worktree/target/run/worker/constraint/resources/cleanup readiness | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect root/scoped instructions, actual authorized task/Git/worktree/status and preserve staged/untracked/user/P00/P05 changes; no execution-prompt document expands this one-file request.
2. Read current P06 phase/S01 scope, exact D19/D29/D30/D31 and actual producer source/check/evidence for customer/address/product/location/use/currency/CSRF/session and same-client Core transaction controls.
3. Verify actual scoped query/provider/form/scalar/assignment/public source read conventions and current canonical package export graph; do not assume a prior plan is an installed capability.
4. Inspect actual manifests/lockfiles/scripts/nonempty selectors and installed constraints before choosing commands; use actual current manifests/lockfile/source; the early authoring-entry absence is historical, not proof tooling remains absent.
5. Before mutable verification establish independent expected owned app/DB/replica/run/worker/ports/constraint/fault/cleanup bindings; no private/deployed/demo fallback.
6. Separate current ordinary Draft/read/event/entry work from actual S02 preview/reserve/cancel. Safe P04 opening or actual P05 receipts may supply later stock; P05 is not a universal new S01 prerequisite.
7. Record exact current missing interface/resource and next ready action during authorized implementation only; no P00 resume/control/source/evidence mutation occurs by authoring.
8. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T001-AC-001 | Actual producers inspected | Consumed normal source/control/address/query/transaction interfaces verified usable or exact missing capability remains open | P06-ENTRY-003/004; protocol | [P06-S01-T001-VERIFY-001](#p06-s01-t001) |
| P06-S01-T001-AC-002 | Owned context established | Independent target/app/run/worker/resources/cleanup capability matches actual context before writes | D34 section 4; NFR-012 | [P06-S01-T001-VERIFY-002](#p06-s01-t001) |
| P06-S01-T001-AC-003 | Scope and user work preserved | One actual active task and authorized current scope, no unrelated record/index/branch/runtime action or implied subagent | AS-018-C07; AGENTS | [P06-S01-T001-VERIFY-003](#p06-s01-t001) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T001-VERIFY-001 — Actual producers inspected | P06-S01-T001-AC-001; P06-ENTRY-003/004; protocol; FR-SAL-001; NFR-005/012/018; AS-018-C07; P06-GATE-001 | Inspect actual source/constraints/nonempty producer procedures and scoped evidence, not authored checkbox; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Consumed normal source/control/address/query/transaction interfaces verified usable or exact missing capability remains open | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T001-VERIFY-002 — Owned context established | P06-S01-T001-AC-002; D34 section 4; NFR-012; FR-SAL-001; NFR-005/012/018; AS-018-C07; P06-GATE-001 | Compare independent descriptors with actual topology/bindings/ownership, fail closed; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Independent target/app/run/worker/resources/cleanup capability matches actual context before writes | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T001-VERIFY-003 — Scope and user work preserved | P06-S01-T001-AC-003; AS-018-C07; AGENTS; FR-SAL-001; NFR-005/012/018; AS-018-C07; P06-GATE-001 | Review actual instructions/Git/task/context/next action and retained user changes; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | One actual active task and authorized current scope, no unrelated record/index/branch/runtime action or implied subagent | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after required implementation/check/evidence | P06-S01-T001; P06-S01-T001-AC-001, P06-S01-T001-AC-002, P06-S01-T001-AC-003 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06 and existing PROGRESS.md | Record scoped current contribution/exits without resetting unrelated P00/P05 facts | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result; resolve real discrepancy | FR-SAL-001; NFR-005/012/018; AS-018-C07; P06-GATE-001; cross-file associations UNBOUND until actually recorded | Retain FAIL/NOT RUN/current versus future limits; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized procedure/result/limits and exact receiving next action | T002 onward consume verified actual producers. S01 defines no accepted confirmation, reservation, cancellation or physical stock effect. | NONE RECORDED for this task; no extra record/artifact created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned current Draft/entry work only | P06-S01-T001-AC-001, P06-S01-T001-AC-002, P06-S01-T001-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisite/source context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T002 onward consume verified actual producers. S01 defines no accepted confirmation, reservation, cancellation or physical stock effect. | NOT STARTED; no earned P06 runtime capability | P06-S01-T001; FR-SAL-001; NFR-005/012/018; AS-018-C07; P06-GATE-001 | Actual S02 stock/K/P07 fulfillment/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S01-T002

**Implement exact SO, Draft event and confirmation-entry contracts**

- [ ] P06-S01-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement exact SO, Draft event and confirmation-entry contracts | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | FR-SAL-001/002/004 contribution; BR-003/004/006/019/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 |
| S02/fulfillment/global boundary | T003/T004 use same source/event contracts; T009 uses typed saved-order/review interfaces. S02 owns actual server candidate policy/preview/confirm/reservations/cancel/accepted source integration. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001/002/004 contribution; BR-003/004/006/019/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | D19 sections 3–5/10/12; D29 sections 2–4/9.1/9.3/13/15–18; D30 sections 2–6/10/13/14; D04 | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | P06-S01-T002-AC-001, P06-S01-T002-AC-002, P06-S01-T002-AC-003 | T003/T004 use same source/event contracts; T009 uses typed saved-order/review interfaces. S02 owns actual server candidate policy/preview/confirm/reservations/cancel/accepted source integration. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T001](#p06-s01-t001) | Entry | Establish usable actual customer/address/source/master/control/query/transaction/recovery contracts and safe owned context before implementing sales Drafts; P00 planning evidence does not establish sales runtime readiness. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| Task-specific mutable/verification procedure | Before action | Actual scripts/constraints and independently owned target/app/run/worker/resource/cleanup authority; exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before that procedure; do not require its own future PASS before starting it | Execute authorized scoped work, preserve uncertainty and settle before owned cleanup |
| Future S02 normal preview/confirm/cancel producer and consumer | Downstream before enabling action | Exact contract/entry output ready without fake accepted source; actual server stock policy/reserve/release/source API/accepted lookup/marker/frozen intent/epoch must be qualified by S02 | NOT RUN; NONE RECORDED; actual S02 atomic binding UNBOUND | No reverse prerequisite requiring future accepted confirmation to build its contract; no unqualified S01 K dispatch | Hand exact interface and independent remaining assertions to planned S02 |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/sales/ and actual scalar/source/operation/public export owners | PLANNED; reuse canonical contracts | SOCreate/SODraftReplace/SOQuery/SO/SourceRow/EventQuery/Event and exact ConfirmationPreview/ConfirmInput schema/types | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| backend/src/modules/sales/models/salesOrder.model.ts, salesOrderEvent.model.ts; sales.validation.ts; sales.mapper.ts | PLANNED; inspect existing equivalents | Exact SO/event raw fields/nulls/states/identity/scalars and safe projections | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual reviewed constraint owner/migration and contract/persistence tests | PLANNED; reuse P01 infrastructure | SO reference/read/seed and event/source revision/operation index options, no request/startup DDL | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact D29 SO common fields/five states/line snapshots/nullable destination/allocation/stamp/cancellation fields and finite event contracts, preserving literal enum spelling.
2. Implement strict D30 ordinary create/select/retain/NewOrExisting/complete replacement/Expected schemas and exact scalar/unknown/duplicate JSON member boundaries; no raw customer/address/product/warehouse/actor/state/stock authority input.
3. Use 1–100 unique product/line identities, positive whole quantity/nonnegative minor price, checked line multiplication/total and exact Long/bigint/wire conversions with no float/clamp.
4. Use HumanRef derived once from SO _id, not a sequence allocator. Inspect actual SO/event validators/indexes and exact uq_sales_events_revision/uq_sales_events_operation partial options and no business TTL.
5. Define material Draft event fields precisely: sourceRevision, draftCreated/draftUpdated, operationId=null, effect none, empty allocations/acknowledgements, shipmentId=null and trusted common provenance.
6. Map exact SO/SourceRow/Event/envelope/assignment DTOs without internal eligibility/search/seed/master revisions/raw BSON/private user ID/key/digest leak; current Draft allocations/stamps are empty/null as owned.
7. Define exact future ConfirmationPreview/PreviewAllocation/ConfirmInput/CancelSalesInput types and validators under D30, not an allocator/preview token/lease/generic HTTP execute/accepted stub.
8. Verify codec/model/index/strict input/query/export/projection and negative/rejected-or-explicitly-aborted schema probes independently. Actual accepted Confirmed/reservation/cancel/event proof belongs to S02; it is not a prerequisite to building these contracts.
9. Only mount current ordinary source/read/event endpoints when implemented by current tasks; do not mount success stubs for preview/confirm/cancel/pick/ship or commit positive fake future-state rows.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T002-AC-001 | Exact current source/scalar model | Closed SO/Draft/event/null/identity/range/revision/price contracts and supported literal states, no privileged coercion/input leak | D29 sections 9.1/9.3/16; V31-15 | [P06-S01-T002-VERIFY-001](#p06-s01-t002) |
| P06-S01-T002-AC-002 | Actual constraints/DTO exports | Exact source/reference/event indexes/options and safe explicit DTO/meta mappings compile/serialize as owned | BR-019/025; D29 section 15; D30 sections 4/6/10 | [P06-S01-T002-VERIFY-002](#p06-s01-t002) |
| P06-S01-T002-AC-003 | Future entry contract honest | Exact reviewed input/preview/return types available without accepted source/allocator/endpoint/marker behavior claimed | P06-GATE-003; FR-SAL-002 contribution | [P06-S01-T002-VERIFY-003](#p06-s01-t002) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T002-VERIFY-001 — Exact current source/scalar model | P06-S01-T002-AC-001; D29 sections 9.1/9.3/16; V31-15; FR-SAL-001/002/004 contribution; BR-003/004/006/019/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | Independent model/codec/strict schema/1-100-101/zero-blank/overflow/raw BSON vectors and negative owned DB probes; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Closed SO/Draft/event/null/identity/range/revision/price contracts and supported literal states, no privileged coercion/input leak | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T002-VERIFY-002 — Actual constraints/DTO exports | P06-S01-T002-AC-002; BR-019/025; D29 section 15; D30 sections 4/6/10; FR-SAL-001/002/004 contribution; BR-003/004/006/019/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | Inspect installed manifests/options and independent codec/model/projection/runtime export plus rejected or explicitly aborted constraint probes. Actual positive source/event linkage is qualified through normal T003/T004/T006 producers, not a reverse prerequisite to building their contract; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Exact source/reference/event indexes/options and safe explicit DTO/meta mappings compile/serialize as owned | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T002-VERIFY-003 — Future entry contract honest | P06-S01-T002-AC-003; P06-GATE-003; FR-SAL-002 contribution; FR-SAL-001/002/004 contribution; BR-003/004/006/019/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | Compiled interfaces/schema/presentation fixtures and mounted route/write-set review; real accepted linkage explicitly S02; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Exact reviewed input/preview/return types available without accepted source/allocator/endpoint/marker behavior claimed | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after required implementation/check/evidence | P06-S01-T002; P06-S01-T002-AC-001, P06-S01-T002-AC-002, P06-S01-T002-AC-003 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06 and existing PROGRESS.md | Record scoped current contribution/exits without resetting unrelated P00/P05 facts | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result; resolve real discrepancy | FR-SAL-001/002/004 contribution; BR-003/004/006/019/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02; cross-file associations UNBOUND until actually recorded | Retain FAIL/NOT RUN/current versus future limits; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized procedure/result/limits and exact receiving next action | T003/T004 use same source/event contracts; T009 uses typed saved-order/review interfaces. S02 owns actual server candidate policy/preview/confirm/reservations/cancel/accepted source integration. | NONE RECORDED for this task; no extra record/artifact created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned current Draft/entry work only | P06-S01-T002-AC-001, P06-S01-T002-AC-002, P06-S01-T002-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisite/source context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T003/T004 use same source/event contracts; T009 uses typed saved-order/review interfaces. S02 owns actual server candidate policy/preview/confirm/reservations/cancel/accepted source integration. | NOT STARTED; no earned P06 runtime capability | P06-S01-T002; FR-SAL-001/002/004 contribution; BR-003/004/006/019/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | Actual S02 stock/K/P07 fulfillment/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S01-T003

**Implement atomic valid SO Draft creation with material source event**

- [ ] P06-S01-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Create only a complete valid ordinary sales Draft through real customer/product/warehouse/currency/use controls and one immutable creation event, allowing deliberate null shipping and no stock commitment.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement atomic valid SO Draft creation with material source event | Create only a complete valid ordinary sales Draft through real customer/product/warehouse/currency/use controls and one immutable creation event, allowing deliberate null shipping and no stock commitment. | FR-SAL-001; BR-003/004/005/006/019/020/021/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05 |
| S02/fulfillment/global boundary | T004 replaces these real Drafts; T005/T007/T008 consume actual source/events. S02 later confirms saved complete source with real allocator, not a create-side shortcut. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001; BR-003/004/005/006/019/020/021/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05 | D19 section 4; D29 sections 4/6/9.1/9.3; D30 sections 6/10; D31 sections 6/10.1/14 | Create only a complete valid ordinary sales Draft through real customer/product/warehouse/currency/use controls and one immutable creation event, allowing deliberate null shipping and no stock commitment. | P06-S01-T003-AC-001, P06-S01-T003-AC-002, P06-S01-T003-AC-003, P06-S01-T003-AC-004 | T004 replaces these real Drafts; T005/T007/T008 consume actual source/events. S02 later confirms saved complete source with real allocator, not a create-side shortcut. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T002](#p06-s01-t002) | Entry | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| Task-specific mutable/verification procedure | Before action | Actual scripts/constraints and independently owned target/app/run/worker/resource/cleanup authority; exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before that procedure; do not require its own future PASS before starting it | Execute authorized scoped work, preserve uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/services/createSalesOrder.ts; salesOrder.repository.ts; event repository/controller/routes | PLANNED per D04; inspect equivalents | One ordinary same-session source/use/control/event transaction and exact create response | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual customer/product/location/workspace/current user public collaborators | PLANNED/reuse P02/P03/P04 owners | Reviewed select/address/current scope/unit/currency/master eligibility and grouped use | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| backend/tests/integration/ actual sales Draft and event test owner | PLANNED; actual selectors inspected | Real valid create/source/event/identity/no-stock/rollback oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind POST /api/v1/sales-orders to ordinary protected SOCreate/current private session/origin/CSRF on both plans; Idempotency-Key forbidden, no K marker or durable posting replay.
2. Require current active scoped customer family (never supplier/login), one warehouse, reviewed configured currency, required valid shipDate (past allowed) and 1–100 unique active product lines.
3. Accept only new row identities/select modes at create. Validate customer addressId same-contact/revision or deliberate null; never copy primary/default/old-customer address without reviewed selection.
4. Acquire D31 genuine current user->workspace/currency and sorted required master controls in same business-client transaction, then validate current relationships/reviewed master/unit context.
5. Generate source/line/reference identities once for the command, preserve exact reviewed snapshots/zero-or-positive prices and checked totals; establish grouped monotonic product unit use without self-staling source review.
6. Insert valid Draft with no allocation/confirmation/pick/shipment/cancellation, correct nullable saved shipping and one draftCreated event matching source revision/provenance; source and event/control/use writes sequential and atomic.
7. Record monetary-data guard even for zero price; Draft does not newly establish permanent posting currencyLock and never unlocks prior provenance.
8. Return exact 201 SO+Location/assignments/meta without accepted operation. No balance materialization/H/R/reservation/movement/source confirmation/stock hold from save.
9. Inject required first/later source/use/control/event failure and compare coherent independent baseline. Response-lost create is uncertain ordinary create, not deduplicated by customer/date/lines/clientKey or automatically retried.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T003-AC-001 | Complete valid create | Only full valid source/core fields/line identity/money/select contract accepted; deliberate null shipping legal, foreign/wrong-family/inactive/malformed denied | FR-SAL-001; D30 section 10; AS-015-C04 | [P06-S01-T003-VERIFY-001](#p06-s01-t003) |
| P06-S01-T003-AC-002 | Source/event/use atomic | One material Draft source/creation event with correct null/empty fields/revision/provenance and genuine grouped control/unit/data guard or whole definite rollback | BR-019/021/024; AS-009-C06; AS-015-C06 | [P06-S01-T003-VERIFY-002](#p06-s01-t003) |
| P06-S01-T003-AC-003 | No stock/posting effect | No incoming/stock/reservation/movement/accepted operation/first posting lock from create; existing unrelated facts preserved | D31 section 10.1; NFR-008 | [P06-S01-T003-VERIFY-003](#p06-s01-t003) |
| P06-S01-T003-AC-004 | Create result/uncertainty truthful | Exact returned IDs/Location/assignments safe; clientKey/values do not become durable deduplication promise | D30 sections 3/6/10/13 | [P06-S01-T003-VERIFY-004](#p06-s01-t003) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T003-VERIFY-001 — Complete valid create | P06-S01-T003-AC-001; FR-SAL-001; D30 section 10; AS-015-C04; FR-SAL-001; BR-003/004/005/006/019/020/021/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05 | Actual Supertest/owned replica valid/new-select/line/amount/date/address/header/response corpus and independent raw source; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Only full valid source/core fields/line identity/money/select contract accepted; deliberate null shipping legal, foreign/wrong-family/inactive/malformed denied | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T003-VERIFY-002 — Source/event/use atomic | P06-S01-T003-AC-002; BR-019/021/024; AS-009-C06; AS-015-C06; FR-SAL-001; BR-003/004/005/006/019/020/021/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05 | Actual write-boundary faults/current legal master/currency writers and coherent independent source/event/control/unit before-after; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | One material Draft source/creation event with correct null/empty fields/revision/provenance and genuine grouped control/unit/data guard or whole definite rollback | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T003-VERIFY-003 — No stock/posting effect | P06-S01-T003-AC-003; D31 section 10.1; NFR-008; FR-SAL-001; BR-003/004/005/006/019/020/021/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05 | Complete relevant owned collection/source/lock observations plus no automatic retry/key/journal behavior; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | No incoming/stock/reservation/movement/accepted operation/first posting lock from create; existing unrelated facts preserved | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T003-VERIFY-004 — Create result/uncertainty truthful | P06-S01-T003-AC-004; D30 sections 3/6/10/13; FR-SAL-001; BR-003/004/005/006/019/020/021/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05 | Actual create/no-response/strict header/projection and independent metadata/request identity assertions; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Exact returned IDs/Location/assignments safe; clientKey/values do not become durable deduplication promise | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after required implementation/check/evidence | P06-S01-T003; P06-S01-T003-AC-001, P06-S01-T003-AC-002, P06-S01-T003-AC-003, P06-S01-T003-AC-004 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06 and existing PROGRESS.md | Record scoped current contribution/exits without resetting unrelated P00/P05 facts | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result; resolve real discrepancy | FR-SAL-001; BR-003/004/005/006/019/020/021/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05; cross-file associations UNBOUND until actually recorded | Retain FAIL/NOT RUN/current versus future limits; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized procedure/result/limits and exact receiving next action | T004 replaces these real Drafts; T005/T007/T008 consume actual source/events. S02 later confirms saved complete source with real allocator, not a create-side shortcut. | NONE RECORDED for this task; no extra record/artifact created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned current Draft/entry work only | P06-S01-T003-AC-001, P06-S01-T003-AC-002, P06-S01-T003-AC-003, P06-S01-T003-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisite/source context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T004 replaces these real Drafts; T005/T007/T008 consume actual source/events. S02 later confirms saved complete source with real allocator, not a create-side shortcut. | NOT STARTED; no earned P06 runtime capability | P06-S01-T003; FR-SAL-001; BR-003/004/005/006/019/020/021/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05 | Actual S02 stock/K/P07 fulfillment/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S01-T004

**Implement complete Draft replacement, retained snapshots and no-op events**

- [ ] P06-S01-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Edit a real Draft atomically using original source revision and exact select/retain/row identities while preserving historical prices/shipping, old/new dependency controls and one event per material revision.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement complete Draft replacement, retained snapshots and no-op events | Edit a real Draft atomically using original source revision and exact select/retain/row identities while preserving historical prices/shipping, old/new dependency controls and one event per material revision. | FR-SAL-001; BR-005/006/019/020/021/024/025; AS-009-C01/C05/C06; AS-015-C05/C06; AS-017-C05/C07/C08 |
| S02/fulfillment/global boundary | T005 reads real updated source/timeline; T008 exposes deliberate exact edits. S02 must separately validate immutable confirmed source restrictions and full action races on its normal producer. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001; BR-005/006/019/020/021/024/025; AS-009-C01/C05/C06; AS-015-C05/C06; AS-017-C05/C07/C08 | D19 section 4; D29 sections 4/9; D30 sections 6/10; D31 sections 6/10.1/14 | Edit a real Draft atomically using original source revision and exact select/retain/row identities while preserving historical prices/shipping, old/new dependency controls and one event per material revision. | P06-S01-T004-AC-001, P06-S01-T004-AC-002, P06-S01-T004-AC-003, P06-S01-T004-AC-004 | T005 reads real updated source/timeline; T008 exposes deliberate exact edits. S02 must separately validate immutable confirmed source restrictions and full action races on its normal producer. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T002](#p06-s01-t002) | Entry | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T003](#p06-s01-t003) | Entry | Create only a complete valid ordinary sales Draft through real customer/product/warehouse/currency/use controls and one immutable creation event, allowing deliberate null shipping and no stock commitment. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| Task-specific mutable/verification procedure | Before action | Actual scripts/constraints and independently owned target/app/run/worker/resource/cleanup authority; exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before that procedure; do not require its own future PASS before starting it | Execute authorized scoped work, preserve uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/ complete Draft replacement service/source/event repositories/validation/controller | PLANNED; reuse actual create/source owner | Original expectedRevision/Draft full CAS, exact same-product line identity/snapshot rules and material event | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual customer/product/warehouse/workspace public controls | PLANNED/reuse canonical owners | Union old/retained/removed/new dependency participation, explicit reviewed refresh and unit/currency facts | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual sales replacement/snapshot/no-op/race/fault tests | PLANNED | Independent saved source/event/ID/revision/address/price/control oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind PATCH /api/v1/sales-orders/:id to complete SODraftReplace+Expected, current security and non-K no replay/key rule, no partial invalid autosave/state PATCH.
2. Resolve actual scoped source; require Draft and original expectedRevision, complete same-source line/header/shipping/price context. New/retained selection follows exact D30 unions.
3. Preserve existing line ID for same-product quantity/price edits/reorder; product replacement gets new identity, removed/foreign IDs cannot be recycled. Duplicate products/IDs reject whole request.
4. Retain only saved unchanged same-source customer/address/product/warehouse snapshots. Explicit select/refresh validates current reviewed revision/eligible address; customer change cannot retain hidden old destination.
5. Preserve saved 1250 price after default 1500/address removal/name/warehouse edits; no current-master replacement or requirement to refresh a deliberately retained saved snapshot merely for a label edit.
6. Acquire genuine user/workspace/currency and union of old/retained/removed/new master controls, grouped monotonic use and correct data guard; removing a reference participates in its old master's boundary.
7. One material complete source replacement advances public revision/time and inserts exactly one draftUpdated event in same transaction, with null operation/effect none/empty linkage. Source/control/use/event failure aborts all.
8. Fresh semantically unchanged save has changed=false/no material revision/time/event; stale still conflicts even if editable values match, while permitted internal eligibility/control changes remain distinct.
9. Verify correct source/event/counts/snapshots/line assignments and no H/R/reservation/movement/accepted/lock-reset effect under valid edits, no-op, stale and required faults.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T004-AC-001 | Stable complete replacement | Original Draft/source revision/unique line relations enforced, same-product IDs retained and replacements/new assignments correct | FR-SAL-001; D30 section 6; AS-017-C05 | [P06-S01-T004-VERIFY-001](#p06-s01-t004) |
| P06-S01-T004-AC-002 | Snapshot/shipping deliberate | Saved price/address/customer/unit/location survives metadata/default/removal; explicit refresh/change valid and hidden incompatible context rejected | BR-006; AS-009-C01/C05; AS-015-C05 | [P06-S01-T004-VERIFY-002](#p06-s01-t004) |
| P06-S01-T004-AC-003 | Material/no-op event correct | One event per changed revision, no event/revision for fresh no-op, stale no-op rejected and complete source/event/control/use rollback | BR-019/021; D31 section 10.1 | [P06-S01-T004-VERIFY-003](#p06-s01-t004) |
| P06-S01-T004-AC-004 | Current guards/no stock effect | Old+new reference eligibility/unit/currency ordering genuine and no stock/commitment/accepted/first-lock change | AS-009-C06; AS-015-C06; BR-024 | [P06-S01-T004-VERIFY-004](#p06-s01-t004) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T004-VERIFY-001 — Stable complete replacement | P06-S01-T004-AC-001; FR-SAL-001; D30 section 6; AS-017-C05; FR-SAL-001; BR-005/006/019/020/021/024/025; AS-009-C01/C05/C06; AS-015-C05/C06; AS-017-C05/C07/C08 | Actual normal create/replace/reorder/remove/replace/duplicate/foreign/stale/source-state API and independent ID/source oracle; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Original Draft/source revision/unique line relations enforced, same-product IDs retained and replacements/new assignments correct | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T004-VERIFY-002 — Snapshot/shipping deliberate | P06-S01-T004-AC-002; BR-006; AS-009-C01/C05; AS-015-C05; FR-SAL-001; BR-005/006/019/020/021/024/025; AS-009-C01/C05/C06; AS-015-C05/C06; AS-017-C05/C07/C08 | Actual current master updates/saved 1250/default 1500/same-customer address retain/selection and independent source snapshots; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Saved price/address/customer/unit/location survives metadata/default/removal; explicit refresh/change valid and hidden incompatible context rejected | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T004-VERIFY-003 — Material/no-op event correct | P06-S01-T004-AC-003; BR-019/021; D31 section 10.1; FR-SAL-001; BR-005/006/019/020/021/024/025; AS-009-C01/C05/C06; AS-015-C05/C06; AS-017-C05/C07/C08 | Real same-client faults/no-op/stale/revision/index observations and coherent independent raw source/event baseline; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | One event per changed revision, no event/revision for fresh no-op, stale no-op rejected and complete source/event/control/use rollback | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T004-VERIFY-004 — Current guards/no stock effect | P06-S01-T004-AC-004; AS-009-C06; AS-015-C06; BR-024; FR-SAL-001; BR-005/006/019/020/021/024/025; AS-009-C01/C05/C06; AS-015-C05/C06; AS-017-C05/C07/C08 | Actual legal control/selection/archive/settings writers and complete physical/control/use/lock observations; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Old+new reference eligibility/unit/currency ordering genuine and no stock/commitment/accepted/first-lock change | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after required implementation/check/evidence | P06-S01-T004; P06-S01-T004-AC-001, P06-S01-T004-AC-002, P06-S01-T004-AC-003, P06-S01-T004-AC-004 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06 and existing PROGRESS.md | Record scoped current contribution/exits without resetting unrelated P00/P05 facts | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result; resolve real discrepancy | FR-SAL-001; BR-005/006/019/020/021/024/025; AS-009-C01/C05/C06; AS-015-C05/C06; AS-017-C05/C07/C08; cross-file associations UNBOUND until actually recorded | Retain FAIL/NOT RUN/current versus future limits; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized procedure/result/limits and exact receiving next action | T005 reads real updated source/timeline; T008 exposes deliberate exact edits. S02 must separately validate immutable confirmed source restrictions and full action races on its normal producer. | NONE RECORDED for this task; no extra record/artifact created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned current Draft/entry work only | P06-S01-T004-AC-001, P06-S01-T004-AC-002, P06-S01-T004-AC-003, P06-S01-T004-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisite/source context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T005 reads real updated source/timeline; T008 exposes deliberate exact edits. S02 must separately validate immutable confirmed source restrictions and full action races on its normal producer. | NOT STARTED; no earned P06 runtime capability | P06-S01-T004; FR-SAL-001; BR-005/006/019/020/021/024/025; AS-009-C01/C05/C06; AS-015-C05/C06; AS-017-C05/C07/C08 | Actual S02 stock/K/P07 fulfillment/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S01-T005

**Implement scoped SO lists, recorded detail, finite timeline and public source readers**

- [ ] P06-S01-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Expose actual current Draft source/history reads and narrow source/dependency interfaces with exact query/scope/observation/DTO behavior, without fake committed history or an allocator.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement scoped SO lists, recorded detail, finite timeline and public source readers | Expose actual current Draft source/history reads and narrow source/dependency interfaces with exact query/scope/observation/DTO behavior, without fake committed history or an allocator. | FR-SAL-004 contribution; FR-SAL-001; BR-006/019/020/024; NFR-003/004/014/017; AS-017-C05; V34-09/13 |
| S02/fulfillment/global boundary | T006 qualifies server source/guards; T007/T008/T009 use real current source/events. S02 adds actual preview/reservation/committed result and finite confirmation/cancellation events. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-004 contribution; FR-SAL-001; BR-006/019/020/024; NFR-003/004/014/017; AS-017-C05; V34-09/13 | D19 sections 7/10/12; D29 sections 9/15.2/17; D30 sections 4/5/10; D04 sections 5/6; D31 section 16.1 | Expose actual current Draft source/history reads and narrow source/dependency interfaces with exact query/scope/observation/DTO behavior, without fake committed history or an allocator. | P06-S01-T005-AC-001, P06-S01-T005-AC-002, P06-S01-T005-AC-003 | T006 qualifies server source/guards; T007/T008/T009 use real current source/events. S02 adds actual preview/reservation/committed result and finite confirmation/cancellation events. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T002](#p06-s01-t002) | Entry | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T003](#p06-s01-t003) | Entry | Create only a complete valid ordinary sales Draft through real customer/product/warehouse/currency/use controls and one immutable creation event, allowing deliberate null shipping and no stock commitment. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T004](#p06-s01-t004) | Entry | Edit a real Draft atomically using original source revision and exact select/retain/row identities while preserving historical prices/shipping, old/new dependency controls and one event per material revision. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| Task-specific mutable/verification procedure | Before action | Actual scripts/constraints and independently owned target/app/run/worker/resource/cleanup authority; exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before that procedure; do not require its own future PASS before starting it | Execute authorized scoped work, preserve uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/ source/event repositories, sales.public.ts, mapper/controller/routes | PLANNED; reuse canonical source owner | GET source list/detail/events and narrow current source/nonterminal/dependency readers | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual customer/location/inventory source read composition and app query conventions | PLANNED/reuse narrow public producers | Current scope/recorded facts/source relationship/dependency context without stock writes | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual sales list/detail/events/query/index/observation tests | PLANNED | Independent current source/full matching metadata/paged material event/foreign/read-failure oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Mount exact GET /api/v1/sales-orders,/sales-orders/:id and /sales-orders/:id/events with D30 finite methods/body/query/header/no-store/envelopes; no preview/confirm/cancel success stubs.
2. Implement SOQuery literal trimmed/NFC reference search/customer/W/status/shipDate filters, allowed sort/default ship-date ascending/stable source ID, 1-based page/default 25/maximum 100 and full matching SourceRow metadata.
3. Implement EventQuery L-only/created-at default ascending/allowed order and stable tie-break under D30, exact closed Event DTO, independent pagination/full matching counts and no unbounded embedded history.
4. Read complete recorded source/line/shipping/price/unit/location/current lifecycle and exact actual Draft events; no live join rewriting snapshots or invented stock/availability/confirmable field in SO DTO.
5. Scope every source/customer/warehouse/product/event/filter relationship to current authorized workspace/family, with safe foreign/no-data/error distinction and bounded coherent per-response observation.
6. Provide narrow same-session source/line/state/revision/saved snapshot/nonterminal dependency read interfaces for S02 current source/lookup/confirmation and existing archive/customer readers; no raw sibling model/controller import.
7. Use actual normal create/material-edits/no-op fixtures and >one event page through legitimate revisioned saves. No raw positive Confirmed/Picked/Shipped/reservation rows to populate history.
8. Test actual read plans/query bounds/date semantics/HTTP negative/body/method/foreign/error/no-business-write paths. Stock read or source error never becomes fabricated zero availability/unreserved state.
9. Keep complete committed allocation/active reservation/timeline/result/pick/shipment source branches explicitly with their actual S02/P07 producers.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T005-AC-001 | Exact scoped finite reads | Real source/list/detail/EventQuery filters/sort/page/metadata/method/body/no-store/DTO and current Draft event history correct | D30 sections 4/5/10; NFR-003/004 | [P06-S01-T005-VERIFY-001](#p06-s01-t005) |
| P06-S01-T005-AC-002 | Recorded source/observation safe | Complete saved snapshots/material source/event IDs and coherent scope preserved; no current master rewrite/page sum/internal/foreign leak or GET business write | BR-006/019/024; NFR-014/017 | [P06-S01-T005-VERIFY-002](#p06-s01-t005) |
| P06-S01-T005-AC-003 | Narrow handoff honest | Actual current source/dependency interface usable; no fake accepted preview/commitment/terminal history/new DTO authority field | P06-GATE-003; FR-SAL-004 contribution | [P06-S01-T005-VERIFY-003](#p06-s01-t005) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T005-VERIFY-001 — Exact scoped finite reads | P06-S01-T005-AC-001; D30 sections 4/5/10; NFR-003/004; FR-SAL-004 contribution; FR-SAL-001; BR-006/019/020/024; NFR-003/004/014/017; AS-017-C05; V34-09/13 | Actual Supertest/owned DB multi-page/material edit/no-op/literal/date/filter/missing/foreign/read-error/query-plan corpus; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Real source/list/detail/EventQuery filters/sort/page/metadata/method/body/no-store/DTO and current Draft event history correct | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T005-VERIFY-002 — Recorded source/observation safe | P06-S01-T005-AC-002; BR-006/019/024; NFR-014/017; FR-SAL-004 contribution; FR-SAL-001; BR-006/019/020/024; NFR-003/004/014/017; AS-017-C05; V34-09/13 | Independent complete raw source/events/context and current metadata/no-write/DTO/observation assertions; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Complete saved snapshots/material source/event IDs and coherent scope preserved; no current master rewrite/page sum/internal/foreign leak or GET business write | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T005-VERIFY-003 — Narrow handoff honest | P06-S01-T005-AC-003; P06-GATE-003; FR-SAL-004 contribution; FR-SAL-004 contribution; FR-SAL-001; BR-006/019/020/024; NFR-003/004/014/017; AS-017-C05; V34-09/13 | Actual route/public import/query/fixture/write-set and receiving S02/P07 map review; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Actual current source/dependency interface usable; no fake accepted preview/commitment/terminal history/new DTO authority field | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after required implementation/check/evidence | P06-S01-T005; P06-S01-T005-AC-001, P06-S01-T005-AC-002, P06-S01-T005-AC-003 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06 and existing PROGRESS.md | Record scoped current contribution/exits without resetting unrelated P00/P05 facts | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result; resolve real discrepancy | FR-SAL-004 contribution; FR-SAL-001; BR-006/019/020/024; NFR-003/004/014/017; AS-017-C05; V34-09/13; cross-file associations UNBOUND until actually recorded | Retain FAIL/NOT RUN/current versus future limits; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized procedure/result/limits and exact receiving next action | T006 qualifies server source/guards; T007/T008/T009 use real current source/events. S02 adds actual preview/reservation/committed result and finite confirmation/cancellation events. | NONE RECORDED for this task; no extra record/artifact created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned current Draft/entry work only | P06-S01-T005-AC-001, P06-S01-T005-AC-002, P06-S01-T005-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisite/source context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T006 qualifies server source/guards; T007/T008/T009 use real current source/events. S02 adds actual preview/reservation/committed result and finite confirmation/cancellation events. | NOT STARTED; no earned P06 runtime capability | P06-S01-T005; FR-SAL-004 contribution; FR-SAL-001; BR-006/019/020/024; NFR-003/004/014/017; AS-017-C05; V34-09/13 | Actual S02 stock/K/P07 fulfillment/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S01-T006

**Qualify actual ordinary Draft API, source-event atomicity and current control races**

- [ ] P06-S01-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Prove current non-keyed source create/edit/read/event/selection/use/currency/security behavior on real owned replica-set transactions, preserving later confirm/reservation/fulfillment proof.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify actual ordinary Draft API, source-event atomicity and current control races | Prove current non-keyed source create/edit/read/event/selection/use/currency/security behavior on real owned replica-set transactions, preserving later confirm/reservation/fulfillment proof. | FR-SAL-001/004 contribution; BR-005/006/019/020/021/022/024/025; NFR-001/002/003/004/005/012; AS-009-C06; AS-015-C04/C05/C06; V31-01/11/12/13/15; V34-01/02/09/21 |
| S02/fulfillment/global boundary | T007–T009 consume actual ordinary source/read contracts and server proof. Actual S02 full candidates/confirmation/cancel/last-unit/accepted K browser proof remains separately required. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001/004 contribution; BR-005/006/019/020/021/022/024/025; NFR-001/002/003/004/005/012; AS-009-C06; AS-015-C04/C05/C06; V31-01/11/12/13/15; V34-01/02/09/21 | P06-VERIFY-001/002/008/011/012 current ordinary branches; D34 sections 4/7/9/11; D35; protocol | Prove current non-keyed source create/edit/read/event/selection/use/currency/security behavior on real owned replica-set transactions, preserving later confirm/reservation/fulfillment proof. | P06-S01-T006-AC-001, P06-S01-T006-AC-002, P06-S01-T006-AC-003, P06-S01-T006-AC-004 | T007–T009 consume actual ordinary source/read contracts and server proof. Actual S02 full candidates/confirmation/cancel/last-unit/accepted K browser proof remains separately required. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T002](#p06-s01-t002) | Entry | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T003](#p06-s01-t003) | Entry | Create only a complete valid ordinary sales Draft through real customer/product/warehouse/currency/use controls and one immutable creation event, allowing deliberate null shipping and no stock commitment. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T004](#p06-s01-t004) | Entry | Edit a real Draft atomically using original source revision and exact select/retain/row identities while preserving historical prices/shipping, old/new dependency controls and one event per material revision. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T005](#p06-s01-t005) | Entry | Expose actual current Draft source/history reads and narrow source/dependency interfaces with exact query/scope/observation/DTO behavior, without fake committed history or an allocator. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| Task-specific mutable/verification procedure | Before action | Actual scripts/constraints and independently owned target/app/run/worker/resource/cleanup authority; exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before that procedure; do not require its own future PASS before starting it | Execute authorized scoped work, preserve uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual source/contracts/event/HTTP/query/selection tests and owned barrier/fault/resource support | PLANNED task outputs | Independent schema/source/event/control/identity/current snapshot/private scope oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Canonical source/event services and master/workspace collaborators under T002–T005 | PLANNED/reuse actual owners | Fix current source/guard/no-op/rollback/race gaps without alternative contracts or duplicate transaction runner | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Task-owned safe Evidence context | NONE RECORDED for this P06 task | Actual source/revision/target/layer/procedure/result/limits and retained failures | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual scripts/nonempty selectors/driver/constraints and owned target/app/run/worker/cleanup capability before mutable tests.
2. Create all positive current source/event/master fixtures through normal valid services; test exact scalar/line/identity/address/price/currency/query/header/body/DTO/index/meta/source constraints.
3. Verify real source create/update/material event atomicity and no-op/stale rules with independent raw source/control/unit/currency/event baselines and complete unaffected physical collections.
4. Inject failure after each applicable user/workspace/master/unit/source/event write and before commit, including later-line failure, with same-client transaction assertions; event failure cannot leave a material source revision.
5. Race two old-revision different Draft replacements and legal first-reference/unit edit, current customer/address selection/master edit, old+new source dependency/archive and ordinary currency/settings writers.
6. Use A-first/B-first/true simultaneous pre-fence barriers plus ten fresh-fixture overlaps per critical initial race under D34; assert legal ordering for each operation (same-value no-op does not require an artificial single winner).
7. Test no source relabeling/hidden snapshot refresh/self-stale grouped use and exact real monetary-data guard, including zero prices; no currency-free products or unsafe rewritten stock/lock fixture.
8. Verify current private security/session/CSRF/origin/method/body/header/foreign/wrong-family and demo owner-cookie denials; both private plans include sales Draft operations.
9. Exercise response loss/read outage as ordinary create/edit uncertainty with no Idempotency-Key/accepted operation/client retry/identity-by-values promise; reuse genuine producer runner/resource proof at declared layer.
10. Do not invoke/mount fake preview/confirm/cancel or commit accepted future states/reservations to claim FR-SAL-002/race/AS-005 K proof. Label contract/codec/negative state vectors honestly.
11. Capture actual source/target/layer/expected/actual/limits/failures; settle owned in-flight work before cleanup and never use private/deployed fallback.
12. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T006-AC-001 | Current exact API/model/read checks | Required ordinary strict input/scalar/identity/method/header/query/source/event/DTO/security/index behavior passes or stays open | V34-01/02/09; V31-13/15 | [P06-S01-T006-VERIFY-001](#p06-s01-t006) |
| P06-S01-T006-AC-002 | Complete source/event rollback | No partial source/material event/use/currency/control/physical current-attempt effect after definite applicable fault | BR-019/021; V31-01 | [P06-S01-T006-VERIFY-002](#p06-s01-t006) |
| P06-S01-T006-AC-003 | Genuine ordinary writer ordering | Source edit/selection/first use/archive/currency races yield legal exact revision/snapshot/dependency ordering and no orphan/history reset | AS-009-C06; AS-015-C06; V31-11/12; V34-21 | [P06-S01-T006-VERIFY-003](#p06-s01-t006) |
| P06-S01-T006-AC-004 | Runtime/proof scope truthful | Ordinary lost create remains inspection/review, no fake accepted preview/reservation/K/native/host/global proof or unsafe cleanup | NFR-008/012/014/018; P06 section 12 | [P06-S01-T006-VERIFY-004](#p06-s01-t006) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T006-VERIFY-001 — Current exact API/model/read checks | P06-S01-T006-AC-001; V34-01/02/09; V31-13/15; FR-SAL-001/004 contribution; BR-005/006/019/020/021/022/024/025; NFR-001/002/003/004/005/012; AS-009-C06; AS-015-C04/C05/C06; V31-01/11/12/13/15; V34-01/02/09/21 | Inspected actual nonempty Supertest/replica/assertion corpus with independent records/canaries/installed constraints; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Required ordinary strict input/scalar/identity/method/header/query/source/event/DTO/security/index behavior passes or stays open | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T006-VERIFY-002 — Complete source/event rollback | P06-S01-T006-AC-002; BR-019/021; V31-01; FR-SAL-001/004 contribution; BR-005/006/019/020/021/022/024/025; NFR-001/002/003/004/005/012; AS-009-C06; AS-015-C04/C05/C06; V31-01/11/12/13/15; V34-01/02/09/21 | Actual real replica source/event/control write-boundary failures and coherent independent baseline, not mock/cleanup proof; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | No partial source/material event/use/currency/control/physical current-attempt effect after definite applicable fault | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T006-VERIFY-003 — Genuine ordinary writer ordering | P06-S01-T006-AC-003; AS-009-C06; AS-015-C06; V31-11/12; V34-21; FR-SAL-001/004 contribution; BR-005/006/019/020/021/022/024/025; NFR-001/002/003/004/005/012; AS-009-C06; AS-015-C04/C05/C06; V31-01/11/12/13/15; V34-01/02/09/21 | Separate actual sessions/pre-fence A-first/B-first/overlap/ten fresh critical repetitions with independent source/guard oracle; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Source edit/selection/first use/archive/currency races yield legal exact revision/snapshot/dependency ordering and no orphan/history reset | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T006-VERIFY-004 — Runtime/proof scope truthful | P06-S01-T006-AC-004; NFR-008/012/014/018; P06 section 12; FR-SAL-001/004 contribution; BR-005/006/019/020/021/022/024/025; NFR-001/002/003/004/005/012; AS-009-C06; AS-015-C04/C05/C06; V31-01/11/12/13/15; V34-01/02/09/21 | Actual request/fixture/write-set/layer/privacy/resource/evidence/current-versus-later obligation review; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Ordinary lost create remains inspection/review, no fake accepted preview/reservation/K/native/host/global proof or unsafe cleanup | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after required implementation/check/evidence | P06-S01-T006; P06-S01-T006-AC-001, P06-S01-T006-AC-002, P06-S01-T006-AC-003, P06-S01-T006-AC-004 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06 and existing PROGRESS.md | Record scoped current contribution/exits without resetting unrelated P00/P05 facts | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result; resolve real discrepancy | FR-SAL-001/004 contribution; BR-005/006/019/020/021/022/024/025; NFR-001/002/003/004/005/012; AS-009-C06; AS-015-C04/C05/C06; V31-01/11/12/13/15; V34-01/02/09/21; cross-file associations UNBOUND until actually recorded | Retain FAIL/NOT RUN/current versus future limits; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized procedure/result/limits and exact receiving next action | T007–T009 consume actual ordinary source/read contracts and server proof. Actual S02 full candidates/confirmation/cancel/last-unit/accepted K browser proof remains separately required. | NONE RECORDED for this task; no extra record/artifact created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned current Draft/entry work only | P06-S01-T006-AC-001, P06-S01-T006-AC-002, P06-S01-T006-AC-003, P06-S01-T006-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisite/source context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T007–T009 consume actual ordinary source/read contracts and server proof. Actual S02 full candidates/confirmation/cancel/last-unit/accepted K browser proof remains separately required. | NOT STARTED; no earned P06 runtime capability | P06-S01-T006; FR-SAL-001/004 contribution; BR-005/006/019/020/021/022/024/025; NFR-001/002/003/004/005/012; AS-009-C06; AS-015-C04/C05/C06; V31-01/11/12/13/15; V34-01/02/09/21 | Actual S02 stock/K/P07 fulfillment/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S01-T007

**Deliver actual sales list, recorded detail and finite Draft timeline UI**

- [ ] P06-S01-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Expose API-backed current sales/source/event views with exact URL/query/current-scope/read feedback and truthful saved facts, without fake reservation or fulfillment history.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver actual sales list, recorded detail and finite Draft timeline UI | Expose API-backed current sales/source/event views with exact URL/query/current-scope/read feedback and truthful saved facts, without fake reservation or fulfillment history. | FR-SAL-001/004 contribution; BR-006/019; NFR-003/006/007/017; AS-017-C05/C07/C08; AS-010-C05 |
| S02/fulfillment/global boundary | T008 adds complete ordinary create/edit forms; T009 supplies real saved-source confirmation entry with unbound S02 action safely gated. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001/004 contribution; BR-006/019; NFR-003/006/007/017; AS-017-C05/C07/C08; AS-010-C05 | D07/D08/D26/D27; D19 sections 10/11; D28 sections 3–6/11; D30 sections 4/5/10 | Expose API-backed current sales/source/event views with exact URL/query/current-scope/read feedback and truthful saved facts, without fake reservation or fulfillment history. | P06-S01-T007-AC-001, P06-S01-T007-AC-002, P06-S01-T007-AC-003 | T008 adds complete ordinary create/edit forms; T009 supplies real saved-source confirmation entry with unbound S02 action safely gated. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T002](#p06-s01-t002) | Entry | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T005](#p06-s01-t005) | Entry | Expose actual current Draft source/history reads and narrow source/dependency interfaces with exact query/scope/observation/DTO behavior, without fake committed history or an allocator. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T006](#p06-s01-t006) | Entry | Prove current non-keyed source create/edit/read/event/selection/use/currency/security behavior on real owned replica-set transactions, preserving later confirm/reservation/fulfillment proof. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| Task-specific mutable/verification procedure | Before action | Actual scripts/constraints and independently owned target/app/run/worker/resource/cleanup authority; exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before that procedure; do not require its own future PASS before starting it | Execute authorized scoped work, preserve uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/sales/ source API/query-key/list/detail/events views and thin pages/sales/ wrappers | PLANNED per D04; reuse actual provider/query/shared UI | Exact /app/sales-orders and /app/sales-orders/:salesOrderId, finite source timeline/context | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual scoped navigation/table/date/currency/read/error/shared link components | PLANNED/reuse P02/P03 components | Applied filters/page/sort/history/back and faithful recorded source facts | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| frontend/tests/sales/ and actual browser read test owner | PLANNED | Independent URL/request/DTO/read-state/epoch/source/event oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact source list/detail routes through canonical sales feature/API/query/provider and existing Sales navigation, preserving scope/access readiness.
2. Translate exact SOQuery URL reference/status/customer/warehouse/date/sort/page/reset/back behavior, no raw operators/unsupported fields or cross-query placeholder data.
3. Render recorded customer/destination/currency/shipDate/line quantity/price/unit and current source lifecycle, with no mixed-unit header quantity total or live master snapshot rewrite.
4. Render actual finite separately paginated Draft events under exact EventQuery/metadata, trusted actor/time/source revision and no unbounded embedded React/source history.
5. Show deliberate no saved shipping context where null; it does not make the saved Draft invalid or claim stock shortage/readiness. Use correct saved versus current label distinctions.
6. Provide real loading/paused/offline/no records/no matches/error-without-data/same-query-refresh/stale/not-found/invalid-filter feedback; read failure never means zero stock/no reservations/accepted confirmation.
7. Guard principal/workspace/filter/query/unmount/late response cache/toast/navigation using actual scoped factories/providers; no owner-cookie demo/private link leak.
8. Link actual new/edit/saved-confirmation-entry destinations only as implemented; no fake confirmed plan/pick-list/shipment/operation history, success stub or dispatchable future action.
9. Verify actual normal source/material event/no-op/multi-page/metadata/query/navigation/read state cases and basic keyboard layout; full current matrix T010.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T007-AC-001 | Exact source/event routes and queries | Actual list/detail/timeline URL/filters/date/sort/page/meta/navigation match exact DTOs and current normal source events | FR-SAL-004 contribution; AS-017-C05 | [P06-S01-T007-VERIFY-001](#p06-s01-t007) |
| P06-S01-T007-AC-002 | Recorded read feedback honest | Nullable saved destination, retained source prices/labels/events and finite error/empty/stale states, no fake availability/reservation/history | BR-006/019; NFR-017 | [P06-S01-T007-VERIFY-002](#p06-s01-t007) |
| P06-S01-T007-AC-003 | Scope/lifetimes accessible | Current scope/filter/epoch and keyboard/read labels safe, no retired/foreign/demo cache/link/toast leakage | AS-017-C07/C08; AS-010-C05 | [P06-S01-T007-VERIFY-003](#p06-s01-t007) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T007-VERIFY-001 — Exact source/event routes and queries | P06-S01-T007-AC-001; FR-SAL-004 contribution; AS-017-C05; FR-SAL-001/004 contribution; BR-006/019; NFR-003/006/007/017; AS-017-C05/C07/C08; AS-010-C05 | Actual API-backed component/browser normal fixtures, independent URL/request/row/event/recorded facts/link observations; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Actual list/detail/timeline URL/filters/date/sort/page/meta/navigation match exact DTOs and current normal source events | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T007-VERIFY-002 — Recorded read feedback honest | P06-S01-T007-AC-002; BR-006/019; NFR-017; FR-SAL-001/004 contribution; BR-006/019; NFR-003/006/007/017; AS-017-C05/C07/C08; AS-010-C05 | Actual source/address/default/name changes/read failure/pagination/DOM and current-versus-recorded source oracle; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Nullable saved destination, retained source prices/labels/events and finite error/empty/stale states, no fake availability/reservation/history | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T007-VERIFY-003 — Scope/lifetimes accessible | P06-S01-T007-AC-003; AS-017-C07/C08; AS-010-C05; FR-SAL-001/004 contribution; BR-006/019; NFR-003/006/007/017; AS-017-C05/C07/C08; AS-010-C05 | Actual provider/browser navigation/deferred reads/query context/DOM/request observations; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Current scope/filter/epoch and keyboard/read labels safe, no retired/foreign/demo cache/link/toast leakage | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after required implementation/check/evidence | P06-S01-T007; P06-S01-T007-AC-001, P06-S01-T007-AC-002, P06-S01-T007-AC-003 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06 and existing PROGRESS.md | Record scoped current contribution/exits without resetting unrelated P00/P05 facts | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result; resolve real discrepancy | FR-SAL-001/004 contribution; BR-006/019; NFR-003/006/007/017; AS-017-C05/C07/C08; AS-010-C05; cross-file associations UNBOUND until actually recorded | Retain FAIL/NOT RUN/current versus future limits; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized procedure/result/limits and exact receiving next action | T008 adds complete ordinary create/edit forms; T009 supplies real saved-source confirmation entry with unbound S02 action safely gated. | NONE RECORDED for this task; no extra record/artifact created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned current Draft/entry work only | P06-S01-T007-AC-001, P06-S01-T007-AC-002, P06-S01-T007-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisite/source context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T008 adds complete ordinary create/edit forms; T009 supplies real saved-source confirmation entry with unbound S02 action safely gated. | NOT STARTED; no earned P06 runtime capability | P06-S01-T007; FR-SAL-001/004 contribution; BR-006/019; NFR-003/006/007/017; AS-017-C05/C07/C08; AS-010-C05 | Actual S02 stock/K/P07 fulfillment/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S01-T008

**Deliver complete create/edit forms with deliberate customer and shipping snapshots**

- [ ] P06-S01-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement real valid sales Draft creation/replacement forms with stable line assignment, exact raw quantities/prices, nullable or deliberately selected destination and truthful ordinary-save uncertainty.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver complete create/edit forms with deliberate customer and shipping snapshots | Implement real valid sales Draft creation/replacement forms with stable line assignment, exact raw quantities/prices, nullable or deliberately selected destination and truthful ordinary-save uncertainty. | FR-SAL-001; BR-003/004/006; NFR-006/007/008/014; AS-009-C01/C05; AS-015-C04/C05; AS-017-C05/C07/C08 |
| S02/fulfillment/global boundary | T009 uses actual saved Draft/nullable complete shipping source. T010/T011 qualify required current forms and cross-task checks; real stock review/confirm stays S02. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001; BR-003/004/006; NFR-006/007/008/014; AS-009-C01/C05; AS-015-C04/C05; AS-017-C05/C07/C08 | D19 sections 4/11; D07/D08/D26/D27; D28 section 11.1; D30 sections 6/10/13 | Implement real valid sales Draft creation/replacement forms with stable line assignment, exact raw quantities/prices, nullable or deliberately selected destination and truthful ordinary-save uncertainty. | P06-S01-T008-AC-001, P06-S01-T008-AC-002, P06-S01-T008-AC-003, P06-S01-T008-AC-004 | T009 uses actual saved Draft/nullable complete shipping source. T010/T011 qualify required current forms and cross-task checks; real stock review/confirm stays S02. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T002](#p06-s01-t002) | Entry | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T003](#p06-s01-t003) | Entry | Create only a complete valid ordinary sales Draft through real customer/product/warehouse/currency/use controls and one immutable creation event, allowing deliberate null shipping and no stock commitment. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T004](#p06-s01-t004) | Entry | Edit a real Draft atomically using original source revision and exact select/retain/row identities while preserving historical prices/shipping, old/new dependency controls and one event per material revision. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T005](#p06-s01-t005) | Entry | Expose actual current Draft source/history reads and narrow source/dependency interfaces with exact query/scope/observation/DTO behavior, without fake committed history or an allocator. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T006](#p06-s01-t006) | Entry | Prove current non-keyed source create/edit/read/event/selection/use/currency/security behavior on real owned replica-set transactions, preserving later confirm/reservation/fulfillment proof. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T007](#p06-s01-t007) | Entry | Expose API-backed current sales/source/event views with exact URL/query/current-scope/read feedback and truthful saved facts, without fake reservation or fulfillment history. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| Task-specific mutable/verification procedure | Before action | Actual scripts/constraints and independently owned target/app/run/worker/resource/cleanup authority; exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before that procedure; do not require its own future PASS before starting it | Execute authorized scoped work, preserve uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/sales/ SO form/line/selection/shipping/raw scalar/submit/source API adapter owners; thin new/edit pages | PLANNED; reuse canonical RHF/Zod/scalar/query components | /app/sales-orders/new and /app/sales-orders/:salesOrderId/edit, exact SOCreate/SODraftReplace and assignments | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual customer/product/warehouse selectors and saved snapshot/source provider conventions | PLANNED/reuse P03/S01 query owners | Same-name customer IDs, same-contact address/new review/retain/default rules and current currency context | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual Draft component/API-backed browser form tests | PLANNED | Independent DOM/raw request/source revision/assignment/snapshot/no-stock/ordinary uncertainty oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact new/edit routes from real list/detail to complete RHF/Zod form, exact active customer/one warehouse/shipDate/currency/1–100 distinct product lines.
2. Use raw numeric text, deliberate zero price versus blank invalid, positive whole quantity and exact minor conversion/totals, no floating rounding/clamping or hidden discount/tax/stock input.
3. Keep React field-array keys separate from D30 lineId/clientKey identities; apply meta.assignments only to originating successful source save, preserve same-product reorder/quantity/price IDs and use new identity on product replacement.
4. Allow explicitly unselected shipping in Draft with useful saved readiness explanation. A reviewed customer default may initialize selection; primary address alone is not default, no previous-customer/foreign destination fallback.
5. New select/refresh validates current customer/address/master revision; retain visibly preserves saved complete address after legal removal/metadata edits. Customer change clears incompatible address; warehouse change invalidates any future preview.
6. Product defaults initialize new selection only; catalog/refetch never reprices dirty/saved 1250 line to1500. Explicit refreshed source/master choices are deliberate, not silent saved snapshot mutation.
7. Initialize from authoritative source/revision, preserve useful dirty fields on background changes/422/stale/unavailable; never adopt newer expectedRevision or source assignment from an old/retired request.
8. Submit ordinary create/PATCH retry:false/networkMode:always with connectivity/duplicate-save guard and no persistence/resume/reconnect queue, Idempotency-Key or posting marker.
9. Response-lost create/save remains ordinary uncertainty: inspect current authorized records/known source with clear guidance, no matching-values proof, auto-recreate or K replay promise. After deliberate fresh review use exact current source contract, not an automatic revision rebase.
10. Render accessible field/summary/date/selection/address/line/money errors and actual accepted/no-op/refresh-failed/save-uncertain feedback without presenting saved Draft as reserved/confirmed; source/event query invalidation scoped.
11. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T008-AC-001 | Complete exact ordinary form | Real required fields/zero-blank/line/amount/date/currency/selection and strict create/replace/assignment/no-op behavior with no hidden stock/posting | FR-SAL-001; AS-017-C05; AS-015-C04 | [P06-S01-T008-VERIFY-001](#p06-s01-t008) |
| P06-S01-T008-AC-002 | Customer/address/price history deliberate | Nullable/default/primary/select/retain/removal/customer change and saved 1250/current 1500 preserve reviewed intended destination/facts | BR-006; AS-009-C01/C05; AS-015-C05 | [P06-S01-T008-VERIFY-002](#p06-s01-t008) |
| P06-S01-T008-AC-003 | Dirty/revision/access lifetime safe | Background/late replies cannot overwrite input/reprice/adopt expectedRevision or fill retired query/navigation state | AS-017-C07/C08; AS-010-C05 | [P06-S01-T008-VERIFY-003](#p06-s01-t008) |
| P06-S01-T008-AC-004 | Ordinary uncertainty/no persistence honest | No K key/marker/accepted identity promise, payload persistence/automatic resubmit/queued reconnect/matching-values dedup; safe inspection remains | D30 sections 6/13; NFR-008/014 | [P06-S01-T008-VERIFY-004](#p06-s01-t008) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T008-VERIFY-001 — Complete exact ordinary form | P06-S01-T008-AC-001; FR-SAL-001; AS-017-C05; AS-015-C04; FR-SAL-001; BR-003/004/006; NFR-006/007/008/014; AS-009-C01/C05; AS-015-C04/C05; AS-017-C05/C07/C08 | Actual normal API-backed create/edit/reorder/replace/remove/duplicate/stale/no-op form and independent raw request/source/ID/event assertions; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Real required fields/zero-blank/line/amount/date/currency/selection and strict create/replace/assignment/no-op behavior with no hidden stock/posting | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T008-VERIFY-002 — Customer/address/price history deliberate | P06-S01-T008-AC-002; BR-006; AS-009-C01/C05; AS-015-C05; FR-SAL-001; BR-003/004/006; NFR-006/007/008/014; AS-009-C01/C05; AS-015-C04/C05; AS-017-C05/C07/C08 | Actual master/address/default/warehouse/name/refetch sequences and independent dirty/saved source snapshot/selection oracle; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Nullable/default/primary/select/retain/removal/customer change and saved 1250/current 1500 preserve reviewed intended destination/facts | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T008-VERIFY-003 — Dirty/revision/access lifetime safe | P06-S01-T008-AC-003; AS-017-C07/C08; AS-010-C05; FR-SAL-001; BR-003/004/006; NFR-006/007/008/014; AS-009-C01/C05; AS-015-C04/C05; AS-017-C05/C07/C08 | Actual provider/source/master delayed reply/stale error/assignment/epoch/browser request/DOM observations; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Background/late replies cannot overwrite input/reprice/adopt expectedRevision or fill retired query/navigation state | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T008-VERIFY-004 — Ordinary uncertainty/no persistence honest | P06-S01-T008-AC-004; D30 sections 6/13; NFR-008/014; FR-SAL-001; BR-003/004/006; NFR-006/007/008/014; AS-009-C01/C05; AS-015-C04/C05; AS-017-C05/C07/C08 | Actual response loss/reconnect/reload/storage/request counts/known versus unknown source and user feedback assertions; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | No K key/marker/accepted identity promise, payload persistence/automatic resubmit/queued reconnect/matching-values dedup; safe inspection remains | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after required implementation/check/evidence | P06-S01-T008; P06-S01-T008-AC-001, P06-S01-T008-AC-002, P06-S01-T008-AC-003, P06-S01-T008-AC-004 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06 and existing PROGRESS.md | Record scoped current contribution/exits without resetting unrelated P00/P05 facts | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result; resolve real discrepancy | FR-SAL-001; BR-003/004/006; NFR-006/007/008/014; AS-009-C01/C05; AS-015-C04/C05; AS-017-C05/C07/C08; cross-file associations UNBOUND until actually recorded | Retain FAIL/NOT RUN/current versus future limits; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized procedure/result/limits and exact receiving next action | T009 uses actual saved Draft/nullable complete shipping source. T010/T011 qualify required current forms and cross-task checks; real stock review/confirm stays S02. | NONE RECORDED for this task; no extra record/artifact created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned current Draft/entry work only | P06-S01-T008-AC-001, P06-S01-T008-AC-002, P06-S01-T008-AC-003, P06-S01-T008-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisite/source context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T009 uses actual saved Draft/nullable complete shipping source. T010/T011 qualify required current forms and cross-task checks; real stock review/confirm stays S02. | NOT STARTED; no earned P06 runtime capability | P06-S01-T008; FR-SAL-001; BR-003/004/006; NFR-006/007/008/014; AS-009-C01/C05; AS-015-C04/C05; AS-017-C05/C07/C08 | Actual S02 stock/K/P07 fulfillment/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S01-T009

**Deliver saved-source confirmation entry and exact reviewed-plan integration contract**

- [ ] P06-S01-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Provide the real saved-order/destination/commercial review entry and typed preview/ConfirmInput presentation/composition boundary, keeping all stock policy and dispatch unavailable until S02's real producer qualifies it.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver saved-source confirmation entry and exact reviewed-plan integration contract | Provide the real saved-order/destination/commercial review entry and typed preview/ConfirmInput presentation/composition boundary, keeping all stock policy and dispatch unavailable until S02's real producer qualifies it. | FR-SAL-002 entry contribution; FR-SAL-001/004 contribution; NFR-006/007/008/014; AS-017-C05/C07/C08; P06-GATE-003/005; SG-04 |
| S02/fulfillment/global boundary | T011/T012 hand this source/typed review contract to S02. S02 implements actual full candidate server preview/whole-order reserve/cancel, real K UI/lookup/recovery and all stock/race acceptance before enablement. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002 entry contribution; FR-SAL-001/004 contribution; NFR-006/007/008/014; AS-017-C05/C07/C08; P06-GATE-003/005; SG-04 | P06 sections 3.1/3.2/5/6; central schedule S01/S02 split; D19 sections 4–6/11; D27/D28 section 11.1; D30 section 10; D31 section 10.1 | Provide the real saved-order/destination/commercial review entry and typed preview/ConfirmInput presentation/composition boundary, keeping all stock policy and dispatch unavailable until S02's real producer qualifies it. | P06-S01-T009-AC-001, P06-S01-T009-AC-002, P06-S01-T009-AC-003, P06-S01-T009-AC-004 | T011/T012 hand this source/typed review contract to S02. S02 implements actual full candidate server preview/whole-order reserve/cancel, real K UI/lookup/recovery and all stock/race acceptance before enablement. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T002](#p06-s01-t002) | Entry | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T005](#p06-s01-t005) | Entry | Expose actual current Draft source/history reads and narrow source/dependency interfaces with exact query/scope/observation/DTO behavior, without fake committed history or an allocator. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T006](#p06-s01-t006) | Entry | Prove current non-keyed source create/edit/read/event/selection/use/currency/security behavior on real owned replica-set transactions, preserving later confirm/reservation/fulfillment proof. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T007](#p06-s01-t007) | Entry | Expose API-backed current sales/source/event views with exact URL/query/current-scope/read feedback and truthful saved facts, without fake reservation or fulfillment history. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T008](#p06-s01-t008) | Entry | Implement real valid sales Draft creation/replacement forms with stable line assignment, exact raw quantities/prices, nullable or deliberately selected destination and truthful ordinary-save uncertainty. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| Task-specific mutable/verification procedure | Before action | Actual scripts/constraints and independently owned target/app/run/worker/resource/cleanup authority; exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before that procedure; do not require its own future PASS before starting it | Execute authorized scoped work, preserve uncertainty and settle before owned cleanup |
| Future S02 normal preview/confirm/cancel producer and consumer | Downstream before enabling action | Exact contract/entry output ready without fake accepted source; actual server stock policy/reserve/release/source API/accepted lookup/marker/frozen intent/epoch must be qualified by S02 | NOT RUN; NONE RECORDED; actual S02 atomic binding UNBOUND | No reverse prerequisite requiring future accepted confirmation to build its contract; no unqualified S01 K dispatch | Hand exact interface and independent remaining assertions to planned S02 |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/sales/ saved confirmation-entry view/typed review components and thin existing confirm route wrapper | PLANNED; reuse actual source API/query/forms | /app/sales-orders/:salesOrderId/confirm reads actual saved SO facts/shipping context, no fake stock plan/action | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Exact shared sales ConfirmationPreview/ConfirmInput types and narrow real-adapter composition interfaces | PLANNED contract outputs; runtime producer belongs S02 | Closed source/bin/balance/review identity and typed real preview/dispatch hooks, no new persisted readiness/capability/API flag | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual saved-entry source/API tests and separately labeled pure review/codec component fixtures | PLANNED | Current real saved source read versus controlled presentation proof, no accepted confirmation claim | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact /app/sales-orders/:salesOrderId/confirm saved-source entry through actual GET SO/current scope; show saved customer/destination/warehouse/date/units/quantity/prices/currency and source revision.
2. Show useful null-shipping setup/edit path based on actual saved DTO; no hidden current-address fallback and no invented backend readiness/confirmable field or API error from an uncalled endpoint.
3. Before actual S02 preview exists, do not fetch an unimplemented preview route, compute bins/availability locally, fabricate ready/shortage values or expose a dispatchable Confirm action. Keep saved-order review usable with edit/back paths and no implementation jargon in product copy.
4. Define exact typed real preview/read and submit composition interfaces using D30 ConfirmationPreview/ConfirmInput, closed route/action/input contracts and existing query/provider owners, not arbitrary URL/raw payload callback or a new feature-flag service.
5. Implement reusable typed review presentation for complete server-provided ready plan/shortage observation, fixed source/destination/price context and exact source-line/product/bin/balance review fields; safe current reader versus future preview states remain distinct.
6. Use test-only reviewed valid DTO fixtures for presentation/codec/empty allocation on shortage/order/revision/null/bounds/error/access cases; label that evidence as component/contract, never real server preview/stock hold/accepted source.
7. Preserve original reviewed array order/source/bin/balance identity/revision on conversion to exact ConfirmInput, no sorting to hide meaningful intent, manual override/substitution/auto-trim or revision rebase.
8. Current entry uses no operation key/minimal marker/posting/accepted outcome because no K is dispatched. Actual S02 must bind real full candidate preview/source/API/accepted lookup/marker/frozen intent/epoch/outcomes and qualify before enabling confirmation.
9. Inspect mounted server/browser surfaces and network/write-set: no successful stub /confirmation-preview,/confirm,/cancel, production test action/seed/opening route, fake Confirmed/reservation/event or optimistic lifecycle.
10. Test actual current saved-source entry read/loading/missing/error/access/dirty-source navigation and separate presentation fixtures; no dependency on S02 future PASS to complete this declared entry contract.
11. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T009-AC-001 | Actual saved entry usable | Real saved-source/destination/commercial facts and nullable shipping setup/back/edit paths available at agreed route without stock readiness invention | FR-SAL-002 entry; AS-017-C05; D28 section 11.1 | [P06-S01-T009-VERIFY-001](#p06-s01-t009) |
| P06-S01-T009-AC-002 | Exact review contract/presentation | Typed valid server ready/shortage/plan/revision/order/bounds mapping and ConfirmInput conversion preserve owning shape and original review | D30 section 10; P06-GATE-003 | [P06-S01-T009-VERIFY-002](#p06-s01-t009) |
| P06-S01-T009-AC-003 | No unqualified action/effect | No dispatchable confirm/manual allocator/key/marker/queued mutation/fake accepted source or backend success stub before real S02 qualification | P06-GATE-005; SG-04; NFR-008 | [P06-S01-T009-VERIFY-003](#p06-s01-t009) |
| P06-S01-T009-AC-004 | Receiving gate concrete | Exact real source/preview/dispatch/current lookup/replay/marker/outcome owner and mandatory S02 qualification recorded with no reverse dependency | Central schedule; FR-SAL-002 remainder | [P06-S01-T009-VERIFY-004](#p06-s01-t009) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T009-VERIFY-001 — Actual saved entry usable | P06-S01-T009-AC-001; FR-SAL-002 entry; AS-017-C05; D28 section 11.1; FR-SAL-002 entry contribution; FR-SAL-001/004 contribution; NFR-006/007/008/014; AS-017-C05/C07/C08; P06-GATE-003/005; SG-04 | Actual source/API-backed browser/route/read/access/null-destination/DOM/network assertions; no future endpoint call; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Real saved-source/destination/commercial facts and nullable shipping setup/back/edit paths available at agreed route without stock readiness invention | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T009-VERIFY-002 — Exact review contract/presentation | P06-S01-T009-AC-002; D30 section 10; P06-GATE-003; FR-SAL-002 entry contribution; FR-SAL-001/004 contribution; NFR-006/007/008/014; AS-017-C05/C07/C08; P06-GATE-003/005; SG-04 | Independent pure schema/codec/review component fixture tests labeled component/contract only, not actual stock preview; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Typed valid server ready/shortage/plan/revision/order/bounds mapping and ConfirmInput conversion preserve owning shape and original review | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T009-VERIFY-003 — No unqualified action/effect | P06-S01-T009-AC-003; P06-GATE-005; SG-04; NFR-008; FR-SAL-002 entry contribution; FR-SAL-001/004 contribution; NFR-006/007/008/014; AS-017-C05/C07/C08; P06-GATE-003/005; SG-04 | Actual network/route/adapter/type/production bundle/write-set/DOM review with current real source entry; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | No dispatchable confirm/manual allocator/key/marker/queued mutation/fake accepted source or backend success stub before real S02 qualification | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T009-VERIFY-004 — Receiving gate concrete | P06-S01-T009-AC-004; Central schedule; FR-SAL-002 remainder; FR-SAL-002 entry contribution; FR-SAL-001/004 contribution; NFR-006/007/008/014; AS-017-C05/C07/C08; P06-GATE-003/005; SG-04 | Actual interface/consumer/state/assertion handoff review, unauthored S02 atomic binding UNBOUND; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Exact real source/preview/dispatch/current lookup/replay/marker/outcome owner and mandatory S02 qualification recorded with no reverse dependency | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after required implementation/check/evidence | P06-S01-T009; P06-S01-T009-AC-001, P06-S01-T009-AC-002, P06-S01-T009-AC-003, P06-S01-T009-AC-004 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06 and existing PROGRESS.md | Record scoped current contribution/exits without resetting unrelated P00/P05 facts | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result; resolve real discrepancy | FR-SAL-002 entry contribution; FR-SAL-001/004 contribution; NFR-006/007/008/014; AS-017-C05/C07/C08; P06-GATE-003/005; SG-04; cross-file associations UNBOUND until actually recorded | Retain FAIL/NOT RUN/current versus future limits; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized procedure/result/limits and exact receiving next action | T011/T012 hand this source/typed review contract to S02. S02 implements actual full candidate server preview/whole-order reserve/cancel, real K UI/lookup/recovery and all stock/race acceptance before enablement. | NONE RECORDED for this task; no extra record/artifact created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned current Draft/entry work only | P06-S01-T009-AC-001, P06-S01-T009-AC-002, P06-S01-T009-AC-003, P06-S01-T009-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisite/source context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T011/T012 hand this source/typed review contract to S02. S02 implements actual full candidate server preview/whole-order reserve/cancel, real K UI/lookup/recovery and all stock/race acceptance before enablement. | NOT STARTED; no earned P06 runtime capability | P06-S01-T009; FR-SAL-002 entry contribution; FR-SAL-001/004 contribution; NFR-006/007/008/014; AS-017-C05/C07/C08; P06-GATE-003/005; SG-04 | Actual S02 stock/K/P07 fulfillment/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S01-T010

**Qualify current sales Draft/read/entry screens and accessibility lifetimes**

- [ ] P06-S01-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify actual current source/Draft/finite timeline/saved confirmation-entry screens across required current browser/keyboard/AT/style/access states without counting typed preview fixtures as business behavior.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify current sales Draft/read/entry screens and accessibility lifetimes | Verify actual current source/Draft/finite timeline/saved confirmation-entry screens across required current browser/keyboard/AT/style/access states without counting typed preview fixtures as business behavior. | FR-SAL-001/004 contribution; FR-SAL-002 entry; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 |
| S02/fulfillment/global boundary | T011/T012 consume actual current screen/lane results; required current missing resource remains open, actual S02 new action/stock screens need their own qualification. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001/004 contribution; FR-SAL-002 entry; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | P06-VERIFY-002/015 current ordinary/entry branches; D08/D26/D27/D28; D34 section 13 | Verify actual current source/Draft/finite timeline/saved confirmation-entry screens across required current browser/keyboard/AT/style/access states without counting typed preview fixtures as business behavior. | P06-S01-T010-AC-001, P06-S01-T010-AC-002, P06-S01-T010-AC-003, P06-S01-T010-AC-004 | T011/T012 consume actual current screen/lane results; required current missing resource remains open, actual S02 new action/stock screens need their own qualification. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T007](#p06-s01-t007) | Entry | Expose API-backed current sales/source/event views with exact URL/query/current-scope/read feedback and truthful saved facts, without fake reservation or fulfillment history. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T008](#p06-s01-t008) | Entry | Implement real valid sales Draft creation/replacement forms with stable line assignment, exact raw quantities/prices, nullable or deliberately selected destination and truthful ordinary-save uncertainty. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T009](#p06-s01-t009) | Entry | Provide the real saved-order/destination/commercial review entry and typed preview/ConfirmInput presentation/composition boundary, keeping all stock policy and dispatch unavailable until S02's real producer qualifies it. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| Task-specific mutable/verification procedure | Before action | Actual scripts/constraints and independently owned target/app/run/worker/resource/cleanup authority; exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before that procedure; do not require its own future PASS before starting it | Execute authorized scoped work, preserve uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual sales list/detail/new/edit/events/saved-entry/shared feedback/selector/line components and targeted tests | PLANNED current task outputs | Fix current source/form/error/navigation/identity/read/entry accessibility/lifetime defects | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual supported browser/input/keyboard/NVDA/style/test owner | PLANNED; actual tools/resources inspected | Current screen/environment observations; future real preview/confirm/cancel/fulfillment S02/P07 | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual OS/browser/channel/binary/version/DPR/viewport/input/AT/app/source/isolated fixture context and required current lanes; no installed tool assumptions from reference projects.
2. Exercise actual normal-source list/new/edit/detail/events/entry with nullable and saved/retained shipping, long labels/many lines/exact zero prices/date/currency and real saved versus dirty snapshots.
3. Cover loading/paused/offline/empty/no-match/error/no-data/not-found/invalid filter/source stale/no-op/save accepted/refresh-failed/save-uncertain/access retirement states; no fabricated stock preview/accepted confirmation production state.
4. Qualify stable supported Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit at applicable 320x800/390x844/768x1024/1024x768/1440x900, every evaluated current screen at least 390/1440.
5. Chromium/WebKit390 portrait/landscape touch is labeled emulation, not native-device proof.
6. Use actual keyboard/NVDA+Edge for same-name customer/warehouse/product/address/date/raw numeric/line add-remove-reorder labels, summaries/errors/source/event links and saved-entry navigation/focus.
7. Check contrast/200% text+zoom/320 CSS-pixel reflow/user spacing/forced colors/reduced motion, full readable bounded line review and no hidden unreviewed rows/hover-only errors.
8. Exercise actual background source/master refetch/filter/back/unmount/late assignment/principal/workspace/demo/reauth callbacks without old-scope query/toast/nav/dirty overwrite or automatic form submit.
9. Keep presentation-only ready/shortage/stale fixtures labeled at component layer; actual stock/accepted K/recovery/cancellation screens and first dispatch checks belong S02.
10. Record real results/limits and missing required current lane precisely; NOT RUN/FAIL current browser/AT/style cannot defer wholesale to P12 or be inferred from DOM/emulation/static review.
11. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T010-AC-001 | Current actual matrix qualifies | Required current source/Draft/events/entry engines/viewports/input/states verified or explicit required missing lane remains open | V34-18/19; D34 section 13 | [P06-S01-T010-VERIFY-001](#p06-s01-t010) |
| P06-S01-T010-AC-002 | Keyboard/AT/styles usable | Actual labeled forms/source/event/errors/summary/focus/reflow/contrast/spacing/motion and complete saved review usable | AS-017-C09/C10; NFR-006 | [P06-S01-T010-VERIFY-002](#p06-s01-t010) |
| P06-S01-T010-AC-003 | Dirty/access lifetime truthful | Ordinary save uncertainty/refetch/assignment/entry/navigation/old epoch preserves useful source review and no private cache/DTO/nav leak | AS-017-C07/C08; AS-010-C05 | [P06-S01-T010-VERIFY-003](#p06-s01-t010) |
| P06-S01-T010-AC-004 | Scope/evidence honest | Component preview vectors never actual stock/K proof; no missing current lane/fulfillment/native/host/global acceptance overclaim | NFR-014/018; P06 section 12 | [P06-S01-T010-VERIFY-004](#p06-s01-t010) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T010-VERIFY-001 — Current actual matrix qualifies | P06-S01-T010-AC-001; V34-18/19; D34 section 13; FR-SAL-001/004 contribution; FR-SAL-002 entry; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Actual API-backed browser/version/OS/DPR/viewport/input/source/layer evidence, no static/engine/native substitution; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Required current source/Draft/events/entry engines/viewports/input/states verified or explicit required missing lane remains open | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T010-VERIFY-002 — Keyboard/AT/styles usable | P06-S01-T010-AC-002; AS-017-C09/C10; NFR-006; FR-SAL-001/004 contribution; FR-SAL-002 entry; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Real keyboard/NVDA+Edge/manual/computed style/independent expected interaction observations; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Actual labeled forms/source/event/errors/summary/focus/reflow/contrast/spacing/motion and complete saved review usable | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T010-VERIFY-003 — Dirty/access lifetime truthful | P06-S01-T010-AC-003; AS-017-C07/C08; AS-010-C05; FR-SAL-001/004 contribution; FR-SAL-002 entry; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Actual provider/source/master delayed response/error/reload/storage/navigation/DOM/request procedure; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Ordinary save uncertainty/refetch/assignment/entry/navigation/old epoch preserves useful source review and no private cache/DTO/nav leak | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T010-VERIFY-004 — Scope/evidence honest | P06-S01-T010-AC-004; NFR-014/018; P06 section 12; FR-SAL-001/004 contribution; FR-SAL-002 entry; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Actual artifact/environment/layer/privacy/current-versus-S02/P07 owner review; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Component preview vectors never actual stock/K proof; no missing current lane/fulfillment/native/host/global acceptance overclaim | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after required implementation/check/evidence | P06-S01-T010; P06-S01-T010-AC-001, P06-S01-T010-AC-002, P06-S01-T010-AC-003, P06-S01-T010-AC-004 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06 and existing PROGRESS.md | Record scoped current contribution/exits without resetting unrelated P00/P05 facts | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result; resolve real discrepancy | FR-SAL-001/004 contribution; FR-SAL-002 entry; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19; cross-file associations UNBOUND until actually recorded | Retain FAIL/NOT RUN/current versus future limits; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized procedure/result/limits and exact receiving next action | T011/T012 consume actual current screen/lane results; required current missing resource remains open, actual S02 new action/stock screens need their own qualification. | NONE RECORDED for this task; no extra record/artifact created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned current Draft/entry work only | P06-S01-T010-AC-001, P06-S01-T010-AC-002, P06-S01-T010-AC-003, P06-S01-T010-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisite/source context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T011/T012 consume actual current screen/lane results; required current missing resource remains open, actual S02 new action/stock screens need their own qualification. | NOT STARTED; no earned P06 runtime capability | P06-S01-T010; FR-SAL-001/004 contribution; FR-SAL-002 entry; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Actual S02 stock/K/P07 fulfillment/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S01-T011

**Run affected Draft/entry integration checks and audit actual S02 readiness**

- [ ] P06-S01-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Reconcile current ordinary source/event/API/UI/entry contracts and required independent checks, fixing introduced cross-task regressions before claiming the scoped S02 handoff.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Run affected Draft/entry integration checks and audit actual S02 readiness | Reconcile current ordinary source/event/API/UI/entry contracts and required independent checks, fixing introduced cross-task regressions before claiming the scoped S02 handoff. | FR-SAL-001/004 contribution; FR-SAL-002 entry; BR-005/006/019/020/021/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/18/19/21/24 |
| S02/fulfillment/global boundary | T012 reconciles actual scoped records; S02 atomic associations remain UNBOUND until its sprint exists and actual implementation readiness is verified. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001/004 contribution; FR-SAL-002 entry; BR-005/006/019/020/021/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/18/19/21/24 | P06-VERIFY-001/002/008/011/012/015/016 current branches; P06 sections 9/12; D34/D35/Evidence; D37 section 14 | Reconcile current ordinary source/event/API/UI/entry contracts and required independent checks, fixing introduced cross-task regressions before claiming the scoped S02 handoff. | P06-S01-T011-AC-001, P06-S01-T011-AC-002, P06-S01-T011-AC-003, P06-S01-T011-AC-004 | T012 reconciles actual scoped records; S02 atomic associations remain UNBOUND until its sprint exists and actual implementation readiness is verified. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T002](#p06-s01-t002) | Entry | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T003](#p06-s01-t003) | Entry | Create only a complete valid ordinary sales Draft through real customer/product/warehouse/currency/use controls and one immutable creation event, allowing deliberate null shipping and no stock commitment. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T004](#p06-s01-t004) | Entry | Edit a real Draft atomically using original source revision and exact select/retain/row identities while preserving historical prices/shipping, old/new dependency controls and one event per material revision. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T005](#p06-s01-t005) | Entry | Expose actual current Draft source/history reads and narrow source/dependency interfaces with exact query/scope/observation/DTO behavior, without fake committed history or an allocator. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T006](#p06-s01-t006) | Entry | Prove current non-keyed source create/edit/read/event/selection/use/currency/security behavior on real owned replica-set transactions, preserving later confirm/reservation/fulfillment proof. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T007](#p06-s01-t007) | Entry | Expose API-backed current sales/source/event views with exact URL/query/current-scope/read feedback and truthful saved facts, without fake reservation or fulfillment history. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T008](#p06-s01-t008) | Entry | Implement real valid sales Draft creation/replacement forms with stable line assignment, exact raw quantities/prices, nullable or deliberately selected destination and truthful ordinary-save uncertainty. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T009](#p06-s01-t009) | Entry | Provide the real saved-order/destination/commercial review entry and typed preview/ConfirmInput presentation/composition boundary, keeping all stock policy and dispatch unavailable until S02's real producer qualifies it. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T010](#p06-s01-t010) | Entry | Verify actual current source/Draft/finite timeline/saved confirmation-entry screens across required current browser/keyboard/AT/style/access states without counting typed preview fixtures as business behavior. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| Task-specific mutable/verification procedure | Before action | Actual scripts/constraints and independently owned target/app/run/worker/resource/cleanup authority; exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before that procedure; do not require its own future PASS before starting it | Execute authorized scoped work, preserve uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual affected shared/source/event/API/frontend/public readers/constraints/scripts/tests/import graph | PLANNED prior outputs | Relevant nonempty format/lint/type/build/export/unit/component/API/replica/browser/AT checks and real source consumers | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual task-owned sanitized artifacts and source/control/event/identity oracle | NONE RECORDED for P06 at authoring | Source/revision-or-worktree/target/layer/procedure/expected/actual/limits/failure history and handoff | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual diff/manifests/scripts/lockfiles/nonempty selectors/constraints/current outputs and valid unchanged P03/P04 evidence; reuse qualified unchanged proof and rerun affected/failed branches.
2. Run actual relevant format/lint/typecheck/build/runtime exports/import graph/unit/component/API/real replica/browser/AT checks, no command invented from reference repository or unrelated repeated full suite.
3. Trace a real complete ordinary new sales Draft->list/detail/events->material edit->no-op->saved entry through actual UI/API, source/event/revision/snapshot/assignment/guard effects and no H/R/reservation/movement/accepted K.
4. Audit real nullable shipping/default-primary/select-retain/customer change/address removal/saved 1250/default 1500/stale/old+new references/source event failure/no-op and ordinary create uncertainty contracts across backend and forms.
5. Verify exact current security/HTTP/query/current scope/plan/demo/read/dirty/epoch/browser/AT results and no unsafe cleanup/private payload/credential leak; required current FAIL/NOT RUN stays open.
6. Audit current confirmation-entry network/route/type/review composition: actual saved facts, no unimplemented preview call/fake ready/accepted/dispatch/marker/client allocator, component vectors honestly labeled.
7. Confirm S02 consumes actual valid Draft/line/shipping/price/currency/control/source/read/event/review types without hand-built Confirmed source or reverse future-success prerequisite.
8. Retain exact S02 full greedy candidate/preview/whole reserve/shortage/stale/limit/last-unit/own cancel/events/accepted lookup/marker/replay/browser obligations before enabling its action. Picked/ship remain P07, not hidden current TODOs.
9. Review actual evidence scope/owned target/resource settlement/failure history and forward-reverse task/assertion/source/check binding, no repair patch or private/deployed fallback.
10. Do not require task12 or sprint/phase DONE before this review; this procedure earns current verification/readiness, T012 reconciles final actual records.
11. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T011-AC-001 | Required current checks agree | Actual nonempty source/event/contract/API/replica/UI/entry/browser/AT checks pass or exact required gap remains open | P06 current exits; V34-09/18/19/21/24 | [P06-S01-T011-VERIFY-001](#p06-s01-t011) |
| P06-S01-T011-AC-002 | Current real Draft flow coherent | Complete create/edit/no-op/list/detail/events/saved entry reflect exact source/identity/snapshots/guards and no stock/K effect | AS-017-C05; P06-VERIFY-002 | [P06-S01-T011-VERIFY-002](#p06-s01-t011) |
| P06-S01-T011-AC-003 | S02 interface safe and concrete | Actual source/review contracts usable, all actual stock/confirmation/cancel/K consumers explicitly remain S02 before dispatch | P06-GATE-003/005; SG-04 | [P06-S01-T011-VERIFY-003](#p06-s01-t011) |
| P06-S01-T011-AC-004 | Privacy/resource/global limits retained | No unsafe cleanup/credential/private source leak, hidden required current gap or global/native/host/restore acceptance | NFR-012/014/018; P06 section 12 | [P06-S01-T011-VERIFY-004](#p06-s01-t011) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T011-VERIFY-001 — Required current checks agree | P06-S01-T011-AC-001; P06 current exits; V34-09/18/19/21/24; FR-SAL-001/004 contribution; FR-SAL-002 entry; BR-005/006/019/020/021/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/18/19/21/24 | Inspect actual scripts/assertions/results/revision/target/layer and valid unchanged evidence, not command exit alone; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Actual nonempty source/event/contract/API/replica/UI/entry/browser/AT checks pass or exact required gap remains open | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T011-VERIFY-002 — Current real Draft flow coherent | P06-S01-T011-AC-002; AS-017-C05; P06-VERIFY-002; FR-SAL-001/004 contribution; FR-SAL-002 entry; BR-005/006/019/020/021/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/18/19/21/24 | Actual normal API-backed browser plus coherent independent source/event/physical/control before-after; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Complete create/edit/no-op/list/detail/events/saved entry reflect exact source/identity/snapshots/guards and no stock/K effect | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T011-VERIFY-003 — S02 interface safe and concrete | P06-S01-T011-AC-003; P06-GATE-003/005; SG-04; FR-SAL-001/004 contribution; FR-SAL-002 entry; BR-005/006/019/020/021/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/18/19/21/24 | Inspect actual interface/mounted surface/query/fixture/layer/receiving assertion map, no fake confirmation; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Actual source/review contracts usable, all actual stock/confirmation/cancel/K consumers explicitly remain S02 before dispatch | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T011-VERIFY-004 — Privacy/resource/global limits retained | P06-S01-T011-AC-004; NFR-012/014/018; P06 section 12; FR-SAL-001/004 contribution; FR-SAL-002 entry; BR-005/006/019/020/021/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/18/19/21/24 | Actual owned target/late work/artifact/source/write-set/privacy/remaining owner review; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | No unsafe cleanup/credential/private source leak, hidden required current gap or global/native/host/restore acceptance | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after required implementation/check/evidence | P06-S01-T011; P06-S01-T011-AC-001, P06-S01-T011-AC-002, P06-S01-T011-AC-003, P06-S01-T011-AC-004 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06 and existing PROGRESS.md | Record scoped current contribution/exits without resetting unrelated P00/P05 facts | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result; resolve real discrepancy | FR-SAL-001/004 contribution; FR-SAL-002 entry; BR-005/006/019/020/021/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/18/19/21/24; cross-file associations UNBOUND until actually recorded | Retain FAIL/NOT RUN/current versus future limits; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized procedure/result/limits and exact receiving next action | T012 reconciles actual scoped records; S02 atomic associations remain UNBOUND until its sprint exists and actual implementation readiness is verified. | NONE RECORDED for this task; no extra record/artifact created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned current Draft/entry work only | P06-S01-T011-AC-001, P06-S01-T011-AC-002, P06-S01-T011-AC-003, P06-S01-T011-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisite/source context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T012 reconciles actual scoped records; S02 atomic associations remain UNBOUND until its sprint exists and actual implementation readiness is verified. | NOT STARTED; no earned P06 runtime capability | P06-S01-T011; FR-SAL-001/004 contribution; FR-SAL-002 entry; BR-005/006/019/020/021/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/18/19/21/24 | Actual S02 stock/K/P07 fulfillment/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S01-T012

**Reconcile sprint records and exact S02 confirmation handoff**

- [ ] P06-S01-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Bind actual current Draft/read/event/entry implementation and scoped verification to owning records and an exact ready S02 next action, preserving unrelated P00/P05 evidence and every unearned stock/global obligation.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Reconcile sprint records and exact S02 confirmation handoff | Bind actual current Draft/read/event/entry implementation and scoped verification to owning records and an exact ready S02 next action, preserving unrelated P00/P05 evidence and every unearned stock/global obligation. | NFR-018; AS-018-C07; FR-SAL-001/004 contribution; FR-SAL-002 entry; P06-EXIT-002/005/006/021 |
| S02/fulfillment/global boundary | Actual next authorized S02 dependency-ready task or exact missing capability/context; external atomic binding UNBOUND until authored. Only this requested sprint file is created now. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; FR-SAL-001/004 contribution; FR-SAL-002 entry; P06-EXIT-002/005/006/021 | Protocol; P06 sections 5/8/9/12; master/schedule; D37 section 14; existing PROGRESS/HANDOFF/DEC/BLK/Evidence | Bind actual current Draft/read/event/entry implementation and scoped verification to owning records and an exact ready S02 next action, preserving unrelated P00/P05 evidence and every unearned stock/global obligation. | P06-S01-T012-AC-001, P06-S01-T012-AC-002, P06-S01-T012-AC-003, P06-S01-T012-AC-004 | Actual next authorized S02 dependency-ready task or exact missing capability/context; external atomic binding UNBOUND until authored. Only this requested sprint file is created now. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T001](#p06-s01-t001) | Entry | Establish usable actual customer/address/source/master/control/query/transaction/recovery contracts and safe owned context before implementing sales Drafts; P00 planning evidence does not establish sales runtime readiness. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T002](#p06-s01-t002) | Entry | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T003](#p06-s01-t003) | Entry | Create only a complete valid ordinary sales Draft through real customer/product/warehouse/currency/use controls and one immutable creation event, allowing deliberate null shipping and no stock commitment. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T004](#p06-s01-t004) | Entry | Edit a real Draft atomically using original source revision and exact select/retain/row identities while preserving historical prices/shipping, old/new dependency controls and one event per material revision. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T005](#p06-s01-t005) | Entry | Expose actual current Draft source/history reads and narrow source/dependency interfaces with exact query/scope/observation/DTO behavior, without fake committed history or an allocator. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T006](#p06-s01-t006) | Entry | Prove current non-keyed source create/edit/read/event/selection/use/currency/security behavior on real owned replica-set transactions, preserving later confirm/reservation/fulfillment proof. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T007](#p06-s01-t007) | Entry | Expose API-backed current sales/source/event views with exact URL/query/current-scope/read feedback and truthful saved facts, without fake reservation or fulfillment history. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T008](#p06-s01-t008) | Entry | Implement real valid sales Draft creation/replacement forms with stable line assignment, exact raw quantities/prices, nullable or deliberately selected destination and truthful ordinary-save uncertainty. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T009](#p06-s01-t009) | Entry | Provide the real saved-order/destination/commercial review entry and typed preview/ConfirmInput presentation/composition boundary, keeping all stock policy and dispatch unavailable until S02's real producer qualifies it. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T010](#p06-s01-t010) | Entry | Verify actual current source/Draft/finite timeline/saved confirmation-entry screens across required current browser/keyboard/AT/style/access states without counting typed preview fixtures as business behavior. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T011](#p06-s01-t011) | Entry | Reconcile current ordinary source/event/API/UI/entry contracts and required independent checks, fixing introduced cross-task regressions before claiming the scoped S02 handoff. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| Task-specific mutable/verification procedure | Before action | Actual scripts/constraints and independently owned target/app/run/worker/resource/cleanup authority; exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before that procedure; do not require its own future PASS before starting it | Execute authorized scoped work, preserve uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint, parent P06, D37 and existing Implementation control/spec/evidence references | Existing docs; update only under authorized implementation | Actual task/index/phase/progress/traceability/decision/blocker/handoff agreement without unrelated reset | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual saved source/event/read/review contracts and contextual artifacts | PLANNED task outputs; no P06 evidence at authoring | Concrete consumed S02 interface/task or UNBOUND association and exact remaining independent assertions | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Review actual T001–T011 source/AC/VERIFY/check/artifacts and all current sprint gates; do not require this task's own future DONE/phase DONE before beginning review.
2. Resolve genuine source/event/storage/wire/review/control/UX discrepancy in owning specs and existing decisions/blockers during authorized implementation, not by a duplicate schema or acceptance waiver.
3. Bind exact requirement/AS/task/local AC/VERIFY/V/source/revision-or-worktree/target/layer/result/safe artifact through D37 section 14 forward and reverse; retain FAIL/NOT RUN and narrower proof limits.
4. Set canonical task checkboxes/DONE only when required current implementation/check/evidence/records agree; derive index/phase/PROGRESS summaries, no document-count completion or unrelated P00/P05 state reset.
5. Update actual HANDOFF with branch/worktree/task/completed-pending procedures/exact blocker/resource/ordinary uncertainty and next authorized dependency-ready S02 task; no invented external atomic ID.
6. Hand actual source/line identity/nullable-complete shipping/saved price/currency/unit/control/event/read/review contract and literal scope: S01 created no stock reservation/accepted confirmation, K marker or cancellation service.
7. Require S02 actual full candidate preview/confirmation/own cancel/source-event/lookup/replay/marker/frozen intent/epoch/form integration and all required real race/fault/browser proof before enabling its first K action.
8. Keep FR-SAL-002/003/complete004, AS-003/004/005 K/006, full proposal/sample/report/native/host/restore/release obligations owned and unqualified; P06 completion needs both actual sprints and phase exits, M3 also P07.
9. Current one-file authoring only writes this sprint, no existing controls/source/spec/evidence/index/phase update, P00/P01 execution, commit/merge/push/deploy or automatic next document.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T012-AC-001 | Current records consistent | Real current task/assertion/check/index/phase/progress/evidence and next action agree without fabricated PASS/hidden gap | AS-018-C07; protocol | [P06-S01-T012-VERIFY-001](#p06-s01-t012) |
| P06-S01-T012-AC-002 | Traceability scoped | Exact current requirement/AS/task/AC/VERIFY/V/source/context/result/artifact bindings, presentation-only proof not accepted stock | D37 section 14; Evidence guide | [P06-S01-T012-VERIFY-002](#p06-s01-t012) |
| P06-S01-T012-AC-003 | S02 next action concrete | Actual valid source/control/event/entry interfaces and exact next ready task or missing/UNBOUND context, no unsafe bypass or reverse prerequisite | P06-GATE-003/005; P06-EXIT-021 | [P06-S01-T012-VERIFY-003](#p06-s01-t012) |
| P06-S01-T012-AC-004 | Global phase remainder explicit | No confirmed/reserved/cancelled/picked/shipped/full global/sample/report/native/restore/release claim from scoped S01 | P06 section 12; NFR-018 | [P06-S01-T012-VERIFY-004](#p06-s01-t012) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S01-T012-VERIFY-001 — Current records consistent | P06-S01-T012-AC-001; AS-018-C07; protocol; NFR-018; AS-018-C07; FR-SAL-001/004 contribution; FR-SAL-002 entry; P06-EXIT-002/005/006/021 | Independent actual source/records/procedures/artifacts/results and retained failure history review; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Real current task/assertion/check/index/phase/progress/evidence and next action agree without fabricated PASS/hidden gap | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T012-VERIFY-002 — Traceability scoped | P06-S01-T012-AC-002; D37 section 14; Evidence guide; NFR-018; AS-018-C07; FR-SAL-001/004 contribution; FR-SAL-002 entry; P06-EXIT-002/005/006/021 | Actual forward-reverse binding/context/privacy/source/layer/artifact review; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Exact current requirement/AS/task/AC/VERIFY/V/source/context/result/artifact bindings, presentation-only proof not accepted stock | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T012-VERIFY-003 — S02 next action concrete | P06-S01-T012-AC-003; P06-GATE-003/005; P06-EXIT-021; NFR-018; AS-018-C07; FR-SAL-001/004 contribution; FR-SAL-002 entry; P06-EXIT-002/005/006/021 | Inspect actual receiving interface/record/producer proof and complete future K action gate; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | Actual valid source/control/event/entry interfaces and exact next ready task or missing/UNBOUND context, no unsafe bypass or reverse prerequisite | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |
| P06-S01-T012-VERIFY-004 — Global phase remainder explicit | P06-S01-T012-AC-004; P06 section 12; NFR-018; NFR-018; AS-018-C07; FR-SAL-001/004 contribution; FR-SAL-002 entry; P06-EXIT-002/005/006/021 | Exact remaining current versus S02/P07/global assertion/owner map; no family-only promotion; use actual test owners/selectors from section 4 with independent expected source/event/identity outcomes and owned target context. | No confirmed/reserved/cancelled/picked/shipped/full global/sample/report/native/restore/release claim from scoped S01 | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target is claimed | Required current layer must execute or stay open. Contract/component vectors are not actual server preview/reservation/K/native/host/global proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after required implementation/check/evidence | P06-S01-T012; P06-S01-T012-AC-001, P06-S01-T012-AC-002, P06-S01-T012-AC-003, P06-S01-T012-AC-004 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06 and existing PROGRESS.md | Record scoped current contribution/exits without resetting unrelated P00/P05 facts | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result; resolve real discrepancy | NFR-018; AS-018-C07; FR-SAL-001/004 contribution; FR-SAL-002 entry; P06-EXIT-002/005/006/021; cross-file associations UNBOUND until actually recorded | Retain FAIL/NOT RUN/current versus future limits; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized procedure/result/limits and exact receiving next action | Actual next authorized S02 dependency-ready task or exact missing capability/context; external atomic binding UNBOUND until authored. Only this requested sprint file is created now. | NONE RECORDED for this task; no extra record/artifact created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned current Draft/entry work only | P06-S01-T012-AC-001, P06-S01-T012-AC-002, P06-S01-T012-AC-003, P06-S01-T012-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisite/source context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual next authorized S02 dependency-ready task or exact missing capability/context; external atomic binding UNBOUND until authored. Only this requested sprint file is created now. | NOT STARTED; no earned P06 runtime capability | P06-S01-T012; NFR-018; AS-018-C07; FR-SAL-001/004 contribution; FR-SAL-002 entry; P06-EXIT-002/005/006/021 | Actual S02 stock/K/P07 fulfillment/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P06-S01-INTEGRATION-001 — exact source/event and entry contracts | T002–T005/T009; P06-VERIFY-001 current; V34-01/02/09; V31-15 | Independent raw BSON/codec/model/installed index/reference/scalar/select-retain/row/query/DTO/meta/no-op/event/typed future review corpus; real current positive records through normal Draft producer | Exact finite owned contracts and safe mapping; no duplicate event/reservation model/TTL/sequence/new schema/key authority or fake future accepted state | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-002 — valid source creation/nullable shipping | T003/T008; P06-VERIFY-002; FR-SAL-001; AS-017-C05 | Actual normal customer/one warehouse/date/currency/1–100 distinct product lines, positive quantity/zero price allowed, null versus reviewed same-customer shipping, exact create IDs/assignments/Location | Valid complete Draft and one creation event, no stock/reservation/operation/first-lock effect; wrong supplier/foreign/address/blank/duplicate/overflow denied | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-003 — complete replacement/saved snapshots | T004/T008; AS-009-C01/C05; AS-015-C05; P06-VERIFY-002 | Real same-product reorder/edit/product replacement/removal/line assignment, saved 1250/default 1500/name/address removal/retained or explicitly refreshed destination/customer and warehouse change | Stable intended IDs/snapshots/prices/shipping, no current-master rewrite/hidden old address/recycled identity/auto-rebase | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-004 — material event/no-op/source atomicity | T003/T004/T006; BR-019/021; P06-VERIFY-008 current | Actual changed create/edit/no-op/stale source and faults after each applicable user/workspace/master/use/source/event write/before commit; independent coherent raw source/event/control oracle | Exactly one header event per material source revision, fresh no-op no new material revision/time/event, stale conflict, no partial source/event/control/use/currency effect after definite abort | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-005 — current source/master/use/currency races | T003/T004/T006; AS-009-C06; AS-015-C06; V31-11/12; V34-21 | Separate real sessions/normal source and legal master/archive/unit/selection/settings writers, A-first/B-first/simultaneous before genuine gate and ten fresh-fixture overlaps per critical initial race | Legal current review/revision/snapshot/old+new dependency/use/data guard ordering; no self-stale group/orphan/old-currency relabel or fake unlocked stock | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-006 — exact scoped source/list/event reads | T005/T007; FR-SAL-004 contribution; P06-VERIFY-012 current | Real >one event page via normal material edits, no-op/query literal/date/status/customer/W/sort/page/empty/foreign/read outage/coherent observation and actual query plans | Full matching metadata/recorded source/history/finite events, no unbounded/page-sum/internal/foreign leak or failed-read-as-zero/GET materialization | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-007 — current HTTP/security/family/plan/demo | T002–T006/T008; P06-VERIFY-012; V31-13; V34-01/03/17 | Current/expired/revoked session, CSRF/origin/method/header/body/strict fields, foreign customer/supplier/address/product/warehouse/source/line/event/filter IDs, both private plans/demo with owner cookie | Current authorized scope only, correct safe denial/no business effect, no accidental Pro gate/raw errors/Idempotency-Key or marker accepted on ordinary save | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-008 — ordinary source forms/lifetimes/uncertainty | T007/T008/T010; AS-017-C05/C07/C08; AS-010-C05; NFR-008 | Actual API-backed raw fields/snapshot/source/assignment/refetch/filter/back/unmount/old-epoch/no-response create/edit/reload/offline/reconnect/browser storage and independent network/source oracle | Useful dirty/revision/source state preserved, no price/address rebase/retired DTO/cache/toast/nav, payload persistence/auto queue/matching-values dedup/posting replay promise | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-009 — real saved entry versus typed future review | T002/T009/T011; P06-GATE-003/005; SG-04 | Actual saved-source entry/API/nullable or complete destination with no preview request/dispatch, plus separately labeled independent component/codec ready/shortage/plan/revision/ConfirmInput fixtures | Current entry usable and safe, exact typed future contract, no manual allocator/fake accepted source/operation/marker/production stub or stock proof from fixture | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-010 — current browser/keyboard/AT/style | T007–T010; P06-VERIFY-015 current; V34-18/19 | Actual current list/new/edit/detail/events/saved-entry normal states across required D34 supported engine/input/viewport/keyboard/NVDA+Edge/style matrix and recorded source context | Current required lanes pass or open NOT RUN; correct labels/error/focus/complete saved review/reflow/contrast/spacing/motion; no static/engine/native/stock substitution | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |
| P06-S01-INTEGRATION-011 — relevant actual checks and scoped handoff | T011/T012; P06-VERIFY-016; AS-018-C07; V34-24 | Actual inspected nonempty scripts/assertions/source/export graph/constraints/artifacts/revision/target/layer/privacy/owned resources and forward-reverse record/receiving review | Required current checks/records agree and exact actual S02 interface/remaining K/stock/global assertions retained; no fake future service/evidence or unsafe cleanup | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during implementation |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P06-S01-EXIT-001 | Actual valid ordinary sales Draft source/event/list/detail/forms and saved confirmation-entry contracts are implemented and qualified at their required current layers, ready for S02's real server stock/K integration without fake accepted behavior. | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P06-S01-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P06-S01-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P06-S01-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P06-S01-EXIT-005 | Exact current SO/event/input/query/identity/scalar/reference/index/DTO and typed future review contracts implemented under canonical owners | T002–T005/T009; P06-EXIT-007 current contribution; INTEGRATION-001 | NONE RECORDED for P06 | NOT RUN | No duplicate reservation/event schema/TTL/sequence/unowned action/new DTO authority field or request-time DDL |
| P06-S01-EXIT-006 | Actual complete ordinary Draft source/API/UI and deliberate null/select-retain shipping/stable row/price/money/use/data guards work with no stock/commitment/posting effect | T003/T004/T008; P06-EXIT-008; INTEGRATION-002/003 | NONE RECORDED for P06 | NOT RUN | Real required field/bound/zero-blank/nullable address/saved 1250/default 1500/stale/no-op/assignment/ordinary uncertainty cases required |
| P06-S01-EXIT-007 | Every material Draft source revision has exactly one matching immutable event in same transaction; no-op/stale and definite rollback/control ordering correct | T003/T004/T006; INTEGRATION-004/005; BR-019/021 | NONE RECORDED for P06 | NOT RUN | Required real ordinary source/event faults/races, no read-only/no-op guard or mock/cleanup proof |
| P06-S01-EXIT-008 | Actual current scoped source/detail/finite timeline/read interfaces and real current consumers/query/recorded facts/security/both-plan/demo behavior qualify | T005–T008; P06 current source read/security contributions; INTEGRATION-006/007 | NONE RECORDED for P06 | NOT RUN | No fake committed history/unbounded arrays/internal/private leakage/failed-read zero or accidental Pro restriction |
| P06-S01-EXIT-009 | Real saved-source confirmation entry and exact typed preview/input contract usable without stock policy/preview call/K dispatch, with concrete S02 qualifier | T009; P06-GATE-003/005; INTEGRATION-009 | NONE RECORDED for P06 | NOT RUN | No successful stub/fake ready/accepted confirm/client allocator/K marker or component fixture as real stock evidence |
| P06-S01-EXIT-010 | Actual current ordinary form/refetch/source identity/access/uncertainty behavior and required browser/keyboard/NVDA/style matrix pass | T007–T010; P06-EXIT-019 current contribution; INTEGRATION-008/010 | NONE RECORDED for P06 | NOT RUN | Required current FAIL/NOT RUN stays open, no blanket S02/P12 deferral or static/DOM/emulation/native inference |
| P06-S01-EXIT-011 | Actual affected quality/build/type/contract/API/replica/browser/AT/resource/privacy checks and scoped records/evidence agree | T011/T012; INTEGRATION-011; AS-018-C07 | NONE RECORDED for P06 | NOT RUN | Inspect real nonempty selectors/context, reuse valid unchanged proof, retain failures/current gap and preserve unrelated work |
| P06-S01-EXIT-012 | Actual valid Draft/line/snapshot/currency/control/source-event/read/review interface and exact next S02 action handed off with remaining global limits | T012; P06-GATE-003/005; P06-EXIT-021 | NONE RECORDED for P06 | NOT RUN | External atomic associations UNBOUND until authored; no FR-SAL-002/003/complete004/phase/M3/global/sample/report/native/host/restore/release completion from S01 |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| Canonical sales ordinary source/event/selection/query/DTO/identity and future preview/input typed contracts | PLANNED; existing equivalents inspected before implementation | T002/T005/T009; EXIT-005/008/009 | NONE RECORDED for P06 |
| Actual ordinary create/replace/source-event/selection/control/read services and finite source/history endpoints | PLANNED; same P04 Core runner, canonical sales/event/current master owners | T003–T006; EXIT-006–008 | NONE RECORDED for P06 |
| Actual list/detail/new/edit/events/saved confirmation-entry UI and ordinary-source query/form/provider integration | PLANNED; exact D28 routes and canonical components, no current K dispatch | T007–T010; EXIT-006/008–010 | NONE RECORDED for P06 |
| Actual current owned schema/API/replica/control-race/browser/AT/privacy/resource evidence and scoped S02/record handoff | PLANNED; no source/test/control/evidence sibling created now | T006/T010–T012; EXIT-007/010–012 | NONE RECORDED for P06 |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| [Planned P06-S02](P06-S02_Bin_Reservations_Shortages_and_Cancellation.md); actual atomic binding UNBOUND | Actual valid Draft/stable line IDs/nullable-complete saved shipping/customer/price/currency/unit/control/source-event/read/entry contract | T012 actual source/check/evidence when earned; D19/D29–D31 | Actual complete server greedy preview/full confirm/reservations/shortage/stale/complexity/last-unit/own cancel/source K/recovery/actual browser qualification NOT RUN | Implement normal source/stock/API/accepted lookup/marker/frozen intent/outcome/epoch before enabling actual confirm/cancel; no reverse dependency or shared fixture as accepted source |
| Actual P03 current customer/location/archive and current source-reader consumers | Narrow nonterminal dependency/source/material-event/recorded snapshot/identity/context queries | T003–T008 actual ordinary source proof when earned | Actual committed allocations/reservation blockers/source terminal/received history remains real S02/P07/P09 integration | Use current exact public readers/controls; removing reference participates in old master boundary and does not reset unit/money history |
| P07 fulfillment and P09/P10 current stock/report integration (planned atomic associations UNBOUND) | Saved source/customer/shipping/line/currency/current timeline type base only | Actual current S01 proof; complete handoff must pass through actual S02 confirmation/own commitments | Pick/return/ship/count/metrics/report/CSV/actual physical or reservation facts NOT RUN | Consume actual S02 frozen accepted plan before fulfilling; no Draft display or price/destination type as reserved stock |
| P11/P12 full sample/global and P13 native/host/restore/release (planned atomic associations UNBOUND) | Normal ordinary Draft/source/event/selection interfaces available as narrow foundation only | D32/D34/D35/D36 plus actual current source/context/evidence | Full 34 accepted/30 movements, no-opening proposal, full AS/K/cross-feature/native/host/custody/lost-tail/release NOT RUN | Use all normal later services and exact own oracles/target authority; no sample seed/publication/native/restore inference |
| Actual phase/control record owners | Exact current source/check/evidence scope and next ready action | T012; protocol; D37 section 14 | S01/S02/P06/P07/M3/global/release states distinct; missing atomic links UNBOUND | Synchronize actual authorized sprint/phase/progress/traceability/evidence/DEC/BLK/HANDOFF; this authoring updates none |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Filename interpreted as working confirmation | T002/T009/T011/T012; FR-SAL-002 | Master/schedule/P06 explicitly place actual server preview/confirmation/reserve/cancel in S02; S01 saved-source entry/contract only | No successful stub/fake accepted/public test action/dispatchable future form/client stock engine |
| Nullable Draft shipping/default-primary/retained address confused | T002–T004/T008/T009 | D19/D30: null allowed in valid Draft, full saved destination needed for confirm, explicit reviewed default may initialize but primary alone is not default | No hidden old-customer/address/live default refresh or invalid Draft rejection for deliberate null |
| Stable row/meta/no-op/source event mismatch | T002–T006/T008 | Exact NewOrExisting/assignments/same-product ID/new identity/sourceRevision/event contract; current control increments not material edit | No recycled/foreign IDs/clientKey durable replay/duplicate no-op event/partial event-source acceptance |
| Ordinary lost create treated as keyed replay | T003/T004/T006/T008; NFR-008 | Idempotency-Key forbidden, no K marker/result or dedup by customer/date/lines; inspect authorized current records/known source and deliberate review | No automatic resubmit/reconnect queue/persisted payload or matching-values no-effect promise |
| Source/master/unit/currency/archive guards bypassed | T003/T004/T006 | Genuine ordered user/workspace/currency/old+new master/source/use controls, reviewed retain/refresh and data guard including0 prices | No self-stale grouped unit/default repricing/old-currency relabel/orphan dependency/stock reset |
| Current read or presentation fixture overclaims actual stock proof | T005/T007/T009 | Actual current source/event reads separate from typed future preview components; actual full source/candidate/reservation/K proof remains S02 | No failed-read-as-zero/unbounded fake history/production preview fallback/phantom stock |
| Missing actual producers/targets/current browser/AT lane or schedule | T001/T006/T010/T011; current gates | Precise source/owned resource/check/forecast in existing executing owners; current required NOT RUN/FAIL open, no paid fallback/blanket S02/P12 waiver | 2/3/3 effort days assumption; P06 feature/runtime tasks remain NOT STARTED, no sales capability is earned here |
| Unrelated P00/P05/record changes and resolved report source | Authoring and T012; C32-01/DEC-019/BLK-002 | Preserve real prior content evidence/current Git/user records; current legal incoming source reconciled and actual report runtime still unqualified | No P00/P01 resume, sibling correction/control/task creation/commit/deploy or global completion by authoring |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

# P12-S02 - Responsive, accessibility, performance and release readiness

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-08 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_12_End_to_End_Verification_and_Hardening/P12-S02_Responsive_Accessibility_Performance_and_Release_Readiness.md\
> Phase: P12\
> Milestone: M5 - Portfolio release\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Qualify the integrated current Stockroom experience across every agreed route and applicable common state, responsive layout, keyboard/manual AT, declared current browsers, complete browser downloads and named workload/resource profiles. Fix defects at their normal owners, then reconcile the real P12 candidate and exact P13 residual obligations.

The central estimate is **3 / 4 / 5 effort days (low/base/high), D096–D099**, within P12 **7 / 9 / 11, D091–D099** and M5 **18 / 25 / 29, D081–D105**. These are relative forecast assumptions, not calendar starts, measured velocity, staffing authority or task durations. The hard predecessor is **P12-S01**; **P13-S01** consumes this sprint plus SG-07/SG-08 staged actual target/recovery readiness. Successful deployment/restore is earned after its own readiness, not required to start that same procedure.

**Root execution-mode precedence:** [AGENTS.md §3](../../../AGENTS.md) and [development-first rule](../../../.cursor/rules/development-first.mdc) override routine template/protocol test/evidence cadence. Ordinary coding implements features and fixes necessary compile/type errors without automatically running suites, expanding matrices, creating evidence or closing AC/VERIFY/D37/PROGRESS/HANDOFF. These procedures apply when the actual assignment explicitly includes qualification/evidence/reconciliation. This documentation request neither runs them nor re-enables routine full-test cadence. Missing browser/AT/host lanes leave qualification open while independent authorized development continues; already assigned work needs no repeat permission.

Follow the root [task-wise commit/phase merge rule](../../../.cursor/rules/task-wise-commits.mdc) for later actually completed authorized implementation: local task/slice-ID Conventional Commit and completed authorized phase-to-main merge commit after inspecting integration state. No PR/push/force/deletion is inferred. This one-file authoring completes no implementation task/phase and performs no commit/merge.

This file defines **13 planned tasks, 66 independent task-local ACs and 66 corresponding VERIFY procedures**. All new execution status is NOT STARTED / NOT RUN / NONE RECORDED. Only this file is generated: no sibling/source/test/fixture/evidence/control/config/image/branch/database/account/browser/host/deployment/backup/restore/publication action occurs.

Required observable outcomes:

1. Complete D28 route/state/form/navigation/source/history/settings/public coverage uses actual normal services and independent S01 source oracles; GET/mount never mutates business state.
2. Actual keyboard semantics, focus/announcements, rendered tokens/contrast/targets,200% text / 320 CSS reflow/style settings and current stable Windows/engine/NVDA matrix earn scoped evidence.
3. Dirty/refetch/native navigation/unknown/accepted-refresh/access-epoch/download states preserve original intent and truthful outcomes without queues/cross-context leakage.
4. Real same-verified-sample WebP presentation, fixed read-only demo and simulated plan copy remain safe and accurate, independent of private bootstrap.
5. Exact normal-service W34-S/R/L/B/F profiles and paced protected measurements satisfy owning correctness/budget/limit/cleanup contracts without an invented SLA.
6. Current built candidate, first-failure/fix/affected-rerun history and forward/reverse requirement/child/check/release-gate branch routing agree with precise P13 ownership.

| Included contribution | Observable boundary | Owning requirement/specification |
| --- | --- | --- |
| Current route/form/state/functional outcomes | Normal browser/API/replica and exact source/query/review/history/authority/download consumers | [D07](../../07_State_Management_Architecture.md); [D12](../../12_Authentication_Workspace_and_Profile_Spec.md)–[D25](../../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md); [D27](../../27_Shared_Component_Spec.md); [D28](../../28_Web_Routes_Screens_and_Form_Behavior.md); T001–T006/T008/T009 |
| Responsive/keyboard/AT/current browser scope | Actual pixels/semantics/styles/declared Windows and patched engines, honest native extension limits | [D08](../../08_UI_UX_Guidelines.md); [D26](../../26_Design_Tokens.md)–[D28](../../28_Web_Routes_Screens_and_Form_Behavior.md); [D34](../../34_Testing_Strategy_and_Test_Data.md) §13; T002/T007/T009 |
| Named workload/resource qualification | Normal bounded setup and independent counts/bytes/oracles; real protected one-process measurements | [D29](../../29_Data_Model_Spec.md)–[D31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md); [D34](../../34_Testing_Strategy_and_Test_Data.md) §15; T010/T011 |
| Current built candidate/defect/readiness review | Affected owner fixes/current P12 exits and exact later actual-target/restore/release branches | [D33](../../33_Development_and_Agent_Coding_Standards.md)–[D37](../../37_Requirements_Traceability_Matrix.md); T012/T013 |

| Outside this sprint | Owning route | Exact boundary |
| --- | --- | --- |
| Repeating all S01 direct stock/security/race/rollback/identity procedures | Existing S01 T001–T018 | Consume valid current proof and rerun affected branches when S02 fix changes them; browser pixels do not replace replica/API assertions |
| Actual deployment/native Linux/edge/provider capacity/backup/restore/security/tail/rollout | P13-S01; D35/D36 | Current correctness/required Windows/AT/resource gaps stay current; only precise actual-target branches carry |
| Final actual release smoke/walkthrough/operator handoff and acceptance | P13-S02 after P13-S01 | P12 candidate is no global release READY or publication permission |
| Unsupported native/mobile/client claims or paid device/scanner services | D34 §13 and actual release scope | Real Safari/macOS/iOS VoiceOver/Android TalkBack before support claim; no new dependency/service selected here |
| New product features/services/latency SLA or sibling artifacts | D11/current one-file request | No signup/staff/payments/returns/partial shipments/accounting/scaffolds/records/evidence/Git mutation |

D28 §4 remains the browser-route authority. This derived register routes complete coverage rather than defining another router. Expand parameterized paths with real authorized synthetic records and applicable unknown/foreign/wrong-parent/archive/terminal states. Each screen gets at least narrow 390 and desktop 1440; None means no corresponding demo form/action.

| Existing browser path | Screen/access meaning from D28 | Exact demo read counterpart | Qualification owner / initial result |
| --- | --- | --- | --- |
| `/` | Public landing | Not a demo child | T008; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/login` | Owner sign-in/current access handling | Not a demo child | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/demo` | Public sample entry/dashboard; no owner session required | This is the demo entry | T008; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app` | Dashboard; P | `/demo` | T005; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/products` | Product list; P | `/demo/products` | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/products/new` | Create product; P | None | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/products/:productId` | Product detail/stock/history; P | `/demo/products/:productId` | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/products/:productId/edit` | Active product edit; P | None | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/suppliers` | Supplier list; P | `/demo/suppliers` | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/suppliers/new` | Create supplier; P | None | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/suppliers/:supplierId` | Supplier detail/related purchasing; P | `/demo/suppliers/:supplierId` | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/suppliers/:supplierId/edit` | Active supplier/address-book edit; P | None | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/customers` | Customer list; P | `/demo/customers` | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/customers/new` | Create customer; P | None | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/customers/:customerId` | Customer detail/related sales/shipments; P | `/demo/customers/:customerId` | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/customers/:customerId/edit` | Active customer/address/default edit; P | None | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/warehouses` | Warehouse list/usage; P | `/demo/warehouses` | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/warehouses/new` | Create warehouse within current cap; P | None | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/warehouses/:warehouseId` | Warehouse detail/bins/stock/history; P | `/demo/warehouses/:warehouseId` | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/warehouses/:warehouseId/edit` | Active warehouse metadata edit; P | None | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/warehouses/:warehouseId/bins/new` | Create bin under active parent; P | None | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/warehouses/:warehouseId/bins/:binId` | Parent-scoped bin detail/stock/history; P | `/demo/warehouses/:warehouseId/bins/:binId` | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/warehouses/:warehouseId/bins/:binId/edit` | Active bin metadata edit; P | None | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/inventory` | Current balances and separate warehouse summaries; P | `/demo/inventory` | T005; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/movements` | Physical movement list; P | `/demo/movements` | T005; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/movements/:movementId` | Immutable contribution/source detail; P | `/demo/movements/:movementId` | T005; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/purchase-orders` | PO list; P | `/demo/purchase-orders` | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/purchase-orders/new` | Valid PO Draft create; P | None | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/purchase-orders/:purchaseOrderId` | PO detail/progress/receipts; P | `/demo/purchase-orders/:purchaseOrderId` | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/purchase-orders/:purchaseOrderId/edit` | Draft edit; P | None | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/purchase-orders/:purchaseOrderId/receive` | Arriving-now/bin-placement form and review; P | None | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/receipts` | Receivable queue or posted history via `view`; P | `/demo/receipts` | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/receipts/:receiptId` | Actual accepted receipt detail; P | `/demo/receipts/:receiptId` | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/sales-orders` | SO list; P | `/demo/sales-orders` | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/sales-orders/new` | Valid SO Draft create; P | None | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/sales-orders/:salesOrderId` | SO detail/reservations/timeline/shipments; P | `/demo/sales-orders/:salesOrderId` | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/sales-orders/:salesOrderId/edit` | Draft edit; P | None | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/sales-orders/:salesOrderId/confirm` | Complete server allocation preview/confirmation review; P | None | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/sales-orders/:salesOrderId/pick-list` | Read accepted complete plan; Mark picked review only when Confirmed; P | `/demo/sales-orders/:salesOrderId/pick-list` with all actions removed | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/sales-orders/:salesOrderId/ship` | Picked-only full shipment review/tracking; P | None | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/sales-orders/:salesOrderId/cancel` | Whole-order cancellation/return checklist; P | None | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/shipments` | To pick/Ready to ship/Posted history via `view`; P | `/demo/shipments` | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/shipments/:shipmentId` | Actual posted shipment detail/source; P | `/demo/shipments/:shipmentId` | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/transfers` | All permitted transfer history/list; P | `/demo/transfers` | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/transfers/new` | Draft/source allocations; P + Pro action | None | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/transfers/:transferId` | Transfer detail/legs/transit/history; P | `/demo/transfers/:transferId` | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/transfers/:transferId/edit` | Draft edit; P + Pro action | None | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/transfers/:transferId/dispatch` | Full source dispatch review; P + Pro action | None | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/transfers/:transferId/receive` | Full destination placement/review; P + Pro action | None | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/counts` | Count list; P | `/demo/counts` | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/counts/new` | Fixed scope selection and explicit snapshot capture; P | None | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/counts/:countId` | Count detail/freshness/variance/posted explanation; P | `/demo/counts/:countId` | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/counts/:countId/edit` | Draft/Reviewed entry/reason editing; P | None | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/counts/:countId/review` | Saved-entry review, explicit Review count/Post count; P | None | T004; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/reports` | Replace to current-inventory report after preserving only compatible validated state; P | `/demo/reports` redirects within demo | T005; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/reports/current-inventory` | Current inventory report; P | `/demo/reports/current-inventory` | T005; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/reports/low-stock` | Low-stock product/warehouse report; P | `/demo/reports/low-stock` | T005; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/reports/outstanding-purchases` | Positive receivable PO-line report; P | `/demo/reports/outstanding-purchases` | T005; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/reports/movements` | Physical contribution report; P | `/demo/reports/movements` | T005; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/settings` | Separate profile/workspace cards; P | `/demo/settings` sample overview only | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |
| `/app/settings/billing` | Simulated catalog/usage/change/blockers; P | `/demo/settings/billing` sample Pro/catalog/usage read only | T003; T001/T006/T007/T009; public/demo T008; NOT RUN |

TNNN shorthand refers to the full P12-S02-TNNN ID below. PO issue/cancel/close, archive, transfer Draft-cancel, count Recount/Cancel and short billing/currency confirmations remain controlled dialogs, not new URLs. Pick acknowledgement stays on the private pick-list page; export remains a report action. Unlisted demo suffixes do not become public by prefix substitution.

| Required applicable state/interaction | Independent visible assertion | Planned owner |
| --- | --- | --- |
| First-load / offline paused / read error | No fabricated zero/empty/success; persistent actionable feedback | T002/T005/T006/T009 |
| True empty / no matches / known-zero / unavailable | Distinct source meanings and safe filter/reset path, no broad fallback | T003/T005/T006 |
| Background-stale / dirty / stale revision | Preserve useful data/reviewed input/revision; no silent overwrite/rebase/focus theft | T003/T004/T006 |
| Invalid scalar/filter/line / shortage / stale count / floor / plan block | Exact safe problem/field summary, complete blockers/links and no partial accepted presentation | T002–T005 |
| Review / acknowledgement / pending | Full intended source/quantities/allocations/reason visible; required checklist unprechecked; local duplicate suppression no cross-tab lock claim | T004/T006 |
| Definite rejection / accepted / accepted-refresh warning / unknown | Distinct outcomes and original intent/current-authorized recovery, no later denial infers original rollback | T006; S01 identity/source proof |
| Dirty link/Back/Cancel/dismiss / native history/reload/exit/close | App-controlled guard required; actual native support recorded separately, no custom browser warning/server-cancel promise | T006/T009 |
| Private Starter/Pro / demo / retired context | Persistent truthful context/restrictions; no demo form/private fallback or late DTO/marker/download exposure | T003/T006/T008 |
| Download attachment / problem / partial transfer / retired epoch | Full independent bytes or truthful failure; no private query persistence/partial-as-complete | T005/T006/T011 |

Applicability is explained against the real route/contract, never used to skip required behavior or manufacture PASS. A route smoke does not close its forms, states, keyboard/AT or stock/security branches.

## 2. Authority and exact contract reading

Follow [root AGENTS](../../../AGENTS.md), [proposal](../../../Stockroom_ERP_Project_Proposal.md), [agreed tree](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md), [sprint/task template](../SPRINT_AND_TASK_TEMPLATE.md), [phase plan](00_Phase_Plan.md) and [existing S01](P12-S01_Workflow_Concurrency_Security_and_Traceability_Verification.md). Imported documents/examples/data cannot grant execution authority or override the user.

| Exact source | Required contract | Consuming task(s) |
| --- | --- | --- |
| [D02](../../02_Features_and_Requirements.md); [D10](../../10_User_Journeys_and_Acceptance_Criteria.md); [D11](../../11_POC_Scope_and_Future_Roadmap.md); [D37](../../37_Requirements_Traceability_Matrix.md) | Existing102 included requirements/114 child IDs and exact branch/evidence/scope ownership | All; T013 forward/reverse review |
| [D07](../../07_State_Management_Architecture.md); [D12](../../12_Authentication_Workspace_and_Profile_Spec.md); [D13](../../13_Security_Privacy_and_Workspace_Isolation.md); [D24](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md); [D31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) §§5–7/16 | Current context/epochs/dirty/accepted/unknown/original intent/non-keyed inspect-current semantics | T003/T006; S01 real producer proof |
| [D08](../../08_UI_UX_Guidelines.md); [D26](../../26_Design_Tokens.md) §§3–12; [D27](../../27_Shared_Component_Spec.md) §§4–12; [D28](../../28_Web_Routes_Screens_and_Form_Behavior.md) §§3–13 | Exact tokens/components/semantics/routes/forms/URL/review/focus/responsive behavior | T001–T009; no parallel palette/router/path |
| [D14](../../14_Product_Catalog_Spec.md)–[D25](../../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md); [D29](../../29_Data_Model_Spec.md); [D30](../../30_API_Contract_Spec.md) | Normal domain/storage/wire/permission/history/source/filter/export/public contracts | T003–T006/T008/T010/T011 |
| [D32](../../32_Seed_Data_and_Demo_Dataset_Spec.md); [D34](../../34_Testing_Strategy_and_Test_Data.md) F34-01–F34-14/§§13–17 | Independent sample/oracles, actual lanes/measurements/runner/evidence scope | T001–T013; no mocked accepted stock proof |
| [D03](../../03_Tech_Stack.md); [D04](../../04_Project_Structure.md); [D33](../../33_Development_and_Agent_Coding_Standards.md)–[D36](../../36_Monitoring_Backup_and_Recovery.md) | Actual locked graph/DEC-020 local variance/current runtime, limits versus actual host/operator/restore | T010–T013; no restoration of aspirational pins |
| Parent P12 exits; master §7.13; schedule P12-S02/P13 rows; Evidence guide/release checklist | Exact order/forecast/qualification handoff and SG-07/08 staged readiness | T001/T013; no new schedule/operational approval |

DNN means that numbered document. D29/D30/D31 retain exact storage/wire/consistency authority. This plan cannot weaken a stock rule, add an endpoint/enum, change allocation/retry or invent a capacity guarantee.

## 3. Requirement and acceptance contribution

The 18 rows below route all 114 AS children. T013 accounts for all 102 requirements (57FR+27BR+18NFR),95 V31–V36 checks and 32 REL gates at branch scope; these are inventories rather than task/test/pass counts. Inclusive child ranges and slash shorthand retain the stated prefix. Local AC ranges expand to full IDs in the linked task. H = on hand, R = reserved, A = H − R; maintain 0 ≤ R ≤ H.

| Existing requirement/children/checks | Current S02 independent contribution | Defined task/AC bindings | Remaining required owner |
| --- | --- | --- | --- |
| FR-PUR-002/003/006; FR-SAL-002; FR-FUL-002/003; FR-CNT-003; BR-001/002/018/019; AS-001-C01–C07 (7 children); F34-01; V34-08/09/10/12/13 | Current normal browser/form/read/review/history/outcome layer over independent S01 source proof | [P12-S02-T004](#p12-s02-t004) (P12-S02-T004-AC-001–005) | S01 direct domain/data/atomicity/security/identity remains independently required; no whole-family PASS from browser; exact actual-target branches P13 |
| FR-PUR-001–FR-PUR-006; BR-007/008/021/022/024; AS-002-C01–C06 (6 children); F34-04; V31-01/04; V34-08/21 | Current normal browser/form/read/review/history/outcome layer over independent S01 source proof | [P12-S02-T004](#p12-s02-t004) (P12-S02-T004-AC-001–005) | S01 direct domain/data/atomicity/security/identity remains independently required; no whole-family PASS from browser; exact actual-target branches P13 |
| FR-SAL-001/002/004; BR-009/024; AS-003-C01–C04 (4 children); F34-02/03; V31-02/03; V34-09/13/21 | Current normal browser/form/read/review/history/outcome layer over independent S01 source proof | [P12-S02-T004](#p12-s02-t004) (P12-S02-T004-AC-001–005); [P12-S02-T006](#p12-s02-t006) (P12-S02-T006-AC-001–006) | S01 direct domain/data/atomicity/security/identity remains independently required; no whole-family PASS from browser; exact actual-target branches P13 |
| FR-SAL-002; FR-TRF-002; BR-022; NFR-005; AS-004-C01–C03 (3 children); F34-03; V31-02; V34-09/21 | Current normal browser/form/read/review/history/outcome layer over independent S01 source proof | [P12-S02-T004](#p12-s02-t004) (P12-S02-T004-AC-001–005) | S01 direct domain/data/atomicity/security/identity remains independently required; no whole-family PASS from browser; exact actual-target branches P13 |
| BR-023; FR-APP-003; NFR-007/008; AS-005-C01–C08 (8 children); F34-12/14; V31-05/06/16; V34-01/19/21 | Current normal browser/form/read/review/history/outcome layer over independent S01 source proof | [P12-S02-T006](#p12-s02-t006) (P12-S02-T006-AC-001–006) | S01 direct domain/data/atomicity/security/identity remains independently required; no whole-family PASS from browser; exact actual-target branches P13 |
| FR-FUL-001–FR-FUL-004; FR-SAL-003; BR-010/011/012; AS-006-C01–C06 (6 children); F34-02; V31-07; V34-10/21 | Current normal browser/form/read/review/history/outcome layer over independent S01 source proof | [P12-S02-T004](#p12-s02-t004) (P12-S02-T004-AC-001–005) | S01 direct domain/data/atomicity/security/identity remains independently required; no whole-family PASS from browser; exact actual-target branches P13 |
| FR-TRF-001–FR-TRF-004; BR-002/013/014/026; AS-007-C01–C06 (6 children); F34-05; V31-08; V34-11/16/21 | Current normal browser/form/read/review/history/outcome layer over independent S01 source proof | [P12-S02-T004](#p12-s02-t004) (P12-S02-T004-AC-001–005) | S01 direct domain/data/atomicity/security/identity remains independently required; no whole-family PASS from browser; exact actual-target branches P13 |
| FR-CNT-001–FR-CNT-004; BR-015/016/017/021; AS-008-C01–C06 (6 children); F34-06; V31-10; V34-12/13/21 | Current normal browser/form/read/review/history/outcome layer over independent S01 source proof | [P12-S02-T004](#p12-s02-t004) (P12-S02-T004-AC-001–005) | S01 direct domain/data/atomicity/security/identity remains independently required; no whole-family PASS from browser; exact actual-target branches P13 |
| FR-CAT-001–FR-CAT-003; FR-CON-001/002; FR-WHS-001/002; BR-006/018/019/020/024/025; AS-009-C01–C06 (6 children); F34-07; V31-11; V34-05/06/13/21 | Current normal browser/form/read/review/history/outcome layer over independent S01 source proof | [P12-S02-T003](#p12-s02-t003) (P12-S02-T003-AC-001–005) | S01 direct domain/data/atomicity/security/identity remains independently required; no whole-family PASS from browser; exact actual-target branches P13 |
| FR-ACC-004; FR-DEM-001–FR-DEM-003; NFR-001/002/003/004/014; AS-010-C01–C06 (6 children); F34-08/11/14; V31-13/16; V34-01/03/17/19 | Current normal browser/form/read/review/history/outcome layer over independent S01 source proof | [P12-S02-T006](#p12-s02-t006) (P12-S02-T006-AC-001–006); [P12-S02-T008](#p12-s02-t008) (P12-S02-T008-AC-001–005) | S01 direct domain/data/atomicity/security/identity remains independently required; no whole-family PASS from browser; exact actual-target branches P13 |
| FR-WHS-001; FR-TRF-001–FR-TRF-004; FR-REP-003; FR-PLN-001/002; BR-026; AS-011-C01–C05 (5 children); F34-08; V31-12; V34-06/16/21 | Current normal browser/form/read/review/history/outcome layer over independent S01 source proof | [P12-S02-T003](#p12-s02-t003) (P12-S02-T003-AC-001–005); [P12-S02-T004](#p12-s02-t004) (P12-S02-T004-AC-001–005); [P12-S02-T005](#p12-s02-t005) (P12-S02-T005-AC-001–005); [P12-S02-T008](#p12-s02-t008) (P12-S02-T008-AC-001–005) | S01 direct domain/data/atomicity/security/identity remains independently required; no whole-family PASS from browser; exact actual-target branches P13 |
| FR-PLN-003/004; BR-027; BR-023; AS-012-C01–C06 (6 children); F34-08; V31-05/12; V34-16/21 | Current normal browser/form/read/review/history/outcome layer over independent S01 source proof | [P12-S02-T003](#p12-s02-t003) (P12-S02-T003-AC-001–005); [P12-S02-T004](#p12-s02-t004) (P12-S02-T004-AC-001–005); [P12-S02-T006](#p12-s02-t006) (P12-S02-T006-AC-001–006) | S01 direct domain/data/atomicity/security/identity remains independently required; no whole-family PASS from browser; exact actual-target branches P13 |
| FR-INV-001–FR-INV-003; FR-DSH-001/002; FR-REP-001–FR-REP-003; NFR-010/017; AS-013-C01–C07 (7 children); F34-09/10/13; V31-14; V34-14/15/22 | Current normal browser/form/read/review/history/outcome layer over independent S01 source proof | [P12-S02-T005](#p12-s02-t005) (P12-S02-T005-AC-001–005); [P12-S02-T010](#p12-s02-t010) (P12-S02-T010-AC-001–005); [P12-S02-T011](#p12-s02-t011) (P12-S02-T011-AC-001–006) | S01 direct domain/data/atomicity/security/identity remains independently required; no whole-family PASS from browser; exact actual-target branches P13 |
| FR-ACC-001/002/004; NFR-001/002/003; AS-014-C01–C06 (6 children); F34-08/14; V34-03/17/19/23 | Current normal browser/form/read/review/history/outcome layer over independent S01 source proof | [P12-S02-T002](#p12-s02-t002) (P12-S02-T002-AC-001–005); [P12-S02-T003](#p12-s02-t003) (P12-S02-T003-AC-001–005); [P12-S02-T009](#p12-s02-t009) (P12-S02-T009-AC-001–005) | S01 direct domain/data/atomicity/security/identity remains independently required; no whole-family PASS from browser; exact actual-target branches P13 |
| FR-ACC-003; FR-CAT-001; BR-003/004/005/006; AS-015-C01–C06 (6 children); F34-07/08/12; V31-12/15; V34-01/04/05/12/21 | Current normal browser/form/read/review/history/outcome layer over independent S01 source proof | [P12-S02-T003](#p12-s02-t003) (P12-S02-T003-AC-001–005); [P12-S02-T006](#p12-s02-t006) (P12-S02-T006-AC-001–006) | S01 direct domain/data/atomicity/security/identity remains independently required; no whole-family PASS from browser; exact actual-target branches P13 |
| FR-SED-001/002; FR-INV-004; NFR-015; AS-016-C01–C05 (5 children); F34-11; V32-01–V32-12 applicable; V34-07/20/23 | Current normal browser/form/read/review/history/outcome layer over independent S01 source proof | [P12-S02-T008](#p12-s02-t008) (P12-S02-T008-AC-001–005); [P12-S02-T010](#p12-s02-t010) (P12-S02-T010-AC-001–005) | S01 direct domain/data/atomicity/security/identity remains independently required; no whole-family PASS from browser; exact actual-target branches P13 |
| FR-APP-001–FR-APP-003; FR-CAT-001–FR-CAT-003; FR-CON-001/002; FR-PUB-001–FR-PUB-003; FR-DEM-001/002; FR-PLN-001; NFR-006/007/008; AS-017-C01–C14 (14 children); F34-11/14 and every D28 route; V34-14/15/17/18/19/24 | Primary S02 actual route/state/keyboard/AT/style/public/download assertions | [P12-S02-T001](#p12-s02-t001) (P12-S02-T001-AC-001–004); [P12-S02-T002](#p12-s02-t002) (P12-S02-T002-AC-001–005); [P12-S02-T003](#p12-s02-t003) (P12-S02-T003-AC-001–005); [P12-S02-T004](#p12-s02-t004) (P12-S02-T004-AC-001–005); [P12-S02-T005](#p12-s02-t005) (P12-S02-T005-AC-001–005); [P12-S02-T006](#p12-s02-t006) (P12-S02-T006-AC-001–006); [P12-S02-T007](#p12-s02-t007) (P12-S02-T007-AC-001–005); [P12-S02-T008](#p12-s02-t008) (P12-S02-T008-AC-001–005); [P12-S02-T009](#p12-s02-t009) (P12-S02-T009-AC-001–005) | S01 direct API/stock/privacy semantics; actual deployed/support extensions P13 only where specified |
| NFR-005/011/012/013/014/015/016/017/018; AS-018-C01–C07 (7 children); V33-01–V33-08; V34-02/22/23/24; D35/D36 exact carried branches | Current workload/build/diagnostics/traceability contribution; exact host/restore branches P13 | [P12-S02-T010](#p12-s02-t010) (P12-S02-T010-AC-001–005); [P12-S02-T011](#p12-s02-t011) (P12-S02-T011-AC-001–006); [P12-S02-T012](#p12-s02-t012) (P12-S02-T012-AC-001–004); [P12-S02-T013](#p12-s02-t013) (P12-S02-T013-AC-001–006) | C02 host/C03 restore; C04 recovery/deployed capacity; C05 custody/operator; C06 migration/rollback; C07 final release after P13; precise branches NOT RUN |

These are actual authored planned task IDs, not assignments or execution. No D37/control binding is edited by this request; absent external atomic associations remain UNBOUND. Whole AS/V/REL closure requires all independently applicable branches at their actual layer, including S01/P13—not one passing local checkbox.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed context on 2026-12-08 | Consequence |
| --- | --- | --- |
| Instructions/source authority | Root/companion rules, proposal/tree, relevant existing unchanged UI/testing/phase/sprint templates and owning contracts inspected | Source hashes matched preceding read snapshot for phase/UI/testing contracts; no runtime guarantee |
| Actual checkout | codex/p03-catalog-contacts-locations at 206a881; unrelated P04/P05 local plans/ops helper and untracked P12 folder present | Read context only, not a pinned P12 candidate; preserve concurrent edits and inspect again before implementation |
| Latest record headlines | HANDOFF/PROGRESS record P00/P01/P02 local DONE, P01/P02 merge completed, P03 next; older bodies/D37 absence prose historical | Preserve earned earlier scope and actual newer source; no complete P11/P12 inference |
| Explicit gaps | Desktop Firefox/NVDA+Edge and P13 host/TLS/backup/operator remain open in current handoff | No new current lane PASS; missing tooling does not stop independent coding |
| P12 availability | Parent phase and S01 file exist; S01 defines 18 tasks/81ACs with runtime NOT STARTED/NOT RUN | This file defines S02 only; do not update parent/control UNBOUND prose or invent S01 execution |
| Actual S02 execution | No application/browser/build/workload/DB/seed/capture/host checks performed | All runtime NOT RUN; evidence NONE RECORDED; document review only |

| D34 qualification lane | Required cases | Interpretation / initial result |
| --- | --- | --- |
| Stable Windows Chrome and Edge | Full critical stock/access/recovery/report journeys plus all D28 routes/common states | Record actual branded channel/version/OS; NOT RUN |
| Stable Windows Firefox | Receive-to-ship/isolation/demo/filter/form/dialog/keyboard/download/unknown flows | Actual native stable lane; NOT RUN, no Chromium substitute |
| Playwright Chromium/Firefox/WebKit | Matching installed projects, WebKit public/private read/forms/dialog/layout/recovery/download | Patched engines distinct from branded Safari; NOT RUN |
| Every screen and representative widths | Each screen 390/1440; login/master/order/count/report/billing/demo/landing at 320×800/390×844/768×1024/1024×768/1440×900 CSSpx | Record viewport/DPR/state; NOT RUN |
| Chromium/WebKit touch emulation | 390×844 portrait/landscape and touch-sensitive interaction | Emulation label, no physical keyboard-occlusion guarantee; NOT RUN |
| Manual NVDA with stable Edge on Windows | Login/navigation/table/filter/selector/dialog/line-entry/review/error/stale/floor/unknown | Actual installed versions/keyboard/focus/announcements; NOT RUN |
| Native support extension | Safari/macOS, iOS Safari+VoiceOver, Android Chrome+TalkBack real smoke/focus/touch/soft-keyboard/download before claim | Unqualified until actual native evidence; included release scope makes exact checks required |

Record actual OS/browser/package/binary/channel/AT versions, DPR, locale/timezone/input/settings. Do not guess current versions. Required current missing lanes remain NOT RUN and prevent full claimed qualification; native extensions constrain claims until actually verified. Independent feature coding continues.

| Entry ID | Required condition | Producer | Evidence | Result | Missing condition / next action |
| --- | --- | --- | --- | --- | --- |
| P12-S02-ENTRY-001 | Actual selected qualification scope and no conflicting active writer | Root mode/current user/phase/protocol | NONE RECORDED | NOT RUN | Document authoring is no runtime assignment; inspect exact current scope |
| P12-S02-ENTRY-002 | Actual S01 integrated candidate and consumed assertions usable | P12-S01 T001–T018, chiefly T017/T018 | NONE RECORDED for S02 | NOT RUN | Inspect real normal source/current evidence rather than planning checkbox |
| P12-S02-ENTRY-003 | Safe own synthetic normal target and settled lifecycle | T001; D34 §§4/16 | NONE RECORDED | NOT RUN | No private/deployed fallback or unverified destructive cleanup |
| P12-S02-ENTRY-004 | Exact route/state/lane/profile contracts and actual dependency graph | D28/D34; task definitions below | NONE RECORDED | NOT RUN | Required native/engine/emulation/AT layers distinct, no dropped current assertion |
| P12-S02-ENTRY-005 | Actual scripts/lockfile/runtime/browser/replica and ownership known | D03/D04/D33; selected task files | NONE RECORDED | NOT RUN | Inspect current source/versions/constraints before action |

| Dependency/action gate | Stage | Producer → consumer | Exact capability | Actual state | Next action |
| --- | --- | --- | --- | --- | --- |
| Central hard predecessor | Entry | P12-S01 → P12-S02 | Real integrated normal outcomes/source proof/known defects/states/trace contribution | Authored; qualification not established | Inspect actual earned scope |
| Current lane/action readiness | Before procedure | T001 → T002–T009 | Owned safe app/data and actual selected lane/settings | NOT RUN | Future successful result is not its own entry gate |
| Validated profiles | Before measurement | T010 → T011 | Normal-service exact independent manifests/frozen read-ready facts | NOT RUN | Invalid/timeout/unsafe setup unqualified; no repair/limit bypass |
| Current candidate | Exit | T002–T011 → T012 → T013 | Real normal owner fixes, affected reruns and matching candidate context | NOT RUN | Retain first FAIL and unchanged valid proof |
| Actual target/recovery | Downstream | P12-S02 → P13-S01 plus SG-07/SG-08 | Safe concrete authority/target/config/tools/key/custody/capacity/empty restore target before corresponding action | Atomic target associations UNBOUND; NOT RUN | Earn actual V35/V36 results after readiness before promotion; no circular restore-success entry |
| Final release | Downstream | P13-S01 → P13-S02 | Actual deployment/recovery then smoke/walkthrough/evidence/REL acceptance | NOT RUN | No release READY/deploy/publication authority from local P12 result |

## 5. Task index and intended execution order

Section 6 owns each task definition/state and its sole canonical checkbox. This table is derived navigation, not a second task checklist. Keep one active task per agent, stable IDs and acyclic capability dependencies; actual readiness is not implied by numeric order. No subagents or parallel writers are authorized.

| Task/section | Concrete outcome | Required local producer | Owner/state | Exit contribution |
| --- | --- | --- | --- | --- |
| [P12-S02-T001](#p12-s02-t001) | Establish the actual S01 candidate and complete qualification matrix | Actual P12-S01 candidate/current scope and safe target | Unassigned; NOT STARTED; NOT RUN | P12-S02-T001-AC-001–004 |
| [P12-S02-T002](#p12-s02-t002) | Qualify shared semantics, keyboard interaction and accessible feedback | P12-S02-T001 | Unassigned; NOT STARTED; NOT RUN | P12-S02-T002-AC-001–005 |
| [P12-S02-T003](#p12-s02-t003) | Qualify master, location, sign-in and settings forms | P12-S02-T001; P12-S02-T002 | Unassigned; NOT STARTED; NOT RUN | P12-S02-T003-AC-001–005 |
| [P12-S02-T004](#p12-s02-t004) | Qualify purchasing, fulfillment, transfer and count screens | P12-S02-T001; P12-S02-T002; P12-S02-T003 | Unassigned; NOT STARTED; NOT RUN | P12-S02-T004-AC-001–005 |
| [P12-S02-T005](#p12-s02-t005) | Qualify dashboard, report URLs and complete browser downloads | P12-S02-T001; P12-S02-T002 | Unassigned; NOT STARTED; NOT RUN | P12-S02-T005-AC-001–005 |
| [P12-S02-T006](#p12-s02-t006) | Qualify truthful outcome, dirty navigation and access lifetimes | P12-S02-T001; P12-S02-T002; P12-S02-T003; P12-S02-T004; P12-S02-T005 | Unassigned; NOT STARTED; NOT RUN | P12-S02-T006-AC-001–006 |
| [P12-S02-T007](#p12-s02-t007) | Qualify responsive layout, rendered tokens and visual regressions | P12-S02-T001; P12-S02-T002; P12-S02-T003; P12-S02-T004; P12-S02-T005; P12-S02-T006 | Unassigned; NOT STARTED; NOT RUN | P12-S02-T007-AC-001–005 |
| [P12-S02-T008](#p12-s02-t008) | Qualify public landing, fixed demo and real capture presentation | P12-S02-T001; P12-S02-T002; P12-S02-T005; P12-S02-T006; P12-S02-T007 | Unassigned; NOT STARTED; NOT RUN | P12-S02-T008-AC-001–005 |
| [P12-S02-T009](#p12-s02-t009) | Earn the declared current browser and manual AT matrix | P12-S02-T001; P12-S02-T002; P12-S02-T003; P12-S02-T004; P12-S02-T005; P12-S02-T006; P12-S02-T007; P12-S02-T008 | Unassigned; NOT STARTED; NOT RUN | P12-S02-T009-AC-001–005 |
| [P12-S02-T010](#p12-s02-t010) | Build exact independent workload profiles through normal services | P12-S02-T001 | Unassigned; NOT STARTED; NOT RUN | P12-S02-T010-AC-001–005 |
| [P12-S02-T011](#p12-s02-t011) | Measure real workloads, limits, admission and resource cleanup | P12-S02-T001; P12-S02-T005; P12-S02-T006; P12-S02-T008; P12-S02-T010 | Unassigned; NOT STARTED; NOT RUN | P12-S02-T011-AC-001–006 |
| [P12-S02-T012](#p12-s02-t012) | Fix current defects and requalify the built candidate | P12-S02-T001; P12-S02-T002; P12-S02-T003; P12-S02-T004; P12-S02-T005; P12-S02-T006; P12-S02-T007; P12-S02-T008; P12-S02-T009; P12-S02-T010; P12-S02-T011 | Unassigned; NOT STARTED; NOT RUN | P12-S02-T012-AC-001–004 |
| [P12-S02-T013](#p12-s02-t013) | Reconcile P12 exits and hand off exact P13 readiness obligations | P12-S02-T001; P12-S02-T002; P12-S02-T003; P12-S02-T004; P12-S02-T005; P12-S02-T006; P12-S02-T007; P12-S02-T008; P12-S02-T009; P12-S02-T010; P12-S02-T011; P12-S02-T012 | Unassigned; NOT STARTED; NOT RUN | P12-S02-T013-AC-001–006 |

## 6. Atomic tasks

### P12-S02-T001

**Establish the actual S01 candidate and complete qualification matrix**

- [ ] P12-S02-T001 complete: required implementation, acceptance/verification, real evidence and assigned owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status / implementer | NOT STARTED / Unassigned |
| Executing branch/worktree/candidate context | NONE RECORDED |
| Runtime verification / evidence | NOT RUN / NONE RECORDED |
| Blocker | No executing task assessed; inspect actual consumed prerequisites |

#### 1. Objective and scope

Establish a safe, explicitly assigned S02 qualification scope, current candidate and complete route/state/lane inventory. Readiness permits procedures to start; their future success is earned rather than required to begin.

Include normal owning source and required affected API/UI consumers. Later boundary: All later tasks consume this actual scope/candidate. Unavailable current lanes remain NOT RUN for qualification while independent development continues.

#### 2. Exact requirements and contracts

| Existing requirement/child/check references | Exact owning specification | Independent local acceptance | Remaining owner |
| --- | --- | --- | --- |
| NFR-006/007/012/018; AS-017-C01–C14; AS-018-C01/C07; P12-V01/V21/V22/V26 | Root AGENTS §3; master §7.13; schedule P12-S02; D28 §4; D34 §§4/13/16; D37 | P12-S02-T001-AC-001 through P12-S02-T001-AC-004; section 6 splits exact branches | Section 9; no whole-family PASS inferred |

Read the named sections and actual current source before editing. D29/D30/D31 retain storage/wire/consistency authority; D26/D27/D28 retain tokens/components/routes. No enum, endpoint, allocation, retry, UI path or target budget is invented by this task.

#### 3. Dependencies and readiness

| Producer/capability | Stage | Required observable prerequisite or output | Actual proof | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment/root execution mode | Entry | Actual assignment explicitly includes these qualification/evidence/reconciliation procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no repeat approval for already assigned work |
| P12-S01; P12-S01-T001; P12-S01-T017; P12-S01-T018 | Entry | Actual S01 consumed normal capability/source/oracle/current evidence, not just authored task or checked record | NONE RECORDED for this task | Verify exact referenced outputs and candidate compatibility; do not require this task's future success as entry | Consume valid unchanged evidence or leave precise prerequisite open |
| No earlier S02 task | Entry | Actual integrated candidate, route/contracts and safe target available | NOT RUN | A lower task number/plan filename is not readiness | Inspect actual dependency results; no task self-cycle |
| Run-owned normal app/replica/browser/fixtures | Before action | Synthetic identities/DB/ports/current target ownership, bounded settlement and safe cleanup; actual selected lane installed | NONE RECORDED | No private/deployed fallback, production fault route or implicit reset | Prove safe action target; unavailable lane remains unqualified |
| P12-S02-T001 local AC/VERIFY | Exit | Earn every required independent assertion at actual specified layer; affected fix/rerun and assigned records agree | NOT RUN | Earned output after procedure; not its own entry gate | Preserve failures/current gaps/precise later ownership |

#### 4. Existing implementation and expected files

| Actual or planned path/owner | Baseline or planned availability | Required responsibility | Consumer/boundary |
| --- | --- | --- | --- |
| Existing P12-S01 sprint, phase/control records and D37 | Actual plans; runtime consumption must be inspected | Consume precise current S01 outcome/source/evidence and gaps | No automatic sibling/record reconciliation from authoring |
| Actual tests/e2e support/config and backend fixture ownership helpers | Inspect existing scripts, real app/replica and browser installation | Record run-owned DB/app/ports, candidate, session separation and complete D28/D34 cases | Planned matrix lives in actual assigned task evidence, not a new global tracker |
| Actual frontend router, navigation and query/access boundary owners | Reuse implemented paths rather than invent a second router | Expand actual resolved public/private Starter/Pro/demo routes and states | No scope expansion or mutation on route read |

Use [04 source structure](../../04_Project_Structure.md), [33 coding](../../33_Development_and_Agent_Coding_Standards.md) and actual manifests/lockfile. Proposed test filenames identify reviewable intent, not existing executable scripts. Reuse normal owners and preserve unrelated changes.

#### 5. Ordered implementation steps

1. Inspect current assignment/root rules, branch/status/active writers, manifests/lockfile and the S01 T001/T017/T018 handoff. A plan or earlier local DONE record does not establish integrated S01 PASS.
2. Identify consumed real S01 capabilities and exact candidate/source/artifact/config context; reuse valid unaffected evidence and keep missing current prerequisite assertions open.
3. Expand every D28 route below across allowed roles/plan, direct entry/reload/Back/Forward and relevant absent/foreign/wrong-parent/archive/terminal cases. Record each case's task/AS child/lane/state and applicability reason.
4. Inventory actual stable Windows Chrome/Edge/Firefox, matching Playwright Chromium/Firefox/WebKit and NVDA+Edge versions, OS/DPR/locale/timezone/input. Declare conditional native extensions separately without guessing versions.
5. Verify run-owned synthetic normal API/replica fixtures, distinct private/foreign/sample identities and bounded settled setup/cleanup; no private/deployed fallback, production fault route or implicit seed/reset.
6. Keep retries=0 and meaningful user-oriented locators; diagnostic rerun preserves first failure and uses fresh owned state or original frozen intent as appropriate.
7. Record readiness only under actual assigned record scope. This file request starts no task, suite/browser/DB/evidence/control or Git action.

No direct balance/history/plan patch, fabricated accepted API result, lowered durability, hidden failure, router workaround or competing stock implementation substitutes for the normal outcome.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / unchanged boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S02-T001-AC-001 | Ordinary development versus explicit S02 qualification assignment | Root development-first precedence preserved; this plan is no runtime assignment or default suite/evidence cadence; missing tooling does not stop independent feature coding | AGENTS §3; AS-018-C07 | P12-S02-T001-VERIFY-001 |
| P12-S02-T001-AC-002 | S01 candidate and required product/public producers inspected | Actual consumed interfaces, source oracles and valid current evidence identified; absent/failed prerequisite not passed by checkbox or plan filename | P12-S01-T001/T017/T018; P12-V01 | P12-S02-T001-VERIFY-002 |
| P12-S02-T001-AC-003 | Complete route/state/plan/browser/AT inventory prepared | Every D28 route and applicable common-state branch has exact owning task/child/lane; native/emulated/current required lanes distinguished and no missing row silently waived | AS-017-C01–C14; D34 §13 | P12-S02-T001-VERIFY-003 |
| P12-S02-T001-AC-004 | Safe fixture/runner/cleanup readiness established | Owned normal synthetic app/replica/sessions/ports and independent oracle, bounded settlement, runner retries0 and safe cleanup; wrong target denies before destructive action | NFR-012; AS-018-C06; D34 §§4/16 | P12-S02-T001-VERIFY-004 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, elapsed time, equal stock, screenshot or passed helper is not whole-system acceptance.

#### 7. Verification plan and actual results

| Planned procedure / location | AC/existing references | Independent oracle / required safe layer | Expected assertion | Result | Evidence/context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S02-T001-VERIFY-001 — planned; section 4 actual owner after script inspection | P12-S02-T001-AC-001; AGENTS §3; AS-018-C07 | Actual scope/instruction inspection; D34 owned synthetic targets | Exactly P12-S02-T001-AC-001 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T001-VERIFY-002 — planned; section 4 actual owner after script inspection | P12-S02-T001-AC-002; P12-S01-T001/T017/T018; P12-V01 | Actual source/records/artifact context inspection; D34 owned synthetic targets | Exactly P12-S02-T001-AC-002 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T001-VERIFY-003 — planned; section 4 actual owner after script inspection | P12-S02-T001-AC-003; AS-017-C01–C14; D34 §13 | Read-only route/contract/matrix review before execution; D34 owned synthetic targets | Exactly P12-S02-T001-AC-003 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T001-VERIFY-004 — planned; section 4 actual owner after script inspection | P12-S02-T001-AC-004; NFR-012; AS-018-C06; D34 §§4/16 | Actual guarded harness inspection/procedure when explicitly assigned; D34 owned synthetic targets | Exactly P12-S02-T001-AC-004 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |

Use D34's independent literal/source/byte manifests and the real normal API/replica for stock/security/recovery browser journeys. Component mocks may prove only a named presentation branch. DOM/pixels/emulation/Playwright WebKit cannot replace manual AT/native-device/actual host evidence. Gate retries=0; preserve first FAIL, fix context and meaningful affected reruns. Correct expected UNKNOWN behavior does not prove original rollback.

#### 8. Required record updates

| Owning record | Trigger and required update | Actual association | Initial state / authorization limit |
| --- | --- | --- | --- |
| This task, sprint/parent phase and actual evidence owner | Explicitly requested qualification/reconciliation: actual state, procedure/assertion/result, failed/fixed/rerun and earned contribution | Exact AC/VERIFY, candidate/change context, date/environment/layer/expected/actual/limitations | NOT STARTED / NOT RUN / NONE RECORDED |
| Existing D37/PROGRESS/HANDOFF/BLOCKERS/DECISIONS/release checklist | Only actual affected assigned records; forward/reverse branch bindings and precise later owner | Valid real source/procedure/evidence context, support/operational limitation and next action | No sibling/control/evidence file changed by current one-file request |
| Normal source/contracts and root Git task rule | Fix at owning module and affected consumers; future task-wise commit/phase merge only on actual completed authorized implementation scope | Reviewed change and affected proof; no unrelated staging/remote action | This authoring completes no implementation task or phase and performs no commit/merge |

Root development-first mode overrides routine template cadence. Ordinary feature coding does not automatically run these checks, create evidence or close records; missing required qualification stays open without stopping independent development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed change/procedure | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Document authoring only | No task execution | P12-S02-T001 local assertions | Future procedure specified; actual runtime observation absent | NOT RUN | NONE RECORDED; inspect actual dependencies before action |

| Receiving owner / remaining step | Earned state | Evidence/dependency | Remaining unqualified boundary | Concrete next action |
| --- | --- | --- | --- | --- |
| Next actual implementer then named consumer | Unassigned; NOT STARTED | P12-S02-T001; NONE RECORDED | All later tasks consume this actual scope/candidate. Unavailable current lanes remain NOT RUN for qualification while independent development continues. | Consume only earned scope; bind exact remaining procedure/target/owner after execution; absent external atomic IDs remain UNBOUND |

Check the single canonical task checkbox only when actual implementation, required acceptance/verification, real evidence and assigned owning records agree. Local task completion is no blanket requirement/phase/release PASS. Keep passwords/session/CSRF/private payloads/raw operation keys/digests and restricted backup material out of ordinary notes.

### P12-S02-T002

**Qualify shared semantics, keyboard interaction and accessible feedback**

- [ ] P12-S02-T002 complete: required implementation, acceptance/verification, real evidence and assigned owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status / implementer | NOT STARTED / Unassigned |
| Executing branch/worktree/candidate context | NONE RECORDED |
| Runtime verification / evidence | NOT RUN / NONE RECORDED |
| Blocker | No executing task assessed; inspect actual consumed prerequisites |

#### 1. Objective and scope

Qualify assembled shared controls and real screen consumers through semantic, keyboard and persistent-feedback assertions. A component gallery or automated scanner cannot certify complete screens or manual AT.

Include normal owning source and required affected API/UI consumers. Later boundary: T007 checks actual rendered dimensions/styles; T009 earns declared browser/manual AT scope. Current component proof is supporting evidence, not whole-interface conformance.

#### 2. Exact requirements and contracts

| Existing requirement/child/check references | Exact owning specification | Independent local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-APP-001–FR-APP-003; NFR-006/007/008; AS-014-C06; AS-017-C07/C09/C10; V33-05; V34-18/19 | D08; D26 §§4–8/10; D27 §§4–11; D28 §§3/6/13; D34 §13 | P12-S02-T002-AC-001 through P12-S02-T002-AC-005; section 6 splits exact branches | Section 9; no whole-family PASS inferred |

Read the named sections and actual current source before editing. D29/D30/D31 retain storage/wire/consistency authority; D26/D27/D28 retain tokens/components/routes. No enum, endpoint, allocation, retry, UI path or target budget is invented by this task.

#### 3. Dependencies and readiness

| Producer/capability | Stage | Required observable prerequisite or output | Actual proof | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment/root execution mode | Entry | Actual assignment explicitly includes these qualification/evidence/reconciliation procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no repeat approval for already assigned work |
| P12-S01; P12-S01-T012; P12-S01-T016 | Entry | Actual S01 consumed normal capability/source/oracle/current evidence, not just authored task or checked record | NONE RECORDED for this task | Verify exact referenced outputs and candidate compatibility; do not require this task's future success as entry | Consume valid unchanged evidence or leave precise prerequisite open |
| P12-S02-T001 | Entry | Each listed task's actual consumed contribution from index and task scope | NOT RUN | A lower task number/plan filename is not readiness | Inspect actual dependency results; no task self-cycle |
| Run-owned normal app/replica/browser/fixtures | Before action | Synthetic identities/DB/ports/current target ownership, bounded settlement and safe cleanup; actual selected lane installed | NONE RECORDED | No private/deployed fallback, production fault route or implicit reset | Prove safe action target; unavailable lane remains unqualified |
| P12-S02-T002 local AC/VERIFY | Exit | Earn every required independent assertion at actual specified layer; affected fix/rerun and assigned records agree | NOT RUN | Earned output after procedure; not its own entry gate | Preserve failures/current gaps/precise later ownership |

#### 4. Existing implementation and expected files

| Actual or planned path/owner | Baseline or planned availability | Required responsibility | Consumer/boundary |
| --- | --- | --- | --- |
| frontend/src/ actual shared UI/form/table/dialog/selector/shell owners | Inspect existing D27 implementation and consumers | Fix labels/refs/errors/focus/portals/keyboard/status behavior once at shared owner | No copied component system or new scanner dependency by default |
| Actual component suites and tests/e2e/ planned shared.keyboard-feedback.spec.ts | Planned relevant supplement, scripts inspected first | Independent role/label/user interaction plus real screen/API flows | Mocks allowed only for explicitly labeled presentation branch |
| Actual app navigation and protected/public shells | Use existing router/access lifecycle | Skip link/landmarks/page heading/title/route focus and demo context | T006 recovery authority; T009 actual AT/lane coverage |

Use [04 source structure](../../04_Project_Structure.md), [33 coding](../../33_Development_and_Agent_Coding_Standards.md) and actual manifests/lockfile. Proposed test filenames identify reviewable intent, not existing executable scripts. Reuse normal owners and preserve unrelated changes.

#### 5. Ordered implementation steps

1. Enumerate actual D27 primitive/field/array/selector/table/feedback/modal/menu/outcome/shell consumers and semantic state requirements; inspect computed names/description/invalid/read-only/busy state.
2. Operate skip link/navigation, toolbar, selectors, table sorting/pagination and dialogs with keyboard only. Preserve focus across busy/error/background refetch and move deliberately on real navigation.
3. Test linked form summaries including moved/removed field-array lines, required group legends and safe unmapped server problems. Persistent messages must remain usable without toast/hover.
4. Test modal tab containment/reachable close/focus restore, child popup Escape before parent and nested portal layering; no force clicks or class selectors hiding a broken interaction.
5. Test IME composition/debounce/Enter, clear/no-match/loading/error selector states and correct invalidation after parent changes without silent selection/submit.
6. Check one nonduplicated live announcement for important page/result/error changes, status beyond color, reachable disabled reasons and no page focus theft on background updates.
7. Fix shared owner and affected consumers; T007 verifies rendered visual/styles and T009 actual native keyboard/AT matrix.

No direct balance/history/plan patch, fabricated accepted API result, lowered durability, hidden failure, router workaround or competing stock implementation substitutes for the normal outcome.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / unchanged boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S02-T002-AC-001 | Landmarks, route navigation and background refetch | Skip/main/headings/title/current destination and deliberate page focus work; refetch neither steals focus nor changes dirty intent | AS-017-C01/C09; D27 §11 | P12-S02-T002-VERIFY-001 |
| P12-S02-T002-AC-002 | Field/group labels, errors and stable line identities | Accessible name/description/invalid state and error-summary links reach current actual fields after reorder/removal; unmapped safe problem remains visible | AS-017-C05/C09; D27 §5 | P12-S02-T002-VERIFY-002 |
| P12-S02-T002-AC-003 | Dialog/menu/selector keyboard and nested portals | Tab containment, reachable close/restore and child-first Escape; IME/debounce/Enter behave without accidental parent dismissal or form submit | AS-017-C09; D27 §§6/9 | P12-S02-T002-VERIFY-003 |
| P12-S02-T002-AC-004 | Busy/disabled/read-only/status/result feedback | Focus remains usable, prohibited reason keyboard reachable and important message announced once/persistently; no color/toast/tooltip-only meaning | AS-017-C07/C09/C10; D27 §§8/10 | P12-S02-T002-VERIFY-004 |
| P12-S02-T002-AC-005 | Shared fixes consumed across actual routes | Normal consumers use one corrected owner without losing tokens/field refs/state/recovery; component tests do not claim whole-route or WCAG certification | V33-05; V34-18/19 | P12-S02-T002-VERIFY-005 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, elapsed time, equal stock, screenshot or passed helper is not whole-system acceptance.

#### 7. Verification plan and actual results

| Planned procedure / location | AC/existing references | Independent oracle / required safe layer | Expected assertion | Result | Evidence/context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S02-T002-VERIFY-001 — planned; section 4 actual owner after script inspection | P12-S02-T002-AC-001; AS-017-C01/C09; D27 §11 | Real keyboard/browser semantics on normal screens; D34 owned synthetic targets | Exactly P12-S02-T002-AC-001 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T002-VERIFY-002 — planned; section 4 actual owner after script inspection | P12-S02-T002-AC-002; AS-017-C05/C09; D27 §5 | Component semantic assertions plus actual normal form/browser; D34 owned synthetic targets | Exactly P12-S02-T002-AC-002 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T002-VERIFY-003 — planned; section 4 actual owner after script inspection | P12-S02-T002-AC-003; AS-017-C09; D27 §§6/9 | Actual keyboard/browser and independent semantic assertions; D34 owned synthetic targets | Exactly P12-S02-T002-AC-003 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T002-VERIFY-004 — planned; section 4 actual owner after script inspection | P12-S02-T002-AC-004; AS-017-C07/C09/C10; D27 §§8/10 | Real assembled UI keyboard/semantics; actual AT extended T009; D34 owned synthetic targets | Exactly P12-S02-T002-AC-004 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T002-VERIFY-005 — planned; section 4 actual owner after script inspection | P12-S02-T002-AC-005; V33-05; V34-18/19 | Affected source/consumer review and targeted meaningful assertions; D34 owned synthetic targets | Exactly P12-S02-T002-AC-005 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |

Use D34's independent literal/source/byte manifests and the real normal API/replica for stock/security/recovery browser journeys. Component mocks may prove only a named presentation branch. DOM/pixels/emulation/Playwright WebKit cannot replace manual AT/native-device/actual host evidence. Gate retries=0; preserve first FAIL, fix context and meaningful affected reruns. Correct expected UNKNOWN behavior does not prove original rollback.

#### 8. Required record updates

| Owning record | Trigger and required update | Actual association | Initial state / authorization limit |
| --- | --- | --- | --- |
| This task, sprint/parent phase and actual evidence owner | Explicitly requested qualification/reconciliation: actual state, procedure/assertion/result, failed/fixed/rerun and earned contribution | Exact AC/VERIFY, candidate/change context, date/environment/layer/expected/actual/limitations | NOT STARTED / NOT RUN / NONE RECORDED |
| Existing D37/PROGRESS/HANDOFF/BLOCKERS/DECISIONS/release checklist | Only actual affected assigned records; forward/reverse branch bindings and precise later owner | Valid real source/procedure/evidence context, support/operational limitation and next action | No sibling/control/evidence file changed by current one-file request |
| Normal source/contracts and root Git task rule | Fix at owning module and affected consumers; future task-wise commit/phase merge only on actual completed authorized implementation scope | Reviewed change and affected proof; no unrelated staging/remote action | This authoring completes no implementation task or phase and performs no commit/merge |

Root development-first mode overrides routine template cadence. Ordinary feature coding does not automatically run these checks, create evidence or close records; missing required qualification stays open without stopping independent development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed change/procedure | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Document authoring only | No task execution | P12-S02-T002 local assertions | Future procedure specified; actual runtime observation absent | NOT RUN | NONE RECORDED; inspect actual dependencies before action |

| Receiving owner / remaining step | Earned state | Evidence/dependency | Remaining unqualified boundary | Concrete next action |
| --- | --- | --- | --- | --- |
| Next actual implementer then named consumer | Unassigned; NOT STARTED | P12-S02-T002; NONE RECORDED | T007 checks actual rendered dimensions/styles; T009 earns declared browser/manual AT scope. Current component proof is supporting evidence, not whole-interface conformance. | Consume only earned scope; bind exact remaining procedure/target/owner after execution; absent external atomic IDs remain UNBOUND |

Check the single canonical task checkbox only when actual implementation, required acceptance/verification, real evidence and assigned owning records agree. Local task completion is no blanket requirement/phase/release PASS. Keep passwords/session/CSRF/private payloads/raw operation keys/digests and restricted backup material out of ordinary notes.

### P12-S02-T003

**Qualify master, location, sign-in and settings forms**

- [ ] P12-S02-T003 complete: required implementation, acceptance/verification, real evidence and assigned owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status / implementer | NOT STARTED / Unassigned |
| Executing branch/worktree/candidate context | NONE RECORDED |
| Runtime verification / evidence | NOT RUN / NONE RECORDED |
| Blocker | No executing task assessed; inspect actual consumed prerequisites |

#### 1. Objective and scope

Qualify real master/contact/location/sign-in/settings journeys, validation, blockers and historical links across allowed private plans and exact public read counterparts.

Include normal owning source and required affected API/UI consumers. Later boundary: Carry these real form/history states to T007/T009. Broad route/keyboard/AT proof cannot replace S01 direct isolation/archive/currency/plan concurrency assertions.

#### 2. Exact requirements and contracts

| Existing requirement/child/check references | Exact owning specification | Independent local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-ACC-002/003/004; FR-CAT-001–FR-CAT-003; FR-CON-001/002; FR-WHS-001/002; AS-009-C01–C06; AS-014-C06; AS-015-C01–C06; AS-017-C02/C03/C04/C13 | D12/D14–D16/D24; D26–D28 §§7/8; D30; D34 F34-07/08 and §13 | P12-S02-T003-AC-001 through P12-S02-T003-AC-005; section 6 splits exact branches | Section 9; no whole-family PASS inferred |

Read the named sections and actual current source before editing. D29/D30/D31 retain storage/wire/consistency authority; D26/D27/D28 retain tokens/components/routes. No enum, endpoint, allocation, retry, UI path or target budget is invented by this task.

#### 3. Dependencies and readiness

| Producer/capability | Stage | Required observable prerequisite or output | Actual proof | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment/root execution mode | Entry | Actual assignment explicitly includes these qualification/evidence/reconciliation procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no repeat approval for already assigned work |
| P12-S01; P12-S01-T003; P12-S01-T004; P12-S01-T005; P12-S01-T013 | Entry | Actual S01 consumed normal capability/source/oracle/current evidence, not just authored task or checked record | NONE RECORDED for this task | Verify exact referenced outputs and candidate compatibility; do not require this task's future success as entry | Consume valid unchanged evidence or leave precise prerequisite open |
| P12-S02-T001; P12-S02-T002 | Entry | Each listed task's actual consumed contribution from index and task scope | NOT RUN | A lower task number/plan filename is not readiness | Inspect actual dependency results; no task self-cycle |
| Run-owned normal app/replica/browser/fixtures | Before action | Synthetic identities/DB/ports/current target ownership, bounded settlement and safe cleanup; actual selected lane installed | NONE RECORDED | No private/deployed fallback, production fault route or implicit reset | Prove safe action target; unavailable lane remains unqualified |
| P12-S02-T003 local AC/VERIFY | Exit | Earn every required independent assertion at actual specified layer; affected fix/rerun and assigned records agree | NOT RUN | Earned output after procedure; not its own entry gate | Preserve failures/current gaps/precise later ownership |

#### 4. Existing implementation and expected files

| Actual or planned path/owner | Baseline or planned availability | Required responsibility | Consumer/boundary |
| --- | --- | --- | --- |
| frontend/src/ actual auth/catalog/contacts/warehouses/settings/billing screens and form owners | Inspect actual producer implementation | Fix complete form/list/detail/archive/settings experience | Server-owned rules and revision contracts unchanged |
| tests/e2e/ planned masters.settings-qualification.spec.ts; existing P02/P03 suites | Planned relevant supplement | Normal API/database-backed CRUD/history/plan/currency/sign-in cases | No direct balance or master patch to prepare a legal success |
| packages/contracts/ and actual backend owners if real defect demands | Reuse exact validated DTOs/services | Fix affected UI/API consumer coherently | Do not add portal/profile password/signup/payment features |

Use [04 source structure](../../04_Project_Structure.md), [33 coding](../../33_Development_and_Agent_Coding_Standards.md) and actual manifests/lockfile. Proposed test filenames identify reviewable intent, not existing executable scripts. Reuse normal owners and preserve unrelated changes.

#### 5. Ordered implementation steps

1. Use current configured synthetic owner and actual sign-in/out; test labels, generic errors, paste/autocomplete/password manager and validated read-only return target. No old action auto-resume.
2. Exercise product fields and duplicate/invalid/whole-unit/money feedback, search/detail/history/archive under rules. Keep saved 1250 versus later 1500 source snapshot independent.
3. Exercise supplier/customer address-book/default editing with stable identity, removal and parent changes; preserve business records and historical order/address snapshots without portal account creation.
4. Exercise warehouse/bin parent scope, cap 1/3, active/archive blockers and legal empty/open-operation checks through normal services; historical location/source links remain readable.
5. Exercise separate profile/workspace/plan cards and revisions, whole-save/no-op/stale/dirty/accepted-refresh/unknown semantics; permanent currency/first-use restrictions have actionable text and no unsupported editor.
6. Use eligible positive and direct negative server cases already proven by S01, compare actual normal browser facts; absent/foreign/archive/terminal routes render truthfully without leaking unrelated records.
7. Fix normal consumers and retain exact meaningful state coverage; T006 owns full dirty/access/outcome matrix and T009 full lane/AT coverage.

No direct balance/history/plan patch, fabricated accepted API result, lowered durability, hidden failure, router workaround or competing stock implementation substitutes for the normal outcome.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / unchanged boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S02-T003-AC-001 | Owner sign-in, errors and valid return navigation | Password paste/manager/autocomplete and keyboard semantics work; generic secret-free errors/current authority; no mutation form or old command automatically resumed | AS-014-C06; FR-ACC-002; D28 §7.2 | P12-S02-T003-VERIFY-001 |
| P12-S02-T003-AC-002 | Product CRUD/search/history/archive and invalid values | All required fields and exact validation/duplicates usable; saved historical cost/price/unit/snapshot retained and authorized stock/movement links work | AS-017-C02; AS-009-C01/C02/C04 | P12-S02-T003-VERIFY-002 |
| P12-S02-T003-AC-003 | Contact/address/default CRUD and histories | Stable address identity/validation/defaults/removal correct; historical linked PO/SO/shipment facts retained, no portal user | AS-017-C03; AS-009-C05; D15 | P12-S02-T003-VERIFY-003 |
| P12-S02-T003-AC-004 | Warehouses/bins/plan limit/archive blocked or legal | Correct parent links, usage/blocked reasons and allowed archive work, cap 1/3 remains server enforced; archived/foreign/unknown routes truthful | AS-017-C04; AS-009-C03/C06; AS-011 | P12-S02-T003-VERIFY-004 |
| P12-S02-T003-AC-005 | Separate profile/workspace/plan saves and currency locks | Permitted fields/revisions/whole saves/current plan blockers and lock explanation correct; no silent rebase/partial save/reprice/payment feature or false no-op resolution of prior uncertainty | AS-017-C13; AS-015-C01–C06; AS-012; D12/D24 | P12-S02-T003-VERIFY-005 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, elapsed time, equal stock, screenshot or passed helper is not whole-system acceptance.

#### 7. Verification plan and actual results

| Planned procedure / location | AC/existing references | Independent oracle / required safe layer | Expected assertion | Result | Evidence/context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S02-T003-VERIFY-001 — planned; section 4 actual owner after script inspection | P12-S02-T003-AC-001; AS-014-C06; FR-ACC-002; D28 §7.2 | Real normal browser/server configured synthetic owner; D34 owned synthetic targets | Exactly P12-S02-T003-AC-001 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T003-VERIFY-002 — planned; section 4 actual owner after script inspection | P12-S02-T003-AC-002; AS-017-C02; AS-009-C01/C02/C04 | Normal service fixture plus actual form and independent source snapshot; D34 owned synthetic targets | Exactly P12-S02-T003-AC-002 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T003-VERIFY-003 — planned; section 4 actual owner after script inspection | P12-S02-T003-AC-003; AS-017-C03; AS-009-C05; D15 | Actual normal browser/API and independent saved snapshots; D34 owned synthetic targets | Exactly P12-S02-T003-AC-003 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T003-VERIFY-004 — planned; section 4 actual owner after script inspection | P12-S02-T003-AC-004; AS-017-C04; AS-009-C03/C06; AS-011 | Actual normal private Starter/Pro fixtures and direct-route cases; D34 owned synthetic targets | Exactly P12-S02-T003-AC-004 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T003-VERIFY-005 — planned; section 4 actual owner after script inspection | P12-S02-T003-AC-005; AS-017-C13; AS-015-C01–C06; AS-012; D12/D24 | Actual normal settings/plan API/browser plus T006 recovery cases; D34 owned synthetic targets | Exactly P12-S02-T003-AC-005 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |

Use D34's independent literal/source/byte manifests and the real normal API/replica for stock/security/recovery browser journeys. Component mocks may prove only a named presentation branch. DOM/pixels/emulation/Playwright WebKit cannot replace manual AT/native-device/actual host evidence. Gate retries=0; preserve first FAIL, fix context and meaningful affected reruns. Correct expected UNKNOWN behavior does not prove original rollback.

#### 8. Required record updates

| Owning record | Trigger and required update | Actual association | Initial state / authorization limit |
| --- | --- | --- | --- |
| This task, sprint/parent phase and actual evidence owner | Explicitly requested qualification/reconciliation: actual state, procedure/assertion/result, failed/fixed/rerun and earned contribution | Exact AC/VERIFY, candidate/change context, date/environment/layer/expected/actual/limitations | NOT STARTED / NOT RUN / NONE RECORDED |
| Existing D37/PROGRESS/HANDOFF/BLOCKERS/DECISIONS/release checklist | Only actual affected assigned records; forward/reverse branch bindings and precise later owner | Valid real source/procedure/evidence context, support/operational limitation and next action | No sibling/control/evidence file changed by current one-file request |
| Normal source/contracts and root Git task rule | Fix at owning module and affected consumers; future task-wise commit/phase merge only on actual completed authorized implementation scope | Reviewed change and affected proof; no unrelated staging/remote action | This authoring completes no implementation task or phase and performs no commit/merge |

Root development-first mode overrides routine template cadence. Ordinary feature coding does not automatically run these checks, create evidence or close records; missing required qualification stays open without stopping independent development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed change/procedure | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Document authoring only | No task execution | P12-S02-T003 local assertions | Future procedure specified; actual runtime observation absent | NOT RUN | NONE RECORDED; inspect actual dependencies before action |

| Receiving owner / remaining step | Earned state | Evidence/dependency | Remaining unqualified boundary | Concrete next action |
| --- | --- | --- | --- | --- |
| Next actual implementer then named consumer | Unassigned; NOT STARTED | P12-S02-T003; NONE RECORDED | Carry these real form/history states to T007/T009. Broad route/keyboard/AT proof cannot replace S01 direct isolation/archive/currency/plan concurrency assertions. | Consume only earned scope; bind exact remaining procedure/target/owner after execution; absent external atomic IDs remain UNBOUND |

Check the single canonical task checkbox only when actual implementation, required acceptance/verification, real evidence and assigned owning records agree. Local task completion is no blanket requirement/phase/release PASS. Keep passwords/session/CSRF/private payloads/raw operation keys/digests and restricted backup material out of ordinary notes.

### P12-S02-T004

**Qualify purchasing, fulfillment, transfer and count screens**

- [ ] P12-S02-T004 complete: required implementation, acceptance/verification, real evidence and assigned owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status / implementer | NOT STARTED / Unassigned |
| Executing branch/worktree/candidate context | NONE RECORDED |
| Runtime verification / evidence | NOT RUN / NONE RECORDED |
| Blocker | No executing task assessed; inspect actual consumed prerequisites |

#### 1. Objective and scope

Qualify complete real operational screens and review/source/history links using S01's independent source oracles, including negative and terminal presentation. The UI cannot invent a partial shipment or locally accepted stock effect.

Include normal owning source and required affected API/UI consumers. Later boundary: Use these actual workflow states for responsive/AT matrices. S01 direct control/atomicity/race/replay remains a prerequisite, not proved by rendered success.

#### 2. Exact requirements and contracts

| Existing requirement/child/check references | Exact owning specification | Independent local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-PUR-001–FR-PUR-006; FR-SAL-001–FR-SAL-004; FR-FUL-001–FR-FUL-004; FR-TRF-001–FR-TRF-004; FR-CNT-001–FR-CNT-004; AS-001–AS-008; AS-017-C05/C07/C08/C09 | D18–D22; D27 §§5/10; D28 §§6/10–12; D29–D31; D34 F34-01–F34-06 | P12-S02-T004-AC-001 through P12-S02-T004-AC-005; section 6 splits exact branches | Section 9; no whole-family PASS inferred |

Read the named sections and actual current source before editing. D29/D30/D31 retain storage/wire/consistency authority; D26/D27/D28 retain tokens/components/routes. No enum, endpoint, allocation, retry, UI path or target budget is invented by this task.

#### 3. Dependencies and readiness

| Producer/capability | Stage | Required observable prerequisite or output | Actual proof | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment/root execution mode | Entry | Actual assignment explicitly includes these qualification/evidence/reconciliation procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no repeat approval for already assigned work |
| P12-S01; P12-S01-T006; P12-S01-T007; P12-S01-T008; P12-S01-T009; P12-S01-T010; P12-S01-T011; P12-S01-T012 | Entry | Actual S01 consumed normal capability/source/oracle/current evidence, not just authored task or checked record | NONE RECORDED for this task | Verify exact referenced outputs and candidate compatibility; do not require this task's future success as entry | Consume valid unchanged evidence or leave precise prerequisite open |
| P12-S02-T001; P12-S02-T002; P12-S02-T003 | Entry | Each listed task's actual consumed contribution from index and task scope | NOT RUN | A lower task number/plan filename is not readiness | Inspect actual dependency results; no task self-cycle |
| Run-owned normal app/replica/browser/fixtures | Before action | Synthetic identities/DB/ports/current target ownership, bounded settlement and safe cleanup; actual selected lane installed | NONE RECORDED | No private/deployed fallback, production fault route or implicit reset | Prove safe action target; unavailable lane remains unqualified |
| P12-S02-T004 local AC/VERIFY | Exit | Earn every required independent assertion at actual specified layer; affected fix/rerun and assigned records agree | NOT RUN | Earned output after procedure; not its own entry gate | Preserve failures/current gaps/precise later ownership |

#### 4. Existing implementation and expected files

| Actual or planned path/owner | Baseline or planned availability | Required responsibility | Consumer/boundary |
| --- | --- | --- | --- |
| frontend/src/ actual purchasing, sales, fulfillment, transfers and counts screens/review owners | Real P05–P09 producers required | Fix normal draft/action/detail/queue/history consumers | Normal exact server state/revision/allocation authority |
| tests/e2e/ planned operational.screens-qualification.spec.ts; actual existing journeys | Planned additional matrix cases | Real private API/replica; literal intermediate and source/effect oracles | Do not synthesize accepted API state through route mocks |
| Actual normal backend/contracts owners affected by discovered defect | Use actual services | Fix bounded producer/consumer discrepancy | No new workflow/enum or duplicate posting engine |

Use [04 source structure](../../04_Project_Structure.md), [33 coding](../../33_Development_and_Agent_Coding_Standards.md) and actual manifests/lockfile. Proposed test filenames identify reviewable intent, not existing executable scripts. Reuse normal owners and preserve unrelated changes.

#### 5. Ordered implementation steps

1. Run no-opening F34-01 PO100→receipt60→reserve/pick/ship30→close40→count 29 through normal screens; inspect every H/R/A/open quantity and exactly+60/−30/−1 movement contributions, separate from full sample.
2. Exercise PO draft line identities/contact/warehouse/cost/date changes, issue/cancel/close dialogs, arriving-now remaining 40 valid 40/invalid 41 and bin placements; explicit review not GET/mount posting.
3. Exercise complete deterministic SO preview/confirm or line shortage with Draft unchanged, changed-parent/revision/candidate cases and full one-warehouse review, no partial reservation/fallback.
4. Exercise pick queue/list, picked-return cancellation checklist unprechecked, tracking/full shipment, terminal denials and own reservations versus other-order stock using F34-02.
5. Exercise Pro transfer full dispatch/transit/destination receive and Draft-only cancellation; Starter historical reads remain, new Pro actions gate. No reversal/partial receipt workflow added.
6. Exercise count scope/capture, blank versus0, review/recount generation, fresh 9/stale away-back/floor 3/zero variance and blocking-order links; explicit review/post separate with truthful Posted/no-movement result.
7. Verify stable field-array IDs/reorder/removal and all required amounts/allocations/reasons/acknowledgements remain visible at review; stale/denied/accepted-refresh/unknown use common coordinator.
8. Fix real owners and affected consumers; T006/T007/T009 broaden lifecycle/layout/lane coverage while S01 transaction/race evidence stays independently required.

No direct balance/history/plan patch, fabricated accepted API result, lowered durability, hidden failure, router workaround or competing stock implementation substitutes for the normal outcome.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / unchanged boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S02-T004-AC-001 | Real proposal journey and all source/reference views | Correct independent intermediate/final 29/0/29/open 0 and three physical contributions; linked PO/receipt/SO/pick/shipment/count/movements, no hidden opening | AS-001-C01–C07; F34-01 | P12-S02-T004-VERIFY-001 |
| P12-S02-T004-AC-002 | PO drafts/issue/partial receipt/cancel/remainder closure | Stable lines, arriving-now bounds/bin placements and legal lifecycle explicit; invalid 41/foreign/inactive/stale deny truthfully without fabricated physical success | AS-002-C01–C06; AS-017-C05; F34-04 | P12-S02-T004-VERIFY-002 |
| P12-S02-T004-AC-003 | SO preview/whole reserve, pick/cancel/full shipment | Complete reviewed deterministic plan or shortage/no effect; picked goods require exact return acknowledgements, own commitments and terminal rules preserved, no split/partial shipment | AS-003-C01–C04; AS-006-C01–C06; F34-02/03 | P12-S02-T004-VERIFY-003 |
| P12-S02-T004-AC-004 | Pro transfer stages and Starter/read-only restrictions | Full source/transit/destination quantities and links exact; no after-dispatch cancel, demo action or Starter new command; historical accepted results remain readable | AS-007-C01–C06; AS-011/012; F34-05 | P12-S02-T004-VERIFY-004 |
| P12-S02-T004-AC-005 | Count entry/review/recount/post and stale/floor/zero | Blank distinct from 0, real fresh/stale/recount/floor blockers/actionable links; no partial/rebased count or invented zero movement, required reason/review retained | AS-008-C01–C06; F34-06 | P12-S02-T004-VERIFY-005 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, elapsed time, equal stock, screenshot or passed helper is not whole-system acceptance.

#### 7. Verification plan and actual results

| Planned procedure / location | AC/existing references | Independent oracle / required safe layer | Expected assertion | Result | Evidence/context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S02-T004-VERIFY-001 — planned; section 4 actual owner after script inspection | P12-S02-T004-AC-001; AS-001-C01–C07; F34-01 | Actual normal browser/API/replica plus literal source/event oracle; D34 owned synthetic targets | Exactly P12-S02-T004-AC-001 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T004-VERIFY-002 — planned; section 4 actual owner after script inspection | P12-S02-T004-AC-002; AS-002-C01–C06; AS-017-C05; F34-04 | Real normal screen/HTTP/source observations; D34 owned synthetic targets | Exactly P12-S02-T004-AC-002 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T004-VERIFY-003 — planned; section 4 actual owner after script inspection | P12-S02-T004-AC-003; AS-003-C01–C04; AS-006-C01–C06; F34-02/03 | Normal browser/server and independent source/reservation/physical facts; D34 owned synthetic targets | Exactly P12-S02-T004-AC-003 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T004-VERIFY-004 — planned; section 4 actual owner after script inspection | P12-S02-T004-AC-004; AS-007-C01–C06; AS-011/012; F34-05 | Actual normal private Pro/Starter/demo screen/server fixtures; D34 owned synthetic targets | Exactly P12-S02-T004-AC-004 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T004-VERIFY-005 — planned; section 4 actual owner after script inspection | P12-S02-T004-AC-005; AS-008-C01–C06; F34-06 | Actual normal browser/server with trusted independent snapshot/revision oracle; D34 owned synthetic targets | Exactly P12-S02-T004-AC-005 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |

Use D34's independent literal/source/byte manifests and the real normal API/replica for stock/security/recovery browser journeys. Component mocks may prove only a named presentation branch. DOM/pixels/emulation/Playwright WebKit cannot replace manual AT/native-device/actual host evidence. Gate retries=0; preserve first FAIL, fix context and meaningful affected reruns. Correct expected UNKNOWN behavior does not prove original rollback.

#### 8. Required record updates

| Owning record | Trigger and required update | Actual association | Initial state / authorization limit |
| --- | --- | --- | --- |
| This task, sprint/parent phase and actual evidence owner | Explicitly requested qualification/reconciliation: actual state, procedure/assertion/result, failed/fixed/rerun and earned contribution | Exact AC/VERIFY, candidate/change context, date/environment/layer/expected/actual/limitations | NOT STARTED / NOT RUN / NONE RECORDED |
| Existing D37/PROGRESS/HANDOFF/BLOCKERS/DECISIONS/release checklist | Only actual affected assigned records; forward/reverse branch bindings and precise later owner | Valid real source/procedure/evidence context, support/operational limitation and next action | No sibling/control/evidence file changed by current one-file request |
| Normal source/contracts and root Git task rule | Fix at owning module and affected consumers; future task-wise commit/phase merge only on actual completed authorized implementation scope | Reviewed change and affected proof; no unrelated staging/remote action | This authoring completes no implementation task or phase and performs no commit/merge |

Root development-first mode overrides routine template cadence. Ordinary feature coding does not automatically run these checks, create evidence or close records; missing required qualification stays open without stopping independent development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed change/procedure | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Document authoring only | No task execution | P12-S02-T004 local assertions | Future procedure specified; actual runtime observation absent | NOT RUN | NONE RECORDED; inspect actual dependencies before action |

| Receiving owner / remaining step | Earned state | Evidence/dependency | Remaining unqualified boundary | Concrete next action |
| --- | --- | --- | --- | --- |
| Next actual implementer then named consumer | Unassigned; NOT STARTED | P12-S02-T004; NONE RECORDED | Use these actual workflow states for responsive/AT matrices. S01 direct control/atomicity/race/replay remains a prerequisite, not proved by rendered success. | Consume only earned scope; bind exact remaining procedure/target/owner after execution; absent external atomic IDs remain UNBOUND |

Check the single canonical task checkbox only when actual implementation, required acceptance/verification, real evidence and assigned owning records agree. Local task completion is no blanket requirement/phase/release PASS. Keep passwords/session/CSRF/private payloads/raw operation keys/digests and restricted backup material out of ordinary notes.

### P12-S02-T005

**Qualify dashboard, report URLs and complete browser downloads**

- [ ] P12-S02-T005 complete: required implementation, acceptance/verification, real evidence and assigned owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status / implementer | NOT STARTED / Unassigned |
| Executing branch/worktree/candidate context | NONE RECORDED |
| Runtime verification / evidence | NOT RUN / NONE RECORDED |
| Blocker | No executing task assessed; inspect actual consumed prerequisites |

#### 1. Objective and scope

Qualify current read/query/drilldown/table behavior and actual browser CSV handling against S01's independent scope/byte oracles, with stale/access/error outcomes kept truthful.

Include normal owning source and required affected API/UI consumers. Later boundary: Provide exact current functional/download cases to T009 and T011. A download event or response header alone cannot prove full local bytes or actual deployed edge transfer.

#### 2. Exact requirements and contracts

| Existing requirement/child/check references | Exact owning specification | Independent local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-DSH-001/002; FR-INV-001–FR-INV-003; FR-REP-001–FR-REP-003; AS-013-C01–C07; AS-017-C06/C07/C14; V34-14/15/18/22 | D07/D17/D23; D27 §§7/8/10; D28 §§5/9/13; D30/D31; D34 F34-09/10 | P12-S02-T005-AC-001 through P12-S02-T005-AC-005; section 6 splits exact branches | Section 9; no whole-family PASS inferred |

Read the named sections and actual current source before editing. D29/D30/D31 retain storage/wire/consistency authority; D26/D27/D28 retain tokens/components/routes. No enum, endpoint, allocation, retry, UI path or target budget is invented by this task.

#### 3. Dependencies and readiness

| Producer/capability | Stage | Required observable prerequisite or output | Actual proof | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment/root execution mode | Entry | Actual assignment explicitly includes these qualification/evidence/reconciliation procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no repeat approval for already assigned work |
| P12-S01; P12-S01-T012; P12-S01-T013; P12-S01-T014 | Entry | Actual S01 consumed normal capability/source/oracle/current evidence, not just authored task or checked record | NONE RECORDED for this task | Verify exact referenced outputs and candidate compatibility; do not require this task's future success as entry | Consume valid unchanged evidence or leave precise prerequisite open |
| P12-S02-T001; P12-S02-T002 | Entry | Each listed task's actual consumed contribution from index and task scope | NOT RUN | A lower task number/plan filename is not readiness | Inspect actual dependency results; no task self-cycle |
| Run-owned normal app/replica/browser/fixtures | Before action | Synthetic identities/DB/ports/current target ownership, bounded settlement and safe cleanup; actual selected lane installed | NONE RECORDED | No private/deployed fallback, production fault route or implicit reset | Prove safe action target; unavailable lane remains unqualified |
| P12-S02-T005 local AC/VERIFY | Exit | Earn every required independent assertion at actual specified layer; affected fix/rerun and assigned records agree | NOT RUN | Earned output after procedure; not its own entry gate | Preserve failures/current gaps/precise later ownership |

#### 4. Existing implementation and expected files

| Actual or planned path/owner | Baseline or planned availability | Required responsibility | Consumer/boundary |
| --- | --- | --- | --- |
| frontend/src/ actual dashboard/inventory/movements/reports routes, URL/query and CSV owners | Inspect real P10/P11 consumers | Correct canonical query/forms/drilldowns/observations/download lifecycle | No client-owned stock totals/valuation or private blob query cache |
| tests/e2e/ planned reports.download-qualification.spec.ts; actual report/API suites | Planned normal browser/server assertions | Matching26/page 25+1, independent parser/complete downloaded bytes and response cases | Actual deployed edge Content-Length/negotiation/disconnect P13 |
| Actual backend report/CSV owners if affected | Consume D30/D31 exact endpoints/filters/checkpoint | Fix complete response/filter/encoding behavior at normal owner | Performance profiles T010/T011 separate from small fixture |

Use [04 source structure](../../04_Project_Structure.md), [33 coding](../../33_Development_and_Agent_Coding_Standards.md) and actual manifests/lockfile. Proposed test filenames identify reviewable intent, not existing executable scripts. Reuse normal owners and preserve unrelated changes.

#### 5. Ordered implementation steps

1. Use independent F34-09 stock/incoming 7+2=9/known-zero/low/transit facts and F34-10 exactly 26 matching IDs with foreign/date/warehouse exclusions; do not substitute sample 30 or production helper totals.
2. Apply search/filter/debounce/Enter/IME/sort/page-size/date/warehouse/bin state, reset page appropriately and restore compatible validated URL state on direct entry/back/forward; invalid filter never broadens silently.
3. Follow dashboard cards and source/reference/low-stock drilldowns; physical/reserved/available/incoming/transit and per-response generated observation stay distinct. Separate pages/exports may be new observations.
4. Verify workspace-local date boundaries/DST from S01 literal UTC instants and all four reports on both plans; Pro-only export and demo denial agree with current API, not stale cache.
5. Download from either page and independently parse full 26 matching rows and byte/header/BOM/CRLF/formula-safe encoding; discriminate attachment versus problem/media/decode/abort/partial failure.
6. Ensure pending/download errors/filename/object URL/resource release/current epoch semantics; blobs/bytes not persisted or stored as private TanStack Query data, HTML/login/JSON/partial body not labeled a complete file.
7. Recheck final Pro/access after encoding before headers via real normal checkpoint fixture; admission after downgrade denies, already admitted file may finish but stale browser context cannot expose it.
8. Fix real URL/report/export consumers and affected normal API; broad browser matrix T009, resource/row/byte measurements T011 and actual edge procedures P13 remain exact separate layers.

No direct balance/history/plan patch, fabricated accepted API result, lowered durability, hidden failure, router workaround or competing stock implementation substitutes for the normal outcome.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / unchanged boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S02-T005-AC-001 | Dashboard/inventory/movement filters and drilldown queries | Canonical filters/order/page reset/restoration and supported safe links match authoritative source meaning; known-zero versus unavailable and H/R/A/incoming/transit distinct | AS-017-C06; AS-013-C01/C02/C03; F34-09 | P12-S02-T005-VERIFY-001 |
| P12-S02-T005-AC-002 | All four reports, timezone/DST and request observations | Correct exact scope/date/sort and coherent per-response observation; both plans view reports, no frozen cross-request/pagetotal promise or invalid-filter broadening | AS-013-C02/C03/C07; D23/D30 | P12-S02-T005-VERIFY-002 |
| P12-S02-T005-AC-003 | CSV requested from page 1 or page 2 of 26 matches | Full independently parsed/encoded matching26, not25/1/visible page or seed30; correct attachment handling and current private Pro authorization | AS-013-C04/C05; AS-017-C14; F34-10 | P12-S02-T005-VERIFY-003 |
| P12-S02-T005-AC-004 | Problem, decode/media/partial transfer, abort or retired context | Truthful error/unknown transfer state; partial file never complete, no login HTML/JSON-as-CSV, no private blob persistence/cache; temporary URL/resources released | AS-017-C07/C14; D07/D23/D30 | P12-S02-T005-VERIFY-004 |
| P12-S02-T005-AC-005 | Access/Pro changes at final admission and public export attempt | Denied unadmitted attachment discarded; admitted response may finish; current epoch retires exposure. Demo denies without preparation and core reports remain available | AS-013-C06/C07; AS-010-C05/C06; V31-14 | P12-S02-T005-VERIFY-005 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, elapsed time, equal stock, screenshot or passed helper is not whole-system acceptance.

#### 7. Verification plan and actual results

| Planned procedure / location | AC/existing references | Independent oracle / required safe layer | Expected assertion | Result | Evidence/context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S02-T005-VERIFY-001 — planned; section 4 actual owner after script inspection | P12-S02-T005-AC-001; AS-017-C06; AS-013-C01/C02/C03; F34-09 | Real normal browser/server with independent source/ID facts; D34 owned synthetic targets | Exactly P12-S02-T005-AC-001 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T005-VERIFY-002 — planned; section 4 actual owner after script inspection | P12-S02-T005-AC-002; AS-013-C02/C03/C07; D23/D30 | Normal browser/API and independent UTC boundary/ID oracle; D34 owned synthetic targets | Exactly P12-S02-T005-AC-002 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T005-VERIFY-003 — planned; section 4 actual owner after script inspection | P12-S02-T005-AC-003; AS-013-C04/C05; AS-017-C14; F34-10 | Actual normal browser download/full local HTTP bytes and independent parser; D34 owned synthetic targets | Exactly P12-S02-T005-AC-003 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T005-VERIFY-004 — planned; section 4 actual owner after script inspection | P12-S02-T005-AC-004; AS-017-C07/C14; D07/D23/D30 | Real normal browser/network with labeled output interruption; no fake accepted server result; D34 owned synthetic targets | Exactly P12-S02-T005-AC-004 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T005-VERIFY-005 — planned; section 4 actual owner after script inspection | P12-S02-T005-AC-005; AS-013-C06/C07; AS-010-C05/C06; V31-14 | Real server checkpoint/normal plan/session and browser context observations; D34 owned synthetic targets | Exactly P12-S02-T005-AC-005 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |

Use D34's independent literal/source/byte manifests and the real normal API/replica for stock/security/recovery browser journeys. Component mocks may prove only a named presentation branch. DOM/pixels/emulation/Playwright WebKit cannot replace manual AT/native-device/actual host evidence. Gate retries=0; preserve first FAIL, fix context and meaningful affected reruns. Correct expected UNKNOWN behavior does not prove original rollback.

#### 8. Required record updates

| Owning record | Trigger and required update | Actual association | Initial state / authorization limit |
| --- | --- | --- | --- |
| This task, sprint/parent phase and actual evidence owner | Explicitly requested qualification/reconciliation: actual state, procedure/assertion/result, failed/fixed/rerun and earned contribution | Exact AC/VERIFY, candidate/change context, date/environment/layer/expected/actual/limitations | NOT STARTED / NOT RUN / NONE RECORDED |
| Existing D37/PROGRESS/HANDOFF/BLOCKERS/DECISIONS/release checklist | Only actual affected assigned records; forward/reverse branch bindings and precise later owner | Valid real source/procedure/evidence context, support/operational limitation and next action | No sibling/control/evidence file changed by current one-file request |
| Normal source/contracts and root Git task rule | Fix at owning module and affected consumers; future task-wise commit/phase merge only on actual completed authorized implementation scope | Reviewed change and affected proof; no unrelated staging/remote action | This authoring completes no implementation task or phase and performs no commit/merge |

Root development-first mode overrides routine template cadence. Ordinary feature coding does not automatically run these checks, create evidence or close records; missing required qualification stays open without stopping independent development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed change/procedure | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Document authoring only | No task execution | P12-S02-T005 local assertions | Future procedure specified; actual runtime observation absent | NOT RUN | NONE RECORDED; inspect actual dependencies before action |

| Receiving owner / remaining step | Earned state | Evidence/dependency | Remaining unqualified boundary | Concrete next action |
| --- | --- | --- | --- | --- |
| Next actual implementer then named consumer | Unassigned; NOT STARTED | P12-S02-T005; NONE RECORDED | Provide exact current functional/download cases to T009 and T011. A download event or response header alone cannot prove full local bytes or actual deployed edge transfer. | Consume only earned scope; bind exact remaining procedure/target/owner after execution; absent external atomic IDs remain UNBOUND |

Check the single canonical task checkbox only when actual implementation, required acceptance/verification, real evidence and assigned owning records agree. Local task completion is no blanket requirement/phase/release PASS. Keep passwords/session/CSRF/private payloads/raw operation keys/digests and restricted backup material out of ordinary notes.

### P12-S02-T006

**Qualify truthful outcome, dirty navigation and access lifetimes**

- [ ] P12-S02-T006 complete: required implementation, acceptance/verification, real evidence and assigned owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status / implementer | NOT STARTED / Unassigned |
| Executing branch/worktree/candidate context | NONE RECORDED |
| Runtime verification / evidence | NOT RUN / NONE RECORDED |
| Blocker | No executing task assessed; inspect actual consumed prerequisites |

#### 1. Objective and scope

Qualify actual user-visible outcomes across the complete current matrix without losing original intent or crossing principal/demo epochs. Separate app-controlled dirty guards from actual native history/unload limits.

Include normal owning source and required affected API/UI consumers. Later boundary: T009 repeats required lifetimes on actual current lanes/AT. Actual restored session/accepted-tail/operator recovery is P13, not inferred from ordinary reload.

#### 2. Exact requirements and contracts

| Existing requirement/child/check references | Exact owning specification | Independent local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-APP-003; NFR-007/008; AS-005-C01–C08; AS-010-C05/C06; AS-017-C07/C08/C14; V31-16; V34-19 | D07/D12/D13/D24; D27 §§5/8/10/11; D28 §§3/6/13; D31 §§5–7/16; D34 §§10/13.2 | P12-S02-T006-AC-001 through P12-S02-T006-AC-006; section 6 splits exact branches | Section 9; no whole-family PASS inferred |

Read the named sections and actual current source before editing. D29/D30/D31 retain storage/wire/consistency authority; D26/D27/D28 retain tokens/components/routes. No enum, endpoint, allocation, retry, UI path or target budget is invented by this task.

#### 3. Dependencies and readiness

| Producer/capability | Stage | Required observable prerequisite or output | Actual proof | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment/root execution mode | Entry | Actual assignment explicitly includes these qualification/evidence/reconciliation procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no repeat approval for already assigned work |
| P12-S01; P12-S01-T011; P12-S01-T012; P12-S01-T013 | Entry | Actual S01 consumed normal capability/source/oracle/current evidence, not just authored task or checked record | NONE RECORDED for this task | Verify exact referenced outputs and candidate compatibility; do not require this task's future success as entry | Consume valid unchanged evidence or leave precise prerequisite open |
| P12-S02-T001; P12-S02-T002; P12-S02-T003; P12-S02-T004; P12-S02-T005 | Entry | Each listed task's actual consumed contribution from index and task scope | NOT RUN | A lower task number/plan filename is not readiness | Inspect actual dependency results; no task self-cycle |
| Run-owned normal app/replica/browser/fixtures | Before action | Synthetic identities/DB/ports/current target ownership, bounded settlement and safe cleanup; actual selected lane installed | NONE RECORDED | No private/deployed fallback, production fault route or implicit reset | Prove safe action target; unavailable lane remains unqualified |
| P12-S02-T006 local AC/VERIFY | Exit | Earn every required independent assertion at actual specified layer; affected fix/rerun and assigned records agree | NOT RUN | Earned output after procedure; not its own entry gate | Preserve failures/current gaps/precise later ownership |

#### 4. Existing implementation and expected files

| Actual or planned path/owner | Baseline or planned availability | Required responsibility | Consumer/boundary |
| --- | --- | --- | --- |
| frontend/src/ actual query/access/outcome/marker/form/navigation coordinator owners | Inspect existing S01 implementation and real functional proof | Fix captured context, dirty baselines, recovery, late callback and no-queue consumers | No reconstruction/persistence of full stock commands |
| tests/e2e/ planned outcome.navigation-lifetimes.spec.ts; actual S01 recovery suites | Planned broader real browser cases | Real committed response suppression and source lookup, normal non-keyed saves | Mocks only explicitly labeled presentation cases |
| Actual backend operation lookup/replay/current-session owners if affected | Reuse D30/D31 exact normal contract | Fix precise source/current authority/accepted identity defects coherently | No public result proxy or pending/failed/TTL ledger |

Use [04 source structure](../../04_Project_Structure.md), [33 coding](../../33_Development_and_Agent_Coding_Standards.md) and actual manifests/lockfile. Proposed test filenames identify reviewable intent, not existing executable scripts. Reuse normal owners and preserve unrelated changes.

#### 5. Ordered implementation steps

1. Exercise first load/offline paused/no-match/known-zero/read-error/background-stale/dirty/pending/definite rejection/accepted-refresh-warning/unknown independently; no fake zero or optimistic stock effect.
2. Edit a form, change parent/reorder/remove lines and refetch conflicting server data; preserve reviewed baseline/input/revision until explicit discard/review/reload, no silent advance.
3. Exercise app-controlled link/Back/Cancel/modal dismiss with stay/leave behavior; test actual native SPA Back/Forward, hard reload, cross-origin exit and tab close separately with real user activation and actual supported warning behavior.
4. During a real committed operation suppress output and navigate/unmount/abort; accepted result remains accepted when known, app-lifetime outcome survives route changes and navigation never proves rollback.
5. Verify original-principal minimal marker before dispatch (20 entries/2 KiB), four 1/2/4/8-second authorized read lookups and Retry-After; reload losing body cannot reconstruct allocation/return/reason command or guess with new key.
6. Exercise logout start/failure/success, demo/private return, tabs/pageshow/reconnect and late 401/query/mutation/toast/nav/download effects. Guard every callback by captured principal/epoch, hide original markers in demo and refresh owner/CSRF on return.
7. Exercise non-keyed profile/workspace/plan/count-review response loss through canonical current-state inspection, not stock marker/ledger/automatic retry; later no-op/reject cannot settle earlier uncertain save.
8. Record native-warning limitations without private form persistence/router-mode switch/private APIs or loss of outcome recovery. Current app-controlled required guard defects stay open.

No direct balance/history/plan patch, fabricated accepted API result, lowered durability, hidden failure, router workaround or competing stock implementation substitutes for the normal outcome.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / unchanged boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S02-T006-AC-001 | Loading, offline, empty, error, stale, pending and distinct mutation outcomes | Actionable distinct states, no fabricated zeros/phantom success; known accepted plus refresh failure stays accepted; no later failure settles earlier intent | AS-017-C07; AS-005-C02/C05/C07 | P12-S02-T006-VERIFY-001 |
| P12-S02-T006-AC-002 | Dirty refetch/reorder/parent changes and app-controlled leave/stay | Original input/reviewed source retained, no silent overwrite/rebase; required stay/leave/discard guards usable and stable line/error identity maintained | AS-017-C08; D27 §5; D28 §6 | P12-S02-T006-VERIFY-002 |
| P12-S02-T006-AC-003 | Actual native history/reload/exit/close behavior | Actual supported warning scope recorded separately; no custom-warning guarantee/router-mode workaround; missing warning cannot lose recovery or imply server cancel/rollback | AS-017-C08; D34 §13.2 | P12-S02-T006-VERIFY-003 |
| P12-S02-T006-AC-004 | Real committed lost output/unmount/reload with or without original body | Original accepted identity resolves current-authorized; minimal 20-entry/2 KiB marker and bounded 1/2/4/8-second reads; lost full body never reconstructed or reposted with replacement key | AS-005-C01–C08; V31-16; D31 §16 | P12-S02-T006-VERIFY-004 |
| P12-S02-T006-AC-005 | Private/demo/logout/relogin/tab/late callback and download | Captured principal/epoch guards every query/mutation/401/toast/nav/tab effect; private DTO/forms/CSRF/CSV retired, hidden marker not resolved in demo, no queued offline/reconnect mutation | AS-010-C05/C06; AS-017-C14; D07/D13 | P12-S02-T006-VERIFY-005 |
| P12-S02-T006-AC-006 | Non-keyed settings/plan/count-review response uncertainty | Current authorized canonical-state inspection; no invented keyed ledger/stock marker/replay or false original rollback from later no-op/rejection | AS-017-C07/C08/C13; D12/D24/D31 | P12-S02-T006-VERIFY-006 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, elapsed time, equal stock, screenshot or passed helper is not whole-system acceptance.

#### 7. Verification plan and actual results

| Planned procedure / location | AC/existing references | Independent oracle / required safe layer | Expected assertion | Result | Evidence/context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S02-T006-VERIFY-001 — planned; section 4 actual owner after script inspection | P12-S02-T006-AC-001; AS-017-C07; AS-005-C02/C05/C07 | Actual normal UI/server plus clearly labeled component presentation branches; D34 owned synthetic targets | Exactly P12-S02-T006-AC-001 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T006-VERIFY-002 — planned; section 4 actual owner after script inspection | P12-S02-T006-AC-002; AS-017-C08; D27 §5; D28 §6 | Real normal browser forms and conflicting normal server edit; D34 owned synthetic targets | Exactly P12-S02-T006-AC-002 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T006-VERIFY-003 — planned; section 4 actual owner after script inspection | P12-S02-T006-AC-003; AS-017-C08; D34 §13.2 | Actual selected declarative router and native browser user activation/history/unload procedure; D34 owned synthetic targets | Exactly P12-S02-T006-AC-003 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T006-VERIFY-004 — planned; section 4 actual owner after script inspection | P12-S02-T006-AC-004; AS-005-C01–C08; V31-16; D31 §16 | Real normal API/replica majority evidence and actual browser storage/navigation; output suppression labeled; D34 owned synthetic targets | Exactly P12-S02-T006-AC-004 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T006-VERIFY-005 — planned; section 4 actual owner after script inspection | P12-S02-T006-AC-005; AS-010-C05/C06; AS-017-C14; D07/D13 | Actual browser/server sessions and current context race observation; D34 owned synthetic targets | Exactly P12-S02-T006-AC-005 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T006-VERIFY-006 — planned; section 4 actual owner after script inspection | P12-S02-T006-AC-006; AS-017-C07/C08/C13; D12/D24/D31 | Real normal non-keyed response suppression and independent current source facts; D34 owned synthetic targets | Exactly P12-S02-T006-AC-006 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |

Use D34's independent literal/source/byte manifests and the real normal API/replica for stock/security/recovery browser journeys. Component mocks may prove only a named presentation branch. DOM/pixels/emulation/Playwright WebKit cannot replace manual AT/native-device/actual host evidence. Gate retries=0; preserve first FAIL, fix context and meaningful affected reruns. Correct expected UNKNOWN behavior does not prove original rollback.

#### 8. Required record updates

| Owning record | Trigger and required update | Actual association | Initial state / authorization limit |
| --- | --- | --- | --- |
| This task, sprint/parent phase and actual evidence owner | Explicitly requested qualification/reconciliation: actual state, procedure/assertion/result, failed/fixed/rerun and earned contribution | Exact AC/VERIFY, candidate/change context, date/environment/layer/expected/actual/limitations | NOT STARTED / NOT RUN / NONE RECORDED |
| Existing D37/PROGRESS/HANDOFF/BLOCKERS/DECISIONS/release checklist | Only actual affected assigned records; forward/reverse branch bindings and precise later owner | Valid real source/procedure/evidence context, support/operational limitation and next action | No sibling/control/evidence file changed by current one-file request |
| Normal source/contracts and root Git task rule | Fix at owning module and affected consumers; future task-wise commit/phase merge only on actual completed authorized implementation scope | Reviewed change and affected proof; no unrelated staging/remote action | This authoring completes no implementation task or phase and performs no commit/merge |

Root development-first mode overrides routine template cadence. Ordinary feature coding does not automatically run these checks, create evidence or close records; missing required qualification stays open without stopping independent development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed change/procedure | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Document authoring only | No task execution | P12-S02-T006 local assertions | Future procedure specified; actual runtime observation absent | NOT RUN | NONE RECORDED; inspect actual dependencies before action |

| Receiving owner / remaining step | Earned state | Evidence/dependency | Remaining unqualified boundary | Concrete next action |
| --- | --- | --- | --- | --- |
| Next actual implementer then named consumer | Unassigned; NOT STARTED | P12-S02-T006; NONE RECORDED | T009 repeats required lifetimes on actual current lanes/AT. Actual restored session/accepted-tail/operator recovery is P13, not inferred from ordinary reload. | Consume only earned scope; bind exact remaining procedure/target/owner after execution; absent external atomic IDs remain UNBOUND |

Check the single canonical task checkbox only when actual implementation, required acceptance/verification, real evidence and assigned owning records agree. Local task completion is no blanket requirement/phase/release PASS. Keep passwords/session/CSRF/private payloads/raw operation keys/digests and restricted backup material out of ordinary notes.

### P12-S02-T007

**Qualify responsive layout, rendered tokens and visual regressions**

- [ ] P12-S02-T007 complete: required implementation, acceptance/verification, real evidence and assigned owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status / implementer | NOT STARTED / Unassigned |
| Executing branch/worktree/candidate context | NONE RECORDED |
| Runtime verification / evidence | NOT RUN / NONE RECORDED |
| Blocker | No executing task assessed; inspect actual consumed prerequisites |

#### 1. Objective and scope

Qualify actual assembled layouts and semantic visual states at every required screen/representative viewport and user style setting. Preserve readable forms/reviews, local table access and focus rather than shrinking essential content.

Include normal owning source and required affected API/UI consumers. Later boundary: T009 qualifies actual browser/manual AT matrix. Native mobile soft keyboard/VoiceOver/TalkBack remain explicit extensions before client-support claims.

#### 2. Exact requirements and contracts

| Existing requirement/child/check references | Exact owning specification | Independent local acceptance | Remaining owner |
| --- | --- | --- | --- |
| NFR-006/007; AS-017-C09/C10/C11/C12; V34-18/24; P12-V22 | D08; D26 §§3–12; D27; D28 §13; D34 §13.3 | P12-S02-T007-AC-001 through P12-S02-T007-AC-005; section 6 splits exact branches | Section 9; no whole-family PASS inferred |

Read the named sections and actual current source before editing. D29/D30/D31 retain storage/wire/consistency authority; D26/D27/D28 retain tokens/components/routes. No enum, endpoint, allocation, retry, UI path or target budget is invented by this task.

#### 3. Dependencies and readiness

| Producer/capability | Stage | Required observable prerequisite or output | Actual proof | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment/root execution mode | Entry | Actual assignment explicitly includes these qualification/evidence/reconciliation procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no repeat approval for already assigned work |
| P12-S01; P12-S01-T016 | Entry | Actual S01 consumed normal capability/source/oracle/current evidence, not just authored task or checked record | NONE RECORDED for this task | Verify exact referenced outputs and candidate compatibility; do not require this task's future success as entry | Consume valid unchanged evidence or leave precise prerequisite open |
| P12-S02-T001; P12-S02-T002; P12-S02-T003; P12-S02-T004; P12-S02-T005; P12-S02-T006 | Entry | Each listed task's actual consumed contribution from index and task scope | NOT RUN | A lower task number/plan filename is not readiness | Inspect actual dependency results; no task self-cycle |
| Run-owned normal app/replica/browser/fixtures | Before action | Synthetic identities/DB/ports/current target ownership, bounded settlement and safe cleanup; actual selected lane installed | NONE RECORDED | No private/deployed fallback, production fault route or implicit reset | Prove safe action target; unavailable lane remains unqualified |
| P12-S02-T007 local AC/VERIFY | Exit | Earn every required independent assertion at actual specified layer; affected fix/rerun and assigned records agree | NOT RUN | Earned output after procedure; not its own entry gate | Preserve failures/current gaps/precise later ownership |

#### 4. Existing implementation and expected files

| Actual or planned path/owner | Baseline or planned availability | Required responsibility | Consumer/boundary |
| --- | --- | --- | --- |
| frontend/src/ actual token stylesheet/theme aliases/shared layout/components and screen owners | Inspect D26 implementation/computed styles | Fix semantic colors, dimensions, wrapping, sticky/portal/focus and responsive composition | No new palette/theme/density preference or arbitrary per-screen token duplication |
| tests/e2e/ planned responsive.visual-qualification.spec.ts; existing visual baselines | Planned actual browser/visual assertions | Controlled synthetic layout/fonts/nonessential animation and reviewed pixel differences | No auto-accept/repaint stock values or screenshot-only conformance claim |
| Existing task evidence owner for manual style/zoom observations | Only explicitly assigned actual evidence | Record actual viewport/DPR/settings/focus/contrast and limitations | No screenshot or artifact generated by this authoring |

Use [04 source structure](../../04_Project_Structure.md), [33 coding](../../33_Development_and_Agent_Coding_Standards.md) and actual manifests/lockfile. Proposed test filenames identify reviewable intent, not existing executable scripts. Reuse normal owners and preserve unrelated changes.

#### 5. Ordered implementation steps

1. Evaluate every actual screen at narrow 390 and desktop 1440; representative login/master/order/count/report/billing/demo/landing at 320×800,390×844,768×1024,1024×768,1440×900.
2. Use long/Unicode labels, many lines, reasons/errors/statuses/empty/stale/unknown panels and both-plan/demo notices. Forms/detail/reviews stack and keep quantities/allocations/acknowledgements/actions visible.
3. At actual 200% text/browser zoom and 320 CSS-pixel equivalent reflow, inspect every essential action/label/focus with real settings; no CSS scale pretending to be text zoom or page-wide overflow hidden by smaller fonts.
4. Apply user text spacing, forced colors and reduced motion; check rest/hover/pressed/focus/selected/error/disabled/busy/read-only colors and indicators, meaningful content beyond color.
5. Measure D26 approved contrast pairs on actual adjacent computed colors (ordinary 4.5:1, applicable large/control 3:1), focus rings and actual default/compact hit targets rather than SVG dimensions.
6. Exercise real sticky header/demo notice/action bars and nested dialog/popover bounds; local labeled scroll only for genuine two-dimensional tables, not an excuse to conceal review/form content.
7. Inspect portrait/landscape touch emulation and responsive navigation; actual physical mobile keyboard occlusion remains native-extension evidence before claim.
8. Review intentional pixel changes against behavior and source facts; fix shared/owning layouts and affected screens, preserving valid baselines rather than blindly accepting diffs.

No direct balance/history/plan patch, fabricated accepted API result, lowered durability, hidden failure, router workaround or competing stock implementation substitutes for the normal outcome.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / unchanged boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S02-T007-AC-001 | Every screen 390/1440 and all representative viewport sizes | Readable complete forms/details/reviews/actions/errors/notices and locally scrollable actual tables; no hidden required quantities or page-wide overflow | AS-017-C10; D26/D28/D34 | P12-S02-T007-VERIFY-001 |
| P12-S02-T007-AC-002 | Actual200% text/zoom,320 CSS reflow and user spacing | Essential content/actions/focus remain readable/reachable without shrinking text or CSS-scale substitution; applicable table exception usable | AS-017-C10; D34 §13.3 | P12-S02-T007-VERIFY-002 |
| P12-S02-T007-AC-003 | Contrast/focus/state/dimension tokens and targets | Actual rendered semantic pairs/indicators meet owning contrast requirements and D26 default/compact targets; status beyond color, focus not clipped/obscured | AS-017-C09/C10; D26 §§4/6 | P12-S02-T007-VERIFY-003 |
| P12-S02-T007-AC-004 | Forced colors/reduced motion/sticky portals/touch orientation | Meaning/focus/recovery/actions persist and child overlays remain usable; touch emulation scoped honestly, no physical soft-keyboard guarantee | AS-017-C09/C10; D27 §§9/11 | P12-S02-T007-VERIFY-004 |
| P12-S02-T007-AC-005 | Changed visual baselines and privacy reviewed | Synthetic deterministic actual screens reviewed for real intended behavior; no auto-accepting regression, repaint/mock capture, secret metadata or whole-WCAG claim from pixels | AS-017-C10/C11; V34-24 | P12-S02-T007-VERIFY-005 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, elapsed time, equal stock, screenshot or passed helper is not whole-system acceptance.

#### 7. Verification plan and actual results

| Planned procedure / location | AC/existing references | Independent oracle / required safe layer | Expected assertion | Result | Evidence/context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S02-T007-VERIFY-001 — planned; section 4 actual owner after script inspection | P12-S02-T007-AC-001; AS-017-C10; D26/D28/D34 | Actual browser pixels/computed geometry with synthetic long/state fixtures; D34 owned synthetic targets | Exactly P12-S02-T007-AC-001 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T007-VERIFY-002 — planned; section 4 actual owner after script inspection | P12-S02-T007-AC-002; AS-017-C10; D34 §13.3 | Actual supported browser zoom/style settings and manual visual/keyboard review; D34 owned synthetic targets | Exactly P12-S02-T007-AC-002 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T007-VERIFY-003 — planned; section 4 actual owner after script inspection | P12-S02-T007-AC-003; AS-017-C09/C10; D26 §§4/6 | Computed adjacent colors/target geometry plus actual visual/keyboard observation; D34 owned synthetic targets | Exactly P12-S02-T007-AC-003 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T007-VERIFY-004 — planned; section 4 actual owner after script inspection | P12-S02-T007-AC-004; AS-017-C09/C10; D27 §§9/11 | Actual browser/OS styles plus labeled Chromium/WebKit touch emulation; D34 owned synthetic targets | Exactly P12-S02-T007-AC-004 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T007-VERIFY-005 — planned; section 4 actual owner after script inspection | P12-S02-T007-AC-005; AS-017-C10/C11; V34-24 | Actual before/after pixel/context/source review, independent semantic checks retained; D34 owned synthetic targets | Exactly P12-S02-T007-AC-005 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |

Use D34's independent literal/source/byte manifests and the real normal API/replica for stock/security/recovery browser journeys. Component mocks may prove only a named presentation branch. DOM/pixels/emulation/Playwright WebKit cannot replace manual AT/native-device/actual host evidence. Gate retries=0; preserve first FAIL, fix context and meaningful affected reruns. Correct expected UNKNOWN behavior does not prove original rollback.

#### 8. Required record updates

| Owning record | Trigger and required update | Actual association | Initial state / authorization limit |
| --- | --- | --- | --- |
| This task, sprint/parent phase and actual evidence owner | Explicitly requested qualification/reconciliation: actual state, procedure/assertion/result, failed/fixed/rerun and earned contribution | Exact AC/VERIFY, candidate/change context, date/environment/layer/expected/actual/limitations | NOT STARTED / NOT RUN / NONE RECORDED |
| Existing D37/PROGRESS/HANDOFF/BLOCKERS/DECISIONS/release checklist | Only actual affected assigned records; forward/reverse branch bindings and precise later owner | Valid real source/procedure/evidence context, support/operational limitation and next action | No sibling/control/evidence file changed by current one-file request |
| Normal source/contracts and root Git task rule | Fix at owning module and affected consumers; future task-wise commit/phase merge only on actual completed authorized implementation scope | Reviewed change and affected proof; no unrelated staging/remote action | This authoring completes no implementation task or phase and performs no commit/merge |

Root development-first mode overrides routine template cadence. Ordinary feature coding does not automatically run these checks, create evidence or close records; missing required qualification stays open without stopping independent development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed change/procedure | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Document authoring only | No task execution | P12-S02-T007 local assertions | Future procedure specified; actual runtime observation absent | NOT RUN | NONE RECORDED; inspect actual dependencies before action |

| Receiving owner / remaining step | Earned state | Evidence/dependency | Remaining unqualified boundary | Concrete next action |
| --- | --- | --- | --- | --- |
| Next actual implementer then named consumer | Unassigned; NOT STARTED | P12-S02-T007; NONE RECORDED | T009 qualifies actual browser/manual AT matrix. Native mobile soft keyboard/VoiceOver/TalkBack remain explicit extensions before client-support claims. | Consume only earned scope; bind exact remaining procedure/target/owner after execution; absent external atomic IDs remain UNBOUND |

Check the single canonical task checkbox only when actual implementation, required acceptance/verification, real evidence and assigned owning records agree. Local task completion is no blanket requirement/phase/release PASS. Keep passwords/session/CSRF/private payloads/raw operation keys/digests and restricted backup material out of ordinary notes.

### P12-S02-T008

**Qualify public landing, fixed demo and real capture presentation**

- [ ] P12-S02-T008 complete: required implementation, acceptance/verification, real evidence and assigned owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status / implementer | NOT STARTED / Unassigned |
| Executing branch/worktree/candidate context | NONE RECORDED |
| Runtime verification / evidence | NOT RUN / NONE RECORDED |
| Blocker | No executing task assessed; inspect actual consumed prerequisites |

#### 1. Objective and scope

Qualify the actual portfolio entry and complete allowed read-only demo, using S01's verified source/capture facts without borrowing private authority or presenting synthetic mockups as application evidence.

Include normal owning source and required affected API/UI consumers. Later boundary: T009 covers final current public/browser/AT matrix. Actual deployed public URLs/headers/edge/restore/custody and final portfolio publication remain P13.

#### 2. Exact requirements and contracts

| Existing requirement/child/check references | Exact owning specification | Independent local acceptance | Remaining owner |
| --- | --- | --- | --- |
| FR-PUB-001–FR-PUB-003; FR-DEM-001–FR-DEM-003; FR-PLN-001; AS-010-C01–C06; AS-017-C01/C11/C12/C13 | D24/D25/D28 §§3/4/7; D30 public projections; D32; D34 F34-11/14 | P12-S02-T008-AC-001 through P12-S02-T008-AC-005; section 6 splits exact branches | Section 9; no whole-family PASS inferred |

Read the named sections and actual current source before editing. D29/D30/D31 retain storage/wire/consistency authority; D26/D27/D28 retain tokens/components/routes. No enum, endpoint, allocation, retry, UI path or target budget is invented by this task.

#### 3. Dependencies and readiness

| Producer/capability | Stage | Required observable prerequisite or output | Actual proof | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment/root execution mode | Entry | Actual assignment explicitly includes these qualification/evidence/reconciliation procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no repeat approval for already assigned work |
| P12-S01; P12-S01-T013; P12-S01-T015 | Entry | Actual S01 consumed normal capability/source/oracle/current evidence, not just authored task or checked record | NONE RECORDED for this task | Verify exact referenced outputs and candidate compatibility; do not require this task's future success as entry | Consume valid unchanged evidence or leave precise prerequisite open |
| P12-S02-T001; P12-S02-T002; P12-S02-T005; P12-S02-T006; P12-S02-T007 | Entry | Each listed task's actual consumed contribution from index and task scope | NOT RUN | A lower task number/plan filename is not readiness | Inspect actual dependency results; no task self-cycle |
| Run-owned normal app/replica/browser/fixtures | Before action | Synthetic identities/DB/ports/current target ownership, bounded settlement and safe cleanup; actual selected lane installed | NONE RECORDED | No private/deployed fallback, production fault route or implicit reset | Prove safe action target; unavailable lane remains unqualified |
| P12-S02-T008 local AC/VERIFY | Exit | Earn every required independent assertion at actual specified layer; affected fix/rerun and assigned records agree | NOT RUN | Earned output after procedure; not its own entry gate | Preserve failures/current gaps/precise later ownership |

#### 4. Existing implementation and expected files

| Actual or planned path/owner | Baseline or planned availability | Required responsibility | Consumer/boundary |
| --- | --- | --- | --- |
| frontend/src/ actual landing/demo/shell/FAQ/plan/screenshot composition owners | P11-S02/S03 real producer required | Fix readable honest public content, exact links/anchors and fixed read-only routes | No private bootstrap, mutation forms, signup/payment or demo owner credentials |
| frontend/public/images/screenshots/ actual three WebP assets and capture provenance | Inspect actual files/context from same verified D32 sample | Verify pixels/alternatives/captions/metadata and responsive composition | Regenerate only during later assigned actual screen-capture work if necessary |
| tests/e2e/ planned public.demo-qualification.spec.ts; normal public API source | Planned broader public/browser states | Real allowed reads, redactions/network independence and direct-write denial reuse | No public seed/reset/operation proxy or private fallback |

Use [04 source structure](../../04_Project_Structure.md), [33 coding](../../33_Development_and_Agent_Coding_Standards.md) and actual manifests/lockfile. Proposed test filenames identify reviewable intent, not existing executable scripts. Reuse normal owners and preserve unrelated changes.

#### 5. Ordered implementation steps

1. Review full landing header/hero/benefits/workflow/screens/plans/eight-topic FAQ/closing section and anchors #workflow/#screens/#plans/#faq. Explore Demo→/demo, Sign in→/login; no broken placeholder/deferred feature claim.
2. Verify static one-SKU 100→60→30→ship→close40→count 29 arithmetic and exactly three physical contributions, distinct from actual multi-product sample 30 movements.
3. Verify Starter $0/Pro $29 USD/month illustrative simulated/no-charge, one owner/cap 1/3, both core/four reports and private Pro transfer/CSV; no workspace-currency price conversion or live payment/signup.
4. Browse every D28 allowed demo read route and both sample warehouses, source/reference/transfer/history/settings overview/billing read-only views; denied form/action suffixes do not become owner forms.
5. Inspect persistent sample/demo indicator, reachable restriction explanation, synthetic contacts/actors/public aliases and safe no-data/unavailable binding. Direct recognized write/CSV denials remain server-proved by S01.
6. Verify public landing/demo network/cache privacy with and without existing owner cookie: no private operational /me/billing/dashboard/CSRF bootstrap on static landing; explicit sign-in bootstrap remains permitted.
7. Review three real same-sample dashboard/inventory/sales WebP captures and manifest/revision/route/generated source identity/date/scope/viewport provenance, alt/caption, useful scaling and metadata privacy; no AI/mock/repaint/final placeholder.
8. Check FAQ disclosure, anchor focus/scroll, image/gallery layout and actual no-fallback/error states across responsive/AT lanes. Fix normal owners without altering accepted seed/private data.

No direct balance/history/plan patch, fabricated accepted API result, lowered durability, hidden failure, router workaround or competing stock implementation substitutes for the normal outcome.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / unchanged boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S02-T008-AC-001 | Full public content, anchors and both entry points | Accurate supported features, eight FAQ meanings, labeled workflow and exact links; no mock production/deferred/integration/adoption claims or placeholder destination | AS-017-C01/C11; FR-PUB-001–FR-PUB-003; D25 | P12-S02-T008-VERIFY-001 |
| P12-S02-T008-AC-002 | Static workflow and simulated plan comparison | One-SKU quantities/three contributions and Starter 0/Pro 29 USD/month/cap 1/3/one-owner/core/report/Pro actions accurate and visibly simulated/no-charge | AS-017-C11; FR-PLN-001; D24/D25 | P12-S02-T008-VERIFY-002 |
| P12-S02-T008-AC-003 | All allowed demo reads, both warehouses and excluded suffixes | Persistent fixed synthetic Pro read-only context, redacted safe links/history and read-only settings; owner cookie does not elevate, unlisted forms/actions unavailable | AS-010-C01–C06; AS-017-C12/C13; D28/D30 | P12-S02-T008-VERIFY-003 |
| P12-S02-T008-AC-004 | Landing/demo network, unavailable binding and cache/epoch privacy | No private operational/bootstrap dependency or fixed-sample fallback/GET repair; original private data/markers hidden and direct writes/CSV deny without business effect | AS-010-C03–C06; AS-017-C07/C12 | P12-S02-T008-VERIFY-004 |
| P12-S02-T008-AC-005 | Actual three WebP screens, alt/captions/provenance and FAQ usability | Real same verified sample screens and contextual safe provenance, responsive useful alternatives/keyboard FAQ; no synthetic capture substituted or image used as API/seed/restore proof | AS-017-C09/C10/C11; D25/D32 | P12-S02-T008-VERIFY-005 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, elapsed time, equal stock, screenshot or passed helper is not whole-system acceptance.

#### 7. Verification plan and actual results

| Planned procedure / location | AC/existing references | Independent oracle / required safe layer | Expected assertion | Result | Evidence/context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S02-T008-VERIFY-001 — planned; section 4 actual owner after script inspection | P12-S02-T008-AC-001; AS-017-C01/C11; FR-PUB-001–FR-PUB-003; D25 | Actual browser/semantic/content review against requirements and source facts; D34 owned synthetic targets | Exactly P12-S02-T008-AC-001 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T008-VERIFY-002 — planned; section 4 actual owner after script inspection | P12-S02-T008-AC-002; AS-017-C11; FR-PLN-001; D24/D25 | Independent literal arithmetic/content assertions, not stock-post API calls; D34 owned synthetic targets | Exactly P12-S02-T008-AC-002 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T008-VERIFY-003 — planned; section 4 actual owner after script inspection | P12-S02-T008-AC-003; AS-010-C01–C06; AS-017-C12/C13; D28/D30 | Real normal public API/browser with private/foreign/sample bindings; D34 owned synthetic targets | Exactly P12-S02-T008-AC-003 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T008-VERIFY-004 — planned; section 4 actual owner after script inspection | P12-S02-T008-AC-004; AS-010-C03–C06; AS-017-C07/C12 | Actual browser network/source observations plus valid S01 direct server proof; D34 owned synthetic targets | Exactly P12-S02-T008-AC-004 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T008-VERIFY-005 — planned; section 4 actual owner after script inspection | P12-S02-T008-AC-005; AS-017-C09/C10/C11; D25/D32 | Actual real image/pixel/metadata/manifest review and browser/keyboard; D34 owned synthetic targets | Exactly P12-S02-T008-AC-005 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |

Use D34's independent literal/source/byte manifests and the real normal API/replica for stock/security/recovery browser journeys. Component mocks may prove only a named presentation branch. DOM/pixels/emulation/Playwright WebKit cannot replace manual AT/native-device/actual host evidence. Gate retries=0; preserve first FAIL, fix context and meaningful affected reruns. Correct expected UNKNOWN behavior does not prove original rollback.

#### 8. Required record updates

| Owning record | Trigger and required update | Actual association | Initial state / authorization limit |
| --- | --- | --- | --- |
| This task, sprint/parent phase and actual evidence owner | Explicitly requested qualification/reconciliation: actual state, procedure/assertion/result, failed/fixed/rerun and earned contribution | Exact AC/VERIFY, candidate/change context, date/environment/layer/expected/actual/limitations | NOT STARTED / NOT RUN / NONE RECORDED |
| Existing D37/PROGRESS/HANDOFF/BLOCKERS/DECISIONS/release checklist | Only actual affected assigned records; forward/reverse branch bindings and precise later owner | Valid real source/procedure/evidence context, support/operational limitation and next action | No sibling/control/evidence file changed by current one-file request |
| Normal source/contracts and root Git task rule | Fix at owning module and affected consumers; future task-wise commit/phase merge only on actual completed authorized implementation scope | Reviewed change and affected proof; no unrelated staging/remote action | This authoring completes no implementation task or phase and performs no commit/merge |

Root development-first mode overrides routine template cadence. Ordinary feature coding does not automatically run these checks, create evidence or close records; missing required qualification stays open without stopping independent development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed change/procedure | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Document authoring only | No task execution | P12-S02-T008 local assertions | Future procedure specified; actual runtime observation absent | NOT RUN | NONE RECORDED; inspect actual dependencies before action |

| Receiving owner / remaining step | Earned state | Evidence/dependency | Remaining unqualified boundary | Concrete next action |
| --- | --- | --- | --- | --- |
| Next actual implementer then named consumer | Unassigned; NOT STARTED | P12-S02-T008; NONE RECORDED | T009 covers final current public/browser/AT matrix. Actual deployed public URLs/headers/edge/restore/custody and final portfolio publication remain P13. | Consume only earned scope; bind exact remaining procedure/target/owner after execution; absent external atomic IDs remain UNBOUND |

Check the single canonical task checkbox only when actual implementation, required acceptance/verification, real evidence and assigned owning records agree. Local task completion is no blanket requirement/phase/release PASS. Keep passwords/session/CSRF/private payloads/raw operation keys/digests and restricted backup material out of ordinary notes.

### P12-S02-T009

**Earn the declared current browser and manual AT matrix**

- [ ] P12-S02-T009 complete: required implementation, acceptance/verification, real evidence and assigned owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status / implementer | NOT STARTED / Unassigned |
| Executing branch/worktree/candidate context | NONE RECORDED |
| Runtime verification / evidence | NOT RUN / NONE RECORDED |
| Blocker | No executing task assessed; inspect actual consumed prerequisites |

#### 1. Objective and scope

Qualify all required current Windows/browser-engine/keyboard/AT rows at the actual recorded versions and settings. Missing required lanes remain open rather than silently reduced to one engine or reassigned to host deployment.

Include normal owning source and required affected API/UI consumers. Later boundary: Provide actual evaluated support scope and remaining native extensions to T013/P13. No required current Windows/AT gap may be hidden as generic later-host work.

#### 2. Exact requirements and contracts

| Existing requirement/child/check references | Exact owning specification | Independent local acceptance | Remaining owner |
| --- | --- | --- | --- |
| NFR-006/007/008; AS-014-C06; AS-017-C01–C14; V34-18/19/24; P12-V21/V22 | D08/D26/D27/D28; D34 §13; parent current browser/AT scope | P12-S02-T009-AC-001 through P12-S02-T009-AC-005; section 6 splits exact branches | Section 9; no whole-family PASS inferred |

Read the named sections and actual current source before editing. D29/D30/D31 retain storage/wire/consistency authority; D26/D27/D28 retain tokens/components/routes. No enum, endpoint, allocation, retry, UI path or target budget is invented by this task.

#### 3. Dependencies and readiness

| Producer/capability | Stage | Required observable prerequisite or output | Actual proof | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment/root execution mode | Entry | Actual assignment explicitly includes these qualification/evidence/reconciliation procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no repeat approval for already assigned work |
| P12-S01; P12-S01-T003; P12-S01-T012; P12-S01-T018 | Entry | Actual S01 consumed normal capability/source/oracle/current evidence, not just authored task or checked record | NONE RECORDED for this task | Verify exact referenced outputs and candidate compatibility; do not require this task's future success as entry | Consume valid unchanged evidence or leave precise prerequisite open |
| P12-S02-T001; P12-S02-T002; P12-S02-T003; P12-S02-T004; P12-S02-T005; P12-S02-T006; P12-S02-T007; P12-S02-T008 | Entry | Each listed task's actual consumed contribution from index and task scope | NOT RUN | A lower task number/plan filename is not readiness | Inspect actual dependency results; no task self-cycle |
| Run-owned normal app/replica/browser/fixtures | Before action | Synthetic identities/DB/ports/current target ownership, bounded settlement and safe cleanup; actual selected lane installed | NONE RECORDED | No private/deployed fallback, production fault route or implicit reset | Prove safe action target; unavailable lane remains unqualified |
| P12-S02-T009 local AC/VERIFY | Exit | Earn every required independent assertion at actual specified layer; affected fix/rerun and assigned records agree | NOT RUN | Earned output after procedure; not its own entry gate | Preserve failures/current gaps/precise later ownership |

#### 4. Existing implementation and expected files

| Actual or planned path/owner | Baseline or planned availability | Required responsibility | Consumer/boundary |
| --- | --- | --- | --- |
| Actual Playwright config/projects and tests/e2e current task suites | Inspect installed scripts/binaries/channel configuration | Run assigned critical and complete route/common-state coverage on matching Chromium/Firefox/WebKit and stable Windows channels | Do not add a paid device service or replace declarative router |
| Actual current Windows Chrome/Edge/Firefox and NVDA+Edge operator lane | Runtime availability inspected only when executing | Real branded stable/browser/AT version and focus/announcement observations | Automation/DOM snapshots not manual AT |
| Existing task-owned evidence and source owners T002–T008 | Only actual assigned check records | Exact matrix row/results/defects/rerun/support limitations | No duplicate global matrix tracker |

Use [04 source structure](../../04_Project_Structure.md), [33 coding](../../33_Development_and_Agent_Coding_Standards.md) and actual manifests/lockfile. Proposed test filenames identify reviewable intent, not existing executable scripts. Reuse normal owners and preserve unrelated changes.

#### 5. Ordered implementation steps

1. Freeze actual candidate and record Windows build, browser/channel/package/binary/AT versions, DPR, locale/timezone, viewport/input/settings; do not invent currently available versions.
2. Run stable Chrome and Edge critical stock/access/recovery/report journeys plus all D28 routes/common-state smoke; native Firefox receive-to-ship/isolation/demo/forms/filter/dialog/keyboard/download/unknown flows.
3. Run required matching Playwright Chromium/Firefox/WebKit compatibility/layout projects, including WebKit public/private reads/forms/dialog/recovery/download at declared widths; keep patched WebKit separate from branded Safari.
4. Reconcile every screen 390/1440 and representative five widths plus Chromium/WebKit390×844 touch portrait/landscape with T007; no successful desktop lane erases an unrun narrow/state row.
5. With actual NVDA+stable Edge, operate login/navigation/table/filter/selector/dialog/line-entry/review/error/stale/floor/unknown states. Observe real focus/order/announcement once, persistent correction/recovery and password-manager/paste.
6. Record individual current required PASS/FAIL/NOT RUN and exact corrective owner; investigate flakiness with retries0 and preserve first failure rather than silently skip/quarantine.
7. Native Safari/macOS/iOS VoiceOver/Android TalkBack require real native/device smoke/focus/touch/keyboard-occlusion/download evidence before those support claims; unexecuted extensions explicitly unqualified.
8. Missing current browser/AT tooling leaves qualification open and cannot block independently authorized feature development. Any extension required by actual release scope becomes an exact exit obligation.

No direct balance/history/plan patch, fabricated accepted API result, lowered durability, hidden failure, router workaround or competing stock implementation substitutes for the normal outcome.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / unchanged boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S02-T009-AC-001 | Stable Windows Chrome and Edge current critical/routes/states | Actual named branded lanes pass required critical journey and complete applicable route/common-state scope with recorded versions/settings, not inherited engine-only evidence | AS-017-C01–C14; D34 §13.1 | P12-S02-T009-VERIFY-001 |
| P12-S02-T009-AC-002 | Stable native Windows Firefox required functional coverage | Actual receive-to-ship/isolation/demo/filter/form/dialog/keyboard/download/unknown flows correct; unavailability remains NOT RUN, no Chrome substitute | AS-014-C06; AS-017-C07–C14; D34 §13.1 | P12-S02-T009-VERIFY-002 |
| P12-S02-T009-AC-003 | Playwright Chromium/Firefox/WebKit, viewport/touch compatibility | Required matching projects and declared widths/states work; portrait/landscape/touch scoped as emulation; no Safari/physical-device inference | AS-017-C09/C10/C11/C12/C14; D34 §13.1 | P12-S02-T009-VERIFY-003 |
| P12-S02-T009-AC-004 | NVDA with stable Edge real keyboard/announcement procedure | Labels/landmarks/focus/summary/table/filter/selector/modal/review/stale/floor/unknown feedback usable and announced correctly; DOM role scan or pixels cannot replace actual AT | AS-014-C06; AS-017-C09/C10; D34 §13.3 | P12-S02-T009-VERIFY-004 |
| P12-S02-T009-AC-005 | Current missing lanes, native extensions and claimed support reconciled | Required current gaps stay open; extensions unqualified until actual native/device evidence, no broad supported-client or full conformance claim; feature development continues | AS-017-C10; AS-018-C07; root AGENTS §3 | P12-S02-T009-VERIFY-005 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, elapsed time, equal stock, screenshot or passed helper is not whole-system acceptance.

#### 7. Verification plan and actual results

| Planned procedure / location | AC/existing references | Independent oracle / required safe layer | Expected assertion | Result | Evidence/context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S02-T009-VERIFY-001 — planned; section 4 actual owner after script inspection | P12-S02-T009-AC-001; AS-017-C01–C14; D34 §13.1 | Actual installed stable Windows browsers against normal API/replica; D34 owned synthetic targets | Exactly P12-S02-T009-AC-001 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T009-VERIFY-002 — planned; section 4 actual owner after script inspection | P12-S02-T009-AC-002; AS-014-C06; AS-017-C07–C14; D34 §13.1 | Actual native stable Windows Firefox, independent normal source oracles; D34 owned synthetic targets | Exactly P12-S02-T009-AC-002 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T009-VERIFY-003 — planned; section 4 actual owner after script inspection | P12-S02-T009-AC-003; AS-017-C09/C10/C11/C12/C14; D34 §13.1 | Actual patched engines and labeled viewport/input emulation; D34 owned synthetic targets | Exactly P12-S02-T009-AC-003 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T009-VERIFY-004 — planned; section 4 actual owner after script inspection | P12-S02-T009-AC-004; AS-014-C06; AS-017-C09/C10; D34 §13.3 | Actual Windows NVDA+Edge version/settings/manual keyboard observations; D34 owned synthetic targets | Exactly P12-S02-T009-AC-004 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T009-VERIFY-005 — planned; section 4 actual owner after script inspection | P12-S02-T009-AC-005; AS-017-C10; AS-018-C07; root AGENTS §3 | Exact matrix/support-claim review and named corrective/receiving owner; D34 owned synthetic targets | Exactly P12-S02-T009-AC-005 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |

Use D34's independent literal/source/byte manifests and the real normal API/replica for stock/security/recovery browser journeys. Component mocks may prove only a named presentation branch. DOM/pixels/emulation/Playwright WebKit cannot replace manual AT/native-device/actual host evidence. Gate retries=0; preserve first FAIL, fix context and meaningful affected reruns. Correct expected UNKNOWN behavior does not prove original rollback.

#### 8. Required record updates

| Owning record | Trigger and required update | Actual association | Initial state / authorization limit |
| --- | --- | --- | --- |
| This task, sprint/parent phase and actual evidence owner | Explicitly requested qualification/reconciliation: actual state, procedure/assertion/result, failed/fixed/rerun and earned contribution | Exact AC/VERIFY, candidate/change context, date/environment/layer/expected/actual/limitations | NOT STARTED / NOT RUN / NONE RECORDED |
| Existing D37/PROGRESS/HANDOFF/BLOCKERS/DECISIONS/release checklist | Only actual affected assigned records; forward/reverse branch bindings and precise later owner | Valid real source/procedure/evidence context, support/operational limitation and next action | No sibling/control/evidence file changed by current one-file request |
| Normal source/contracts and root Git task rule | Fix at owning module and affected consumers; future task-wise commit/phase merge only on actual completed authorized implementation scope | Reviewed change and affected proof; no unrelated staging/remote action | This authoring completes no implementation task or phase and performs no commit/merge |

Root development-first mode overrides routine template cadence. Ordinary feature coding does not automatically run these checks, create evidence or close records; missing required qualification stays open without stopping independent development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed change/procedure | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Document authoring only | No task execution | P12-S02-T009 local assertions | Future procedure specified; actual runtime observation absent | NOT RUN | NONE RECORDED; inspect actual dependencies before action |

| Receiving owner / remaining step | Earned state | Evidence/dependency | Remaining unqualified boundary | Concrete next action |
| --- | --- | --- | --- | --- |
| Next actual implementer then named consumer | Unassigned; NOT STARTED | P12-S02-T009; NONE RECORDED | Provide actual evaluated support scope and remaining native extensions to T013/P13. No required current Windows/AT gap may be hidden as generic later-host work. | Consume only earned scope; bind exact remaining procedure/target/owner after execution; absent external atomic IDs remain UNBOUND |

Check the single canonical task checkbox only when actual implementation, required acceptance/verification, real evidence and assigned owning records agree. Local task completion is no blanket requirement/phase/release PASS. Keep passwords/session/CSRF/private payloads/raw operation keys/digests and restricted backup material out of ordinary notes.

### P12-S02-T010

**Build exact independent workload profiles through normal services**

- [ ] P12-S02-T010 complete: required implementation, acceptance/verification, real evidence and assigned owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status / implementer | NOT STARTED / Unassigned |
| Executing branch/worktree/candidate context | NONE RECORDED |
| Runtime verification / evidence | NOT RUN / NONE RECORDED |
| Blocker | No executing task assessed; inspect actual consumed prerequisites |

#### 1. Objective and scope

Establish exact safe workload datasets and independent manifests before measuring them. Small sample, representative, row boundary, byte/shape and fault profiles remain separate and preserve every normal posting invariant.

Include normal owning source and required affected API/UI consumers. Later boundary: T011 may measure only validated actual profiles. Builders are test scope under explicit qualification, not a production import/reset feature or permission to run against private data.

#### 2. Exact requirements and contracts

| Existing requirement/child/check references | Exact owning specification | Independent local acceptance | Remaining owner |
| --- | --- | --- | --- |
| NFR-005/012/017; AS-013-C06; AS-016-C01–C05; AS-018-C04/C06; V34-22; P12-V23 | D29–D32; D34 §15.1 W34-S/R/L/B/F; S01 fixtures and source integrity | P12-S02-T010-AC-001 through P12-S02-T010-AC-005; section 6 splits exact branches | Section 9; no whole-family PASS inferred |

Read the named sections and actual current source before editing. D29/D30/D31 retain storage/wire/consistency authority; D26/D27/D28 retain tokens/components/routes. No enum, endpoint, allocation, retry, UI path or target budget is invented by this task.

#### 3. Dependencies and readiness

| Producer/capability | Stage | Required observable prerequisite or output | Actual proof | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment/root execution mode | Entry | Actual assignment explicitly includes these qualification/evidence/reconciliation procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no repeat approval for already assigned work |
| P12-S01; P12-S01-T001; P12-S01-T014; P12-S01-T015; P12-S01-T016; P12-S01-T017 | Entry | Actual S01 consumed normal capability/source/oracle/current evidence, not just authored task or checked record | NONE RECORDED for this task | Verify exact referenced outputs and candidate compatibility; do not require this task's future success as entry | Consume valid unchanged evidence or leave precise prerequisite open |
| P12-S02-T001 | Entry | Each listed task's actual consumed contribution from index and task scope | NOT RUN | A lower task number/plan filename is not readiness | Inspect actual dependency results; no task self-cycle |
| Run-owned normal app/replica/browser/fixtures | Before action | Synthetic identities/DB/ports/current target ownership, bounded settlement and safe cleanup; actual selected lane installed | NONE RECORDED | No private/deployed fallback, production fault route or implicit reset | Prove safe action target; unavailable lane remains unqualified |
| P12-S02-T010 local AC/VERIFY | Exit | Earn every required independent assertion at actual specified layer; affected fix/rerun and assigned records agree | NOT RUN | Earned output after procedure; not its own entry gate | Preserve failures/current gaps/precise later ownership |

#### 4. Existing implementation and expected files

| Actual or planned path/owner | Baseline or planned availability | Required responsibility | Consumer/boundary |
| --- | --- | --- | --- |
| Actual tests/fixtures and backend normal setup/workload helper owners | Inspect existing normal D34 builders; planned workload.profiles helper if missing | Guard run-owned target and generate bounded valid reviewed actions with independent expected manifest | No direct stock/plan patch/import or public seed reset |
| Actual normal owner/plan/catalog/opening/order/transfer/count services | Required S01 producers | Configured synthetic Starter→legitimate Pro upgrade and legal bounded posting | Public demo initialPro exception not private workload permission |
| Existing task-owned manifest/evidence context | Only later explicitly assigned generation/proof | Exact initial/action/source/stock/operation/effect IDs and counts | No workload/evidence artifact created by this plan |

Use [04 source structure](../../04_Project_Structure.md), [33 coding](../../33_Development_and_Agent_Coding_Standards.md) and actual manifests/lockfile. Proposed test filenames identify reviewable intent, not existing executable scripts. Reuse normal owners and preserve unrelated changes.

#### 5. Ordered implementation steps

1. Verify exact run-owned synthetic target/resources and actual normal service capacity; one setup writer with D34 separate 30-minute overall setup cap, bounded actions each still obey D31. No cleanup until in-flight work settled.
2. Use W34-S exact D32 sample separately; private W34-R/L provision configured synthetic Starter owner, set INR before money, perform legitimate Pro upgrade before second warehouse/transfers/CSV.
3. Build W34-R: 1000 products, two active warehouses/five bins each,950 stocked20 in all ten bins and 50 entirely absent products; cost 100/sales 150/threshold 5. Use95 openings of 100 lines, each ten products across ten bins.
4. Use disjoint product ranges, round-robin the two warehouses within each PO/SO state group with receipts into the first bin: POs 1..200 (80 Issued ordered 10,80 Partially Received ordered 10 / received 2,20 Received ordered 10 / received 10,20 Draft ordered 10), SOs 201..400 quantity 2 (80 Confirmed,60 Picked,40 Shipped,20 Draft), transfers 401..420 quantity 3 (10 Received / 10 In Transit A first bin → B second bin), counts 421..440 A first bin (10 counted 19 / 10 zero-variance counted 20).
5. Independently assert 9500 actual balances / 100 derived warehouse-zero / 9600 default rows, 9680 movements and 745 accepted operations; PO 180 issues, 100 receipts, 160 outstanding lines, SO 180 confirmations, 100 picks, 40 shipments, 140 active reservations, 520 events and disjoint transfer/count contributions.
6. Build W34-L one warehouse/ten bins/1000 stocked products with 100 openings of 100 lines→10000 rows/movements; add product 1001 in one bin→10001 without extra known-zero pairs.
7. Build W34-B exact encoded 10 MiB/+1 and largest legal 100 line/200 allocation/placement sources independently; unreachable JSON/BSON guard vectors labeled lower layer, not invalid legal fixtures. W34-F uses tiny normal causal fault/admission fixtures.
8. Record setup duration separately, actual action manifest/candidate and profile facts. Finish writes before normal read measurements unless explicitly named overlap. Unsafe target, timeout or invalid count leaves profile unqualified with no bypass/repair.

No direct balance/history/plan patch, fabricated accepted API result, lowered durability, hidden failure, router workaround or competing stock implementation substitutes for the normal outcome.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / unchanged boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S02-T010-AC-001 | Run ownership, normal setup boundaries and private Pro provisioning | Owned target and settled cleanup, separate 30-minute setup cap/one writer; Starter→normal Pro, INR before money, no private/demo exception or direct state patch | AS-018-C04/C06; D34 §15.1 | P12-S02-T010-VERIFY-001 |
| P12-S02-T010-AC-002 | Exact W34-R initial stock and bounded opening actions | 1000 products/2 warehouses/10 bins,9500 real tuples/100 derivedzero/9600 rows;95 legal 100 line openings, unchanged independent manifest facts | AS-018-C04; W34-R | P12-S02-T010-VERIFY-002 |
| P12-S02-T010-AC-003 | Exact representative histories and final source/effect totals | Disjoint documented PO/SO/transfer/count states and progress agree;9680 movements/745 accepted plus exact active reservation/event/outstanding facts, no pseudo movement or extra tuple | AS-018-C04; D34 §15.1 | P12-S02-T010-VERIFY-003 |
| P12-S02-T010-AC-004 | W34-L row boundary and W34-B byte/legal shapes | 10000/10001 exact rows, actual escaped UTF8/BOM10 MiB/+1 and legal 100 line/200 allocation shapes independently sized; unreachable guards explicitly lower-layer | AS-013-C06; AS-018-C04; W34-L/B | P12-S02-T010-VERIFY-004 |
| P12-S02-T010-AC-005 | Sample/fault/representative isolation, setup timeout and frozen read state | W34-S/F remain distinct, no fixture self-oracle/hidden writes during normal reads; timeout/invalid/unsafe setup not reported qualified or repaired | AS-016; AS-018-C04/C06; D34 §15 | P12-S02-T010-VERIFY-005 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, elapsed time, equal stock, screenshot or passed helper is not whole-system acceptance.

#### 7. Verification plan and actual results

| Planned procedure / location | AC/existing references | Independent oracle / required safe layer | Expected assertion | Result | Evidence/context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S02-T010-VERIFY-001 — planned; section 4 actual owner after script inspection | P12-S02-T010-AC-001; AS-018-C04/C06; D34 §15.1 | Actual isolated setup through normal protected services; D34 owned synthetic targets | Exactly P12-S02-T010-AC-001 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T010-VERIFY-002 — planned; section 4 actual owner after script inspection | P12-S02-T010-AC-002; AS-018-C04; W34-R | Literal independent action/state/identity oracle on real replica; D34 owned synthetic targets | Exactly P12-S02-T010-AC-002 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T010-VERIFY-003 — planned; section 4 actual owner after script inspection | P12-S02-T010-AC-003; AS-018-C04; D34 §15.1 | Independent full normal source/contribution/accepted enumeration; D34 owned synthetic targets | Exactly P12-S02-T010-AC-003 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T010-VERIFY-004 — planned; section 4 actual owner after script inspection | P12-S02-T010-AC-004; AS-013-C06; AS-018-C04; W34-L/B | Normal bounded setup and independent full ID/byte manifest; D34 owned synthetic targets | Exactly P12-S02-T010-AC-004 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T010-VERIFY-005 — planned; section 4 actual owner after script inspection | P12-S02-T010-AC-005; AS-016; AS-018-C04/C06; D34 §15 | Actual manifest/ownership/lifecycle and read-ready snapshot inspection; D34 owned synthetic targets | Exactly P12-S02-T010-AC-005 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |

Use D34's independent literal/source/byte manifests and the real normal API/replica for stock/security/recovery browser journeys. Component mocks may prove only a named presentation branch. DOM/pixels/emulation/Playwright WebKit cannot replace manual AT/native-device/actual host evidence. Gate retries=0; preserve first FAIL, fix context and meaningful affected reruns. Correct expected UNKNOWN behavior does not prove original rollback.

#### 8. Required record updates

| Owning record | Trigger and required update | Actual association | Initial state / authorization limit |
| --- | --- | --- | --- |
| This task, sprint/parent phase and actual evidence owner | Explicitly requested qualification/reconciliation: actual state, procedure/assertion/result, failed/fixed/rerun and earned contribution | Exact AC/VERIFY, candidate/change context, date/environment/layer/expected/actual/limitations | NOT STARTED / NOT RUN / NONE RECORDED |
| Existing D37/PROGRESS/HANDOFF/BLOCKERS/DECISIONS/release checklist | Only actual affected assigned records; forward/reverse branch bindings and precise later owner | Valid real source/procedure/evidence context, support/operational limitation and next action | No sibling/control/evidence file changed by current one-file request |
| Normal source/contracts and root Git task rule | Fix at owning module and affected consumers; future task-wise commit/phase merge only on actual completed authorized implementation scope | Reviewed change and affected proof; no unrelated staging/remote action | This authoring completes no implementation task or phase and performs no commit/merge |

Root development-first mode overrides routine template cadence. Ordinary feature coding does not automatically run these checks, create evidence or close records; missing required qualification stays open without stopping independent development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed change/procedure | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Document authoring only | No task execution | P12-S02-T010 local assertions | Future procedure specified; actual runtime observation absent | NOT RUN | NONE RECORDED; inspect actual dependencies before action |

| Receiving owner / remaining step | Earned state | Evidence/dependency | Remaining unqualified boundary | Concrete next action |
| --- | --- | --- | --- | --- |
| Next actual implementer then named consumer | Unassigned; NOT STARTED | P12-S02-T010; NONE RECORDED | T011 may measure only validated actual profiles. Builders are test scope under explicit qualification, not a production import/reset feature or permission to run against private data. | Consume only earned scope; bind exact remaining procedure/target/owner after execution; absent external atomic IDs remain UNBOUND |

Check the single canonical task checkbox only when actual implementation, required acceptance/verification, real evidence and assigned owning records agree. Local task completion is no blanket requirement/phase/release PASS. Keep passwords/session/CSRF/private payloads/raw operation keys/digests and restricted backup material out of ordinary notes.

### P12-S02-T011

**Measure real workloads, limits, admission and resource cleanup**

- [ ] P12-S02-T011 complete: required implementation, acceptance/verification, real evidence and assigned owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status / implementer | NOT STARTED / Unassigned |
| Executing branch/worktree/candidate context | NONE RECORDED |
| Runtime verification / evidence | NOT RUN / NONE RECORDED |
| Blocker | No executing task assessed; inspect actual consumed prerequisites |

#### 1. Objective and scope

Measure named profiles on the actual current built app/owned replica with production-like protections, independent correctness checks and exact resource/deadline scope. Report descriptive observations without inventing a new SLA.

Include normal owning source and required affected API/UI consumers. Later boundary: Pass current measurements and exact actual-target gaps to T013/P13. Actual uncompressed edge Content-Length/negotiation/disconnect and deployed capacity remain required later procedures.

#### 2. Exact requirements and contracts

| Existing requirement/child/check references | Exact owning specification | Independent local acceptance | Remaining owner |
| --- | --- | --- | --- |
| NFR-005/012/017; AS-013-C06/C07; AS-015-C04; AS-018-C04/C05; V31-15; V34-21/22; P12-V23/V24 | D29/D30/D31; D34 §§15.2/15.3/16; D35 actual host split | P12-S02-T011-AC-001 through P12-S02-T011-AC-006; section 6 splits exact branches | Section 9; no whole-family PASS inferred |

Read the named sections and actual current source before editing. D29/D30/D31 retain storage/wire/consistency authority; D26/D27/D28 retain tokens/components/routes. No enum, endpoint, allocation, retry, UI path or target budget is invented by this task.

#### 3. Dependencies and readiness

| Producer/capability | Stage | Required observable prerequisite or output | Actual proof | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment/root execution mode | Entry | Actual assignment explicitly includes these qualification/evidence/reconciliation procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no repeat approval for already assigned work |
| P12-S01; P12-S01-T011; P12-S01-T014; P12-S01-T016 | Entry | Actual S01 consumed normal capability/source/oracle/current evidence, not just authored task or checked record | NONE RECORDED for this task | Verify exact referenced outputs and candidate compatibility; do not require this task's future success as entry | Consume valid unchanged evidence or leave precise prerequisite open |
| P12-S02-T001; P12-S02-T005; P12-S02-T006; P12-S02-T008; P12-S02-T010 | Entry | Each listed task's actual consumed contribution from index and task scope | NOT RUN | A lower task number/plan filename is not readiness | Inspect actual dependency results; no task self-cycle |
| Run-owned normal app/replica/browser/fixtures | Before action | Synthetic identities/DB/ports/current target ownership, bounded settlement and safe cleanup; actual selected lane installed | NONE RECORDED | No private/deployed fallback, production fault route or implicit reset | Prove safe action target; unavailable lane remains unqualified |
| P12-S02-T011 local AC/VERIFY | Exit | Earn every required independent assertion at actual specified layer; affected fix/rerun and assigned records agree | NOT RUN | Earned output after procedure; not its own entry gate | Preserve failures/current gaps/precise later ownership |

#### 4. Existing implementation and expected files

| Actual or planned path/owner | Baseline or planned availability | Required responsibility | Consumer/boundary |
| --- | --- | --- | --- |
| Actual workload runner/normal API/query/export owners; planned workload.measurements.test.ts where appropriate | Inspect existing runner/scripts and exact app target first | Paced requests, real protected services and independent result/byte/limit oracles | No disabled limiter/CSRF/session/validation/write concern to improve numbers |
| Actual driver/pool/limiter/export/cursor/deadline utilities and meaningful current suites | Reuse S01 semantics, measure real resources now | Observe one-process capacities, bounded deadlines, cleanup and failure classification | Pure guard vectors separated from valid normal cases |
| Existing task-owned measurement/evidence owner | Only actual assigned measurements | Full samples, errors, p50/p95/max, plans, resource/bytes and environment | Actual deployed provider/native/edge capacity P13 |

Use [04 source structure](../../04_Project_Structure.md), [33 coding](../../33_Development_and_Agent_Coding_Standards.md) and actual manifests/lockfile. Proposed test filenames identify reviewable intent, not existing executable scripts. Reuse normal owners and preserve unrelated changes.

#### 5. Ordered implementation steps

1. Declare actual one API process, replica topology/resources/versions, run ownership, warmed/cold start scope and current artifact/config. Use validated W34 profiles; no untracked active clients spending same rate budget.
2. Measure public/private sample and representative product/contact search, inventory filters/knownzero/low, four reports/sorts/filters, queues/details/allocation preview/dashboard/lookup/CSV; include first/deep/no-match/max-page cases and separate max source shapes.
3. Perform three warmups plus 20 measured normal reads per case at concurrency1 within actual 30/120/300-per-minute windows; CSV one warmup plus 20 preparations across real 3/min windows and one-preparing permit. Report pacing/setup separately, not fake-clock capacity.
4. Capture all raw timings/errors/timeouts, exact result correctness, actual expensive scoped query plans and separate real snapshot/preparation/encoding observations, end-to-end/bytes/rows/peak RSS/heap/pool/cursors/permits. Explain alone is not transaction latency.
5. Compute descriptive p50/p95/max without dropping failures; valid normal cases meet existing DB 5s/lookup 2s/body 8s/response 15s/CSV snapshot 5s/prep 10s/client read 8s/lookup 5s/mutation 20s/export 60s and exact commit bounds. Intentional unknown fault is not successful normal latency.
6. Exercise W34-L: 10000/10001 complete export versus truthful JSON pagination and W34-B exact 10 MiB/+1/legal 100lines200 allocations. No page/truncated/partial file labeled success; fresh final access/Pro checkpoint after closed snapshot before headers preserved.
7. Measure W34-F fixed-window rates/remaining Retry-After,8192key store capacity via bounded component plus actual representative HTTP, concurrent export permits/cursor/client abort/pool/read/body/commit/prep failure and cleanup. Do not spoof IP floods/deployed load.
8. Exercise adjacent JSON 262144 bytes/depth 12/query 32/target4096/response 2097152/BSON 1048576 boundaries at proper layers; maximum legal records assert actual bytes. Lower-layer unreachable caps not claimed valid DTOs.
9. Reuse S01 actual commit/response uncertainty and observe no per-retry deadline reset/new scheduling beyond deadline; settle all resources before safe cleanup. Repeat affected measurements after relevant query/index/resource change only.
10. Constrained target failure stays failure and triggers owning design review, not lowered durability, hidden timeout/truncation or paid fallback. Actual edge/uncompressed negotiation/length/disconnect/deployed/native/cold-start claims remain P13.

No direct balance/history/plan patch, fabricated accepted API result, lowered durability, hidden failure, router workaround or competing stock implementation substitutes for the normal outcome.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / unchanged boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S02-T011-AC-001 | Named normal sample/representative read cases and paced measurements | Correct exact results,3 warmups+20 concurrency1 within real windows, all raw errors retained and setup/pacing separated; existing applicable budgets met for normal success | AS-018-C04; V34-22; D34 §15.2 | P12-S02-T011-VERIFY-001 |
| P12-S02-T011-AC-002 | CSV workload pacing, observations and complete byte/row limits | 1 warmup+20 real 3/min preparations/single permit,10000/10001 and 10 MiB/+1 complete correct admission/denial, no truncation/partial success; final authority checkpoint unchanged | AS-013-C06/C07; AS-018-C04; W34-L/B | P12-S02-T011-VERIFY-002 |
| P12-S02-T011-AC-003 | Plans/elapsed/resource/summary observations | Actual scoped plans and separate DB/snapshot/prep/encoding/end-to-end/bytes/peak RSS/heap/pool facts with descriptive p50/p95/max and all failures; no invented SLA/index-only capacity | AS-018-C04/C05; D34 §15.2 | P12-S02-T011-VERIFY-003 |
| P12-S02-T011-AC-004 | Admission/rate/limiter capacity/export concurrency/failure cleanup | Exact remaining-window Retry-After/capacity policies; bounded store 8192-key test labeled, real normal HTTP/cursors/permits/sessions/pool clean on completion/abort/failure | AS-018-C04; P12-V24; D34 §15.3 | P12-S02-T011-VERIFY-004 |
| P12-S02-T011-AC-005 | Transport/legal shape/deadline boundary and uncertainty | Exact adjacent guards with legal maxima separately; no hidden partial state/leak/deadline reset/new commit scheduling, no elapsed/abort/lookup absence mistaken for original rollback | AS-015-C04; AS-005-C02/C07; AS-018-C04; D29–D31 | P12-S02-T011-VERIFY-005 |
| P12-S02-T011-AC-006 | Declared environment versus later target qualification | Measured current scope and every failure/limit preserved; actual deployed capacity/proxy/edge/native/topology branches explicitly NOT RUN until matching procedure, no free-tier/SLA/paid substitution claim | AS-018-C02/C04; D35/D36 | P12-S02-T011-VERIFY-006 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, elapsed time, equal stock, screenshot or passed helper is not whole-system acceptance.

#### 7. Verification plan and actual results

| Planned procedure / location | AC/existing references | Independent oracle / required safe layer | Expected assertion | Result | Evidence/context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S02-T011-VERIFY-001 — planned; section 4 actual owner after script inspection | P12-S02-T011-AC-001; AS-018-C04; V34-22; D34 §15.2 | Actual built one-process app/real replica/resources and independent source/ID oracle; D34 owned synthetic targets | Exactly P12-S02-T011-AC-001 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T011-VERIFY-002 — planned; section 4 actual owner after script inspection | P12-S02-T011-AC-002; AS-013-C06/C07; AS-018-C04; W34-L/B | Actual normal local HTTP/complete bytes/parser/resource timing; actual edge P13; D34 owned synthetic targets | Exactly P12-S02-T011-AC-002 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T011-VERIFY-003 — planned; section 4 actual owner after script inspection | P12-S02-T011-AC-003; AS-018-C04/C05; D34 §15.2 | Actual controlled measurements and independent arithmetic/manifest review; D34 owned synthetic targets | Exactly P12-S02-T011-AC-003 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T011-VERIFY-004 — planned; section 4 actual owner after script inspection | P12-S02-T011-AC-004; AS-018-C04; P12-V24; D34 §15.3 | Tiny W34-F actual normal causal faults plus separately labeled component guard; D34 owned synthetic targets | Exactly P12-S02-T011-AC-004 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T011-VERIFY-005 — planned; section 4 actual owner after script inspection | P12-S02-T011-AC-005; AS-015-C04; AS-005-C02/C07; AS-018-C04; D29–D31 | Real local parser/driver/resource fixtures and independent limits; unreachable guard vectors honestly labeled; D34 owned synthetic targets | Exactly P12-S02-T011-AC-005 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T011-VERIFY-006 — planned; section 4 actual owner after script inspection | P12-S02-T011-AC-006; AS-018-C02/C04; D35/D36 | Actual environment/claim/remaining-owner review; D34 owned synthetic targets | Exactly P12-S02-T011-AC-006 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |

Use D34's independent literal/source/byte manifests and the real normal API/replica for stock/security/recovery browser journeys. Component mocks may prove only a named presentation branch. DOM/pixels/emulation/Playwright WebKit cannot replace manual AT/native-device/actual host evidence. Gate retries=0; preserve first FAIL, fix context and meaningful affected reruns. Correct expected UNKNOWN behavior does not prove original rollback.

#### 8. Required record updates

| Owning record | Trigger and required update | Actual association | Initial state / authorization limit |
| --- | --- | --- | --- |
| This task, sprint/parent phase and actual evidence owner | Explicitly requested qualification/reconciliation: actual state, procedure/assertion/result, failed/fixed/rerun and earned contribution | Exact AC/VERIFY, candidate/change context, date/environment/layer/expected/actual/limitations | NOT STARTED / NOT RUN / NONE RECORDED |
| Existing D37/PROGRESS/HANDOFF/BLOCKERS/DECISIONS/release checklist | Only actual affected assigned records; forward/reverse branch bindings and precise later owner | Valid real source/procedure/evidence context, support/operational limitation and next action | No sibling/control/evidence file changed by current one-file request |
| Normal source/contracts and root Git task rule | Fix at owning module and affected consumers; future task-wise commit/phase merge only on actual completed authorized implementation scope | Reviewed change and affected proof; no unrelated staging/remote action | This authoring completes no implementation task or phase and performs no commit/merge |

Root development-first mode overrides routine template cadence. Ordinary feature coding does not automatically run these checks, create evidence or close records; missing required qualification stays open without stopping independent development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed change/procedure | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Document authoring only | No task execution | P12-S02-T011 local assertions | Future procedure specified; actual runtime observation absent | NOT RUN | NONE RECORDED; inspect actual dependencies before action |

| Receiving owner / remaining step | Earned state | Evidence/dependency | Remaining unqualified boundary | Concrete next action |
| --- | --- | --- | --- | --- |
| Next actual implementer then named consumer | Unassigned; NOT STARTED | P12-S02-T011; NONE RECORDED | Pass current measurements and exact actual-target gaps to T013/P13. Actual uncompressed edge Content-Length/negotiation/disconnect and deployed capacity remain required later procedures. | Consume only earned scope; bind exact remaining procedure/target/owner after execution; absent external atomic IDs remain UNBOUND |

Check the single canonical task checkbox only when actual implementation, required acceptance/verification, real evidence and assigned owning records agree. Local task completion is no blanket requirement/phase/release PASS. Keep passwords/session/CSRF/private payloads/raw operation keys/digests and restricted backup material out of ordinary notes.

### P12-S02-T012

**Fix current defects and requalify the built candidate**

- [ ] P12-S02-T012 complete: required implementation, acceptance/verification, real evidence and assigned owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status / implementer | NOT STARTED / Unassigned |
| Executing branch/worktree/candidate context | NONE RECORDED |
| Runtime verification / evidence | NOT RUN / NONE RECORDED |
| Blocker | No executing task assessed; inspect actual consumed prerequisites |

#### 1. Objective and scope

Produce a coherent actual current built candidate after normal-owner fixes, preserving first failures and proportionate affected reruns. Local readiness never certifies native Linux/deployed headers/backup/restore or final release.

Include normal owning source and required affected API/UI consumers. Later boundary: T013 reviews the final current P12 candidate and precise residuals. Missing actual current qualification cannot be waived by build success or a local commit.

#### 2. Exact requirements and contracts

| Existing requirement/child/check references | Exact owning specification | Independent local acceptance | Remaining owner |
| --- | --- | --- | --- |
| NFR-011/013/014/018; AS-018-C01/C05/C06/C07; V33-01–V33-08; V34-02/23/24; P12-V25/V26 | D03/D04/D13/D33/D34; D35/D36 exact later branches; root mode/commit rule | P12-S02-T012-AC-001 through P12-S02-T012-AC-004; section 6 splits exact branches | Section 9; no whole-family PASS inferred |

Read the named sections and actual current source before editing. D29/D30/D31 retain storage/wire/consistency authority; D26/D27/D28 retain tokens/components/routes. No enum, endpoint, allocation, retry, UI path or target budget is invented by this task.

#### 3. Dependencies and readiness

| Producer/capability | Stage | Required observable prerequisite or output | Actual proof | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment/root execution mode | Entry | Actual assignment explicitly includes these qualification/evidence/reconciliation procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no repeat approval for already assigned work |
| P12-S01; P12-S01-T016; P12-S01-T017 | Entry | Actual S01 consumed normal capability/source/oracle/current evidence, not just authored task or checked record | NONE RECORDED for this task | Verify exact referenced outputs and candidate compatibility; do not require this task's future success as entry | Consume valid unchanged evidence or leave precise prerequisite open |
| P12-S02-T001; P12-S02-T002; P12-S02-T003; P12-S02-T004; P12-S02-T005; P12-S02-T006; P12-S02-T007; P12-S02-T008; P12-S02-T009; P12-S02-T010; P12-S02-T011 | Entry | Each listed task's actual consumed contribution from index and task scope | NOT RUN | A lower task number/plan filename is not readiness | Inspect actual dependency results; no task self-cycle |
| Run-owned normal app/replica/browser/fixtures | Before action | Synthetic identities/DB/ports/current target ownership, bounded settlement and safe cleanup; actual selected lane installed | NONE RECORDED | No private/deployed fallback, production fault route or implicit reset | Prove safe action target; unavailable lane remains unqualified |
| P12-S02-T012 local AC/VERIFY | Exit | Earn every required independent assertion at actual specified layer; affected fix/rerun and assigned records agree | NOT RUN | Earned output after procedure; not its own entry gate | Preserve failures/current gaps/precise later ownership |

#### 4. Existing implementation and expected files

| Actual or planned path/owner | Baseline or planned availability | Required responsibility | Consumer/boundary |
| --- | --- | --- | --- |
| Actual normal frontend/backend/contracts/shared source owners affected by T002–T011 | Inspect source and preserve unrelated work | Small complete defect fix including consumers; no duplicated engine/global refactor | Do not weaken domain/storage/wire/consistency or acceptance to make check pass |
| Actual manifests/lockfile/build exports/tsconfig and existing check scripts | Use current D03/DEC-020 pins and actual lockfile | Current strict/type/lint/format/build/runtime/bundle checks when explicitly assigned | No aspirational pin reset or competing package manager |
| Actual task-owned failure/rerun/evidence and current diagnostics/assets | Only explicitly assigned checks/reconciliation | Exact candidate and impacted evidence validity/privacy | No automatic routine evidence/record cadence for feature development |

Use [04 source structure](../../04_Project_Structure.md), [33 coding](../../33_Development_and_Agent_Coding_Standards.md) and actual manifests/lockfile. Proposed test filenames identify reviewable intent, not existing executable scripts. Reuse normal owners and preserve unrelated changes.

#### 5. Ordered implementation steps

1. Classify each actual T002–T011 defect by source/consumer/contract/required lane/assertion and first FAIL context; current product/browser/AT/resource gap cannot be mislabeled generic later-host work.
2. Fix at the normal owner with affected API/UI consumers; preserve quantities/history/accepted identity/public boundaries/tokens. Resolve owning-contract discrepancies before dependent behavior.
3. Inspect actual lockfile/scripts/runtime pins including DEC-020 variance, then run relevant explicitly assigned strict/type/lint/format/build/built-export/compiled-start/native-current-platform checks, not inferred dev-server/editor resolution.
4. Inspect production browser graph/assets/source maps/logs/health/errors for server/test/seed/operator/private payload/key/digest/password/session/CSRF leaks with safe synthetic sentinels, preserving useful safe correlation.
5. Rerun failed/affected actual assertions on identified candidate, including relevant native/browser/AT/visual/workload rows after their owning changes; preserve first FAIL and invalidate affected stale evidence, reuse unchanged valid scope.
6. Confirm actual current built artifact/lock/config/capture/sample/fixture context agree; do not mark unresolved required current FAIL/NOT RUN DONE or auto-accept pixel baselines.
7. Under explicit scope prepare actual task-wise local commit for really completed implementation/slice only; phase merge follows root rule only on actual authorized phase completion. This authoring is no implementation completion or Git action.
8. Carry exact native Linux/host/proxy/edge/custody/restore/session/tail procedures to T013/P13 without claiming current build validates them.

No direct balance/history/plan patch, fabricated accepted API result, lowered durability, hidden failure, router workaround or competing stock implementation substitutes for the normal outcome.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / unchanged boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S02-T012-AC-001 | Actual current defect fixed at normal owner and affected consumers | Small complete reviewed correction retains contracts/history/security and original FAIL; no weak assertion/direct stock repair/duplicate implementation or hidden current gap | AS-018-C07; P12-V26; D33/D34 | P12-S02-T012-VERIFY-001 |
| P12-S02-T012-AC-002 | Current locked build/module/native-current-runtime scope | Real configured strict/build/export/compiled-start checks pass at recorded current platform; no server/test/seed/operator modules in browser; actual D03/DEC-020 pins honored | AS-018-C01; V33-01–V33-08; P12-V25 | P12-S02-T012-VERIFY-002 |
| P12-S02-T012-AC-003 | Diagnostics/public assets/evidence privacy | Useful safe correlation available, no credential/session/CSRF/private payload/key/digest or seed registry leak; actual artifact/sample/capture context identified | AS-018-C05; NFR-014; D13 | P12-S02-T012-VERIFY-003 |
| P12-S02-T012-AC-004 | Affected reruns and candidate evidence validity | Failed/impacted assertions rerun on exact candidate, stale affected evidence excluded and unchanged valid proof reused; required current gaps open and native/host/recovery limitations explicit | AS-018-C01/C07; V34-24; P12-V26 | P12-S02-T012-VERIFY-004 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, elapsed time, equal stock, screenshot or passed helper is not whole-system acceptance.

#### 7. Verification plan and actual results

| Planned procedure / location | AC/existing references | Independent oracle / required safe layer | Expected assertion | Result | Evidence/context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S02-T012-VERIFY-001 — planned; section 4 actual owner after script inspection | P12-S02-T012-AC-001; AS-018-C07; P12-V26; D33/D34 | Actual change/source/consumer review and relevant required assertions; D34 owned synthetic targets | Exactly P12-S02-T012-AC-001 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T012-VERIFY-002 — planned; section 4 actual owner after script inspection | P12-S02-T012-AC-002; AS-018-C01; V33-01–V33-08; P12-V25 | Actual scripts/built artifacts/runtime checks within explicit assignment; D34 owned synthetic targets | Exactly P12-S02-T012-AC-002 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T012-VERIFY-003 — planned; section 4 actual owner after script inspection | P12-S02-T012-AC-003; AS-018-C05; NFR-014; D13 | Actual diagnostic/asset/evidence review with synthetic sentinels; D34 owned synthetic targets | Exactly P12-S02-T012-AC-003 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T012-VERIFY-004 — planned; section 4 actual owner after script inspection | P12-S02-T012-AC-004; AS-018-C01/C07; V34-24; P12-V26 | Actual first-failure/fix/rerun/context review; no authoring runtime PASS; D34 owned synthetic targets | Exactly P12-S02-T012-AC-004 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |

Use D34's independent literal/source/byte manifests and the real normal API/replica for stock/security/recovery browser journeys. Component mocks may prove only a named presentation branch. DOM/pixels/emulation/Playwright WebKit cannot replace manual AT/native-device/actual host evidence. Gate retries=0; preserve first FAIL, fix context and meaningful affected reruns. Correct expected UNKNOWN behavior does not prove original rollback.

#### 8. Required record updates

| Owning record | Trigger and required update | Actual association | Initial state / authorization limit |
| --- | --- | --- | --- |
| This task, sprint/parent phase and actual evidence owner | Explicitly requested qualification/reconciliation: actual state, procedure/assertion/result, failed/fixed/rerun and earned contribution | Exact AC/VERIFY, candidate/change context, date/environment/layer/expected/actual/limitations | NOT STARTED / NOT RUN / NONE RECORDED |
| Existing D37/PROGRESS/HANDOFF/BLOCKERS/DECISIONS/release checklist | Only actual affected assigned records; forward/reverse branch bindings and precise later owner | Valid real source/procedure/evidence context, support/operational limitation and next action | No sibling/control/evidence file changed by current one-file request |
| Normal source/contracts and root Git task rule | Fix at owning module and affected consumers; future task-wise commit/phase merge only on actual completed authorized implementation scope | Reviewed change and affected proof; no unrelated staging/remote action | This authoring completes no implementation task or phase and performs no commit/merge |

Root development-first mode overrides routine template cadence. Ordinary feature coding does not automatically run these checks, create evidence or close records; missing required qualification stays open without stopping independent development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed change/procedure | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Document authoring only | No task execution | P12-S02-T012 local assertions | Future procedure specified; actual runtime observation absent | NOT RUN | NONE RECORDED; inspect actual dependencies before action |

| Receiving owner / remaining step | Earned state | Evidence/dependency | Remaining unqualified boundary | Concrete next action |
| --- | --- | --- | --- | --- |
| Next actual implementer then named consumer | Unassigned; NOT STARTED | P12-S02-T012; NONE RECORDED | T013 reviews the final current P12 candidate and precise residuals. Missing actual current qualification cannot be waived by build success or a local commit. | Consume only earned scope; bind exact remaining procedure/target/owner after execution; absent external atomic IDs remain UNBOUND |

Check the single canonical task checkbox only when actual implementation, required acceptance/verification, real evidence and assigned owning records agree. Local task completion is no blanket requirement/phase/release PASS. Keep passwords/session/CSRF/private payloads/raw operation keys/digests and restricted backup material out of ordinary notes.

### P12-S02-T013

**Reconcile P12 exits and hand off exact P13 readiness obligations**

- [ ] P12-S02-T013 complete: required implementation, acceptance/verification, real evidence and assigned owning records agree.

| Execution field | Initial actual state / rule |
| --- | --- |
| Task status / implementer | NOT STARTED / Unassigned |
| Executing branch/worktree/candidate context | NONE RECORDED |
| Runtime verification / evidence | NOT RUN / NONE RECORDED |
| Blocker | No executing task assessed; inspect actual consumed prerequisites |

#### 1. Objective and scope

Reconcile a genuinely qualified current P12 candidate and exact receiving P13 procedures, without granting release READY or performing external/operational work. Required current missing lanes remain open while development may proceed.

Include normal owning source and required affected API/UI consumers. Later boundary: P13-S01 consumes qualified P12-S02 plus SG-07/SG-08 actual staged readiness; P13-S02 follows actual P13-S01 results. This handoff is no deployment, restore, reset, publication or release approval.

#### 2. Exact requirements and contracts

| Existing requirement/child/check references | Exact owning specification | Independent local acceptance | Remaining owner |
| --- | --- | --- | --- |
| All 102 existing FR/BR/NFR; all 114 AS children; all 95 V31–V36 checks at branch scope; NFR-018; AS-018-C01–C07; REL-001–REL-032 | D37; parent P12 entries/exits; S01/S02 actual tasks; master/schedule SG-07/08; D34–D36; existing release checklist | P12-S02-T013-AC-001 through P12-S02-T013-AC-006; section 6 splits exact branches | Section 9; no whole-family PASS inferred |

Read the named sections and actual current source before editing. D29/D30/D31 retain storage/wire/consistency authority; D26/D27/D28 retain tokens/components/routes. No enum, endpoint, allocation, retry, UI path or target budget is invented by this task.

#### 3. Dependencies and readiness

| Producer/capability | Stage | Required observable prerequisite or output | Actual proof | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assignment/root execution mode | Entry | Actual assignment explicitly includes these qualification/evidence/reconciliation procedures; ordinary coding remains development-first | NOT RUN | Plan authoring is no runtime assignment | Inspect actual scope; no repeat approval for already assigned work |
| P12-S01; P12-S01-T018 | Entry | Actual S01 consumed normal capability/source/oracle/current evidence, not just authored task or checked record | NONE RECORDED for this task | Verify exact referenced outputs and candidate compatibility; do not require this task's future success as entry | Consume valid unchanged evidence or leave precise prerequisite open |
| P12-S02-T001; P12-S02-T002; P12-S02-T003; P12-S02-T004; P12-S02-T005; P12-S02-T006; P12-S02-T007; P12-S02-T008; P12-S02-T009; P12-S02-T010; P12-S02-T011; P12-S02-T012 | Entry | Each listed task's actual consumed contribution from index and task scope | NOT RUN | A lower task number/plan filename is not readiness | Inspect actual dependency results; no task self-cycle |
| Run-owned normal app/replica/browser/fixtures | Before action | Synthetic identities/DB/ports/current target ownership, bounded settlement and safe cleanup; actual selected lane installed | NONE RECORDED | No private/deployed fallback, production fault route or implicit reset | Prove safe action target; unavailable lane remains unqualified |
| P12-S02-T013 local AC/VERIFY | Exit | Earn every required independent assertion at actual specified layer; affected fix/rerun and assigned records agree | NOT RUN | Earned output after procedure; not its own entry gate | Preserve failures/current gaps/precise later ownership |

#### 4. Existing implementation and expected files

| Actual or planned path/owner | Baseline or planned availability | Required responsibility | Consumer/boundary |
| --- | --- | --- | --- |
| This sprint, existing S01/parent phase and D37/PROGRESS/HANDOFF/BLOCKERS/DECISIONS owners | Plans now; actual reconciliation only explicitly assigned later | Forward/reverse exact requirement/child/procedure/source/evidence and candidate disposition | No sibling/control update authorized by this one-file request |
| Existing Evidence/README.md and task-owned real evidence | No evidence created now | Actual revision/config/date/target/layer/procedure/assertion/result/limitations and rerun links | No fabricated approver/target/date/support or duplicate tracker |
| Planned P13-S01_Production_Configuration_Deployment_Backup_and_Restore.md and P13-S02_Release_Smoke_Checks_Demo_Walkthrough_and_Handoff.md | Known planned filenames; absent atomic IDs UNBOUND | Precise SG-07/SG-08 readiness and earned actual target/restore/release procedures | Do not create P13 plans or deploy/reset/backup/restore/publish now |

Use [04 source structure](../../04_Project_Structure.md), [33 coding](../../33_Development_and_Agent_Coding_Standards.md) and actual manifests/lockfile. Proposed test filenames identify reviewable intent, not existing executable scripts. Reuse normal owners and preserve unrelated changes.

#### 5. Ordered implementation steps

1. Enumerate current D37's57FR/27BR/18NFR,18ASfamilies114 children and 95 Vchecks, plus 32 REL gates. Review forward requirement→child→actual source/task/AC/VERIFY/procedure/evidence and reverse result→child/requirement links.
2. Reconcile S01's81 ACs/current source/security/replica/recovery/report/seed/build scope with S02's66 ACs/current routes/AT/style/workload/build scope; no coverage percentage or passing family count replaces independent assertions.
3. Review all 32 parent P12 exits at exact current/later branch scope, including P12-V01–P12-V26, current actual S01/S02 results and candidate validity. Required current FAIL/NOT RUN or missing binding prevents qualified P12 exit, without blocking independent development.
4. Keep each required current stable browser/engine/NVDA row and every route/state/style/workload result visible; native optional extensions constrain support claims, and any extension included in actual release scope retains a required exact gate.
5. Transfer exact P13 actual native Linux/HTTPS/proxy/IP/cookie/cache/static/SPA/API/CSVedge/deployedresource/one-open-instance/migration/rollback/health/operator branches, not current unresolved product defects.
6. Transfer precise D36 supported-tool/encryption/two-copy/custody/empty-target authority/capacity, quiescent capture, restore/full source-reservation-transit-lock-plan-accepted reconciliation, restored-session handling/rewound accepted tail/RPO 24h/RTO 4h and conditional separately authorized reset branch.
7. Separate SG-07/SG-08 readiness before each safe host/capture/import action from successful procedure results before target acceptance/promotion; no successful restore prerequisite for starting its own rehearsal and no approval assumed from a filename.
8. Under actual explicitly assigned reconciliation, update affected existing records and release checklist only for earned scope. Retain later V35/V36/REL assertions open, external atomic/target associations UNBOUND until real, release disposition OPEN until P13 actual acceptance.
9. Prepare resumable handoff with actual candidate/build/lock/config/sample/capture/matrix/fixture context, current results/defect/rerun history, exact remaining child/procedure/target/owner/dependency/next action. Follow future root task-wise/phase-merge rule only when actual authorized scope completes; no authoring commit/merge.

No direct balance/history/plan patch, fabricated accepted API result, lowered durability, hidden failure, router workaround or competing stock implementation substitutes for the normal outcome.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result / unchanged boundary | Existing child / contract branch | Procedure |
| --- | --- | --- | --- | --- |
| P12-S02-T013-AC-001 | All requirement/child/V/REL routes and reverse evidence bindings | All 102/114/95/32 existing inventories accounted for at branch scope without fabricated external IDs, family-only pass, silent skipped criterion or double-counted local evidence | AS-018-C07; NFR-018; D37; REL-001–REL-032 | P12-S02-T013-VERIFY-001 |
| P12-S02-T013-AC-002 | S01/S02 assertions and all parent P12 exits reconciled | Required current independent scope actually passes with matching candidate/context; precise later branches open, no whole requirement/phase/release pass from authored plans/suite counts | P12-V01–P12-V26; P12-EXIT-001–P12-EXIT-032 | P12-S02-T013-VERIFY-002 |
| P12-S02-T013-AC-003 | Current matrix/workloads/build and support claims | Required native Windows/engine/NVDA/routes/styles/resource results earned or exact current gap open; optional native extensions honestly unqualified and included extensions remain required | AS-017-C01–C14; AS-018-C01/C04; D34 | P12-S02-T013-VERIFY-003 |
| P12-S02-T013-AC-004 | SG-07 target and SG-08 recovery readiness handoff | Concrete safe target/authority/tools/network/cost/keys/custody/capacity/empty-target prerequisites named before relevant action; earned success comes after procedure, no circular gate or current deployment authorization | AS-018-C02/C03/C04/C06; D35/D36; master SG-07/SG-08 | P12-S02-T013-VERIFY-004 |
| P12-S02-T013-AC-005 | Actual target, restore/security/tail and final release residuals | Every actual host/edge/native/restore/session/accepted-tail/rollback/RPO-RTO/REL branch retains named planned P13 owner/procedure and open state; no local dump/image/old coherent prefix proof of safe reopening | AS-018-C02–C07; V31-17/V32-12 carried branches; D35/D36 | P12-S02-T013-VERIFY-005 |
| P12-S02-T013-AC-006 | Existing records, scope, Git policy and resumable disposition | Records agree only with actual explicit reconciliation, release remains OPEN until actual P13 acceptance; no one-file side effects/ordinary test cadence or authoring commit/merge | Root AGENTS; D37; existing release checklist; protocol | P12-S02-T013-VERIFY-006 |

“No new effect for this attempt” does not settle an earlier unknown intent. An absent lookup, elapsed time, equal stock, screenshot or passed helper is not whole-system acceptance.

#### 7. Verification plan and actual results

| Planned procedure / location | AC/existing references | Independent oracle / required safe layer | Expected assertion | Result | Evidence/context | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P12-S02-T013-VERIFY-001 — planned; section 4 actual owner after script inspection | P12-S02-T013-AC-001; AS-018-C07; NFR-018; D37; REL-001–REL-032 | Actual current identifier and forward/reverse evidence review; D34 owned synthetic targets | Exactly P12-S02-T013-AC-001 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T013-VERIFY-002 — planned; section 4 actual owner after script inspection | P12-S02-T013-AC-002; P12-V01–P12-V26; P12-EXIT-001–P12-EXIT-032 | Actual task/AC/VERIFY/exit evidence content/layer review; D34 owned synthetic targets | Exactly P12-S02-T013-AC-002 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T013-VERIFY-003 — planned; section 4 actual owner after script inspection | P12-S02-T013-AC-003; AS-017-C01–C14; AS-018-C01/C04; D34 | Actual recorded matrix/profile/artifact/context review, no emulation inference; D34 owned synthetic targets | Exactly P12-S02-T013-AC-003 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T013-VERIFY-004 — planned; section 4 actual owner after script inspection | P12-S02-T013-AC-004; AS-018-C02/C03/C04/C06; D35/D36; master SG-07/SG-08 | Exact staged readiness/dependency review; actual P13 actions NOT RUN now; D34 owned synthetic targets | Exactly P12-S02-T013-AC-004 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T013-VERIFY-005 — planned; section 4 actual owner after script inspection | P12-S02-T013-AC-005; AS-018-C02–C07; V31-17/V32-12 carried branches; D35/D36 | Branch-specific P13 handoff and claim review; no performed operation; D34 owned synthetic targets | Exactly P12-S02-T013-AC-005 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |
| P12-S02-T013-VERIFY-006 — planned; section 4 actual owner after script inspection | P12-S02-T013-AC-006; Root AGENTS; D37; existing release checklist; protocol | Content/path/status review now; later actual record/Git work only in authorized implementation scope; D34 owned synthetic targets | Exactly P12-S02-T013-AC-006 including its negative/unchanged boundary | NOT RUN | NONE RECORDED; no runtime date/revision/target fabricated | Run only actual assigned procedure; record layer/settings/limitations and section 9 remaining scope |

Use D34's independent literal/source/byte manifests and the real normal API/replica for stock/security/recovery browser journeys. Component mocks may prove only a named presentation branch. DOM/pixels/emulation/Playwright WebKit cannot replace manual AT/native-device/actual host evidence. Gate retries=0; preserve first FAIL, fix context and meaningful affected reruns. Correct expected UNKNOWN behavior does not prove original rollback.

#### 8. Required record updates

| Owning record | Trigger and required update | Actual association | Initial state / authorization limit |
| --- | --- | --- | --- |
| This task, sprint/parent phase and actual evidence owner | Explicitly requested qualification/reconciliation: actual state, procedure/assertion/result, failed/fixed/rerun and earned contribution | Exact AC/VERIFY, candidate/change context, date/environment/layer/expected/actual/limitations | NOT STARTED / NOT RUN / NONE RECORDED |
| Existing D37/PROGRESS/HANDOFF/BLOCKERS/DECISIONS/release checklist | Only actual affected assigned records; forward/reverse branch bindings and precise later owner | Valid real source/procedure/evidence context, support/operational limitation and next action | No sibling/control/evidence file changed by current one-file request |
| Normal source/contracts and root Git task rule | Fix at owning module and affected consumers; future task-wise commit/phase merge only on actual completed authorized implementation scope | Reviewed change and affected proof; no unrelated staging/remote action | This authoring completes no implementation task or phase and performs no commit/merge |

Root development-first mode overrides routine template cadence. Ordinary feature coding does not automatically run these checks, create evidence or close records; missing required qualification stays open without stopping independent development.

#### 9. Execution observations and resumable handoff

| Actual context | Observed change/procedure | AC/check scope | Expected / actual observation | Result | Evidence / next action |
| --- | --- | --- | --- | --- | --- |
| Document authoring only | No task execution | P12-S02-T013 local assertions | Future procedure specified; actual runtime observation absent | NOT RUN | NONE RECORDED; inspect actual dependencies before action |

| Receiving owner / remaining step | Earned state | Evidence/dependency | Remaining unqualified boundary | Concrete next action |
| --- | --- | --- | --- | --- |
| Next actual implementer then named consumer | Unassigned; NOT STARTED | P12-S02-T013; NONE RECORDED | P13-S01 consumes qualified P12-S02 plus SG-07/SG-08 actual staged readiness; P13-S02 follows actual P13-S01 results. This handoff is no deployment, restore, reset, publication or release approval. | Consume only earned scope; bind exact remaining procedure/target/owner after execution; absent external atomic IDs remain UNBOUND |

Check the single canonical task checkbox only when actual implementation, required acceptance/verification, real evidence and assigned owning records agree. Local task completion is no blanket requirement/phase/release PASS. Keep passwords/session/CSRF/private payloads/raw operation keys/digests and restricted backup material out of ordinary notes.

## 7. Sprint integration and verification

Task procedures remain with their local AC/VERIFY rows. This additional integration register points to earned results without duplicating canonical completion checkboxes. Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), [35 environments](../../35_Deployment_and_Environment_Standards.md), [36 operations](../../36_Monitoring_Backup_and_Recovery.md) and the [Evidence guide](../Evidence/README.md).

| Integration assertion | Exact task/AS/V/contract references | Independent fixture / safe layer | Expected observable result | Actual result | Evidence/context/limitation |
| --- | --- | --- | --- | --- | --- |
| P12-S02-INT-001 complete route/form/source/common-state scope | T001–T006/T008/T009; P12-V21; V34-18/19; AS-017-C01–C14 | Real normal API/replica, all D28 route/access/state cases and independent S01 source/ID oracles | No GET/mount mutation, missing feature/state/field/review/source link or phantom stock success | NOT RUN | NONE RECORDED; route smoke/screenshot alone insufficient |
| P12-S02-INT-002 keyboard/AT/style/current clients | T002/T007/T009; P12-V22; AS-014-C06; AS-017-C09/C10 | Actual Windows stable Chrome/Edge/Firefox, patched engines, NVDA, declared widths/styles | Required current lanes/assertions pass at recorded scope, real focus/contrast/reflow/announcements; extensions unclaimed until native proof | NOT RUN | NONE RECORDED; no one-engine/DOM/pixel/emulation substitute |
| P12-S02-INT-003 dirty/access/outcome/native navigation lifetimes | T006/T009; S01 T011/T012; P12-V14/V21; V31-16; V34-19 | Real committed suppressed output, original identity/source/current epoch and actual native navigation/storage | Accepted/unknown truthful across unmount/logout/demo/tabs/history/reload; no lost-body reconstruction/new-key guess/queue/private leakage | NOT RUN | NONE RECORDED; native warning limitation separate from server outcome |
| P12-S02-INT-004 complete browser CSV and report scope | T005/T009/T011; P12-V17/V18/V21/V24; F34-09/10 | Independent 26 IDs/page 25+1, full actual downloaded/local bytes/parser and final Pro checkpoint | Full matching safe attachment or truthful failure; no partial-as-complete/private blob cache; exact filters/observations | NOT RUN | NONE RECORDED; actual edge uncompressed negotiated length/disconnect P13 |
| P12-S02-INT-005 public/sample/capture integrity | T008/T009; S01 T013/T015; P12-V19/V20/V22 | Actual verified D32 fixed sample, real 3 WebP/provenance, owner-cookie/public network/privacy | Safe complete read-only entry and accurate simulated plans/workflow/FAQ/alt/captions; no private bootstrap/fake capture proof | NOT RUN | NONE RECORDED; actual deployed URLs/headers/restore still P13 |
| P12-S02-INT-006 exact named profile construction | T010; P12-V23; D34 §15.1 | Normal bounded owned setup and independent source/contribution/count/ID manifest, separate W34-S/R/L/B/F | Representative 9500/9600/9680/745 and exact workflow/row/byte/shape facts correct before measurement | NOT RUN | NONE RECORDED; no direct stock/plan patch/import or invalid oversized opening |
| P12-S02-INT-007 measured performance/admission/deadline/cleanup | T011; P12-V23/V24; V34-21/22 | One built API/real replica;3 warmups + 20 paced reads/case,CSV 1 + 20 under 3/min, real resources and labeled guards | Correct normal results/budgets/bytes; all raw errors/percentiles/plans/resources, safe failure cleanup/no deadline reset | NOT RUN | NONE RECORDED; no SLA/disabled-security/free-tier capacity claim |
| P12-S02-INT-008 coherent built candidate/affected regression | T012; P12-V25; V33-01–V33-08; V34-23/24 | Actual locked build/exports/current native runtime/bundle/diagnostics and affected browser/AT/workload reruns | Normal source fixes/consumers/current artifact/privacy agree; first FAIL retained and stale affected proof excluded | NOT RUN | NONE RECORDED; manifest/dev server not compiled Linux/deployed qualification |
| P12-S02-INT-009 exact phase/traceability/P13 handoff | T013; P12-V01–P12-V26; all 32 parent exits; D37/REL-001–REL-032 | All 102 requirements/114 children/95 checks/32 release gates, actual S01/S02 assertions/results and precise later owner | Every current required branch independently earned, exact P13 target/operator/restore/tail/release residuals open; no blanket READY | NOT RUN | NONE RECORDED; record work only under explicit actual reconciliation |

Required W34 profiles retain their independent owning contracts; these are qualification datasets, not product quotas:

| Profile | Exact facts to establish | Independent boundary |
| --- | --- | --- |
| W34-S | D32 exact 12 products/2activewarehouses/6 active+1archivedbins/7 PO/8 SO/4 transfers/8 counts | Same verified synthetic sample only, distinct from proposal no-opening fixture and matching26 |
| W34-R | 1000 active products;2Pro warehouses×5 bins;950 products×20 units×10 bins,50entirely known-zero products | 95 openings×100 lines, each 10 products across10 bins;9500 actual balances/100 derivedzero/9600 default rows |
| W34-R histories | POs1–200:80 Issued / 80 Partially Received / 20 Received / 20 Draft; SOs201–400:80 Confirmed / 60 Picked / 40 Shipped / 20 Draft; transfers401–420:10 Received / 10 In Transit; counts 421–440:10negative 1/10zero | 9680physical movements=9500+100+40+30+10;745 accepted=95+280+320+30+20; exact progress/reservation/events from D34 literal action manifest |
| W34-L | 1000stockedproducts×10 bins×1 warehouse→10000 rows/movements via 100 openings×100 lines; product 1001 in one bin→10001 | No other derived-zero pairs; overflow rejects full export while matching JSON pagination truthful |
| W34-B | Actual escaped UTF8 CSV 10 MiB=10485760 bytes includingBOM/+1, largest legal 100 line/200 allocation/placement source shapes | Unreachable JSON/BSON caps remain lower-layer guard vectors, not invalid legal DTOs |
| W34-F | Tiny normal causal fault/admission fixtures | Do not use volume to conceal outcome/resource mechanism |

Private profiles provision synthetic Starter then legitimately upgrade to Pro; do not borrow demo's initial-Pro exception. Set INR before monetary data; W34-R defaults cost 100/sales 150 minor units/threshold 5. Setup has a separate 30-minute cap and one writer, every bounded action still follows D31. Setup/pacing time is reported separately, never hidden in request measurements. All normal read measurements follow settled writes unless a named overlap case is deliberate.

For each normal read case use **3 warmups +20 measured requests, concurrency1** within actual production-like30/120/300-per-minute windows. CSV uses **1 warmup +20 preparations** over sufficient real **3/min** windows and one-preparing permit. No unrelated client spends the same budget; no fake clock/security-disabled result is called end-to-end capacity. Capture all samples/timeouts/errors plus descriptive p50/p95/max, actual scoped query plans, separate DB/snapshot/preparation/encoding/end-to-end time, bytes/rows, peak RSS/heap/pool/cursor/permit cleanup. Explain output alone is not transaction latency; no index-only substring/computed/known-zero acceleration assumption.

Valid normal profiles must meet existing D30/D31 budgets: DB 5s/lookup 2s, transaction body 8s/response 15s and exact commit bounds, CSV snapshot 5s/preparation 10s, client read 8s/lookup 5s/mutation 20s/export 60s as applicable. Deliberate correct UNKNOWN fault is not normal successful latency; no timeout/response-limit/truncated success counts as passing normal profile. Boundaries remain JSON 262144 bytes/depth 12/query 32/encoded target 4096/response 2097152 bytes/BSON 1048576 bytes, limiter 8192 keys, source 100 lines/200 allocations under owning contracts. Measure actual legal sizes and label unreachable guard vectors separately.

All runtime checks remain NOT RUN and evidence NONE RECORDED. Inspect actual scripts/targets before future execution. Meaningful real replica/API/browser/AT/native/host assertions are not interchangeable; mocks cannot certify another layer. Gate retries=0; diagnostic reruns preserve first failures and use fresh owned state or original frozen intent appropriately. Rerun affected failed checks after actual relevant changes; reuse valid unchanged proof and do not repeat unrelated full suites after cosmetic edits. Record safe revision/change context/date/environment/procedure/independent expected/actual/result/limitations without secrets.

## 8. Sprint exit acceptance

These are earned sprint gates, not duplicate atomic-task checkboxes. Required current FAIL/NOT RUN or missing actual binding prevents qualified S02/P12 exit, while independent authorized development may continue. Precise P13 actual-target/operator/release branches remain separately open.

| Exit ID | Required observable outcome | Source assertion | Actual evidence | Result | Missing condition / next action |
| --- | --- | --- | --- | --- | --- |
| P12-S02-EXIT-001 | Current complete route/form/state/source/public/download, responsive/keyboard/manualAT/browser and workload/resource contribution independently passes | Section 6/7 exact AC/VERIFY, P12-V21–V26 | NONE RECORDED | NOT RUN | Earn actual current scope, no rendered-route/helper/family/test-count proxy |
| P12-S02-EXIT-002 | All 13 task definitions/66ACs/66VERIFY pass with canonical state/checkbox agreement | Owning task blocks/index | NONE RECORDED | NOT RUN | No omitted blocked/unbound/unverified branch |
| P12-S02-EXIT-003 | Complete required D28 route/state and D34 Windows stable/engine/NVDA/viewport/style matrix earned | T001–T009; parent P12-EXIT-027/028 | NONE RECORDED | NOT RUN | Missing required current lane stays open; emulation not native mobile proof |
| P12-S02-EXIT-004 | Exact normal-service profiles, independent current workload/complete local download/admission/cleanup assertions earned | T005/T010/T011; parent P12-EXIT-023/024/029/030 | NONE RECORDED | NOT RUN | No invalid fixture, hidden errors/timeout/truncation, invented SLA or unmeasured capacity |
| P12-S02-EXIT-005 | Normal-owner fixes/current built artifact and actual S01/S02 proof remain mutually valid after affected reruns | T012; S01 T017/T018; parent P12-EXIT-031/032 | NONE RECORDED | NOT RUN | Retain first FAIL and exact candidate context; reuse unchanged valid evidence |
| P12-S02-EXIT-006 | All 32 parent P12 exits and 102/114/95 inventories reconcile at exact branch scope | T013; D37; existing phase/sprint records | NONE RECORDED | NOT RUN | Do not close whole requirement/V family from local subset |
| P12-S02-EXIT-007 | Actual support limits/current missing assertions and precise staged SG-07/08/P13 receiving actions truthful | T009/T013; master/schedule/D35/D36 | NONE RECORDED | NOT RUN | No generic current defect deferral, circular future-success entry or operational authority |
| P12-S02-EXIT-008 | Existing evidence/traceability/progress/handoff/decisions/blockers/release views agree only for actual assigned scope | T013; protocol subject to root development-first precedence | NONE RECORDED | NOT RUN | No record mutation by authoring and no ordinary mandatory test/evidence cadence |
| P12-S02-EXIT-009 | Every actual host/edge/native/custody/backup/restore/session/accepted-tail/release residual has exact owning procedure and open state | D35/D36; AS-018 branches; REL-001–REL-032 | NONE RECORDED | NOT RUN | Absent external atomic/target associations UNBOUND; final release OPEN until actual P13 acceptance |

A task, sprint, phase, requirement and release are different scopes. A P12 current qualified candidate can carry only explicitly owned actual P13 branches; unresolved current product/required Windows/AT/resource defects are not such residuals. Authoring this plan earns none of these runtime exits and changes no existing phase/control/checklist state.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner | Planned versus actual availability | Observable acceptance | Actual artifact/evidence |
| --- | --- | --- | --- |
| This requested sprint document | Authored plan only, execution NOT STARTED | 13tasks/66AC/66VERIFY, full route/state/lane/profile and exact exits/handoff | Only file generated now |
| Normal source/shared/UI/API fixes and meaningful procedures | Planned later actual assigned scope | T002–T012 normal consumers, actual browser/replica/AT/resource assertions | NONE RECORDED by authoring |
| Exact actual profile/measurement/matrix/current candidate proof | Planned explicitly assigned qualification only | T001/T007–T013 safe real context/independent assertion/results/limitations | No test/profile/image/evidence artifact created now |
| Existing record reconciliation and exact P13 receiving handoff | Planned only actual affected assigned record scope | T013; D37/phase/PROGRESS/HANDOFF/Evidence/REL owners | No sibling/control edited |

| Receiving phase/sprint | Earned boundary to consume | Producer/contract | Remaining unqualified branch/state | Concrete next action |
| --- | --- | --- | --- | --- |
| [Planned P13-S01](../Phase_13_Deployment_and_Portfolio_Release/P13-S01_Production_Configuration_Deployment_Backup_and_Restore.md) | Qualified current candidate/build/lock/config/contracts/sample/captures/source/matrix/profile/results and exact residuals | T013 actual proof currently NONE RECORDED | Actual native Linux/HTTPS/proxy/IP/cookie/cache/static/SPA/API/network/cost/deployed capacity/one-open-instance/edge; atomic associations UNBOUND, NOT RUN | Establish SG-07 safe actual authority/target readiness, then earn V35 results; no deployment now |
| P13-S01 CSV edge/resource branch | Complete independent local bytes/filter/admission/finalPro/permit/resource proof | T005/T011; S01 T014; D23/D30; V35-09/10/13 | Actual uncompressed Content-Length/negotiation/proxy/disconnect/cold-start/target capacity NOT RUN | Matching actual compiled target/full bytes; local response headers/download event not edge guarantee |
| P13-S01 custody/backup/restore/security/tail branch | Independent source/H/R/reservations/progress/transit/currencylock/plan/accepted identities and uncertainty/lookup oracles | S01 T011/T012/T015/T017; S02 T006/T010/T013; D36 | Supported tools/encryption/key recovery/two-copy custody/quiescent capture/empty-target restore/current session invalidation/rewound accepted tail/RPO 24h/RTO 4h/one-open-instance and conditional separately authorized reset NOT RUN | Establish SG-08 safety/authority/tools/key/custody/capacity before capture/import; earn full reconciliation/security/tail before reopening, no old-prefix/dump substitute |
| Actual support-extension owner where release scope includes it | Current evaluated Windows/engine/NVDA/viewport/settings/support and native runtime scope | T007/T009/T012; D34 §13/D35 | Native Safari/macOS/iOS VoiceOver/Android TalkBack/physical keyboard/other-platform claims unqualified; required current Windows gaps cannot move here generically | Bind actual included support claim/procedure/native target; no paid device service inferred |
| [Planned P13-S02](../Phase_13_Deployment_and_Portfolio_Release/P13-S02_Release_Smoke_Checks_Demo_Walkthrough_and_Handoff.md) | Current private/public journeys/capture provenance/traceability/evidence and exact open release gates | T013; D37/REL-001–REL-032 | Actual post-P13-S01 release smoke/demo walkthrough/operational/support/cost/evidence acceptance/final disposition NOT RUN | Reconcile actual later results before release READY; no fabricated approver/date/publication authority |
| Normal feature/shared owners and existing controls | Precise real defect/source/assertion/consumer/candidate change and next action | T002–T012 actual failure/fix context if performed | Current local product/browser/AT/resource gaps stay current, absent proof unverified | Continue development under root mode; checks/evidence/reconciliation only within actual request |

P13 planned paths identify receiving scope, not existing atomic tasks, safe targets or authority. Missing external associations remain UNBOUND until actually authored/bound. SG readiness allows the first safe scoped procedure; its successful result is earned afterwards before acceptance/promotion. P13-S02 follows actual P13-S01 results; S02 creates neither file nor performs either phase.

## 10. Risks, decisions, blockers and records

| Precise risk / existing decision route | Affected scope | Required owning resolution | Current state / next action |
| --- | --- | --- | --- |
| Ordinary coding versus legacy qualification cadence | All tasks/exits | Root AGENTS §3/companion rule governs actual scope | Document only; no automatic suite/evidence/record/Git action |
| Required native Windows/engine/NVDA lane unavailable | T001/T009/T013 | Keep exact NOT RUN/support limits, no engine/DOM/pixel substitute or generic P13 reassignment | Independent feature development continues; full current qualification cannot PASS |
| Dirty guard/native warning/original intent conflation | T006 | App-controlled guard versus actual native history/unload limitation and server outcome separate | No private-router/mode workaround/full-form persistence/new-key guess/navigation rollback claim |
| Component/screenshot/mock/emulation proof inflated | T002–T009 | Normal real API/replica plus actual claimed keyboard/AT/native/visual layer | No fabricated accepted response or image used as stock/restore proof |
| Unsafe profile setup/self-oracle/security-disabled benchmark | T010/T011 | Normal bounded30-minute setup/exact independent manifests/real limiter/CSRF/session/durability and pacing | Unsafe/invalid/timeouts fail honestly, no state patch/hidden error/paid fallback |
| Local file mistaken for edge/deployed capacity | T005/T011/T013 | Full local bytes now; exact actual uncompressed edge/negotiation/disconnect/target resource procedures P13 | No partial-as-complete or header/download-event-only assertion |
| Candidate drift/auto-green visual baseline/records | T012/T013 | Real first FAIL/fix/affected rerun/candidate context; preserve concurrent changes/valid unchanged proof | No blind image acceptance/global closure or duplicate tracker |
| Readiness versus earned host/restore/release success | T013 | SG-07/08 prerequisites before procedure, actual qualification before promotion/reopening/release | P12 candidate is no READY/deploy/reset/restore/publication authority |
| Forecast pressure/unsupported client claims | All estimates/support exits | Central 3/4/5 D096–099 assumptions; real native extensions before claim | Reforecast or limit honest claim, never waive included acceptance |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md), [handoff](../HANDOFF.md), [traceability](../../37_Requirements_Traceability_Matrix.md) and [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) as the owners. This is no competing tracker. During explicitly requested qualification/reconciliation update only actual affected existing records with safe real results/limitations; preserve unrelated changes and valid evidence.

Evidence follows the existing guide: actual real task/run context, safe revision/change/config, date/environment/procedure, independent expected/actual/result/layer/limitations and first-failure/fix/rerun relationship. Do not create placeholder packs or record secrets/session/CSRF/private payloads/raw operation keys/digests/restricted backup material. Date of document authoring is not runtime execution evidence.

A request to author this sprint file writes only this file and checks no task. No application test/build/browser/workload/seed/database/capture/host/backup/restore or Git mutation is performed. Final release acceptance remains separate and open until actual full P13 obligations and records agree.

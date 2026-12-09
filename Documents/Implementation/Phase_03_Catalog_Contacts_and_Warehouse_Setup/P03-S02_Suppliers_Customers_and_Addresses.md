# P03-S02 - Suppliers, customers and addresses

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-04 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md\
> Phase: P03 - Catalog, contacts and warehouse setup\
> Milestone(s): M1 - Foundation\
> Implementation status: IN PROGRESS (0 of 13 task records DONE; 10 IN PROGRESS and 3 NOT STARTED; per-row VERIFY binding and manual NVDA+Edge sign-off pending)
> Sprint exit verification: NOT RUN (per-row VERIFY bindings unbound; aggregate automated observations in `EV-P03-EXIT-20261209T072000Z-r01` @ `5a8ed6f` are supporting only); manual NVDA+Edge NOT RUN\
> Execution/evidence: [EV-P03-EXIT-20261209T072000Z-r01](../Evidence/P03/P03-EXIT/20261209T072000Z-r01/README.md) (`0ab1c69`, `f5f95a2`, `5a8ed6f`).


**Current record reconciliation (2026-12-09):** canonical task states and their exact VERIFY rows govern completion. Earlier authoring-only availability statements are historical. P01/P02 local code and scoped passes are preserved; they do not close missing assertions. P03 has existing partial API/UI implementation. Current task totals and next work are in [PROGRESS](../PROGRESS.md) and [HANDOFF](../HANDOFF.md). No application checks ran during this update.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Deliver real private supplier/customer create, edit, search, list, detail, address-book/default management and checked archive workflows on both Starter and Pro. Keep the families as separate nonunique business records. Provide actual needed canonical related-order/shipment reads and trusted selection/retain/snapshot/eligibility collaborators without importing accounts, messages, accounting or physical stock operations.

This file defines **13 planned tasks**, all NOT STARTED, Unassigned and unchecked. Runtime checks are NOT RUN with evidence NONE RECORDED. Creating the plan does not start those tasks, bind document 37 or update another control file. Parent/index/progress documents retain historical authoring snapshots until authorized execution reconciles them.

The central schedule owns the **2 / 3 / 3 effort-day** optimistic/reference/conservative assumption and **D023-D025** reference window, within P03's **6 / 9 / 10** envelope and **D020-D028** window. These are relative forecast assumptions, not calendar promises or acceptance waivers. P03-S02's actual prerequisite is P02-S02 capability; neither product implementation nor a future successful order/posting is an added hard entry dependency. Follow central default sequence within actual authorization and reforecast there when justified.

Required observable sprint outcomes:

1. Exact separate canonical models, browser-safe contact/address schemas, nonunique search keys/indexes and scoped product-independent APIs work on both plans.
2. Empty/one/10-entry address books, stable edited/reordered identities, new-row assignments and explicit same-book primary/customer-shipping defaults work atomically; invalid or eleventh rows reject the whole save.
3. Current reviewed new party/address selection and retained saved source facts use the same genuine contact control/session boundary, with no live default substitution or master snapshot cascade.
4. Actual complete family-specific dependency queries power read-only archive previews; final archive rechecks after controls, preserves identity/history and handles current no-op, stale revision and rollback honestly.
5. Contact detail consumes actual bounded canonical purchase/sales/shipment read contracts with successful empty versus unavailable distinction, safe source links and truthful matching counts.
6. Real family routes/forms/tables/history/dialogs and nonunique-create uncertainty handling pass required API/replica/browser/keyboard/AT/style/privacy checks.
7. During implementation, actual task/AC/procedure/evidence/traceability/phase/progress/handoff agree; normal source/frozen destination/accepted history/public/native-host/recovery acceptance remains explicitly owned later.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Separate supplier/customer masters | Business/contact text, optional nonunique communication, current/archived views; no family conversion or shared identity | FR-CON-001/002; D15 sections 2-3 |
| Exact book/default replacement | 0..10 embedded addresses; stable IDs, unique normalized labels, exact new/existing/clientKey assignments, explicit pointer repair | D15 section 4; D29 sections 3.2/6.2; D30 sections 6/8 |
| Atomic guarded CRUD | Original expectedRevision, current authority, real user/workspace/contact controls, material/no-op/stale and no account/stock/currency effects | NFR-004/005; D15 sections 5/9; D31 sections 6/14.1 |
| Selection and snapshot support | Correct-family current reviewed PartySelect versus same-source PartyRetain, saved address preservation and eligibility control interfaces | BR-006/024; AS-009-C05/C06 supporting; D15 section 6 |
| Archive and dependency predicates | Full related PO versus SO/active commitment blockers across all warehouses/pages, read-only preview and final recheck | BR-020/022/024; AS-009-C05/C06 scoped |
| Actual related reads | Scoped supplier purchases/receipt links, customer sales/shipment histories and recorded-versus-current facts | FR-CON-001/002; D15 section 8; D30 existing source queries |
| Protected web and real verification | Exact supplier/customer routes, identity-safe address forms, dirty/error/unknown/accepted states and required accessible UI/security/real replica proof | D07/D13/D26-D28/D34; AS-017-C03/C07..C10 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Product/category/unit and warehouse/bin CRUD, stock balances, reservations, movements/opening | Other P03/P04/normal domain owners; canonical dependency/read composition only when needed here | No product-first entry; no physical writer or temporary stock fixture |
| Universal party/CRM/account subsystem | No cross-family identity/synchronization, users/roles/seats/credentials/login/invite/portal/messaging | D15 sections 2/3.2/11; D11 |
| Financial and integration features | No credit limits, customer balances/payables, tax/payment terms/accounting/settlement, geocoding/carrier validation, import/export/merge/attachments | D15 section 2; operational report CSV belongs to D23 |
| Standalone address resources or schema invention | Embedded bounded book; no address collection/API or added country/postal/phone assumptions | Exact storage/wire authority D29/D30; D15 normalization |
| Actual full PO/SO/receipt/shipment mutation and posted snapshot/race qualification | Normal P05-P07 with P04 prerequisites and P12 integration, reusing current canonical collaborators/reads | No fake accepted source/operation/reservation/movement/history to claim pass now |
| Complete public demo/seed/landing and native-host/recovery/release | P11-P13 owning work; current direct recognized demo-write denial still required | D25/D32/D35/D36; no raw contact data/public projection credit from disabled demo |
| Other files or operational actions during this request | This requested Markdown only; no control/source/test/evidence/scaffold, install, DB, branch, commit, deploy or reset | Current authoring authorization; no application task checked |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| [D15 sections 2-12](../../15_Suppliers_and_Customers_Spec.md) | Primary separate-family/text/email/phone/address/default/snapshot/archive/search/history/outcome behavior | All tasks |
| [D29 sections 2-4/6.2/8-9/15-17](../../29_Data_Model_Spec.md) | Exact BSON/schema/null/IDs/search/control/provenance and source/party/address snapshot persistence | [P03-S02-T002](#p03-s02-t002) through [P03-S02-T009](#p03-s02-t009) |
| [D30 sections 2-6/8-11/14-15](../../30_API_Contract_Spec.md) | Exact Contact/Row/Input/Ref/Assignment/PartySelect/Retain/query/endpoint/method/headers/errors and canonical source reads | [P03-S02-T002](#p03-s02-t002) through [P03-S02-T012](#p03-s02-t012) |
| [D31 sections 4/6/14.1/15/16.1](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Actual bounded runner/current controls/original review/same-session eligibility/final archive/rollback/read observation | [P03-S02-T004](#p03-s02-t004) through [P03-S02-T009](#p03-s02-t009), [P03-S02-T012](#p03-s02-t012) |
| [D12](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13](../../13_Security_Privacy_and_Workspace_Isolation.md) | Current protected private context/CSRF/scope/redaction/demo/access epochs and no contact account/currency side effect | [P03-S02-T001](#p03-s02-t001), [P03-S02-T003](#p03-s02-t003), [P03-S02-T004](#p03-s02-t004), [P03-S02-T012](#p03-s02-t012) |
| [D18](../../18_Purchase_Orders_and_Partial_Receiving_Spec.md), [D19](../../19_Sales_Orders_and_Reservations_Spec.md), [D20](../../20_Picking_and_Shipment_Confirmation_Spec.md), [D17](../../17_Inventory_Balances_Movements_and_Audit_Spec.md) | Exact source lifecycle/commitment/snapshot/relationship and canonical read ownership; normal accepted service proof later | [P03-S02-T006](#p03-s02-t006) through [P03-S02-T009](#p03-s02-t009) |
| [D07](../../07_State_Management_Architecture.md), [D26](../../26_Design_Tokens.md), [D27](../../27_Shared_Component_Spec.md), [D28 sections 5-6/8.2](../../28_Web_Routes_Screens_and_Form_Behavior.md) | Query/URL/epochs, real component/form/field-array/table/history/dialog/dirty and outcome consumers | [P03-S02-T010](#p03-s02-t010), [P03-S02-T011](#p03-s02-t011), [P03-S02-T012](#p03-s02-t012) |
| [D04](../../04_Project_Structure.md), [D33](../../33_Development_and_Agent_Coding_Standards.md), [D34](../../34_Testing_Strategy_and_Test_Data.md), [D35](../../35_Deployment_and_Environment_Standards.md), [Evidence rules](../Evidence/README.md) | Canonical separate modules/public interfaces, scripts/real safe harness/layers/race/matrix and truthful evidence | Every task; especially [P03-S02-T001](#p03-s02-t001)/[P03-S02-T012](#p03-s02-t012) |
| [D37 section 14](../../37_Requirements_Traceability_Matrix.md), [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md) | Actual source/requirement/AS/task/AC/procedure/V/evidence bindings; DEC-005/010 snapshot/control decisions; C32-01 report-only correction retained | All record sections; [P03-S02-T013](#p03-s02-t013) |

Use the central P03-S02 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-CON-001/002; AS-017-C03; NFR-004; V34-05 | Both families' actual create/edit/list/detail/search/archive, nonunique business/communication values, no accounts/stock/currency/message effects | [P03-S02-T002](#p03-s02-t002) through [P03-S02-T005](#p03-s02-t005), [P03-S02-T007](#p03-s02-t007) through [P03-S02-T012](#p03-s02-t012); exact local AC/VERIFY rows | Full normal order/receipt/shipment consumers P05-P07/P12; no global AS/V pass |
| AS-017-C03/C05 supporting; BR-024 | 0/1/10/11 book, new assignment/existing/removed/foreign/duplicate/reorder/null/omission and explicit primary/shipping pointer branches | [P03-S02-T002](#p03-s02-t002), [P03-S02-T004](#p03-s02-t004), [P03-S02-T005](#p03-s02-t005), [P03-S02-T010](#p03-s02-t010), [P03-S02-T012](#p03-s02-t012) | Actual order shipping selection/confirmation completeness and confirmed destination P06/P07 |
| BR-006; AS-009-C05/C06 supporting; V31-11 | Current select/retained saved facts, original reviewed revision and controlled snapshot/eligibility public interfaces; no master cascade | [P03-S02-T005](#p03-s02-t005), [P03-S02-T006](#p03-s02-t006), [P03-S02-T008](#p03-s02-t008), [P03-S02-T012](#p03-s02-t012) | Real saved/frozen PO/SO/shipment snapshots and actual normal admission/removal/state races P05-P07/P12 |
| BR-020/022/024; AS-009-C05/C06 scoped | Distinct complete supplier PO versus customer SO/commitment predicates, whole scope, read-only preview and atomic final/current writer/fault/no-op/stale/retention | [P03-S02-T007](#p03-s02-t007), [P03-S02-T008](#p03-s02-t008), [P03-S02-T011](#p03-s02-t011), [P03-S02-T012](#p03-s02-t012) | All later normal source/stock/terminal/history/blocker state producers P05-P07/P12; other master archives S01/S03 |
| FR-CON-001/002; AS-017-C03 supporting; V31-13 | Actual bounded related PO/SO/shipment reads, authorized source relationships/full counts/safe links/empty/error and current-versus-recorded labels | [P03-S02-T003](#p03-s02-t003), [P03-S02-T009](#p03-s02-t009), [P03-S02-T010](#p03-s02-t010), [P03-S02-T012](#p03-s02-t012) | Populated accepted receipt/shipment/frozen history and full source detail UI P05-P07/P12 |
| AS-010-C01/C02/C03 scoped; AS-017-C03/C07..C10; NFR-003/008/014 | Direct security/method/scope/recognized-demo mutation denial and actual current UI/dirty/nonunique-create-unknown/accessibility/privacy | [P03-S02-T003](#p03-s02-t003) through [P03-S02-T012](#p03-s02-t012) as applicable | Full redacted public sample projection/seed/landing P11 and required integrated/native-host work P12/P13 |
| NFR-018; AS-018-C07; P03-EXIT-009/012..018 contribution | Actual local assertion/procedure/context/evidence and records agree; exact later consumer/host qualification remains owned | [P03-S02-T001](#p03-s02-t001), [P03-S02-T013](#p03-s02-t013); every task's record rows | Whole P03 requires product/location exits; final release checklist remains separate |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.


### 3.1 Exact contract checklist

These are locators into existing authoritative contracts, not a replacement schema. Reconcile any actual incompatibility in the owning specification and existing decision/blocker records before dependent implementation.

| Contract concern | Consumed boundary | Required observable distinction |
| --- | --- | --- |
| Canonical families | D29 separate suppliers/customers with stable server workspace/ID, nonunique businessName/contactName/email/phone; nonunique status/name search indexes | Same business in both families remains independent; wrong-family ID cannot substitute; no contact user/credential/seat/message |
| Contact text | D15/D29 business name 1-160, optional contact name 1-120; trimmed NFC plain text and exact Unicode/control rules. Email supported ASCII <=254, local part preserved/domain lowercase; whole-value lowercase emailKey is search-only. Phone 3-40 text with a digit | Optional null differs from invalid nonnull blank; permitted duplicates, punctuation/extensions and leading-zero postal text remain valid; no owner-login normalization |
| Book and identity | D30 AddressInput has every declared scalar key and exact NewOrExisting(addressId): existing addressId with clientKey:null or new addressId:null with unique clientKey. New parent accepts only new rows; persisted/response Address omits clientKey | Book 0..10, stable existing edit/reorder, fresh new IDs; removed/foreign/unknown/recycled/duplicate IDs and normalized labels reject; no automatic subdocument identity or array-position key |
| Address content | Label 1-60, optional recipient 1-120, required line1 1-160, optional line2 1-160, city/region 1-100, postalCode 1-24 and required supported country under D29/D30 | No country inference from Surat/Ahmedabad/timezone/phone, Indian-only layout, numeric postal conversion, HTML/newline structure or deliverability claim |
| References and assignments | D30 AddressRef existing/new/clientKey union or null; primary and customer-only default shipping refer to candidate same-book entry; new refs resolve only to new rows in same request | Exact meta.assignments for newly accepted row keys; no clientKey business/idempotency meaning, other-book ref, first-row default or primary-as-shipping fallback |
| Create versus PATCH | Exact SupplierCreate/CustomerCreate and SupplierPatch/CustomerPatch; PATCH original expectedRevision, at least one editable field, omission unchanged, declared scalar null clears, present book full replacement, [] clear, null book invalid | Invalid row/ref rejects all fields; removing a selected address explicitly clears/replaces every affected pointer; fresh semantic no-op preserves material revision/time, stale still conflicts |
| Selection/snapshot | D30 PartySelect={mode:'select',partyId,expectedRevision,addressId:null or Id}; PartyRetain={mode:'retain',partyId}; correct family comes from trusted owning coordinator | New selection uses current reviewed active same-parent facts; saved retain preserves source-owned values after permitted master edits/removal while checking current lifecycle/eligibility; no raw client snapshot/default substitution |
| Archive | Supplier nonterminal PO draft/issued/partiallyReceived; customer SO draft/confirmed/picked plus active matching commitments, and exact integrity checks under D31 | Terminal received/cancelled/closed PO or shipped/cancelled SO history alone does not block; supplier's received warehouse stock is not a product-style zero-stock requirement; no forced cleanup/cascade |
| Preview versus final | Exact ArchivePreview/BlockerGroup/TargetRef; applicable supplier openPurchaseOrders and customer openSalesOrders/reservations semantics; all true counts, maximum 10 distinct groups and 25 examples total, safe parent links | Preview read-only under bounded primary observation; failed/inconsistent read never eligibility; final current whole-scope recheck after genuine controls and original revision; fresh archive no-op versus stale conflict |
| Related reads | Existing POQuery supplierId, SOQuery customerId and ShipmentHistoryQuery customerId/salesOrderId; receipt history uses purchaseOrderId, not an invented supplierId filter | Actual complete scoped queries/DTOs/counts/date/independent page behavior; source/party relationship validated server-side, recorded facts separate from current master |
| Non-keyed outcome | Contact CRUD/archive is not K posting; unexpected Idempotency-Key follows D30 422 UNEXPECTED_IDEMPOTENCY_KEY | No operation ledger/browser journal/create-result key invention; nonunique matching row not conclusive identity, known accepted+failed refresh remains accepted and prior unknown stays unresolved |

### 3.2 Current proof and later normal-service integration

Actual complete canonical eligibility/predicate/read implementations are required now. Independent exact policy/query/DTO vectors and real current empty/coherent metadata/read-failure/API/current-writer cases establish their named scope. A positive caller-contract witness must use an explicitly trusted isolated coherent **nonstock** composition with all required schema/controls/session; label an abort-only observation accurately. Neither proves a normal accepted PO/SO/receipt/shipment service. Do not fabricate accepted operations, immutable receipts/shipments, active reservations, stock/movements or a temporary production source writer.

Real saved contact/address snapshots, later master/default/removal edits, retained Draft values, deliberate reviewed reselection, PO issue/SO confirmation freeze, complete shipping requirement and actual shipment destination all remain normal P05-P07/P12 obligations through these same interfaces. Full populated history/count/page/date and actual dependency admission/removal/fulfillment versus archive races likewise remain bound to those producers. Keep missing receiving atomic associations UNBOUND, never fake task IDs or global AS/V completion.

Future successful posting is not a prerequisite for its own contact/read foundation. Actual current required currency-side-effect, control, validation, archive, query, API, browser/keyboard/AT/style and uncertainty checks remain current exits; they cannot be silently postponed to later integration.

### 3.3 Planned web paths and source ownership

Under D04, use actual existing equivalents when present. The following filenames are **planned**, not scaffold requirements or availability claims. Task file tables own changes; this map only makes T010/T011's route/component destinations concrete.

| Owner | Expected planned files / boundary |
| --- | --- |
| Supplier feature | frontend/src/features/suppliers/api.ts, queryKeys.ts, queries.ts, forms/SupplierForm.tsx, components/SuppliersTable.tsx, SupplierDetail.tsx, ArchiveSupplierDialog.tsx |
| Supplier thin routes | frontend/src/pages/suppliers/SuppliersPage.tsx, SupplierDetailPage.tsx, SupplierCreatePage.tsx, SupplierEditPage.tsx; exact /app/suppliers, /new, /:supplierId, /:supplierId/edit |
| Customer feature | frontend/src/features/customers/api.ts, queryKeys.ts, queries.ts, forms/CustomerForm.tsx, components/CustomersTable.tsx, CustomerDetail.tsx, ArchiveCustomerDialog.tsx |
| Customer thin routes | frontend/src/pages/customers/CustomersPage.tsx, CustomerDetailPage.tsx, CustomerCreatePage.tsx, CustomerEditPage.tsx; exact /app/customers, /new, /:customerId, /:customerId/edit |
| Shared address form | Reuse existing actual shared form primitives; a justified reusable frontend/src/components/forms/AddressBookFields.tsx may hold pure row/default controls without a global mutable contact store |
| Backend/public reads | Canonical suppliers/suppliers.public.ts and customers/customers.public.ts; actual purchasing/purchasing.public.ts, sales/sales.public.ts and inventory/inventory.public.ts only for needed scoped queries, never sibling model imports or new universal controller |
| Contracts | packages/contracts/src/contacts/index.ts and owned exact browser-safe schemas/types; compiled public exports, no backend import in web |
| Verification | Existing backend/tests/unit and integration, frontend/tests/contacts and tests/e2e task paths; actual current manual AT/style procedures and evidence only during authorized execution |


## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Actual authoring context | 2026-12-04 Asia/Calcutta; D:/POC/ERP; master, no resolvable HEAD; proposal/AGENTS/Documents untracked | Preserve unrelated files; no invented commit/remote/integration branch |
| Existing file baseline | 64 non-.git files before this addition; existing source documentation hashes match prior reviewed copies | Only target is added; hash comparison verifies existing files unchanged |
| P03 authored files | 00_Phase_Plan.md and P03-S01 exist; requested S02 absent; S03 still planned/uncreated | S01's 13 planned tasks remain unexecuted; no product-first gate or automatically generated sibling |
| Application/tooling/evidence | No application manifests/lockfile/source/tests/runtime evidence or established replica/browser/AT/deployed context | Every implementation/test path below is planned; actual producer/source/target checks required before use |
| Source authority | Root AGENTS/proposal/agreed tree/master/schedule/protocol/templates and current D15/D29-D31/UX/testing contracts reviewed | Exact domain/storage/wire/consistency authority retained; reference repositories are structural inputs only |
| Control snapshots | Existing parent/index/PROGRESS/D37/HANDOFF contain historical authoring/unbound state | Do not edit those snapshots now or treat their prior absence wording as current filesystem truth |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P03-S02-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P03-S02-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P03-S02-ENTRY-003 | Actual consumed P01/P02 protected API/UI/control/contract/runner/schema/harness capabilities usable | Central P02-S02 prerequisite; [P03-S02-T001](#p03-s02-t001) | NONE RECORDED | NOT RUN | Inspect actual producer code/task/assertions; authored documentation does not establish readiness |
| P03-S02-ENTRY-004 | Independent owned real synthetic resource/target/constraints and safe action/cleanup capability | D34 section 4; D35 section 6; actual P01/P02 harness | NONE RECORDED | NOT RUN | No private/deployed/ordinary development/demo fallback or hidden default configuration |
| P03-S02-ENTRY-005 | Needed current exact contact/source-read interfaces and scoped ready task identified | D15/D29-D31; parent phase sections 3.3/6; [P03-S02-T001](#p03-s02-t001) | NONE RECORDED | NOT RUN | No blanket product/location/future-posting prerequisite; missing needed current queries still must be implemented |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P03-GATE-001 / SG-03 | Entry before consumed work | Actual P01/P02 -> T001/selected task | Owner/session/CSRF/typed contracts/UI and genuine current-user/workspace/runner/schema/harness capability | NOT RUN; upstream tasks unexecuted | Verify actual capability and precise missing owner; no duplicated controls |
| Separate exact contract/model/query | Before CRUD/UI/caller integration | T002/T003 -> T004-T011 | Finite exact family/input/DTO/query/null/ref/assignment and canonical scoped identity | NOT RUN | No universal party store/owner-login normalization/unique business name or email |
| Current eligibility/edit/address boundary | Before mutation or dependent new/retain admission | P02 controls + T004/T005/T006 -> T007/T008/callers | Real user/workspace/contact modified controls; caller's same bounded session/original review | NOT RUN | No no-op fence/nested commit/client snapshot or silent stale reselection |
| Actual source dependency/related read support | Before archive predicate and claimed detail history | Canonical purchasing/sales/inventory public owners + T007/T009 | Whole-scope real queries and exact exposed D30 read DTO/query/error/observation | NOT RUN | No hardcoded empty success or new guessed contact-history endpoint; failure not unused |
| Current UI and outcome | Before usable product-independent contact handoff | T010/T011 -> T012 | Real family address/default/history/archive/dirty/accepted/unknown/accessibility behavior | NOT RUN | Nonunique create match is not conclusive result identity; no automatic replay/clone |
| Actual current qualification versus later integration | Sprint exit / downstream | T012 -> T013; P05-P07/P12 later | Current real controls/read/API/UI/AT now; normal saved/frozen/accepted-source/physical-history races later | NOT RUN; receiving atomic association UNBOUND | No mock/primitive/metadata witness as normal accepted service pass; current required lanes not deferred |
| P03-S01/S03 | Independent scheduled master work | Actual P02 -> each sprint | Central default sequence, exact consumed public interfaces as needed; no new hard product/location prerequisite | S01 authored/unexecuted; S03 planned/uncreated | Continue only user-authorized dependency-ready work, no automatic sibling generation |
| P05-S01 / P06-S01 downstream | Before actual purchase/sales work | Actual P03-S02 + P04-S02 -> normal order consumers | Supplier/customer/address controls/snapshots plus actual stock/posting/recovery prerequisites | UNBOUND receiving atomic tasks; NOT RUN | Contact capability alone does not prove complete Draft/issue/confirmation or accepted shipment |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P03-S02-T001](#p03-s02-t001) | Verify the actual contact sprint prerequisites and safe execution context | Actual P01/P02 consumed capability; inspected by T001 | NOT STARTED; inspect canonical task state and scoped evidence | P03 contact contribution to exits 009/012..018; own local AC/VERIFY rows |
| [P03-S02-T002](#p03-s02-t002) | Implement exact separate contact, address and persistence contracts | [P03-S02-T001](#p03-s02-t001) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 contact contribution to exits 009/012..018; own local AC/VERIFY rows |
| [P03-S02-T003](#p03-s02-t003) | Implement scoped supplier/customer lists, details and active reads | [P03-S02-T002](#p03-s02-t002) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 contact contribution to exits 009/012..018; own local AC/VERIFY rows |
| [P03-S02-T004](#p03-s02-t004) | Implement atomic supplier/customer creation and address assignments | [P03-S02-T002](#p03-s02-t002), [P03-S02-T003](#p03-s02-t003) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 contact contribution to exits 009/012..018; own local AC/VERIFY rows |
| [P03-S02-T005](#p03-s02-t005) | Implement atomic contact edits and complete address-book replacement | [P03-S02-T002](#p03-s02-t002), [P03-S02-T003](#p03-s02-t003), [P03-S02-T004](#p03-s02-t004) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 contact contribution to exits 009/012..018; own local AC/VERIFY rows |
| [P03-S02-T006](#p03-s02-t006) | Implement canonical party selection, retain and snapshot collaborators | [P03-S02-T003](#p03-s02-t003), [P03-S02-T004](#p03-s02-t004), [P03-S02-T005](#p03-s02-t005) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 contact contribution to exits 009/012..018; own local AC/VERIFY rows |
| [P03-S02-T007](#p03-s02-t007) | Implement complete family-specific archive predicates and read-only previews | [P03-S02-T003](#p03-s02-t003), [P03-S02-T006](#p03-s02-t006) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 contact contribution to exits 009/012..018; own local AC/VERIFY rows |
| [P03-S02-T008](#p03-s02-t008) | Implement final contact archive, current-writer races and retained history | [P03-S02-T005](#p03-s02-t005), [P03-S02-T006](#p03-s02-t006), [P03-S02-T007](#p03-s02-t007) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 contact contribution to exits 009/012..018; own local AC/VERIFY rows |
| [P03-S02-T009](#p03-s02-t009) | Implement actual canonical contact-related order and shipment reads | [P03-S02-T002](#p03-s02-t002), [P03-S02-T003](#p03-s02-t003) | IN PROGRESS; canonical read producer implemented in `f5f95a2`; VERIFY rows NOT RUN | P03 contact contribution to exits 009/012..018; own local AC/VERIFY rows |
| [P03-S02-T010](#p03-s02-t010) | Build real contact list/detail and identity-safe address forms | [P03-S02-T003](#p03-s02-t003), [P03-S02-T004](#p03-s02-t004), [P03-S02-T005](#p03-s02-t005), [P03-S02-T006](#p03-s02-t006), [P03-S02-T009](#p03-s02-t009) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 contact contribution to exits 009/012..018; own local AC/VERIFY rows |
| [P03-S02-T011](#p03-s02-t011) | Build contact archive dialogs and honest nonunique save recovery | [P03-S02-T007](#p03-s02-t007), [P03-S02-T008](#p03-s02-t008), [P03-S02-T010](#p03-s02-t010) | IN PROGRESS; inspect canonical task state and scoped evidence | P03 contact contribution to exits 009/012..018; own local AC/VERIFY rows |
| [P03-S02-T012](#p03-s02-t012) | Qualify real contact, address, control, read and accessible UI invariants | [P03-S02-T001](#p03-s02-t001), [P03-S02-T002](#p03-s02-t002), [P03-S02-T003](#p03-s02-t003), [P03-S02-T004](#p03-s02-t004), [P03-S02-T005](#p03-s02-t005), [P03-S02-T006](#p03-s02-t006), [P03-S02-T007](#p03-s02-t007), [P03-S02-T008](#p03-s02-t008), [P03-S02-T009](#p03-s02-t009), [P03-S02-T010](#p03-s02-t010), [P03-S02-T011](#p03-s02-t011) | NOT STARTED; inspect canonical task state and scoped evidence | P03 contact contribution to exits 009/012..018; own local AC/VERIFY rows |
| [P03-S02-T013](#p03-s02-t013) | Reconcile evidence, traceability and exact order-consumer handoff | [P03-S02-T001](#p03-s02-t001), [P03-S02-T002](#p03-s02-t002), [P03-S02-T003](#p03-s02-t003), [P03-S02-T004](#p03-s02-t004), [P03-S02-T005](#p03-s02-t005), [P03-S02-T006](#p03-s02-t006), [P03-S02-T007](#p03-s02-t007), [P03-S02-T008](#p03-s02-t008), [P03-S02-T009](#p03-s02-t009), [P03-S02-T010](#p03-s02-t010), [P03-S02-T011](#p03-s02-t011), [P03-S02-T012](#p03-s02-t012) | NOT STARTED; inspect canonical task state and scoped evidence | P03 contact contribution to exits 009/012..018; own local AC/VERIFY rows |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P03-S02-T001

**Verify the actual contact sprint prerequisites and safe execution context**

- [ ] P03-S02-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Establish the real consumed owner, session, CSRF, workspace, transaction, contract, shared UI and safe test capabilities before contact work. Contacts do not acquire a product or future successful-order prerequisite.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Establish the real consumed owner, session, CSRF, workspace, transaction, contract, shared UI and safe test capabilities before contact work. Contacts do not acquire a product or future successful-order prerequisite. | FR-CON-001/002; NFR-003/004/018; AS-018-C01/C07; SG-03 |
| Exact consumed contract | P03 sections 3.3/4-7; master/schedule; protocol; D04/D12/D13/D29-D31/D34/D35 | D15/D29/D30/D31 retain authority |
| Later boundary | T002 onward consume verified P01/P02 capabilities; P03-S01/S03 remain independent scheduled masters and future P05-P07 normal-source proof remains open. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-003/004/018; AS-018-C01/C07; SG-03 | P03 sections 3.3/4-7; master/schedule; protocol; D04/D12/D13/D29-D31/D34/D35 | Required independent branches below | P03-S02-T001-AC-001, P03-S02-T001-AC-002, P03-S02-T001-AC-003, P03-S02-T001-AC-004 | T002 onward consume verified P01/P02 capabilities; P03-S01/S03 remain independent scheduled masters and future P05-P07 normal-source proof remains open. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P01 schema/runner/contracts/harness and P02-S01/S02 protected UI/workspace interfaces | Entry before consumed action | P03 entry/SG-03 and central P03-S02 dependency | Unexecuted planned producers; NOT RUN | Inspect actual producer task IDs, code and evidence | Start this readiness inspection; do not require its own future output first |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P01/P02 source/public contracts/harness and predecessor evidence | Inspect only until an assigned implementation gap is established | Record exact verified interfaces, installed constraints and synthetic target | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| This task and existing phase/progress/traceability/handoff records | Existing documentation; runtime evidence absent | Future execution observations only; no sibling changes during authoring | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current instructions, Git/worktree/status, source and predecessor task evidence; preserve unrelated work and claim only one active task when authorized.
2. Verify actual P02 owner/session/origin/CSRF/scope and current-user/workspace genuine controls, P01 bounded runner/real replica/schema/compiled contracts, and P02 form/query/dialog/transport primitives.
3. Read the exact separate-family/address/default/select-retain/archive/history contracts; contacts are business records on both plans, not users or seats.
4. Inspect real scripts and establish independent owned run/app/worker/DB/ports/origin/currency/timezone/session/constraint inputs before mutable fixtures. No private/deployed/ordinary-dev/demo fallback.
5. Search actual available canonical purchasing/sales read ports; implement missing necessary reads in their owners later in this sprint rather than return static empty success.
6. Classify actual consumed dependencies separately from future normal order/receipt/shipment integration; P03-S01/S03 are not blanket entry gates.
7. Record actual missing capability, exact owner and next ready action. This document request executes no prerequisite or application task.
8. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T001-AC-001 | Consumed predecessor inspected | Required real security/control/runner/contract/UI capabilities verified or exact missing scope left open | AS-018-C01; P03-ENTRY-003 | P03-S02-T001-VERIFY-001 |
| P03-S02-T001-AC-002 | Safe fixture context established | Independent target capability matches actual isolated resources before writes or cleanup | D34 section 4; D35 section 6 | P03-S02-T001-VERIFY-002 |
| P03-S02-T001-AC-003 | Future producer absent | No product-first or successful-future-order cycle; actual current required read owner remains identified | P03-GATE-009/011; schedule P03-S02 | P03-S02-T001-VERIFY-003 |
| P03-S02-T001-AC-004 | Readiness recorded | Real context, missing producer and next action recorded without invented run/evidence | AS-018-C07 | P03-S02-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T001-VERIFY-001 - Consumed predecessor inspected | P03-S02-T001-AC-001; AS-018-C01; P03-ENTRY-003 | Inspect actual source, installed schema and required producer assertions; authored plans are not evidence. Inspect actual scripts/paths; D34 independent owned synthetic context. | Required real security/control/runner/contract/UI capabilities verified or exact missing scope left open | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T001-VERIFY-002 - Safe fixture context established | P03-S02-T001-AC-002; D34 section 4; D35 section 6 | Compare independently expected app/database/run descriptors, ownership and constraints. Inspect actual scripts/paths; D34 independent owned synthetic context. | Independent target capability matches actual isolated resources before writes or cleanup | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T001-VERIFY-003 - Future producer absent | P03-S02-T001-AC-003; P03-GATE-009/011; schedule P03-S02 | Review dependency graph and available public ports; no fabricated source or stock fixture. Inspect actual scripts/paths; D34 independent owned synthetic context. | No product-first or successful-future-order cycle; actual current required read owner remains identified | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T001-VERIFY-004 - Readiness recorded | P03-S02-T001-AC-004; AS-018-C07 | Compare actual prerequisite artifacts and existing handoff associations. Inspect actual scripts/paths; D34 independent owned synthetic context. | Real context, missing producer and next action recorded without invented run/evidence | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived sprint index | Actual owner/status/context/AC/checks/limitations | P03-S02-T001; P03-S02-T001-AC-001, P03-S02-T001-AC-002, P03-S02-T001-AC-003, P03-S02-T001-AC-004 | NOT STARTED; all checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual product-independent contact contribution and required exits | P03-EXIT-009/012..018 as applicable | Future authorized execution only; no sibling change now |
| D37; owning specs; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence; precise discrepancy/blocker | References above and D37 section 14 | No invented association, waived acceptance or duplicate tracker |
| Existing Evidence/HANDOFF | Actual safe target/source/procedure/expected/actual/result/limits and next action | T002 onward consume verified P01/P02 capabilities; P03-S01/S03 remain independent scheduled masters and future P05-P07 normal-source proof remains open. | Only actual execution creates evidence/record updates; no placeholder artifact now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Document definition only | P03-S02-T001-AC-001, P03-S02-T001-AC-002, P03-S02-T001-AC-003, P03-S02-T001-AC-004 | No application procedure performed | NOT RUN | NONE RECORDED; inspect prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P03-S02-T001 and dependencies | All required current assertions remain unrun | Inspect actual prerequisites, claim one authorized task and record context |
| Receiving owner | T002 onward consume verified P01/P02 capabilities; P03-S01/S03 remain independent scheduled masters and future P05-P07 normal-source proof remains open. | Actual evidence absent; later association UNBOUND until bound | Full normal source/history/public/host scope remains separate | Hand exact interfaces/observations/limits and next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S02-T002

**Implement exact separate contact, address and persistence contracts**

- [ ] P03-S02-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Implement browser-safe exact contact/address schemas and separate canonical supplier/customer model mappings, including nonunique communication fields, bounded identities/defaults and safe response assignments.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Implement browser-safe exact contact/address schemas and separate canonical supplier/customer model mappings, including nonunique communication fields, bounded identities/defaults and safe response assignments. | FR-CON-001/002; BR-024; NFR-004/011; AS-017-C03; V34-05 |
| Exact consumed contract | D15 sections 2-5/11; D29 sections 2-4/6.2/15-17; D30 sections 2-6/8/14-15; D04 | D15/D29/D30/D31 retain authority |
| Later boundary | T003-T011 consume these exact contracts; no contact-specific account, stock, currency, financial or messaging schema is added. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; BR-024; NFR-004/011; AS-017-C03; V34-05 | D15 sections 2-5/11; D29 sections 2-4/6.2/15-17; D30 sections 2-6/8/14-15; D04 | Required independent branches below | P03-S02-T002-AC-001, P03-S02-T002-AC-002, P03-S02-T002-AC-003, P03-S02-T002-AC-004 | T003-T011 consume these exact contracts; no contact-specific account, stock, currency, financial or messaging schema is added. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T001](#p03-s02-t001) | Before consuming earned interface | Verify the actual contact sprint prerequisites and safe execution context | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/contacts/index.ts and owned schemas/types/tests | PLANNED; reuse real compiled exports | Exact SupplierCreate/Patch, CustomerCreate/Patch, Contact/Row, Address/Input/Ref, ContactQuery, PartySelect/Retain and ArchivePreview | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/src/modules/suppliers/suppliers.validation.ts, suppliers.mapper.ts, models/supplier.model.ts; backend/src/modules/customers/customers.validation.ts, customers.mapper.ts, models/customer.model.ts | PLANNED on canonical P01 schema | Separate collections/models, explicit field/null/search/revision mapping; no universal party collection | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/contactContracts.test.ts; actual owned constraint/mapping integration cases | PLANNED | Independent scalar/address/identity/BSON/index/DTO oracle | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect existing canonical models/validators/index manifest and compiled contract exports before editing; reuse actual equivalents rather than create competing models.
2. Implement exact D30 complete create payload and sparse PATCH with original expectedRevision and at least one editable field. Every declared nullable scalar uses explicit null; nonnull blank is invalid.
3. Implement required business name, optional contact name, supported ASCII contact email with preserved local part/lowercase domain, and display phone with a digit and text bounds. Never apply owner-login normalization/uniqueness.
4. Implement AddressInput's exact new/existing identity union and all scalar keys; AddressRef existing/new/null resolves within the same submitted parent/book; clientKey is correlation only.
5. Persist bounded address IDs/normalized label keys and valid same-book primary/customer shipping pointers; no implicit subdocument _id/__v, unknown fields or supplier shipping-default field.
6. Derive NFC/lowercase search keys correctly; no unique name/email/phone constraint. Inspect actual nonunique status/name indexes and safe Long/public-revision mapping.
7. Map exact ContactRow/detail/assignments without clientKey/search/control/security fields; public DTOs and compiled imports stay browser-safe.
8. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T002-AC-001 | Scalar/email/family boundary | Exact normalized values/nulls and permitted duplicates; invalid or privileged fields rejected whole | AS-017-C03; NFR-004 | P03-S02-T002-VERIFY-001 |
| P03-S02-T002-AC-002 | Address identity/shape parsed | Exact new/existing union, complete nullable keys, distinct row keys and legal same-book refs only | D30 section 6; D15 section 4 | P03-S02-T002-VERIFY-002 |
| P03-S02-T002-AC-003 | Canonical schema installed | Separate supplier/customer models, correct types/search keys/nonunique indexes and bounded book/default invariants | D29 sections 6.2/15-16; V34-05 | P03-S02-T002-VERIFY-003 |
| P03-S02-T002-AC-004 | Safe contracts consumed | Correct ContactRow/detail/Assignment/public exports, no raw internal field or universal party store | D04/D30; AS-018-C01 | P03-S02-T002-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T002-VERIFY-001 - Scalar/email/family boundary | P03-S02-T002-AC-001; AS-017-C03; NFR-004 | Independent min/max/adjacent, Unicode, email-local-case/domain, phone/postal text and unknown-field vectors. Inspect actual scripts/paths; D34 independent owned synthetic context. | Exact normalized values/nulls and permitted duplicates; invalid or privileged fields rejected whole | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T002-VERIFY-002 - Address identity/shape parsed | P03-S02-T002-AC-002; D30 section 6; D15 section 4 | Independent missing/extra/null/clientKey/ref/new-parent/existing identity corpus. Inspect actual scripts/paths; D34 independent owned synthetic context. | Exact new/existing union, complete nullable keys, distinct row keys and legal same-book refs only | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T002-VERIFY-003 - Canonical schema installed | P03-S02-T002-AC-003; D29 sections 6.2/15-16; V34-05 | Actual isolated validator/index metadata plus labeled negative constraint writes; no request-time DDL. Inspect actual scripts/paths; D34 independent owned synthetic context. | Separate supplier/customer models, correct types/search keys/nonunique indexes and bounded book/default invariants | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T002-VERIFY-004 - Safe contracts consumed | P03-S02-T002-AC-004; D04/D30; AS-018-C01 | Actual type/build/import and independent serializer/BSON/privacy checks. Inspect actual scripts/paths; D34 independent owned synthetic context. | Correct ContactRow/detail/Assignment/public exports, no raw internal field or universal party store | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived sprint index | Actual owner/status/context/AC/checks/limitations | P03-S02-T002; P03-S02-T002-AC-001, P03-S02-T002-AC-002, P03-S02-T002-AC-003, P03-S02-T002-AC-004 | NOT STARTED; all checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual product-independent contact contribution and required exits | P03-EXIT-009/012..018 as applicable | Future authorized execution only; no sibling change now |
| D37; owning specs; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence; precise discrepancy/blocker | References above and D37 section 14 | No invented association, waived acceptance or duplicate tracker |
| Existing Evidence/HANDOFF | Actual safe target/source/procedure/expected/actual/result/limits and next action | T003-T011 consume these exact contracts; no contact-specific account, stock, currency, financial or messaging schema is added. | Only actual execution creates evidence/record updates; no placeholder artifact now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Document definition only | P03-S02-T002-AC-001, P03-S02-T002-AC-002, P03-S02-T002-AC-003, P03-S02-T002-AC-004 | No application procedure performed | NOT RUN | NONE RECORDED; inspect prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P03-S02-T002 and dependencies | All required current assertions remain unrun | Inspect actual prerequisites, claim one authorized task and record context |
| Receiving owner | T003-T011 consume these exact contracts; no contact-specific account, stock, currency, financial or messaging schema is added. | Actual evidence absent; later association UNBOUND until bound | Full normal source/history/public/host scope remains separate | Hand exact interfaces/observations/limits and next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S02-T003

**Implement scoped supplier/customer lists, details and active reads**

- [ ] P03-S02-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Deliver actual separate-family read APIs with literal search, deterministic pagination/counts, safe identity lookup and active operational selection reads.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver actual separate-family read APIs with literal search, deterministic pagination/counts, safe identity lookup and active operational selection reads. | FR-CON-001/002; NFR-003/004/007; AS-017-C03; AS-010-C01; V31-13/V34-05 |
| Exact consumed contract | D15 sections 3.2/8-9; D30 sections 3-5/8; D31 section 16.1; D13 | D15/D29/D30/D31 retain authority |
| Later boundary | Actual typed reads feed CRUD/UI and canonical order collaborators; full purchase/sales/shipment composition remains T009. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-003/004/007; AS-017-C03; AS-010-C01; V31-13/V34-05 | D15 sections 3.2/8-9; D30 sections 3-5/8; D31 section 16.1; D13 | Required independent branches below | P03-S02-T003-AC-001, P03-S02-T003-AC-002, P03-S02-T003-AC-003, P03-S02-T003-AC-004 | Actual typed reads feed CRUD/UI and canonical order collaborators; full purchase/sales/shipment composition remains T009. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T002](#p03-s02-t002) | Before consuming earned interface | Implement exact separate contact, address and persistence contracts | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/suppliers.routes.ts, suppliers.controller.ts, suppliers.public.ts, repositories/supplier.repository.ts, services/listSuppliers.ts, services/getSupplier.ts | PLANNED | Canonical supplier GET list/detail and narrow scoped read interface | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/src/modules/customers/ matching routes/controller/public/repository/listCustomers.ts/getCustomer.ts | PLANNED | Canonical customer reads with correct family-specific DTO/default fields | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/contactReads.test.ts; backend/tests/unit/contactQueries.test.ts | PLANNED | Independent IDs/search/filter/tie-break/page/count/method/no-effect checks | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement GET /api/v1/suppliers and /customers plus each /:id against actual current workspace and its own collection.
2. Apply exact ContactQuery: q/state and common page/pageSize/sort/order; default active/name asc/page 1/25, max 100; only name sort with stable family ID tie-breaker.
3. Search literal trimmed/NFC <=100 code points across businessName/contactName/email, locale-independent lowercase and accent-sensitive; escape regex syntax, reject unknown/repeated/unsupported query values.
4. Return safe ContactRow versus Contact detail, full matching scoped counts/meta and successful beyond-page empty; required read failure is an error.
5. New operational selectors/read ports allow only active correct-family records regardless of browser archived/all filter; no guessed selector endpoint.
6. Implement exact private missing/foreign/wrong-family non-disclosure, ordinary HEAD/OPTIONS/Allow/no-store behavior and bounded primary read observation without state/control/session allocation.
7. Test duplicate names/emails and identical contextual values across both families/workspaces, canonical search/null/email-case/accent literals, 26-row and max-page vectors, unsupported filters and failed reads.
8. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T003-AC-001 | Actual current-family read | Only authorized matching rows/detail/counts returned; other-family/foreign/missing IDs safely inaccessible | AS-010-C01; FR-CON-001/002 | P03-S02-T003-VERIFY-001 |
| P03-S02-T003-AC-002 | Search/sort/page changed | Exact literal matching, stable duplicate-name order and truthful full counts/beyond-page empty | D15 section 8.1; D30 section 5 | P03-S02-T003-VERIFY-002 |
| P03-S02-T003-AC-003 | Archived/history selection varied | Explicit archived/all reads remain useful; new operational selection stays active correct-family only | BR-024; D15 sections 7-8 | P03-S02-T003-VERIFY-003 |
| P03-S02-T003-AC-004 | Read/method fails | Exact safe failure/headers/methods and no false empty result or business/control/session mutation | NFR-007; D30/D31 | P03-S02-T003-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T003-VERIFY-001 - Actual current-family read | P03-S02-T003-AC-001; AS-010-C01; FR-CON-001/002 | Real authenticated API with independent same-name current/foreign/family ID oracles. Inspect actual scripts/paths; D34 independent owned synthetic context. | Only authorized matching rows/detail/counts returned; other-family/foreign/missing IDs safely inaccessible | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T003-VERIFY-002 - Search/sort/page changed | P03-S02-T003-AC-002; D15 section 8.1; D30 section 5 | Independent explicit Unicode/email/literal punctuation/null/26-row/max100/query vectors. Inspect actual scripts/paths; D34 independent owned synthetic context. | Exact literal matching, stable duplicate-name order and truthful full counts/beyond-page empty | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T003-VERIFY-003 - Archived/history selection varied | P03-S02-T003-AC-003; BR-024; D15 sections 7-8 | Actual archived detail/list and canonical public selector cases. Inspect actual scripts/paths; D34 independent owned synthetic context. | Explicit archived/all reads remain useful; new operational selection stays active correct-family only | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T003-VERIFY-004 - Read/method fails | P03-S02-T003-AC-004; NFR-007; D30/D31 | Real required-query failure, HEAD/OPTIONS/malformed/method cases and relevant state before/after. Inspect actual scripts/paths; D34 independent owned synthetic context. | Exact safe failure/headers/methods and no false empty result or business/control/session mutation | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived sprint index | Actual owner/status/context/AC/checks/limitations | P03-S02-T003; P03-S02-T003-AC-001, P03-S02-T003-AC-002, P03-S02-T003-AC-003, P03-S02-T003-AC-004 | NOT STARTED; all checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual product-independent contact contribution and required exits | P03-EXIT-009/012..018 as applicable | Future authorized execution only; no sibling change now |
| D37; owning specs; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence; precise discrepancy/blocker | References above and D37 section 14 | No invented association, waived acceptance or duplicate tracker |
| Existing Evidence/HANDOFF | Actual safe target/source/procedure/expected/actual/result/limits and next action | Actual typed reads feed CRUD/UI and canonical order collaborators; full purchase/sales/shipment composition remains T009. | Only actual execution creates evidence/record updates; no placeholder artifact now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Document definition only | P03-S02-T003-AC-001, P03-S02-T003-AC-002, P03-S02-T003-AC-003, P03-S02-T003-AC-004 | No application procedure performed | NOT RUN | NONE RECORDED; inspect prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P03-S02-T003 and dependencies | All required current assertions remain unrun | Inspect actual prerequisites, claim one authorized task and record context |
| Receiving owner | Actual typed reads feed CRUD/UI and canonical order collaborators; full purchase/sales/shipment composition remains T009. | Actual evidence absent; later association UNBOUND until bound | Full normal source/history/public/host scope remains separate | Hand exact interfaces/observations/limits and next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S02-T004

**Implement atomic supplier/customer creation and address assignments**

- [ ] P03-S02-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Create either family atomically with a valid optional book/defaults and explicit new-row assignments, permitting legitimate duplicate communication values and no account, stock or currency effects.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Create either family atomically with a valid optional book/defaults and explicit new-row assignments, permitting legitimate duplicate communication values and no account, stock or currency effects. | FR-CON-001/002; NFR-004/005; AS-017-C03; V34-05 |
| Exact consumed contract | D15 sections 3-5/9-10; D29 sections 3/6.2; D30 sections 3/6/8; D31 sections 4/6 | D15/D29/D30/D31 retain authority |
| Later boundary | T005 edits the accepted identity; T006 uses canonical controlled reads. Contacts remain nonunique business records on Starter and Pro. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-004/005; AS-017-C03; V34-05 | D15 sections 3-5/9-10; D29 sections 3/6.2; D30 sections 3/6/8; D31 sections 4/6 | Required independent branches below | P03-S02-T004-AC-001, P03-S02-T004-AC-002, P03-S02-T004-AC-003, P03-S02-T004-AC-004, P03-S02-T004-AC-005 | T005 edits the accepted identity; T006 uses canonical controlled reads. Contacts remain nonunique business records on Starter and Pro. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T002](#p03-s02-t002) | Before consuming earned interface | Implement exact separate contact, address and persistence contracts | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T003](#p03-s02-t003) | Before consuming earned interface | Implement scoped supplier/customer lists, details and active reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/services/createSupplier.ts and customers/services/createCustomer.ts; canonical routes/controllers/repositories/mappers | PLANNED | Current protected scope, genuine user/workspace controls, one committed master and exact 201/Location | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Shared pure address validation/identity mapping in existing canonical owners or contracts | PLANNED; reuse actual helpers | Pure common validation only; no generic party controller/address service/collection | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/contactCreate.test.ts; contactAddressAssignments.test.ts | PLANNED | Real API/replica independent identity/default/assignment/rollback/no-effect oracle | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate complete SupplierCreate or CustomerCreate from D30; business name alone in the form maps to explicit null optional fields, [] book and null pointers, not omitted required wire keys.
2. Reject privileged/other-family fields, existing address IDs on new parent, invalid RowKey/default references and unexpected Idempotency-Key before any accepted mutation.
3. Use current private session/CSRF/origin and real runner with genuine current-user/workspace controls; contacts require neither Pro nor currency-bearing admission/lock.
4. Generate fresh parent/new address IDs and resolve same-request new refs after whole-book validation; commit master, revision/provenance and required controls together.
5. Return safe committed Contact 201 with Location and exact meta.assignments for every new address clientKey; client keys never persist.
6. Permit same name/email/phone concurrently in one family and independently across families/workspaces; each deliberate accepted create has a distinct identity, no dedupe/merge/reuse.
7. Exercise real after-insert failures and malformed book/default rejection with full raw relevant before/after state; no partial addresses/controls/users/stock/messages.
8. Qualify contact-only setup leaves actual P02 currency eligibility editable when otherwise clear. Lost create response stays uncertain; matching communication values cannot prove original request identity.
9. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T004-AC-001 | Minimal/full valid create | One active correct-family Contact with valid book/defaults/revision and exact 201/Location/assignments | AS-017-C03; D30 section 8 | P03-S02-T004-VERIFY-001 |
| P03-S02-T004-AC-002 | Duplicate values/concurrent create | Distinct accepted same-value records remain legal in same/different family; no identity merge or false conflict | D15 section 3.2; V34-05 | P03-S02-T004-VERIFY-002 |
| P03-S02-T004-AC-003 | Invalid/foreign/after-write fault | Whole safe rejection or definite rollback including generated book/control changes; no partial contact | NFR-004/005; D30/D31 | P03-S02-T004-VERIFY-003 |
| P03-S02-T004-AC-004 | Non-business side effect inspected | No users/seats/messages/orders/stock/monetary blocker/permanent currency lock; both plans allowed | D15 sections 2/5.1; D12/D24 | P03-S02-T004-VERIFY-004 |
| P03-S02-T004-AC-005 | Create response lost | Uncertainty retained, no automatic retry/dedupe/key or name/email match as conclusive acceptance | NFR-008; D15 section 10.1 | P03-S02-T004-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T004-VERIFY-001 - Minimal/full valid create | P03-S02-T004-AC-001; AS-017-C03; D30 section 8 | Actual API/replica with independent parent/address/ref/output expectations. Inspect actual scripts/paths; D34 independent owned synthetic context. | One active correct-family Contact with valid book/defaults/revision and exact 201/Location/assignments | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T004-VERIFY-002 - Duplicate values/concurrent create | P03-S02-T004-AC-002; D15 section 3.2; V34-05 | Separate real requests with independent accepted IDs and installed nonunique indexes. Inspect actual scripts/paths; D34 independent owned synthetic context. | Distinct accepted same-value records remain legal in same/different family; no identity merge or false conflict | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T004-VERIFY-003 - Invalid/foreign/after-write fault | P03-S02-T004-AC-003; NFR-004/005; D30/D31 | One-factor invalid/raw security cases and injected failure after actual insert. Inspect actual scripts/paths; D34 independent owned synthetic context. | Whole safe rejection or definite rollback including generated book/control changes; no partial contact | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T004-VERIFY-004 - Non-business side effect inspected | P03-S02-T004-AC-004; D15 sections 2/5.1; D12/D24 | Independent affected collection/control state and actual P02 currency-settings eligibility/save when otherwise clear. Inspect actual scripts/paths; D34 independent owned synthetic context. | No users/seats/messages/orders/stock/monetary blocker/permanent currency lock; both plans allowed | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T004-VERIFY-005 - Create response lost | P03-S02-T004-AC-005; NFR-008; D15 section 10.1 | Real commit/response suppression and current authorized read inspection; UI completion T011. Inspect actual scripts/paths; D34 independent owned synthetic context. | Uncertainty retained, no automatic retry/dedupe/key or name/email match as conclusive acceptance | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived sprint index | Actual owner/status/context/AC/checks/limitations | P03-S02-T004; P03-S02-T004-AC-001, P03-S02-T004-AC-002, P03-S02-T004-AC-003, P03-S02-T004-AC-004, P03-S02-T004-AC-005 | NOT STARTED; all checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual product-independent contact contribution and required exits | P03-EXIT-009/012..018 as applicable | Future authorized execution only; no sibling change now |
| D37; owning specs; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence; precise discrepancy/blocker | References above and D37 section 14 | No invented association, waived acceptance or duplicate tracker |
| Existing Evidence/HANDOFF | Actual safe target/source/procedure/expected/actual/result/limits and next action | T005 edits the accepted identity; T006 uses canonical controlled reads. Contacts remain nonunique business records on Starter and Pro. | Only actual execution creates evidence/record updates; no placeholder artifact now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Document definition only | P03-S02-T004-AC-001, P03-S02-T004-AC-002, P03-S02-T004-AC-003, P03-S02-T004-AC-004, P03-S02-T004-AC-005 | No application procedure performed | NOT RUN | NONE RECORDED; inspect prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P03-S02-T004 and dependencies | All required current assertions remain unrun | Inspect actual prerequisites, claim one authorized task and record context |
| Receiving owner | T005 edits the accepted identity; T006 uses canonical controlled reads. Contacts remain nonunique business records on Starter and Pro. | Actual evidence absent; later association UNBOUND until bound | Full normal source/history/public/host scope remains separate | Hand exact interfaces/observations/limits and next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S02-T005

**Implement atomic contact edits and complete address-book replacement**

- [ ] P03-S02-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Save all permitted contact fields and supplied book/default changes as one revision-protected outcome, retaining stable address identity and source facts while enforcing every null/omission/removal rule.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Save all permitted contact fields and supplied book/default changes as one revision-protected outcome, retaining stable address identity and source facts while enforcing every null/omission/removal rule. | FR-CON-001/002; BR-006/024; NFR-004/005; AS-017-C03; AS-009-C05 supporting |
| Exact consumed contract | D15 sections 3-6; D29 sections 3-4/6.2/16; D30 sections 6/8; D31 sections 6/14.1 | D15/D29/D30/D31 retain authority |
| Later boundary | T006/T008 share the same contact fence; later PO/SO services preserve actual saved snapshots through explicit select/retain, not live joins. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; BR-006/024; NFR-004/005; AS-017-C03; AS-009-C05 supporting | D15 sections 3-6; D29 sections 3-4/6.2/16; D30 sections 6/8; D31 sections 6/14.1 | Required independent branches below | P03-S02-T005-AC-001, P03-S02-T005-AC-002, P03-S02-T005-AC-003, P03-S02-T005-AC-004, P03-S02-T005-AC-005 | T006/T008 share the same contact fence; later PO/SO services preserve actual saved snapshots through explicit select/retain, not live joins. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T002](#p03-s02-t002) | Before consuming earned interface | Implement exact separate contact, address and persistence contracts | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T003](#p03-s02-t003) | Before consuming earned interface | Implement scoped supplier/customer lists, details and active reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T004](#p03-s02-t004) | Before consuming earned interface | Implement atomic supplier/customer creation and address assignments | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/services/updateSupplier.ts and customers/services/updateCustomer.ts; owned repositories/mappers | PLANNED | Genuine contact eligibility fence, original expectedRevision, complete validated field/book/default save | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Canonical pure address replacement/ref resolution helper reused by both family services | PLANNED | Stable existing IDs and exact new assignments without cross-family persistence | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/contactAddressReplacement.test.ts; backend/tests/integration/contactEdit.test.ts | PLANNED | Independent book identity/default/no-op/stale/rollback/source-write-set assertions | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Require original expectedRevision and at least one editable field; do not accept arbitrary status/workspace/role or supplier shipping-default fields.
2. Recheck current authority and active master after genuine user/workspace/contact eligibility writes in the same bounded runner/session; do not pre-load revision/predicate as final authority.
3. Build the complete candidate: omitted scalars/book/pointers unchanged, declared scalar null clears, [] book clears, null book invalid, every supplied address row complete.
4. Retain existing address IDs only from current same-family parent/book, generate fresh IDs for new rows and reject removed/foreign/unknown/recycled IDs, duplicate IDs/clientKeys/normalized labels or >10 entries.
5. Resolve new/existing primary/default refs against candidate book. Removing a selected entry requires explicitly cleared/replaced pointer(s) in the same request; no first-row/primary-as-shipping fallback.
6. Validate all fields/book/defaults before whole atomic persistence. Material save advances public revision/time/provenance; fresh semantic no-op leaves material values/revision/time unchanged; stale same-value still conflicts.
7. Return exact assignments only for newly accepted rows and safe Contact. Reordering retains identities; labels/text/postal remain text; master writes never cascade into saved order/shipment facts.
8. Exercise complete positive/negative corpus, actual competing edits/archive when available, revision/control exhaustion and after-write abort; lost response uses current record inspection without automatic rebase.
9. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T005-AC-001 | Permitted fields/material/no-op | Whole correct active save with proper public/control distinction; fresh no-op unchanged, stale conflicts | AS-017-C03; D30 section 6 | P03-S02-T005-VERIFY-001 |
| P03-S02-T005-AC-002 | Book omitted/null/empty/bounded | Omission unchanged, [] deliberate clear with legal pointers, null/eleventh/invalid row reject all fields | D15 section 4.2; D30 section 8 | P03-S02-T005-VERIFY-002 |
| P03-S02-T005-AC-003 | Address identity/ref changed | Existing edit/reorder stable; new assignments exact; foreign/removed/duplicate/recycled IDs/labels/refs reject | D29 section 3.2/6.2; D30 section 6 | P03-S02-T005-VERIFY-003 |
| P03-S02-T005-AC-004 | Selected defaults removed | Explicit replacement/clear required for each affected pointer; customer-only shipping enforced, no implicit fallback | AS-017-C03; D15 section 4 | P03-S02-T005-VERIFY-004 |
| P03-S02-T005-AC-005 | Conflict/fault/history boundary | No partial master/control change, archive/foreign/stale safe denial, no source/snapshot/stock/currency cascade | NFR-005; BR-006; AS-009-C05 supporting | P03-S02-T005-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T005-VERIFY-001 - Permitted fields/material/no-op | P03-S02-T005-AC-001; AS-017-C03; D30 section 6 | Real API/DB independent full candidate and before/after revision/provenance oracle. Inspect actual scripts/paths; D34 independent owned synthetic context. | Whole correct active save with proper public/control distinction; fresh no-op unchanged, stale conflicts | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T005-VERIFY-002 - Book omitted/null/empty/bounded | P03-S02-T005-AC-002; D15 section 4.2; D30 section 8 | Independent 0/1/10/11 and mixed valid-name/invalid-address requests. Inspect actual scripts/paths; D34 independent owned synthetic context. | Omission unchanged, [] deliberate clear with legal pointers, null/eleventh/invalid row reject all fields | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T005-VERIFY-003 - Address identity/ref changed | P03-S02-T005-AC-003; D29 section 3.2/6.2; D30 section 6 | Literal independent ID/clientKey/book/ref matrices, including new-ref-without-new-row. Inspect actual scripts/paths; D34 independent owned synthetic context. | Existing edit/reorder stable; new assignments exact; foreign/removed/duplicate/recycled IDs/labels/refs reject | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T005-VERIFY-004 - Selected defaults removed | P03-S02-T005-AC-004; AS-017-C03; D15 section 4 | Real both-family API with primary=shipping and differing/default-null/new/existing/removal cases. Inspect actual scripts/paths; D34 independent owned synthetic context. | Explicit replacement/clear required for each affected pointer; customer-only shipping enforced, no implicit fallback | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T005-VERIFY-005 - Conflict/fault/history boundary | P03-S02-T005-AC-005; NFR-005; BR-006; AS-009-C05 supporting | Actual replica after-write fault/current edit overlap plus independent write-set/snapshot policy; real saved orders later. Inspect actual scripts/paths; D34 independent owned synthetic context. | No partial master/control change, archive/foreign/stale safe denial, no source/snapshot/stock/currency cascade | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived sprint index | Actual owner/status/context/AC/checks/limitations | P03-S02-T005; P03-S02-T005-AC-001, P03-S02-T005-AC-002, P03-S02-T005-AC-003, P03-S02-T005-AC-004, P03-S02-T005-AC-005 | NOT STARTED; all checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual product-independent contact contribution and required exits | P03-EXIT-009/012..018 as applicable | Future authorized execution only; no sibling change now |
| D37; owning specs; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence; precise discrepancy/blocker | References above and D37 section 14 | No invented association, waived acceptance or duplicate tracker |
| Existing Evidence/HANDOFF | Actual safe target/source/procedure/expected/actual/result/limits and next action | T006/T008 share the same contact fence; later PO/SO services preserve actual saved snapshots through explicit select/retain, not live joins. | Only actual execution creates evidence/record updates; no placeholder artifact now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Document definition only | P03-S02-T005-AC-001, P03-S02-T005-AC-002, P03-S02-T005-AC-003, P03-S02-T005-AC-004, P03-S02-T005-AC-005 | No application procedure performed | NOT RUN | NONE RECORDED; inspect prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P03-S02-T005 and dependencies | All required current assertions remain unrun | Inspect actual prerequisites, claim one authorized task and record context |
| Receiving owner | T006/T008 share the same contact fence; later PO/SO services preserve actual saved snapshots through explicit select/retain, not live joins. | Actual evidence absent; later association UNBOUND until bound | Full normal source/history/public/host scope remains separate | Hand exact interfaces/observations/limits and next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S02-T006

**Implement canonical party selection, retain and snapshot collaborators**

- [ ] P03-S02-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Expose real narrow supplier/customer collaborators for current reviewed selection versus retained saved facts, with same-contact address identity and genuine caller-session admission controls.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Expose real narrow supplier/customer collaborators for current reviewed selection versus retained saved facts, with same-contact address identity and genuine caller-session admission controls. | BR-006/024; NFR-005; AS-009-C05/C06 supporting; AS-017-C05 supporting; V31-11 |
| Exact consumed contract | D15 sections 4.3/6/11; D18-D20 snapshots; D29 section 3.2; D30 section 6; D31 sections 6/14.1 | D15/D29/D30/D31 retain authority |
| Later boundary | P05 supplier and P06/P07 customer/order/fulfillment coordinators must use these controls and earn real saved/frozen/address/admission/removal/history/race proof. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-006/024; NFR-005; AS-009-C05/C06 supporting; AS-017-C05 supporting; V31-11 | D15 sections 4.3/6/11; D18-D20 snapshots; D29 section 3.2; D30 section 6; D31 sections 6/14.1 | Required independent branches below | P03-S02-T006-AC-001, P03-S02-T006-AC-002, P03-S02-T006-AC-003, P03-S02-T006-AC-004, P03-S02-T006-AC-005 | P05 supplier and P06/P07 customer/order/fulfillment coordinators must use these controls and earn real saved/frozen/address/admission/removal/history/race proof. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T003](#p03-s02-t003) | Before consuming earned interface | Implement scoped supplier/customer lists, details and active reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T004](#p03-s02-t004) | Before consuming earned interface | Implement atomic supplier/customer creation and address assignments | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T005](#p03-s02-t005) | Before consuming earned interface | Implement atomic contact edits and complete address-book replacement | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/suppliers.public.ts, services/resolveSupplierSelection.ts; customers/customers.public.ts, services/resolveCustomerSelection.ts | PLANNED | Typed trusted workspace/actor/session/deadline, genuine contact controls and source-specific snapshot facts | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Owned pure snapshot projection helper and current family read repositories | PLANNED | Exact PartySnapshot/AddressSnapshot persisted versus public field subsets; no raw client snapshot | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/contactSnapshots.test.ts; backend/tests/integration/contactEligibility.test.ts | PLANNED | Real controlled caller-contract and independent select/retain/address/revision/race assertions | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact PartySelect/PartyRetain under owning supplier versus customer public surface; require trusted current workspace/actor/transaction session/deadline, no sessionless or nested commit fallback.
2. Acquire genuine ordered contact eligibility under current user/workspace control before mutable checks; never use unchanged $set/in-memory mutex or client-supplied workspace authority.
3. New select checks correct active family/current reviewed public revision/addressId membership or explicit null; reject stale MASTER_CHANGED and removed/wrong-parent addresses without substituting latest/default data.
4. Project only required reviewed PartySnapshot/AddressSnapshot fields from canonical data with exact persistence/public distinction; no full address-book copy or invented private wire fields.
5. Retain applies only to that source's already saved same party/address snapshot and preserves it after permitted master/default/removal edits while checking current lifecycle/eligibility; changing party cannot hide old address.
6. Support a customer with no address as valid contact and null shipping snapshot in a valid Draft; owning later SO confirmation must require complete saved destination, never primary/default live replacement.
7. Test independent old/new contact/address/default vectors, same-name other identity, missing/foreign/archived/stale, removed-address new select denial versus legitimate saved retain.
8. Qualify real same-session fence/edit/archive overlap through labeled trusted isolated coherent nonstock caller/source witness or abort-only observations. No temporary production order writer, fake accepted source or stock/history fixture.
9. Keep actual normal PO/SO Draft/issue/confirm/receipt/shipment/freeze/retained-destination/end-to-end races required in P05-P07/P12 on the same interface.
10. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T006-AC-001 | New reviewed party selected | Only correct active scoped current family/address selected with exact reviewed snapshots; stale/foreign/wrong-parent denied | BR-024; D30 section 6 | P03-S02-T006-VERIFY-001 |
| P03-S02-T006-AC-002 | Saved source retained | Only exact same-source retained party/address facts survive master/default/removal edits; no live snapshot refresh | BR-006; AS-009-C05 supporting | P03-S02-T006-VERIFY-002 |
| P03-S02-T006-AC-003 | Shipping/default context varied | Primary never substitutes for shipping default; null contact address remains valid; later completeness contract explicit | AS-017-C05 supporting; D15 section 4.3 | P03-S02-T006-VERIFY-003 |
| P03-S02-T006-AC-004 | Edit/archive/selection overlap | Genuine shared controls, original review and legal ordered result/full rollback; no stale substitution/nested commit | AS-009-C06 supporting; V31-11 | P03-S02-T006-VERIFY-004 |
| P03-S02-T006-AC-005 | Public/source boundary inspected | No stock/account/source writer or public snapshot/lock endpoint; exact same interfaces and later normal-source assertions assigned | D04/D15; P03-EXIT-015 | P03-S02-T006-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T006-VERIFY-001 - New reviewed party selected | P03-S02-T006-AC-001; BR-024; D30 section 6 | Independent literal snapshots plus actual scoped collaborator/session assertions. Inspect actual scripts/paths; D34 independent owned synthetic context. | Only correct active scoped current family/address selected with exact reviewed snapshots; stale/foreign/wrong-parent denied | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T006-VERIFY-002 - Saved source retained | P03-S02-T006-AC-002; BR-006; AS-009-C05 supporting | Independent old/new/address-null/removal policy vectors plus actual master edits and labeled caller witness. Inspect actual scripts/paths; D34 independent owned synthetic context. | Only exact same-source retained party/address facts survive master/default/removal edits; no live snapshot refresh | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T006-VERIFY-003 - Shipping/default context varied | P03-S02-T006-AC-003; AS-017-C05 supporting; D15 section 4.3 | Independent source-input/projection vectors; no fake SO confirmation or shipment pass. Inspect actual scripts/paths; D34 independent owned synthetic context. | Primary never substitutes for shipping default; null contact address remains valid; later completeness contract explicit | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T006-VERIFY-004 - Edit/archive/selection overlap | P03-S02-T006-AC-004; AS-009-C06 supporting; V31-11 | Separate real caller-contract attempts/barriers before fences and after-write faults; normal services later. Inspect actual scripts/paths; D34 independent owned synthetic context. | Genuine shared controls, original review and legal ordered result/full rollback; no stale substitution/nested commit | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T006-VERIFY-005 - Public/source boundary inspected | P03-S02-T006-AC-005; D04/D15; P03-EXIT-015 | Actual import/type/write-set/interface review and downstream ownership map. Inspect actual scripts/paths; D34 independent owned synthetic context. | No stock/account/source writer or public snapshot/lock endpoint; exact same interfaces and later normal-source assertions assigned | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived sprint index | Actual owner/status/context/AC/checks/limitations | P03-S02-T006; P03-S02-T006-AC-001, P03-S02-T006-AC-002, P03-S02-T006-AC-003, P03-S02-T006-AC-004, P03-S02-T006-AC-005 | NOT STARTED; all checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual product-independent contact contribution and required exits | P03-EXIT-009/012..018 as applicable | Future authorized execution only; no sibling change now |
| D37; owning specs; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence; precise discrepancy/blocker | References above and D37 section 14 | No invented association, waived acceptance or duplicate tracker |
| Existing Evidence/HANDOFF | Actual safe target/source/procedure/expected/actual/result/limits and next action | P05 supplier and P06/P07 customer/order/fulfillment coordinators must use these controls and earn real saved/frozen/address/admission/removal/history/race proof. | Only actual execution creates evidence/record updates; no placeholder artifact now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Document definition only | P03-S02-T006-AC-001, P03-S02-T006-AC-002, P03-S02-T006-AC-003, P03-S02-T006-AC-004, P03-S02-T006-AC-005 | No application procedure performed | NOT RUN | NONE RECORDED; inspect prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P03-S02-T006 and dependencies | All required current assertions remain unrun | Inspect actual prerequisites, claim one authorized task and record context |
| Receiving owner | P05 supplier and P06/P07 customer/order/fulfillment coordinators must use these controls and earn real saved/frozen/address/admission/removal/history/race proof. | Actual evidence absent; later association UNBOUND until bound | Full normal source/history/public/host scope remains separate | Hand exact interfaces/observations/limits and next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S02-T007

**Implement complete family-specific archive predicates and read-only previews**

- [ ] P03-S02-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Evaluate full canonical supplier and customer dependency blockers and expose safe bounded read-only previews without importing product/location stock-zero rules.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Evaluate full canonical supplier and customer dependency blockers and expose safe bounded read-only previews without importing product/location stock-zero rules. | FR-CON-001/002; BR-020/024; AS-009-C05/C06 scoped; V31-11 |
| Exact consumed contract | D15 section 7; D18-D20 lifecycles; D29 source/reservation models; D30 section 8; D31 sections 14.1/16.1 | D15/D29/D30/D31 retain authority |
| Later boundary | T008 must rerun these exact current predicates after genuine fences; a preview is never admission authority or a stock/financial cleanup command. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; BR-020/024; AS-009-C05/C06 scoped; V31-11 | D15 section 7; D18-D20 lifecycles; D29 source/reservation models; D30 section 8; D31 sections 14.1/16.1 | Required independent branches below | P03-S02-T007-AC-001, P03-S02-T007-AC-002, P03-S02-T007-AC-003, P03-S02-T007-AC-004 | T008 must rerun these exact current predicates after genuine fences; a preview is never admission authority or a stock/financial cleanup command. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T003](#p03-s02-t003) | Before consuming earned interface | Implement scoped supplier/customer lists, details and active reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T006](#p03-s02-t006) | Before consuming earned interface | Implement canonical party selection, retain and snapshot collaborators | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/services/checkSupplierArchiveEligibility.ts, getSupplierArchivePreview.ts; customers matching services | PLANNED | Distinct full authorized dependency predicates and exact ArchivePreview | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Canonical purchasing/sales/inventory public dependency queries/read repositories | PLANNED early supporting reads if missing | Actual complete scoped PO/SO/active commitment checks in source owners | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/contactArchivePolicy.test.ts; backend/tests/integration/contactArchivePreview.test.ts | PLANNED | Independent lifecycle/category/count/scope/failure/read-only assertions | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement supplier blockers for every related PO draft/issued/partiallyReceived and unresolved receiving/inconsistent dependency; received/cancelled/closed history alone is not a blocker.
2. Implement customer blockers for every SO draft/confirmed/picked and matching active reservations/unresolved fulfillment; shipped/cancelled only clear when commitments are validly consumed/released.
3. Query full authorized workspace/family/party identity across all source warehouses/pages; resolve reservation relationship through canonical source, fail closed on integrity or required-read failure.
4. Do not require zero received/sold history or zero warehouse stock for contact archive; do not copy product/bin/warehouse blockers or other-family sources.
5. Expose GET /:id/archive-preview per family under one bounded primary observation with no business/control/session/balance write or lease.
6. Return all applicable exact D30 category/counts and safe TargetRef examples, maximum 10 distinct groups/25 total examples with correct truncation; no raw private/foreign payload or arbitrary href.
7. Use actual source-owned public queries, not sibling internals, cached UI rows or hardcoded empty success. Implement narrow missing read support in its canonical owner.
8. Test complete independent state/query-policy matrix, actual available coherent nonstock dependency witnesses, empty/read-failure/full-count/foreign canaries and preview before/after state.
9. Keep actual accepted receipt/shipment/reservation/physical history and normal PO/SO admissions/removals/races with P05-P07/P12; no fake accepted fixtures to make coverage green.
10. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T007-AC-001 | Supplier dependencies evaluated | All related nonterminal/unresolved purchase work blocks; terminal receipt history/received stock alone does not | D15 section 7; D31 section 14.1 | P03-S02-T007-VERIFY-001 |
| P03-S02-T007-AC-002 | Customer dependencies evaluated | All nonterminal sales/matching active commitments block; terminal history alone clears only with resolved commitments | AS-009-C05; BR-020 | P03-S02-T007-VERIFY-002 |
| P03-S02-T007-AC-003 | Scope/read/integrity changes | Hidden warehouse/page and invalid relationship cannot clear archive; unavailable/inconsistent dependency fails safely | BR-024; NFR-007 | P03-S02-T007-VERIFY-003 |
| P03-S02-T007-AC-004 | Preview/count/examples observed | Read-only exact family preview retains all true counts/categories within global bound and safe links | D30 section 8; D31 section 16.1 | P03-S02-T007-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T007-VERIFY-001 - Supplier dependencies evaluated | P03-S02-T007-AC-001; D15 section 7; D31 section 14.1 | Independent each-state/query oracle and actual available coherent nonstock metadata; real accepted history later. Inspect actual scripts/paths; D34 independent owned synthetic context. | All related nonterminal/unresolved purchase work blocks; terminal receipt history/received stock alone does not | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T007-VERIFY-002 - Customer dependencies evaluated | P03-S02-T007-AC-002; AS-009-C05; BR-020 | Independent SO/reservation relationship/state matrix and actual available canonical query proof; normal physical service later. Inspect actual scripts/paths; D34 independent owned synthetic context. | All nonterminal sales/matching active commitments block; terminal history alone clears only with resolved commitments | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T007-VERIFY-003 - Scope/read/integrity changes | P03-S02-T007-AC-003; BR-024; NFR-007 | Real scoped dependency queries/failure injection, independent source-expression and foreign-canary checks. Inspect actual scripts/paths; D34 independent owned synthetic context. | Hidden warehouse/page and invalid relationship cannot clear archive; unavailable/inconsistent dependency fails safely | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T007-VERIFY-004 - Preview/count/examples observed | P03-S02-T007-AC-004; D30 section 8; D31 section 16.1 | Actual GET/HEAD/OPTIONS/current/foreign/missing and no-effect before/after; over-page example/assignment-independent oracle. Inspect actual scripts/paths; D34 independent owned synthetic context. | Read-only exact family preview retains all true counts/categories within global bound and safe links | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived sprint index | Actual owner/status/context/AC/checks/limitations | P03-S02-T007; P03-S02-T007-AC-001, P03-S02-T007-AC-002, P03-S02-T007-AC-003, P03-S02-T007-AC-004 | NOT STARTED; all checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual product-independent contact contribution and required exits | P03-EXIT-009/012..018 as applicable | Future authorized execution only; no sibling change now |
| D37; owning specs; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence; precise discrepancy/blocker | References above and D37 section 14 | No invented association, waived acceptance or duplicate tracker |
| Existing Evidence/HANDOFF | Actual safe target/source/procedure/expected/actual/result/limits and next action | T008 must rerun these exact current predicates after genuine fences; a preview is never admission authority or a stock/financial cleanup command. | Only actual execution creates evidence/record updates; no placeholder artifact now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Document definition only | P03-S02-T007-AC-001, P03-S02-T007-AC-002, P03-S02-T007-AC-003, P03-S02-T007-AC-004 | No application procedure performed | NOT RUN | NONE RECORDED; inspect prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P03-S02-T007 and dependencies | All required current assertions remain unrun | Inspect actual prerequisites, claim one authorized task and record context |
| Receiving owner | T008 must rerun these exact current predicates after genuine fences; a preview is never admission authority or a stock/financial cleanup command. | Actual evidence absent; later association UNBOUND until bound | Full normal source/history/public/host scope remains separate | Hand exact interfaces/observations/limits and next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S02-T008

**Implement final contact archive, current-writer races and retained history**

- [ ] P03-S02-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Archive the correct contact atomically under current authority, original revision and complete rechecked blockers, retaining family identity/book/history and exact no-op/stale behavior.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Archive the correct contact atomically under current authority, original revision and complete rechecked blockers, retaining family identity/book/history and exact no-op/stale behavior. | FR-CON-001/002; BR-020/022/024; AS-009-C05/C06 scoped; V31-11/V34-05 |
| Exact consumed contract | D15 sections 7/9-10; D29 archive/provenance; D30 sections 6/8; D31 sections 4/6/14.1/15 | D15/D29/D30/D31 retain authority |
| Later boundary | T011 consumes authoritative archive/no-op/blocker/unknown results. All later source admissions use the same contact eligibility boundary. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; BR-020/022/024; AS-009-C05/C06 scoped; V31-11/V34-05 | D15 sections 7/9-10; D29 archive/provenance; D30 sections 6/8; D31 sections 4/6/14.1/15 | Required independent branches below | P03-S02-T008-AC-001, P03-S02-T008-AC-002, P03-S02-T008-AC-003, P03-S02-T008-AC-004 | T011 consumes authoritative archive/no-op/blocker/unknown results. All later source admissions use the same contact eligibility boundary. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T005](#p03-s02-t005) | Before consuming earned interface | Implement atomic contact edits and complete address-book replacement | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T006](#p03-s02-t006) | Before consuming earned interface | Implement canonical party selection, retain and snapshot collaborators | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T007](#p03-s02-t007) | Before consuming earned interface | Implement complete family-specific archive predicates and read-only previews | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/services/archiveSupplier.ts and customers/services/archiveCustomer.ts; canonical routes/controllers/repositories/public entries | PLANNED | Exact non-keyed Expected action and same-session guard/predicate/status/provenance | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/contactArchive.test.ts; contactArchiveConcurrency.test.ts | PLANNED | Real final recheck/current writer/abort/repeat/retention and safe read outcome | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact Expected, current security and non-keyed header contract; no reason, force, delete/merge/restore/status patch or Idempotency-Key ledger.
2. Within actual bounded runner acquire genuine current-user/workspace/contact controls, recheck original expectedRevision and canonical family/status; retry never silently rebases review.
3. Run T007 complete current dependency queries in this same session after controls; discard preview/preloaded/page-filter candidate authority.
4. Persist only required active-to-archived material revision/actor/time and controls. Retain stable identity/contact/book/defaults/history and separate same-name other-family record.
5. Fresh already-archived returns changed:false without material revision/time/archive-provenance churn; stale same-value still conflicts, internal genuine controls remain truthful.
6. Blocked or definite failure aborts all tentative material/control work; never release reservations, close/cancel orders, delete addresses, mutate received stock or manufacture a reversal to archive.
7. Qualify real edit/archive and current canonical contact-reference witness overlaps with both legal orders; after-write failure proves real rollback, not cleanup.
8. Test archived reads and active selector denial, current no-op/stale, nonunique same-name create remains legal and current authorized inspection after response loss.
9. Assign every later normal PO/SO admission/issue/confirm/fulfillment/removal versus archive race to the same canonical control protocol and real producer tests.
10. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T008-AC-001 | Clear active contact archived | One correct atomic archived identity with retained book/defaults/history and independent other-family record unchanged | AS-009-C05; D15 section 7 | P03-S02-T008-VERIFY-001 |
| P03-S02-T008-AC-002 | Preview/reference/edit becomes stale | Final current predicate/revision after genuine controls safely rejects or orders with current writer | AS-009-C06 scoped; V31-11 | P03-S02-T008-VERIFY-002 |
| P03-S02-T008-AC-003 | Fresh repeated/stale/forbidden action | Exact changed:false/current material no-op, stale conflict and no delete/restore/reason/key workaround | D30 section 8; NFR-004 | P03-S02-T008-VERIFY-003 |
| P03-S02-T008-AC-004 | After-write failure or lost response | Definite fault rolls back whole action; uncertain delivery uses current identity/state without claiming previous no-effect | NFR-005/008; D31 | P03-S02-T008-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T008-VERIFY-001 - Clear active contact archived | P03-S02-T008-AC-001; AS-009-C05; D15 section 7 | Real both-family API/replica relevant full before/after state; complete normal posted history later. Inspect actual scripts/paths; D34 independent owned synthetic context. | One correct atomic archived identity with retained book/defaults/history and independent other-family record unchanged | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T008-VERIFY-002 - Preview/reference/edit becomes stale | P03-S02-T008-AC-002; AS-009-C06 scoped; V31-11 | Actual preview/interleaved metadata/caller witness and separate-session pre-gate barriers. Inspect actual scripts/paths; D34 independent owned synthetic context. | Final current predicate/revision after genuine controls safely rejects or orders with current writer | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T008-VERIFY-003 - Fresh repeated/stale/forbidden action | P03-S02-T008-AC-003; D30 section 8; NFR-004 | Actual API repeated/current/stale/unsupported/raw-body/header and preserved provenance oracle. Inspect actual scripts/paths; D34 independent owned synthetic context. | Exact changed:false/current material no-op, stale conflict and no delete/restore/reason/key workaround | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T008-VERIFY-004 - After-write failure or lost response | P03-S02-T008-AC-004; NFR-005/008; D31 | Real archive-write failure and separate commit/response-loss cases, independent DB/current-read assertions. Inspect actual scripts/paths; D34 independent owned synthetic context. | Definite fault rolls back whole action; uncertain delivery uses current identity/state without claiming previous no-effect | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived sprint index | Actual owner/status/context/AC/checks/limitations | P03-S02-T008; P03-S02-T008-AC-001, P03-S02-T008-AC-002, P03-S02-T008-AC-003, P03-S02-T008-AC-004 | NOT STARTED; all checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual product-independent contact contribution and required exits | P03-EXIT-009/012..018 as applicable | Future authorized execution only; no sibling change now |
| D37; owning specs; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence; precise discrepancy/blocker | References above and D37 section 14 | No invented association, waived acceptance or duplicate tracker |
| Existing Evidence/HANDOFF | Actual safe target/source/procedure/expected/actual/result/limits and next action | T011 consumes authoritative archive/no-op/blocker/unknown results. All later source admissions use the same contact eligibility boundary. | Only actual execution creates evidence/record updates; no placeholder artifact now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Document definition only | P03-S02-T008-AC-001, P03-S02-T008-AC-002, P03-S02-T008-AC-003, P03-S02-T008-AC-004 | No application procedure performed | NOT RUN | NONE RECORDED; inspect prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P03-S02-T008 and dependencies | All required current assertions remain unrun | Inspect actual prerequisites, claim one authorized task and record context |
| Receiving owner | T011 consumes authoritative archive/no-op/blocker/unknown results. All later source admissions use the same contact eligibility boundary. | Actual evidence absent; later association UNBOUND until bound | Full normal source/history/public/host scope remains separate | Hand exact interfaces/observations/limits and next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S02-T009

**Implement actual canonical contact-related order and shipment reads**

- [ ] P03-S02-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations`; canonical read implementation `f5f95a2` (defect fixes `0ab1c69`, tests/UI `5a8ed6f`); merged to `main` at `fca208d` |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate automated observations in `EV-P03-EXIT-20261209T072000Z-r01` are supporting only |
| Execution/evidence | Implementation commit `f5f95a2`; aggregate automated run `Evidence/P03/P03-EXIT/20261209T072000Z-r01` (not bound to these VERIFY rows) |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** related master CRUD code exists, but the full canonical stock/movement or contact-related order/shipment read composition was not found in the inspected service/routes/pages. This task remains NOT STARTED. Implement its real scoped read producer; do not infer zero/empty/success from an absent endpoint or substitute unrelated archive predicates. Every AC/VERIFY remains open.

#### 1. Objective and scope

Provide real bounded scoped supplier purchase, customer sales and shipment history queries/links for contact detail, without waiting for future successful posting or inventing history endpoints.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Provide real bounded scoped supplier purchase, customer sales and shipment history queries/links for contact detail, without waiting for future successful posting or inventing history endpoints. | FR-CON-001/002; NFR-003/007; AS-017-C03 supporting; AS-009-C05 supporting; V31-13 |
| Exact consumed contract | D15 section 8.2-8.3; D18-D20 reads; D29 source models; D30 sections 4-5/9-11; D31 section 16.1; D28 section 6 | D15/D29/D30/D31 retain authority |
| Later boundary | T010 uses actual related reads; P05-P07 extend the same owners with real populated order/receipt/shipment snapshots and normal source/history acceptance. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-003/007; AS-017-C03 supporting; AS-009-C05 supporting; V31-13 | D15 section 8.2-8.3; D18-D20 reads; D29 source models; D30 sections 4-5/9-11; D31 section 16.1; D28 section 6 | Required independent branches below | P03-S02-T009-AC-001, P03-S02-T009-AC-002, P03-S02-T009-AC-003, P03-S02-T009-AC-004 | T010 uses actual related reads; P05-P07 extend the same owners with real populated order/receipt/shipment snapshots and normal source/history acceptance. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T002](#p03-s02-t002) | Before consuming earned interface | Implement exact separate contact, address and persistence contracts | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T003](#p03-s02-t003) | Before consuming earned interface | Implement scoped supplier/customer lists, details and active reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/purchasing.public.ts, canonical order/receipt read repositories/services/routes/mappers as needed | PLANNED early read support | Exact POQuery supplier filter, PO detail/receipt links and existing per-PO ReceiptHistoryQuery | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/src/modules/sales/sales.public.ts, canonical order/shipment read repositories/services/routes/mappers as needed | PLANNED early read support | Exact SOQuery/customer and ShipmentHistoryQuery customer/source relationship reads | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/contactRelatedReads.test.ts; independent source-query/DTO mapper tests | PLANNED | Actual empty/coherent metadata/scope/failure/count/date/link/query oracle; full accepted source history later | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect/reuse source-owner public read code. Implement actual required canonical queries and full exact finite D30 contract for any endpoint exposed now; no generic contact history store or /contacts/:id/history invention.
2. Supplier detail queries /purchase-orders with supplierId, safe source facts/progress and authorized PO links; receipts link through matching PO detail or /receipts?view=history&purchaseOrderId. Do not add unsupported supplierId to ReceiptHistoryQuery.
3. Customer detail independently queries /sales-orders with customerId and /shipments?view=history with customerId and permitted source filters. Resolve shipment/source/customer/workspace relationships server-side, not only a client filter.
4. Honor each owning date/state/sort/page/query contract: expected/ship Day versus postedAt workspace-local calendar boundaries, stable IDs and complete matching counts under bounded primary observation.
5. Use independent local pagination for each embedded history, default 25/max100/reset on source/scope; View all links use registered supported filters, not contact form data.
6. Separate current master address from recorded source/shipment destination, preserve terminal/archived history access and avoid live master joins replacing snapshots.
7. Successful actual empty query means no matching records; unavailable/foreign/wrong-parent/integrity failure is never empty or proof of archive eligibility. No financial totals, page-derived business counts or unbounded embedded history.
8. Test real empty/coherent available nonstock metadata/scope/read-error paths and independent exact query/DTO/date/link vectors; no fake accepted receipt/shipment/order-operation/physical history.
9. Hand same actual read implementation to P05-P07 for full populated Draft/terminal/receipt/shipment/frozen snapshot/count/page qualification through normal services.
10. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T009-AC-001 | Supplier history queried | Real complete scoped PO rows/counts/source receipt links; no name-based relationship or unsupported receipt filter | FR-CON-001; D15 section 8.2 | P03-S02-T009-VERIFY-001 |
| P03-S02-T009-AC-002 | Customer sales/shipment queried | Separate exact histories validate authorized customer/source relationship and retain recorded destination labels | FR-CON-002; D15 section 8.3 | P03-S02-T009-VERIFY-002 |
| P03-S02-T009-AC-003 | Pagination/date/filter varied | Full matching counts/stable sorting/independent pages and exact Day versus event-date interpretation | D30 section 5; D28 section 6 | P03-S02-T009-VERIFY-003 |
| P03-S02-T009-AC-004 | Query fails or source absent | Read failure/integrity not empty/unused/archivable; no stub or duplicate model/read-side mutation | NFR-007; P03-EXIT-014 | P03-S02-T009-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T009-VERIFY-001 - Supplier history queried | P03-S02-T009-AC-001; FR-CON-001; D15 section 8.2 | Actual canonical empty/available metadata reads and independent PO/query/link/receipt-parent oracle. Inspect actual scripts/paths; D34 independent owned synthetic context. | Real complete scoped PO rows/counts/source receipt links; no name-based relationship or unsupported receipt filter | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T009-VERIFY-002 - Customer sales/shipment queried | P03-S02-T009-AC-002; FR-CON-002; D15 section 8.3 | Actual scoped source-owner read code and independent relationship/projection vectors; real posted shipments later. Inspect actual scripts/paths; D34 independent owned synthetic context. | Separate exact histories validate authorized customer/source relationship and retain recorded destination labels | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T009-VERIFY-003 - Pagination/date/filter varied | P03-S02-T009-AC-003; D30 section 5; D28 section 6 | Independent 25/100/beyond-page/query-expression/calendar boundary corpus and current available metadata. Inspect actual scripts/paths; D34 independent owned synthetic context. | Full matching counts/stable sorting/independent pages and exact Day versus event-date interpretation | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T009-VERIFY-004 - Query fails or source absent | P03-S02-T009-AC-004; NFR-007; P03-EXIT-014 | Real required-query failure and full relevant before/after; later normal source history explicitly unqualified. Inspect actual scripts/paths; D34 independent owned synthetic context. | Read failure/integrity not empty/unused/archivable; no stub or duplicate model/read-side mutation | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived sprint index | Actual owner/status/context/AC/checks/limitations | P03-S02-T009; P03-S02-T009-AC-001, P03-S02-T009-AC-002, P03-S02-T009-AC-003, P03-S02-T009-AC-004 | NOT STARTED; all checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual product-independent contact contribution and required exits | P03-EXIT-009/012..018 as applicable | Future authorized execution only; no sibling change now |
| D37; owning specs; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence; precise discrepancy/blocker | References above and D37 section 14 | No invented association, waived acceptance or duplicate tracker |
| Existing Evidence/HANDOFF | Actual safe target/source/procedure/expected/actual/result/limits and next action | T010 uses actual related reads; P05-P07 extend the same owners with real populated order/receipt/shipment snapshots and normal source/history acceptance. | Only actual execution creates evidence/record updates; no placeholder artifact now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Document definition only | P03-S02-T009-AC-001, P03-S02-T009-AC-002, P03-S02-T009-AC-003, P03-S02-T009-AC-004 | No application procedure performed | NOT RUN | NONE RECORDED; inspect prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P03-S02-T009 and dependencies | All required current assertions remain unrun | Inspect actual prerequisites, claim one authorized task and record context |
| Receiving owner | T010 uses actual related reads; P05-P07 extend the same owners with real populated order/receipt/shipment snapshots and normal source/history acceptance. | Actual evidence absent; later association UNBOUND until bound | Full normal source/history/public/host scope remains separate | Hand exact interfaces/observations/limits and next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S02-T010

**Build real contact list/detail and identity-safe address forms**

- [ ] P03-S02-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations`; canonical read implementation `f5f95a2` (defect fixes `0ab1c69`, tests/UI `5a8ed6f`); merged to `main` at `fca208d` |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate automated observations in `EV-P03-EXIT-20261209T072000Z-r01` are supporting only |
| Execution/evidence | Implementation commit `f5f95a2`; aggregate automated run `Evidence/P03/P03-EXIT/20261209T072000Z-r01` (not bound to these VERIFY rows) |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Deliver both families' actual protected list/detail/new/edit screens and related-history integration, with stable address row identities, explicit defaults and original dirty edit baselines.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver both families' actual protected list/detail/new/edit screens and related-history integration, with stable address row identities, explicit defaults and original dirty edit baselines. | FR-CON-001/002; FR-APP-001/002; NFR-006/007/008; AS-017-C03/C07/C08/C09 |
| Exact consumed contract | D15 sections 4/8/10; D07; D26/D27; D28 sections 5-6/8.2; D30 exact contacts | D15/D29/D30/D31 retain authority |
| Later boundary | T011 completes archive/outcome UI; later order forms must deliberately select/retain contact facts rather than share a mutable global address/default store. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; FR-APP-001/002; NFR-006/007/008; AS-017-C03/C07/C08/C09 | D15 sections 4/8/10; D07; D26/D27; D28 sections 5-6/8.2; D30 exact contacts | Required independent branches below | P03-S02-T010-AC-001, P03-S02-T010-AC-002, P03-S02-T010-AC-003, P03-S02-T010-AC-004 | T011 completes archive/outcome UI; later order forms must deliberately select/retain contact facts rather than share a mutable global address/default store. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T003](#p03-s02-t003) | Before consuming earned interface | Implement scoped supplier/customer lists, details and active reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T004](#p03-s02-t004) | Before consuming earned interface | Implement atomic supplier/customer creation and address assignments | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T005](#p03-s02-t005) | Before consuming earned interface | Implement atomic contact edits and complete address-book replacement | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T006](#p03-s02-t006) | Before consuming earned interface | Implement canonical party selection, retain and snapshot collaborators | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T009](#p03-s02-t009) | Before consuming earned interface | Implement actual canonical contact-related order and shipment reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/suppliers/ and customers/api.ts, queryKeys.ts, queries.ts, forms and components; actual route wrappers under pages/suppliers/ and pages/customers/ | PLANNED | Separate typed API/query/routes/DTO consumers; shared pure address UI where justified | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Shared address-book form component and both-family thin list/detail/new/edit pages under D04 | PLANNED | RHF stable field keys distinct from addressId/clientKey; explicit pointer removal/default controls | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| frontend/tests/contacts/ContactForm.test.tsx, AddressBookForm.test.tsx; tests/e2e/contacts.spec.ts | PLANNED | Actual backend/address identity/validation/dirty/URL/history/empty/error/scope journeys | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire D28 supplier/customer routes under Contacts to real services and P02 scoped transport/query/table/form primitives; preserve separate family labels and same-name identity context.
2. Implement q/state/name sort/page URL behavior, 300 ms IME-safe search, reset/back-forward and full matching counts; no private/demo/other-query placeholder result.
3. Render actual current contact/book/default/status and separate related histories from T009; distinguish empty book/no history/no matches/loading/stale/unavailable/errors and recorded versus current addresses.
4. Map blank optional fields deliberately to null; preserve contact-email local part and phone/postal text. Do not require addresses/phone/email for a valid minimal contact.
5. Use bounded RHF address rows with stable local keys, exact existing/new wire union, unique new clientKeys and all scalar keys; apply accepted assignments to saved identities, never array-position identity.
6. Provide accessible add/remove and optional primary/customer-shipping controls; at most 10 entries, explicit pointer clear/replace on removal, no first row or primary fallback, no drag-only action.
7. Edit retains original authoritative revision and dirty values through refetch; whole invalid save stays unsaved, stale conflict needs deliberate review. Do not silently refresh dirty order/contact defaults.
8. Submit once to actual API; no optimistic server facts/automatic mutation retry/offline queue. On known acceptance reset correct DTO/IDs and invalidate captured-scope lists/detail/selectors/implemented histories.
9. Keep accepted save separate from refresh warning and old-scope callback; T011 supplies complete uncertain save/archive handling. Run actual UI/API/request/DB checks, not mocked backend acceptance.
10. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T010-AC-001 | List/detail/history navigated | Correct family/stable IDs/URL/server counts and actual separated read states/links; archived detail read-only | AS-017-C03/C07; D28 | P03-S02-T010-VERIFY-001 |
| P03-S02-T010-AC-002 | Minimal/full form saved | Exact payload/null/email/phone/postal/country rules and successful real family create/edit or useful whole rejection | FR-CON-001/002; AS-017-C03 | P03-S02-T010-VERIFY-002 |
| P03-S02-T010-AC-003 | Address identity/default edited | Reorder/edit/new assignments stable, explicit removal pointers and customer-only shipping without fallback | D15 section 4; D30 section 6 | P03-S02-T010-VERIFY-003 |
| P03-S02-T010-AC-004 | Dirty/refetch/stale/scope changes | Original baseline retained, accepted result survives refresh failure, no old-family/private completion overwrite | AS-017-C07/C08; AS-010-C05 | P03-S02-T010-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T010-VERIFY-001 - List/detail/history navigated | P03-S02-T010-AC-001; AS-017-C03/C07; D28 | Real isolated browser/API independent same-name ID/search/order/history-link oracle. Inspect actual scripts/paths; D34 independent owned synthetic context. | Correct family/stable IDs/URL/server counts and actual separated read states/links; archived detail read-only | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T010-VERIFY-002 - Minimal/full form saved | P03-S02-T010-AC-002; FR-CON-001/002; AS-017-C03 | Actual API-backed form/request/DB assertions for empty/one/10/eleventh/invalid optional cases. Inspect actual scripts/paths; D34 independent owned synthetic context. | Exact payload/null/email/phone/postal/country rules and successful real family create/edit or useful whole rejection | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T010-VERIFY-003 - Address identity/default edited | P03-S02-T010-AC-003; D15 section 4; D30 section 6 | Real both-family field-array/save/reload cases with independent persisted address IDs/clientKey mapping. Inspect actual scripts/paths; D34 independent owned synthetic context. | Reorder/edit/new assignments stable, explicit removal pointers and customer-only shipping without fallback | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T010-VERIFY-004 - Dirty/refetch/stale/scope changes | P03-S02-T010-AC-004; AS-017-C07/C08; AS-010-C05 | Actual concurrent edit/refetch/read-failure plus captured-epoch UI assertions; T011/T012 full outcome lanes. Inspect actual scripts/paths; D34 independent owned synthetic context. | Original baseline retained, accepted result survives refresh failure, no old-family/private completion overwrite | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived sprint index | Actual owner/status/context/AC/checks/limitations | P03-S02-T010; P03-S02-T010-AC-001, P03-S02-T010-AC-002, P03-S02-T010-AC-003, P03-S02-T010-AC-004 | NOT STARTED; all checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual product-independent contact contribution and required exits | P03-EXIT-009/012..018 as applicable | Future authorized execution only; no sibling change now |
| D37; owning specs; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence; precise discrepancy/blocker | References above and D37 section 14 | No invented association, waived acceptance or duplicate tracker |
| Existing Evidence/HANDOFF | Actual safe target/source/procedure/expected/actual/result/limits and next action | T011 completes archive/outcome UI; later order forms must deliberately select/retain contact facts rather than share a mutable global address/default store. | Only actual execution creates evidence/record updates; no placeholder artifact now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Document definition only | P03-S02-T010-AC-001, P03-S02-T010-AC-002, P03-S02-T010-AC-003, P03-S02-T010-AC-004 | No application procedure performed | NOT RUN | NONE RECORDED; inspect prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P03-S02-T010 and dependencies | All required current assertions remain unrun | Inspect actual prerequisites, claim one authorized task and record context |
| Receiving owner | T011 completes archive/outcome UI; later order forms must deliberately select/retain contact facts rather than share a mutable global address/default store. | Actual evidence absent; later association UNBOUND until bound | Full normal source/history/public/host scope remains separate | Hand exact interfaces/observations/limits and next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S02-T011

**Build contact archive dialogs and honest nonunique save recovery**

- [ ] P03-S02-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Required verification | NOT RUN; source presence is partial implementation evidence only |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

**Source reconciliation, 2026-12-09:** commits `99effc6`, `4f9e13a`, `68af443` and `bb3bd4f` contain related catalog/contact/location API and UI work. This task is partially implemented, not accepted. Inspect and extend its existing consumers; the complete domain/read/guard behavior and every unrun AC/VERIFY remain open. No new implementation or runtime verification occurred in this review.

#### 1. Objective and scope

Connect real family-specific archive previews/final actions and current-state recovery for non-keyed create/edit/archive, keeping duplicate-value ambiguity and late access changes visible.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Connect real family-specific archive previews/final actions and current-state recovery for non-keyed create/edit/archive, keeping duplicate-value ambiguity and late access changes visible. | FR-CON-001/002; NFR-006/008/014; AS-009-C05; AS-017-C03/C07/C08/C09 |
| Exact consumed contract | D15 sections 7/9-10; D07/D13; D27 dialogs/outcomes; D28 contacts; D30 section 8 | D15/D29/D30/D31 retain authority |
| Later boundary | Actual current nonphysical outcomes only; no automatic order/stock action, no contact journal or guessed unique create-result mechanism. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-006/008/014; AS-009-C05; AS-017-C03/C07/C08/C09 | D15 sections 7/9-10; D07/D13; D27 dialogs/outcomes; D28 contacts; D30 section 8 | Required independent branches below | P03-S02-T011-AC-001, P03-S02-T011-AC-002, P03-S02-T011-AC-003, P03-S02-T011-AC-004 | Actual current nonphysical outcomes only; no automatic order/stock action, no contact journal or guessed unique create-result mechanism. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T007](#p03-s02-t007) | Before consuming earned interface | Implement complete family-specific archive predicates and read-only previews | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T008](#p03-s02-t008) | Before consuming earned interface | Implement final contact archive, current-writer races and retained history | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T010](#p03-s02-t010) | Before consuming earned interface | Build real contact list/detail and identity-safe address forms | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/suppliers/components/ArchiveSupplierDialog.tsx and customers/components/ArchiveCustomerDialog.tsx; actual query/outcome consumers | PLANNED | Controlled family/business confirmation and exact source blockers/current Expected result | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| frontend/tests/contacts/ContactArchiveDialog.test.tsx; tests/e2e/contactArchive.spec.ts, contactOutcomes.spec.ts | PLANNED | Real preview/final/response-loss/refresh/scope/keyboard observations | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Open controlled archive dialog naming actual family/business/identity, retained-history effect and current read-only preview; show safe all-category counts/examples/truncation/links.
2. Keep pending/failed/blocked/eligible/already-archived distinct; read failure never enables archive, preview never reserves eligibility. No mandatory reason/force/reset/cascade.
3. Submit actual final Expected with original reviewed contact revision and current security. State changes after preview surface exact final rejection; no automatic revision rebase.
4. Apply authoritative archived/no-op response to current scope and new selectors; retained history remains readable and independent same-name other-family record unchanged.
5. Use shared route-lived nonphysical outcome ownership and reachable Close view while pending/unknown; navigation/unmount does not cancel a possible server commit.
6. Uncertain contact create has no unique natural key: current authorized matches may aid inspection but cannot identify the original request. Keep unresolved outcome and require deliberate next intent, never auto-retry/merge or invent correlation/ledger.
7. After uncertain edit/archive inspect known current identity/revision/state/blockers; later stale/validation failure or unchanged-looking value cannot prove earlier no-effect. Known acceptance plus refresh failure remains accepted.
8. Retire old access/family epochs, forms/query callbacks/toasts/navigation; do not persist contact/address payloads in browser storage, URLs/history state/auth hints/logs.
9. Run real blocked/stale/repeat/commit-response-loss/accepted-refresh/dialog/keyboard/scope-retirement paths with independent request-count and DB oracles.
10. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T011-AC-001 | Archive preview/dialog varies | Identity/effect/current safe blockers/counts/links and no error-as-eligible or force/reason loophole | AS-009-C05; D30 section 8 | P03-S02-T011-VERIFY-001 |
| P03-S02-T011-AC-002 | Final/repeat/stale action | Original review/current server recheck and exact authoritative archived/no-op/conflict behavior | AS-017-C03/C08; D31 section 14.1 | P03-S02-T011-VERIFY-002 |
| P03-S02-T011-AC-003 | Create/edit/archive delivery uncertain | Nonunique match not proof, no automatic clone/retry/key/merge and no later response settling prior unknown | NFR-008; D15 section 10.1 | P03-S02-T011-VERIFY-003 |
| P03-S02-T011-AC-004 | Refresh/close/access retires | Accepted remains accepted, outcome stays route-lived/reachable, no retired private callback or storage leak | AS-017-C07/C08/C09; AS-010-C05 | P03-S02-T011-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T011-VERIFY-001 - Archive preview/dialog varies | P03-S02-T011-AC-001; AS-009-C05; D30 section 8 | Real both-family API/dialog, read failure and independent bounded example/link observations. Inspect actual scripts/paths; D34 independent owned synthetic context. | Identity/effect/current safe blockers/counts/links and no error-as-eligible or force/reason loophole | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T011-VERIFY-002 - Final/repeat/stale action | P03-S02-T011-AC-002; AS-017-C03/C08; D31 section 14.1 | Actual preview/interleaved edit/witness/final and independent current DB state. Inspect actual scripts/paths; D34 independent owned synthetic context. | Original review/current server recheck and exact authoritative archived/no-op/conflict behavior | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T011-VERIFY-003 - Create/edit/archive delivery uncertain | P03-S02-T011-AC-003; NFR-008; D15 section 10.1 | Real commit/response suppression and authorized current reads/request count; deliberate intent boundaries. Inspect actual scripts/paths; D34 independent owned synthetic context. | Nonunique match not proof, no automatic clone/retry/key/merge and no later response settling prior unknown | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T011-VERIFY-004 - Refresh/close/access retires | P03-S02-T011-AC-004; AS-017-C07/C08/C09; AS-010-C05 | Actual browser navigation/focus/refetch/epoch plus storage/log/network privacy inspection. Inspect actual scripts/paths; D34 independent owned synthetic context. | Accepted remains accepted, outcome stays route-lived/reachable, no retired private callback or storage leak | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived sprint index | Actual owner/status/context/AC/checks/limitations | P03-S02-T011; P03-S02-T011-AC-001, P03-S02-T011-AC-002, P03-S02-T011-AC-003, P03-S02-T011-AC-004 | NOT STARTED; all checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual product-independent contact contribution and required exits | P03-EXIT-009/012..018 as applicable | Future authorized execution only; no sibling change now |
| D37; owning specs; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence; precise discrepancy/blocker | References above and D37 section 14 | No invented association, waived acceptance or duplicate tracker |
| Existing Evidence/HANDOFF | Actual safe target/source/procedure/expected/actual/result/limits and next action | Actual current nonphysical outcomes only; no automatic order/stock action, no contact journal or guessed unique create-result mechanism. | Only actual execution creates evidence/record updates; no placeholder artifact now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Document definition only | P03-S02-T011-AC-001, P03-S02-T011-AC-002, P03-S02-T011-AC-003, P03-S02-T011-AC-004 | No application procedure performed | NOT RUN | NONE RECORDED; inspect prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P03-S02-T011 and dependencies | All required current assertions remain unrun | Inspect actual prerequisites, claim one authorized task and record context |
| Receiving owner | Actual current nonphysical outcomes only; no automatic order/stock action, no contact journal or guessed unique create-result mechanism. | Actual evidence absent; later association UNBOUND until bound | Full normal source/history/public/host scope remains separate | Hand exact interfaces/observations/limits and next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S02-T012

**Qualify real contact, address, control, read and accessible UI invariants**

- [ ] P03-S02-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Run meaningful independent current contract/API/real-replica/control/read/browser/accessibility checks and fix introduced defects, preserving exact limits on later normal-source/history/host proof.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Run meaningful independent current contract/API/real-replica/control/read/browser/accessibility checks and fix introduced defects, preserving exact limits on later normal-source/history/host proof. | FR-CON-001/002; NFR-003..008/011/012/014/018; AS-009-C05/C06 scoped; AS-017-C03/C07..C10; V34-05/V31-11/V31-13 |
| Exact consumed contract | P03 sections 3.3/8-9; D15 section 12; D34 sections 3-5/7/9/11/13/17; D35; Evidence/README | D15/D29/D30/D31 retain authority |
| Later boundary | T013 reconciles only earned current sprint evidence; real normal order/snapshot/fulfillment/archive-admission/populated history/public/native-host/recovery obligations stay assigned/open. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-003..008/011/012/014/018; AS-009-C05/C06 scoped; AS-017-C03/C07..C10; V34-05/V31-11/V31-13 | P03 sections 3.3/8-9; D15 section 12; D34 sections 3-5/7/9/11/13/17; D35; Evidence/README | Required independent branches below | P03-S02-T012-AC-001, P03-S02-T012-AC-002, P03-S02-T012-AC-003, P03-S02-T012-AC-004, P03-S02-T012-AC-005, P03-S02-T012-AC-006 | T013 reconciles only earned current sprint evidence; real normal order/snapshot/fulfillment/archive-admission/populated history/public/native-host/recovery obligations stay assigned/open. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T001](#p03-s02-t001) | Before consuming earned interface | Verify the actual contact sprint prerequisites and safe execution context | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T002](#p03-s02-t002) | Before consuming earned interface | Implement exact separate contact, address and persistence contracts | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T003](#p03-s02-t003) | Before consuming earned interface | Implement scoped supplier/customer lists, details and active reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T004](#p03-s02-t004) | Before consuming earned interface | Implement atomic supplier/customer creation and address assignments | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T005](#p03-s02-t005) | Before consuming earned interface | Implement atomic contact edits and complete address-book replacement | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T006](#p03-s02-t006) | Before consuming earned interface | Implement canonical party selection, retain and snapshot collaborators | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T007](#p03-s02-t007) | Before consuming earned interface | Implement complete family-specific archive predicates and read-only previews | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T008](#p03-s02-t008) | Before consuming earned interface | Implement final contact archive, current-writer races and retained history | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T009](#p03-s02-t009) | Before consuming earned interface | Implement actual canonical contact-related order and shipment reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T010](#p03-s02-t010) | Before consuming earned interface | Build real contact list/detail and identity-safe address forms | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T011](#p03-s02-t011) | Before consuming earned interface | Build contact archive dialogs and honest nonunique save recovery | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Affected canonical source/contracts/frontend/tests from T002-T011; actual scripts/graph | PLANNED prior task outputs | Relevant real checks/fixes without unrelated whole-suite repetition | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Existing backend/tests/support/ owned harness/barriers/faults; tests/e2e/contactAccessibility.spec.ts and actual manual AT/style procedures | PLANNED | Safe independent targets, real current-writer overlap and required UI lanes | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Actual safe task-run Evidence artifacts under existing Evidence rules | No runtime evidence at authoring | Real source/context/procedure/expected/actual/limits and retained FAIL history | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual manifests/scripts/source/evidence; run affected format/lint/type/build/unit/API/integration/browser checks with nonempty assertions. Reuse valid unchanged P02 evidence, do not claim a planned command passed.
2. Use actual provision/login/current-context/contact/plan services on independent owned real replica/app; Pro fixture requires genuine guarded plan change, never raw plan patch.
3. Qualify both families and plans, allowed concurrent same-value creates, full text/email/phone/country/book/new-ID/assignment/default/omission/null/no-op/stale/foreign/archived corpus and exact installed nonunique constraints.
4. Prove actual after-write full rollback and contact edit/archive/new-select/retain caller-contract contention with separate requests/ClientSessions. Coordinate before genuine serialized fences, both first-writer orders and simultaneous pair, plus D34 additional bounded 10-iteration fresh-fixture overlap per affected critical race.
5. Exercise full archive query/policy/source-state/count/example/read-failure matrix and real available coherent nonstock witnesses; no fake accepted PO/receipt/shipment/reservation/movement/stock history or temporary writer.
6. Exercise actual related reads/empty/error/scope/relationships/count/query/DTO/current-recorded labels and independent date/projection vectors. Full actual saved/frozen/confirmed/posted history through normal P05-P07 services remains open.
7. Test direct method/security/scope/CSRF/origin/inactive/expired/revoked/unknown input/non-keyed key rejection/no-store/error paths; recognized demo mutations deny even with owner cookie while full demo publication remains disabled/unqualified.
8. Run real API-backed supplier/customer list/detail/new/edit/address/default/archive/blocker/dirty/search/error/pending/unknown/accepted-refresh/access-retirement journeys.
9. Cover actual stable Windows Chrome/Edge/Firefox and matching Playwright Chromium/Firefox/WebKit; applicable 320x800/390x844/768x1024/1024x768/1440x900 CSS pixels with every screen at least 390/1440; Chromium/WebKit 390x844 portrait/landscape touch emulation labeled.
10. Run actual keyboard and NVDA+Edge labels/field-array/default/error/summary/live-status/focus/dialog/reachable-close/IME checks, contrast, 200% zoom/text, 320 CSS reflow, text spacing, forced colors and reduced motion. Required unavailable current lane remains NOT RUN.
11. Record exact OS/channel/binary/viewport/DPR/input/AT/timezone/target/constraint/layer/oracle/results/source context and limitations. Emulation/static/DOM checks do not prove native device/AT/deployed host behavior.
12. Capture/quiesce/reconcile uncertain outcomes before cleanup; revalidate target ownership/capability and preserve failures/unsafe unresolved effects. Keep credentials/session/private payloads out of evidence.
13. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T012-AC-001 | Exact contracts/source/API/DB exercised | Required real both-family scalar/book/ref/assignment/duplicate/current-state/security assertions pass or remain explicitly open | V34-05; AS-018-C01 | P03-S02-T012-VERIFY-001 |
| P03-S02-T012-AC-002 | Control/fault/race qualified | Genuine same-session current controls yield legal ordered results/full definite rollback with original review | AS-009-C06 scoped; V31-11; D34 section 9 | P03-S02-T012-VERIFY-002 |
| P03-S02-T012-AC-003 | Canonical reads/fixtures bounded | Actual complete source query/preview/history empty/failure/scope/count/projection proof labeled; later normal accepted history not fabricated | P03-EXIT-012/014/015 contribution | P03-S02-T012-VERIFY-003 |
| P03-S02-T012-AC-004 | Actual UI/outcome lifetimes pass | Real duplicate-sensitive address/default/dirty/stale/archive/uncertain/accepted-refresh/access transitions and scoped links | AS-017-C03/C07/C08 | P03-S02-T012-VERIFY-004 |
| P03-S02-T012-AC-005 | Required browser/accessibility lanes run | Named engines/viewports/keyboard/NVDA/style observations meet current scope; missing required lane prevents completion | AS-017-C09/C10; D34 section 13 | P03-S02-T012-VERIFY-005 |
| P03-S02-T012-AC-006 | Privacy/evidence/side effects checked | No contact-as-user/message/stock/currency effect, public/private leak, fake host/history pass or unsafe cleanup | NFR-014/018; D15/D34/D35/Evidence | P03-S02-T012-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T012-VERIFY-001 - Exact contracts/source/API/DB exercised | P03-S02-T012-AC-001; V34-05; AS-018-C01 | Actual inspected nonempty scripts, independent literal/schema/API/state oracles and owned target. Inspect actual scripts/paths; D34 independent owned synthetic context. | Required real both-family scalar/book/ref/assignment/duplicate/current-state/security assertions pass or remain explicitly open | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T012-VERIFY-002 - Control/fault/race qualified | P03-S02-T012-AC-002; AS-009-C06 scoped; V31-11; D34 section 9 | Actual separate sessions/pre-gate barriers/first-A/first-B/simultaneous/10 fresh variations and after-write fault. Inspect actual scripts/paths; D34 independent owned synthetic context. | Genuine same-session current controls yield legal ordered results/full definite rollback with original review | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T012-VERIFY-003 - Canonical reads/fixtures bounded | P03-S02-T012-AC-003; P03-EXIT-012/014/015 contribution | Independent policy/query vectors plus real available coherent metadata/source witness with exact remaining consumers. Inspect actual scripts/paths; D34 independent owned synthetic context. | Actual complete source query/preview/history empty/failure/scope/count/projection proof labeled; later normal accepted history not fabricated | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T012-VERIFY-004 - Actual UI/outcome lifetimes pass | P03-S02-T012-AC-004; AS-017-C03/C07/C08 | Actual API/browser/DB/request-count with labeled controlled seams. Inspect actual scripts/paths; D34 independent owned synthetic context. | Real duplicate-sensitive address/default/dirty/stale/archive/uncertain/accepted-refresh/access transitions and scoped links | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T012-VERIFY-005 - Required browser/accessibility lanes run | P03-S02-T012-AC-005; AS-017-C09/C10; D34 section 13 | Actual versions/input/AT plus manual/computed observations; native extension claim separately qualified. Inspect actual scripts/paths; D34 independent owned synthetic context. | Named engines/viewports/keyboard/NVDA/style observations meet current scope; missing required lane prevents completion | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T012-VERIFY-006 - Privacy/evidence/side effects checked | P03-S02-T012-AC-006; NFR-014/018; D15/D34/D35/Evidence | Actual graph/public bundle/log/storage/DB/resource/evidence review and retained FAIL/NOT RUN. Inspect actual scripts/paths; D34 independent owned synthetic context. | No contact-as-user/message/stock/currency effect, public/private leak, fake host/history pass or unsafe cleanup | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived sprint index | Actual owner/status/context/AC/checks/limitations | P03-S02-T012; P03-S02-T012-AC-001, P03-S02-T012-AC-002, P03-S02-T012-AC-003, P03-S02-T012-AC-004, P03-S02-T012-AC-005, P03-S02-T012-AC-006 | NOT STARTED; all checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual product-independent contact contribution and required exits | P03-EXIT-009/012..018 as applicable | Future authorized execution only; no sibling change now |
| D37; owning specs; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence; precise discrepancy/blocker | References above and D37 section 14 | No invented association, waived acceptance or duplicate tracker |
| Existing Evidence/HANDOFF | Actual safe target/source/procedure/expected/actual/result/limits and next action | T013 reconciles only earned current sprint evidence; real normal order/snapshot/fulfillment/archive-admission/populated history/public/native-host/recovery obligations stay assigned/open. | Only actual execution creates evidence/record updates; no placeholder artifact now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Document definition only | P03-S02-T012-AC-001, P03-S02-T012-AC-002, P03-S02-T012-AC-003, P03-S02-T012-AC-004, P03-S02-T012-AC-005, P03-S02-T012-AC-006 | No application procedure performed | NOT RUN | NONE RECORDED; inspect prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P03-S02-T012 and dependencies | All required current assertions remain unrun | Inspect actual prerequisites, claim one authorized task and record context |
| Receiving owner | T013 reconciles only earned current sprint evidence; real normal order/snapshot/fulfillment/archive-admission/populated history/public/native-host/recovery obligations stay assigned/open. | Actual evidence absent; later association UNBOUND until bound | Full normal source/history/public/host scope remains separate | Hand exact interfaces/observations/limits and next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P03-S02-T013

**Reconcile evidence, traceability and exact order-consumer handoff**

- [ ] P03-S02-T013 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Reconcile actual contact sprint code, contracts, checks and records and hand exact canonical capability plus remaining normal-source obligations to dependency-ready consumers.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Reconcile actual contact sprint code, contracts, checks and records and hand exact canonical capability plus remaining normal-source obligations to dependency-ready consumers. | NFR-018; AS-018-C07; P03-EXIT-009/012..018 contribution |
| Exact consumed contract | P03 sections 8-12; master/schedule/protocol; D37 section 14; existing PROGRESS/HANDOFF/DEC/BLK/Evidence | D15/D29/D30/D31 retain authority |
| Later boundary | Actual next authorized dependency-ready task or precise missing context; P03-S03 remains separate, full P03 and all order/history/public/host/release outcomes remain separately earned. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; P03-EXIT-009/012..018 contribution | P03 sections 8-12; master/schedule/protocol; D37 section 14; existing PROGRESS/HANDOFF/DEC/BLK/Evidence | Required independent branches below | P03-S02-T013-AC-001, P03-S02-T013-AC-002, P03-S02-T013-AC-003, P03-S02-T013-AC-004 | Actual next authorized dependency-ready task or precise missing context; P03-S03 remains separate, full P03 and all order/history/public/host/release outcomes remain separately earned. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T001](#p03-s02-t001) | Before consuming earned interface | Verify the actual contact sprint prerequisites and safe execution context | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T002](#p03-s02-t002) | Before consuming earned interface | Implement exact separate contact, address and persistence contracts | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T003](#p03-s02-t003) | Before consuming earned interface | Implement scoped supplier/customer lists, details and active reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T004](#p03-s02-t004) | Before consuming earned interface | Implement atomic supplier/customer creation and address assignments | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T005](#p03-s02-t005) | Before consuming earned interface | Implement atomic contact edits and complete address-book replacement | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T006](#p03-s02-t006) | Before consuming earned interface | Implement canonical party selection, retain and snapshot collaborators | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T007](#p03-s02-t007) | Before consuming earned interface | Implement complete family-specific archive predicates and read-only previews | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T008](#p03-s02-t008) | Before consuming earned interface | Implement final contact archive, current-writer races and retained history | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T009](#p03-s02-t009) | Before consuming earned interface | Implement actual canonical contact-related order and shipment reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T010](#p03-s02-t010) | Before consuming earned interface | Build real contact list/detail and identity-safe address forms | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T011](#p03-s02-t011) | Before consuming earned interface | Build contact archive dialogs and honest nonunique save recovery | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T012](#p03-s02-t012) | Before consuming earned interface | Qualify real contact, address, control, read and accessible UI invariants | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint, parent phase, Documents/37_Requirements_Traceability_Matrix.md and existing implementation PROGRESS/HANDOFF/DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Existing documentation | Actual implementation/evidence bindings and next action only during authorized execution | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Actual task evidence and receiving source/public interfaces | Runtime evidence absent; receiving atomic IDs UNBOUND until authored | Real revision-or-worktree/target/layer/procedure/result/limits without invented commit/test | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Review actual T001-T012 required outcomes and sprint exits; this inspection does not require its own prior DONE or whole P03 phase completion as entry.
2. Resolve real schema/wire/query/API/UI/control/identity/address/snapshot/archive/read discrepancies in owning sources/DEC/BLK during authorized execution, not by hiding acceptance.
3. Bind every required source/requirement/AS/task/local AC/procedure/V/context/safe evidence in D37 section 14, preserving failure history and exact remaining later scope.
4. Derive index/phase/PROGRESS state/counts from canonical task records; authoring 13 tasks does not earn application progress or edit historical sibling snapshots now.
5. Update existing HANDOFF with actual branch/worktree/task, completed/pending assertions, exact blocker/resource/outcome uncertainty and next ready task or precise UNBOUND receiving locator.
6. Hand supplier interfaces to P05-S01 and customer/address interfaces to P06-S01 and P07, retaining actual P04-S02 stock/posting/recovery prerequisites; contact work alone proves no valid complete order or accepted fulfillment.
7. Assign normal saved/retained/reselected/removed/default/frozen destinations and full actual source/receipt/shipment/admission/removal/archive/control races/history to normal producers and P12; P11 owns public redacted projection and P13 actual host/recovery.
8. Complete task/sprint only when all current required implementation/checks/evidence/records agree; no automatic sibling generation, new feature, operational action or blanket phase/release completion.
9. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T013-AC-001 | Current scope/records reviewed | Actual code/contracts/local checks/checkbox/index/phase contribution/PROGRESS agree or exact required gap remains open | AS-018-C07; completion rule | P03-S02-T013-VERIFY-001 |
| P03-S02-T013-AC-002 | Traceability/evidence bound | Exact source/AS/task/AC/procedure/V/safe artifact/context and retained failures associated honestly | D37 section 14; Evidence/README | P03-S02-T013-VERIFY-002 |
| P03-S02-T013-AC-003 | Next consumer ready or precise gap | Actual next dependency-ready task or exact missing file/context/authority, no invented external task ID | Master/schedule/protocol; P03 section 12 | P03-S02-T013-VERIFY-003 |
| P03-S02-T013-AC-004 | Later normal-service obligations retained | Same canonical selection/control/read code reused, full order/shipment/snapshot/archive/populated/public/host proof remains separately open | BR-006/020/024; NFR-018 | P03-S02-T013-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T013-VERIFY-001 - Current scope/records reviewed | P03-S02-T013-AC-001; AS-018-C07; completion rule | Independent actual task/source/exit/control-record comparison. Inspect actual scripts/paths; D34 independent owned synthetic context. | Actual code/contracts/local checks/checkbox/index/phase contribution/PROGRESS agree or exact required gap remains open | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T013-VERIFY-002 - Traceability/evidence bound | P03-S02-T013-AC-002; D37 section 14; Evidence/README | Inspect actual artifacts/revision-or-worktree/target/layer/privacy/bindings. Inspect actual scripts/paths; D34 independent owned synthetic context. | Exact source/AS/task/AC/procedure/V/safe artifact/context and retained failures associated honestly | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T013-VERIFY-003 - Next consumer ready or precise gap | P03-S02-T013-AC-003; Master/schedule/protocol; P03 section 12 | Inspect authored receiving record or exact planned UNBOUND locator and required capability. Inspect actual scripts/paths; D34 independent owned synthetic context. | Actual next dependency-ready task or exact missing file/context/authority, no invented external task ID | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T013-VERIFY-004 - Later normal-service obligations retained | P03-S02-T013-AC-004; BR-006/020/024; NFR-018 | Review receiving capability/assertion matrix, no primitive or completed sprint as full AS/V/phase/release PASS. Inspect actual scripts/paths; D34 independent owned synthetic context. | Same canonical selection/control/read code reused, full order/shipment/snapshot/archive/populated/public/host proof remains separately open | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task; derived sprint index | Actual owner/status/context/AC/checks/limitations | P03-S02-T013; P03-S02-T013-AC-001, P03-S02-T013-AC-002, P03-S02-T013-AC-003, P03-S02-T013-AC-004 | NOT STARTED; all checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual product-independent contact contribution and required exits | P03-EXIT-009/012..018 as applicable | Future authorized execution only; no sibling change now |
| D37; owning specs; existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/procedure/evidence; precise discrepancy/blocker | References above and D37 section 14 | No invented association, waived acceptance or duplicate tracker |
| Existing Evidence/HANDOFF | Actual safe target/source/procedure/expected/actual/result/limits and next action | Actual next authorized dependency-ready task or precise missing context; P03-S03 remains separate, full P03 and all order/history/public/host/release outcomes remain separately earned. | Only actual execution creates evidence/record updates; no placeholder artifact now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Document definition only | P03-S02-T013-AC-001, P03-S02-T013-AC-002, P03-S02-T013-AC-003, P03-S02-T013-AC-004 | No application procedure performed | NOT RUN | NONE RECORDED; inspect prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P03-S02-T013 and dependencies | All required current assertions remain unrun | Inspect actual prerequisites, claim one authorized task and record context |
| Receiving owner | Actual next authorized dependency-ready task or precise missing context; P03-S03 remains separate, full P03 and all order/history/public/host/release outcomes remain separately earned. | Actual evidence absent; later association UNBOUND until bound | Full normal source/history/public/host scope remains separate | Hand exact interfaces/observations/limits and next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P03-S02-INT-001 - separate business-only exact contact API | T002-T005/T012; FR-CON-001/002; AS-017-C03; V34-05 | Independent scalar/email-local-case/domain/phone/postal/country/null/unknown/family/duplicate/BSON/index vectors; real private API/replica | Exact separate valid masters or whole safe rejection; concurrent duplicate values legal; no user/seat/order/stock/message/monetary blocker/currency lock | NOT RUN | NONE RECORDED; target/source/scripts/constraints unestablished |
| P03-S02-INT-002 - address replacement/default identity | T002/T004/T005/T010/T012; D15 section 4; D30 section 6 | Independent 0/1/10/11/new/existing/ref/clientKey/removed/foreign/duplicate ID-label/reorder/null/omission and pointer-removal corpus; real API/DB/browser | Exact atomic replacement and assignments, stable persisted identities, explicit repaired same-book primary/customer shipping pointers; no fallback/partial valid rows/ID recycling | NOT RUN | NONE RECORDED; no application run |
| P03-S02-INT-003 - select/retain/snapshot and real current controls | T005/T006/T008/T012; BR-006/024; AS-009-C05/C06 supporting; V31-11 | Actual same-session canonical caller-contract on coherent trusted nonstock source witness or labeled abort-only observation; independent old/new/default/removal snapshots | Current reviewed new selection or safe stale denial; legitimate same-source retain preserves saved facts and current eligibility; no nested commit/no-op fence/live default substitution | NOT RUN | NONE RECORDED; actual normal saved/frozen/order/ship/admission/removal races P05-P07/P12 remain open |
| P03-S02-INT-004 - archive completeness/current action/rollback | T007/T008/T011/T012; BR-020/022/024; AS-009-C05/C06 scoped | Independent supplier draft/issued/partiallyReceived/terminal and customer draft/confirmed/picked/active-commitment/terminal matrix, canonical query expressions/available coherent witnesses; actual preview/final/edit/control/fault/repeat | Whole scope and every applicable true category/count, bounded safe links and read-only preview; final recheck under real controls, legal current-writer order/full definite rollback, retained history and exact no-op/stale | NOT RUN | NONE RECORDED; no fake accepted receipt/shipment/reservation/physical history; normal later producers required |
| P03-S02-INT-005 - actual related reads/empty/error/privacy | T003/T009/T010/T012; FR-CON-001/002; AS-017-C03 supporting; V31-13 | Actual canonical PO/SO/shipment empty/available nonstock metadata reads, independent source relationships/count/page/date/query/projection/links and required read failure | Authorized actual rows or genuine empty, full scoped counts/correct independent pages/recorded labels; no error-as-empty/archive permission, client-only relationship, unsupported receipt supplier filter or duplicate model | NOT RUN | NONE RECORDED; populated normal accepted histories/frozen destination proof P05-P07/P12 remains open |
| P03-S02-INT-006 - security/nonunique create/outcome lifetimes | T003-T011/T012; AS-010 scoped; NFR-003/008/014; D13/D30 | Real foreign/wrong-family/parent/security/CSRF/origin/method/key/no-store and owner-cookie recognized demo mutation attempts; commit-response suppression/refresh failure/old epochs | Exact direct safe denial/no leak; non-keyed unexpected key rejected, no automatic retry/clone/merge, matching nonunique row not proof; accepted-refresh and original unknown remain distinct | NOT RUN | NONE RECORDED; full public projection/seed is later P11 and not proved by disabled demo |
| P03-S02-INT-007 - real contact UI/browser/AT/style matrix | T010-T012; AS-017-C03/C07..C10; D34 section 13 | Actual supplier/customer screens/states on required Windows stable Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit; applicable 320/390/768/1024/1440, each screen 390/1440, touch emulation, real keyboard/NVDA+Edge/zoom/spacing/forced-colors/reduced-motion/contrast | Actual family/address/default/history/dialog/search/dirty/error/unknown/accepted flows accessible; required unavailable lane stays open; no static/emulated evidence as native/AT/host pass | NOT RUN | NONE RECORDED; record exact channel/binary/viewport/input/AT/context; native extensions separately unqualified |
| P03-S02-INT-008 - exact records and downstream obligations | T013; NFR-018; AS-018-C07; D37 section 14 | Actual code/contracts/task/AC/procedure/check/evidence/exits/phase/PROGRESS/HANDOFF/DEC/BLK cross-review | Required current scope agrees or precise gap remains open; exact next capability/UNBOUND locator and normal source/history/public/host ownership retained | NOT RUN | NONE RECORDED; current request edits no sibling record |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P03-S02-EXIT-001 | Actual separate supplier/customer create/edit/search/list/detail/address/default/archive workflows work on both plans with atomic exact identities, real related reads and no account/stock/currency side effects | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P03-S02-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P03-S02-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P03-S02-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P03-S02-EXIT-005 | Exact complete address replacement/new assignments/default/null/omission/identity and real both-family API/UI assertions pass | INT-001/002; P03-EXIT-009 contribution | NONE RECORDED | NOT RUN | Required current address/default branches may not be omitted or replaced by visual form presence |
| P03-S02-EXIT-006 | Canonical select/retain/snapshot/current-control and complete family-specific archive predicate/preview/final/no-op/stale/rollback proof passes | INT-003/004; P03-EXIT-012/013/015 contribution | NONE RECORDED | NOT RUN | Keep full normal source/saved/frozen/admission/history race obligations explicitly later |
| P03-S02-EXIT-007 | Actual necessary related-source queries/counts/relationships/empty/error/links and current API/UI/security/nonunique outcomes pass | INT-005/006; P03-EXIT-014/016 contribution | NONE RECORDED | NOT RUN | No static empty success, lost-create match as proof or current required consumer gap |
| P03-S02-EXIT-008 | Required current real constraint/API/replica/control/fault/browser/keyboard/AT/style assertions pass with exact safe context | INT-001..007; P03-EXIT-017 contribution; D34 | NONE RECORDED | NOT RUN | Required FAIL/NOT RUN prevents sprint completion; no future-phase waiver of current UI lane |
| P03-S02-EXIT-009 | Actual requirement/task/AC/check/evidence/record and next consumer agree without completing unrelated scope | T013/INT-008; P03-EXIT-018 contribution | NONE RECORDED | NOT RUN | Retain P03-S03/normal orders/history/public/host obligations and actual missing receiving association |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| Exact contracts and separate canonical supplier/customer modules | PLANNED source; no application files exist at authoring | T002-T008; D29/D30/D31 precise authority | NONE RECORDED |
| Each /api/v1/suppliers and /api/v1/customers: GET/POST collection, GET/PATCH /:id, GET /:id/archive-preview, POST /:id/archive | PLANNED real protected non-keyed CRUD/archive | T003-T008; exact DTO/meta/assignments/security/method/error/no-store | NONE RECORDED |
| Actual necessary canonical purchasing/sales/receipt/shipment read support | PLANNED early read implementation only | T007/T009; full exact exposed D30 read queries/DTOs; no writer/new history endpoint | NONE RECORDED |
| Protected separate family list/detail/new/edit plus address/default/archive/outcome views | PLANNED on actual shared P02 components/transport | T010/T011; exact D28 routes and real T009 histories | NONE RECORDED |
| Required unit/API/real DB/control/browser/AT/style procedures and safe evidence | PLANNED; no command/check executed now | Each local AC/VERIFY; T012; INT-001..007 | NONE RECORDED |
| This authored sprint and future actual control/traceability/handoff associations | Only this Markdown created now; other records unchanged | T013/INT-008 during authorized implementation | No runtime evidence or sibling record update |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| Actual next authorized P03 work; planned [P03-S03](P03-S03_Warehouses_Bins_and_Archive_Constraints.md) | Shared actual P02 contracts/control/UI and needed canonical reads when earned; no extra hard contacts-first gate | Current earned evidence NONE RECORDED | S03 planned/uncreated; atomic association UNBOUND; whole phase requires S01/S03 exits | Follow central sequence and actual ready task within user scope, no automatic generation/execution |
| Planned [P05-S01 purchasing](../Phase_05_Purchasing_and_Receiving/P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md) and later receipt work | Actual supplier/address select/retain/eligibility/snapshot/dependency/read interfaces | T004-T009/T012 real proof when earned; D15/D18/D29-D31 | Receiving tasks UNBOUND; actual P04-S02 plus eligible product/location capabilities required; actual saved/issue/receipt/close/history/races NOT RUN | Use same guarded collaborators and normal source services, preserve saved facts and qualify real admission/removal/freeze/archive races |
| Planned [P06-S01 sales](../Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md), later reservations and P07 fulfillment | Actual customer/book/default/new-versus-retain/copy/read/control interfaces | T005-T009/T012 real proof when earned; D15/D19/D20/D29-D31 | Receiving tasks UNBOUND; complete saved shipping required at real confirmation; actual stock/reservation/pick/ship/retained destination proof NOT RUN | Require deliberate reviewed snapshot, no latest default substitution, qualify actual SO/fulfillment/admission/archive races |
| Planned P11 public sample and P12 integrated acceptance | Current private business/contact read contracts and bounded proof only | Actual interface/evidence/source context when earned; D25/D32/D34 | Full redacted demo nested DTO/search/seed/history and all integrated child requirements NOT RUN | Use approved synthetic aliases/closed projections; no email/phone/street/postal/address-ID search leak; actual public proof later |
| Planned P13 deployment/recovery/release | Exact typed canonical contracts and safe current evidence context only | D35/D36 and actual source/evidence; no host proof now | Native device/provider/proxy/TLS/backup/restore/release gates NOT RUN | Qualify actual target at required layer; local/helper/contact UI result is not deployed/recovery acceptance |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Owner-login/unique-email rules imported into contacts | T002-T005/INT-001 | D15/D29/D30 separate family/nonunique local-part-preserving communication contract | NOT RUN; actual index/API/duplicate-concurrent acceptance and no account/message/seat proof |
| Array position/clientKey confused with stable address identity | T002/T004/T005/T010; INT-002 | Exact identity union/new assignment/ref/current-book validation | NOT RUN; independent new/reorder/removed/foreign/duplicate/ref/null/omission and explicit pointer-removal cases |
| Master edit/default/removal silently changes saved destination | T005/T006/T009/T010; BR-006; DEC-005/010 | Owning saved snapshot/select-retain/freeze contracts and real contact controls | NOT RUN; current primitive/query proof labeled, actual normal PO/SO/shipment destination integration later |
| No-op fence, stale preview or incomplete source scan clears archive | T006-T008/INT-003/004 | D31 genuine current modified controls, whole-scope predicates and final same-session recheck | NOT RUN; real current-writer/fault proof and exact later normal-source race ownership |
| Received stock wrongly blocks supplier; other-family/product rules copied | T007/T008; AS-009-C05 | Distinct D15/D31 contact blockers/terminal history, no zero-stock cleanup requirement | NOT RUN; independent complete policy/query corpus and actual normal service extension later |
| Missing future source used as dependency cycle or static empty history | T001/T007/T009 | Parent phase section 3.3 and canonical read ownership | NOT RUN; actual necessary queries now, populated accepted-history proof later without temporary writer |
| Nonunique create response guessed from matching row | T004/T011; NFR-008 | D15 section 10 and D30 non-keyed current-authorized inspection | NOT RUN; unresolved identity remains honest, no automatic retry/merge/clone/correlation invention |
| Unsafe data/fixtures/evidence or skipped required UI lane | T001/T012; D34/D35/Evidence | Independent safe target/capability and actual named browser/AT/style contexts | NOT RUN; no private/deployed fallback/fake history or mock/emulation as real acceptance |
| Forecast/unbound records become false completion | T013/all exits | Schedule owns estimates; existing task/phase/D37/PROGRESS/HANDOFF/DEC/BLK own status/evidence | NOT RUN; reforecast actual effort, retain required current failures and exact later obligations; no sibling update now |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

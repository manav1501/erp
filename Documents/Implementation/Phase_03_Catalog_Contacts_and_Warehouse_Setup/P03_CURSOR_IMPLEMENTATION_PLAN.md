# Phase 03 Cursor implementation plan

**Current execution contract (DEC-023):** This guide is implementation scope only. P00–P13 DONE means complete buildable implementation and brief progress/handoff updates; continue without asking to run deferred checks. All test authoring/execution, evidence, accessibility/AT qualification and formal reconciliation in the older guide below are routed to [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md) through the [migration index](../Phase_14_Verification_Testing_and_Reconciliation/MIGRATION_INDEX.md). Source task records/protocol own current completion rules. Preserve required production behavior.

> Project — Stockroom Inventory and Warehouse ERP\
> Prepared — 2026-12-08, Asia/Calcutta\
> Purpose — Instructions for Cursor to implement Phase 03\
> Coverage — 41 existing tasks across three sprints\
> Operating mode — Development first under the current root AGENTS.md


**Current resume authority (2026-12-09):** read [HANDOFF](../HANDOFF.md), [PROGRESS](../PROGRESS.md) and the canonical task state before acting. Historical branch/HEAD/task-start instructions in this prompt are superseded by those records. P01/P02 source exists with qualification open; P03 already has partial catalog/contact/location API/UI code on the existing P03 branch. Do not restart P02 or scaffold P03 from an old checkpoint. This prompt owns no task status, verification pass or automatic phase merge.

## 1. Assignment and execution rules

Implement the catalog, supplier/customer, and warehouse/bin capabilities described in the [Phase 03 plan](00_Phase_Plan.md). Follow the three owning sprints in order. Preserve their task IDs, behavior, and contract ownership.

This document is an implementation handoff. Its creation changes one Markdown file. Application development starts when the user assigns this plan to Cursor.

### Development-first precedence

Read the current [repository instructions](../../../AGENTS.md) and [development-first Cursor rule](../../../.cursor/rules/development-first.mdc) before execution. They override the older plans' routine test, evidence, browser qualification, and progress-reconciliation cadence.

- Build the requested application behavior across shared contracts, persistence, services, HTTP routes, and React consumers.
- Fix compile/type failures affecting the change, then continue to the next dependency-ready development task.
- Defer unit, integration, Playwright, browser/AT matrix expansion, evidence-folder authoring, and AC/VERIFY or phase-exit reconciliation until the user explicitly re-enables that work.
- Preserve validation, transaction controls, isolation, archive predicates, and retry/outcome behavior in the implementation. Development-first changes the execution cadence.
- Treat qualification and records-only tasks listed below as deferred obligations. A deferred check retains its unresolved status.
- Use one active task. Resolve ordinary implementation details from the owning contracts. Ask only about a material unresolved product or architecture decision.
- Inspect the actual prerequisites of each operation. An unavailable browser or AT lane does not prevent application development. A missing security or transactional service needed by a write must be supplied through its canonical owner before that write is admitted.

Use the [master plan](../00_Master_Implementation_Plan.md) for phase order, the [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md) for dependency summaries, and the [agent protocol](../AGENT_PROTOCOL.md) subject to the development-first precedence above.

### Git workflow for future implementation

Follow the [task-wise commits rule](../../../.cursor/rules/task-wise-commits.mdc).

1. Inspect the branch, log, worktree, status, and any local changes. Identify the current integration baseline containing the needed Phase 02 implementation.
2. Use a Phase 03 branch named codex/p03-catalog-contacts-locations from that baseline. If it already exists, inspect its history and continue from the appropriate checkout.
3. After a completed development task or tightly coupled sprint slice, stage only its relevant files and create a local Conventional Commit containing its task/sprint ID. Example subjects are feat(P03-S01-T004): add currency-guarded product creation and feat(P03-S02): add contact address editing.
4. Carry forward pre-existing changes under their actual ownership. Check the diff before each commit.
5. At the authorized phase-completion boundary, follow the current root rules for a merge commit into main, such as merge(P03): catalog contacts and warehouse setup. Inspect the integration state first and resolve conflicts against the owning contracts.
6. During development-first mode, distinguish completed application work from deferred qualification. Apply the repository's phase-completion condition before the phase merge. If the owning records still leave completion unresolved, retain the phase branch for the later completion decision.
7. Keep remote publication, PR creation, and deployment subject to the user's separate assignment.

This one-file authoring request does not perform the future commits, branch creation, or merge.

## 2. Current snapshot and starting inspection

The following facts were inspected on 2026-12-08 and must be refreshed when Cursor starts.

| Item | Observed state |
| --- | --- |
| Repository | D:\POC\ERP |
| Current branch | codex/p02-auth-shell |
| Current HEAD | 9d3a9d2 |
| Working tree at inspection | Clean |
| Phase 03 planning | Phase plan and all three sprint files exist |
| Phase 03 application | Product, supplier, customer, warehouse, and bin models exist. Their full domain services, APIs, and screens remain to be implemented |
| Current web routes | Products, suppliers, customers, and warehouses are represented by unavailable-screen entries in the app router |
| Phase 02 | Access, transactional workspace controls, billing policy, shared components, list URL state, and settings operations exist. Historical handoff wording contains older revision and completion snapshots |
| Package manager | pnpm, using the repository manifests and lockfile |

Begin with P03-S01-T001. Inspect the real Phase 02 source and its current callers before deciding whether a required interface is ready. Use the [Phase 02 handoff](../HANDOFF.md) as context and compare it against the current checkout. Product, contact, and location work each depend on the consumed Phase 02 capability. Supplier/customer CRUD does not inherently require product CRUD, and product setup can function before any warehouse is created.

### Existing code to reuse

All links in this table point to source that existed at the snapshot.

| Capability | Existing owner |
| --- | --- |
| Current owner, session, CSRF, origin, and request access | [Access routes](../../../backend/src/modules/auth/accessRoutes.ts), [HTTP security](../../../backend/src/http/accessSecurity.ts), [owner repository](../../../backend/src/modules/auth/ownerRepository.ts) |
| Genuine user/workspace control writes and bounded snapshots | [Workspace access](../../../backend/src/modules/workspaces/workspaceAccess.ts), [Core runner](../../../backend/src/infrastructure/database/transactionRunner.ts) |
| Shared plan catalog and canonical usage observation | [Billing policy](../../../backend/src/modules/billing/billingPolicy.ts) |
| Safe method, input, success, and problem handling | [API response boundary](../../../backend/src/http/apiResponse.ts), [router composition](../../../backend/src/http/router.ts) |
| Master persistence | [Product model](../../../backend/src/modules/products/models/product.model.ts), [supplier model](../../../backend/src/modules/suppliers/models/supplier.model.ts), [customer model](../../../backend/src/modules/customers/models/customer.model.ts), [warehouse model](../../../backend/src/modules/warehouses/models/warehouse.model.ts), [bin model](../../../backend/src/modules/warehouses/models/bin.model.ts) |
| Compiled public contracts | [Contracts exports](../../../packages/contracts/src/index.ts), [common scalars](../../../packages/contracts/src/common/scalars.ts), [currency catalog](../../../packages/contracts/src/common/currency.ts) |
| Server and access state | [App providers](../../../frontend/src/app/providers/AppProviders.tsx), [access context](../../../frontend/src/app/providers/AccessContext.ts), [API transport](../../../frontend/src/lib/api/accessApi.ts) |
| URL-driven lists and tables | [List hook](../../../frontend/src/lib/query/useReadList.ts), [URL parser](../../../frontend/src/lib/query/readUrl.ts), [server table](../../../frontend/src/components/tables/ServerTable.tsx) |
| Forms and review | [Text field](../../../frontend/src/components/forms/TextField.tsx), [form errors](../../../frontend/src/components/forms/FormErrors.tsx), [dirty baseline](../../../frontend/src/components/forms/dirtyBaseline.ts), [identity selector](../../../frontend/src/components/forms/IdentitySelect.tsx), [review dialog](../../../frontend/src/components/ui/ReviewDialog.tsx) |
| Route-lived nonphysical outcomes | [Settings operations](../../../frontend/src/app/providers/SettingsOperations.tsx), [operation context](../../../frontend/src/app/providers/settingsOperationsContext.ts), [outcome panel](../../../frontend/src/components/feedback/OperationOutcomePanel.tsx) |
| Routes, navigation, and formatting | [App router](../../../frontend/src/app/router/AppRouter.tsx), [private layout](../../../frontend/src/app/layouts/PrivateLayout.tsx), [formatters](../../../frontend/src/lib/formatters/index.ts), [semantic tokens](../../../frontend/src/styles/tokens.css) |

Reuse the existing patterns after inspecting their types and behavior. Extend public interfaces for the Phase 03 consumers when necessary. Keep HTTP handling, business services, and persistence responsibilities separate. Settings-specific operation types may need a focused extension for master CRUD without creating another global store or posting engine.

## 3. Contract map and shared implementation requirements

Read the relevant sections of these sources as each task starts.

| Subject | Owning source |
| --- | --- |
| Scope, included requirements, and later release boundaries | [Overview](../../01_Project_Overview.md), [requirements](../../02_Features_and_Requirements.md), [scope and roadmap](../../11_POC_Scope_and_Future_Roadmap.md), [proposal](../../../Stockroom_ERP_Project_Proposal.md) |
| Stack, canonical modules, and source layout | [D03](../../03_Tech_Stack.md), [D04](../../04_Project_Structure.md), [D09](../../09_System_Architecture_and_Data_Flow.md), [D33](../../33_Development_and_Agent_Coding_Standards.md) |
| Current access, workspace/currency settings, and isolation | [D12 §§4–10](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13 §§3–9](../../13_Security_Privacy_and_Workspace_Isolation.md) |
| Products | [D14 §§3–12](../../14_Product_Catalog_Spec.md) |
| Suppliers, customers, and addresses | [D15 §§3–11](../../15_Suppliers_and_Customers_Spec.md) |
| Warehouses and bins | [D16 §§3–13](../../16_Warehouses_and_Bins_Spec.md) |
| Stock context and source predicates | [D17](../../17_Inventory_Balances_Movements_and_Audit_Spec.md), [D18](../../18_Purchase_Orders_and_Partial_Receiving_Spec.md), [D19](../../19_Sales_Orders_and_Reservations_Spec.md), [D20](../../20_Picking_and_Shipment_Confirmation_Spec.md), [D21](../../21_Inter_Warehouse_Transfers_Spec.md), [D22](../../22_Stock_Counts_and_Adjustments_Spec.md) |
| Shared entitlement rules | [D24 §§3–9](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md) |
| Client lifetime, UX, tokens, components, and exact web routes | [D07](../../07_State_Management_Architecture.md), [D08](../../08_UI_UX_Guidelines.md), [D26](../../26_Design_Tokens.md), [D27](../../27_Shared_Component_Spec.md), [D28](../../28_Web_Routes_Screens_and_Form_Behavior.md) |
| Exact persisted fields, BSON types, indexes, and constraints | [D29 §§2–6 and 15–16](../../29_Data_Model_Spec.md) |
| Exact schemas, endpoints, query contracts, DTOs, and errors | [D30 §§2–6, 8, and 14–15](../../30_API_Contract_Spec.md) |
| Atomic writes, controls, sequencing, bounded retries, and uncertain outcomes | [D31 §§4, 6, and 14–16](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) |
| Later qualification and traceability | [Acceptance criteria](../../10_User_Journeys_and_Acceptance_Criteria.md), [D34](../../34_Testing_Strategy_and_Test_Data.md), [D35](../../35_Deployment_and_Environment_Standards.md), [D37](../../37_Requirements_Traceability_Matrix.md) |

Primary requirement groups are FR-CAT-001–003, FR-CON-001–002, FR-WHS-001–002, FR-APP-001–003, BR-005/006/020/022/024–027, and the applicable NFR isolation, validation, UI, and concurrency requirements. Each task's owning sprint supplies its exact requirement and acceptance references.

### API and persistence

For products, suppliers, customers, and warehouses, implement the D30 family expansion under /api/v1.

| Operation | Route | Required behavior |
| --- | --- | --- |
| List | GET /family | Exact family query, authorized rows, stable order, complete matching count, and pagination |
| Create | POST /family | Strict family input, atomic create, 201 with scoped Location and safe detail DTO |
| Detail | GET /family/:id | Current authorized record, archived history remains readable |
| Edit | PATCH /family/:id | Original expectedRevision, permitted fields, atomic candidate save, stale conflict or fresh no-op |
| Archive preview | GET /family/:id/archive-preview | Read-only observation of complete canonical blockers |
| Archive | POST /family/:id/archive | Expected input and final transactional recheck, safe detail DTO and changed metadata |

Bins use the same operations nested under /warehouses/:warehouseId/bins and /:binId. Every bin lookup includes both workspace and parent identity. Use the existing method/header/problem machinery and exact D30 HEAD/OPTIONS/Allow behavior.

- Keep public contracts browser-safe and export compiled schemas/types through the contracts package.
- Preserve D29 BSON Long quantities, money, revisions, nulls, and exact indexes. Convert to D30 wire representations through explicit DTO mapping.
- All private writes derive the owner/workspace from the server session, validate CSRF/origin, use the Core transaction runner, and acquire the real D31 user/workspace and applicable plan/currency/master controls before dependent mutable predicates.
- Keep a caller's original reviewed revision through a body retry. A fresh semantically unchanged save returns changed=false without material revision/time churn.
- Ordinary CRUD/archive remains non-keyed. Use authoritative inspection for response loss. Keep accepted results distinct from refresh errors and unresolved delivery.
- Keep reads and archive previews free of balance materialization, stock changes, eligibility writes, and implicit session creation.
- Use canonical source-module interfaces for dependency and stock/history reads. Query failures remain unavailable or integrity errors. Successful empty observations are allowed.

### Shared UI

Replace the relevant unavailable routes with the D28 list, detail, new, edit, and nested-bin screens. Keep product navigation under Products, suppliers/customers under Contacts, and warehouses/bins under Inventory.

Lists use validated URL state, stable server pagination, 25/50/100 page sizes, finite sort/filter choices, 300 ms IME-aware search, and deliberate page reset on result changes. Match each UI query adapter to D30's exact API names and enums.

Forms preserve original revisions while dirty, display mapped and unmapped field errors, support accessible add/remove/default controls, and reset only from accepted values or deliberate reload. Queries, selectors, toasts, navigation, and mutation callbacks obey the current access epoch and parent context.

Archive dialogs identify the target, retain all applicable blocker categories/counts and bounded links, and keep loading/error/blocked/eligible states distinct. Close view stays reachable during a pending or uncertain command. The final archive rechecks current predicates.

### Distinct archive predicates

| Target | Required final predicate |
| --- | --- |
| Product | Zero on-hand and reserved across all bins, no unmatched active commitments, incoming/transit, or nonterminal PO/SO/transfer/count references, including Drafts |
| Supplier | No related nonterminal PO or unresolved receiving dependency across its whole authorized scope |
| Customer | No related nonterminal SO, active matching reservation, or unresolved fulfillment |
| Bin | Zero physical/reserved quantities for all products, no unmatched commitments or direct saved bin allocations/references/counts, with the correct parent |
| Warehouse | All child bins already archived, zero stock/commitments across all children, and no nonterminal PO/SO/source-or-destination transfer/count/incoming work |
| Every target | Recheck revision, lifecycle, full canonical predicates, and integrity after the required genuine controls. Preserve retained identity and readable history |

Product archive retains SKU, currency-bearing data, unitLocked, and zero/history identities. Supplier history does not require its received stock to be sold. Bin predicates do not treat warehouse-only unallocated expected quantities as direct bin references. Source-zero transit still blocks warehouse archive. A clear last warehouse can archive to zero setup, while effective Pro downgrade separately requires exactly one active warehouse.

## 4. Sprint P03-S01 — Products, categories, units, and pricing

[Owning sprint](P03-S01_Products_Categories_Units_and_Pricing.md). D14 owns domain behavior. D29 owns stored products and indexes. D30 owns product queries, create/patch, selectors, DTOs, errors, and archive input. D31 owns currency/master controls and transaction semantics.

### P03-S01-T001 — Inspect the actual product prerequisites

[Task definition](P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t001)  
Dependencies — Actual consumed Phase 01/02 interfaces.

1. Inspect repository instructions, status, manifests, current access, Core runner, installed model constraints, currency admission, and shared form/list/transport interfaces.
2. Identify exact missing capability at the point of use and implement any required narrow extension through its canonical owner.
3. Start product development when those consumed services are usable. Defer unrelated Phase 02 browser/evidence reconciliation under development-first mode.

Deliverable — A grounded starting implementation using the current security, persistence, and client foundations.

### P03-S01-T002 — Product contracts and persistence mapping

[Task definition](P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t002)  
Dependencies — T001.

1. Add exact ProductCreate, ProductPatch, ProductQuery, select/retain, and safe product response schemas using the shared scalar/currency primitives.
2. Normalize SKU by the specified trim/ASCII-uppercase code policy. Apply field-specific Unicode normalization and name/category/unit limits. Preserve explicit zero versus invalid blank quantities/prices.
3. Require reviewed currency on create and whenever a patch supplies either default price. Keep immutable SKU, authority, status, and stock fields outside editable input.
4. Reuse the existing product model and correct the consumed mapping/validator/index gaps in the model/setup owners.

Deliverable — Compiled public product contracts, explicit repository types, and D29-to-D30 DTO mapping.

### P03-S01-T003 — Scoped list, detail, and active reads

[Task definition](P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t003)  
Dependencies — T002.

1. Implement product list/detail repositories, services, and routes scoped to the current private workspace.
2. Apply literal SKU/name search, exact active/archived/all filters, finite SKU/name sorting with tie-breakers, and full matching counts in a bounded observation.
3. Provide active product reads for operational selection. Keep authorized archived browsing separate from new selection eligibility.
4. Map missing/foreign IDs, invalid query, and unavailable reads through the common HTTP contract.

Deliverable — Real product read endpoints and reusable scoped active-read ports.

### P03-S01-T004 — Currency-guarded product creation

[Task definition](P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t004)  
Dependencies — T002, T003.

1. Validate ProductCreate and current request security. Acquire user/workspace/currency controls in the Core transaction.
2. Compare the reviewed currency with current authoritative workspace currency before inserting an active product with unitLocked=false.
3. Enforce workspace SKU uniqueness across active/archived records and map duplicate conflicts safely.
4. Return the accepted product with 201/Location. Keep catalog creation free of physical stock and first-posting currency-lock effects.

Deliverable — Atomic product creation with exact money context, uniqueness, and truthful response-loss behavior.

### P03-S01-T005 — Selection, unit use, and snapshots

[Task definition](P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t005)  
Dependencies — T002, T003, T004.

1. Expose product select/retain collaborators requiring the caller's trusted workspace, session, deadline, and reviewed master context.
2. New selection checks active status, current revision, currency, and unit, then copies only required snapshot fields. Retain preserves that source's existing saved snapshot.
3. Implement monotonic unitLocked when a real persisted operational use is admitted. Advance its visible first-use revision once and retain the originally reviewed descriptive version.
4. Keep future purchasing, sales, stock, transfer, and count callers on this same control interface.

Deliverable — Canonical product selection and use-control ports ready for later workflow consumers.

### P03-S01-T006 — Atomic product edits

[Task definition](P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t006)  
Dependencies — T002, T004, T005.

1. Build the complete valid edit candidate from permitted fields and the original expectedRevision.
2. Acquire applicable currency and product controls, recheck active state/revision, and reject an effective unit change once unitLocked is true.
3. Save material fields, revision, and provenance atomically. Preserve fresh no-op and stale conflict semantics.
4. Preserve saved names, prices, units, currency, and source snapshots in operational history.

Deliverable — Revision-protected edits with whole-save validation and exact conditional currency input.

### P03-S01-T007 — Archive predicates and preview

[Task definition](P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t007)  
Dependencies — T003, T005.

1. Implement complete product dependency queries for physical/reserved stock, commitments, incoming/transit, and nonterminal source documents.
2. Scope predicates across the entire workspace/product dependency set, independent of current page or warehouse filters.
3. Expose read-only archive preview with all applicable categories/counts and bounded authorized examples.
4. Fail safely on inconsistent relationships or unavailable dependency reads.

Deliverable — Canonical product eligibility service and archive-preview endpoint.

### P03-S01-T008 — Final archive and retained SKU

[Task definition](P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t008)  
Dependencies — T005, T006, T007.

1. In one controlled transaction, recheck the original revision and all current archive predicates after the required master writes.
2. Archive only the target's material lifecycle/provenance. Retain SKU, unit-use facts, monetary data, sources, zero balances, and history.
3. Return fresh already-archived changed=false and stale revision conflict correctly.
4. Keep blocker and uncertain outcomes available for deliberate authorized inspection.

Deliverable — Atomic archive endpoint with retained product identity.

### P03-S01-T009 — Product stock and movement context

[Task definition](P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t009)  
Dependencies — T002, T003.

1. Add needed bounded product-scoped read composition through the canonical inventory and source owners.
2. Distinguish no active warehouses, successful known zero, no matching records, and unavailable stock reads.
3. Present H/R/A, separate incoming/transit, and the inclusive per-active-warehouse available-at-or-below-threshold rule before bin narrowing.
4. Provide exact supported movement/source filters and links while preserving recorded facts.

Deliverable — Product detail stock/history context with real queries and defined empty/setup states.

### P03-S01-T010 — Product screens

[Task definition](P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t010)  
Dependencies — T003, T004, T005, T006, T009.

1. Implement D28 product list/detail/new/edit routes using shared transport, query scopes, forms, tables, and formatters.
2. Display immutable SKU, category/unit, threshold, current defaults/currency, status, and actual stock context.
3. Keep SKU outside PATCH and expose unit editing only while allowed. Submit exact reviewed currency when editing default prices.
4. Preserve dirty baselines, field errors, scope retirement, and accepted-only resets/invalidation.

Deliverable — Usable API-backed product workflows under Products navigation.

### P03-S01-T011 — Archive dialogs and CRUD outcomes

[Task definition](P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t011)  
Dependencies — T007, T008, T010.

1. Add archive preview, blocker links, explicit confirmation, and final submission using the original reviewed revision.
2. Preserve archived detail/history and exclude archived products from new operational selection.
3. Keep nonphysical outcomes above the route and distinguish accepted-with-refresh-error from unknown delivery.
4. For uncertain create, inspect canonical SKU and current record without treating existence as proof of which request created it. Require a deliberate next action.

Deliverable — Accessible archive interaction and safe product create/edit/archive recovery.

### P03-S01-T012 — Product qualification, deferred

[Task definition](P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t012)  
Dependencies — T001–T011.

When the user re-enables qualification, run the sprint's exact schema, SKU/currency/unit/archive/control, rollback, concurrency, scoped read, and UI cases. Include product creation versus workspace currency change, edit/archive/use ordering, and the required browser/keyboard matrix. Label later normal order/posting integration separately.

Deliverable later — Scoped qualification of the implemented product behavior. Retain unresolved AC/VERIFY while deferred.

### P03-S01-T013 — Product evidence and handoff, deferred

[Task definition](P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t013)  
Dependencies — T001–T012.

When records reconciliation is explicitly enabled, bind actual source/assertions/evidence, derive sprint/phase status, and record exact product control/read interfaces for stock and order consumers.

Deliverable later — Reconciled product task records and consumer handoff. Continue dependency-ready development without waiting on this records-only task.

## 5. Sprint P03-S02 — Suppliers, customers, and addresses

[Owning sprint](P03-S02_Suppliers_Customers_and_Addresses.md). D15 owns domain behavior. D29 owns separate supplier/customer storage. D30 §§6/8 own address identity/replacement, complete create payloads, sparse patches, DTOs, and family routes. D31 owns current-workspace and contact controls.

### P03-S02-T001 — Inspect contact prerequisites

[Task definition](P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t001)  
Dependencies — Actual consumed Phase 01/02 interfaces.

1. Inspect current private access, workspace controls, shared UI, model constraints, and scoped source-read interfaces.
2. Identify missing contact-specific contracts and related-history collaborators.
3. Keep supplier/customer development independent of completed product CRUD where the actual code dependencies permit.

Deliverable — A concrete contact implementation entry point using the existing foundations.

### P03-S02-T002 — Contact and address contracts

[Task definition](P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t002)  
Dependencies — T001.

1. Add exact supplier/customer create/patch/query/detail/row contracts and the distinct persisted types.
2. Apply field-specific text/email/phone rules. Preserve contact email local-part spelling and lowercase its domain. Names, emails, and phones remain nonunique.
3. Implement complete AddressInput rows, new/existing identity unions, same-book AddressRef resolution, maximum ten entries, and required null semantics.
4. Keep customer default shipping fields exclusive to customers and map accepted new clientKeys through meta.assignments.

Deliverable — Closed schemas and safe family-specific persistence/response mapping.

### P03-S02-T003 — Contact lists, detail, and active reads

[Task definition](P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t003)  
Dependencies — T002.

1. Implement independent supplier and customer list/detail reads under the current workspace.
2. Search literal business/contact name and email, honor the finite filters and stable name sorting, and return full matching totals.
3. Expose correct-family active reads for later operational selection.
4. Preserve safe wrong-family/foreign lookup behavior and read-only method semantics.

Deliverable — Real supplier/customer read APIs and public active-read ports.

### P03-S02-T004 — Atomic contact creation

[Task definition](P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t004)  
Dependencies — T002, T003.

1. Accept complete family-specific create input, mapping optional empty form fields to permitted nulls, an empty address book, and explicit null pointers.
2. Acquire the current user/workspace controls. Validate the whole book and default references before creating the parent and new address IDs.
3. Commit the record, pointers, provenance, and controls atomically. Return 201/Location and new address assignments.
4. Permit separate deliberate creates with identical business/contact values.

Deliverable — Atomic creation for both business-record families on Starter and Pro.

### P03-S02-T005 — Atomic edits and address replacement

[Task definition](P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t005)  
Dependencies — T002, T003, T004.

1. Use the original expectedRevision and genuine workspace/contact controls to build a whole valid edit candidate.
2. Preserve omitted fields/books, clear permitted scalar nulls, and treat a supplied addresses array as complete replacement.
3. Keep existing IDs only from the current book, assign new IDs to new rows, and reject duplicate IDs/clientKeys/normalized labels or invalid pointers.
4. Require explicit clear/replacement of primary/shipping pointers when removing their selected address. Save material changes atomically and preserve no-op/stale semantics.

Deliverable — Identity-safe contact editing without partial book/default saves.

### P03-S02-T006 — Party selection and retained snapshots

[Task definition](P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t006)  
Dependencies — T003, T004, T005.

1. Provide supplier/customer select/retain collaborators in the caller's controlled transaction.
2. New selection checks family, active lifecycle, reviewed revision, and selected address membership or explicit null.
3. Copy only required PartySnapshot/AddressSnapshot fields. Retain preserves the exact source's saved snapshots after valid master/default/address edits.
4. Allow valid customer Draft context without an address and leave confirmation's complete shipping requirement with the sales owner.

Deliverable — Canonical current-party and saved-party interfaces for purchasing and sales.

### P03-S02-T007 — Family-specific archive preview

[Task definition](P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t007)  
Dependencies — T003, T006.

1. Implement supplier nonterminal PO and receiving predicates.
2. Implement customer nonterminal SO, matching reservation, and unresolved fulfillment predicates.
3. Query the complete authorized family/party scope across warehouses/pages, retaining all applicable blocker categories/counts and bounded examples.
4. Expose read-only preview and treat required-read/integrity failures as denial.

Deliverable — Independent supplier/customer archive eligibility and preview APIs.

### P03-S02-T008 — Final archive and retained history

[Task definition](P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t008)  
Dependencies — T005, T006, T007.

1. Acquire current user/workspace/contact controls and recheck original revision, lifecycle, and full current predicates.
2. Archive only the selected business record and retain its address book, pointers, identity, and historical references.
3. Return fresh repeated archive as changed=false and reject stale review.
4. Preserve other records with matching names/email/phone and avoid source/stock cleanup side effects.

Deliverable — Safe supplier/customer archive commands.

### P03-S02-T009 — Related order and shipment reads

[Task definition](P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t009)  
Dependencies — T002, T003.

1. Implement required related reads through purchasing/sales owners using the exact D30 endpoint and query contracts.
2. Supplier detail uses purchase-orders filtered by supplierId and receipt history through the matching PO or supported purchaseOrderId filter.
3. Customer detail uses sales-orders and shipment history filtered by customerId.
4. Keep histories independently paginated, correctly scoped, date-aware, and explicit about recorded versus current contact/address fields.

Deliverable — Real contact-related history composition and supported View all links.

### P03-S02-T010 — Contact screens and address forms

[Task definition](P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t010)  
Dependencies — T003, T004, T005, T006, T009.

1. Implement separate D28 supplier/customer list/detail/new/edit routes under Contacts.
2. Reuse validated URL state, server tables, query scopes, form errors, and dirty baseline handling.
3. Use React Hook Form rows with stable local keys and exact persisted/new address identity. Add accessible add/remove and explicit primary/customer shipping selection.
4. Apply accepted assignment mappings, preserve nullable field semantics, and display current book versus recorded source history clearly.

Deliverable — Usable family-specific contact and bounded address-book workflows.

### P03-S02-T011 — Contact archive and uncertain saves

[Task definition](P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t011)  
Dependencies — T007, T008, T010.

1. Add current preview/blockers and a revision-protected archive dialog for the actual family/identity.
2. Keep route-lived pending/rejected/accepted/unknown outcomes and deliberate current-state reload.
3. Recognize that contact creates lack a unique natural key. Authorized matching records can aid inspection but cannot identify the original uncertain request conclusively.
4. Preserve archived history and safe new-selection exclusion.

Deliverable — Contact archive interaction and honest recovery without automatic duplicate create or merge.

### P03-S02-T012 — Contact qualification, deferred

[Task definition](P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t012)  
Dependencies — T001–T011.

When enabled, exercise both families, nonunique creates, address IDs/assignments, pointer removal, null/omission, revisions, whole-save rollback, source snapshots, archive predicates, scope, and accessible UI. Include current-writer ordering and retain later normal order/fulfillment integration obligations.

Deliverable later — Scoped contact/address/control/API/UI qualification.

### P03-S02-T013 — Contact evidence and handoff, deferred

[Task definition](P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t013)  
Dependencies — T001–T012.

When enabled, reconcile source/task/assertion/evidence associations and hand supplier controls to purchasing and customer/address controls to sales/shipments.

Deliverable later — Contact records reconciliation and exact consumer handoff. Continue location development when its actual prerequisites are satisfied.

## 6. Sprint P03-S03 — Warehouses, bins, and archive constraints

[Owning sprint](P03-S03_Warehouses_Bins_and_Archive_Constraints.md). D16 owns location behavior, D24 owns plan capacity, D29 owns identities and indexes, D30 owns nested endpoints and DTOs, and D31 owns workspace/plan/parent/bin ordering.

### P03-S03-T001 — Inspect location prerequisites

[Task definition](P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t001)  
Dependencies — Actual consumed Phase 01/02 interfaces.

1. Inspect workspace/plan controls, canonical active usage, schema constraints, shared location UI requirements, and current inventory/source read ports.
2. Identify required narrow source-owner extensions without making future successful stock posting an entry dependency.
3. Preserve the valid empty-workspace and binless-warehouse setup states.

Deliverable — A concrete location implementation entry point.

### P03-S03-T002 — Location contracts and uniqueness

[Task definition](P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t002)  
Dependencies — T001.

1. Add exact warehouse/bin create/patch/query/DTO and select/retain schemas.
2. Normalize retained immutable codes under the D16 policy. Keep names/description nullability and limits family-specific.
3. Preserve workspace warehouse-code uniqueness and workspace/parent/bin-code uniqueness across archives.
4. Keep bins in the warehouse module with separate collections and immutable parentage.

Deliverable — Canonical location contracts, mapping, and consumed schema/index alignment.

### P03-S03-T003 — Scoped location reads and usage

[Task definition](P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t003)  
Dependencies — T002.

1. Implement warehouse and nested-bin list/detail reads with workspace and correct-parent checks.
2. Apply literal code/name search, exact status filters, stable code/name sorting, and authorized pagination/counts.
3. Return warehouse list usage across all canonical active warehouses and the current plan cap, independent of current search/page.
4. Allow scoped historical browsing while keeping active operational selection checks explicit.

Deliverable — Real warehouse/bin reads and coherent plan-aware usage summaries.

### P03-S03-T004 — Warehouse creation and capacity

[Task definition](P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t004)  
Dependencies — T002, T003.

1. Acquire current user/workspace and plan control before reading authoritative plan and active warehouse count.
2. Enforce Starter cap one and Pro cap three atomically. Empty/binless active warehouses consume capacity.
3. Insert a canonical active warehouse under retained code uniqueness and return 201/Location.
4. Keep creation independent of implicit bins, stock, reservations, and currency locking.

Deliverable — Warehouse creation protected against competing final-slot requests and plan changes.

### P03-S03-T005 — Nested bin creation

[Task definition](P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t005)  
Dependencies — T002, T003, T004.

1. Derive parent identity from the nested route and acquire genuine active-parent eligibility in the transaction.
2. Insert one active bin under the correct workspace/warehouse code identity.
3. Permit the same bin code in different legitimate warehouses while retaining same-parent archived codes.
4. Return nested Location and preserve warehouse capacity/public plan/settings state.

Deliverable — Atomic bin creation with an active, authorized parent.

### P03-S03-T006 — Atomic location edits

[Task definition](P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t006)  
Dependencies — T002, T003, T004, T005.

1. Validate original expectedRevision and permitted name/description fields.
2. Acquire workspace and ordered warehouse/bin controls, including active correct parent for bin management.
3. Save the full valid candidate with material/no-op/stale behavior.
4. Preserve codes, parentage, snapshots, balances, and source history.

Deliverable — Atomic location metadata editing.

### P03-S03-T007 — Location selection and dependency controls

[Task definition](P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t007)  
Dependencies — T003, T004, T005, T006.

1. Implement warehouse/bin select and retain in the caller's controlled transaction.
2. Require active correct parent/child and reviewed revision for new selection. Return MASTER_CHANGED for stale new selections.
3. Retain only the source's existing dependency/snapshot and participate in old-master controls when an owning workflow removes a dependency.
4. Clear incompatible new bin choices when parent context changes and preserve historical labels.

Deliverable — Canonical warehouse/bin admission and snapshot ports for later stock/source callers.

### P03-S03-T008 — Distinct archive predicates and previews

[Task definition](P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t008)  
Dependencies — T003, T007.

1. Implement bin predicates against direct source/destination allocations, count references, stock, and commitments.
2. Implement warehouse predicates against active children, all child stock/commitments, PO/SO, both transfer ends, and counts.
3. Treat source-zero unresolved transit, hidden-page stock, and inconsistent archived-child stock as blocking or integrity failure.
4. Provide read-only preview with complete category counts, bounded examples, and safe links.

Deliverable — Separate canonical bin and warehouse archive eligibility.

### P03-S03-T009 — Atomic bin archive

[Task definition](P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t009)  
Dependencies — T005, T006, T007, T008.

1. Validate exact Expected and nested parent scope.
2. Acquire user/workspace/parent/bin controls and recheck the original revision and full direct-bin predicates.
3. Commit only the bin lifecycle/revision/provenance and required controls.
4. Retain bin code, parent, balances, and history. Preserve repeated archive no-op and stale conflict semantics.

Deliverable — Bin archive with final transactional eligibility and retained parent-scoped history.

### P03-S03-T010 — Atomic warehouse archive

[Task definition](P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t010)  
Dependencies — T004, T006, T007, T008, T009.

1. Acquire user/workspace/plan controls and the ordered master controls.
2. Recheck the original revision, all child/predicate scope, current plan, and canonical usage in the same transaction.
3. Archive only the eligible parent, preserving its children/history. Let canonical active count follow the status change.
4. Allow a clear last warehouse to become zero setup. Keep effective downgrade's exactly-one requirement in the shared plan service.

Deliverable — Warehouse archive coordinated with active capacity and plan commands.

### P03-S03-T011 — Location stock and movement context

[Task definition](P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t011)  
Dependencies — T002, T003.

1. Compose warehouse/bin inventory and history through canonical bounded query owners and exact supported filters.
2. Display H/R/A and separate incoming/transit with each product's unit/currency context.
3. Distinguish no bins/products, known zero, empty matching results, and failed reads.
4. Preserve source and movement snapshots and avoid totals that combine incompatible product units.

Deliverable — Real location stock/history context ready for later populated workflows.

### P03-S03-T012 — Location routes and forms

[Task definition](P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t012)  
Dependencies — T003, T004, T005, T006, T007, T011.

1. Implement D28 warehouse list/new/detail/edit and nested bin new/detail/edit routes under Inventory.
2. Display authoritative active usage/cap, current code/name/status, independent stock/history states, and supported filtered links.
3. Create/edit only permitted fields, keep parent/code immutable, and preserve original dirty revisions.
4. Surface plan-cap denials while allowing ordinary bin creation under an active parent. Apply scope-aware accepted resets/invalidation.

Deliverable — Usable warehouse/bin setup and browsing screens.

### P03-S03-T013 — Location archive and uncertain outcomes

[Task definition](P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t013)  
Dependencies — T008, T009, T010, T012.

1. Add distinct bin/warehouse preview and archive dialogs with explicit parent/code identity and retained-history effect.
2. Submit original reviewed revisions and display all current blocker categories and safe links.
3. Refresh capacity after warehouse archive while preserving the meaning of bin archive.
4. Preserve route-lived accepted/unknown outcomes and deliberate inspection by exact workspace/parent/code after response loss.

Deliverable — Accessible location archive interactions and correct non-keyed recovery.

### P03-S03-T014 — Location qualification, deferred

[Task definition](P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t014)  
Dependencies — T001–T013.

When enabled, exercise exact scalar/identity/parent and archive rules, full rollback, Starter/Pro final-slot races, bin-create versus parent-archive, plan changes versus create/archive, canonical usage, scoped stock/history reads, and required browser/AT cases. Retain later stock/transit/source integration tests with their actual producers.

Deliverable later — Scoped location/capacity/control/API/UI qualification.

### P03-S03-T015 — Phase records and stock/transfer handoff, deferred

[Task definition](P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t015)  
Dependencies — T001–T014 and applicable S01/S02 phase contributions.

When enabled, reconcile the three sprints and phase records, bind actual assertions/evidence, and hand the exact product/contact/location controls to P04–P09. Keep P04's complete keyed posting/recovery protocol ahead of the first physical posting.

Deliverable later — Reconciled Phase 03 completion and exact downstream handoff.

## 7. Build checks and deferred qualification

### Current development checks

Inspect the current scripts before running commands. The snapshot provides these repository-root entry points.

~~~powershell
pnpm --filter @stockroom/contracts build
pnpm run typecheck
pnpm run build
~~~

Build the contracts before consumers when public schemas change. Use the relevant type/build check for the changed package and fix introduced failures. Reuse valid results for unchanged inputs. A successful build establishes compile/build health for its scope.

### Obligations retained for an explicitly enabled verification pass

The following remain assigned to their existing qualification tasks and future source consumers.

| Owner | Required scenarios |
| --- | --- |
| P03-S01-T012 | Canonical SKU collisions and retained identity; exact quantities/minor units; product admission versus currency edit; unit first-use versus edit; archive predicates and rollback; scoped read/URL/dirty/outcome UI |
| P03-S02-T012 | Both families and allowed duplicate creates; new/existing address assignments; complete replacement, null/omission/default removal; stale/no-op; select/retain snapshots; archive and related-history scope |
| P03-S03-T014 | Starter/Pro final-slot contention; retained location codes and nested parents; bin creation versus parent archive; create/archive versus plan change; distinct bin/warehouse blockers and stock/history reads |
| All implemented routes | Current access, CSRF/origin, wrong-workspace/wrong-parent, strict DTOs, safe errors, method/header rules, and direct demo mutation denial |
| Browser qualification tasks | Actual required list/form/dialog states, keyboard/focus/IME, narrow/desktop/reflow, late results and access retirement, unknown versus accepted refresh failure, and the required browser/AT lanes |
| P04–P09 and later integration | Normal saved source snapshots, first product use, reservations and stock movement, transfer transit, count freshness, and cross-domain archive/admission races |
| P03-S01-T013, P03-S02-T013, P03-S03-T015 | Exact task/AC/VERIFY/evidence/D37/progress/handoff reconciliation after verification is explicitly enabled |

When enabled, use actual manifest commands, meaningful independent assertions, owned synthetic databases, and a replica set for transactional/race claims. Preserve historical failures and distinguish actual browser, component, policy, and native-host evidence.

## 8. Completion and continuation boundary

The immediate application deliverables are working private product, supplier/customer, and warehouse/bin flows, their exact shared contracts, canonical controls, archive/dependency queries, and necessary read composition. Use local task/sprint commits as development slices finish.

Keep qualification-only and records-only tasks visible as deferred under development-first mode. Report implemented behavior and compile health accurately while those obligations remain unresolved. Phase DONE and merge eligibility follow the current repository completion rule and actual owning phase status.

P04 receives product and location selection/eligibility ports. Purchasing receives supplier snapshots and locations. Sales/shipments receive customer/address snapshots. Transfers/counts receive the same location and product controls. Use their later owning phase assignments for implementation of those workflows.

Authoring this file completes the requested Cursor handoff document.

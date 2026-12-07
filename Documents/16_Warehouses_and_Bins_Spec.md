# 16 - Warehouses and Bins Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/16_Warehouses_and_Bins_Spec.md`  
> Status: authored location domain specification; no warehouse/bin implementation or acceptance checks executed.

## 1. Purpose and authority

Define warehouse/bin identity, creation/editing, plan-aware usage, stock browsing, operational selection and safe archival. This specification elaborates **FR-WHS-001 and FR-WHS-002**, UJ-005, AS-009-C03/AS-009-C06, AS-011, AS-012 and AS-017-C04 from the [requirements](02_Features_and_Requirements.md) and [journeys/acceptance specification](10_User_Journeys_and_Acceptance_Criteria.md).

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [documentation index](README.md), [overview](01_Project_Overview.md) and [POC scope](11_POC_Scope_and_Future_Roadmap.md). Preserve the [stack](03_Tech_Stack.md), [source ownership](04_Project_Structure.md), [database architecture](05_Database_Design.md), [API conventions](06_API_Design.md), [client state](07_State_Management_Architecture.md), [UX](08_UI_UX_Guidelines.md) and [system flows](09_System_Architecture_and_Data_Flow.md).

[12_Authentication_Workspace_and_Profile_Spec.md](12_Authentication_Workspace_and_Profile_Spec.md) and [13_Security_Privacy_and_Workspace_Isolation.md](13_Security_Privacy_and_Workspace_Isolation.md) govern trusted access, security and demo isolation. Preserve [14_Product_Catalog_Spec.md](14_Product_Catalog_Spec.md)'s whole-unit/product identity and per-warehouse low-stock rules, and [15_Suppliers_and_Customers_Spec.md](15_Suppliers_and_Customers_Spec.md)'s separation of master records from accepted history.

This file owns location behavior and the location portion of Q-008. [17_Inventory_Balances_Movements_and_Audit_Spec.md](17_Inventory_Balances_Movements_and_Audit_Spec.md) owns stock reads/effects; documents [18](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [19](19_Sales_Orders_and_Reservations_Spec.md), [20](20_Picking_and_Shipment_Confirmation_Spec.md), [21](21_Inter_Warehouse_Transfers_Spec.md) and [22](22_Stock_Counts_and_Adjustments_Spec.md) own dependent workflows. [24_Subscription_Plans_and_Simulated_Billing_Spec.md](24_Subscription_Plans_and_Simulated_Billing_Spec.md) owns plan changes and unfinished-transfer classification under Q-009.

Exact persisted fields/indexes, wire contracts and conditional-write algorithms remain in documents [29](29_Data_Model_Spec.md), [30](30_API_Contract_Spec.md) and [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md). Future links may be absent. This request creates only this specification, without creating locations, stock, code, other documents or progress entries.

## 2. Included scope and selected domain decisions

The configured owner manages warehouses/bins on both Starter and Pro, within current active-warehouse limits. A warehouse groups storage bins in one workspace; a bin belongs permanently to one warehouse. Public demo access is read only over the separate synthetic Pro sample.

This module supplies location master data and read composition, not a balance editor or stock-transfer shortcut. Zones/rack hierarchies, capacity optimization, warehouse staff assignments, barcode hardware, physical maps, separate per-location currencies/timezones and bulk location import/export are not included.

The local **D16** decisions refine existing requirements; they are not new feature IDs, tasks or implementation evidence.

| Decision | Selected first-release rule |
| --- | --- |
| D16-01 | Stable warehouse/bin IDs plus canonical uppercase location codes. Warehouse code is unique per workspace; bin code is unique per workspace/warehouse. |
| D16-02 | Codes, workspace ownership and bin parentage are immutable after creation. Archived codes remain reserved; no hard delete, reparent, unarchive or force-archive action is included. |
| D16-03 | New warehouses/bins are active. A warehouse may initially have no bins; no hidden default bin or opening stock is created. |
| D16-04 | Starter permits at most one active warehouse; Pro permits at most three. Archived warehouses do not consume active capacity; bins do not consume warehouse slots. |
| D16-05 | Archive checks the whole affected location, all products and all applicable open dependencies, independently of visible filters/pages. Zero available alone is insufficient. |
| D16-06 | Warehouse archive additionally requires all its child bins already archived. There is no implicit cascade or bulk child-status update. |
| D16-07 | Bin archive blocks direct bin-dependent work; warehouse-only expected/open work is checked at warehouse scope and does not indiscriminately block every unused bin. |
| D16-08 | Preserve history and durable zero balance identity/revisions. Location create/edit/archive changes no physical quantities, reservations or movements. |
| D16-09 | Plan/usage and location/dependency admission use genuine shared conflict writes and current revision checks, not only previews or snapshot reads. |

No additional bin-count or lifetime historical-warehouse plan cap is selected. Bounded APIs and measured workload requirements still apply; this is not an unlimited capacity claim.

## 3. Warehouse/bin identity and fields

### 3.1 Domain values

The table describes behavior, not a final storage or DTO schema. Documents 29/30 must fix exact names/types, optional/null rules, revisions and field-error codes.

| Concept | Required rule | Editability |
| --- | --- | --- |
| Warehouse identity/workspace | Stable ObjectId-based ID; workspace is server-derived. | Never reassigned or chosen through a client workspace selector. |
| Warehouse code | Required; trim outer whitespace, uppercase ASCII letters, then match `[A-Z0-9][A-Z0-9._-]{0,63}`. | Create only; immutable afterward. |
| Warehouse name | Required plain text, 1-160 Unicode code points after outer trimming/NFC normalization; no invalid Unicode, line breaks or control characters. Preserve meaningful case/internal spacing. | Editable while active. |
| Warehouse description | Optional plain text, 1-500 code points when present, using the same single-field text rules. | Editable/clearable while active. |
| Bin identity/parent | Stable ID plus permanent same-workspace warehouse relationship. | No moving/reassigning a bin to another warehouse. |
| Bin code | Same canonical format/bounds as warehouse code; unique within its parent warehouse. | Create only; immutable afterward. |
| Bin name | Optional plain text, 1-120 code points when present; displayed alongside code, never as its identity. | Editable/clearable while active under an active parent. |
| Bin description | Optional plain text, 1-500 code points when present. | Editable/clearable under the same rule. |
| Active/archive state | Created active, then explicit checked archival. | No arbitrary status patch or disabled warehouse that hides stock. |
| Revision/timestamps/provenance | Public edit revision and UTC create/update/archive actor/time facts as applicable. | Server-controlled; exact eligibility/control fields remain in document 29. |

Use explicit null for a permitted optional scalar clear; omitted edit fields remain unchanged under document 30. Do not store ambiguous whitespace-only values. Reject unsupported plan, stock, reservation, available, ownership, status or posting fields rather than mass-assign a request body.

Codes remain human lookup labels; stable IDs establish relationships. ` a-01 ` canonicalizes to `A-01`; `A 01` or a slash-containing code is invalid. Display the canonical code before create submission. Names may repeat; codes obey their scope-specific uniqueness rule.

### 3.2 Uniqueness, retained codes and parentage

Enforce database uniqueness across active **and archived** records:

- Warehouse: authorized workspace + canonical warehouse code.
- Bin: authorized workspace + warehouse identity + canonical bin code.

Two warehouses may each contain `A-01`; show the warehouse whenever bin context could be ambiguous. The same warehouse code can exist in a foreign workspace without conflict or disclosure. A pre-insert check alone cannot protect concurrent creates; translate the actual unique conflict through document 30.

Do not release/reuse an archived code, rename a code to disguise a new location, or recreate a bin to move its existing balance history. A new physical location needs a distinct identity/code under the permitted create action. Name/description edits affect current master presentation; required historical location snapshots/IDs remain faithful under document 17/29.

## 4. Plan-aware active warehouse capacity

### 4.1 Usage and setup

Active usage counts all active warehouse records in the authorized workspace, including an empty warehouse with no bins/stock. Archived records remain readable but consume no active slot. Bin creation/archive changes no warehouse usage.

| Accepted current plan | Maximum active warehouses | Behavior |
| --- | ---: | --- |
| Starter | 1 | First eligible active warehouse allowed; a second active warehouse is denied through the API. |
| Pro | 3 | Eligible creates up to three; a fourth is denied through the API. |

An unconfigured workspace may have zero warehouses, and a fully cleared eligible last warehouse may be archived. With no active warehouse, show a setup state and require a new eligible warehouse/bin before affected operational actions; never route stock to an implicit location. The limits above are capacity ceilings. The separate downgrade command still requires **exactly one active warehouse**, as selected in the proposal; zero is not an eligible downgrade shortcut.

The initial owner-provisioning command does not implicitly create stock/location records. Document 32 owns explicit coherent sample/setup data, including the separate Surat/Ahmedabad Pro demonstration workspace. Sample usage never counts toward private workspace capacity.

### 4.2 Admission and plan races

Create warehouse under the coordinated workspace plan/usage boundary: read current eligible workspace/plan, check authoritative active usage, genuinely modify the shared control state and create the active warehouse atomically. Recheck after conflicts under document 31. A stale browser plan label or a count read in an otherwise unrelated transaction cannot enforce the limit.

At Starter usage zero, two different-code creates racing for the final slot may accept only one. At Pro usage two, the same rule applies. When racing a downgrade, the accepted result must correspond to one valid ordering; no new second/third active warehouse can bypass a committed Starter plan.

Warehouse archive and plan changes use the same real usage/control boundary so committed usage/blockers reconcile. If an aggregate usage counter is selected in document 29/31, update it transactionally and define reconciliation; do not maintain an unchecked second total. Archive previews and billing usage displays are informational until their action revalidates current state.

No activation endpoint is introduced because reactivation is excluded here. If a later authorized scope adds activation/restoration, it must consume the same capacity and conflict protocol; a direct status patch cannot evade it.

### 4.3 Downgrade and retained locations

Before Pro-to-Starter downgrade, the owner must legitimately clear/archive extra warehouses and resolve all unfinished transfers under documents 21/24. Warehouse archival must not erase an In Transit transfer or treat its zero source balance as completed work.

After valid downgrade, required historical warehouse/bin/transfer/source links remain readable, including archived locations. New transfer/report CSV operations remain Pro-gated, while ordinary inventory/orders/receipts/shipments/counts/reports in the eligible active warehouse remain available on Starter. Current authorized lookup/reconciliation of an accepted operation is distinct from admitting a new gated command.

## 5. Creation and ordinary editing

### 5.1 Create warehouse

1. Resolve current private owner/workspace and authoritative plan/usage.
2. Validate canonical code, name and optional description; show current usage without promising a reserved slot.
3. Accept through the capacity/uniqueness transaction in section 4, or reject without a partial warehouse/control update.
4. Return the committed safe DTO/revision; refresh scoped warehouse lists, operational selectors and workspace/billing usage.

Create no bins, balances, reservations, movements or stock during warehouse creation. Name/code configuration alone does not establish document 12's currency lock or monetary-data blocker.

### 5.2 Create bin

Resolve the active authorized parent warehouse, validate the bin fields, enforce same-parent canonical code uniqueness and create the active bin. The command participates in the parent warehouse eligibility boundary so concurrent parent archive cannot accept an active orphan child.

A workspace at its warehouse cap can still add an eligible bin to its active warehouse. A bin does not create an extra warehouse, reassign existing balances or initialize opening quantity. Missing/foreign/wrong-parent targets follow document 13's scoped lookup policy.

There is no required default bin. Receiving/dispatch/count workflows explicitly select valid locations under their contracts. A new warehouse with no active bins can be configured; a receipt needing destination placement cannot post until valid bin selections exist.

### 5.3 Edit active master data

Allow only current name/description edits with the target's baseline `expectedRevision`. Bin edits also require its active in-scope parent. Codes, parent/workspace and lifecycle remain immutable outside their owning commands.

Save all submitted permitted fields atomically; stale revision, archived state or invalid input rejects the whole change. Advance the appropriate public edit revision on accepted material changes; exact no-op and eligibility-control representation belongs in documents 29/30. Inventory balance mutation revision and public location edit revision are different concepts.

Name edits do not move goods, change balances, reset count snapshots, rewrite recorded document locations or create movements. No optimistic stock/status update is permitted. Archived warehouse/bin details are read only; a renamed current label must not make historical source/destination facts appear to have changed.

## 6. Operational selection and stock browsing

### 6.1 Selection rules

| Workflow | Location requirements |
| --- | --- |
| PO draft/issue | Receiving warehouse is active and in scope; bin selection follows the receiving workflow, not a fabricated default. |
| Partial receipt | Every placement bin is active, belongs to the PO's receiving warehouse and same workspace; parent/linked-product/quantity rules revalidate at posting. |
| SO draft/confirmation | One active fulfillment warehouse; reservations use eligible bins in that warehouse under the owning allocation policy. No split fulfillment is added. |
| Picking/shipment/cancellation | Retain source bin allocations and matching reservations; name/edit/archive cannot silently redirect them. Returning picked goods under cancellation changes no physical balance independently. |
| Transfer | Distinct active source/destination warehouses in scope; source/destination bin allocations match their respective parents. Transit stays outside destination on hand until receipt. |
| Count | Active scoped warehouse/bin and valid product/balance snapshot; changing location requires a deliberate new/reviewed intent under document 22. |

Operational selectors expose active eligible records. Historical filter/detail selectors can expose archived records with clear status. An archived URL/bookmark is a readable history context, not permission to select that location for new work.

If a warehouse selection changes in a form, visibly invalidate incompatible bin selections. Never send hidden bins from the old parent, select a same-code bin in the new warehouse automatically, or trust a client warehouse ID as ownership. Each admission checks the actual ID/parent/workspace relationship.

### 6.2 Warehouse and bin stock views

Warehouse detail shows identity/status, bins, authoritative product/bin stock context and filtered links to inventory/movement history. Bin detail shows its unambiguous parent/code and product stock rows with on hand, reserved and available separately. Product unit labels remain visible; do not sum quantities from unrelated products into one unlabeled stock number.

Stock comes from canonical inventory read services, not embedded arrays or a second location balance store. Aggregate all matching rows server-side under document 17; a page length or visible balance page cannot determine warehouse totals or archive eligibility.

Show incoming purchase and transfer transit at the appropriate warehouse scope only under finalized documents 17/21/23 contracts. They never inflate available destination stock. Do not invent per-bin incoming quantities when the accepted order/transfer has not assigned a bin.

Preserve document 14's low-stock predicate: available `<=` product threshold for each active product/active warehouse, including eligible zero-stock combinations. A bin detail's available quantity is not independently compared to a warehouse-level product threshold. Unexpected archived-bin stock is a reconciliation problem, not a reason to hide it from a total.

Known successful absence of stock can display zero; failed/unavailable reads cannot. Keep loading, empty location, no matching product, stale/refetch-failed and unavailable states distinct. A detail page must not render a failure as cleared stock or an archive-ready result.

History uses stable IDs and required recorded codes/labels/source references; filters retain authorized workspace/parent context. Reading archived locations never materializes new balances or mutates business state. Preserve durable zero balance records and their revisions under document 05, including zero-variance count history without a physical movement.

## 7. Bin archive eligibility

Bin archive is an explicit action with baseline bin revision and owner confirmation identifying warehouse/code. The parent must be active for ordinary location management. No mandatory reason is added, and there is no force archive, delete or implicit goods relocation.

Before acceptance, verify the following across **all products and direct references to this bin**:

- Every on-hand and reserved balance is zero; no unmatched active reservation/allocation remains.
- No nonterminal operation directly names the bin, including source/destination allocations already saved for a draft/unfinished transfer, active pick/reservation work or Draft/Reviewed count.
- No other explicitly persisted pending placement/allocation owned by an included workflow requires the bin. Do not invent a pending-receipt document type just to implement this predicate.
- Concurrent stock/reference admission cannot bypass the shared bin/parent eligibility protocol.

An open PO that names only its receiving warehouse does not by itself block an unused bin. Likewise, a warehouse-level destination not yet assigned a bin must not be treated as referencing every bin. Its future placement still requires an active eligible destination. The whole warehouse retains its own broader blockers in section 8.

Zero **available** is insufficient: on hand 5/reserved 5 still blocks. Sum/count every product; a hidden nonzero product or reservation cannot escape through search/pagination. Inconsistent balances/reservations fail safely rather than being ignored.

Completed movements, posted receipts/shipments/counts, terminal source history and durable zero balance rows do not alone block archive. Retain them and the canonical bin identity/code. Future new selection/posting rejects archived bins; already accepted history remains readable.

The backend rechecks blockers under the actual transaction/control protocol. If admission wins, archive rejects; if archive wins, new dependent work rejects without partial posting. Return bounded safe blocker categories/counts and authorized source links, not raw dependency dumps.

## 8. Warehouse archive eligibility

Warehouse archive requires baseline warehouse revision, deliberate owner confirmation and all conditions below across the entire parent/child scope. An archived-bin filter or an empty visible table is not evidence of eligibility.

| Blocker | Required interpretation |
| --- | --- |
| Active child bins | Every child bin must already be legitimately archived. Show remaining active children; do not cascade their status silently. A warehouse with no child bins may pass this condition. |
| Physical stock/reservations | All bin/product balances are zero and no active unmatched commitment remains, including inconsistent rows beneath archived children. |
| Purchase work | No nonterminal PO, including Draft, Issued or Partially Received/open-remainder work, references this receiving warehouse; no remaining incoming quantity/work requiring it. |
| Sales/fulfillment work | No Draft, Confirmed or Picked/unshipped SO or unresolved related reservation/fulfillment work references it. |
| Transfers | No nonterminal transfer referencing it as source or destination, including Draft and In Transit; zero physical stock after dispatch does not clear the source dependency. |
| Counts/other direct work | No Draft/Reviewed count or other included nonterminal reference depends on this warehouse or any child bin. |
| Consistency/admission | No unresolved relationship/state inconsistency or concurrent child/reference/stock admission can invalidate the accepted predicates. |

Terminal received/shipped/cancelled/closed history does not alone block archive. Exact terminal enum mapping and unfinished-transfer classification belong in documents 18-22/24/29/31. This spec requires preserving Draft/In Transit transfer dependencies; it does not invent a new reversal, transfer cancellation after dispatch or unfinished-state enum.

Resolve blockers through existing legitimate workflows and actual physical-stock handling. Do not patch balances, fabricate a count to clear goods, erase transit, remove draft lines silently or delete history to obtain eligibility. Show useful current blockers and links; no new destructive cleanup endpoint is authorized.

Warehouse archive genuinely modifies the shared workspace usage/control boundary, changes the warehouse state and updates any selected usage representation atomically. Failed validation/transaction leaves usage and status unchanged. Bin archive alone frees no warehouse capacity.

Preserve warehouse and child identities, reserved codes, archive provenance, source/movement references and zero balance revisions. There is no cascade deletion or reparenting. Explicit archived views and historical drilldowns remain available after archive and eligible plan downgrade.

## 9. Concurrency and invariant boundaries

Documents 29/31 must encode the following in actual stored controls and conditional operations. Database snapshot reads do not automatically serialize absence, totals or cross-record eligibility; genuine shared writes are required as already selected in document 05.

| Competing actions | Shared obligation / valid outcome |
| --- | --- |
| Two creates for the final active warehouse slot | Same workspace usage/plan control; at most one accepted new warehouse, no usage drift. |
| Warehouse create/archive versus plan change | Same workspace control and current authoritative usage; one valid ordering consistent with plan limits and downgrade acceptance. |
| Bin create versus parent warehouse archive | Same genuinely modified parent eligibility/control; cannot accept an active child under an archived warehouse. |
| Bin archive versus stock/reservation/count/reference admission | Same bin eligibility boundary plus affected domain/balance controls; one valid ordering with no partial domain effect. |
| Warehouse archive versus bin/archive/dependent admission | Parent eligibility plus affected children/usage/domain controls; no overlooked child/open work or orphan reference. |
| Metadata edit versus edit/archive | Target public revision/state checks; no stale overwrite or post-archive mutation. |
| Duplicate same-code create | Actual scope-specific unique index; one canonical location in that scope. |

Every dependent coordinator must revalidate/touch the required location eligibility inside its transaction when admitting work that can affect archive predicates, not only when a selector first loads. Passing a transaction session through narrow location collaborators is required; no independent nested commit or unguarded fallback save.

Use exact state/revision predicates and inspect modified results. If any line/location fails, roll back the complete multi-line posting. Document 31 owns common write ordering, bounded transaction retry and precise conflict translation so competing warehouse/bin/product controls do not introduce an unreviewed locking service.

Do not equate a location edit revision with a stock balance/count mutation revision or an operation key. A label edit must not reset count freshness; a stock change and return to the same quantity must still be detected under document 22/31.

## 10. Lists, filters and location histories

| Concern | Warehouse list | Bins within a warehouse |
| --- | --- | --- |
| Default scope | Authorized workspace, active records. | Authorized parent warehouse, active bins for ordinary browsing. |
| State filter | Explicit active/archived/all semantics. | Explicit active/archived/all, within the fixed parent; archived-parent history remains read only. |
| Search | Literal substring of canonical code or name. | Literal substring of canonical code or optional name. |
| Sort | Default canonical code ascending; allow code/name ascending or descending, stable code/ID tie-breakers. | Same rule with parent fixed. |
| Search normalization/bounds | Outer trim, NFC, at most 100 Unicode code points; locale-independent lowercase comparison, accent-sensitive. Blank means no search. | Same; no global code-only lookup that discards the parent. |
| Pagination | Existing 1-based `page`, default `pageSize=25`, maximum 100, authorized totals/continuation. | Same; no unbounded bin array embedded in warehouse detail. |

Exact query fields/values and DTOs belong in document 30. Reject unknown filters, malformed identifiers and unsupported sort/operator/regex expressions. Search/status/sort/page state follows document 07's URL ownership; reset page on result-defining changes and preserve meaningful back/forward navigation.

Location identity filters narrow the server-authorized workspace. Parent/child filters must agree; foreign or mismatched warehouse/bin IDs cannot broaden a query. Operational selectors and archived history selectors are distinct uses, not a boolean that grants access.

Stock/movement/detail histories use documents 17/23/30's bounded read contracts and date/observation semantics. Do not promise an unchanged multi-page snapshot during concurrent activity. Counts/usage/archive checks cover all matching authorized records, not displayed page counts.

## 11. API, security and response-loss behavior

Document 30 must enumerate exact methods/paths/DTOs for the existing `/api/v1/warehouses` family and warehouse-scoped bins, plus supported `/api/v1/demo/...` read counterparts. Frontend paths and this inventory are not executable endpoint schemas.

| Capability | Required behavior |
| --- | --- |
| Warehouse/bin list/detail | Safe scoped DTOs, stable parent identity, status/revision and bounded search/pagination. |
| Warehouse create | Eligible owner, CSRF/origin, valid code/name and current transactional capacity/uniqueness enforcement. |
| Bin create | Same protection, active authorized parent and scoped uniqueness/parent eligibility; no new warehouse slot. |
| Ordinary edit | Allowed metadata, baseline revision and active target/parent; no code/parent/status/stock assignment. |
| Archive preview/action | Bounded authorized blocker information; final action revalidates all current predicates/revision/control state. Preview never reserves eligibility. |
| Stock/history context | Compose canonical inventory/domain reads and preserve parent/workspace scope; no balance update API. |
| Demo reads | Fixed synthetic sample binding, safe read projections; recognized mutation attempts deny even with owner cookie/token. |

Preserve document 06's success envelopes, Problem Details, request correlation and no-store policy. Missing/invalid private authentication is `401`; security/demo denial or current plan-capacity denial is `403`; missing/out-of-scope target/parent uses the non-disclosure `404` policy where applicable. Duplicate code, stale revision, archived edit or archive/state blocker is an actionable `409`; invalid fields/filter/schema are `422`. Document 30 owns exact machine codes and safe same-workspace relationship errors.

Every resource/secondary lookup/aggregate must include authorized workspace and correct parent. Never trust body workspace/actor/plan/usage/balance claims, return raw Mongoose/internal controls or disclose a foreign matching code. Both plans permit ordinary in-capacity location/inventory workflows; do not mistakenly Pro-gate bins, counts or readable history.

Public demo browsing shows the separate synthetic Surat/Ahmedabad warehouses, bins and linked transfer/stock history under document 13/25's safe projections. It creates no private session/owner proxy and accepts no location mutation. Private sample cookies or guessed IDs do not alter the public context.

No automatic mutation retry or offline queue is selected for location CRUD. Document 30 must classify create/edit/archive retry/no-op/repeated-action behavior; do not borrow stock posting keys/markers automatically. After a response-lost create, inspect the canonical code under the exact authorized scope and review the existing record before another deliberate action. Existence alone does not prove which request created it; never invent a replacement code to clone a warehouse or consume another slot.

After an uncertain edit/archive, reload authoritative target/revision/status and usage/blockers. A later stale/plan/auth error is not proof that the earlier attempt failed. A known accepted archive with failed view refresh remains accepted; refresh reads rather than replaying destructive-looking UI actions. No location uncertainty may trigger a stock transfer or direct balance correction.

## 12. Screens, forms and cache integration

Use the agreed `/app/warehouses` entry; document [28_Web_Routes_Screens_and_Form_Behavior.md](28_Web_Routes_Screens_and_Form_Behavior.md) owns detail/bin/create/edit route suffixes. Keep location setup reachable from the agreed navigation and operational selection flows without adding a separate unsupported administration module.

Warehouse list/detail shows unambiguous code/name/status, current plan usage and eligible create/edit/archive actions. Bin list/detail keeps the parent visible, distinguishes code from display name and exposes stock/history links. Do not present a name-only or ambiguous `A-01` as a complete location identity.

Forms use React Hook Form/shared Zod contracts and explicit canonical code review on create. Codes/parentage are read only on edit, with the identity reason visible. Save metadata normally; archive has a deliberate confirmation naming the location and retained-history effect. Show active child bins and domain blockers with bounded safe links, not just a generic failure toast.

Expose useful setup states for zero warehouses or a warehouse with no bins. An empty bin list must not masquerade as cleared stock, and an active warehouse still consumes its plan slot while empty. At capacity, explain current usage/plan and the existing billing route; hiding a button is not server enforcement.

Initialize forms from accepted DTO/revision and protect dirty edits from refetch. A stale save preserves input and requires explicit review/reload. Distinguish loading, no matches, no stock, stale background reads, validation/plan/archive rejection, accepted-save/refresh failure and uncertain outcome. Missing stock/usage data is unavailable, never an invented zero or free slot.

After accepted changes, invalidate scoped warehouse/bin lists/details/selectors, affected inventory/product/report/dashboard views and workspace usage/billing blockers as applicable under document 07. Bin archive changes location selection/history scope; warehouse archive also changes active usage. Preserve source-document snapshots and zero balance/count identity; never optimistically clear stock or remove historical references from caches.

Use existing access epochs, private/demo QueryClients, CSRF memory and late-completion guards from documents 07/12/13. No persistent private stock/form cache is added. Follow document 08's keyboard/focus/error/responsive/contrast/reflow requirements with actual browser verification; a long table may need its documented accessible overflow pattern.

## 13. Ownership, persistence and acceptance coverage

### 13.1 Intended module responsibilities

`backend/src/modules/warehouses/` owns both canonical warehouse and bin models, scoped repositories, normalization/mappers, metadata actions and narrow eligibility/archive/usage collaboration. No independent top-level bin module or duplicate balance model is introduced. Inventory, purchasing, sales, transfers, counts and billing retain their own canonical records/read operations.

Shared validated location/query/DTO schemas belong in `packages/contracts/src/`; matching frontend location feature/pages own forms/query keys/reads under document 04. Exact database constraints must include workspace/warehouse code scope, parent integrity, retained codes, active/archive state, edit/eligibility controls and archive provenance. Do not embed an unbounded bin/stock/history array in the warehouse.

The agreed [P03-S03 locations sprint](Implementation/Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md) is a planned execution owner. Plan/posting/archive concurrency and complete operational histories need their later contracts/modules and actual qualification. This link establishes no task count or implementation status.

### 13.2 Required observable assertions

Use the existing acceptance identifiers below. [34_Testing_Strategy_and_Test_Data.md](34_Testing_Strategy_and_Test_Data.md) owns actual fixtures/procedures; [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) binds real task/check/evidence records. No row is passed by authoring this document.

| Existing coverage | Required verification |
| --- | --- |
| FR-WHS-001; AS-017-C04 | Create/edit/browse valid warehouse/bin metadata; zero-bin setup; invalid code/text/privileged fields; immutable codes/parentage; no stock, currency lock or hidden default bin. |
| BR-025; NFR-004; AS-017-C04 | Concurrent same-scope canonical-code creates yield one record; same bin code in two warehouses is valid/distinguishable; foreign/archived code rules and retained identity are enforced. |
| BR-026; AS-011-C01 through AS-011-C05 | Starter one/Pro three active limits, empty warehouses counted, bins not counted, independent sample usage, final-slot concurrency and warehouse create/archive versus plan change. Direct API denial leaves no partial usage/resource. |
| BR-027; AS-012-C01 through AS-012-C06 | Separate/combined warehouse and unfinished-transfer downgrade blockers; legitimate clearing/archive to one active warehouse; zero is not a downgrade shortcut; readable archived/source/transfer history and accepted-result reconciliation after downgrade. |
| FR-WHS-002; BR-001, BR-002; AS-017-C04, AS-017-C06 | Multi-product/bin stock and filtered movement links; on hand/reserved/available distinct, incoming/transit separate, per-warehouse low-stock rule and honest failed-read state. No cross-unit total or page-derived eligibility. |
| BR-020; AS-009-C03 | Independent bin/warehouse blockers: nonzero physical stock including available zero, reservations, drafts/allocations, PO incoming, source/destination transit, open counts and active child bins. Zero balances/history remain after successful archive. |
| BR-024; AS-009-C06 | Real bin-create versus parent-archive, stock/reference admission versus bin/warehouse archive and child-state versus parent archive races. One valid ordering, no active orphan or partial posting. |
| BR-015, BR-018; AS-008-C03 through AS-008-C05; AS-009-C02 | Metadata/archive cannot reset durable balance/count revision or delete/rewrite movements. Zero-variance posted counts/history do not fabricate movements or block archive by history alone. |
| NFR-003; AS-010-C01 through AS-010-C04 | Foreign/wrong-parent warehouse/bin IDs in reads/actions/aggregates/results and demo owner-cookie misuse; no disclosure/mutation or selector-based workspace change. |
| NFR-007, NFR-008; AS-017-C07, AS-017-C08 | Dirty metadata form/refetch/revision conflict, lost create/archive response, accepted-refresh failure, inaccessible usage/stock and late retired-scope responses. No free-slot fabrication or replacement-code clone. |
| NFR-006; AS-017-C09, AS-017-C10 | Keyboard/focus/errors, distinguishable bin labels, accessible blockers/history links, responsive tables, contrast/reflow and supported assistive matrix. |
| NFR-005, NFR-012, NFR-015, NFR-018; AS-016; AS-018-C07 | Isolated real replica-set race evidence, coherent sample warehouse/bin identities and seed rerun preservation, actual traceability and honest missing-check status. |

Use Vitest for suitable canonicalization/validation/policy checks, Supertest for session/CSRF/scoped API/errors, real isolated MongoDB integration for uniqueness/usage/admission races, and Playwright for forms/filters/archive blockers/history/access transitions. Browser-only disabled controls or mocked concurrency cannot establish API/transaction guarantees.

Useful synthetic fixtures include Starter capacity zero/one, Pro usage two/three, `A-01` in two warehouses, a zero-available-but-stocked bin, a hidden second-product balance, an open PO with no bin assignment, source-zero In Transit stock, a Draft/Reviewed count, a fully cleared bin with durable zero/history and a warehouse whose last active child still blocks archival. These are fixture intentions; document 32 owns actual repeatable sample data.

## 14. Remaining contracts and decision handoff

| Existing question/dependency | Established here | Remaining owning work |
| --- | --- | --- |
| Q-001 | Locations constrain eligible bins/warehouse ownership; no allocation algorithm is selected. | Source-bin allocation/review policy in 19/20/21 and exact contracts in 29-31. |
| Q-002, Q-003 | Preserve document 14 low-stock scope and separate incoming/transit; location list/search/status/pagination semantics are selected here. | Exact reconciled stock/history/incoming/transit observations, filters/dates and DTOs in 17/21/23/29/30. |
| Q-005 | Retain durable zero balance/count identity and location binding; metadata/archive cannot reset freshness. | Count snapshot/review/recount schema and actual conditional protocol in 22/29-31. |
| Q-006 | Location CRUD has no assumed stock replay or automatic retry; honest uncertain outcome handling. | Exact action paths, retry/no-op/repeated-archive/result classification in 30; posting result lookup remains 30/31. |
| Q-008 | Bin/warehouse archive blockers, required archived children, retained codes/history and new-selection rules. | Exact dependent lifecycle mappings, provenance/control/index fields and tested admission/archive algorithm in owning domains and 29-31. |
| Q-009 | Current active usage, warehouse limits, exact-one downgrade prerequisite and shared usage/control obligations preserved. | Final unfinished-transfer classification, plan transition protocol/counter reconciliation in 21/24/29-31. |
| Q-010, Q-011 | Required location/stock/UI/plan/race evidence and bounded workload. | Actual browser matrix, index/query/resource budgets, topology and measured qualification in 29/30/34/35. |

Carry these decisions into later owning specifications and execution/traceability records when requested. Missing exact contracts remain dependencies for affected implementation, not permission to patch stock, invent reactivation or waive archive/plan checks. Only this document is authored at this step; existing documents and implementation records remain unchanged.

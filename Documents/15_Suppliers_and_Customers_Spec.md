# 15 - Suppliers and Customers Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/15_Suppliers_and_Customers_Spec.md`  
> Status: authored contact domain specification; no supplier/customer implementation or acceptance checks executed.

## 1. Purpose and authority

Define supplier/customer business records, contact details, addresses, search, linked order/shipment history and safe archival. This document elaborates **FR-CON-001 and FR-CON-002**, UJ-004, AS-009-C05/AS-009-C06 and AS-017-C03 from the [requirements](02_Features_and_Requirements.md) and [journeys/acceptance specification](10_User_Journeys_and_Acceptance_Criteria.md).

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [index](README.md), [overview](01_Project_Overview.md) and [POC scope](11_POC_Scope_and_Future_Roadmap.md). Preserve the selected [stack](03_Tech_Stack.md), [source structure](04_Project_Structure.md), [database architecture](05_Database_Design.md), [API conventions](06_API_Design.md), [client state](07_State_Management_Architecture.md), [UX](08_UI_UX_Guidelines.md) and [system flows](09_System_Architecture_and_Data_Flow.md).

[12_Authentication_Workspace_and_Profile_Spec.md](12_Authentication_Workspace_and_Profile_Spec.md) and [13_Security_Privacy_and_Workspace_Isolation.md](13_Security_Privacy_and_Workspace_Isolation.md) govern private access, CSRF, workspace context, safe projections and public sample privacy. [14_Product_Catalog_Spec.md](14_Product_Catalog_Spec.md) supplies adjacent master-data conventions; its SKU uniqueness, unit rules and physical-stock archive blockers are specific to products and must not be copied onto contacts.

This document owns contact behavior and the contact portion of Q-008. Documents [18](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [19](19_Sales_Orders_and_Reservations_Spec.md) and [20](20_Picking_and_Shipment_Confirmation_Spec.md) own purchase/sales/fulfillment lifecycle and source snapshots. Exact fields/indexes, endpoints/DTOs and concurrency algorithms remain in documents [29](29_Data_Model_Spec.md), [30](30_API_Contract_Spec.md) and [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md).

Linked future files may be absent. This request creates only this file, without creating accounts, business records, sibling specifications, application code or progress entries.

## 2. Included scope and selected decisions

Suppliers and customers are business/contact records maintained by the configured private owner on either Starter or Pro. They consume no owner seats, receive no credentials and have no sessions, workspace membership, invitations, portal access or automatic email/SMS messages.

| Record family | Included responsibility |
| --- | --- |
| Supplier | Business/contact details and addresses; active/archive state; authorized related purchase orders and receipt links through those orders. |
| Customer | Business/contact details and address book, including shipping selection; active/archive state; authorized sales orders and shipment history. |

The POC adds no CRM pipeline, credit limits, balances owed, accounting/payables/receivables ledger, payment terms engine, tax registration/invoicing, carrier validation, geocoding, file attachments, contact import/export or bulk merge. Included operational report CSV remains with document 23.

The **D15** labels below are local domain decisions, not new feature IDs, tasks or completed work.

| Decision | Selected first-release rule |
| --- | --- |
| D15-01 | Suppliers and customers retain separate canonical collections/modules and stable internal IDs. The same business may have a record in each family without shared identity or automatic synchronization. |
| D15-02 | Business name is required; contact name/email/phone and address book are optional until a dependent workflow requires particular data. Names, emails, phones and address text are not unique business keys. |
| D15-03 | Each contact has a bounded embedded address book of up to 10 entries, stable address identities and at most one designated primary address. Customers may additionally designate one default shipping address. |
| D15-04 | Saved order contact/address snapshots do not change automatically when a contact/address/default changes. New selections use current eligible master data; accepted history retains its recorded facts. |
| D15-05 | Active contacts are editable; archive is a checked one-way action that blocks nonterminal dependent work, including drafts, and preserves identity/history. No hard delete, reactivation or merge action is included. |
| D15-06 | Ordinary edits/address changes use a contact revision. Archive and dependent order admission participate in a genuinely modified shared contact eligibility boundary. |
| D15-07 | Contact create/edit/archive changes no stock, reservation, movement, currency lock or order lifecycle. |

These decisions refine unspecified domain choices from earlier documents. Later storage/API/domain contracts must encode them consistently; a phase task cannot silently substitute a generic user-account or party-management subsystem.

## 3. Identity, fields and validation

### 3.1 Business and contact information

This table describes domain values, not final JSON/Mongoose fields. Document 29 owns stored representation/search helpers/control fields; document 30 owns request shapes, omission/null rules and stable errors.

| Concept | Required domain rule | Editability |
| --- | --- | --- |
| Internal identity/workspace | Stable ObjectId-based identity in the supplier or customer family; workspace comes from the server-authorized context. | Never reassigned, selected by a body workspace field or changed into the other record family. |
| Business name | Required plain text, 1-160 Unicode code points after outer trimming and NFC normalization. Preserve case/internal spacing; reject invalid Unicode, line breaks/control characters. | Editable while active. |
| Contact name | Optional plain text, 1-120 code points when present, using the same normalization rules. One principal contact person is sufficient for the POC. | Editable/clearable while active. |
| Email | Optional supported ASCII email address, at most 254 characters; trim outer whitespace, validate the shared syntax contract, lowercase the domain and preserve the local-part spelling. No delivery/ownership verification is implied. | Editable/clearable while active. |
| Phone | Optional display/contact text, 3-40 code points when present, containing a digit and no control characters. Permit ordinary international punctuation, spacing and extensions; do not infer a country code or numeric type. | Editable/clearable while active. |
| Address book/default references | Section 4's bounded entries and valid same-contact pointers. | Editable together as one contact save while active. |
| Status | Create active; archive only through the checked action. Literal stored enum belongs in document 29. | No arbitrary status patch. Archived records are read only. |
| Revision/timestamps/provenance | Public edit revision and server UTC creation/update/archive facts; exact control representation in document 29. | Server-controlled. |

Use explicit null for clearing an optional scalar under document 30's schema; omitted edit fields stay unchanged. A present whitespace-only optional text value must not become an ambiguous stored blank: the form maps a deliberate clear to null, and the server rejects invalid non-null blank input. Required business name can never be cleared.

Contact email is a business communication attribute. Do not reuse the owner-login schema's identity/status/uniqueness assumptions, hash it as a password, create a user from it or treat possession of the email as workspace authorization. Phone/email text is displayed safely and never interpreted as an arbitrary executable URL.

Reject unsupported role/login/password/workspace/plan/balance/tax/accounting fields and raw database updates. Names and address strings are text, not HTML. No save may partially apply valid fields while dropping invalid address rows or privileged changes silently.

### 3.2 Duplicate and family policy

Different local businesses may share a name, person, inbox, phone or address. Permit those values to repeat within a family, across suppliers/customers and across workspaces. Do not introduce a unique-name/email/phone index or block legitimate branches because their contact information matches.

Use stable family-specific IDs in orders, links and selectors. Distinguish same-name records with permitted contact/address context and a safe record reference; selecting the first matching name is not valid identity resolution. Do not automatically merge, overwrite or attach a new record based on email/name matches.

The same business acting as supplier and customer has two independent records. Editing or archiving one does not change the other or its order history. A customer ID cannot be accepted as a PO supplier, nor a supplier ID as an SO customer, even in the same workspace.

Because values are not unique, repeated create requests may create separate records. Disable duplicate UI submission and do not retry create automatically. Response-loss handling in section 10 must not pretend that a name/email lookup proves which request created a record.

## 4. Address book and customer shipping defaults

### 4.1 Address entry model

Use a bounded embedded address book owned by its supplier/customer record; no independent address collection, public address-management API or location service is needed. An empty book is valid for initial contact setup. Each saved entry has a stable server-accepted identity that survives reordering and editing. Array position or display label is not its identity.

| Address concept | Domain validation |
| --- | --- |
| Label | Required plain text, 1-60 code points, e.g. Main office or Dispatch desk; unique after trimmed NFC/lowercase comparison within that contact's current address book. |
| Recipient | Optional plain text, 1-120 code points when present; dependent snapshots can use the contact/business name as their documented fallback. |
| Address line 1 | Required plain text, 1-160 code points. |
| Address line 2 | Optional plain text, 1-160 code points when present. |
| City/locality | Optional plain text, 1-100 code points. Do not force an Indian-only address layout. |
| State/region | Optional plain text, 1-100 code points. |
| Postal code | Optional text, 1-24 code points; preserve letters, spaces and leading zeroes. No numeric coercion or universal postal-pattern assumption. |
| Country | Required uppercase supported ISO 3166-1 alpha-2 code; document 29/30 owns the shared supported-code list. Do not infer from workspace timezone, demo cities or phone text. |

Address text uses the section 3 trimming/NFC/Unicode/control-character rules. Store address lines as separate fields; do not allow HTML or embedded newlines to replace structure. Do not require both city and region where the supported country's address does not use them. This is completeness/shape validation, not postal deliverability or carrier certification.

At most 10 entries are permitted in the entire saved book. Reject duplicate entry IDs, foreign/unknown supplied existing IDs, duplicate normalized labels, invalid defaults or an eleventh entry atomically. A new entry receives a fresh identity under document 29/30; clients cannot reassign an old ID to another contact. Removed entry identities must not be recycled for a new address on that contact.

The primary-address reference is optional but, when present, points to an entry in that same book. A customer's optional default-shipping reference follows the same rule and can equal or differ from the primary reference. Supplier requests cannot set a customer-only shipping-default field. There is no implicit default chosen by array order.

### 4.2 Saving and removing addresses

Treat a supplied address book as a complete bounded replacement under the contact's `expectedRevision`; omission leaves it unchanged, an explicit empty array clears it, and null is invalid for the book. Validate the entire replacement and any affected default references before applying any field changes.

If a save removes an entry referenced by a primary/default pointer, it must explicitly clear or replace that pointer in the same save. Never silently point it to the next row. Retain stable IDs for edited/reordered entries; a label change does not create a new identity. The UI must distinguish local form-row keys from persisted address IDs.

Changing/removing a master address is permitted even when an existing order has a saved snapshot. It changes future selection choices, not the saved order's destination or contact facts. No database cascade, live populated address rendering or bulk order update may overwrite that snapshot.

### 4.3 Selecting a shipping address

When a customer is selected for a new SO draft, show current addresses and the designated default shipping address if one exists. A primary address is not automatically a shipping default. If no default exists, require an explicit address selection before the shipping snapshot is considered ready.

Copy the selected address and relevant reviewed contact facts into the draft intent. The server validates contact ownership/active state, same-contact address identity and reviewed data/version when accepting that selection. A concurrently edited/removed address must not silently change the submitted destination; section 6 defines the conflict behavior.

A customer with no address can exist and be edited, but SO confirmation requires a complete reviewed shipping snapshot containing at least address line 1 and a supported country. Document 19 may allow an incomplete Draft with clear validation, but must reject confirmation until its shipping snapshot is ready. This rule adds no shipment splitting, carrier lookup or ad hoc unvalidated destination path.

Changing the selected customer in a draft must invalidate the prior customer/address/default selection visibly. Never retain another customer's address ID or private contact data as hidden form state. Documents 19/20 own exact order/shipment schemas and review screens consistent with these rules.

## 5. Create, edit and status behavior

### 5.1 Create

Resolve the current eligible owner/workspace, validate the entire selected-family payload and save an active contact with stable identity, revision and timestamps. No prior contact revision is required for a new record. Do not create an owner user, credential, warehouse, order, balance or notification.

A business name alone is sufficient for initial contact setup; empty optional communication fields/book are represented explicitly under the contract. Supplier/customer creation contains no monetary defaults and therefore does not itself establish document 12's currency lock or monetary-data blocker. An actual dependent order follows its own monetary admission rules.

Names that happen to match an archived contact remain permitted under D15-02. The UI may encourage searching existing records but must not auto-reactivate, reuse or merge an archived identity.

### 5.2 Edit

Load the authoritative active contact DTO/revision before initializing the form. Save the permitted business/contact fields, address book/default references and `expectedRevision` as one atomic contact change. Reject invalid fields, stale revision or archived state without partial updates.

Advance the public contact edit revision on accepted material changes. Keep eligibility/control writes distinct where document 29 requires them; an order's admission touch is not a private form's replacement baseline. The client must not expose or send raw database version fields as authority.

On stale `409`, preserve useful user input, show that the server record changed and require deliberate reload/review. A background refetch cannot overwrite dirty input or advance its baseline. A different address default or edited business name cannot overwrite a dirty SO/PO form.

Master contact edits may refresh current contact listings/selectors, but they do not alter business document amounts, quantities, lifecycle, UTC instants, reservations, physical movements or preserved source snapshots. Archived records reject ordinary edits and remain readable with their retained history.

## 6. Order snapshots and concurrent contact changes

### 6.1 Current master versus saved business intent

| Event | Required behavior |
| --- | --- |
| Initial supplier/customer/address selection | Read the active in-scope master record, review relevant values and bind the selected identity/version to the draft intent. |
| First order draft save | Persist the required descriptive/contact/address values as order-owned snapshot data, not only a live pointer. Exact field subset belongs in 18/19/29. |
| Master contact/address/default edit after draft save | Update future master choices only. Existing saved draft snapshots and dirty browser forms stay unchanged. |
| Deliberate refresh/reselection in an editable draft | Owning order workflow explicitly shows/reviews the replacement facts and saves a new order revision; it is not a background cascade. |
| PO issue / SO confirmation | Preserve and freeze the reviewed required supplier/customer/shipping facts under 18/19. SO confirmation requires the complete shipping snapshot above. No last-moment live-default substitution. |
| Receipt / picking / shipment | Follow accepted source identity and frozen facts. Shipment uses the confirmed order's destination snapshot, not the customer's latest default. |
| Contact archive/history browsing | Retain source IDs and recorded facts; show current archived contact separately where useful. Never make required historical links disappear. |

The order's saved snapshot is authoritative for its already reviewed business intent. A later master address removal does not invalidate that saved snapshot by itself; the owner can deliberately retain it while the order's editable/acceptance rules permit. A new selection cannot choose a removed entry. After issue/confirmation, no contact edit can change accepted order/shipment facts through a backdoor.

Only snapshot fields actually needed by the workflow may be copied. Do not duplicate an entire address book, user record or contact security context into every order. Required historical names/addresses cannot be rendered solely by joining the current mutable contact. Exact freeze/snapshot fields must be explicit in documents 18-20/29/30.

### 6.2 Revision and eligibility races

When an action newly selects or deliberately refreshes master contact/address data, validate the reviewed contact revision and same-contact address context. If a concurrent edit wins, reject the stale new selection with `409` and require explicit review; never populate the draft with whatever values happen to be newest.

A previously saved snapshot does not need to be silently refreshed just because the master edit revision advanced. Distinguish admission of a new master selection from later acceptance of an already saved, reviewed snapshot. The latter still checks current contact eligibility and all owning order rules.

Archive and all dependent actions that can admit/retain nonterminal references must participate in a genuinely modified contact eligibility/control boundary under document 31. Initial draft creation, supplier/customer reassignment, PO issue/receiving/closure and SO confirmation/fulfillment/cancellation must preserve the relevant predicates; checking only a selector when the draft was first opened is insufficient.

The owning coordinator passes the same database transaction session to contact collaborators and its own repositories. Do not create nested commits, no-op touch updates, unguarded fallback saves or a snapshot-read-only authorization scheme. Document 29/31 must define actual conditional writes and ordering for edit/selection/archive contention. A rejected multi-line order operation remains all-or-nothing.

## 7. Archive eligibility, blockers and historical access

Archive is an explicit one-way active-to-archived command with `expectedRevision` and a confirmation identifying the contact family/business. It is not a direct status field edit. No mandatory reason is introduced, and there is no force archive, hard delete, merge, identity reassignment or unarchive action in this release.

| Family | Blocks archive | Does not alone block archive |
| --- | --- | --- |
| Supplier | Any nonterminal related PO, including Draft, Issued or Partially Received/open-remainder work; unresolved related receiving work or other inconsistent open dependency. | Completed/cancelled/closed PO and posted receipt history when no related open work remains; stock already received into warehouse inventory. |
| Customer | Any nonterminal related SO, including Draft, Confirmed or Picked/unshipped work; active matching reservations or unresolved related fulfillment dependency. | Shipped/cancelled order and completed shipment history when no active matching commitment/open work remains. |

Evaluate blockers across the entire authorized workspace, not just the visible list page or a selected warehouse. Closed historical quantities and cancelled/released history must not be mistaken for open work. Exact terminal enum mappings belong in the owning purchase/sales specifications and documents 29/31. If dependent state is inconsistent or cannot be verified, fail safely and expose a bounded authorized reconciliation path rather than archive on an assumption.

The contact need not have zero historical purchased/sold units. Supplier archive does not delete received stock or demand that it be sold first; customer archive does not remove fulfilled movement history. Product/location archive rules are different and remain with documents 14/16.

Return safe blocker categories/counts and bounded authorized order links. Let the owner resolve dependencies using the existing permitted order workflow. Do not invent draft deletion, financial settlement, partial sales shipment or posted reversal merely to clear a contact blocker.

If dependent admission wins a race, archive rechecks and rejects without changing contact state. If archive wins, the new dependent action rejects without partial order/stock effects. Use document 31's real shared write protocol; a precheck and independent writes to separate records cannot establish this invariant.

On acceptance, retain identity, business/contact/address data and required archive actor/time provenance. Do not anonymize/delete snapshots as a side effect, detach linked orders or mutate stock. Hide archived contacts from new operational selectors and the default active list, while allowing explicit archived/all views and direct authorized historical detail.

The chosen blockers prevent an ordinary successful archive from leaving an open order referencing that contact. If inconsistent legacy/test data contains such a draft, retain its recorded facts and mark it ineligible for new admission until an owning permitted correction occurs. Never silently substitute a same-name active contact or automatically reactivate the old one.

This resolves Q-008 for suppliers/customers. It does not change document 14's product policy or decide location archival in document 16.

## 8. Lists, search and linked histories

### 8.1 Supplier/customer lists and selectors

Keep separate supplier and customer resource lists under the Contacts navigation group. The default list is active records, with explicit active/archived/all filtering. A new PO/SO selector always offers only the relevant active family within the authorized workspace.

| Concern | Selected behavior |
| --- | --- |
| Search | Optional literal substring in business name, contact name or email; trim/NFC-normalize, at most 100 Unicode code points. Locale-independent lowercase comparison, accent-sensitive; no fuzzy/regex/operator search. Empty after trimming means no search. |
| Phone/address search | No additional search contract is implied; these fields remain viewable in authorized detail. Add neither an unrestricted query nor accidental full-address log exposure. |
| Status | Selected active/archived/all meanings; exact query fields/value encodings belong in document 30. |
| Sort | Business name ascending by default; allow ascending/descending business name with stable internal ID tie-breaker. Duplicate names are valid and remain separate rows. |
| Pagination | Document 06's 1-based `page`, default `pageSize=25`, maximum 100; validate bounds and return authorized counts/continuation metadata. |
| No matches/out-of-range page | Successful empty list with applied scope, distinct from read failure or an inaccessible detail record. |

Apply search/filter/sort/page state through document 07's URL ownership. Reset page to 1 when the result-defining controls/page size change. Browser back/forward restores applied state. Do not show private/demo or differently filtered stale rows as if they match a new query.

Select exact search helpers/indexes in document 29 and measure bounded substring queries on the representative dataset. Names/email are non-unique, so indexes support lookup/order without turning into uniqueness constraints. No unchanged multi-page snapshot during concurrent edits is promised.

### 8.2 Supplier detail and purchase history

Show current supplier business/contact/address/default/status facts with editable controls only while active. Provide a separately paginated purchase history constrained by **authorized workspace + supplier identity**, with document reference, lifecycle, receiving warehouse and relevant dates/progress under document 18's safe DTO.

Link each PO to its authorized detail/receipt history. Retain completed/cancelled/closed history after archive. No global purchase list filtered only in React, lookup by business name or unbounded embedded order array is permitted. A missing history response is an error, not proof that the supplier is unused or archivable.

### 8.3 Customer detail, sales and shipment history

Show current customer business/contact/address/default-shipping/status facts and separate linked sales order and shipment histories. Scope orders by authorized workspace/customer identity; scope shipments through the matching authorized source order/customer relationship. A shipment ID or a client-supplied customer filter alone is not authorization.

Display order/shipment reference, lifecycle, fulfillment warehouse, relevant dates and useful linked source information under documents 19/20. Present recorded destination facts for accepted shipments distinctly from the customer's current master address. Retain history after archive and plan downgrade.

Related histories follow their owning pagination/filter/date/observation contracts, using stable identity tie-breakers and bounded results. Do not introduce financial sales totals, customer receivable balances or supplier payable summaries. Any shown operational counts must come from the full authorized query, not the visible page length.

## 9. API, security and public demo behavior

Document 30 must enumerate exact methods/paths and DTOs under the established `/api/v1/suppliers` and `/api/v1/customers` families, plus explicitly supported sample reads under `/api/v1/demo/...`. This behavior inventory is not a guessed endpoint schema.

| Capability | Required contract behavior |
| --- | --- |
| List/detail | Scoped safe DTOs, applied search/status/sort/pagination, contact revision and relevant address/default state. |
| Create | Eligible owner, CSRF/origin and fully valid selected-family payload; committed active record, no account/order/stock effects. |
| Edit/address replacement | Active record, baseline revision, same-contact stable address IDs and atomic field/default validation. |
| Archive | Baseline revision, checked related work and shared conflict protocol; retained historical identity and safe blockers. |
| Related orders/shipments | Explicit scoped source/parent relationship and the owning domain read contract; no generic arbitrary-collection link query. |
| Demo counterpart | Fixed synthetic sample context, safe projection and supported read behavior; recognized writes deny with `403`, even with private owner cookie/CSRF. |

Preserve document 06's success envelope, Problem Details and no-store transport policy. Missing/invalid private authentication is `401`; security/demo denial is `403`; missing/out-of-scope contact or address-parent lookup follows the non-disclosure `404` policy where applicable. Stale revision, stale reviewed selection, archived edit or archive blocker is an actionable `409`; well-formed invalid field/book/default input is `422`. Document 30 owns exact codes, same-scope relationship classification and bounded error context.

Load references using workspace plus family/identity and validate address parentage. Do not accept browser actor/workspace/role/status claims or raw MongoDB updates/pipelines. Do not return password/session data, internal controls, foreign record names/IDs, raw driver errors or contact lists outside the authorized scope. A contact email or phone is never an access credential.

Public demo uses deliberately synthetic/redacted contact facts and independently allowlisted DTO fields under document 13/25. No real owner/private contact data, live communication channel, private address or copied production dump may appear in demo screens/assets/evidence. Show only fields needed to understand the supported sample workflow, including historical snapshots. No public signup, send-message or portal action is implied.

## 10. Response loss, forms and client state

### 10.1 Save/retry behavior

Disable repeated submission while pending; catalog-style contact create/edit/archive has no automatic mutation retry or offline queue. Do not apply document 13's stock-operation journal to contact CRUD unless an explicit later contract requires it. Document 30 must classify retry/no-op/repeated-archive behavior instead of assuming every POST has durable replay.

After a response-lost create, show an unresolved save and inspect current authorized records through the owning read contract before a deliberate next action. Since name/email/phone matches are non-unique, they cannot conclusively identify the original create. An exact create-request correlation/result mechanism must be specified in document 30 if offered; do not invent it in the UI or claim that a matching row proves acceptance. Keep uncertainty visible rather than automatically create another same-name record.

After a response-lost edit/archive, read the known record's authoritative revision/state and compare the intended outcome before resubmission. A stale-revision failure or unchanged-looking field alone does not prove the earlier attempt failed. A known accepted save followed by a failed refresh remains accepted; offer a read refresh. No contact save uncertainty may trigger an order or stock action automatically.

### 10.2 Screens and interaction

Use the agreed `/app/suppliers` and `/app/customers` entries under Contacts. Document [28_Web_Routes_Screens_and_Form_Behavior.md](28_Web_Routes_Screens_and_Form_Behavior.md) owns detail/create/edit suffixes and navigation. Lists show business name, principal contact, permitted email/phone/status and useful distinguishing context for same-name rows; row actions have accessible family/name labels.

Detail separates current contact fields/address book from related historical documents. Archived detail remains useful and explains the retained read-only state. Forms group business/contact fields and addresses/defaults, mark required/optional fields clearly, preserve postal-code text and explain that saved order destinations do not change with the master address.

Use React Hook Form/shared Zod schemas, stable field-array UI keys distinct from persisted address IDs, inline errors plus a useful summary, and explicit add/remove/default controls. No drag-only reordering or unlabeled icon-only removal. Removing a selected default must prompt explicit replacement/clear before saving; no hidden fallback to row one.

Initialize from the authoritative DTO/revision. Preserve dirty edits during background reads; stale edits require reload/review. Use a deliberate family/business confirmation for archive with visible safe blockers, without a stock-posting review modal for ordinary contact text changes. Follow document 08's keyboard/focus/responsive/contrast/reflow target and supported browser matrix.

TanStack Query owns contact/related-read results. Invalidate scoped contact list/detail/selectors and affected current views after accepted saves/archive. Preserve PO/SO/shipment snapshots and dirty forms; updating a customer default does not change a selected draft address. Do not maintain a second mutable contact/address store in global Context.

Distinguish loading, unavailable/offline, empty book/no history, no search matches, read failure, stale background data, definitive save rejection, accepted-save/refresh-failed and uncertain-save states. Do not invent an empty history to enable archive or a placeholder address to enable order confirmation.

Private/demo transitions, logout and delayed responses follow documents 07/12/13: retire outgoing caches/forms/tokens, guard completions by access epoch and resolve server scope before reuse. No contact/address payload or form cache belongs in localStorage, sessionStorage, auth-change hints or raw diagnostic logs.

## 11. Persistence and module ownership

| Intended owner/location | Responsibility |
| --- | --- |
| `backend/src/modules/suppliers/` | Canonical supplier model, scoped persistence, validation/mappers, edits/archive and narrow purchase-contact eligibility/read operations. |
| `backend/src/modules/customers/` | Canonical customer model/address/default rules, scoped persistence, edits/archive and narrow sales-contact eligibility/read operations. |
| `purchasing/` and `sales/` | Their canonical order/snapshot/history queries, shipment relationship and dependent admission using the caller's transaction. |
| `packages/contracts/src/` | Shared contact/address/query/DTO schemas and inferred public types; no database, auth or secret logic. |
| Matching frontend feature/pages and shared form/table primitives | Typed API/query keys, supplier/customer forms/lists/detail/history and protected edit baselines under document 04. |

Keep separate `suppliers` and `customers` collections as selected in document 05. A genuinely shared pure address/text validator can be reused without creating a new party collection, universal contact controller or cross-family identity. Exact shared exports and feature paths follow document 04.

Document 29 must encode bounded embedded address IDs/default references, optional-field representation, non-unique search indexes, status, edit revisions and eligibility controls. Do not accidentally mark optional email/name as unique or index every address field. Do not embed unbounded PO/SO/shipment history in contacts.

Document 31 must define actual modified conflict targets, conditional writes and ordering for archive versus dependent admission and contact/address edit versus new reviewed selection. Services collaborate through narrow public module operations with the shared transaction session, not sibling internal imports, duplicated dependency scans or nested independent commits.

The agreed [P03-S02 contacts sprint](Implementation/Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md) is a planned execution owner. Purchase/sales/shipment history and final race qualification depend on their owning modules/contracts. No task count, implementation progress or passed check is implied by this link.

## 12. Acceptance coverage and required evidence

These are elaborations under existing identifiers, not replacement scenarios or executed results. [34_Testing_Strategy_and_Test_Data.md](34_Testing_Strategy_and_Test_Data.md) owns exact fixtures/procedures and [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) binds actual tasks/checks/evidence.

| Existing coverage | Required observable assertions |
| --- | --- |
| FR-CON-001, FR-CON-002; AS-017-C03 | Create/edit/find/detail/archive both families; all included business/contact/address/status fields work. No user, membership, credential, stock, currency lock or message is created. |
| UJ-004; NFR-004 | Same-name/email/phone records remain distinct and valid; cross-family identity cannot be substituted. Invalid text/email/phone/privileged fields reject atomically with useful feedback. |
| AS-017-C03, AS-017-C05 | Empty/one/10-address books, eleventh entry, duplicate IDs/labels, wrong-parent IDs, optional fields, text postal codes, defaults and explicit removal/clear. Reordering preserves address identity. |
| BR-006; AS-009-C05 | Save reviewed supplier/customer/address snapshots, then edit/remove/change master defaults. Saved PO/SO/shipment facts remain faithful; new selection uses current data and explicit draft refresh is deliberate. |
| AS-009-C05; AS-017-C05 | Customer without shipping address can be maintained; incomplete shipping snapshot cannot confirm an SO. Shipment uses confirmed destination even after current master/default edits. |
| BR-020; AS-009-C05 | Independent supplier Draft/Issued/Partially Received/open-remainder blockers and customer Draft/Confirmed/Picked/reservation blockers. Cleared contact archives while history and previously received stock remain intact. |
| BR-024; AS-009-C06 | Real archive versus draft/admission/issue/confirm races, and reviewed address selection versus master edit/removal. One valid ordering; no stale substitution or partial order/stock effect. |
| FR-CON-001, FR-CON-002; AS-017-C01, AS-017-C03 | Scoped paginated purchase/sales/shipment history with stable IDs, dates/status/source links; archived historical detail stays reachable. Counts are not calculated from the visible page. |
| NFR-002, NFR-003; AS-010-C01 through AS-010-C04 | Foreign contact/address/order/shipment IDs, guessed selectors, missing security inputs and demo owner-cookie misuse cannot disclose or mutate private/sample records. Public data and snapshots remain synthetic/redacted. |
| NFR-007, NFR-008; AS-017-C07, AS-017-C08 | Dirty address form versus refetch, revision conflict, lost create/edit/archive response, accepted-save/refresh failure and late retired-scope completion. No duplicate automatic create, silent default replacement or fake empty-history archive. |
| NFR-006; AS-017-C09, AS-017-C10 | Keyboard/error/focus behavior, same-name discrimination, address/default controls, long fields, responsive layouts, contrast/reflow and supported assistive matrix. |
| NFR-012, NFR-014, NFR-015, NFR-018; AS-016; AS-018-C07 | Synthetic contact fixtures, normal seed rerun preservation, no private contact payload in logs/assets/evidence, real traceability and accurate PASS/FAIL/NOT RUN records. |

Use Vitest for suitable normalization/address/policy checks, Supertest for scoped API/security/revision outcomes, real isolated MongoDB integration for persistence and contact/archive/order races, and Playwright for forms/default selection/history/access transitions. A selector hidden in React cannot pass direct API or concurrency denial checks.

Useful synthetic cases include two suppliers sharing a business name/email, one business represented in both families, a customer with two different shipping addresses, a saved destination retained after master removal, independent open-order blockers, a cleared contact with completed history, and distinctive foreign/demo records. These are fixture intentions, not real records or a new seed command; document 32 owns the actual repeatable office-accessories dataset.

## 13. Remaining contracts and decision handoff

| Existing question/dependency | Established here | Remaining owning work |
| --- | --- | --- |
| Q-003 | Contact literal search/status/sort semantics and existing page defaults; related history is identity-scoped and bounded. | Exact query DTOs, date/observation rules and measured indexes/history pagination in 18-20/29/30/34. |
| Q-006 | Honest contact CRUD uncertainty; no assumption that non-unique name/email identifies a lost create result. | Exact retry/no-op/repeated-archive classification and any create-result correlation in 30; stock/result recovery remains 30/31. |
| Q-008 | Contact archive blockers, archived read/new-selection behavior, independent identity and preserved snapshots/default/address rules. | Exact lifecycle mappings, snapshot field sets and stored edit/eligibility controls in 18-20/29; tested conflict algorithms in 31. Location policy remains 16. |
| Q-010 | Required address/history/form/privacy and real race checks. | Actual supported-country list/DTO bounds, browser/assistive matrix, dataset/resource budgets and recorded qualification in 29/30/34/35. |
| Q-012 | Contacts remain outside authentication/provisioning; sample contacts are synthetic/read-only. | Exact sample records and public field allowlist in 25/30/32; private redaction and operational retention remain 13/36. |

Carry these decisions into later owning contracts and execution/traceability records when requested. A missing exact schema is a dependency for affected implementation, not permission to create portal accounts, infer live address data or omit required contact/history behavior. Only this specification is authored at this step; existing documents and implementation records remain unchanged.

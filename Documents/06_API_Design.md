# 06 - API Design

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date and technical-source review: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/06_API_Design.md`  
> Status: selected API conventions and responsibility boundaries; no routes, schemas, services or verification evidence implemented.

## 1. Purpose, authority and contract boundaries

This document defines the REST API's versioning, resource/action conventions, access boundaries, transport behavior, validation, errors, pagination, concurrency and retry design. It supports the [Stockroom proposal](../Stockroom_ERP_Project_Proposal.md), [project overview](01_Project_Overview.md) and identified requirements in [02_Features_and_Requirements.md](02_Features_and_Requirements.md).

The selected Express/TypeScript/session stack remains owned by [03_Tech_Stack.md](03_Tech_Stack.md). Package/module layering follows [04_Project_Structure.md](04_Project_Structure.md); persistence and conflict boundaries follow [05_Database_Design.md](05_Database_Design.md). Apply [AGENTS.md](../AGENTS.md) and the [agreed documentation inventory](README.md).

This file selects common conventions. [30_API_Contract_Spec.md](30_API_Contract_Spec.md) must provide the complete endpoint register, exact request/response schemas, error codes/extensions, required headers, permission matrix and examples. [29_Data_Model_Spec.md](29_Data_Model_Spec.md) owns persisted types, revisions and identities; [31_Inventory_Transactions_Concurrency_and_Idempotency.md](31_Inventory_Transactions_Concurrency_and_Idempotency.md) owns executable posting/retry protocols. Module specifications own business behavior. These documents must agree before dependent implementation.

Route-family names and common transport conventions below are selected architecture. Individual action paths illustrate those conventions rather than establish a complete executable endpoint catalog. No application code or related documentation file is created by this request. Other linked specifications remain planned unless independently present.

## 2. API shape, namespaces and versioning

Use an Express JSON REST API behind the same HTTPS origin as the React application. The selected public API root is **`/api/v1`**. Keep the development proxy under `/api` so browser credentials and request behavior follow the same origin model.

| Namespace / context | Responsibility | Access boundary |
| --- | --- | --- |
| `/api/v1/auth/...` | Session/CSRF bootstrap, owner sign-in and sign-out. | Pre-authentication behavior and protected writes follow documents 12/13/30; no public signup. |
| Private resource families under `/api/v1` | Current owner/workspace, master data, orders, stock operations, reports and simulated billing. | Valid owner session and server-derived workspace; applicable plan/state checks. |
| `/api/v1/demo/...` | Supported public sample reads. | Server-bound sample workspace, safe projections and read-only enforcement; never inherits private access from an attached owner cookie. |
| Operational health checks | Minimal liveness/readiness information. | Document 35/36 chooses paths, exposure and payload; no environment dump or administrative operations. |

Frontend routes such as `/app/inventory` and `/demo` are not API endpoints. Likewise, API resource names need not mirror database collection names. Missing `/api/...` routes return API errors, never a successful SPA HTML fallback or redirect to a login page.

Use lowercase kebab-case resource names, plural collection resources and stable identity segments. Current-context exceptions such as `/me` and `/workspace` avoid an owner-controlled workspace selector. IDs in a URL identify records; they do not prove access. Do not expose arbitrary collection names, MongoDB operators or model methods through a generic endpoint.

Keep v1 coherent while the application is authored. Add compatible optional fields/actions with synchronized contracts; changes to field meaning, required inputs, authorization or error semantics require explicit compatibility review. A breaking deployed contract must not be silently changed behind the same version. No second API version or native-client authentication scheme is introduced here.

## 3. Resource families and workflow actions

### 3.1 Capability coverage

Prefixes in this table are relative to `/api/v1`. Document 30 must enumerate actual methods, child/detail paths and schemas against the relevant FR/BR records.

| Family | Required responsibility | Owning module / specification |
| --- | --- | --- |
| `/auth`, `/me`, `/workspace` | Owner access/session context, profile/workspace settings and currency-lock feedback. | `auth/`, `workspaces/`; documents 12/13. |
| `/products` | Catalog list/detail/create/edit/archive, balances and movement links. | `products/`; document 14. |
| `/suppliers`, `/customers` | Contact CRUD/archive and authorized related orders/history. | Respective contact modules; document 15. |
| `/warehouses` and warehouse-scoped bins | Warehouse/bin setup, stock visibility, usage and archive blockers. | `warehouses/`; document 16. |
| `/inventory`, `/movements` | Current balances, applicable incoming/transit information and immutable physical history. | `inventory/`; document 17. |
| `/purchase-orders`, `/receipts` | Draft/issue/cancel/close workflow, partial receiving, receipt queue/detail and PO quantity progress. | `purchasing/`; document 18. |
| `/sales-orders`, `/shipments` | Draft/confirm/cancel workflow, reservations/shortages, pick queues/lists, preparation and full shipment/history. | `sales/`; documents 19/20. |
| `/transfers` | Pro transfer drafts, source allocation, dispatch, in-transit visibility, destination receipt and draft cancellation. | `transfers/`; document 21. |
| `/stock-counts` | Count draft, expected snapshot, variance review, stale-count/floor feedback and posting. | `counts/`; document 22. |
| `/dashboard`, `/reports` | Authorized summaries/drilldowns, included reports and Pro matching-row CSV export. | `dashboard/`, `reports/`; document 23. |
| `/billing` | Simulated plan/usage/benefits, changes and downgrade blockers; no charging. | `billing/` using workspace/usage operations; document 24. |
| `/demo/...` | Explicitly allowed read counterparts of supported operational views. | `demo/` composing existing read services; document 25. |

Opening stock must use the auditable inventory operation through the controlled seed/setup workflow. This design does not create a generic balance-update endpoint or promise an additional public opening-stock form. Document 17/30 must explicitly define any owner HTTP action needed for that requirement.

### 3.2 Method and action conventions

| Method | Stockroom convention |
| --- | --- |
| `GET` / `HEAD` | Read a representation; no business posting or lifecycle change. |
| `POST` | Create a resource or execute an explicit domain command. |
| `PATCH` | Update allowed editable fields under revision/state rules. |
| `DELETE` | Not a shortcut for archive, cancellation or posted-history removal. |

Use action commands for lifecycle changes, for example `POST /purchase-orders/{id}/issue`, `POST /sales-orders/{id}/confirm`, `POST /transfers/{id}/dispatch` or `POST /stock-counts/{id}/post`. Document 30 fixes the full action-path inventory. A `PATCH` with a client-supplied `status`, `onHand`, `reserved` or plan flag must not bypass the corresponding command.

Receipt creation/posting must identify the source PO and stable source lines. Shipment posting must identify the sales order and matching commitments. Transfer dispatch and receipt are separate commands; count review and post are separate state transitions. Archive and cancel are explicit domain actions preserving history. Any draft-deletion capability would require an owning-specification decision; none is assumed here.

Safe/idempotent HTTP method semantics do not make an application `POST` idempotent automatically. Stockroom's posting-key design supplies that protection for the specified commands. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html).

## 4. Session, workspace, demo and plan enforcement

### 4.1 Trusted request context

Private requests resolve a persisted server session, active user/membership and authorized workspace. Treat the resolved actor/workspace/access mode as backend-only context. Reject or ignore unauthorized client attempts to set actor identity, workspace ownership, server-calculated balances, privileged role, posting time or plan eligibility under the exact input contract.

Load referenced records in the same workspace and correct parent/warehouse. Apply that boundary to list/detail, action, aggregate, export and operation-result requests. An ObjectId or Mongoose population result is not authorization. Where a private record is missing or outside the caller's scope, use the same not-found response policy rather than reveal foreign record existence.

The public demo router binds its own sample context, even when the visitor is also signed in privately. It exposes an allowlist of read operations and safe DTOs, never a generic proxy to owner routes. Recognized demo mutation attempts are forbidden before any domain write; unknown routes remain not found. Supplying CSRF tokens, owner cookies or guessed IDs must not convert a demo request into a private mutation.

### 4.2 Cookies and CSRF

Use express-session/connect-mongo with secure HTTP-only cookies and explicit session lifecycle/configuration from documents 12/13. The session identifier is browser transport state, not a response-body bearer credential. Login/logout must establish and destroy the intended session correctly. [Express session documentation](https://expressjs.com/en/resources/middleware/session/).

Use the synchronizer-token design selected in document 03. Reserve `X-CSRF-Token` as the protected-write request header. A pre-authentication bootstrap must support login protection; session/token changes must be handled without silently retrying stock commands as new operations. Exact bootstrap path, regeneration/rotation, expiry and token response fields belong in documents 12/13/30.

CSRF tokens are not sent in URLs or logs. SameSite/Origin checks supplement required token verification; cookie authentication and same-origin hosting alone do not satisfy the write-protection requirement. Security bootstrap may establish session/token state but must not mutate inventory or business documents. [OWASP CSRF guidance](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html).

Use native Fetch with the appropriate session credentials through the single frontend API-client boundary. Keep public/demo and private behavior explicit. The initial deployment does not require permissive cross-origin credential access or a JWT/local-storage token flow.

### 4.3 Entitlements and mutable preconditions

Starter allows one active warehouse and excludes transfer operations/report CSV; Pro allows up to three active warehouses and includes those capabilities. Both permit the other included operations. A downgrade requires one active warehouse and no unfinished transfers, with specific authorized blockers and retained readable history.

Middleware can reject obviously ineligible calls early, but a mutating service must recheck race-sensitive state within the database coordination protocol. Warehouse creation versus downgrade, transfer admission versus downgrade, archive versus dependent admission, and currency edit versus first posting follow document 05's shared conflict boundaries and document 31's exact algorithms.

A billing view or preview is informational; a later change command must re-evaluate current blockers. A completed operation's result lookup/replay is a read of accepted history, distinct from admission of a new gated operation. See section 9 for current authorization and replay rules.

## 5. Request validation and representation rules

Accept JSON request bodies for documented commands/edits and URL query parameters for documented reads. Validate content type, body size, syntax, paths, query values and body fields. Document 30 must fix concrete limits and schemas before implementation; never accept arbitrary JSON filters, dotted database paths, update operators, raw regular expressions or client-selected sort expressions.

| Concern | Convention |
| --- | --- |
| Contracts | Runtime Zod schemas and inferred DTO types from `@stockroom/contracts`; validate again on the server. |
| Identity | Public string form of the selected ObjectId identities; source-line identities are stable, not array indexes. Exact formats belong in documents 29/30. |
| Quantities | Whole units with operation-appropriate sign/range; reject fractional or unsafe arithmetic input. |
| Money | Integer minor units with explicit workspace currency context and checked range/conversion; no implicit floating-point major-unit API. |
| Instants | ISO/RFC 3339-compatible UTC timestamp strings in responses; exact precision belongs in document 30. |
| Calendar dates | Separate date-only values where the domain calls for a date; do not silently interpret them as UTC-midnight instants. |
| Optional edits | Document omission, explicit null and replacement semantics per editable field; never guess whether missing input means clear. |
| Unknown fields/filters | Reject unsupported values/fields under the contract rather than silently run an unfiltered or privileged operation. |
| Derived data | The server calculates availability, open quantities, variance, eligibility and lifecycle outcomes. Client previews are not authoritative. |

State-sensitive checks follow schema validation: referenced resources must exist in scope, be eligible/active as required, and satisfy lifecycle/stock rules. Validate an entire posting intent before accepting partial effects. No multi-line stock action returns a partially successful result when the requirement calls for all-or-nothing behavior.

Map Mongoose/driver values through explicit DTO mappers. Do not serialize raw documents, internal version keys, password hashes, session internals or arbitrary populated references. Public demo DTOs may have a narrower allowlist than private DTOs. Any advertised actions/capabilities are UI hints and must be enforced again when invoked.

## 6. Success responses and HTTP outcomes

### 6.1 JSON envelope

Select a common successful JSON envelope with **`data`** and **`meta`**. A single-resource result uses an object in `data`; a list uses an array. `meta` carries request correlation and the applicable pagination/observation metadata. Document 30 must define exact envelope types and each resource/action DTO in shared contracts; this convention does not supply those missing schemas.

Successful empty lists use an empty array, not a not-found error. A successful stock command returns enough committed source/result identity and updated state to reconcile the action and refresh affected views. Do not mark a response successful before the required transaction commits. A `204` response has no JSON envelope/body.

Reserve `X-Request-ID` for response correlation. Generate a trusted identifier or validate an incoming correlation value; do not treat it as authentication or a posting key. Keep the same request ID in applicable JSON metadata/problem details and redacted server logs. A retried HTTP request can have a different request ID while retaining its original business operation key.

### 6.2 Status mapping

| Status | Stockroom use |
| --- | --- |
| `200` | Successful read, update or command result. |
| `201` | Created resource; include its authorized `Location`. |
| `204` | Successful documented action with no response body. |
| `400` | Malformed request syntax/JSON. |
| `401` | Private authentication missing or invalid. |
| `403` | Forbidden access/action, CSRF failure or plan/demo denial. |
| `404` | Missing or out-of-scope record; unknown route. |
| `405` | Unsupported method on a recognized route; include `Allow`. |
| `409` | Current-state, stock, revision, uniqueness or operation-key conflict. |
| `413` / `415` | Request payload too large / unsupported media type. |
| `422` | Well-formed input violates the declared input rules. |
| `429` | Rate limit; include applicable retry guidance. |
| `500` / `503` | Unexpected failure / temporary unavailability. |

These mappings are application selections using standard HTTP semantics. Exact command/replay statuses and domain codes belong in document 30. Neither a timeout nor a generic error status proves that a posting rolled back. A synchronous POC command is not reported as an accepted asynchronous job unless such a contract is explicitly introduced. [HTTP status semantics](https://www.rfc-editor.org/rfc/rfc9110.html).

## 7. Error format and actionable domain failures

Select RFC 9457 Problem Details with **`Content-Type: application/problem+json`** for API failures. Use the standard `type`, `title`, `status`, `detail` and applicable `instance` members. Define Stockroom extensions for stable machine classification, request correlation, field errors and authorized domain context in document 30. `type` is a URI reference with documented meaning; generic problems can use `about:blank`. Do not invent a domain hostname or assume every type identifier is an implemented help endpoint. [Problem Details specification](https://www.rfc-editor.org/rfc/rfc9457.html).

Problem details are not wrapped in the successful `data` envelope. Clients branch on HTTP status and the documented stable machine code/type, not English message text. The response status and problem `status` must agree. Exact extension names, allowed payloads and code registry are contract work in document 30, not per-controller improvisation.

| Failure family | Required safe client information |
| --- | --- |
| Input validation | Field/line location and a correction message; never echo passwords/tokens. |
| Sales shortage | Authorized product/order-line context with requested/available or shortage information; order remains Draft with no partial reservation. |
| Receipt bounds | Source PO/line context and remaining receivable quantity; no partial posting. |
| Stale edit/count | Identify the affected resource/review as stale and require refresh/review; do not silently overwrite or auto-post a changed variance. |
| Count reservation floor | Authorized blocking-order references and the relevant constraint; leave stock unchanged. |
| Plan limit/downgrade | Current eligibility and specific authorized warehouse/unfinished-transfer blockers without exposing foreign records. |
| Conflicting operation key | State that the key is already bound to a different intent; never return another scope's stored payload/result. |
| Uncertain posting outcome | Correlation/operation lookup guidance where authorized; do not assert noncommit when the result is unknown. |

Document 30 must distinguish these families with explicit machine codes, schemas and assertions. The table is not a final enum or a permission to add arbitrary object dumps under a generic `context` property. Invalid credentials use a safe generic response rather than an account-existence disclosure.

Centralize Express error translation in `backend/src/http/errors/` and the final error middleware. Controllers/services raise typed application failures; database conflicts are translated intentionally; unexpected exceptions return a safe generic problem while redacted logs retain diagnostics. Asynchronous/stream errors need explicit handling and tests, not a default HTML stack trace. [Express error-handling guidance](https://expressjs.com/en/guide/error-handling/).

## 8. Editing, revisions and review-before-posting

Use explicit resource-revision preconditions for mutable edits and state-changing commands where stale intent matters. The selected transport is a body-level **`expectedRevision`** value whose type/resource meaning is fixed in document 30. It is distinct from raw Mongoose `__v`, a count's server-held balance snapshot and the request's idempotency key.

Return the appropriate public revision in editable/actionable resource DTOs. A new resource has no prior revision precondition. If a receipt action depends on a PO revision or shipment depends on an order revision, document 30 must say which source revision is required. Revalidate it with lifecycle, allocation and stock conditions under document 31.

Reject a genuinely stale new intent with a conflict and guide the client to refresh. The client must not automatically replace the expected revision with the newest value and resubmit an irreversible action. A count's expected quantity/revision comes from the trusted snapshot, not user-editable expected-stock fields.

The UI review step is not a stock lock. Availability can change before submission; stock is reserved only when the confirmation transaction succeeds. Downgrade previews and count reviews likewise require current checks at acceptance. A matched committed retry is reconciled before treating its original revision as a new stale action, as described next.

No HTTP ETag/If-Match concurrency convention is selected here. In particular, a document's internal revision is not automatically a strong entity tag for a response containing changing aggregates or permissions. The explicit action-revision contract avoids that ambiguity.

## 9. Idempotency, response loss and retry policy

### 9.1 Operation identity

Reserve **`Idempotency-Key`** as the request header for commands requiring durable posting identity. Document 30 must enumerate those commands and document 31 must define key format/scope, normalized payload identity, revision binding, transaction behavior, lookup and replay output. All stock-posting/commitment actions need the required duplicate-effect protection; other create/edit/plan actions need an explicit retry classification rather than a blanket automatic POST retry.

Keep three identities separate: request ID for one HTTP exchange, operation key for one business intent, and source record identity for a PO/receipt/order/shipment/count. One PO can have several legitimate partial receipts. Equal quantities on the same PO do not prove two requests are the same receipt; issuing a fresh key after a lost response can create a second valid receipt if the remaining quantity allows it.

### 9.2 Server processing order

For a protected command, the architectural order is:

1. Validate transport/schema, authentication, CSRF, authorized workspace and safe key/payload identity. Reject inaccessible targets without leaking foreign operation records.
2. Reconcile an existing accepted operation in that scope. A matching intent returns its committed result under current read authorization; conflicting key reuse fails.
3. For a genuinely new intent, enforce current state/revision, linked-resource, quantity, archive and plan/currency controls within the coordinated transaction.
4. Commit document/stock/reservation/movement/timeline effects and durable accepted-operation linkage together. Return the committed result only after acceptance is established.

Document 31 must specify visibility/retry handling when a competing request is still committing. An operation lookup must never report an abandoned pre-transaction claim as accepted. A remembered response must not bypass current authentication or disclose fields the current caller cannot read.

Accepted-result reconciliation performs no new stock effect. A downgrade can deny a new transfer while allowing the authorized owner to inspect a previously accepted transfer result/history. Do not run the new-operation plan/state/revision rejection first and incorrectly claim that the old committed transfer never happened. Conversely, a key with a different payload is not a read-only replay exception.

Retain stable accepted identities according to document 05; arbitrary TTL removal must not reopen duplicate posting. Exact replay status/metadata, stored result versus current projection, and source/result lookup endpoints belong in documents 30/31. No unauthenticated generic operation-status endpoint is introduced here.

### 9.3 Client behavior

Keep one key and immutable submitted intent until its outcome is known. A network timeout, Fetch abort, browser navigation or `500`/`503` does not cancel a database commit. Reconcile using the authorized lookup/same-key retry contract before offering another posting. Do not silently attach a new key to a library retry or reload loop.

Configure bounded read retries deliberately. Do not blindly retry authentication, validation, forbidden, shortage or stale-revision failures. A corrected, known-rejected intent becomes a new explicit submission with the appropriate current revision and identity; it is not conflicting reuse of an accepted key. Exact retry timing and unsettled-outcome UX belong in documents 07/28/30/31.

## 10. Lists, search, filters, sorting and dates

Select page-based pagination for ordinary operational lists. Use **`page`** starting at 1 and **`pageSize`** with selected default **25** and maximum **100**. Validate positive integers; reject invalid/out-of-range values rather than silently remove a filter or return an unbounded collection. These are request conventions, not a performance/capacity guarantee. Document 30 must carry them into exact schemas; workload qualification belongs in document 34.

Collection metadata must describe the applied page/page size and authorized result totals/continuation state under the exact response schema. Use deterministic ordering with a stable identity tie-breaker. A page beyond current matches returns an empty list, not an inaccessible-resource error. Do not promise an unchanged multi-page snapshot during concurrent writes unless the endpoint actually provides one.

| Filter area | Required convention |
| --- | --- |
| Search | SKU/name and other specified searches have explicit semantics, normalization and bounds; no client-supplied regular-expression execution. |
| Scope | Warehouse/bin/product/contact filters narrow the server-authorized workspace; they never select another workspace. |
| State/type | Allowlisted lifecycle/movement/report values from the relevant contracts; unknown values fail validation. |
| Sort | Allowlisted sort keys/directions mapped to known query/index paths; stable secondary ordering. |
| Time | Instant intervals use inclusive start and exclusive end. Date-only UI filters require documented workspace-timezone conversion rather than a guessed UTC day. |
| Combination | List, summary, drilldown and export use the same documented meaning for equivalent filters. |

Low-stock basis, incoming/transit aggregation, timezone day interpretation and exact query names beyond common pagination remain the owning decisions in documents 17/23/30 under Q-002/Q-003. Do not invent a list's status filter merely from a display label.

## 11. Reports, CSV and observation consistency

Current inventory, low stock, outstanding purchase quantities and movement reports are included on both plans. Pro adds CSV export. Report queries must use canonical server state and preserve warehouse/product/date/type filters as applicable. Dashboard drilldowns must supply the same documented filter meaning.

Select synchronous bounded exports for the POC; no background export queue or artifact service is introduced. Document 23/30 must set row/size/time limits and define a consistent observation procedure before export implementation. Gather/validate a bounded result before sending success/download headers when needed for an all-or-error response; do not hold a stock-posting transaction open while a browser downloads rows.

A valid export includes all matching rows within the accepted limit, not only the visible page. The endpoint must reject an over-limit request with an actionable documented problem rather than truncate silently. Exceeding an export result limit is not the same as an oversized incoming HTTP request body.

Successful CSV uses `text/csv` with documented charset and an attachment disposition with a safe server-chosen filename. It is not wrapped in the JSON envelope. Failures before output use the normal problem format; after streaming has begun, terminate/log the failed transfer and do not append JSON to CSV. The client must not present a failed/partial download as a complete report.

Use csv-stringify and the formula/quoting policy from documents 03/23/34. Recheck plan eligibility at the documented export admission point and never export private records through the demo namespace. Q-007 remains open for whether demo CSV is exposed at all; the sample Pro plan alone does not decide public download access.

## 12. HTTP caching, limits and operational security

Select **`Cache-Control: no-store`** for authentication, private and demo API responses, including errors and CSV. Keep any public static-asset caching separate from API data. Query caching inside the frontend follows document 07 and must be partitioned by access context; an HTTP cache/service worker must not leak a private response into demo browsing.

Set JSON body, URL/filter, line-count, export and request-duration limits in their owning contracts/configuration before release. Use Helmet, configured login/API throttling and trusted-proxy policy from documents 12/13/35. If a request is throttled, return the documented retry guidance; do not treat throttling as evidence that an earlier posting did not commit.

Never log session cookies, CSRF tokens, passwords, full private request bodies or raw operation payloads. Correlate sanitized request metadata and committed operation/document references using the selected logging stack. Clients cannot choose a logged actor or override an access decision through correlation headers.

Errors and health responses must not expose stack traces, connection strings, dependency versions or internal database details. Public CORS behavior is not authorization; the selected same-origin model does not require wildcard credential access. Administrative setup, migration, seed/reset and backup/restore functions stay outside the public API unless separately specified and authorized.

## 13. Implementation placement and contract evolution

Implement transport composition under `backend/src/http/` and each module's public route/controller entry. Controllers call owning operation services, which pass one transaction session through repositories and inventory operations. Shared Zod/DTO schemas live in `packages/contracts/`; frontend calls use `frontend/src/lib/api/` and feature-owned API/query modules. Do not bypass module ownership by wiring HTTP handlers directly to unscoped Mongoose models.

Document 30 must register, for every endpoint: method/path, actor/access mode, eligible plan, lifecycle preconditions, input/query/header schema, revision/idempotency requirements, success/error schemas, side effects, pagination/export behavior and verification assertions. The API register must cover the complete module inventory in section 3 and document 02's screen/workflow requirements.

An API description such as OpenAPI may be added as a generated or checked contract artifact when the actual schema/tooling approach is selected. It must agree with shared schemas and implementation; this document does not introduce an unreviewed generator/package or a second manually competing source of truth. Do not create that artifact during the current one-file request.

Changes to validation, DTO semantics, state transitions, permissions, plan rules or errors must reconcile owning domain/data/API specifications, shared contracts, both consumers and applicable checks. Keep stable requirement IDs and preserve accepted historical operation lookup behavior. Document 37 links actual tasks/checks/evidence; this API design does not create task assignments or completion counts.

## 14. Qualification and remaining decisions

| Design obligation | Required future checks | Requirements/scenarios |
| --- | --- | --- |
| Owner session and protected writes | Valid/invalid login, logout, session status, cookie policy, missing/invalid CSRF and throttling. | FR-ACC-001 through FR-ACC-004; NFR-001, NFR-002; AS-014. |
| Scope and demo separation | Foreign IDs in list/detail/action/aggregate/export/result lookups; logged-in owner cookies cannot elevate demo routes; direct demo writes denied. | FR-DEM-002, FR-DEM-003; BR-024; NFR-003; AS-010. |
| Action/lifecycle correctness | Full receive-to-ship sequence; receipt bounds, shortage rollback, picked cancellation, reservation consumption and transfer/count states. | BR-001 through BR-019; AS-001 through AS-008. |
| Atomicity and concurrent admission | Real replica-set failures/races, including count freshness and workspace currency/plan/archive coordination. | BR-020 through BR-027; NFR-005; AS-004, AS-008, AS-009, AS-011, AS-012, AS-015. |
| Retry/revision interaction | Lost response, duplicate keys, conflicting payloads, same-key stale-original revision, current read authorization and accepted replay after downgrade. | BR-023; AS-005, AS-012. |
| Error/status/representation consistency | JSON successes, bodyless actions, problem responses, field errors, out-of-scope non-disclosure and CSV/error separation. | NFR-004, NFR-007, NFR-010; applicable AS negative paths. |
| Filter/pagination/export correctness | Stable sort, invalid filters rejected, totals/scopes, multiple result pages, bounded complete CSV and formula-safe text. | FR-APP-002, FR-REP-001 through FR-REP-003; AS-013. |
| Usable integration and release behavior | Frontend refresh/review/uncertain-outcome states, no-store responses, API 404 versus SPA fallback, configured HTTPS/proxy and complete traceability. | FR-APP-001, FR-APP-003; NFR-008, NFR-013, NFR-018; AS-017, AS-018. |

These are required future assertions, not executed results. Document 34 owns safe fixtures and test procedures; document 31 owns transaction/retry assertions; the release checklist and document 37 consolidate real evidence. Do not report mock-only stock tests, hypothetical commands or route tables as accepted behavior.

Before dependent implementation, documents 12/13/29-31 must finalize session/CSRF bootstrap and lifecycles, exact resource/error/header schemas, allowed action states, revision binding, operation-key scope/fingerprint/retention, replay/lookup behavior and bounded retries. Documents 17/23/24/25/30 must finalize report metrics, date/query semantics, export bounds, concurrent eligibility and demo download policy. Documents 34/35 must set actual safe targets, limits, browser/workload checks and hosting/proxy configuration.

## Addendum — dashboard trends child path (2026-12-14)

The `/dashboard` family in section 3's resource table additionally includes `GET /dashboard/trends` (and its `/demo/dashboard/trends` read counterpart), an additive read-only child path alongside the existing `/dashboard` summary. It follows this document's existing JSON envelope, no-store, `expensive-read` rate-limit class and pagination/observation conventions; it introduces no new resource family or write method. Exact query/response schema ownership remains document 23's companion addendum and, when updated, document 30.

This file partially resolves Q-003/Q-006/Q-012 by choosing pagination/transport/error and revision/idempotency conventions; it does not claim their remaining exact contracts are settled. It does not choose the allocation algorithm, close Q-007 or change deferred scope. The agreed file inventory and existing documents remain unchanged by authoring this file.

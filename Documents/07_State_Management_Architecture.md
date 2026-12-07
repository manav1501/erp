# 07 - State Management Architecture

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date and technical-source review: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/07_State_Management_Architecture.md`  
> Status: selected client/server state architecture; no providers, queries, forms, storage adapters or verification evidence implemented.

## 1. Purpose and authority

This document assigns ownership of server data, access context, URL filters, form edits, local UI state and posting recovery. Its purpose is to keep Stockroom's operational views coherent without making a browser cache or local calculation authoritative for stock, permissions or posting outcomes.

Follow the [proposal](../Stockroom_ERP_Project_Proposal.md), [overview](01_Project_Overview.md), [requirements](02_Features_and_Requirements.md) and [AGENTS.md](../AGENTS.md). Use the TanStack Query 5, TanStack Table 8, React Hook Form, Zod and React Router stack selected in [03_Tech_Stack.md](03_Tech_Stack.md); package versions are not changed here. Source placement follows [04_Project_Structure.md](04_Project_Structure.md), persisted state follows [05_Database_Design.md](05_Database_Design.md), and transport/revision/retry conventions follow [06_API_Design.md](06_API_Design.md).

Exact DTOs/errors/recovery lookup contracts remain in planned document [30](30_API_Contract_Spec.md); transaction and operation-identity semantics remain in [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md). Detailed screen interactions belong in [28](28_Web_Routes_Screens_and_Form_Behavior.md). Naming a client state or query below does not create a database enum, endpoint or implementation task. This request authors only this file; other linked specifications remain planned unless independently present.

## 2. State ownership

| State category | Owner | Rule |
| --- | --- | --- |
| Balances, reservations, movements, orders, receipts, shipments, transfers and counts | Express services and MongoDB | Server rules and transaction results are authoritative. |
| Catalog, contacts, warehouse configuration, workspace/profile and plan | Backend records/services | The client displays permitted DTOs and submits validated intents. |
| Fetched server representations | TanStack Query | Cache by access scope and query inputs; do not copy records into a second editable global store. |
| Access resolution and transitions | Small application provider/coordinator derived from session/demo bootstrap | Gate queries and retire old access lifetimes; never treat cached roles/plan as permission to write. |
| URL search/filter/sort/page state | React Router search parameters | Canonical shareable navigation state, validated before use. |
| Unsaved form values and field errors | React Hook Form with shared Zod schemas | Separate editable values from the fetched record and captured revision. |
| Drawer/dialog, focus, transient search input and row selection | Component state or a small local reducer | Keep close to its actual consumers. |
| Posting submission/outcome/recovery | Application-lifetime operation coordinator | Preserve one intent/key through response loss; distinguish accepted, rejected and uncertain outcomes. |
| Display-only values | Pure selectors/formatters | Derive from owned state without duplicating mutable records or authoritative stock rules. |
| Credentials/session identifier | Transient login fields, browser cookie mechanism and backend session store | Keep passwords only in the active login form until use, then clear them. Never copy passwords into global state or persistence; session IDs/bearer credentials stay out of application stores. |

React Context can expose access/transition and operation-coordinator interfaces. It is not another cache for every product, order, plan or balance. Do not add Redux, Zustand, a query persistence plugin or an offline synchronization engine for the current POC. Avoid redundant/contradictory state and compute presentation values from their existing owner. [React state-structure guidance](https://react.dev/learn/choosing-the-state-structure).

## 3. Access lifetimes and cache isolation

### 3.1 Scope identity

Every operational query has an explicit scope containing API version, private/demo mode, authorized workspace identity, principal identity where applicable, and a local **access epoch**. The epoch identifies one resolved client access lifetime; it is not a server credential, posting key or persisted resource revision.

Private scope is created only after the server confirms current owner/workspace access. Demo scope is created from the server-bound sample context and remains demo even if the browser carries a private owner cookie. URL warehouse filters cannot select another workspace. Do not enable a business query with guessed, missing or previous bootstrap context.

Use a QueryClient owned by the active access boundary, with distinct private and demo instances and a fresh private instance after a changed login/access lifetime. Do not create clients per feature/render or reuse a retired private client after reauthentication. Bootstrap data is isolated while its context is unresolved; it must not collide with an authenticated operational key.

The access provider derives displayed owner/workspace/plan information from the authoritative bootstrap/workspace queries. It owns transition/epoch control, not a separately mutable copy of those business records. Query keys remain scoped even with separate clients so helpers/tests cannot accidentally cross the boundary.

### 3.2 Transition protocol

On logout, identity/workspace change, confirmed session invalidation or a private/demo boundary transition:

1. Stop admitting new commands from the outgoing context and block its private rendering.
2. Advance the access epoch; cancel outgoing read queries and detach their observers/client.
3. Clear outgoing private query/mutation data, CSRF memory, form drafts, selected rows and record-bearing transient UI state.
4. Preserve only the narrowly scoped unresolved-operation metadata described in section 10; never transfer a pending mutation into the new scope.
5. Resolve the destination context from the server before enabling its queries/actions.

Read query functions pass TanStack's AbortSignal to native Fetch, but cancellation alone is not the privacy boundary. Every completion/cache-write/toast/navigation handler checks the captured scope/epoch before affecting current UI. A late old-scope response or `401` must not repopulate the new cache, sign out a newly authenticated context or display a previous owner's record. [Query cancellation guidance](https://tanstack.com/query/v5/docs/framework/react/guides/query-cancellation).

Aborting a stock request cannot undo a database commit. Retire its UI access while preserving outcome reconciliation under its original identity. Operation handling must survive a route unmount; it cannot depend only on a component callback that disappears when navigation occurs.

### 3.3 Session changes across tabs

Use a same-origin BroadcastChannel for a minimal authentication-change notification. Receiving tabs lock/retire their private state and re-resolve session access; the message does not carry cookies, CSRF tokens, DTOs, operation payloads or authorization claims. Verify supported-browser behavior and define a safe fallback in documents 12/28/34. [Broadcast Channel documentation](https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API).

On focus/reconnect, refresh stale session/access information and relevant queries. A broadcast or browser online flag is a hint, not proof of server permissions. This does not add live inventory synchronization or promise immediate cross-tab stock updates. If logout cannot be confirmed because of a network failure, hide/lock local private data and show the unresolved session state; do not claim server sign-out succeeded or automatically replay other commands.

## 4. Query keys and data boundaries

### 4.1 Key conventions

Keep domain key factories in `frontend/src/features/<domain>/queryKeys.ts`, with shared scope helpers under `lib/query/`. Keys use serializable values and include every input that changes the fetched representation. TanStack Query identifies cached data by query key; key design is therefore part of correctness, not just naming. [Query-key guidance](https://tanstack.com/query/v5/docs/framework/react/guides/query-keys).

Conceptual patterns, not final code or wire schemas:

```text
scope = ["stockroom", "v1", mode, principalScope, workspaceId, accessEpoch]
products list = [...scope, "products", "list", normalizedFilters]
product detail = [...scope, "products", "detail", productId]
inventory = [...scope, "inventory", "balances", normalizedFilters]
sales order = [...scope, "sales", "order", orderId]
sales timeline = [...scope, "sales", "timeline", orderId]
report = [...scope, "reports", reportKind, normalizedFilters]
```

`principalScope` identifies the resolved owner or a public-demo sentinel; it contains no secret. Canonical filters include relevant warehouse/bin/product/contact/state, search, sort, page and page size. Add report date/currency/timezone context where it changes interpretation. Keep keys aligned with actual request inputs, not arbitrary component state.

Normalize equivalent defaults and permitted filter forms consistently before forming both URL requests and keys. Do not lowercase case-sensitive identifiers, discard meaningful zero/false values or sort an ordered input merely to obtain a smaller key. Unknown or invalid filters must not collapse into an unfiltered request.

### 4.2 Cache content

Cache explicit server DTOs and required response metadata. Keep request IDs/observation metadata available where useful without treating a browser fetch timestamp as a warehouse event timestamp. Do not cache raw Mongoose documents or synthesize missing data as zero stock.

Do not duplicate a detail record in mutable Context state and attempt to synchronize it with list/query copies. Feature selectors can derive display views from query data; editing uses a separate form baseline. Stock summaries, plan eligibility and available quantities remain server-provided facts, not values maintained by client reducers.

## 5. Read freshness, retries and network modes

Select these initial operational-query policies explicitly. They are POC defaults to qualify against document 34's workload, not performance guarantees or a promise of real-time data.

| Concern | Selected policy |
| --- | --- |
| Freshness | `staleTime: 0` for operational data; treat cached data as last observed, not admission authority. |
| Inactive retention | `gcTime: 300000` milliseconds for ordinary inactive queries; access retirement clears private data immediately regardless of this timer. |
| Refresh triggers | Refetch stale active data on mount, window focus and reconnect; explicit refresh remains available. |
| Continuous polling | None by default. Add only for a specified view with a measured workload and safe read contract. |
| Read network mode | `online`; show a paused/offline state when a required first read cannot run. |
| Read retries | At most two automatic retries for eligible network/temporary read failures, with bounded delay. Do not retry ordinary authentication/permission/validation/not-found/conflict failures automatically. |
| Mutation retry | `retry: false`; recovery is an explicit operation-coordinator decision, not a generic retry callback. |
| Mutation network mode | `always`, combined with a pre-dispatch connectivity check and no persistence/resume queue, so an action is not silently paused for future automatic submission. |
| Placeholder records | No cross-query placeholder data in the initial baseline; never carry private/demo or differently filtered records into a new key. |

Use bounded exponential delay for eligible reads, initially 1 second then 2 seconds; documented server rate-limit guidance can require waiting instead of an automatic retry. Concrete endpoint deadlines and recovery polling bounds remain in documents 30/31. Authentication/session queries may need stricter policies defined in document 12.

TanStack's freshness/refetch/retention options must be configured deliberately rather than inferred from defaults. [Important defaults](https://tanstack.com/query/v5/docs/framework/react/guides/important-defaults). Its network modes can pause work depending on connectivity; selecting `always` for mutations avoids that scheduler behavior but does not make a network request possible offline. [Network modes](https://tanstack.com/query/v5/docs/framework/react/guides/network-mode), [mutation options](https://tanstack.com/query/v5/docs/framework/react/reference/useMutation).

If the application deliberately refuses to call Fetch before dispatch because it knows it is offline, the intent is locally not sent. Once a request may have reached the server, any connection failure, timeout or abort can leave its outcome unknown. Do not convert uncertainty into definite rejection from `navigator.onLine` or a query-library status. No background synchronization, persisted mutation queue or automatic reconnect posting is selected.

Do not use mutation serialization scopes as a hidden queue for multiple stock intents. The local in-flight guard rejects a second submission for that target/action instead of retaining it for later automatic execution. Recovery of the existing intent is handled separately.

## 6. URL, search and table state

React Router search parameters own applied filters, sort, page and page size. The API defaults from document 06 are page 1, page size 25 and maximum page size 100. Parse/validate URL input through the relevant contract before fetching. Use router navigation APIs; mutating a search-parameter object in memory must not be treated as a navigation update. [React Router search-parameter API](https://reactrouter.com/7.18.7/api/hooks/useSearchParams).

Keep a transient text input separate from applied search so typing can be debounced; submitting search applies it immediately. Debounce duration belongs to the interaction specification. Commit the canonical URL and reset page to 1 when filters, search or page size change. Explicit page navigation and browser back/forward must reconstruct the same applied query. Cancel outgoing debounce work on access changes/unmount.

TanStack Table uses server-driven filtering/sorting/pagination for these lists. Convert its zero-based page index to the API's one-based page exactly once in the table adapter. Pass authorized server row/total information; do not download all records merely to let the table paginate or sort locally. [TanStack Table v8 pagination](https://tanstack.com/table/v8/docs/guide/pagination).

Keep temporary column presentation and row selection local unless a defined preference requires persistence. Selection is scoped to the actual dataset/view; clear or deliberately reconcile it when filters/scope change. A selected row does not make its last displayed revision current. Reports/CSV use the server's matching-row query, not selected/visible table rows.

A warehouse filter narrows the current workspace; it is not a second global workspace selector. Use URL-preserving links for dashboard drilldowns. Never put passwords, CSRF/session/operation keys, full form payloads or contact/address records in URLs.

## 7. Forms, baselines and review

### 7.1 Editable state

Load the permitted resource DTO before initializing an edit form. React Hook Form owns editable fields; capture the corresponding server revision as the edit baseline. Use shared Zod input schemas and explicit transformations for whole-unit quantities, minor-unit money and calendar dates under documents 29/30.

Background refetch must not silently overwrite dirty input or move its baseline revision forward. If the server version changes, show that the form is stale and offer an explicit reload/review path. Reset to accepted server values after a known successful save or an explicit user reload, preserving field/null/omission semantics. React Hook Form caches default values and exposes reset behavior; do not wire every query refresh to an unconditional form reset. [React Hook Form useForm guidance](https://react-hook-form.com/docs/useform).

Keep local field-array row identity separate from stable persisted order-line identity. Draft line insertion/removal/reordering must not accidentally change what a receipt, reservation or shipment refers to. Product defaults can initialize a new draft line; catalog refetch must not rewrite the line's preserved quantity/price snapshots.

Map authorized server field errors to form locations and domain blockers to the review/action area. Unmapped errors remain visible rather than disappearing into a toast. Clear login password input after use and never retain it in a recovery marker.

### 7.2 Review and intent freezing

Review-before-posting presents the current form intent and relevant last-observed server facts. It does not reserve stock or guarantee acceptance. Sales shortages, stale count revisions, plan blockers and linked-resource changes can still be discovered by the server.

On explicit submission, freeze the validated action payload, target/source identities, access scope, `expectedRevision` and operation key. Do not mutate that payload in place while it is submitting or uncertain. CSRF/session transport information is obtained through the access client and is not business intent persisted with the payload.

A dirty form or count review must not auto-adopt a new balance/revision and post without another deliberate review. If an intent is definitively rejected, preserve useful input for correction while refreshing the relevant source facts. If accepted, mark that intent complete even if later view refresh fails.

## 8. Mutation outcome architecture

Use TanStack mutations for request lifecycle integration, with a small operation reducer/coordinator for business outcome and recovery. Query-library `isError` or `isPending` alone cannot express whether the server committed stock. Define the following conceptual UI outcomes independently from database document lifecycles:

| UI outcome | Meaning and allowed behavior |
| --- | --- |
| Editing / reviewing | No frozen request has been dispatched; user can change the intent. |
| Submitting | One frozen intent is in flight; prevent duplicate submission for that target/action locally. |
| Accepted | The contract establishes a committed result; update views/links and never resubmit it as a new action. |
| Rejected | The contract definitively establishes no accepted effect for this intent; permit correction/new submission under its rules. |
| Outcome unknown | A request may have committed but acceptance cannot yet be established; retain identity and prevent a fresh duplicate intent. |
| Reconciling | Use the authorized operation/source lookup or approved same-key replay under documents 30/31. |

Track view refresh separately from business outcome. An accepted receipt with a failed inventory refresh is still accepted: display the posted receipt/result link and a refresh warning. Do not throw an invalidation/refetch failure through the posting path so the UI reports "posting failed" and offers another receipt. Likewise, malformed/unexpected success-response decoding after dispatch can leave the outcome unknown rather than prove rejection.

Operation handling lives above route components and records the outcome before awaiting dependent view refresh. Capture scope/epoch for every callback; write only to the matching live client. Different documents may submit independently; a local per-target duplicate guard is not a cross-tab/database lock or a substitute for server contention handling.

Do not apply optimistic stock, reservation, lifecycle, movement, plan or archive changes. Show in-flight UI state while waiting for the authoritative result. The initial POC also waits for server confirmation for ordinary record edits; it does not require rollback logic for speculative entity updates.

TanStack mutations support success/error callbacks and deliberate retry configuration, but those mechanisms are implementation tools, not business acceptance evidence. [Mutation guidance](https://tanstack.com/query/v5/docs/framework/react/guides/mutations).

## 9. Committed results and cache invalidation

On a valid committed response, update the exact matching detail cache only if the response is a complete compatible DTO and belongs to the current scope. Do not overwrite a full detail with a partial action summary, a newer known revision with an older result, or current-state fields with a historical replay snapshot. Invalidate/refetch where freshness cannot be established safely.

Invalidate related query prefixes within the originating scope. Refetch active affected views; leave inactive matching entries stale for their next use. Keep unrelated filters/scopes intact. The table is the baseline dependency map, not permission to fabricate movements for nonphysical actions.

| Accepted action | Affected cache families |
| --- | --- |
| Product/contact create/edit/archive | Relevant lists/details/selectors; related current catalog/contact views and metrics where affected. Preserve order/shipment historical snapshots. |
| Warehouse/bin change/archive | Location lists/details/selectors, affected inventory/report views, workspace usage/billing blockers. |
| PO draft/issue/cancel/remainder close | PO lists/detail, receiving queue, outstanding purchase report/incoming summaries and relevant dashboard views; no new physical movement solely for issue/closure. |
| Purchase receipt | Source PO, receipt list/detail/queue, affected product/bin balances, inventory and movement reports, dashboard and currency-lock/access settings where applicable. |
| Sales confirm/cancel | Sales detail/list/timeline, reservations, inventory availability/reports, pick queue and dashboard; no physical movement merely for reservation/release. |
| Mark picked | Order detail/timeline and pick/dispatch queues; no optimistic on-hand deduction. |
| Shipment | Order/detail/timeline, shipment and customer history, reservations/balances, movements/reports and dashboard. |
| Transfer draft/cancel | Transfer views and unfinished-transfer/warehouse blockers. |
| Transfer dispatch/receive | Transfer views/transit, affected source/destination inventory, movements/reports/dashboard and plan/archive blockers. |
| Count save/review | Count list/detail and review context; do not post variance into stock caches. |
| Count post | Count views; affected inventory/movements/reports for nonzero variance, plus relevant blockers/settings. Zero variance adds no movement. |
| Simulated plan change | Workspace/access entitlement data, billing/usage/blockers and affected action availability; retain readable history. |
| Workspace timezone/profile/currency change | Workspace/profile data, formatters and queries whose date/currency interpretation actually changes. |

First-posting currency locking can affect settings even when the command is issued from another module. Refresh the authoritative workspace state after applicable accepted operations. Exact invalidation inputs follow the committed source/result DTO and document 31, not guessed product/warehouse IDs.

After a plan change, update displayed eligibility and revalidate relevant commands. A Starter downgrade disables new transfer/export actions but must not hide readable transfer history or prevent authorized reconciliation of an old accepted result. A `403` plan/CSRF error is not automatically a logged-out session.

TanStack provides scoped invalidation and refetch mechanisms; implement this dependency map with feature key factories rather than clearing every query after every edit. [Invalidation after mutations](https://tanstack.com/query/v5/docs/framework/react/guides/invalidations-from-mutations).

## 10. Uncertain outcomes and minimal reload recovery

### 10.1 In-memory intent and recovery marker

The operation coordinator retains the frozen payload in memory while the access lifetime permits it. For stock/commitment commands requiring durable operation keys, record a minimal **tab-scoped recovery marker in sessionStorage before dispatch**. It contains only a versioned marker format, principal/workspace scope identifiers, action/source identity, operation key, submission time and a known result reference when applicable.

Do not store quantities, prices, counted values, contact/address data, response DTOs, full request payloads, passwords, session IDs or CSRF tokens in this marker. The key is an operation identifier, never authorization; every lookup still requires current server access. This is a narrow recovery journal, not persisted QueryClient data or an offline mutation queue.

sessionStorage can survive reload within its tab lifetime and can be unavailable under browser policy. Handle write/parse/version errors. If the marker cannot be safely recorded, do not silently dispatch a stock command with an unreviewed fallback recovery path. Define the visible blocked-state behavior in documents 13/28/34. [sessionStorage documentation](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage).

### 10.2 Reload and identity changes

After reload, resolve current server access before reading/displaying matching markers. Reconcile only for the same authorized principal/workspace. A marker belonging to another context cannot populate its cache, enable a mutation or disclose a result. Treat marker content as untrusted browser input and validate it; it grants no authority.

No full payload is persisted, so reload recovery uses the authorized result/source lookup defined in documents 30/31. Do not reconstruct a replay from freshly edited form values and reuse the old key. Same-key replay is allowed only when the exact original intent is still available and the contract permits it.

Clear ordinary private caches/forms/CSRF on access retirement. Keep unresolved minimal markers scoped and hidden for their original identity until resolved or their tab lifetime ends; document 13 must cover their privacy/retention policy. Resolving an operation may update its minimal marker without exposing a retired scope's DTO or toast in the current UI.

Closing a tab/device loss may lose the client marker. Server accepted-operation/source history remains durable, but this POC does not promise cross-device client-intent recovery. Inspect authorized source/history before another action; never automatically invent a replacement key because browser state is missing.

### 10.3 Reconciliation rules

- A timeout, disconnect, Fetch abort, response decoding failure or generic `500`/`503` after dispatch may be uncertain. Preserve the key and block a fresh duplicate for that unresolved intent.
- A subsequent per-attempt `401`, `403`, validation error or stale revision does not prove an earlier uncertain attempt failed. Reauthenticate/bootstrap as required and resolve the original operation under current authorization.
- A lookup returning no visible result while another request may still be committing is not a definitive no-effect result. Documents 30/31 must define authoritative terminal/no-effect semantics and bounded lookup/retry procedures.
- Distinguish matching accepted replay from conflicting key reuse. Do not change the frozen payload or clear an old marker merely to avoid a conflict.
- Once accepted, preserve its source/result linkage and refresh relevant queries. Once the contract definitively establishes no effect, close that unresolved intent and allow a deliberate new submission as specified.
- After the bounded reconciliation attempt cannot establish an outcome, keep a visible unresolved state with request/operation reference and a safe source/history inspection path. Do not turn an inconclusive result into a success or a fresh automatic posting.

These rules implement BR-023 and the API processing order. An exact recovery lookup contract is a prerequisite for the feature; this document does not invent an endpoint or claim the state machine is implemented.

## 11. Rendering errors, stale data and downloads

| Observation | Required presentation |
| --- | --- |
| Access bootstrap unresolved | Gate private content/actions; do not issue queries with stale scope. |
| Access bootstrap transport/decoding failure | Show connectivity/access recovery; without an authoritative result, do not pretend the user is signed out or switch to demo automatically. |
| Server confirms no valid private session | Retire private state and show the sign-in path; retain only the original-scope unresolved markers under section 10. |
| First query loading | Show the appropriate loading state while an enabled read actually runs. |
| First query paused/offline | Show unavailable/offline state, not an empty result or endless enabled-query spinner. |
| Successful empty result | Show a real empty state with applied filters and permitted next actions. |
| Cached result refetching | Keep only same-key/same-scope last-known data with refresh feedback where needed. |
| Background read error with cached data | Mark data as stale/refresh failed; never claim it is current stock or replace it with zero. |
| Read error without data | Show a recoverable error boundary/panel; do not fabricate a record. |
| Definitive input/domain rejection | Preserve useful edits, map field errors/blockers and require appropriate correction/review. |
| Accepted command, refresh failed | Keep accepted outcome/result link and offer a read refresh. |
| Uncertain command | Disable fresh duplicate intent and expose the recovery path from section 10. |

A disabled TanStack query can be pending without actively fetching; access/readiness gates must distinguish that from a real load. State rendering belongs in shared feedback patterns and feature-specific screens, not a single global boolean for all requests.

Decode JSON success envelopes and Problem Details through the API client, retaining HTTP status, documented machine classification and safe correlation metadata. Do not branch on English message text or expose raw error bodies. A current-scope confirmed session failure retires private access; unrelated historical failures cannot reset a new session.

CSV downloads use a separate request/result path with the same authorized report filters and plan context. Inspect status/content type before treating a response as a file; render problem responses as errors. Do not store CSV blobs in the query cache or sessionStorage, count visible rows as all matching rows, or report partial/failed output as a complete export. Release any temporary object URL when its download lifecycle finishes.

## 12. File placement and integration boundaries

| Location under `frontend/src/` | Responsibility |
| --- | --- |
| `app/providers/` | Access-boundary QueryClient/provider lifecycle and operation-coordinator composition. |
| `lib/api/` | Fetch/AbortSignal, credentials, CSRF memory, response/problem decoding, correlation and contract-defined recovery calls. |
| `lib/query/` | Shared scope/key primitives, QueryClient defaults and guarded cache-write helpers. |
| `features/<domain>/queryKeys.ts` | Domain key factory including scope and actual request filters. |
| `features/<domain>/api.ts` | Typed domain requests using shared contracts and the single API transport. |
| `features/<domain>/queries.ts` | Query/mutation integration and explicit invalidation dependencies. |
| `features/<domain>/forms/` | React Hook Form baselines, field arrays, validation and review interactions. |
| `features/auth/`, `workspace/`, `demo/`, `billing/` | Their domain views/hooks; no duplicated authorization or global entity store. |
| `hooks/` | Genuinely cross-feature browser hooks, including reviewed lifecycle/storage/channel helpers where reused. |
| `components/feedback/` | Loading/empty/error/stale/accepted/uncertain presentation primitives. |

Keep the minimal recovery adapter with its operation coordinator under the provider/API lifecycle boundary; do not scatter browser-storage reads through forms or table cells. Its local marker schema is separate from database operation records and cannot become a parallel business ledger.

Shared contract changes flow through `packages/contracts/` and both consumers. Backend stock/authorization behavior remains in its owning services. Do not solve client synchronization by adding unscoped endpoints, direct database reads, new server state fields or a second state library without the owning specification and authorized scope.

## 13. Qualification and remaining details

| Obligation | Required future check | Requirements/scenarios |
| --- | --- | --- |
| Scoped cache identity | Same record/filter IDs in private and demo never collide; new identity/epoch gets no old data. | NFR-003, NFR-008; AS-010. |
| Safe transitions and late results | Logout/login/mode changes with delayed read/mutation/401 responses cannot refill caches, redirect a new session or show old toasts. | FR-ACC-002, FR-DEM-003; AS-010, AS-014. |
| Form baseline protection | Background refetch does not overwrite dirty lines or silently advance revision; field-array identity and explicit reload/review work. | FR-APP-003; BR-006, BR-015; AS-008, AS-009, AS-017. |
| Server-owned stock | No optimistic reservation/balance/movement is treated as accepted; shortages leave server and client accepted state unchanged. | BR-001, BR-009, BR-021; AS-001, AS-003. |
| Outcome versus refresh | A committed operation with failed refetch stays accepted; malformed/lost response enters recovery rather than offering a fresh duplicate. | BR-023; AS-005. |
| No automatic offline posting | Disconnect before/after dispatch and reconnect never create a paused/queued automatic new mutation; same-key recovery is explicit. | BR-023; NFR-008; AS-005. |
| Reload recovery and storage failure | Minimal marker survives supported reload, contains no payload/secrets, is scope-validated, and unavailable/corrupt storage fails safely. | NFR-003, NFR-014; AS-005, AS-010. |
| Pagination/filter integration | URL back/forward, table index conversion, filter-page reset, invalid input and report/export scope agree. | FR-APP-002, FR-DSH-002, FR-REP-002, FR-REP-003; AS-013. |
| Invalidation coverage | Receipt, reservation/release, picking, shipment, transfer, count, plan and currency changes refresh the affected views without fabricated movement history. | NFR-008; AS-001, AS-006, AS-007, AS-008, AS-012. |
| Plan/history behavior | Downgrade changes action eligibility while retaining readable history and authorized accepted-result reconciliation. | FR-PLN-003, FR-PLN-004; AS-012. |
| Honest UI states and downloads | Initial/offline/empty/background-error states, accepted-refresh-failed, uncertain outcome and CSV problems are distinct and accessible. | NFR-006, NFR-007, NFR-010; AS-013, AS-017. |

These are future assertions, not executed results. Component tests can check reducers/forms/cache behavior; Playwright must exercise actual browser lifecycle, storage, routing and download behavior on the defined matrix. Real backend/replica-set checks remain required for stock and concurrency claims. Document 34 owns fixtures/procedures, and [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) binds actual tasks/checks/evidence.

Documents 12/13 must finalize session/bootstrap, cross-tab and marker-retention policy; documents 28/30/31 must finalize revision/action DTOs, definitive versus uncertain error classifications, recovery lookup/result semantics, retry bounds and detailed interaction states. Documents 17/23/24/25 must finalize metric/date interpretation, eligibility changes and demo export policy. Preserve the unresolved Q items in document 02 until their owning details are actually specified.

This architecture chooses state ownership, query scoping/defaults, non-optimistic mutation behavior and minimal tab-reload recovery. It does not introduce offline business operations, persist private query data, change the selected stack, define missing endpoints or modify any other file in the [agreed documentation tree](README.md).

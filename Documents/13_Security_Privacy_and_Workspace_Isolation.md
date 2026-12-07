# 13 - Security, Privacy and Workspace Isolation

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/13_Security_Privacy_and_Workspace_Isolation.md`  
> Status: authored cross-cutting specification; no security, privacy or isolation checks executed.

## 1. Purpose and authority

Define the security boundaries that every Stockroom module must enforce: trusted access context, workspace-scoped data access, linked-resource integrity, demo restrictions, browser/HTTP protection, private-data handling and safe operational access. These requirements apply to direct API calls and concurrent/retried operations as well as the UI.

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository guidelines](../AGENTS.md), [documentation index](README.md), [requirements](02_Features_and_Requirements.md) and [POC scope](11_POC_Scope_and_Future_Roadmap.md). Preserve the [stack](03_Tech_Stack.md), [source ownership](04_Project_Structure.md), [database design](05_Database_Design.md), [API conventions](06_API_Design.md), [state architecture](07_State_Management_Architecture.md), [UX guidelines](08_UI_UX_Guidelines.md), [system flows](09_System_Architecture_and_Data_Flow.md) and [acceptance criteria](10_User_Journeys_and_Acceptance_Criteria.md).

[12_Authentication_Workspace_and_Profile_Spec.md](12_Authentication_Workspace_and_Profile_Spec.md) owns authentication, provisioning, fixed session deadlines, credential policy, login/bootstrap limits and currency/settings behavior. This document refines its origin, privacy and isolation dependencies without introducing a second authentication policy.

Exact persisted controls and wire contracts remain in [29_Data_Model_Spec.md](29_Data_Model_Spec.md) and [30_API_Contract_Spec.md](30_API_Contract_Spec.md). [31_Inventory_Transactions_Concurrency_and_Idempotency.md](31_Inventory_Transactions_Concurrency_and_Idempotency.md) owns atomic admission, race handling and accepted-operation recovery. Domain specifications define permitted business behavior; plans reference these contracts rather than waive them.

This file is a specification, not an implementation or security certification. Future linked files may be absent. This request creates only this file and does not run provisioning, migrations, tests against real data, deployment or external services.

## 2. Assets, threat model and design decisions

Protect owner credentials/sessions, private workspace/contact/operational data, authoritative stock and reservations, historical snapshots, accepted operation identities, configuration and backups. Public synthetic sample records are intentionally viewable but must remain coherent and unavailable for visitor mutation.

Treat browser inputs, URLs, cookies before verification, headers, stored recovery markers and imported/sample strings as untrusted. A single owner seat reduces role complexity; it does not remove the need for access checks. Synthetic foreign-workspace fixtures establish denial behavior without adding a multi-user onboarding product.

| Threat | Required response |
| --- | --- |
| Guessed or substituted record/operation IDs | Scoped reads/writes and current authorization; no foreign existence/result disclosure. |
| Forged workspace, actor, role, status, plan or stock fields | Strict input allowlists; trusted server-derived context and authoritative calculations. |
| Cross-site writes or session fixation/replay | Document 12 session lifecycle, CSRF plus origin/fetch checks, cookie and expiry enforcement. |
| Demo route/cookie confusion | Independent server-bound sample read context; no owner proxy or visitor write path. |
| Injection through strings, filters, exports or logs | Typed schemas, constrained queries, text rendering, safe CSV and log serialization. |
| Stale permissions, plan/currency/archive races or duplicate commands | Current checks plus shared transactional conflict controls and durable operation identity. |
| Late browser completions or restored cached screens | Access epochs, retired caches/forms, private rendering gates and scoped recovery. |
| Secret/private-data leakage through diagnostics, assets or backups | Explicit projections, redaction, safe artifact placement and controlled operations. |
| Resource exhaustion | Defined request/query/export limits, throttling and measured concurrency bounds. |

The local **D13** decisions below refine existing requirements; they are not additional feature IDs or tasks.

| Decision | Selected rule |
| --- | --- |
| D13-01 | Deny by default; services/repositories require a trusted private or constrained demo context. |
| D13-02 | Demo binding is explicit, validated and distinct from the configured private workspace; failure never falls back to private data. |
| D13-03 | Protected writes require the session token and exact configured origin verification; same-site sibling origins are untrusted. |
| D13-04 | Security bootstrap is a restricted same-origin security read, with no business/account provisioning effect. |
| D13-05 | Public/sample DTOs use independent field allowlists; private DTOs also exclude security internals. |
| D13-06 | No persistent private response/form cache or offline command queue; retain only the limited recovery journal and auth-change hint permitted below. |
| D13-07 | No automatic TTL of business history or accepted operation identities; session/log/backup retention is separate. |
| D13-08 | Production browser policy uses explicit security headers and same-origin resources; actual delivery must be verified at the edge. |

The deny-by-default and per-request principles are supported by [OWASP authorization guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html). The application controls below are Stockroom design requirements, not proof that a library implements authorization automatically.

## 3. Trust boundaries and allowed capabilities

### 3.1 Context construction

Only backend composition/authentication code constructs trusted request context. A browser-visible context DTO, TypeScript cast, hidden field, ObjectId or local access epoch cannot establish authorization.

| Context | Source of authority | Allowed scope |
| --- | --- | --- |
| Anonymous/public | Explicit public route classification. | Landing/static content and permitted security bootstrap; no private business access. |
| Private owner | Verified persisted session, fixed deadline/invalidation version, current eligible owner/membership/workspace under document 12. | That one workspace's included reads/actions, subject to current domain/plan/state rules. |
| Public demo | Server configuration binding to the validated synthetic sample workspace. | Allowlisted read operations/projections only, regardless of an attached private owner cookie. |
| Operator command | Explicit validated environment/target and command authorization. | Only the requested provisioning/seed/migration/recovery procedure; not a reusable public HTTP privilege. |

Backend context carries the needed trusted actor/workspace/access-mode facts, not a general client-controlled bag of claims. Demo access must remain distinguishable from an owner context throughout service composition. Reusing a read service does not permit calling its mutation counterpart.

Do not supply a global default workspace, infer ownership from the first database record, accept a client mode switch, or use an optional scope parameter whose omission means unrestricted access. Repository/service entry points must make the required scope explicit. Operator-wide data access must stay in controlled scripts, outside ordinary request helpers.

### 3.2 Capability boundary

| Capability | Private eligible owner | Public demo visitor |
| --- | --- | --- |
| Included business lists/details/search/dashboard/reports | Authorized workspace only. | Explicitly supported sample-only counterparts. |
| Master/draft edits, posting/cancel/archive/count/plan actions | Current role, plan, state, links and stock controls required. | Forbidden; no simulated accepted mutation in browser state. |
| Profile/workspace/account context | Safe current private information; editable subset from document 12. | No private profile, credentials, membership or account context. Sample display settings only if explicitly allowed by document 25/30. |
| Transfer operations and report CSV | Pro admission rules; Starter denial and retained readable history. | Transfers/history may be browsed read-only; public CSV remains Q-007. |
| Operation result/history lookup | Current scoped read authorization; key alone grants nothing. | No private result lookup. Any public sample history uses its separate read allowlist. |
| Provision/reset/migrate/backup/restore | No ordinary application endpoint. | No endpoint or privilege. |

Access to a record and eligibility to perform a new action are distinct. A downgrade must not hide required transfer history. Conversely, readable historical records do not authorize repeating their posting.

## 4. Workspace and linked-resource enforcement

### 4.1 Every query and effect is scoped

Load ordinary business resources using the authorized workspace together with the validated resource identity. A conceptual repository predicate is `authorized workspace AND requested record`; exact persisted field names belong in document 29. Loading by ID alone and checking only the UI route is insufficient.

Apply the same boundary to list rows, detail fields, counts/totals, existence checks, distinct/filter options, dashboard summaries, reports, CSV, populated references, history, pagination metadata and operation-result reads. Do not calculate totals across all workspaces and filter only returned rows.

Every aggregation entry point and join/lookup must preserve authorized workspace and the intended parent relationship. Client-supplied pipelines, collection names, lookup definitions, MongoDB operators and raw regular expressions are not supported. Framework population, schema references and unguessable-looking IDs do not prove access.

Writes use scoped filters too. Validate all requested records/lines before committing a batch; do not silently skip foreign lines and report partial success. Upserts must not create records under a client-supplied workspace or reuse a foreign parent. Uniqueness checks and conflict errors must respect the intended workspace-specific key scope.

### 4.2 Relationship checks

| Operation | Required trusted relationship/eligibility checks |
| --- | --- |
| Product/contact/order edits | Target and referenced supplier/customer/product belong to the authorized workspace; archive/in-use rules apply. |
| Warehouse/bin action | Bin belongs to its stated warehouse, both within scope; state, stock/open-operation and plan constraints apply. |
| Purchase receipt | PO/source line is in scope; receiving bins belong to that PO's warehouse and are eligible; receipt quantity bounds remain atomic. |
| Sales confirmation/picking/shipment/cancellation | Source order/lines, reservations, products and bins belong to the same workspace and fulfillment warehouse; matching commitments and lifecycle rules apply. |
| Transfer draft/dispatch/receipt | Both distinct warehouses are in scope; source/destination bins match their respective parents; current Pro/state/allocation rules apply. |
| Count review/post | Count/bin/product and durable balance identity/revision match; reservation-floor blockers expose only authorized order references. |
| Report/export/drilldown | Warehouse/bin/product/contact/date filters are validated in scope; aggregation and secondary links preserve it. |
| Accepted-operation lookup/replay | Current principal/workspace/action/source binding and allowed result projection; no global search by operation key. |

Schema-valid references may still be unauthorized or belong to the wrong parent. Return no foreign record details in an error. Exact authorized same-workspace relationship-error codes belong in document 30; do not expose the foreign record first to explain the mismatch.

### 4.3 Authorization order and mutable facts

For private requests, resolve current authentication/workspace before producing business results. Validate transport/input and required CSRF/origin protection, then scope the target and references. Missing/out-of-scope resources use the same `404` non-disclosure family when an authenticated lookup is applicable. Missing/invalid private authentication remains `401`, with document 12's generic status behavior.

For accepted command reconciliation, preserve document 06's order: current access/security and safe operation identity, then scoped matching accepted result, then new-command admission only when no accepted result applies. A previously accepted transfer result can be readable after downgrade; a conflicting payload or foreign key cannot use that exception.

For genuinely new commands, recheck race-sensitive plan, workspace currency, archive, revision, link/state and quantity facts within document 31's coordinated transaction protocol. A middleware precheck, stale token claim or snapshot read alone cannot protect predicates while competing requests write different documents. Document 12's currency/data guard applies to monetary product/draft admission as well as posting.

Logout/status changes stop new eligible request admission under the session contract. Do not claim that logout cancels an already admitted/committed operation. Resolve its result with current authorization; an auth/CSRF failure on a later attempt is not proof that an earlier uncertain attempt had no effect.

## 5. Public demo isolation and safe presentation

### 5.1 Binding and routing

Resolve demo access from one explicit server-side sample binding established by document 32. Validate that it identifies an eligible synthetic sample workspace and differs from the designated private workspace. Missing, ambiguous, disabled or invalid binding makes demo business access unavailable; never select the first workspace or fall back to private data.

Mount `/api/v1/demo/...` as a constrained read router with explicit supported operations and DTO mappers. It must not dynamically proxy arbitrary private URLs/controllers, create an owner session, or trust body/query selectors to choose workspace/actor/mode. It need not initialize or refresh a private session. Existing private cookies must neither elevate demo access nor be destroyed merely by browsing demo.

Recognized demo mutation attempts, including create/edit/post/cancel/archive/plan actions through POST/PUT/PATCH/DELETE, return `403` before business writes, regardless of owner cookie or CSRF token. Unknown routes remain `404`; other unsupported methods follow the API contract. Infrastructure request counters/security diagnostics may change, but sample/private business records, credentials and accepted-operation records must not.

Reject unexpected selector/filter fields under document 30's schemas rather than silently choosing a broader request. Demo responses retain demo identity even when the same browser is signed in privately. A failed private bootstrap cannot be reinterpreted as demo success.

### 5.2 Field-level public boundary

| Data | Public sample policy |
| --- | --- |
| Product/warehouse/bin/order/stock information | Permit only fields required for supported sample workflows, using coherent synthetic records and sample-only references. |
| Contacts/addresses/tracking/notes | Use deliberately synthetic, non-sensitive display values and safe projections; no copied private contacts, real contact channels or accidentally live tracking URLs. |
| Actor/history information | Synthetic display aliases sufficient to understand the sample event; no private owner email, user security record or session linkage. |
| Workspace settings | Only sample name/timezone/currency/plan information needed by the public experience; no owner provisioning/account controls. |
| Security/infrastructure fields | Always exclude password hashes, session/CSRF state, invalidation versions, configuration/secrets, internal diagnostics and private workspace identifiers. |
| Stored operation payload/result internals | Exclude; present only explicitly supported safe sample source/history facts. |

Use positive field allowlists and explicit mapping, not raw Mongoose serialization followed by a few deletions. Synthetic data does not make every field safe to publish. Public filenames, asset metadata, WebP screenshots and accessible alternatives must also contain only approved synthetic content.

Sample products, Surat/Ahmedabad warehouses, orders/transfers and balances must remain consistent; hiding private fields does not authorize fabricating a stock outcome. Keep the persistent read-only/sample indicator required by document 25 and document 08.

Q-007 remains unresolved: the Pro sample label does not authorize public CSV. Documents [23](23_Dashboard_Reports_and_CSV_Export_Spec.md), [25](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) and 30 must choose a bounded sample-only public export or no public export before qualifying that branch. Private owner Pro CSV remains required either way.

## 6. Session, CSRF, origin and proxy protection

### 6.1 Preserve the authentication contract

Use document 12's persisted express-session/connect-mongo design, Argon2id credentials, session regeneration, invalidation-version checks and fixed deadlines: 10 minutes for anonymous security state and 8 hours after successful login for authenticated state. No activity-based sliding extension, bearer-token storage or extra login flow is introduced here.

Production uses `__Host-stockroom.sid` with Secure, HttpOnly, SameSite=Lax, Path=/ and no Domain; the explicit loopback development exception remains document 12's. Validate absolute expiry even before TTL cleanup. Protect signing secrets, wait for session persistence/destruction before success, and verify that parallel requests cannot resurrect a destroyed session.

Every protected write, including login/logout/settings, requires the session-bound `X-CSRF-Token`. Session regeneration creates a new token; bootstrap does not rotate a valid token per read. Tokens remain in client memory and must never enter URLs, recovery markers, logs or durable browser storage.

### 6.2 Exact-origin write policy

Document 35 must provide the exact external application origin as validated configuration. Compare parsed origins by scheme, host and effective port; reject malformed/multiple values, suffix matches and wildcard trust. Do not derive the trusted value from a supplied Host or forwarded header.

For protected browser writes:

1. If Origin is present, require exactly the configured origin. A `null`, malformed or different Origin fails; do not rescue it using Referer.
2. If Origin is absent, require a valid Referer whose parsed origin matches exactly. Absent/unverifiable Origin and Referer fail with `403`.
3. If `Sec-Fetch-Site` is present, require `same-origin`; reject cross-site, same-site sibling and inconsistent/unsupported values for these writes. If absent, use the verified origin fallback plus required CSRF token.
4. Validate the synchronizer token and documented content type/schema before invoking the write service. Origin/fetch headers never substitute for token verification or authentication.

Same-site sibling applications are not trusted merely because the browser may send a cookie. These are browser request defenses, not proof against a non-browser client forging headers; the latter still needs valid session/token authorization. Supertest/non-browser checks must supply realistic origin/security inputs without disabling production middleware.

The distinction between same-origin and same-site and the token/Fetch Metadata mechanisms are supported by [OWASP CSRF guidance](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html). The strict admission choices above are Stockroom policy.

### 6.3 Security bootstrap read

The explicit security bootstrap is an exception that may create anonymous session/token state on a documented read; it performs no business mutation or provisioning. Apply document 12's bootstrap throttle before allocating session state.

When Fetch Metadata is present, require `Sec-Fetch-Site: same-origin`, `Sec-Fetch-Mode: cors` or `same-origin`, and `Sec-Fetch-Dest: empty` for the API fetch. Reject a cross-site/same-site/navigation or embedded-resource attempt to initialize security state. Also reject any supplied Origin that differs from the configured origin. When Fetch Metadata is absent, require an exact verified Origin or Referer as above. Requests with no usable browser-origin evidence are denied; a typed address-bar request need not bootstrap a session.

Return the token only in the no-store JSON bootstrap response, with no JSONP, permissive CORS or HTML embedding path. A valid bootstrap token alone grants no private access. Normal supported public demo reads do not require an owner CSRF bootstrap.

### 6.4 HTTPS, CORS and trusted proxy

Serve built frontend and API behind one HTTPS origin. The development server must proxy API traffic under the documented local arrangement rather than normalize production to permissive cross-origin cookies. Do not emit wildcard/reflected credential CORS grants; no external browser API consumer is selected.

The actual edge must normalize/overwrite forwarding headers, preserve required security responses and limit direct upstream exposure. Configure Express trust only for the verified proxy topology; unrestricted `trust proxy` or guessed hop counts are not acceptable. Test client-IP resolution and HTTPS detection against the [Express proxy guidance](https://expressjs.com/en/guide/behind-proxies/), including spoofed forwarding inputs and alternate ingress paths.

Redirect supported HTTP page traffic to the configured HTTPS site at the edge. Do not rely on redirects to protect credentials already sent over HTTP, and do not forward state-changing API traffic to an attacker-chosen Host. Host validation, upstream access and TLS settings are document 35's actual deployment work.

## 7. Browser content and response headers

Configure Helmet deliberately and verify final HTML/static/API/error responses through the actual edge. Setting API middleware alone does not prove that separately served SPA documents have the policy. Header mechanics follow the [Helmet reference](https://helmet.js.org/); the policies below are selected for Stockroom's self-hosted assets and component needs.

| Control | Selected production policy |
| --- | --- |
| CSP document baseline | `default-src 'self'`; `base-uri 'none'`; `object-src 'none'`; `frame-ancestors 'none'`; `frame-src 'none'`; `form-action 'self'`. |
| Script execution | `script-src 'self'` and `script-src-attr 'none'`; no inline/eval script allowance. Any future script need requires a deliberate policy/asset change. |
| Styles | `style-src 'self' 'unsafe-inline'` initially permits the selected components' runtime style attributes. This is a limited CSS exception, not permission for inline scripts or untrusted HTML. Verify actual component needs. |
| Other resources | `connect-src 'self'`; `font-src 'self'`; `img-src 'self' data:`; `manifest-src 'self'`; `worker-src 'none'`. Do not add third-party origins by copying defaults. |
| Mixed content | Include `upgrade-insecure-requests` in deployed document policy; use an explicit local development policy for Vite/HMR, not a weakened deployed CSP. |
| Framing | `X-Frame-Options: DENY` alongside CSP frame restriction; no public embedding requirement exists. |
| MIME handling | `X-Content-Type-Options: nosniff`; correct JSON/problem/CSV/static MIME types. |
| Referrer | `Referrer-Policy: same-origin`, retaining the same-origin fallback needed above without sending private routes/query terms to other origins. |
| Transport | HSTS `max-age=31536000` on the verified HTTPS deployment; omit `includeSubDomains` and `preload` unless the actual domain ownership/deployment explicitly supports them. No HSTS on local HTTP development. |
| Resource/feature exposure | `Cross-Origin-Resource-Policy: same-origin`; deny unused camera, microphone and geolocation with Permissions-Policy. Barcode/native capabilities remain deferred. |
| Fingerprinting/cache | Disable Express identification; apply API no-store policy and safe errors. Hashed public assets may have their own documented static cache policy. |

Do not weaken CSP globally to make a failing screen work. Reconcile actual scripts/styles/fonts/images with the selected self-origin design and test dialogs, tables, CSV downloads and real screenshots. No service worker, offline cache, third-party analytics, CDN font or external tracking script is required. A CSP report-only trial is diagnostic, not evidence that the enforced release policy passes.

Render user/sample strings as text using normal escaped component output. Do not use raw HTML insertion for names, addresses, notes, validation messages or API problems. Do not interpret tracking text or return-navigation inputs as arbitrary executable URLs. Any supported link scheme/target must be explicitly validated by its owning screen/API contract. Opening another tab uses safe opener behavior; external content cannot inherit a trusted app action.

HttpOnly prevents script from reading the session cookie; it does not make same-origin script execution harmless. The public and private app share a trusted code origin. Browser-storage isolation is therefore not a substitute for preventing script injection and controlling dependencies.

## 8. Input, query and resource boundaries

Validate request body/path/query/header inputs through shared runtime schemas and backend contextual checks. Reject unknown privileged fields and unsupported content types, invalid identifiers, fractional stock, out-of-range arithmetic, invalid revisions and unbounded filters. Preserve document 12's editable settings and currency rules; no raw status/balance/plan patch is allowed.

Construct explicit query/update objects from validated primitives. Never spread a request body into a database filter/update, accept `$` operators/dotted field paths, execute supplied JavaScript/pipelines, or accept arbitrary collection/sort expressions. Escape/bound supported text search according to the owning query contract. Mongoose casting and sanitization do not replace these controls. See [OWASP NoSQL security guidance](https://cheatsheetseries.owasp.org/cheatsheets/NoSQL_Security_Cheat_Sheet.html).

Document 30 must specify concrete body/URL/string/line-count limits, pagination and supported filters; documents 23/34/35 must bound export rows/bytes, query/request durations and resource concurrency against the actual host. Unconfigured bounds are an implementation/release dependency, not unlimited support. Preserve document 06's page defaults of 25 and maximum 100; do not let a negative/huge page size mean all rows.

Preserve document 12's selected login pair/IP limits and anonymous bootstrap limit. Add the general API/public-read/export throttling configuration in its owning deployment/API contracts before admission is enabled; this document makes no unmeasured throughput promise. Test shared-IP/IPv6/proxy cases, expensive aggregate/export paths and bounded limiter memory. The single-process memory-store restart limitation remains explicit; no additional limiter service is selected.

Reject oversized or invalid input before expensive business work where possible. Framework error paths must use safe API responses rather than HTML stack traces. A rejected attempt has no new business effects; it cannot settle the outcome of a previous uncertain operation. A disconnected export or request must not be reported as complete merely because headers were sent.

## 9. Browser state, caches and recovery-marker privacy

### 9.1 Cache and access retirement

Set `Cache-Control: no-store` for authentication, private and demo API responses, including errors and CSV. Edge/CDN caches must bypass API data and must not cache an authenticated HTML representation as public content. No service worker or persisted QueryClient may retain private DTOs.

Use distinct private/demo query scopes/clients and new private access epochs as selected in document 07. Resolve server access before enabling queries. On logout, invalidation or private/demo view transition, retire ordinary query/mutation caches, dirty forms, CSRF memory, selected records and record-bearing UI state. Guard delayed read/mutation completions, toasts, navigation and stale `401` handlers by their captured epoch.

Follow document 12's minimal BroadcastChannel auth-change hints and temporary non-secret localStorage notification fallback. Logout initiation keeps recipient tabs masked until sign-out is reconciled or a deliberate new access flow starts. Hints never transport tokens, DTOs, identities or business operations. If notification mechanisms fail, document and test focus/reconnect/restored-page revalidation; do not claim immediate cross-tab synchronization.

### 9.2 Narrow recovery journal

The only private operation persistence exception is document 07's tab-scoped sessionStorage marker written before dispatch of a protected stock/commitment intent. Allow only a version, original principal/workspace identifiers, action/source identity, operation key, submission time and known result reference where applicable. No quantities, prices, counted values, contact strings, response DTOs, full payloads, credentials, cookies or CSRF tokens.

Select a maximum of **20 marker entries per tab**, each at most **2 KiB serialized UTF-8**. These are journal safety bounds, not business document limits. Document 30 must define the compact format/key validation to fit them. Reusing an existing unresolved marker for its same intent does not create another slot. Never evict an unresolved entry to make room for a new posting.

| Journal condition | Required privacy/recovery behavior |
| --- | --- |
| Normal pre-dispatch write | Validate the minimal marker and confirm storage succeeds before sending the stock command. |
| Storage denied/full/unavailable or journal limit reached | Block a new dispatch requiring a new marker; explain that recovery metadata cannot be retained. Preserve existing unresolved work and offer authorized history/reconciliation, not a silent memory-only/offline fallback. |
| Malformed/oversized/unknown-version marker | Treat as untrusted and do not execute or display payload-derived data. Keep an explicit recovery warning; do not claim no prior operation occurred or reconstruct a posting from the marker. |
| Reload with matching authorized identity/workspace | Resolve server access first, validate matching markers and use scoped result/source lookup. Same-key replay requires the exact original payload still available under document 31; a marker alone does not supply it. |
| Logout, demo view or different identity | Keep unresolved markers hidden for the original scope; clear ordinary private state. Do not enumerate their source IDs in another context's UI. |
| Accepted result or authoritative terminal no-effect outcome | Retire that resolved marker after the coordinator has recorded its outcome; do not erase it on inconclusive lookup or per-attempt auth failure. |
| Tab closure/browser loss | Client journal may be lost; durable server operation/source history remains. No cross-device intent recovery or automatic replacement posting is promised. |

Retain unresolved valid markers for the tab session until authoritative resolution; do not apply an arbitrary age timeout that unlocks a fresh duplicate. On every use, current access and marker scope must match. Marker IDs remain limited private metadata, readable to same-origin script/local browser inspection; they are not encrypted storage or credentials. Use the [browser sessionStorage semantics](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage), including error and new-tab/opener behavior, in the browser test matrix. A copied marker still grants no authority.

Do not add a generic clear-journal-and-post-again shortcut. A timeout, cancellation of Fetch, storage loss, later `401`/`403` or currently absent lookup result cannot alone prove a prior posting had no effect. Unresolved outcomes remain visibly unresolved under documents 07/30/31.

## 10. Data minimization, public assets and exports

| Data class | Allowed handling | Prohibited exposure |
| --- | --- | --- |
| Password/signing/database secrets and session/CSRF material | Validated server/secret configuration and required protected authentication storage. | Browser bundles, public DTOs/assets, URLs, general logs, source control or ordinary evidence. |
| Private contact/profile/operational data | Authorized workspace DTOs/forms and required persisted business history. | Demo/landing/screenshot fixtures, analytics or foreign workspace results. |
| Synthetic sample data | Explicit public safe projection and real seeded-workspace screenshots. | Real-owner credentials or a private dump relabeled as sample data. |
| Diagnostics | Sanitized request/event metadata and allowed internal references. | Full private bodies/headers/query strings, raw payloads or database/session dumps. |
| Backups/export files | Controlled storage or explicit authorized download. | Frontend public directories, repository fixtures, public evidence or unauthenticated download URLs. |

Collect only fields required by the specified owner/contact/workflow features. Do not import unrelated reference-project telemetry, file upload, email service or tracking. This specification does not add consent, identity-verification, privacy-law certification or personal-data erasure workflows. Do not claim compliance from a POC policy document.

Generate private report CSV from the same authorized filter/observation contract as its report, across permitted matching rows rather than just the visible page. Recheck current Pro eligibility and all filter relationships. Keep CSV generation bounded, filenames/header values sanitized, correct content type/disposition, and no-store. A problem response or incomplete output must not become a successful downloaded report.

Enable and qualify the selected [csv-stringify formula escaping](https://csv.js.org/stringify/options/escape_formulas/) as well as CSV quoting. Test formula-leading text, whitespace/control prefixes, delimiters/newlines/quotes, Unicode and legitimate signed numeric values using document 23/34's actual consumer fixtures; do not claim that quoting alone prevents spreadsheet execution or that one option proves every spreadsheet safe. Do not change the underlying historical data to sanitize an export.

Browser downloads use a separate authorized path, inspect status/content type, and release temporary object URLs. Do not persist CSV blobs in query/session storage. Once deliberately downloaded, a file is outside application cache retirement; logout cannot recall it. No public file-hosting/export-job feature is implied.

## 11. Logs, audit history and safe errors

Use the selected Pino logging boundary with explicit serializers/redaction. Log request ID, route template/method, status, duration and safe security/outcome classification; include server-derived internal actor/workspace/source references only where needed in restricted operational logs. Do not log a supplied actor as trusted identity.

Do not serialize raw request/response objects, Cookie/Set-Cookie/Authorization/CSRF headers, passwords/hashes, database URLs, raw idempotency keys, full operation bodies, private contact details, search terms or unfiltered URLs/query strings. Prefer a committed operation-record reference for restricted correlation. Log keys/body/error causes must pass an allowlist even when unexpected exceptions occur. Bound/encode untrusted strings to prevent log injection.

Capture useful sanitized login/throttle/CSRF/origin denials, failed authorization, invalid demo mutation attempts, provisioning conflicts, transaction failures and recovery outcomes. Avoid full header/body dumps as troubleshooting aids. Log access/retention and safe rotation are document 36 responsibilities; define actual periods/storage limits before deployment instead of silently keeping diagnostics forever. The approach is supported by [OWASP logging guidance](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html).

Physical movements and required sales/domain audit events are durable business records, not best-effort diagnostic logs. Their required actor/time/reason/source facts commit with the operation under document 31. Failure to write required audit data rolls the operation back; failure of a post-commit diagnostic sink must not trigger a second posting or report a known committed operation as uncommitted. An ordinary MongoDB collection is not tamper-proof against privileged administrators.

Use document 06's Problem Details responses with stable document 30 classification and safe correlation. Return generic credential/ineligible-authentication messages under document 12, common missing/out-of-scope `404` behavior, `403` for recognized demo mutations/security denials, and authorized actionable stock/plan/currency/revision blockers. Never include stacks, raw driver errors, connection strings, stored payloads, foreign names/IDs or internal versions in public errors/health output.

## 12. Operational security, retention and recovery

Runtime configuration must validate application origin, database/session connectivity, signing secrets, sample/private bindings and required bounds before serving affected requests. No fallback to production MemoryStore, a guessed workspace or hard-coded owner credential is permitted. No backend secret may be emitted through browser-facing environment configuration or built assets.

Use distinct authorized development/test/deployed targets and least required database credentials. Keep migration/backup administration separate from ordinary runtime access where the chosen platform supports it. Document 35 owns actual Atlas/network/TLS/privilege configuration; this file does not select a paid tier or claim encryption/backup availability without verification.

Keep owner provisioning, synthetic seeding, index/migration work and backup/restore in controlled commands with explicit target identity, validated environment and guardrails against private/deployed resets. No public reset/seed/admin endpoint, install/startup reset, fixture credential or test-only failure hook belongs in the deployed API. Normal seed reruns preserve owner credentials/private edits and one-time stock effects.

Retain posted history and accepted operation identities independently of session expiry. No session TTL, log rotation or cleanup command may reopen duplicate posting or cascade-delete historical source/reservation/movement links. Exact business retention/migration rules remain documents 29/31/36; archive is not deletion.

Backups must cover coherent related business and accepted-operation state, be access-controlled and stored outside public assets/source/evidence. Document 36 must define the available protected backup route, retention, restore target checks, reconciliation and credential/session handling. After restore, invalidate restored login sessions through the documented procedure before reopening access; do not restore an old authenticated cookie into usable access inadvertently. Preserve business operation identities while doing so.

If a secret or private artifact is exposed, restrict affected access, replace/revoke the relevant secret/session authority, inspect affected operations and record sanitized evidence under the authorized incident/recovery procedure. Do not destroy business history, erase unresolved operation identity, or publish raw incident data. Actual response/restore commands, host retention and recovery objectives remain document 36 work.

Dependencies and build outputs must follow the selected lockfile/version policy, reviewed install permissions and source boundaries. Inspect generated browser assets for server modules/secrets/test helpers; do not ship privileged fixture setup. Record relevant dependency findings and actual remediation without claiming a clean scan proves the application secure. No paid scanner or external security service is selected.

## 13. Verification and acceptance coverage

The following rows elaborate existing acceptance, not new feature IDs or executed results. [34_Testing_Strategy_and_Test_Data.md](34_Testing_Strategy_and_Test_Data.md) owns exact procedures/faults/fixtures; [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) will bind real tasks/checks/evidence. Mocked UI visibility alone cannot satisfy these boundaries.

| Existing requirements/criteria | Required observable security checks |
| --- | --- |
| NFR-003; BR-024; AS-010-C01 | Substitute private/foreign/demo IDs in every applicable list/detail/action/count/aggregate/filter/export/history/result path. Foreign rows, totals, options and error context are absent; writes leave all affected records unchanged. |
| FR-DEM-003; AS-010-C02, AS-010-C03 | Exercise recognized demo mutation methods/actions directly with no cookie, owner cookie, valid/invalid CSRF and forged selectors. All deny without sample/private business or operation effects; private cookie is not elevated or destroyed by demo reads. |
| AS-010-C04; AS-016-C04; AS-017-C12 | Walk all supported demo links/filters/reports and inspect DTOs, screenshots, actor/contact/tracking text and assets for private/security leakage. Invalid/missing sample binding never exposes private data. |
| NFR-001, NFR-002; AS-014-C02 through AS-014-C05 | Session regeneration/persistence/expiry/destruction and status/invalidation behavior; missing/wrong/old CSRF; origin/null/sibling/malformed/absent-header cases; bootstrap navigation/fallback; documented throttle/proxy/IPv6 cases. |
| NFR-008; AS-010-C05; AS-014-C03 | Delay outgoing reads/mutations/401s across login/logout/demo transitions, pending logout, cross-tab hint loss, notification fallback and restored-page entry. Old data/results/toasts cannot enter the new access lifetime. |
| AS-010-C06; AS-005-C02 through AS-005-C08 | Invalid/foreign/copied/oversized markers, storage denial/full journal, reload/reauth, unresolved logout and lost responses. No private payload persistence, foreign lookup, eviction-based replacement or false no-effect conclusion. |
| NFR-004; AS-015-C04; AS-017-C07 | Unknown/privileged fields, operator/dotted filters, hostile strings, oversized input, unsafe ranges and missing resource bounds. Safe structured rejection; no partial mutation, stack dump or fabricated success. |
| NFR-005; BR-021 through BR-023; BR-026, BR-027; AS-004, AS-005, AS-011, AS-012 | Real replica-set stock/plan/retry races plus current authorized accepted-result reconciliation after downgrade. No duplicate effect, limit bypass or result disclosure from a key alone. |
| BR-005, BR-020, BR-024; AS-009-C06; AS-015-C03 | Currency/monetary admission and archive/dependent admission coordinate through real shared writes. Prechecks and snapshot reads alone cannot pass the race assertion. |
| NFR-010; AS-013-C02 through AS-013-C06 | Private Pro versus Starter export, authorized across-page filters/totals, formula/text/number encoding, no-store, size/failure behavior and actual file handling. Public CSV follows the resolved Q-007 branch. |
| NFR-013, NFR-014; AS-018-C01, AS-018-C02 | Inspect actual built/deployed HTML/static/API/error headers, enforced CSP/component behavior, same-origin HTTPS/CORS/proxy path and browser bundle contents. API middleware source inspection alone is insufficient. |
| NFR-009, NFR-014, NFR-016; AS-018-C03, AS-018-C05 | Inject safe synthetic canary secrets/private strings through denied/error/diagnostic paths; verify redaction, restricted output, required transactional audit and known-commit handling when diagnostic logging fails. Restore invalidates sessions and preserves posting identity. |
| NFR-012, NFR-015; AS-014-C01; AS-016; AS-018-C06 | Provision/seed repeatability, conflicting bindings and guarded target/migration/test setup; no real owner/private data in public samples/fixtures and no production reset hooks. |
| NFR-017, NFR-018; AS-018-C04, AS-018-C07 | Defined request/query/export/concurrency bounds tested on the actual representative workload; requirement/check/evidence coverage and unresolved limitations remain explicit. Planned limits or a completed document cannot pass qualification. |

Use suitable Vitest policy/schema checks, Supertest agents for direct API/session/security behavior, real isolated MongoDB integration for persistence/transactions/races, and Playwright for access transitions/downloads/header/CSP behavior. Browser CSP and final edge headers need actual runtime observations, not just configuration text. Test synthetic targets only.

Evidence records need revision/configuration, environment, procedure, expected/observed assertions and limitations. Count applicable PASS/FAIL/NOT RUN honestly; a missing export policy, deployment target or browser fallback check remains open. G11-05, G11-06, G11-07 and G11-09 aggregate relevant release obligations but are not passed by authoring this file.

## 14. Ownership and remaining decisions

Security middleware/request context/error translation belongs in `backend/src/http/`; session mechanics in `backend/src/infrastructure/sessions/`; auth/workspace rules in their canonical modules; demo read composition in `backend/src/modules/demo/`; query predicates and explicit DTO projections with the owning module. Frontend access providers, shared API/query utilities and feature forms implement the existing browser boundaries. No competing global authorization store or duplicate stock engine is needed.

| Existing decision/dependency | Established or preserved here | Remaining owning work |
| --- | --- | --- |
| Q-004 / document 12 | Currency locks, monetary-data guard and shared conflict requirements preserved. | Exact stored controls, API currency-context binding and tested transaction algorithm in 29-31 and dependent domain specs. |
| Q-006 | Current-authorized operation/result access and uncertainty rules; journal privacy/bounds. | Exact marker/key/source/result schemas, bounded lookup/replay and terminal no-effect contracts in 30/31. No guessed public result endpoint. |
| Q-007 | No implied public export from the sample Pro badge. | Choose and qualify public CSV policy in 23/25/30; private Pro CSV remains included. |
| Q-008, Q-009 | Scoped linked resources and archive/plan/transfer race enforcement. | Exact eligibility/state enums, conflict protocols and history permissions in owning domain specs and 29-31. |
| Q-010 | Browser/storage/header/security verification obligations and unsupported-notification behavior. | Actual browser/assistive matrix, resource/workload limits and measured export/hash/concurrency checks in 23/28/30/34/35. |
| Q-011 | Same-origin/proxy/secret/backup target boundaries and invalidated restored sessions. | Actual host/Atlas privileges, ingress/TLS/header delivery, backup retention/objectives and recovery commands in 35/36. |
| Q-012 | Origin/fetch/bootstrap policy, minimal marker privacy, demo binding separation; preserve all D12 lifecycle/credential limits. | Exact DTOs/problem codes/fields and environment interfaces in 29/30/35; sample binding/data in 32; safe diagnostic retention in 36. |

Record these decisions in later owning specifications and execution/traceability records when those files are requested. Do not turn absent contracts into permissive defaults or introduce deferred signup/roles/payments/native features as security work.

Official technical references linked above were consulted on 2026-12-02. They support the mechanisms, while Stockroom-specific restrictions remain explicit design choices requiring implementation and verification. Existing documents, index and implementation records remain unchanged by this authoring request.

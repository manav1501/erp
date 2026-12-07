# 12 - Authentication, Workspace and Profile Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/12_Authentication_Workspace_and_Profile_Spec.md`  
> Status: authored domain specification; no provisioning, authentication, settings or security checks executed.

## 1. Purpose, authority and contract ownership

Define the configured owner's identity, safe provisioning, sign-in/out, persisted sessions, workspace membership, profile/settings behavior and currency lock. This specification implements FR-ACC-001 through FR-ACC-004 and the related BR/NFR obligations in [02_Features_and_Requirements.md](02_Features_and_Requirements.md).

Read with the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [index](README.md), [overview](01_Project_Overview.md) and [POC scope](11_POC_Scope_and_Future_Roadmap.md). Preserve the selected [stack](03_Tech_Stack.md), [source ownership](04_Project_Structure.md), [database architecture](05_Database_Design.md), [API conventions](06_API_Design.md), [client state](07_State_Management_Architecture.md), [UX](08_UI_UX_Guidelines.md), [system flows](09_System_Architecture_and_Data_Flow.md) and [acceptance criteria](10_User_Journeys_and_Acceptance_Criteria.md).

| Owner | Responsibility |
| --- | --- |
| This document | Authentication/account lifecycle, provisioning outcomes, editable settings, domain validation and currency eligibility. |
| [13_Security_Privacy_and_Workspace_Isolation.md](13_Security_Privacy_and_Workspace_Isolation.md) | Cross-module authorization, threat controls, origin/proxy policy, secrets/redaction and demo boundaries. |
| [24_Subscription_Plans_and_Simulated_Billing_Spec.md](24_Subscription_Plans_and_Simulated_Billing_Spec.md) | Plan transitions/usage; settings cannot bypass billing commands. |
| [28_Web_Routes_Screens_and_Form_Behavior.md](28_Web_Routes_Screens_and_Form_Behavior.md) | Detailed screens, route behavior and interaction contracts. |
| [29_Data_Model_Spec.md](29_Data_Model_Spec.md) | Exact stored fields/enums, identity and revision representations, constraints and indexes. |
| [30_API_Contract_Spec.md](30_API_Contract_Spec.md) | Exact methods/paths, DTOs, bootstrap shapes, limits and stable problem codes. |
| [31_Inventory_Transactions_Concurrency_and_Idempotency.md](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Exact currency/admission conflict protocol and posting recovery. |
| [32_Seed_Data_and_Demo_Dataset_Spec.md](32_Seed_Data_and_Demo_Dataset_Spec.md) | Sample binding/data and safe repeatability. |
| [34_Testing_Strategy_and_Test_Data.md](34_Testing_Strategy_and_Test_Data.md), [35_Deployment_and_Environment_Standards.md](35_Deployment_and_Environment_Standards.md), [36_Monitoring_Backup_and_Recovery.md](36_Monitoring_Backup_and_Recovery.md) | Executable checks, actual environment/command interfaces and recovery procedures. |

Later contracts must encode these domain decisions rather than invent alternatives in controllers. Linked future files remain planned unless present. This request creates only this file; no sibling specifications, application code, accounts or infrastructure are created.

## 2. Actors and release boundary

| Actor/context | Required behavior |
| --- | --- |
| Configured Workspace Owner/Admin | One real private user with one workspace membership; may perform included operations subject to current account/workspace, plan, record and stock rules. Owner and Admin describe the same release role. |
| Operator | Provides deployment inputs and runs controlled provisioning/recovery procedures. This is not a second application role or public administration screen. |
| Public visitor | May use the landing page and explicitly supported read-only synthetic demo. No owner account is required. |
| Supplier/customer | Business records with contact details; no credentials, sessions, membership or portal access. |

No public signup, invitations, workspace switching/onboarding, extra owner seats or staff roles are included. Password recovery by email, self-service password/email change, social login, MFA and session-management dashboards are not introduced by this specification. Credential recovery remains a controlled operator procedure; it must not be implemented as a hidden public endpoint.

The public sample workspace is a separate Pro context. It never authenticates visitors as the private owner, even if a private cookie accompanies `/api/v1/demo/...`. Viewing the demo must not log out or alter the private server session; the browser still retires the outgoing view/cache boundary under document 07.

## 3. Domain decisions established here

These **D12** labels are local design references, not new FR/AS identifiers or implementation tasks. They refine Q-004 and the authentication/settings portion of Q-012; actual environment inputs and cross-module contract details remain in section 14.

| Decision | Selected POC rule |
| --- | --- |
| D12-01 | Explicit operator provisioning; one owner per private workspace; normal reruns preserve existing credentials, profile edits, plan and private records. |
| D12-02 | Configured email/password login, Argon2id, express-session and connect-mongo; no browser bearer-token flow. |
| D12-03 | Pre-authentication session lifetime 10 minutes; authenticated session lifetime 8 hours from successful login, fixed and non-sliding. No remember-me or refresh-token mechanism. |
| D12-04 | Regenerate the session identifier on successful login and generate a new session-bound CSRF token; confirm persistence before reporting success. Destroy the current session on logout. |
| D12-05 | Synchronizer token in `X-CSRF-Token` for every protected write, including login/logout; same-origin checks supplement it. |
| D12-06 | Only owner name, workspace name and workspace timezone are ordinary editable settings. Currency has the separate guarded setup rule below. |
| D12-07 | Lock currency on the first accepted business posting defined in section 10, even when that posting has no physical movement. Failed operations do not lock it. |
| D12-08 | Before the permanent lock, reject an effective currency change if persisted monetary catalog/order data already exists. Never reinterpret or convert existing values implicitly. |
| D12-09 | Check current user/membership/workspace eligibility on private requests; a session is an identity reference, not a permanent authorization snapshot. |

Durations and limits below are selected application policies, not claims that upstream libraries supply them automatically. Changes need consistent contracts and checks; they do not require another permission step for ordinary implementation already assigned by the user.

## 4. Identity, membership and workspace information

### 4.1 Required concepts

| Record | Required concepts | Exposure |
| --- | --- | --- |
| Owner user | Stable identity, display name, normalized login email, password hash, owner role, single workspace membership, account status, timestamps, revision and credential/session invalidation version. | Private DTO contains permitted identity/profile/status only; never hash or invalidation internals. |
| Workspace | Stable identity, name, timezone, base currency, plan, subscription mode, status, timestamps, settings revision and currency/posting coordination state. | Private context/settings expose safe current values and currency eligibility/reason. |
| Browser session | Opaque adapter-managed identity; anonymous/authenticated kind, CSRF state, issued/expiry instants and authenticated user/invalidation reference where applicable. | Cookie transports the opaque identifier; response DTOs never return it as a credential. |

`users` belongs to `auth/`; `workspaces` belongs to `workspaces/`. Membership stays with the current user record as selected in document 05. Exact fields, enums and indexes belong in document 29. Do not add a separate membership collection, role hierarchy or generic permission editor for this POC.

Enforce normalized-email uniqueness and at most one configured owner for the designated private workspace through database constraints and provisioning logic. A name/email match alone cannot authorize attaching an existing user to a workspace. The sample workspace requires no login-capable sample owner.

### 4.2 Eligibility and status behavior

The domain needs active and inactive/disabled outcomes for user, membership and workspace eligibility. Document 29 fixes their literal stored representation. Status is operator-controlled, read-only to profile/settings clients; this document does not add a status-management UI.

- Login succeeds only when the password is valid, the user is the configured owner, its single membership is valid and the private workspace is active.
- Private requests resolve these facts from authoritative records. Missing/invalid/disabled identity or membership yields no private access. A disabled workspace does not fall back to the sample workspace.
- For this POC, ineligible identity/workspace makes private authentication unusable: return the same safe `401` authentication family and retire the session, rather than expose detailed account-existence/status diagnostics. Operator logs may distinguish reasons using redacted identifiers.
- Store a user invalidation version with an authenticated session and compare it with current authoritative user state. A controlled credential replacement or disable action advances that version so old sessions cannot regain access after later reactivation. Exact atomic update/order is a document 29/35 contract.
- If authoritative eligibility/session storage cannot be read, return temporary unavailability and fail closed. Do not mislabel an infrastructure outage as an invalid password or successful logout.

Plan restrictions are separate from account status. Starter is a valid private account context; lack of Pro capability is the documented `403` entitlement result, not a forced logout.

## 5. Configured owner provisioning

### 5.1 Inputs and safety boundary

Run an explicit controlled command owned by `backend/src/scripts/provisionOwner.ts`; do not provision during module import, server startup, installation, ordinary development startup or public HTTP handling. Document 35 owns exact command flags/environment names and authorized target checks.

Required first-run inputs are a designated private workspace binding, owner name, owner email, owner plaintext password delivered through secret configuration, workspace name, timezone and base currency. Create an active owner/membership/workspace with simulated subscription mode and Starter as the initial private plan. Pro sample setup is separate. A different private initial plan requires an explicit documented configuration choice; do not infer it from demo data.

No default password, hard-coded owner email, shared demo credentials or guessed currency/timezone is permitted. Validate the full input set and the target before creating records. Keep secrets out of shell arguments/history, output, evidence and version control; exact secret injection follows document 35. Password hashing occurs server-side before persistence, and plaintext must not be retained in records.

### 5.2 Outcomes and repeatability

| Target state | Required outcome |
| --- | --- |
| No designated private workspace/owner exists | Create the workspace and configured owner/membership coherently, with database uniqueness established first. Do not create sample inventory as part of owner provisioning. |
| Exact existing designated workspace/owner relationship is valid | Report unchanged/skipped using safe identifiers. Preserve credential hash, current names/timezone/currency, plan/status, timestamps of unchanged records and private data. New environment defaults do not overwrite edits. |
| Email belongs to another user, workspace binding conflicts or an owner already occupies the seat | Fail without reassignment, second owner or partial overwrite. Do not resolve collisions by matching display names. |
| Incomplete/inconsistent existing relationship | Fail with a safe operator diagnostic and no automatic repair/reset. An explicitly scoped repair procedure must establish the intended identity first. |
| Concurrent first-run commands | Database constraints plus a transaction yield one coherent workspace/owner pair; the loser resolves the existing matching result or reports a conflict. No orphan workspace or duplicate seat. |
| Hashing/database/validation failure | No half-provisioned usable identity; report failure without leaking supplied secrets. |

Use the real transaction-capable environment for coherent creation. Compute the password hash outside a retried database callback; the transaction contains only the required database work. Ordinary provisioning reruns never reset an existing password, re-enable a disabled account or change its membership.

A later operator credential replacement must be an explicit recovery action targeting the verified existing owner, preserve business data, advance the invalidation version and revoke old sessions. Do not implement that recovery action by changing environment inputs and rerunning the normal seed/provision command. Document 35/36 must define the actual safe procedure before it is used.

## 6. Credentials, hashing and login admission

### 6.1 Input and password rules

| Input | Domain validation selected here |
| --- | --- |
| Owner/workspace name | Trim surrounding whitespace; 1-120 Unicode code points after trimming; reject line breaks/control characters and invalid Unicode. Preserve meaningful case and internal spacing. |
| Login email | POC supports an ASCII email address, maximum 254 characters; trim outer whitespace, validate syntax and lowercase the complete address consistently for provisioning/login/uniqueness. This is an application identity policy, not a claim that every email system has case-insensitive local parts. |
| Provisioned/replacement password | 15-128 Unicode code points, at most 512 UTF-8 bytes; valid Unicode. No composition classes, forced periodic change or whitespace trimming/normalization. Compare the exact submitted value; never truncate. |
| Login password | Required, bounded by the same maximum; do not echo it in any error. A wrong value returns the generic credential result. |

Password minimum length is selected for this password-only POC, informed by [OWASP authentication guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html). Permit paste and password managers. No puzzle, email-delivery service or additional authentication product is introduced.

Use Argon2id explicitly with initial parameters `memoryCost = 19456` KiB, `timeCost = 2`, `parallelism = 1`, a cryptographically random salt of at least 16 bytes and 32-byte hash output. Persist the encoded hash with its parameters; use the library verifier, not a homemade password comparison. The selected work factors meet the documented [OWASP Argon2id minimum](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html); they still require measured runtime/resource qualification on the actual host. Native behavior follows [node-argon2](https://github.com/ranisalt/node-argon2).

For syntactically valid unknown/ineligible accounts, use a precomputed non-user dummy hash with the same work factors to avoid an obvious early password-check bypass. Keep credential errors generic across unknown email, incorrect password and inactive identity. Do not promise identical network timing. Do not silently weaken hashing to fit a host; resolve resource constraints in the owning deployment/testing specification.

### 6.2 Login throttling

Select two independent process-local fixed-window admission limits for the initial single API process: **5 login attempts per normalized-email/IP pair per 15 minutes**, and **30 login attempts per IP per 15 minutes**. Count eligible login attempts regardless of credential success and apply limits before expensive password verification. Apply pair keys to unknown emails too; do not expose whether the email exists. No permanent account lockout is introduced.

Use express-rate-limit with bounded counter retention and the package's supported IPv6-safe IP normalization. Raw email keys must not enter logs/metrics. Return `429` with useful `Retry-After` guidance and accessible feedback; retries require deliberate submission. Apply a separate **60 CSRF bootstrap requests per IP per minute** bound to limit anonymous session allocation. General request/body/concurrency protections belong in document 13/30/35.

Resolve client IP only through the documented actual proxy topology. Do not trust arbitrary forwarding headers, set unrestricted `trust proxy`, or assume a hop count before the deployment path is known. Verify direct, proxied, spoofed-header and IPv6 cases against [express-rate-limit proxy guidance](https://express-rate-limit.mintlify.app/guides/troubleshooting-proxy-issues).

Process-local limits reset on restart and are not shared across processes. This limitation must be recorded in deployment/security evidence. Scaling beyond the selected single process requires a reviewed shared limiter design; this file selects no Redis service or paid infrastructure.

## 7. Session and CSRF lifecycle

### 7.1 Selected configuration and expiration

| Concern | Required POC policy |
| --- | --- |
| Persistence | express-session with connect-mongo and the configured isolated session collection. No production MemoryStore or browser-stored bearer credential. |
| Session settings | Explicit `resave: false`, `saveUninitialized: false`, `rolling: false`; deliberately initialize/save only the security bootstrap or successful authenticated session. |
| Anonymous security session | 10-minute fixed lifetime from creation; may hold CSRF state, never private membership. Repeated bootstrap reads do not extend that lifetime. |
| Authenticated session | 8-hour absolute lifetime from successful login; no sliding idle extension. Reads, activity, CSRF fetches and page refresh do not move the deadline. |
| Production cookie | `__Host-stockroom.sid`, `HttpOnly`, `Secure`, `SameSite=Lax`, `Path=/`, no `Domain`. Expiry cannot exceed the server session deadline. |
| Local development | Explicit loopback-only HTTP configuration may use `stockroom.sid` with `Secure=false`; retain HttpOnly/SameSite/path. This exception must not become a deployed setting. |
| Signing secret | Environment-managed secret with at least 32 random bytes of entropy. Document 35 defines rotation, secret availability and coordinated deployment behavior. |
| Session content | Minimal identity/invalidation reference and security timestamps/token; no credentials, business DTO cache, plan snapshot used as authority or operational payloads. |

Express documents the relevant [session configuration and lifecycle APIs](https://expressjs.com/en/resources/middleware/session/). The fixed deadlines and cookie policy above are Stockroom decisions. The implementation must explicitly preserve absolute server expiry when the adapter touches a record; default touch/cookie behavior must not silently turn this into a sliding session. Qualify the selected [connect-mongo adapter](https://github.com/jdesboeufs/connect-mongo), including expiry, deletion, touch and parallel-request behavior.

Reject expired sessions in application/session resolution even while a TTL record remains in MongoDB. A process restart with the same valid store/secrets must preserve unexpired eligible sessions; a store outage grants no access. Concurrent requests must not save an old authenticated snapshot after logout and recreate a usable session. Ordinary private handlers must not modify/save authentication identity or extend expiry as a side effect.

Multiple browser sessions for the one owner are allowed; a single seat is not a single device. Ordinary logout destroys only the current session. Controlled credential/status invalidation applies to all earlier sessions through the user invalidation version. No additional session-list/revoke UI is implied.

### 7.2 Security bootstrap and token rules

Provide an explicit read operation under the `/api/v1/auth` family for security bootstrap. It may establish anonymous session/CSRF state, but never create a user/workspace, mutate inventory or grant private access. Document 30 must fix its exact method/path and DTO alongside the `/me` current-access contract before implementation; a planned route family is not an executable endpoint schema.

1. Bound admission, enforce the selected same-origin bootstrap policy and resolve the session store.
2. Reuse a valid session's token. If no valid session exists, create a fresh anonymous security session with its own deadline and token; an expired authenticated identity must not be copied into it.
3. Generate the token server-side from 32 cryptographically random bytes, encode consistently and persist it with the session before returning it. Token retrieval does not rotate a still-valid token on every read/tab.
4. Return only the necessary token/security-expiry state in a no-store JSON response. Keep the token in the API client's memory; never put it in a URL, persistent browser storage, logs or an operation marker.
5. The client sends `X-CSRF-Token` on protected POST/PATCH/PUT/DELETE actions, including login/logout. The server validates its format and session binding with a safe comparison before domain writes. `GET`, `HEAD` and `OPTIONS` perform no business mutations.

Generate a different token when successful login regenerates the session. Tokens cease to work with destroyed/expired/regenerated sessions; an old tab must rebootstrap after access retirement. No token rotation is required for each ordinary request, name edit or plan change.

Enforce the configured exact application origin for protected browser writes, falling back to a validated Referer origin only when Origin is absent; reject absent/unverifiable origin for these browser flows. Supplement this with supported Fetch Metadata checks. Do not derive the trusted origin from an untrusted Host/forwarding header or enable cross-origin credential access. The complete policy, non-browser test inputs and safe bootstrap checks are document 13/30 responsibilities.

The selected synchronizer pattern follows [OWASP CSRF guidance](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html). SameSite/origin checks add protection; neither replaces the token. A missing/mismatched token denies that attempt with `403` and no business effect. It does not prove that a previous response-lost posting failed.

### 7.3 Sign-in flow

1. `/login` obtains the security bootstrap. Do not enable private operational queries while current access is unresolved.
2. Explicit submit sends validated email/password and the session-bound token through the shared API transport. Disable repeated submission while pending; do not queue/retry login automatically offline.
3. The server applies admission/security validation, verifies the password and resolves current owner/membership/workspace eligibility. Never trust a submitted role/workspace/plan selector.
4. On success, regenerate the session identifier, discard pre-login authentication state, create the new CSRF token and fixed expiry, and persist the new authenticated session before sending success. The prior identifier cannot become an authenticated credential.
5. Return a safe current-context result or have the client resolve `/me` under the exact document 30 contract. Create a fresh private access epoch/QueryClient only after confirmed server context.
6. Clear password input after completion and on view retirement; do not retain it in form persistence, telemetry, error objects or recovery metadata.

Invalid credentials/status return the same generic sign-in error, with no private context. Malformed input may receive ordinary field validation without echoing secrets. Session-save/regeneration failure is not a successful login; ensure no usable orphan authenticated session is left by a failed persistence path. If delivery is uncertain, resolve current access before another deliberate login; do not infer success from a cookie or redirect alone.

Successful login enters `/app`. Detailed return navigation belongs in document 28; any permitted return target must be an allowlisted same-application private route, never an arbitrary absolute/protocol-relative URL. Reauthentication must not replay an earlier business command automatically.

### 7.4 Sign-out, expiry and unavailable outcomes

On explicit sign-out, immediately stop outgoing private commands and retire visible private caches/forms/CSRF under document 07. Send the protected logout action using the captured current-session security context; retiring UI state must not discard the token before that request is prepared.

The server destroys the intended session, waits for the store result, and clears the cookie with matching name/path/domain/security attributes. Report logout success only after confirmed destruction. An already absent/expired session can be reconciled as unauthenticated through the safe current-access contract; do not create authenticated state just to log out.

For transport/store failure, keep local private data hidden and show **Sign-out could not be confirmed** with a retry/recheck path. Do not claim server logout succeeded, automatically sign back in on focus or replay any business command. After authoritative access checking, either confirm that private access is gone or deliberately retry protected logout against the still-current session. Store unavailability remains unresolved.

Server rejection of a newly admitted private request after expiry/invalidation retires that client access lifetime. A late `401` from a retired epoch must not sign out a newer successful login. Logout cannot undo an already committed transaction or promise cancellation of a request already admitted before destruction; its original result remains subject to authorized recovery. Verify that a later new request cannot use the destroyed identifier and that concurrent session middleware activity cannot resurrect it.

## 8. Private workspace resolution and browser transitions

For every private request, resolve the persisted session, its absolute deadline and invalidation version, the current eligible user/membership and designated private workspace. Derive trusted actor/workspace context on the server. Scope list/detail/write/aggregate/export/result lookups to that context, including all secondary references. A URL/body workspace ID or client access epoch grants no authority.

The current-context response needs safe owner identity/name/email, authorized workspace identity/name/timezone/currency, account/workspace status, current plan/subscription mode and relevant expiry/currency eligibility. Exact field names and exposure are document 30 work. Do not return a password hash, session identifier, secret, other workspace list or raw Mongoose object. Authorization-sensitive responses use `Cache-Control: no-store`.

Document 07's transition protocol remains mandatory: stop commands/rendering, advance epoch, cancel/detach old reads, clear ordinary private data/forms/tokens and resolve the destination context before enabling it. Every delayed response, cache write, toast and navigation checks its captured epoch. Aborting Fetch is not the access boundary or evidence of transaction rollback.

Use BroadcastChannel for a minimal auth-change hint after login, logout initiation/confirmation or detected invalidation. The message contains only a version and random notification identifier/event category; no identity DTO, cookie, token or operation reference. Receiving tabs retire private state and re-resolve actual server access. A message cannot authenticate a tab. A logout-initiation hint also sets a local pending-sign-out state: finding the old session still active while logout is in flight must not automatically reopen private content. Keep it masked until sign-out is reconciled or the owner deliberately starts a new sign-in/access flow. If the confirming hint is lost, offer the same explicit recheck/retry path rather than leave an unexplained permanent loading state.

Fallback when BroadcastChannel is unavailable: a dedicated localStorage notification key may briefly carry only that same non-secret hint, then be removed, to trigger the `storage` event in other tabs. Do not persist tokens, records or QueryClient state there. If both mechanisms are unavailable, retire/revalidate on focus, reconnect and restored-page entry, and before allowing a new command after such a transition. Server request authorization remains required; document 34 must record the supported-browser limitation rather than claim immediate cross-tab notification.

On restored browser history/pageshow, mask retired private content and resolve access before reusing it. Do not present a private cached screen as authenticated solely because the browser restored a page. This is access-lifecycle coordination, not live inventory synchronization.

Uncertain-operation markers remain the narrow tab-scoped journal from document 07. Keep them hidden for their original principal/workspace on logout; after reauthentication reconcile only matching authorized markers. Do not persist passwords/full payloads, transfer an operation to another context, or infer that auth/CSRF failure means an earlier stock command did not commit. Document 13 owns remaining marker retention/privacy details.

## 9. Profile and workspace settings

### 9.1 Fields and permitted actions

| Information | Owner action | Required behavior |
| --- | --- | --- |
| Owner name | Edit | Apply section 6 name rules; update current profile, retaining stable actor identity and existing historical snapshots. |
| Owner email | Read only | Configured login identity; no profile email-change flow. |
| Password/hash | No settings field | Never expose a hash or stored password; no in-app credential editor. |
| Role/membership/account status | Read relevant safe state only | Reject privileged write attempts; no role, seat or workspace selector. |
| Workspace name | Edit | Apply name rules; update current shell/settings without rewriting accepted historical facts. |
| Workspace timezone | Edit | Required valid IANA timezone supported by the selected runtime; use it for relevant display/report calendar interpretation. |
| Workspace base currency | Guarded edit | Required supported ISO 4217 code; section 10 controls actual changes. Show eligibility/lock reason. |
| Plan/subscription mode | Read only here | Show current state and link to `/app/settings/billing`; only owning simulated-plan commands may change it. |
| Workspace identity/status/timestamps | Read relevant safe state only | No deletion, transfer of ownership, disable or reset action in settings. |

Actual private timezone/currency must be explicit deployment inputs. Surat/Ahmedabad sample geography, illustrative USD plan prices and this document's date do not choose private business settings. Document 29/30 must fix the supported currency allowlist/minor-unit metadata; reject unsupported codes rather than accept any three letters. Do not infer a two-decimal exponent for every currency.

Timezone changes do not rewrite UTC event instants or date-only domain fields. Refetch time-dependent summaries/reports and format using the accepted workspace setting; date-boundary semantics remain in document 23/30. New formatting is not a migration of inventory history.

### 9.2 Save, conflict and response-loss behavior

Use separate owner-profile and workspace-settings save boundaries/cards so a partial outcome is never presented as an atomic combined save. Each mutation accepts only its documented editable fields and the baseline `expectedRevision`. Reject unknown/privileged fields, unsupported nulls and empty/invalid values under the shared contract. Owner/workspace revisions are independent; exact encoding is document 29/30 work.

Validate the whole selected save before applying it. A workspace save containing an invalid/blocked currency change must not partially apply its name/timezone fields. Atomically compare revision, update permitted fields and advance the relevant revision. A stale save receives `409`, preserves user input and requires explicit reload/review; never silently last-write-wins.

Initialize React Hook Form from the authoritative DTO/revision. Background reads cannot overwrite dirty fields or advance their baseline. Present field errors beside inputs and a useful summary. After accepted save, reset to accepted server values and refresh related context/queries; owner-name changes do not regenerate the session or change membership.

No optimistic settings/currency update or automatic mutation retry. On response loss, show that save confirmation is unresolved and reload authoritative settings/revision before a deliberate resubmission. A later unchanged-looking value does not prove that a prior update never happened. Settings saves do not create physical stock effects and must not use stock operation markers or claim document 31's durable posting replay unless an explicit owning contract requires it.

## 10. Base currency and first-posting coordination

### 10.1 Meaning and permanent lock boundary

The workspace has one base currency, stored before first business posting. Monetary values remain integer minor units under BR-004/BR-006; currency change is not conversion, repricing or accounting. Illustrative plan USD prices are separate display values.

For D12-07, the **first accepted business posting** is the earliest successful committed action in this table. It permanently records the workspace currency lock as part of the same coordinated database work.

| Action | Currency-lock effect |
| --- | --- |
| Owner provision, login/logout, profile/timezone/name save, plan simulation, warehouse/bin/contact setup | Does not establish the posting lock. |
| Product/default-price creation/edit; PO/SO draft save | Does not establish the permanent posting lock, but creates the monetary-data guard below. |
| PO issue | Locks currency on accepted issue, even though no physical stock is received. |
| SO confirmation/reservation | Locks currency on accepted confirmation, even though on hand is unchanged. |
| Auditable opening-stock adjustment | Locks currency on accepted posting; sample/operator setup follows the same invariant. |
| Transfer dispatch | Locks currency if not already locked; a draft does not. |
| Stock-count posting | Locks currency if not already locked, including a completed zero-variance count with no movement. Review alone does not. |
| Purchase receipt, shipment or transfer receipt | Must use the already locked currency from their accepted predecessor; enforce consistency rather than open a new currency choice. |
| Validation failure, shortage, stale revision or rolled-back transaction | No new lock or partial settings change. |

Once locked, reject any different base currency permanently under this release's contracts. Cancellation, remainder closure, archive, zero balances or later plan downgrade cannot unlock it. No owner reset/unlock or exchange-rate workflow is included. An unchanged currency submitted with an otherwise valid settings save is not an effective currency change and need not fail merely because it is locked.

### 10.2 Existing monetary data before the first posting

D12-08 selects a conservative setup rule: an effective currency change is eligible only while no permanent posting lock exists **and no persisted currency-bearing catalog or PO/SO data exists**. This includes product default cost/price fields and saved monetary order lines, even when values are zero, records are archived/cancelled, or a draft has not been issued/confirmed. There is no numeric-value heuristic that makes zero money currency-free.

If a pre-posting workspace already contains such data, reject the change with an authorized explanation and counts/categories of blockers; leave currency, defaults, drafts and all submitted settings unchanged. Provide safe record links where available. Do not overwrite line currency, multiply values, clear prices, silently regenerate drafts or treat archive as deletion of monetary meaning.

This intentionally makes choosing currency a setup step before catalog/order entry. The UI must distinguish **locked by first posting** from **blocked by existing monetary data**. This POC supplies no bulk conversion or cleanup/reset workaround; that would need a separate authorized requirement. The existing-draft branch in AS-015-C06 is qualified by this rejection/preservation behavior, not by inventing exchange rates. Documents 14/18/19/29/30 must encode the same policy for product defaults and drafts.

### 10.3 Required race and transaction behavior

Currency edits, monetary catalog/draft admission and first-posting actions must participate in a common genuinely modified workspace currency-control boundary. An eligibility read, no-op update, browser-disabled field or independent writes to different records are insufficient.

- A currency change atomically checks the current settings revision, absence of the permanent lock and absence of existing monetary blockers. Its accepted new value/revision and control change commit together.
- Product monetary-default creation/edit and monetary draft creation/edit revalidate current currency assumptions and participate in the same coordination boundary. A stale form cannot save old-currency numbers after a concurrent currency change without explicit correction/review.
- A first-posting action revalidates source/workspace currency assumptions, sets the durable lock if necessary and commits its domain effects under that same conflict protocol. Never set the lock in a separate transaction before an action that may fail.
- If currency edit wins the race, a command formed against the old currency must conflict/reload/review; do not merely relabel its amounts. If first posting or monetary admission wins, a different currency edit must reject under the applicable lock/blocker rule.
- Persist sufficient lock provenance/time/source context for authorized explanation and reconciliation. A zero-variance count needs posting provenance despite having no movement. Exact fields/indexes and conditional write/retry algorithm remain documents 29/31 work.

No document/line currency snapshot or integer amount is rewritten as a side effect of editing profile/settings. Document 31 must test real contention, including currency edit versus product/draft creation, not only currency edit versus physical movement.

## 11. API behavior and error obligations

Document 30 must turn the following behavior inventory into exact schemas and paths under `/api/v1`. Do not implement guessed endpoints from this table. Use the selected success `data`/`meta` envelope, `application/problem+json`, `X-Request-ID`, validated request boundaries and no-store policy from document 06.

| Capability family | Access/security | Required outcome |
| --- | --- | --- |
| `/auth` security bootstrap | Explicitly supported anonymous or current session; bounded same-origin security read. | Session-bound CSRF support without private-data disclosure or business mutation. |
| `/auth` login | Anonymous security session, valid CSRF/origin, rate limits and validated credentials. | New persisted eligible authenticated session or safe failure; no raw session credential DTO. |
| `/auth` logout | Current session, protected action; separately defined already-unauthenticated reconciliation. | Confirmed current-session destruction or honest failure/unavailable result. No GET logout. |
| `/me` current context | Current eligible private session. | Safe server-resolved identity/workspace context; missing/expired/ineligible access is `401`. |
| `/me` profile save | Current owner, CSRF/origin and baseline user revision. | Permitted name change only, or full rejection. |
| `/workspace` settings read/save | Current owner; writes require CSRF/origin and baseline workspace revision. | Safe settings/eligibility and permitted atomic edit; no client workspace selector. |

| Condition | HTTP family and safe feedback |
| --- | --- |
| Malformed JSON/input syntax | `400`; no credential/token echo. |
| Well-formed invalid fields | `422` with allowed field errors; unsupported privileged inputs are rejected, not applied. |
| Invalid credentials or private authentication missing/expired/ineligible | `401`; generic authentication feedback and no account-existence disclosure. |
| CSRF/origin failure | `403`; no business mutation or automatic replacement-key retry. |
| Missing/out-of-scope record | Consistent `404` policy where a resource lookup is applicable; no foreign existence disclosure. |
| Stale settings revision, currency locked or monetary-data blocker | `409` with the specific authorized correction/lock information; no partial save. |
| Login/bootstrap limit | `429` and applicable retry guidance. |
| Store/database/crypto infrastructure failure | Safe `500`/`503` classification under document 30; never report success or silently fall back to memory authentication. |

Distinguish these with document 30's stable machine-code/type registry, not string matching. Login errors must not reveal the configured email, account status or detailed password policy observations about an existing secret. Avoid returning membership, plan or currency data before authentication, apart from separately permitted public sample data.

## 12. Screens and interaction requirements

### `/login`

Show visible email/password labels, ordinary autocomplete semantics, paste/password-manager support, pending state, generic credential errors and rate-limit retry guidance. Associate errors with controls and announce submit outcomes without excessive alerts. Keep keyboard focus predictable; allow a password visibility control only if its accessible state is correct. No signup/reset/social-login links may imply unsupported flows.

A current authenticated owner can enter `/app` through a fresh authoritative access check. A private auth error cannot become demo success. Public navigation may separately offer Explore Demo.

### Private shell and `/app/settings`

The shell shows safe owner/workspace identity and a reachable sign-out action. Settings has distinct profile and workspace save areas, current read-only account/workspace facts, valid timezone/currency selection, and explicit currency lock/blocker explanation. Link simulated plan management to `/app/settings/billing`; do not add a second plan editor.

Require an explicit confirmation/review for an eligible effective currency change, displaying the old/new currency and the no-conversion rule. Do not require a stock-posting review modal for an ordinary name edit. Preserve dirty input on background refresh; clearly present stale-save/reload choices. Show accepted-save versus refresh-failed versus uncertain-save states honestly.

On first load/access resolution, show a non-record-bearing pending state. On access retirement or uncertain sign-out, mask private content. Error/empty/loading states must not fabricate an owner, currency, workspace or zero inventory. Use the responsive/keyboard/contrast/reflow and WCAG 2.2 AA target from document 08; exact component tokens and routes remain documents 26-28.

## 13. Implementation ownership and acceptance coverage

### 13.1 Intended placement

| Location from document 04 | Responsibility |
| --- | --- |
| `backend/src/modules/auth/` | Provisioning/credential/identity services, profile operations and login/logout coordination. |
| `backend/src/modules/workspaces/` | Workspace settings/status/currency rules and public currency-control operations. |
| `backend/src/http/` and `backend/src/infrastructure/sessions/` | Session resolution, CSRF/origin middleware, request/error handling and connect-mongo adapter setup. |
| `backend/src/config/`, `backend/src/scripts/provisionOwner.ts` | Validated environment and explicit guarded operator entry point. |
| `packages/contracts/src/` | Shared validated public request/response schemas; no secrets, hash logic, Mongoose models or authoritative server context. |
| `frontend/src/features/auth/`, app providers, settings pages and shared API client | Access epochs, security bootstrap, forms, transitions and safe feedback. |

Auth services do not own inventory posting. Workspaces exposes narrow checked currency operations for product/order/posting coordinators rather than duplicating the lock algorithm in each module. Source paths are intended ownership, not newly generated files or a claim that scripts currently exist.

### 13.2 Required observable checks

These are acceptance elaborations under the existing document 10 identifiers, not executed results or replacement scenario IDs. Document 34 must define isolated fixtures, exact runners, assertions and fault injection; document 37 will bind actual task/check/evidence records.

| Existing coverage | Required verification for this specification |
| --- | --- |
| FR-ACC-001; AS-014-C01; AS-016-C04 | First provisioning, exact repeat after profile/private-data edits, conflicting binding/email, concurrent provision and failure rollback. Hash/credentials/plan/user edits remain unchanged on ordinary rerun. |
| FR-ACC-002; AS-014-C02 | Valid/invalid/unknown owner; inactive user/membership/workspace; wrong invalidation version; generic public credential feedback; unavailable store fails closed. |
| AS-014-C03, AS-014-C04 | Session identifier/token change on login, persistence before success, fixed 10-minute/8-hour boundaries, cookie flags and restart persistence. Delayed TTL deletion does not extend access. |
| AS-014-C03; AS-010-C05 | Logout/current-cookie destruction, old-identifier replay, parallel requests unable to resurrect access, uncertain sign-out and late old-epoch response/401 handling. Already admitted stock work is reconciled separately. |
| NFR-002; AS-014-C04 | Missing/wrong/old-session CSRF token on login/logout/settings and other protected writes; origin/fetch checks; read bootstrap cannot grant private access. |
| AS-014-C05 | Exact pair/IP/bootstrap thresholds, retry guidance, bounded counters, unknown-email treatment and real proxy/IPv6/spoofed-header cases. Record restart/single-process limitations. |
| AS-014-C06; AS-017-C09, AS-017-C10 | Keyboard, labels/focus, password manager/autocomplete/paste, accessible generic error/throttle feedback and responsive/contrast/reflow checks. |
| FR-ACC-003, FR-ACC-004; AS-015-C01; AS-017-C13 | Permitted name/timezone saves, correct context refresh, read-only protected fields, stale revision rejection, atomic workspace save and retained UTC instants/history. |
| BR-005; AS-015-C02 | Each first-posting boundary including PO issue, SO confirmation and zero-variance count; subsequent different currency denied; cancel/archive/zero stock cannot unlock it. Failed posting does not lock. |
| AS-015-C03, AS-009-C06 | Real replica-set races: currency change versus first posting and monetary product/draft admission. One valid ordering; no old-value relabeling or partial settings/posting. |
| AS-015-C04 through AS-015-C06 | Valid currency metadata/exact minor-unit validation; preserved historical 1250-minor-unit snapshot; pre-posting monetary defaults/drafts block currency change, including zero and archived/cancelled records. |
| AS-010-C01 through AS-010-C06; AS-017-C12 | Direct foreign-workspace/selector misuse, demo with owner cookie, demo write denial, scoped context/result reads, cache retirement and matching-identity-only operation recovery. |
| AS-017-C07, AS-017-C08; AS-005-C07 | Dirty form versus refetch, accepted-save/refresh failure, response-lost save, unavailable bootstrap and uncertainty across reauthentication. No auto-post/retry or false no-effect conclusion. |

Use Vitest for suitable pure validation/policy checks, Supertest agents for actual session/cookie/CSRF/API behavior, real MongoDB integration for persisted sessions/provisioning/currency races, and Playwright for browser transitions/forms. Test synthetic accounts and isolated stores only. No public test/reset endpoint or real owner credential may appear in fixtures/evidence. Authoring this specification passes none of these checks.

## 14. Remaining contract and environment dependencies

| Existing question | Established here | Still required before dependent implementation/qualification |
| --- | --- | --- |
| Q-004 | Posting-lock action boundary, unchanged-currency behavior, no implicit conversion and monetary-data guard including existing drafts. | Actual configured currency/timezone; supported currency/minor-unit metadata; exact persisted guard/provenance and currency-context revision fields; complete coordination algorithm in 29/31, adopted by 14/18/19. |
| Q-012 | Provision/rerun outcomes, credential rules, fixed session durations, cookie/token lifecycle, throttling defaults and status/invalidation behavior. | Exact fields/enums/indexes, API/bootstrap/problem contracts and origin/fetch policy in 13/29/30; actual proxy/secret injection/commands in 35; safe recovery in 36. Sample scenarios and marker privacy remain 32/13 responsibilities. |
| Q-010, Q-011 | Required browser/access/session and failure/race checks. | Actual supported browser/fallback matrix, measured hash/load behavior, selected host/store/replica-set setup and restoration/session-invalidation handling in 34-36. |

Record these D12 choices in later owning contracts and decisions/traceability records when those files are requested; do not edit sibling documents during this one-file authoring step. Missing exact contracts remain prerequisites for affected implementation, not permission to improvise endpoints or omit required functionality.

Official references were consulted on 2026-12-02 for the session, hashing, CSRF and limiter design. They support the linked technical mechanisms; Stockroom-specific limits and behavior are explicitly selected here. No runtime, accessibility, deployment or security certification is implied.

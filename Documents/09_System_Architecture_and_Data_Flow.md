# 09 - System Architecture and Data Flow

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/09_System_Architecture_and_Data_Flow.md`  
> Status: system architecture and intended flows; no runtime implementation, infrastructure setup or verification performed.

## 1. Purpose and architecture baseline

This document connects Stockroom's browser, API modules, persistence, access controls and operational workflows into one system view. It explains how an owner intent becomes an authorized committed operation, how read models reach the interface, and how the system handles failures without confusing a lost response with a failed posting.

The baseline is the [proposal](../Stockroom_ERP_Project_Proposal.md), [overview](01_Project_Overview.md) and [requirements](02_Features_and_Requirements.md), under [AGENTS.md](../AGENTS.md). Preserve the stack in [03_Tech_Stack.md](03_Tech_Stack.md), source/module ownership in [04_Project_Structure.md](04_Project_Structure.md), database architecture in [05_Database_Design.md](05_Database_Design.md), API conventions in [06_API_Design.md](06_API_Design.md), state behavior in [07_State_Management_Architecture.md](07_State_Management_Architecture.md) and experience rules in [08_UI_UX_Guidelines.md](08_UI_UX_Guidelines.md).

The selected architecture is a **modular monolith**: one React/Vite web application, one initially single-process Express API and one MongoDB application database per environment on the selected replica-set topology. Domain modules share the process and database transaction boundary. They are not independently deployed services.

Exact field/index definitions remain in planned document [29](29_Data_Model_Spec.md); endpoints/DTOs/errors in [30](30_API_Contract_Spec.md); transaction/control/retry algorithms in [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md). This file integrates established decisions rather than inventing those missing contracts. Linked future documents and illustrative diagrams are not implementation evidence. Only this file is authored by the current request.

## 2. System context and runtime boundaries

```mermaid
flowchart TB
    Owner["Private owner"] --> Web
    Visitor["Public demo visitor"] --> Web
    Web["React web application<br/>Landing / private workspace / demo"] --> Client["Scoped query client and Fetch boundary"]
    Web --> Assets["Public landing assets<br/>Synthetic workspace screenshots"]
    Client --> Origin["One HTTPS origin<br/>Static delivery and /api routing"]
    Origin --> HTTP["Express HTTP boundary<br/>Validation, session/CSRF, access mode"]
    HTTP --> Private["Private resource routes<br/>Session-derived workspace"]
    HTTP --> Demo["Demo read allowlist<br/>Server-bound sample workspace"]
    Private --> Modules["Domain operation and read services"]
    Demo --> Reads["Scoped domain read services<br/>Safe DTO projections"]
    Modules --> Inventory["Inventory public operations<br/>Balances, reservations, movements"]
    Modules --> Repos["Owning repositories<br/>Shared transaction session"]
    Inventory --> Repos
    Reads --> Repos
    Repos --> DB["MongoDB replica set<br/>Scoped business and posting records"]
    HTTP --> Sessions["express-session / connect-mongo"]
    Sessions --> DB
    HTTP --> Logs["Redacted request/application logs"]
    Modules --> Logs
    Contracts["Built shared contracts<br/>Zod schemas and DTO types"] -.-> Client
    Contracts -.-> HTTP
```

The origin box is a deployment boundary, not a selected proxy product or extra service. Document 35 must choose static-asset delivery and TLS/proxy arrangement while keeping API errors separate from SPA fallback. The contracts box is a compiled package consumed by web/API, not a runtime network service. Public assets contain synthetic screenshots, never private database exports.

| Boundary | Trusted responsibility | Must not be assumed |
| --- | --- | --- |
| Browser -> API | Submit validated intent; API establishes actor, workspace, eligibility and effects. | Browser state, hidden controls, IDs or plan labels authorize a write. |
| Session -> private context | Resolve persisted owner identity/membership/status and current workspace access. | A client-selected workspace or readable cache is an access grant. |
| Demo router -> read services | Bind to the configured sample workspace and allowed safe projections. | An attached private cookie elevates demo access. |
| Service -> repository/database | Apply scoped queries, conditions and the shared posting transaction. | A reference or transaction alone enforces every relationship/race. |
| Database -> DTO/client cache | Return permitted explicit representations and committed outcomes. | Raw model serialization, a successful Fetch or cached data establishes current stock. |
| Operator -> setup/recovery commands | Use explicit environment/target controls through reviewed procedures. | Startup/install automatically authorizes seed, reset, migration or restore. |

## 3. Components, packages and state ownership

| Component | Location / owner | System responsibility |
| --- | --- | --- |
| Web application | `frontend/`, `@stockroom/web` | Public/private/demo navigation, forms, review, tables and accessible outcome presentation. |
| Access/query lifecycle | `frontend/src/app/providers/`, `lib/query/` | Private/demo cache boundaries, access epochs, freshness and guarded completion handling. |
| API transport and recovery client | `frontend/src/lib/api/` | Session credentials, CSRF header, JSON/problem decoding and contract-defined reconciliation. |
| Domain UI features | `frontend/src/features/` | Typed requests/query keys, editable form baselines and explicit invalidation dependencies. |
| HTTP composition | `backend/src/http/` and module route/controller entries | Transport validation, access context, safe errors and service invocation. |
| Domain operations | `backend/src/modules/` | Product/contact/location lifecycles and purchasing, sales, transfer, count, billing and report behavior. |
| Inventory core | `backend/src/modules/inventory/` | Canonical stock mutation/query operations and posting-identity support. |
| Infrastructure | `backend/src/infrastructure/` | MongoDB/session-store integration, transaction runner and redacted logging. |
| Shared contracts | `packages/contracts/`, `@stockroom/contracts` | Built browser-safe Zod schemas, DTO types and contract constants. |
| Controlled setup | `backend/src/scripts/` and selected `ops/` configuration | Owner provisioning, sample seeds and reviewed database/deployment operations. |

MongoDB/services own persisted records and stock rules. TanStack Query owns fetched server representations; React Hook Form owns unsaved input; router parameters own applied filters; local state owns transient UI; the application operation coordinator owns submission/recovery status. A complete implementation must preserve that separation rather than add a second entity store or client inventory engine.

The stock module owns balances, reservations and physical movements. Purchasing owns PO/receipt records; sales owns orders, preparation, shipments and sales timeline events; transfers/counts own their operation records. Reports/dashboard are scoped read compositions. Billing orchestrates simulated changes while the workspace remains the canonical current-plan record. Document 04 is the detailed module/source authority.

## 4. Authentication, access bootstrap and public entry flows

### Private owner

1. The browser loads the application through the selected origin. Login obtains the pre-authentication/session-bound CSRF support defined in documents 12/13/30.
2. An explicit owner sign-in submits credentials through the protected auth boundary. The server validates the configured account and password using the selected Argon2/session stack.
3. The server establishes the authenticated session in connect-mongo and returns permitted session/context information under the exact auth contract. Session regeneration and token lifecycle are document 12/13 decisions.
4. The access provider creates a fresh private access lifetime only after server confirmation. Operational queries use the session-derived workspace, never a URL/body-selected tenant.
5. Sign-out destroys the intended server session. Local caches/forms/CSRF are retired; cross-tab notification and late-response guards follow document 07. Network uncertainty must not be reported as confirmed server logout.

Authentication session persistence is separate from MongoDB transaction sessions used for stock posting. No public registration, supplier/customer login, additional staff role or browser-stored bearer credential is introduced.

### Landing and public demo

The landing page presents product content and synthetic public screenshots without reading private operational records. Explore Demo enters `/demo`; Sign in enters `/login`. A design draft or screenshot slot is not a working application capture.

Demo bootstrap binds the server-selected sample Pro workspace. Demo requests use `/api/v1/demo/...`, safe read allowlists and redacted/synthetic DTOs. Supported operational view components reuse the same read semantics with a separate access/cache context. The demo cannot supply a different workspace, forward owner mutation routes or obtain a private session to simulate access.

An owner visiting demo still receives demo responses; a failed private bootstrap never silently becomes demo success. Public CSV exposure remains Q-007 in document 02. A Pro sample plan describes sample entitlements but does not independently authorize public exports or writes.

## 5. Read data flow

An ordinary operational read follows this sequence:

1. Router/filter state is validated and normalized; the access boundary supplies the current mode, principal, workspace and epoch.
2. The feature key factory combines that scope with all representation-changing filters, identity, sort and pagination inputs. TanStack Query invokes the single API client.
3. Express resolves the correct private/demo access context and validates the request. It does not trust client workspace or permission claims.
4. The owning read service/repository applies workspace constraints, permitted linked-resource relationships, pagination and explicit projections, including aggregation/join stages.
5. The API returns permitted DTOs in the selected JSON envelope or an actionable Problem Details response. API responses follow the `no-store` policy in document 06.
6. The captured scope/epoch is checked before cache/UI updates. The view distinguishes initial load, empty, stale/refetch and failed reads under documents 07/08.

Current balances support inventory visibility; purchase progress supports incoming quantities; transfer state supports transit; movement records explain physical history; reservations and sales events explain commitments. None of those read models grants permission or guarantees that a later posting will still be eligible.

One multi-page navigation or a group of independently fetched cards is not automatically one consistent database snapshot. Document 23/30 must define observation semantics where totals/rows need a common point. Lists use page/pageSize conventions and deterministic ordering from document 06. A view refresh timestamp is not a stock-event timestamp.

## 6. Common command and transaction flow

### 6.1 Lifecycle of one submitted intent

```mermaid
sequenceDiagram
    autonumber
    participant UI as Owner UI and coordinator
    participant API as Express boundary
    participant Service as Owning operation service
    participant DB as MongoDB replica set
    UI->>UI: Review and freeze intent, revision and operation key
    UI->>UI: Record minimal recovery marker before dispatch
    UI->>API: Protected command with credentials and CSRF
    API->>API: Validate transport and current authorized scope
    API->>Service: Validated intent and trusted context
    Service->>DB: Resolve scoped accepted-operation identity
    alt Matching operation already accepted
        DB-->>Service: Committed result linkage
        Service->>Service: Apply current read authorization/projection
        Service-->>API: Existing accepted result, no new effect
    else New intent
        Service->>DB: Begin coordinated transaction
        Service->>DB: Revalidate state, revision, scope and shared controls
        Service->>DB: Sequential document, stock, audit and operation writes
        alt Preconditions and writes succeed
            Service->>DB: Commit all required effects together
            DB-->>Service: Accepted commit
            Service-->>API: Committed result identity and permitted DTO
        else Definitive rejection or aborted transaction
            Service->>DB: Abort any uncommitted effects
            Service-->>API: Documented rejection/conflict
        end
    end
    API-->>UI: Response may arrive or be lost
    UI->>UI: Accepted, rejected or uncertain outcome
    UI->>UI: Refresh affected views separately from posting acceptance
```

The diagram covers commands requiring posting identity; it does not require every harmless edit to create a stock operation. A commit whose outcome cannot be confirmed belongs to the uncertain/reconciliation path in section 10, not the definitive-abort branch. Exact server processing, duplicate-claim visibility and driver error classification must be defined in document 31.

### 6.2 Transaction ownership and required controls

One operation service starts the transaction and passes the same database session to its document repositories and inventory public operations. The boundary includes the source state, applicable balances/reservations, physical movements, required timeline/audit facts and accepted-operation linkage. No collaborator independently commits part of a posting, and operations within the session run sequentially.

The selected posting policy in document 05 uses primary reads, snapshot read concern and majority write concern, with exact supported options/retry bounds to be qualified in document 31. Conditional predicates and inspected write results protect quantity/state revisions. Roll back a failed multi-line confirmation rather than retain successful allocations from earlier lines.

Reads of totals, absence or mutable eligibility need the shared conflict boundaries selected in document 05. Warehouse creation and downgrade must modify common workspace control state; transfer admission/state and downgrade coordinate on that boundary; currency edit and first posting coordinate on workspace posting/currency state. Count freshness conflicts on the durable balance revision. Archive and dependent admission require the relevant eligibility protocol.

A transaction that reads a predicate and writes only unrelated documents does not establish these guarantees. Neither UI review nor a disabled button is a lock. Exact control fields, update order, indexes and error/retry semantics belong in documents 29-31; do not substitute a process-memory mutex or a new distributed-lock service.

## 7. Purchase-to-receipt and order-to-shipment flows

### Purchasing

The owner saves a PO draft containing supplier, receiving warehouse, expected date and bounded lines. Issuing it records expected supply without physical stock. Purchase detail/read models expose original ordered, received, closed and remaining quantities.

For a partial receipt, the browser freezes the quantities arriving now and valid destination-bin choices against the source PO/line identities. `purchasing/` revalidates remaining quantities, active resources and source revision, coordinates the transaction, and invokes inventory's positive stock effects. The commit stores the receipt, advances PO progress, updates receiving balances, appends physical movements and retains accepted identity. The UI then refreshes PO/receipt, inventory, movement, incoming/report/dashboard and applicable workspace-lock state.

Concurrent receipts and remainder closure must coordinate on the same PO progress so ordered quantities cannot be exceeded. Cancellation of an eligible unreceived PO or closure of an outstanding remainder updates expected supply/history without a physical movement; closure requires its reason. One PO may have multiple legitimate receipt records. Equal quantities with a new key are not automatic proof of a retry.

### Sales and fulfillment

The owner saves one-warehouse sales drafts with customer, ship date and bounded quantity/price lines. Confirmation asks `sales/` to commit the full order. It validates current availability and uses inventory's reservation operations in one transaction, recording commitments and sales timeline events without physical movements.

A shortage on any line leaves Draft and every balance/reservation unchanged. Picking records preparation only. Full shipment then validates the matching order commitments and eligible picked state, creates the shipment, reduces both on hand and reserved once, and records physical movements/timeline/result linkage atomically.

Canceling an unshipped order releases its commitments and follows the required return-to-assigned-bin workflow for picked goods. It must conflict safely with shipment; it cannot become a shipped-order returns operation. Current availability/read models refresh after acceptance, while historical order-line snapshots remain unchanged by later product/contact edits.

### Required stock effects

| Accepted action | Current-state change | Durable explanation |
| --- | --- | --- |
| PO issue | Expected/open purchase quantities only. | PO state and required actor/time context; no physical movement. |
| Receipt | Receiving-bin on hand increases. | Receipt, PO progress, positive movements and accepted identity. |
| Sales confirmation | Reserved increases for the complete order; on hand unchanged. | Reservations, order state and sales events; no physical movement. |
| Pick | Preparation state changes; stock quantities unchanged. | Order preparation/history facts. |
| Ship | Matching on hand and reserved decrease. | Shipment, terminal commitment state, negative movements and accepted identity. |
| Unshipped cancellation | Matching reserved quantities release; on hand unchanged. | Order state, release events and required picked-item return handling. |

The proposal's receive-to-ship arithmetic remains AS-001 in document 02. This flow does not create a second seed dataset, new persisted states, partial sales shipments or split fulfillment.

## 8. Warehouse transfer and count flows

### 8.1 Two-step transfer

```mermaid
flowchart LR
    Draft["Pro transfer draft<br/>Distinct source/destination"] --> Dispatch["Dispatch transaction<br/>Validate available source allocations"]
    Dispatch --> Transit["In transit<br/>Source on hand reduced<br/>Unavailable at either warehouse"]
    Transit --> Receive["Destination receipt transaction<br/>Validate destination bins"]
    Receive --> Received["Received<br/>Destination on hand increased once"]
    Draft --> Cancel["Draft cancellation<br/>No physical stock effect"]
```

`transfers/` owns transfer state/allocations and invokes inventory public operations. Dispatch and receipt have distinct accepted identities and physical movement legs. Transit is derived from the transfer's committed evidence; it is not reserved sales stock, a second mutable balance store or a fake warehouse consuming plan capacity.

After dispatch, the record persists until completion. Retrying destination receipt cannot add stock twice. Total bin on hand plus transit is conserved for transfer-only changes when read at a consistent point. Pro eligibility and unfinished-transfer blockers coordinate with plan changes under the shared workspace protocol.

### 8.2 Count, review and adjustment

`counts/` captures expected stock and a durable balance identity/revision under the count contract. The owner enters the physically counted quantity, then reviews the server-defined variance. A numeric match alone cannot establish freshness if stock changed and later returned to the same value.

Posting validates count state/review, current balance revision, required reason and reservation floor in one transaction. A nonzero accepted variance changes on hand and creates a linked signed movement; zero variance records completion without a physical movement. A stale count requires review/recount. An adjustment below reservations is rejected with authorized blocking-order context.

Inventory retains normal zero-balance identities/revisions as specified in document 05. Guarded first-row/count-snapshot behavior and exact line/revision representations must be finalized in documents 22/29/31. The UI cannot replace expected stock, silently refresh the reviewed baseline or edit balances directly to force acceptance.

## 9. Simulated plans, reports and portfolio data

### 9.1 Plan and workspace changes

`billing/` reads current workspace plan plus authorized warehouse usage and unfinished-transfer facts. The owner explicitly requests a simulated change. The service rechecks current blockers inside the shared coordination boundary and changes the canonical workspace plan only when eligible. There is no payment-provider request or real charge.

Starter has one active warehouse; Pro permits up to three and adds transfer operations/report CSV. Downgrade requires one active warehouse and no unfinished transfers. Completed transfer/history reads remain available afterward, while new gated actions are denied. An old accepted transfer replay/result is authorized history, not a new transfer admission.

Workspace/profile settings use their owning service. Base currency is chosen before first posting and locked through the shared workspace protocol; timezone changes affect permitted formatting/report interpretation rather than rewrite event instants or historical money. Exact first-posting and unfinished-state definitions remain the existing Q-004/Q-009 decisions.

### 9.2 Reports and export

Dashboard/reports compose authorized canonical reads: current stock from balances, commitments from reservations, incoming from PO progress, transit from transfers and physical history from movements. Low-stock and date/observation semantics remain in documents 17/23/30. No background projection service, independently editable report total or accounting/valuation engine is introduced.

A report request validates filters, access and pagination. A Pro CSV request applies the same authorized matching-row query across pages under the selected bounded synchronous export contract. Define observation/row/size/time limits before accepting an export; do not hold a stock-posting transaction open during a browser download.

Successful export returns a safely encoded CSV attachment; early failures use Problem Details and late transfer failures cannot become a successful partial report. The client does not place downloaded CSV in query persistence/recovery storage. Export admission versus plan changes is an explicit document 24/31 policy, and public demo CSV remains Q-007.

### 9.3 Public assets

Synthetic sample records support the read-only demo and final application captures. WebP screenshots are reviewed static assets under `frontend/public/images/screenshots/`, served with the landing application. They must come from the same seeded operational workspace and must not expose private contacts/actors. Capturing an image does not establish API isolation, stock correctness or accessibility acceptance.

## 10. Failure, retry and client-recovery flow

Accepted physical effects and `posting_operations` linkage commit together. Driver/server retry rules preserve one business operation identity; client retries must not generate a new key merely because a response was lost. Source state and unique effect identities add duplicate protection, but multiple legitimate partial receipts still need distinct, preserved intent identities.

| Failure point | Architectural outcome / recovery boundary |
| --- | --- |
| Locally blocked before Fetch | No request dispatched by that attempt; keep editing/review as appropriate. |
| Documented definitive validation/domain rejection | No accepted effect for that intent under the API contract; preserve useful edits and refresh relevant facts. |
| Failure within an aborted posting | All uncommitted stock/document effects roll back; return the classified conflict/rejection if known. |
| Commit or response outcome uncertain | Keep the original identity; reconcile accepted operation/source state under current authorization. Do not assert rollback. |
| Committed result, response lost | Durable identity/result linkage supports matching lookup/replay without another effect. |
| Accepted response, view refresh fails | The business action remains accepted; show its result and a separate read-refresh warning. |
| Later attempt fails auth/CSRF/revision | That attempt's rejection does not resolve an earlier uncertain attempt. Re-establish access and inspect the original operation. |
| Access changes while requests complete | Retire old cache/UI scope; late results cannot populate the new context or change its session state. |
| Database/host outage | Reads show appropriate unavailable/stale state; no automatic client queue submits stock work on reconnection. |

Document 07's operation coordinator freezes payload/key/revision in memory and records only minimal scoped identifiers in tab-lifetime sessionStorage before dispatch. It does not persist quantities, contact details, full payloads, DTOs or credentials. On reload, resolve server access first, validate matching marker scope and use the contract-defined result/source lookup. Without the original payload, do not reconstruct a replay from newly edited values.

Lookup absence while another request may be committing is not automatically proof of no effect. Document 31 must define definitive terminal/no-effect semantics and bounded recovery attempts. Keep an unresolved result visible when those attempts are inconclusive. Closing a tab may lose client metadata; durable server history remains, but the POC does not promise cross-device intent recovery.

Current authentication and read permissions apply to all result lookups/replays. Matching accepted results are reconciled before treating their original revision or former plan as a new-command rejection. Conflicting payload/key reuse fails. Neither query-cache clearing nor request cancellation reverses an accepted database operation.

## 11. Process lifecycle, setup and recovery operations

`backend/src/app.ts` composes the testable HTTP application without starting listeners or running setup. `server.ts` validates environment configuration, initializes the selected database/session/log adapters and starts the API under the configured deployment arrangement. Required index/readiness checks must not silently perform destructive schema/index maintenance.

Keep startup/readiness and operational diagnostics separate from public business endpoints. Readiness should reflect required database/session dependencies without disclosing credentials or internal topology. Shutdown stops new admission and handles in-flight work within documented bounds; a connection ending during commit still uses the same uncertain-outcome recovery model. Document 35/36 owns exact health paths, deadlines and host-specific procedures.

Owner provisioning is a controlled command using deployment configuration. Demo seed commands use stable sample identities and normal domain/inventory transaction protections, including opening-balance adjustments. Normal reruns preserve existing owner credentials, private/user-edited records and stock-effect identity. No install/startup hook resets a database or creates stock repeatedly.

Migration/index changes are reviewed operations under `backend/src/scripts/database/`; host/local configuration belongs in the selected `ops/` areas from document 04. Backup/restore procedures preserve coherent source, balance, reservation, movement and accepted-operation state. Validate reconciliation and decide restored-session handling before writes resume. The actual Atlas tier/backup route, target privileges and recovery objectives remain documents 35/36 decisions.

No operator reset/migration/restore endpoint is exposed publicly by this architecture. Exact commands and authorization/target safeguards must exist before those procedures are run.

## 12. Deployment and observability boundaries

| Area | Selected boundary / evidence limitation |
| --- | --- |
| Build graph | Compile `@stockroom/contracts` before web/API consumers; deploy resolvable runtime contracts, compiled API and built web assets. |
| HTTP delivery | One HTTPS origin; configured `/api` handling and SPA fallback; actual static/proxy product remains document 35's choice. |
| API process | One initially selected Express process; multi-process deployment needs reviewed shared rate-limit/session/control behavior before equivalent protection is claimed. |
| Database | Atlas for deployment and isolated real replica set for integration; exact managed/local versions and native/runtime compatibility must be recorded. |
| Browser persistence | HttpOnly session cookies plus the narrow marker policy; no persisted private QueryClient or offline mutation queue. |
| Logs | Pino request/application correlation with explicit redaction; no secrets, session/CSRF values, raw posting bodies or private dumps. |
| Metrics/health | Useful error, request and posting-result observations defined in document 36; no invented uptime/performance guarantees. |
| Evidence | Commands/procedures, revision/configuration, actual assertions/results and limitations under the agreed evidence conventions. |

Request IDs correlate an HTTP exchange; operation keys identify business intent; document IDs identify domain records. None is an authorization token. Log safe relationships between them without publishing key/payload/session data or changing a stock outcome through a monitoring side effect.

Business records, physical movements and sales timeline events are persisted facts, not a message bus. No worker, Redis, event broker, distributed lock, WebSocket stock stream, carrier/payment integration or paid monitoring service is required by the current architecture. Session expiration/database maintenance follows its adapter/platform behavior; it is not permission to add an application job system.

## 13. End-to-end invariants and qualification

| System obligation | Required future evidence | Requirements/scenarios |
| --- | --- | --- |
| Correct receive-to-ship flow | Proposal quantity sequence reconciles PO progress, reservations, physical stock and linked movements. | BR-001, BR-002, BR-006 through BR-012, BR-018, BR-019; AS-001. |
| Atomic conditional stock admission | Real replica-set failure/race checks for receipt bounds, full-order shortage rollback and last-unit competition. | BR-007, BR-009, BR-021, BR-022; AS-002, AS-003, AS-004. |
| Durable accepted outcomes | Duplicate/restart/response-loss cases preserve identity and produce no additional stock effects. | BR-023; AS-005. |
| Transfer/count integrity | Transit conservation, one-time destination receipt, protected dispatched state, count freshness/floor and zero-variance behavior. | BR-013 through BR-017; AS-007, AS-008. |
| Plan/currency/archive coordination | Concurrent warehouse/transfer admission versus downgrade, currency edit versus first posting, and archive versus dependent use remain safe. | BR-005, BR-020, BR-026, BR-027; AS-009, AS-011, AS-012, AS-015. |
| Workspace/demo protection | Guessed/foreign IDs, write attempts, aggregates, exports and result lookups cannot cross access boundaries. | BR-024; NFR-003; AS-010. |
| Client/server consistency | Late completions, access retirement, dirty forms, accepted-refresh-failed and uncertain-outcome recovery remain distinct and safe. | NFR-007, NFR-008; AS-005, AS-010, AS-017. |
| Reports and public portfolio | Matching-row CSV filters, safe output, read-only demo and real synthetic screenshot flow agree with actual records. | FR-REP-002, FR-REP-003, FR-PUB-003, FR-DEM-001; AS-013, AS-017. |
| Reproducible operation/recovery | Guarded idempotent seeding, same-origin runtime configuration and coherent restore/reconciliation are verified. | FR-SED-001, FR-SED-002; NFR-013, NFR-015, NFR-016; AS-016, AS-018. |

These obligations are planned, not passed checks. Document 34 defines fixtures/procedures; [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) binds real tasks, checks and evidence; [Implementation/RELEASE_ACCEPTANCE_CHECKLIST.md](Implementation/RELEASE_ACCEPTANCE_CHECKLIST.md) consolidates release readiness. A diagram, package install, mock transaction or captured screen does not independently prove an end-to-end invariant.

The five proposal milestones remain foundation, purchase-to-receipt, order-to-shipment, warehouse operations and portfolio release. Their agreed 14 phase directories and 30 sprint files are indexed in [README.md](README.md). This architecture supplies cross-module context for those future plans; it does not create task IDs, estimates, completion percentages or permission to deploy.

## 14. Remaining design dependencies

| Owner | Required detail before dependent implementation/qualification |
| --- | --- |
| Documents 12/13 | Exact owner/session/CSRF lifecycle, context/status policy, demo projection and browser-marker privacy/retention. |
| Documents 14-22 | Catalog/archive semantics, active linked-resource rules, allocation, physical-return handling, transfer receipt representation and count scope. |
| Documents 17/23/24/25 | Incoming/transit/low-stock/report interpretation, filter/observation semantics, export admission, unfinished-transfer and demo CSV policy. |
| Document 29 | Exact persisted fields/types, snapshots, line/effect identities, revisions/shared control state, indexes and validators. |
| Documents 30/31 | Endpoint/action/error schemas, revision/key binding, result/replay/lookup contracts, write ordering, concern options and bounded retry/recovery. |
| Documents 26-28/34 | Exact tokens/components/screens, browser/layout/accessibility matrix and reproducible interaction checks. |
| Documents 32/34-36 | Seed/test data, replica-set/host setup, native-module/runtime checks, workload limits and available backup/restore route. |

These retain the existing Q items and document responsibilities rather than silently settling unknown contracts. The architecture makes no new hosting purchase, background service, public endpoint, staff role or deferred module part of the POC. Preserve the agreed filenames and one-file authoring boundary as the remaining specifications are requested.

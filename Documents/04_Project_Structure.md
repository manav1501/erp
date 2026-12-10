# 04 - Project Structure

**Qualification routing (DEC-023, 2026-12-09):** P00–P13 own implementation; all test authoring/execution, evidence, accessibility/AT qualification and formal reconciliation now belong to [P14](Implementation/Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Earlier phase labels in procedure/traceability tables identify source context and route through the [migration index](Implementation/Phase_14_Verification_Testing_and_Reconciliation/MIGRATION_INDEX.md). They do not gate implementation completion. Product requirements and independent proof obligations are unchanged.


> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-02 (Asia/Calcutta)\
> Location: `Documents/04_Project_Structure.md`\
> Status: selected source-layout and package-boundary specification; no application scaffolding or build verification performed.


**Observed source slice (2026-12-09):** the workspace/manifests/lockfile already exist. Current P03 code includes product services/routes under `backend/src/modules/products/`, shared contact services/routes under `backend/src/modules/contacts/` with supplier/customer canonical records, warehouse/bin services under `backend/src/modules/warehouses/`, `frontend/src/lib/api/catalogApi.ts`, and pages under `frontend/src/pages/private/products/`, `contacts/` and `warehouses/`. These paths are source observations, not proof of complete planned module/API/UI acceptance. Inspect and extend them before adding another implementation. The remaining target tree below is design intent; PROGRESS/HANDOFF own current state.

## 1. Purpose and scope

This document defines where Stockroom source code, configuration, tests, assets and operational tooling belong. It assigns package/module ownership so future agents can implement the requirements without duplicating stock rules, mixing browser/server code or creating competing documentation trees.

The product baseline comes from the [proposal](../Stockroom_ERP_Project_Proposal.md), [project overview](01_Project_Overview.md) and [features and requirements](02_Features_and_Requirements.md). The selected packages, versions, ESM direction and pnpm approach remain owned by [03_Tech_Stack.md](03_Tech_Stack.md). Follow [AGENTS.md](../AGENTS.md) and preserve the agreed documentation inventory in [README.md](README.md).

The trees below specify intended locations, not existing implementation. Representative files illustrate placement; they are not a request to generate every listed file or empty directory immediately. Create a source file when an authorized task needs it. This request authors only `Documents/04_Project_Structure.md`.

Exact database fields/indexes, API schemas, lifecycle enums and posting contracts belong in documents [05](05_Database_Design.md), [06](06_API_Design.md), [29](29_Data_Model_Spec.md), [30](30_API_Contract_Spec.md) and [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md). Naming a model or service here does not settle a missing contract in those documents.

## 2. Workspace and package ownership

Use a private pnpm workspace with these package identities. The root coordinates tooling; web and API dependencies remain in their respective manifests.

| Location | Package name | Responsibility | Direct dependency boundary |
| --- | --- | --- | --- |
| Repository root | `@stockroom/workspace` | Root scripts, common lint/format tooling and browser-test orchestration. | Tooling/dev dependencies; contracts may be a dev dependency for root tests. |
| `frontend/` | `@stockroom/web` | React/Vite public pages, private workspace and read-only demo UI. | Browser dependencies and `@stockroom/contracts`. |
| `backend/` | `@stockroom/api` | Express API, authorization, domain services, persistence and controlled scripts. | Server dependencies and `@stockroom/contracts`. |
| `packages/contracts/` | `@stockroom/contracts` | Shared runtime Zod schemas, DTO types and contract constants. | Zod and suitable development tooling; no application package dependency. |

Set `private: true` on all four manifests. Workspace package globs are `frontend`, `backend` and `packages/*`. Both application manifests reference contracts using `workspace:*`; do not resolve the internal package from a public registry. Use one root lockfile and the runtime/package-manager pins already selected in document 03. [pnpm workspace documentation](https://pnpm.io/workspaces).

The root is not a place to hide application dependencies so undeclared imports happen to resolve. Each package must declare what it directly imports. Additional workspace packages require a concrete shared responsibility and an authorized architecture change; the POC starts with the three packages above.

## 3. Repository-level layout

The documentation branch is intentionally abbreviated here. Its complete filenames and nested phase/sprint inventory remain exactly those in `Documents/README.md`.

```text
ERP/
├── AGENTS.md
├── README.md
├── Stockroom_ERP_Project_Proposal.md
├── Stockroom_ERP_Project_Proposal.pdf
├── Documents/
│   ├── README.md
│   ├── 01_Project_Overview.md
│   ├── 02_Features_and_Requirements.md
│   ├── 03_Tech_Stack.md
│   ├── 04_Project_Structure.md
│   └── Implementation/
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── .node-version
├── .gitignore
├── .editorconfig
├── eslint.config.mjs
├── prettier.config.mjs
├── .prettierignore
├── tsconfig.base.json
├── playwright.config.ts
├── frontend/
│   ├── package.json
│   ├── index.html
│   ├── vite.config.ts
│   ├── vitest.config.ts
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.node.json
│   ├── components.json
│   ├── .env.example
│   ├── public/
│   ├── src/
│   └── tests/
├── backend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── tsconfig.test.json
│   ├── vitest.config.ts
│   ├── .env.example
│   ├── src/
│   └── tests/
├── packages/
│   └── contracts/
│       ├── package.json
│       ├── tsconfig.json
│       ├── vitest.config.ts
│       ├── src/
│       └── tests/
├── tests/
│   ├── e2e/
│   └── fixtures/
├── scripts/
└── ops/
    ├── local/
    └── deployment/
```

`scripts/` holds repository orchestration/check helpers only when needed. Business seed/provisioning commands belong to the API package so they use its validated configuration and services. `ops/local/` holds the selected replica-set configuration; `ops/deployment/` holds configuration for the actual chosen host when document 35 defines it. These folders do not select Docker, a CI provider or a hosting service.

Root `README.md` is the planned developer entry point; `Documents/README.md` is the specification index. Do not duplicate the document set under a second `docs/` folder or copy reference-project rule files into Stockroom.

## 4. Frontend organization

### 4.1 Source layout

```text
frontend/src/
├── main.tsx
├── app/
│   ├── App.tsx
│   ├── providers/
│   ├── router/
│   └── layouts/
├── pages/
│   ├── public/
│   ├── dashboard/
│   ├── products/
│   ├── suppliers/
│   ├── customers/
│   ├── warehouses/
│   ├── inventory/
│   ├── purchasing/
│   ├── sales/
│   ├── transfers/
│   ├── counts/
│   ├── reports/
│   └── settings/
├── features/
│   ├── auth/
│   ├── workspace/
│   ├── billing/
│   ├── dashboard/
│   ├── products/
│   ├── suppliers/
│   ├── customers/
│   ├── warehouses/
│   ├── inventory/
│   ├── purchasing/
│   ├── sales/
│   ├── transfers/
│   ├── counts/
│   ├── reports/
│   ├── landing/
│   └── demo/
├── components/
│   ├── ui/
│   ├── forms/
│   ├── tables/
│   └── feedback/
├── hooks/
├── lib/
│   ├── api/
│   ├── query/
│   └── formatters/
├── styles/
│   ├── index.css
│   └── tokens.css
└── assets/
```

| Area | Responsibility |
| --- | --- |
| `main.tsx` | Browser bootstrap; mount the application. |
| `app/providers/` | Query client, session/access-context and other actual application providers. |
| `app/router/` | React Router composition, route boundaries and not-found behavior. |
| `app/layouts/` | Public layout, private workspace shell and visible read-only demo framing. |
| `pages/` | Route-level composition of feature views, parameters and navigation. Keep these files thin. |
| `features/<domain>/` | Domain-specific API functions, queries/mutations, forms, tables and detail views. |
| `components/ui/` | Reviewed shadcn/Radix-backed primitives acquired with the selected CLI. |
| Other `components/` subfolders | Shared form/table/status patterns used by multiple features. |
| `hooks/` | Cross-feature browser hooks; feature-specific hooks stay with the feature. |
| `lib/api/` | Native Fetch transport, credentials, CSRF attachment, error decoding and approved operation-retry support. |
| `lib/query/` | Query client setup and genuinely shared key/invalidation conventions. |
| `lib/formatters/` | Currency, quantity and timezone presentation; authoritative inventory results still come from the API. |
| `styles/` | Tailwind entry and semantic tokens, following documents 08/26. |
| `assets/` | Source-imported static assets processed by the web build. |

Feature folders may use `api.ts`, `queries.ts`, `queryKeys.ts`, `components/` and `forms/` as needed. Use PascalCase component filenames and `useXxx.ts` hooks. Do not create a directory hierarchy or generic abstraction for a single trivial function.

### 4.2 Routes and feature reuse

Place `LandingPage.tsx`, `LoginPage.tsx` and `DemoEntryPage.tsx` under `pages/public/`. Place operational route wrappers under their matching domain, such as `pages/purchasing/PurchaseOrdersPage.tsx`, `pages/purchasing/ReceiptsPage.tsx`, `pages/sales/SalesOrdersPage.tsx` and `pages/sales/ShipmentsPage.tsx`. Workspace/profile and billing pages belong under `pages/settings/`.

Preserve the entry routes in document 02: `/`, `/login`, `/demo`, `/app` and the documented `/app/...` module paths. Document 28 must define detail/action suffixes and demo navigation paths. A frontend folder name is not a new public route or API endpoint.

Reuse operational view components for private and supported demo reads. `features/demo/` owns demo entry/context/indicator behavior, not a copied catalog, second inventory engine or parallel set of operational pages. Give shared views an explicit access context so mutation controls and API/query paths are appropriate to the current mode. Express remains the enforcement boundary even if a visitor bypasses the UI.

Keep server state in TanStack Query and draft form state in React Hook Form/local state. Query keys must distinguish private/demo mode, workspace scope and relevant filters; session changes must not reveal cached data from the previous context. Stock-posting retries must preserve the operation identity specified in document 31 rather than silently create a new request identity.

### 4.3 Public assets

Use `frontend/public/images/screenshots/` for final WebP captures of the synthetic dashboard, warehouse inventory and sales-order/picking or shipment views. Descriptive filenames such as `dashboard.webp` are asset destinations, not existing screenshots or evidence. Keep sample/private database exports, credentials and test traces out of public assets.

## 5. Backend organization and ownership

### 5.1 Source layout

```text
backend/src/
├── app.ts
├── server.ts
├── config/
│   └── env.ts
├── http/
│   ├── router.ts
│   ├── middleware/
│   ├── errors/
│   └── types/
├── infrastructure/
│   ├── database/
│   ├── sessions/
│   └── logging/
├── domain/
│   ├── money.ts
│   ├── quantity.ts
│   └── errors.ts
├── policies/
│   └── planPolicy.ts
├── modules/
│   ├── auth/
│   ├── workspaces/
│   ├── products/
│   ├── suppliers/
│   ├── customers/
│   ├── warehouses/
│   ├── inventory/
│   ├── purchasing/
│   ├── sales/
│   ├── transfers/
│   ├── counts/
│   ├── dashboard/
│   ├── reports/
│   ├── billing/
│   └── demo/
├── scripts/
│   ├── provisionOwner.ts
│   ├── seedDemo.ts
│   ├── seedData/
│   └── database/
└── types/
```

`app.ts` composes an injectable/testable Express application without opening a listener. `server.ts` owns process startup, validated configuration, database/session-store wiring, listening and shutdown. Tests import the application factory with explicit test dependencies; importing a model or service must not start the server, connect to a live database or run seeds.

`config/` validates runtime inputs. `http/` handles transport concerns: request context, session/CSRF integration, authorization boundaries, validation errors and route composition. `infrastructure/` owns concrete database, session-store and log adapters. `domain/` holds small server-only pure helpers shared by real consumers. `policies/planPolicy.ts` holds pure eligibility decisions using trusted supplied facts; it cannot turn client claims into authoritative plan/usage state.

### 5.2 Canonical module ownership

| Module | Canonical responsibility | Specification / requirements |
| --- | --- | --- |
| `auth/` | User identity/password/provisioning logic and sign-in/out coordination. Session-store mechanics stay in infrastructure. | Document 12; FR-ACC-001, FR-ACC-002. |
| `workspaces/` | Workspace profile/status/currency/plan fields and checked workspace persistence operations. | Documents 12/24/29; FR-ACC-003, FR-ACC-004, BR-005. |
| `products/` | Product model, catalog operations and workspace SKU identity. | Document 14; FR-CAT-001 through FR-CAT-003. |
| `suppliers/`, `customers/` | Their respective contact records and authorized related-record queries. | Document 15; FR-CON-001, FR-CON-002. |
| `warehouses/` | Warehouse and bin models, relationships, usage queries and archive checks. | Document 16; FR-WHS-001, FR-WHS-002. |
| `inventory/` | Canonical balances, reservations and physical movement persistence; common stock mutation/query operations and posting-key support under documents 29/31. | Documents 17/29/31; FR-INV-001 through FR-INV-004 and stock BR rules. |
| `purchasing/` | Purchase orders, receipts, purchase state/quantities and receive/close/cancel orchestration. | Document 18; FR-PUR-001 through FR-PUR-006. |
| `sales/` | Sales orders, order timeline, picking and shipment records/operations. Inventory owns reservation/balance persistence. | Documents 19/20; FR-SAL-001 through FR-SAL-004, FR-FUL-001 through FR-FUL-004. |
| `transfers/` | Transfer records, dispatch/receipt state and orchestration; transit representation follows the exact data contract. | Document 21; FR-TRF-001 through FR-TRF-004. |
| `counts/` | Count snapshots/review/posting state and adjustment orchestration. | Document 22; FR-CNT-001 through FR-CNT-004. |
| `dashboard/` | Authorized operational summaries and drilldown parameters; no second balance store. | Document 23; FR-DSH-001, FR-DSH-002. |
| `reports/` | Filtered report read models and safe, eligible CSV generation. | Document 23; FR-REP-001 through FR-REP-003. |
| `billing/` | Simulated plan-change orchestration, usage/blocker aggregation and benefits. Workspace remains the canonical plan record; there is no payment ledger. | Document 24; FR-PLN-001 through FR-PLN-004. |
| `demo/` | Bind public access to the configured sample workspace, select safe read responses and reject mutation access. Reuse domain read services. | Document 25; FR-DEM-001 through FR-DEM-003. |

Grouping purchase orders/receipts and sales orders/fulfillment into cohesive modules does not merge their document types, screens or specification responsibilities. Define each required record once. Do not create a second shipment model under a new `fulfillment/` module or reservation model under `sales/` without an explicit ownership change.

### 5.3 Representative module layering

The following illustrates purchasing placement. It does not define schemas, endpoint shapes or mandatory class/interface boilerplate.

```text
backend/src/modules/purchasing/
├── purchasing.routes.ts
├── purchasing.controller.ts
├── purchasing.public.ts
├── purchasing.validation.ts
├── purchasing.mapper.ts
├── models/
│   ├── purchaseOrder.model.ts
│   └── receipt.model.ts
├── repositories/
│   ├── purchaseOrder.repository.ts
│   └── receipt.repository.ts
└── services/
    ├── createPurchaseOrder.ts
    ├── issuePurchaseOrder.ts
    ├── receivePurchaseOrder.ts
    └── closePurchaseRemainder.ts
```

Routes bind middleware and controllers. Controllers translate validated HTTP requests into service calls and DTO responses. Services enforce domain rules and coordinate transactions. Repositories implement scoped persistence using the caller's transaction session when required. Mappers produce explicit public/private/demo-safe DTOs instead of exposing raw Mongoose documents.

`<module>.public.ts` exposes the small service/query/type surface needed by other modules. `<module>.routes.ts` is the separate HTTP composition entry point. A sibling module must not import another module's model, repository or controller directly. Within the owning module, use ordinary internal imports. Keep public entries free of startup side effects and dependency cycles.

Server-specific validation adds checks appropriate to authenticated context and operation rules; shared request schemas remain in contracts. Do not duplicate competing Zod DTO definitions or put database queries into browser-shared validators.

## 6. Transaction ownership and cross-module collaboration

One operation service owns the complete posting transaction. For example, `purchasing/services/receivePurchaseOrder.ts` coordinates the purchase/receipt changes and calls inventory's public stock operations in the same transaction. The infrastructure transaction runner manages the database session; collaborators receive it explicitly and do not start independent nested transactions or commit early.

The intended flow is:

```text
HTTP middleware -> controller -> owning operation service
                                   |
                                   +-> transaction runner
                                         +-> owning document repository
                                         +-> inventory public operations
                                         +-> required audit/operation records
                                   |
                                   +-> committed result mapped to response DTO
```

Only inventory-owned mutation code changes canonical balances/reservations or creates physical movements. Purchasing, sales, transfers, counts, opening-stock and seed operations use that boundary. The inventory module accepts stock-operation inputs defined by document 31; it does not import purchasing/sales controllers or own their business lifecycles. Read/write order, retry/result persistence and exact bookkeeping schemas remain in documents 29-31.

The operation service must reload/revalidate mutable authorization, linked-resource, entitlement, revision and stock preconditions within the required consistency boundary. A middleware precheck or an object loaded before the transaction is insufficient for a race-sensitive rule. Collaborators execute transaction operations sequentially as required by document 03.

Billing composes workspace, warehouse-usage and transfer-state public queries/operations. Warehouse/transfer/report actions use the shared pure plan policy plus authoritative workspace facts, rather than importing billing's plan-change controller. This keeps operational enforcement separate from the billing screen and avoids a billing-to-warehouse-to-billing dependency cycle. Exact concurrency protection belongs in document 31.

Keep inventory's shared stock primitives independent of purchasing/sales/warehouse orchestration. An operation coordinator resolves active-bin/product/workspace facts through the owning public queries within its transaction, then invokes stock primitives with trusted server-side inputs. Warehouse archival can use inventory's read surface without making the stock primitives import the archival service. If two coordinators genuinely need reciprocal facts, supply a narrow read dependency at application composition rather than creating mutually importing public barrels. Do not move ownership or duplicate a query model merely to hide a cycle.

Reports/dashboard may compose public read queries. A necessary cross-collection aggregation belongs in an explicitly scoped read repository owned by reports/dashboard using canonical collection contracts; it must not gain write access or duplicate model ownership. Stock aggregates must not be recomputed from incomplete client pages.

## 7. Shared contracts and package exports

### 7.1 Source responsibility

```text
packages/contracts/src/
├── index.ts
├── common/
├── auth/
├── workspaces/
├── products/
├── contacts/
├── warehouses/
├── inventory/
├── purchasing/
├── sales/
├── transfers/
├── counts/
├── reports/
├── billing/
└── demo/
```

Place runtime request/response schemas, inferred DTO types and contract constants in these areas. `common/` holds actual shared pagination, error, identifier or scalar contracts once documents 29/30 define them. Shared contacts schemas may serve distinct supplier/customer modules. Sales contract areas cover both orders and fulfillment without conflating their DTOs.

Do not place Mongoose models, Node-only cryptography, environment readers, Express session types, React components, Fetch singletons or authoritative stock-posting logic in contracts. Server-trusted request context is a backend type; a browser-visible access-context DTO is not proof of authorization.

### 7.2 Runtime/export contract

Compile contracts from `src/` to `dist/` as ESM JavaScript plus `.d.ts` declarations. Both API and web consume the built package's declared exports. Do not rely on Vite transpiling raw workspace TypeScript while the production API expects a different package shape.

Declare `type: module`, a root export and explicit domain subpath exports as they are implemented. For example, `@stockroom/contracts/inventory` maps its types to `./dist/inventory/index.d.ts` and runtime import to `./dist/inventory/index.js`. A root entry maps to `./dist/index.d.ts` and `./dist/index.js`. Restrict consumers to exported paths; do not expose `src/*`, `dist/*` or unrestricted internal files as an accidental API. [Node package entry-point documentation](https://nodejs.org/api/packages.html).

Use Node-compatible relative `.js` specifiers in emitted-package TypeScript sources where required by the selected NodeNext configuration. Use package exports for cross-package imports, not `../../packages/contracts/src/...`. A frontend-only `@/` alias may map to `frontend/src/` in both Vite and the frontend compiler configuration; no backend alias is selected initially. TypeScript `paths` alone does not rewrite emitted imports. [TypeScript paths documentation](https://www.typescriptlang.org/tsconfig/paths.html).

## 8. Import and dependency rules

| Importing area | Allowed dependency direction | Prohibited shortcut |
| --- | --- | --- |
| Contracts | Its own modules and declared browser-safe runtime dependency, currently Zod. | Importing web/API code, secrets, Mongoose or Node-only adapters. |
| Frontend application | Shared contracts, frontend features/shared UI and declared browser libraries. | Backend imports, database access or private environment values. |
| Frontend shared UI/lib | Contracts and appropriate lower-level frontend utilities. | Importing route pages or a feature merely to obtain a generic component. |
| Frontend page composition | Feature public exports and shared UI; route context. | A second implementation of feature business rules. |
| Backend HTTP layer | Public route/controller/service composition and shared request schemas. | Direct stock mutation or unscoped model queries. |
| Backend operation services | Own repositories, sibling public services, pure policies/helpers and infrastructure transaction boundary. | Sibling internals, cyclic services or separate commits for one posting. |
| Backend infrastructure | Its configuration/types and external adapters. | Calling feature controllers or triggering business operations during import. |
| Tests | The scoped subject, declared test helpers and synthetic fixtures. | Shipping test setup into production/browser bundles. |

Feature composition can use another frontend feature's explicit `index.ts` exports where needed, such as product selectors in purchase forms. Avoid a giant barrel that imports every feature or exposes mutable global state. Backend sibling access uses the specific module public entry described above. Do not add an interface for every helper solely to imitate a reference architecture.

The foundation should configure practical lint/import checks and inspect build graphs for these boundaries. A table in this document is not evidence that enforcement is already configured. Boundary checks must include the browser bundle and compiled API, not only TypeScript's ability to resolve a path.

## 9. Private, demo and plan boundaries in the structure

Backend HTTP context must distinguish authenticated private access from public demo access. Private workspace identity comes from the server session; demo workspace identity comes from the server's configured sample binding. Neither a query/body workspace ID nor a UI mode flag can grant access. Every module receives the authorized context and checks applicable linked resources.

`modules/demo/` composes supported read services with that constrained context and explicit safe DTO mapping. It does not forward arbitrary owner routes or obtain an owner session to simulate read access. Shared components and read services may be reused; owner mutation services are never made public just because demo controls are hidden. Public CSV policy remains Q-007 in document 02 and must be resolved in documents 23-25/30.

Plan policy is server-only. The browser can display benefits and blockers using permitted response data, but warehouse/transfer/export services must enforce current limits and race-sensitive checks themselves. Preserve readable history after downgrade and separate eligibility to read a record from eligibility to perform its next action.

These boundaries serve FR-DEM-001 through FR-DEM-003, BR-024, BR-026, BR-027 and NFR-003/NFR-008. Their exact API and context contracts remain in documents 12/13/24/25/30.

## 10. Tests, fixtures and controlled scripts

| Location | Contents and safeguards |
| --- | --- |
| `frontend/tests/` | Component/feature checks and browser-environment setup using Vitest/Testing Library. Organize tests to mirror the feature under test. |
| `backend/tests/unit/` | Pure helper and service-level checks with explicit dependencies. |
| `backend/tests/integration/` | Supertest/API and repository checks using an isolated real replica set, including rollback, races and idempotency. |
| `backend/tests/support/` | Test app factory wiring, isolated connection/session agents and guarded fixture setup/cleanup. |
| `packages/contracts/tests/` | Schema/serialization boundary assertions meaningful to documents 29/30. |
| `tests/e2e/` | Root Playwright journeys across web/API, including the read-only demo and owner workflows. |
| `tests/fixtures/` | Framework-neutral synthetic inputs/independently expected results reused by tests; no real owner data or credentials. |
| `backend/src/scripts/seedData/` | Canonical sample scenario definitions owned by document 32; not application startup side effects. |
| `backend/src/scripts/database/` | Explicit, reviewed setup/index/migration utilities with target checks under documents 05/35. |

Production API builds include `backend/src/` only, excluding test code; a separate test configuration supports test helpers and shared synthetic fixtures without broadening production emit roots. Browser tests run against an isolated application target. Their privileged fixture setup must use a guarded test command/helper, not an unauthenticated public seed/reset endpoint.

Keep demo seed definitions separate from test-only expectations. Tests must not calculate every expected result through the same stock function they are supposed to verify. Provisioning and normal seed reruns must preserve existing owner credentials/private data and avoid duplicate physical effects. No destructive setup belongs in `app.ts`, `server.ts`, install hooks or ordinary `dev` commands.

Use `*.test.ts`/`*.test.tsx` for unit/component/integration tests and `*.spec.ts` for root Playwright journeys. Document 34 owns the final runner configuration, safe environment checks and acceptance procedures; these locations do not prove any test exists or passes.

## 11. Build outputs, configuration and command ownership

### 11.1 Build order and runtime layout

1. Compile `packages/contracts/src/` into `packages/contracts/dist/`, including runtime exports and declarations.
2. Type-check the frontend and backend against the built contracts package. Compile API `backend/src/` into `backend/dist/`; build Vite assets into `frontend/dist/`.
3. Verify compiled API startup and web asset serving in the intended deployment environment with declared runtime dependencies and built contracts present.

Production starts compiled `backend/dist/server.js` with Node. Shared contracts must remain a resolvable runtime workspace/package dependency in the deployment artifact; a successful type check does not make missing JavaScript exports available. Web public files are part of its built asset output. Document 35 must choose the actual asset-serving/package arrangement without breaking `/api` handling or SPA routes.

`tsconfig.base.json` owns shared strict language conventions, not universal DOM/Node globals. Frontend app configuration uses JSX/browser types and bundler resolution; its tooling configuration uses Node types. Backend/contracts configurations use Node-compatible ESM resolution and explicit source/output roots. Separate test configs avoid accidental production emission of tests. Project references may be used where appropriate, but they must not create references requiring emission from a no-emit frontend project. [TypeScript project-reference guidance](https://www.typescriptlang.org/docs/handbook/project-references.html).

For local development, build contracts once before either consumer starts and arrange explicit watch/rebuild behavior for contract changes. The `dev:web` and `dev:api` root commands must ensure initial contracts are available; changes to a shared schema cannot require agents to import its raw source as a workaround.

### 11.2 Root script interface

Keep the root command names selected in document 03. These are planned responsibilities, not scripts added by the present request.

| Root command | Delegation |
| --- | --- |
| `pnpm run dev:web` | Prepare contracts, then run the web package's Vite development task. |
| `pnpm run dev:api` | Prepare contracts, then run the API package's tsx development task. |
| `pnpm run lint` / `pnpm run format:check` | Run root-owned configured checks over their intended source/config/test scopes. |
| `pnpm run typecheck` | Prepare required contract output and check each package's intended compiler configurations. |
| `pnpm run build` | Build contracts before the API/web consumers. |
| `pnpm run test:unit` | Run contracts, API-unit and frontend-component checks under their package configurations. |
| `pnpm run test:integration` | Run guarded API/replica-set integration checks. |
| `pnpm run test:e2e` | Run root Playwright configuration against the specified isolated environment. |

Root orchestration may filter `@stockroom/contracts`, `@stockroom/api` and `@stockroom/web`; package scripts perform the actual work. Do not run broad checks merely because a documentation file was authored. Exact setup/seed/migration/backup command interfaces still require their owning specifications before implementation.

## 12. Naming, environment and generated artifacts

- Use kebab-case domain directories, PascalCase React components, camelCase functions/hooks and descriptive backend suffixes such as `.model.ts`, `.repository.ts` and `.controller.ts`. Follow file case consistently on Windows and Linux.
- Keep environment readers at application boundaries. `backend/.env.example` documents required server input names without real values; `frontend/.env.example` documents public browser configuration only. Documents 12/35 own exact names/defaults and deployment injection.
- Do not store server secrets in Vite-exposed variables, contracts, public assets or fixtures. Tests use dedicated synthetic configuration and safe target validation.
- Treat `frontend/dist/`, `backend/dist/`, `packages/contracts/dist/`, `node_modules/`, coverage, TypeScript build caches, Playwright reports/test results, local environment files and database data/logs as generated or local artifacts. Exclude them from normal source commits unless a specific release-artifact workflow calls for a separate packaged output.
- Keep `pnpm-lock.yaml`, reviewed UI source, nonsecret example configuration and final synthetic landing screenshots versioned. Review any sanitizer-sensitive test artifacts before retaining evidence.
- Backups, private dumps, session stores and production logs do not belong under `frontend/public/`, `tests/fixtures/` or the documentation evidence directory. Document 36 defines their safe external storage and recovery handling.
- Keep helpers with their owning module until multiple real consumers justify sharing. Avoid large miscellaneous `utils/`, global `models/` or global `services/` directories that obscure ownership.

## 13. Documentation, phases and implementation readiness

The documentation layout remains `Documents/01_*.md` through `37_*.md`, plus the agreed `Implementation/` controls and nested `Phase_XX_<Name>/00_Phase_Plan.md` and sprint files. The index owns all full filenames. Do not flatten phases or duplicate their task checkboxes in a root TODO file.

| Agreed execution area | Primary source areas introduced or extended |
| --- | --- |
| P00-P01 scope/foundation | Required specifications, workspace manifests/configuration, contracts foundation, app factories and isolated database/test setup. |
| P02 authentication/shell | Auth/workspace modules, HTTP/session infrastructure, app providers/layouts and settings views. |
| P03 catalog/contacts/locations | Products, suppliers, customers and warehouses modules/features. |
| P04 stock core | Inventory models/public operations, transaction infrastructure and opening-stock paths. |
| P05 purchasing | Purchasing contracts, PO/receipt services and purchasing screens. |
| P06-P07 sales/fulfillment | Sales contracts/models/services and order/picking/shipment screens using inventory reservations. |
| P08-P09 transfers/counts | Transfer/count modules and their inventory-backed posting paths. |
| P10 dashboard/reports | Authorized read models, table filters, drilldowns and CSV generation. |
| P11 plans/demo/landing | Billing orchestration, sample-read composition, landing components and actual public screenshots. |
| P12-P13 qualification/release | Actual test/evidence coverage, host-specific configuration, deployment packaging and operational procedures. |

This placement map creates no tasks or dependencies and does not delay cross-cutting security/plan checks until P11. Actual phases/sprints must reference document 02 IDs, exact contracts and real prerequisite capabilities. The future [traceability matrix](37_Requirements_Traceability_Matrix.md) binds those tasks to checks/evidence.

This document resolves the source-folder, package-identity, initial export and build-order decisions left to document 04 by the selected tech stack. It leaves exact schemas, endpoint contracts, concurrency algorithms, generated primitive dependency pins, host configuration and safe seed/restore procedures with their existing owners. No related file is edited as part of this request.

During foundation implementation, verify workspace resolution from a clean setup, runtime contract exports in both consumers, production build roots, absent server/test code in browser assets, explicit module ownership and transaction-session propagation. These are required future checks, not executed results. Missing planned specifications must remain visible rather than being replaced by guessed DTOs or stock rules.

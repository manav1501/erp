# 03 - Technology Stack

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date and source review: 2026-12-02 (Asia/Calcutta)\
> Location: `Documents/03_Tech_Stack.md`\
> Status: selected initial technology baseline; package metadata and documentation reviewed, installation/build/runtime qualification not performed.


**Toolchain reconciliation (2026-12-09, DEC-022):** `.node-version`, root `engines.node`, `packageManager`, D03 and D35 select Node 24.22.1 / pnpm 10.34.5 for the current repository and candidate build. These are retained project pins, not a fresh claim about latest versions or provider availability. Actual Linux/provider support and native installation remain P13 checks; a failed qualification requires an explicit dependency/contract change, not a silent switch to the original aspirational pins.

## 1. Purpose and authority

This document selects the technology stack, initial version pins, package-management approach, module conventions and compatibility checks for Stockroom. It supports the requirements in [02_Features_and_Requirements.md](02_Features_and_Requirements.md), the context in [01_Project_Overview.md](01_Project_Overview.md), and the [proposal](../Stockroom_ERP_Project_Proposal.md), under [AGENTS.md](../AGENTS.md).

The proposal fixes the TypeScript MERN direction and named application/security/testing libraries. This document makes routine engineering selections within that direction: version pins, pnpm workspaces, native Fetch, ESM, supporting UI/test packages and structured logs. These selections do not expand the product scope or add a paid service.

Version pins below are selected inputs for the foundation phase. Published metadata establishes package availability and declared compatibility; it does not prove that the complete application installs, builds, passes tests or runs on the chosen host. No manifests, lockfiles, source code, database resources or CI/deployment configuration are created by this document request.

Detailed source folders belong in [04_Project_Structure.md](04_Project_Structure.md); data architecture in [05_Database_Design.md](05_Database_Design.md); exact persisted/wire contracts in documents [29](29_Data_Model_Spec.md) and [30](30_API_Contract_Spec.md); posting consistency in [31_Inventory_Transactions_Concurrency_and_Idempotency.md](31_Inventory_Transactions_Concurrency_and_Idempotency.md). Other linked documents remain planned unless independently found in the repository.

## 2. Selected system shape

| Concern | Selection | Stockroom responsibility |
| --- | --- | --- |
| Application architecture | Modular React web client and Express API in one pnpm workspace | Public landing, private owner workspace and read-only demo use one authoritative backend. |
| Language | TypeScript with strict checking | Typed modules and contracts, with runtime validation at external boundaries. |
| Runtime | Node.js 24 LTS | API, development tooling, build/test runners and seed scripts. |
| Web tooling | React, Vite and React Router | Web rendering, local development, production assets and client navigation. |
| UI | Tailwind CSS and shadcn/ui with Radix-backed components | Accessible reusable operational forms, tables, dialogs and navigation. |
| Data and forms | TanStack Query/Table, React Hook Form and Zod | Server-state caching, table interaction and validated input. |
| Database | MongoDB Atlas, MongoDB 8.0 server baseline | Persistent workspace-scoped documents, balances, movements and sessions. |
| Data access | Mongoose with the MongoDB Node.js driver | Schemas, indexes, queries and transaction-aware repositories. |
| Authentication | Express sessions stored through connect-mongo; Argon2id passwords | Configured owner sign-in/out with server-side access context. |
| HTTP security | Helmet, express-rate-limit and session-bound CSRF protection | Request protection alongside server authorization and validation. |
| Exports | csv-stringify | Authorized Pro report CSV output with safe encoding. |
| Verification | Vitest, Supertest, Testing Library and Playwright | Unit/component checks, real-database API checks and browser workflows. |
| Delivery | Built web assets and compiled API behind one HTTPS origin | Cookie-based operation without requiring a second public API origin. |

The application backend remains the authority for stock arithmetic, transitions, workspace access and plan eligibility. Libraries support those rules; selecting MongoDB transactions or a query cache does not implement them automatically.

## 3. Runtime, package manager and version policy

### 3.1 Initial toolchain pins

| Tool | Selected version | Basis |
| --- | --- | --- |
| Node.js | `24.22.1` | Observed local P01 workstation install (Node 24 LTS). Original aspirational pin was `24.23.0` (2026-11-30 distribution index); DEC-020 records the authorized variance. |
| pnpm | `10.34.5` | Observed local P01 workstation install via Corepack. Original aspirational pin was `12.25.1`; DEC-020 records the authorized variance. Keep workspace/frozen-lockfile discipline unchanged. |
| TypeScript | `6.0.3` | [Published version metadata](https://registry.npmjs.org/typescript/6.0.3), within the selected lint toolchain's supported TypeScript range. |
| ESLint | `10.16.0` | [Published version metadata](https://registry.npmjs.org/eslint/10.16.0). |
| typescript-eslint | `8.74.0` | [Published peer metadata](https://registry.npmjs.org/typescript-eslint/8.74.0). |
| Prettier | `3.10.1` | [Published version metadata](https://registry.npmjs.org/prettier/3.10.1). |
| tsx | `4.23.15` | [Published version metadata](https://registry.npmjs.org/tsx/4.23.15); development and controlled TypeScript script execution. |

Node 24 is in Maintenance LTS with scheduled end of life on 2028-04-30. The selected patch satisfies the reviewed package engine ranges, including jsdom's Node 24 minimum of 24.15.0. Reassess supported versions when implementation begins after a significant delay. [Node release schedule](https://github.com/nodejs/Release), [jsdom engine metadata](https://registry.npmjs.org/jsdom/31.0.1).

TypeScript `6.0.3` is deliberately selected because typescript-eslint currently documents support for TypeScript `>=4.8.4 <6.1.0` and ESLint 10. Do not replace it with an independently selected newer compiler while suppressing unsupported-version warnings. [Supported dependency versions](https://typescript-eslint.io/users/dependency-versions/).

### 3.2 Reproducible package management

- Use pnpm workspaces with one root `pnpm-lock.yaml`. Pin `packageManager` to `pnpm@10.34.5` (DEC-020 local P01 variance) and record the Node patch in the foundation's runtime configuration and deployment image/runtime selection.
- Use exact direct dependency versions, with compatible transitive resolution captured in the lockfile. A selected version is not permission to add every optional peer or template dependency.
- Keep root tooling separate from application runtime dependencies. Each application declares its own direct imports; shared contracts declare their own runtime dependencies.
- CI and repeatable setup use frozen-lockfile installation after the first authorized lockfile creation. Do not maintain npm/yarn lockfiles alongside pnpm's lockfile.
- Record updates as explicit dependency changes with relevant peer, build and behavioral checks. Do not scaffold with floating `latest` tags and assume the output matches this baseline.
- The selected repository manager is pnpm `10.34.5` (DEC-020/022). Local setup used Corepack; other targets must supply that exact executable through a reviewed supported installation path and verify its version before frozen install. Do not follow the superseded pnpm 12 bootstrap or assume a provider-preinstalled manager is correct. [pnpm installation guide](https://pnpm.io/installation).
- Review native/install-script requirements individually, including Argon2 and toolchain binary packages. Configure explicit build permissions under the pinned pnpm version rather than globally permitting every dependency script. [pnpm build settings](https://pnpm.io/settings).

The package manager already used by the reference repositories does not establish Stockroom setup. The initial implementation must inspect any intervening user-created manifests/lockfile before applying these selections.

## 4. Web application dependencies

All versions are selected pins, not installed-package observations. Registry links identify the publisher metadata used for the selection.

| Package | Version | Use and boundary | Source |
| --- | --- | --- | --- |
| `react` | `19.3.1` | Render public, private and demo web views. | [Metadata](https://registry.npmjs.org/react/19.3.1) |
| `react-dom` | `19.3.1` | Browser rendering; keep aligned with React. | [Metadata](https://registry.npmjs.org/react-dom/19.3.1) |
| `vite` | `8.4.1` | Development server and web production build. | [Metadata](https://registry.npmjs.org/vite/8.4.1) |
| `@vitejs/plugin-react` | `6.3.0` | React integration for the selected Vite 8 line. | [Metadata](https://registry.npmjs.org/@vitejs%2Fplugin-react/6.3.0) |
| `react-router-dom` | `7.18.7` | Client-side route composition and navigation. | [Metadata](https://registry.npmjs.org/react-router-dom/7.18.7) |
| `tailwindcss` | `4.3.5` | CSS utilities and semantic design tokens. | [Metadata](https://registry.npmjs.org/tailwindcss/4.3.5) |
| `@tailwindcss/vite` | `4.3.5` | Tailwind integration with the selected Vite line. | [Metadata](https://registry.npmjs.org/@tailwindcss%2Fvite/4.3.5) |
| `@tanstack/react-query` | `5.108.4` | Server-state queries, mutations and invalidation. | [Metadata](https://registry.npmjs.org/@tanstack%2Freact-query/5.108.4) |
| `@tanstack/react-table` | `8.21.3` | Headless operational tables and table state. | [Metadata](https://registry.npmjs.org/@tanstack%2Freact-table/8.21.3) |
| `react-hook-form` | `7.92.0` | Local form state and field integration. | [Metadata](https://registry.npmjs.org/react-hook-form/7.92.0) |
| `@hookform/resolvers` | `7.0.10` | Zod/form integration; install only the chosen validation ecosystem. | [Metadata](https://registry.npmjs.org/@hookform%2Fresolvers/7.0.10) |
| `zod` | `4.6.7` | Runtime input/contracts validation in web, API and shared contracts. | [Metadata](https://registry.npmjs.org/zod/4.6.7) |
| `lucide-react` | `1.85.0` | Shared icon vocabulary with accessible labels where needed. | [Metadata](https://registry.npmjs.org/lucide-react/1.85.0) |
| `class-variance-authority` | `0.7.1` | Shared component variants where used by the selected component source. | [Metadata](https://registry.npmjs.org/class-variance-authority/0.7.1) |
| `clsx` | `2.1.1` | Conditional class composition. | [Metadata](https://registry.npmjs.org/clsx/2.1.1) |
| `tailwind-merge` | `3.7.3` | Tailwind class conflict handling in shared component helpers. | [Metadata](https://registry.npmjs.org/tailwind-merge/3.7.3) |
| `shadcn` CLI | `4.23.1` | Pinned development-time component acquisition, not an application runtime service. | [Metadata](https://registry.npmjs.org/shadcn/4.23.1) |

### Routing and data ownership

Use React Router 7's declarative client routing for the Vite application. TanStack Query owns API server state; route components coordinate navigation and rendering. The selected router major is explicit, so implementation examples must use the [versioned React Router 7 documentation](https://reactrouter.com/7.18.7/home). Route guards improve the experience but never replace Express authorization.

Use native browser Fetch through one typed API-client boundary with session credentials, CSRF headers for protected actions, structured errors and uncertain-posting recovery defined by document 30. Keep URL filters/pagination separate from local form state. Do not add a second server-state cache or a global store without a documented requirement.

Retain TanStack Table 8 for the initial operational-table implementation and use its [v8 documentation](https://tanstack.com/table/v8/docs/installation). Its APIs and the selected shadcn table components must be checked together when authored; copying examples from another major is not a compatibility check. The table operates over the server's authorized pagination/filter contract, and never becomes the export's complete data source by default.

### UI source and browser assumptions

shadcn/ui components are maintained as application source. Select the Radix-backed React 19/Tailwind 4 path, acquire only required components with the pinned CLI, review the generated code and commit it. Record the exact primitive/helper dependencies introduced by that component set in manifests and the lockfile. Their pins cannot be truthfully listed as installed before acquisition. [shadcn Tailwind 4 guidance](https://ui.shadcn.com/docs/tailwind-v4).

Tailwind 4's documented core browser floor includes Chrome 111, Safari 16.4 and Firefox 128; individual newer utilities can require newer browser features. These are upstream constraints, not Stockroom's verified browser matrix. Documents 08/28/34 must define and exercise the supported current desktop/mobile-browser layouts. [Tailwind compatibility](https://tailwindcss.com/docs/compatibility).

Use semantic tokens and the shared component spec for colors, typography, spacing, labels, keyboard/focus behavior and status feedback. No commercial template, external UI runtime or large animation/chart package is required by the current screen inventory. Dashboard metrics can use tables/cards until a specified visualization needs an additional dependency.

## 5. API and persistence dependencies

| Package | Version | Use and boundary | Source |
| --- | --- | --- | --- |
| `express` | `5.3.0` | REST routes, middleware, request handling and error responses. | [Metadata](https://registry.npmjs.org/express/5.3.0) |
| `mongoose` | `9.13.1` | Domain schemas, indexes, repositories and transaction coordination. | [Metadata](https://registry.npmjs.org/mongoose/9.13.1) |
| `mongodb` | `7.9.1` | Explicit driver peer for connect-mongo; align with Mongoose's declared `~7.9` dependency. | [Metadata](https://registry.npmjs.org/mongodb/7.9.1) |
| `express-session` | `1.19.0` | Server-side session integration. | [Metadata](https://registry.npmjs.org/express-session/1.19.0) |
| `connect-mongo` | `6.0.0` | MongoDB-backed session store. | [Metadata](https://registry.npmjs.org/connect-mongo/6.0.0) |
| `argon2` | `0.45.2` | Argon2id hashing and password verification. | [Metadata](https://registry.npmjs.org/argon2/0.45.2) |
| `helmet` | `8.3.0` | Configured HTTP security headers. | [Metadata](https://registry.npmjs.org/helmet/8.3.0) |
| `express-rate-limit` | `8.7.5` | Configured login/request throttling. | [Metadata](https://registry.npmjs.org/express-rate-limit/8.7.5) |
| `csv-stringify` | `6.9.0` | Correct CSV serialization for report export. | [Metadata](https://registry.npmjs.org/csv-stringify/6.9.0) |
| `pino` | `10.4.0` | Structured application logs with explicit redaction. | [Metadata](https://registry.npmjs.org/pino/10.4.0) |
| `pino-http` | `11.0.0` | Request logging/correlation at the HTTP boundary. | [Metadata](https://registry.npmjs.org/pino-http/11.0.0) |

Zod uses the same selected `4.6.7` pin across server/client/contracts. Mongoose handles persisted model constraints; Zod handles external input/DTO validation. Neither substitutes for workspace authorization, lifecycle checks, stock preconditions or unique database indexes.

The direct driver pin is included because connect-mongo declares a MongoDB-driver peer and Mongoose also depends on the driver. Verify their actual resolved versions/client compatibility under pnpm before sharing a client or pool. Application repositories continue to use the documented Mongoose boundary. [connect-mongo documentation](https://github.com/jdesboeufs/connect-mongo), [Mongoose package metadata](https://registry.npmjs.org/mongoose/9.13.1).

## 6. Database topology and stock consistency

Select MongoDB 8.0 as the initial server line. MongoDB Atlas is the deployment persistence target established by the proposal. Mongoose documents MongoDB 8.x compatibility for Mongoose 9. [Mongoose compatibility matrix](https://mongoosejs.com/docs/compatibility.html).

Development and transaction integration tests require a real replica set. A local self-managed single-member replica set is the initial development/test topology; a reviewed container-based equivalent may be used if the actual environment supports it. Pin the concrete server patch and, when applicable, image digest during environment setup; record the actual Atlas-managed server version separately. Do not use a standalone server or a mock database to claim transactional qualification. [MongoDB transaction documentation](https://www.mongodb.com/docs/manual/core/transactions/).

Use the same documented transaction boundary for document status, stock balances, reservations where affected, movements and required audit data. Operations inside one database transaction must run sequentially with the same session; do not parallelize them with `Promise.all`. Driver retry behavior also means callbacks must not contain unguarded external effects. [Mongoose transaction guidance](https://mongoosejs.com/docs/transactions.html).

The foundation must establish indexes and test isolation before stock scenarios. Conditional updates, operation-key uniqueness and state/version checks remain explicit service/repository work under document 31. A database client session used for a transaction is distinct from the owner's browser login session.

Use run-owned isolated test databases/workspaces and environment checks before any reset. A local replica set exercises transactional semantics but does not establish Atlas failover, production performance or backup readiness. Keep real owner, demo and test boundaries explicit in documents 13/32/34/35.

## 7. Authentication and HTTP protection

Use express-session with connect-mongo persistence. The browser receives a protected session identifier; authorization context remains server-side. Do not deploy the default MemoryStore. Configure cookie flags, session lifetime, secret handling, regeneration and sign-out destruction in documents 12/13, including the trusted-proxy boundary where HTTPS terminates upstream. [Express session documentation](https://expressjs.com/en/resources/middleware/session/).

Use Argon2id through the selected `argon2` package. Native binary availability and hashing/verification must be checked on Windows development and the actual deployment platform. If a source build is required, record its prerequisites rather than silently substituting another hash. Exact resource parameters and credential/status rules belong in document 12. [node-argon2 documentation](https://github.com/ranisalt/node-argon2).

Select the synchronizer-token pattern for session-based CSRF protection, using Node's cryptographic APIs for secure token generation and an application middleware boundary for verification. Token bootstrap, lifecycle, login/logout coverage, protected methods and error contracts must be specified and tested in documents 12/13/30. SameSite cookies and Origin checks provide additional controls; they do not replace required token verification. This is a design selection, not a claim that middleware has been written or audited. [OWASP CSRF guidance](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html).

Helmet and express-rate-limit require deliberate policy, proxy/IP and threshold configuration. The initial deployment topology is one API process; any use of process-memory rate-limit counters must document restart/reset limitations. Multi-process scaling requires a reviewed shared limiter-store design before claiming equivalent protection. No Redis service is selected by this document.

Validate workspace membership/status, linked-resource ownership, demo read-only access and plan entitlements in Express services/middleware on every applicable operation. These controls support FR-ACC-001 through FR-ACC-004, FR-DEM-003, BR-024, BR-026, BR-027 and NFR-001 through NFR-004.

## 8. Contracts, money, dates and exports

Use one shared, platform-neutral contracts package for Zod request/response schemas, inferred DTO types and suitable constants. Keep Mongoose documents, server secrets, Express session internals and UI components out of browser contracts. Exact package names, exports and folder paths belong in document 04. Validate input on the server even when the browser uses the same schema.

Use safe-integer validation and checked arithmetic for whole-unit quantities and money in minor units. Document 29 must fix the persisted BSON representation and supported ranges; document 30 must define serialization and coercion. A floating-point column formatter or unchecked JavaScript arithmetic must not become the domain money model. These obligations implement BR-003 through BR-006, not an additional accounting module.

Use UTC instants for event timestamps and `Intl.DateTimeFormat`/`Intl.NumberFormat` for presentation with the configured workspace timezone/currency. Calendar dates and timezone-aware report boundaries need explicit contracts in documents 23/29/30; do not equate a local day with an unconditional 24-hour UTC range. Add a date library only if the specified calendar operations require it and its version is reviewed.

Generate CSV on the API using the authorized report query, including matching rows across pages, after Pro eligibility checks. Enable appropriate formula escaping as well as CSV quoting; `csv-stringify` exposes `escape_formulas`, which is off by default. Specify negative numeric/text handling and spreadsheet fixtures in documents 23/34. [CSV formula-escaping option](https://csv.js.org/stringify/options/escape_formulas/).

## 9. Testing and development-quality dependencies

| Package | Version | Intended checks | Source |
| --- | --- | --- | --- |
| `vitest` | `5.1.2` | Unit, service and appropriate integration/component runners. | [Metadata](https://registry.npmjs.org/vitest/5.1.2) |
| `@vitest/coverage-v8` | `5.1.2` | Coverage reporting when required by the defined check; keep matched to Vitest. | [Metadata](https://registry.npmjs.org/@vitest%2Fcoverage-v8/5.1.2) |
| `supertest` | `7.3.2` | Express API behavior, including authenticated agents and protected writes. | [Metadata](https://registry.npmjs.org/supertest/7.3.2) |
| `@playwright/test` | `1.65.2` | Browser journeys, responsive checks and application screenshot capture. | [Metadata](https://registry.npmjs.org/@playwright%2Ftest/1.65.2) |
| `@testing-library/react` | `16.3.3` | Behavior-focused React component tests. | [Metadata](https://registry.npmjs.org/@testing-library%2Freact/16.3.3) |
| `@testing-library/dom` | `10.4.2` | Explicit peer dependency for the selected Testing Library packages. | [Metadata](https://registry.npmjs.org/@testing-library%2Fdom/10.4.2) |
| `@testing-library/user-event` | `14.6.14` | Keyboard and form interaction in component checks. | [Metadata](https://registry.npmjs.org/@testing-library%2Fuser-event/14.6.14) |
| `jsdom` | `31.0.1` | DOM environment for selected component checks; not a real-browser substitute. | [Metadata](https://registry.npmjs.org/jsdom/31.0.1) |
| `eslint-plugin-react-hooks` | `7.1.1` | React Hooks correctness rules. | [Metadata](https://registry.npmjs.org/eslint-plugin-react-hooks/7.1.1) |
| `eslint-plugin-react-refresh` | `0.5.8` | React refresh module-boundary rules where applicable. | [Metadata](https://registry.npmjs.org/eslint-plugin-react-refresh/0.5.8) |

The selected Vitest metadata accepts Vite 8 and Node 24; the guide documents the current minimum runtime/tooling requirements. The complete runner/configuration still requires installation and execution. [Vitest guide](https://vitest.dev/guide/), [selected Vitest peer metadata](https://registry.npmjs.org/vitest/5.1.2).

Add development type packages at these selected pins: `@types/node@24.19.4`, `@types/react@19.3.3`, `@types/react-dom@19.3.0`, `@types/express@5.0.6`, `@types/express-session@1.19.0` and `@types/supertest@7.2.1`. These were checked against the [Node types metadata](https://registry.npmjs.org/@types%2Fnode/24.19.4), [React types metadata](https://registry.npmjs.org/@types%2Freact/19.3.3), [React DOM types metadata](https://registry.npmjs.org/@types%2Freact-dom/19.3.0), [Express types metadata](https://registry.npmjs.org/@types%2Fexpress/5.0.6), [session types metadata](https://registry.npmjs.org/@types%2Fexpress-session/1.19.0) and [Supertest types metadata](https://registry.npmjs.org/@types%2Fsupertest/7.2.1).

Use Node environments for API/domain tests, jsdom for appropriate component behavior and Playwright for actual browser assertions. Transactions/races need the real isolated replica set. Protect private/demo fixtures from test resets; check failure/rollback, last-unit contention, duplicate posting and isolation under document 34. No arbitrary coverage percentage is established here.

## 10. Module/build conventions and planned scripts

Use ESM for application and shared code. The web project uses Vite-compatible bundler resolution; the compiled API uses Node-compatible ESM resolution. Shared contracts must have valid runtime exports and declarations for both consumers. TypeScript path aliases alone do not resolve emitted Node imports: document 04 must define actual package/import boundaries.

Use tsx for development and controlled scripts, and compile the API for production execution with Node. Vite transpilation does not replace the separate TypeScript check. Keep TypeScript configuration and type versions aligned across workspace packages.

The foundation must implement the following script interface. Commands here describe the intended contract; they have not been added or run by authoring this file.

| Planned root command | Responsibility |
| --- | --- |
| `pnpm install --frozen-lockfile` | Reproduce the established dependency graph after initial lockfile creation. |
| `pnpm run dev:web` | Run the Vite web application with the documented API development proxy. |
| `pnpm run dev:api` | Run the API development process using tsx and validated environment configuration. |
| `pnpm run lint` | Run configured ESLint checks. |
| `pnpm run format:check` | Check formatting with Prettier. |
| `pnpm run typecheck` | Check all application/contracts TypeScript projects. |
| `pnpm run build` | Build shared runtime contracts, compiled API and web assets in dependency order. |
| `pnpm run test:unit` | Run the defined unit/component checks. |
| `pnpm run test:integration` | Run isolated API/database checks against the configured replica set. |
| `pnpm run test:e2e` | Run the configured Playwright browser journeys against an isolated application environment. |

Seed, database-setup, start, backup and restore commands require their actual safe target/input contracts in documents 32/35/36 before being documented as runnable operations. Do not introduce an implicit reset or owner-password overwrite into development startup.

## 11. Deployment, environment and service costs

Select one API process serving the compiled application behind one HTTPS origin. Static assets may be served by Express or the selected reverse proxy; document 35 must choose and verify the actual arrangement, SPA route fallback, `/api` handling, proxy trust and secure cookies. The Vite development proxy should preserve the same browser-facing API path. Vite's development/preview server is not the deployed API host.

MongoDB Atlas remains the proposed deployed database. Tier/region/account/network access and available backup facilities must be checked for the actual target. Current Free-cluster documentation lists managed MongoDB 8.0, three replica-set nodes and restricted configuration; it also describes backups as private preview. Therefore the release must establish its own available backup/restore route rather than assume managed snapshots are enabled. [Atlas Free-cluster limitations](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/).

No specific web host, domain purchase, paid Atlas tier, commercial monitoring service or image-storage service is selected here. Document 35 must record the chosen host's actual runtime/native-module support, sleep/resource limits, HTTPS route and costs. Any spending requires the user's authorization. Simulated subscription prices do not represent hosting cost or payment integration.

Use validated environment configuration on the API with Zod. Keep credentials server-side; browser-exposed Vite variables contain public configuration only. Use Pino request/application logs with deliberate redaction of passwords, cookies, tokens and private fields. Log correlation and posting outcome metadata must support diagnosis without dumping request bodies or owner records.

Store landing WebP screenshots as versioned public assets captured from the synthetic demo. They do not require an upload service or live access to private data. Health checks, retention, restore rehearsal and operational targets belong in document 36; this file does not claim that any infrastructure exists.

## 12. Compatibility and implementation qualification

The metadata review supports these initial pairings. It is narrower than an installed dependency graph or a successful build.

| Pairing | Reviewed basis | Required implementation check |
| --- | --- | --- |
| Node `24.22.1` + tooling | Reviewed engine ranges include the selected Node patch. | Install and run on Windows development and the actual deployment platform. |
| TypeScript `6.0.3` + ESLint `10.16.0` + typescript-eslint `8.74.0` | Compiler/linter peers and documented supported range agree. | Run configured strict type checking and linting without unsupported-version suppression. |
| React/DOM `19.3.1` + router/forms/query | Reviewed peer declarations permit React 19 and the chosen form/schema versions. | Render routes, protected flows, tables and representative forms. |
| Vite `8.4.1` + React plugin `6.3.0` + Tailwind plugin `4.3.5` | Declared Vite peer ranges agree. | Build and serve representative web assets; review optional compiler peers before enabling them. |
| Table `8.21.3` + selected UI source | Versioned v8 API is the chosen table baseline. | Verify acquired data-table code uses v8 interfaces and server pagination correctly. |
| Mongoose `9.13.1` + driver `7.9.1` + connect-mongo `6.0.0` | Driver dependency/peer ranges align; Mongoose lists MongoDB 8.x compatibility. | Verify resolved dependencies, persistent sessions, database transactions and cleanup. |
| Vitest `5.1.2` + coverage `5.1.2` + Vite 8 | Test-runner peers align with selected versions. | Run unit/component checks; check only required optional coverage/browser peers. |
| Argon2 + target OS/CPU | Published package and upstream native distribution guidance reviewed. | Verify native installation and real hash/verify on each actual runtime target. |
| Playwright + browser environment | Selected package version fixed. | Install its matching browser binaries in the authorized test environment and record the exercised browser matrix. |

The first foundation qualification must record exact manifests/lockfile and runtime identity, actual resolved peers, native-module outcome, strict builds and meaningful tests. Reuse valid evidence against unchanged code; do not repeat broad verification after every small task. Selectively fix real incompatibilities, update this baseline when authorized, and keep the current limitations explicit.

Neither this document nor any package's successful installation proves inventory correctness, account security or release acceptance. BR-001 through BR-027 and the relevant AS scenarios remain application obligations.

## 13. Scope limits and remaining decisions

The selected stack does not require a native mobile application, payment provider, distributed queue, Redis, search cluster, AI service, barcode SDK, carrier SDK or accounting engine. Those capabilities are outside the agreed POC or lack a current requirement. New dependencies must solve a specified problem and preserve the established contract/security boundaries.

This file resolves the initial version/package-manager portion of Q-011 from document 02. It does not resolve that question's deployment topology details, local server patch or recovery objectives. It selects a CSRF pattern but leaves Q-012's exact session/token lifecycle, thresholds and provisioning inputs to documents 12/13/30/35. Do not edit the requirements file or create decision/control files as a side effect of this one-file request.

| Remaining detail | Owning document / required point of resolution |
| --- | --- |
| Source folders, package names/exports and compiled shared-contract order | Document 04, before workspace scaffolding depends on those paths. |
| Exact local/test MongoDB patch/image and isolated setup procedure | Documents 05/34/35, before transaction integration qualification. |
| Exact generated UI primitive dependencies and CLI configuration | Documents 26/27 and foundation/UI tasks, before first component use. |
| Session lifetime, CSRF lifecycle, hash parameters, login limits and proxy trust | Documents 12/13/30/35, before authentication/security acceptance. |
| Actual currency/timezone, data ranges, date filters and CSV edge handling | Documents 12/23/29/30/32, before dependent forms/reports/posting. |
| Host, Atlas tier/region, native support, cost and available backup route | Documents 35/36, before authorized deployment and release checks. |
| Browser/workload targets and performance/recovery budgets | Documents 08/28/34/36, before the associated qualification result is judged. |

Future implementation records and [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) must connect these selections to actual tasks and checks. The [documentation index](README.md) remains the file inventory. This file is the only artifact authored by the current request.

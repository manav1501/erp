# 35 - Deployment and Environment Standards

**Qualification routing (DEC-023, 2026-12-09):** P00–P13 own implementation; all test authoring/execution, evidence, accessibility/AT qualification and formal reconciliation now belong to [P14](Implementation/Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Earlier phase labels in procedure/traceability tables identify source context and route through the [migration index](Implementation/Phase_14_Verification_Testing_and_Reconciliation/MIGRATION_INDEX.md). They do not gate implementation completion. Product requirements and independent proof obligations are unchanged.


> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date and provider-source review: 2026-12-03 (Asia/Calcutta)\
> Location: `Documents/35_Deployment_and_Environment_Standards.md`\
> Status: authored deployment specification; application manifests, environment templates, operator scripts, hosting resources, database setup, deployment and runtime verification are not implemented by this document.


**Current target boundary (2026-12-09):** the local foundation and release-wrapper source exist; actual deployment/Atlas/origin/proxy/native/edge-byte/capacity facts remain unqualified. Current pins are unified in section 4.1. P13-S01-T002/T003 and later earned qualification tasks own these facts; no cloud creation, purchase, deployment or application check occurred during this reconciliation.

## 1. Purpose, authority and delivery boundary

Define reproducible development, test and deployed environments for the selected TypeScript MERN POC. Establish configuration names, build/start behavior, persistence/network boundaries, explicit operator entry points, same-origin delivery, controlled rollout and observable qualification. A selected hosting reference is a design decision, not an existing service, purchase, deployment authorization or availability claim.

Read the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [documentation index](README.md), [requirements](02_Features_and_Requirements.md), [scope](11_POC_Scope_and_Future_Roadmap.md), [stack](03_Tech_Stack.md), [source layout](04_Project_Structure.md) and [system architecture](09_System_Architecture_and_Data_Flow.md). Preserve [authentication/workspace provisioning](12_Authentication_Workspace_and_Profile_Spec.md), [security/isolation](13_Security_Privacy_and_Workspace_Isolation.md), [data model](29_Data_Model_Spec.md), [API contract](30_API_Contract_Spec.md), [transaction protocol](31_Inventory_Transactions_Concurrency_and_Idempotency.md), [seed manifest](32_Seed_Data_and_Demo_Dataset_Spec.md), [coding standards](33_Development_and_Agent_Coding_Standards.md) and [testing strategy](34_Testing_Strategy_and_Test_Data.md).

Documents 29/30/31 continue to own storage, wire schemas and consistency. This file supplies their operational configuration; it does not relax deadlines, change inventory rules, add public seed/admin endpoints, create a second production business database or introduce background posting. [36_Monitoring_Backup_and_Recovery.md](36_Monitoring_Backup_and_Recovery.md) owns detailed monitoring, retention, backup, restore and incident procedures; [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) owns final task/check/evidence bindings. Both are planned dependencies where not yet authored.

Only this Markdown file is generated now. All commands, configuration keys, scripts and host settings below are **planned implementation interfaces**, not evidence that executable tooling exists. Inspect actual manifests, lockfiles, scripts and target authorization before executing them. Do not create sibling environment/configuration/evidence files merely to satisfy this specification during document authoring.

## 2. Selected deployment decisions

| Decision | Selected first-release policy |
| --- | --- |
| D35-01 | One native Node web service on Render is the reference deployment target. Express serves the built React application and REST API from one canonical HTTPS origin. |
| D35-02 | MongoDB Atlas is persistent deployed storage. Private workspace, fixed sample workspace and adapter sessions share the authorized application database with server-enforced scope; local/test targets are separate. |
| D35-03 | Render Free and Atlas Free are POC candidates, subject to actual availability, cost controls, network, capacity, backup and host qualification. No paid service or automatic paid fallback is selected. |
| D35-04 | Preserve document 03's exact Node/pnpm/direct-package pins and one reviewed pnpm lockfile. Build contracts before API/web consumers; start compiled JavaScript, not Vite/tsx/watch mode. |
| D35-05 | Runtime configuration is finite, server-validated and fail-closed. Build, runtime and operator secrets have separate purposes; frontend assets contain no credentials or workspace authority. |
| D35-06 | Owner provisioning, database setup, demo apply/verification and owner recovery are explicit trusted operator commands, never startup/install/import/request side effects. |
| D35-07 | Production uses secure persisted sessions, exact canonical-origin/CSRF checks and a qualified reverse-proxy trust policy. No guessed hop count or permissive credential CORS. |
| D35-08 | One API process admits business traffic. Disable autoscaling, clustering and automatic deploys; use a maintenance deployment barrier to avoid two open instances during rollout. |
| D35-09 | Atlas connectivity uses authenticated TLS and explicit network access. Runtime credentials are database-scoped; setup credentials are separate and temporary. |
| D35-10 | Keep existing response/query/transaction/export limits and bound transport/cleanup. A timeout, disconnect, restart or deployment never proves that an uncertain posting rolled back. |
| D35-11 | Health endpoints expose only minimal process/readiness state. Maintenance readiness means ready for the configured maintenance mode, not available business APIs. |
| D35-12 | Release requires named target/revision evidence under 34/35/36/37. Unqualified proxy, compression, migration, restore or capacity behavior remains an open release condition. |

These decisions select defaults within POC scope. Actual service identity, account, region, domain and quota settings must be recorded before deployment. A different provider, split frontend/API origins, multiple writers, paid tier or additional service requires a reconciled design and the authorization applicable to that action; do not silently substitute it to obtain a green check.

## 3. Environment topology and data separation

### 3.1 Environment classes

| Environment | Application mode and network | Data and identity boundary | Permitted use |
| --- | --- | --- | --- |
| Local development | NODE_ENV=development; loopback Vite and API; local replica set | Developer-owned synthetic database, synthetic owner and sample binding | Interactive development with explicit setup/provision/seed |
| Automated test | NODE_ENV=test; loopback app; real isolated replica set | Run-owned database/identities under 34, separate per parallel worker | Guarded fixtures, assertions and exact-target cleanup only |
| Deployed staging | NODE_ENV=production; its own canonical HTTPS origin | Dedicated synthetic database, credentials, owner IDs, secrets and demo binding; no private production copy | Production-composition, provider/proxy and release rehearsal |
| Portfolio/private release | NODE_ENV=production; one configured HTTPS origin | Authorized application database with one private owner/workspace and one distinct public sample workspace | Qualified POC operation, read-only public demo and landing page |

A staging rehearsal does not authorize purchasing a second service. If simultaneous staging is unavailable, use an explicitly authorized temporary synthetic target and record its lifecycle and limitations. Never run mutation/cleanup/load fixtures against the portfolio/private database to compensate. Reuse of a physical local replica set is acceptable only with distinct databases, bindings and run guards; sharing the production database is not.

Use **STOCKROOM_ENVIRONMENT** in configuration. Its exact values are local, test, staging and production. NODE_ENV is development, test or production. Validate allowed pairs: local/development, test/test, staging/production and production/production. No NODE_ENV=staging, implicit production-from-missing-value, or test mode inside a deployed production composition.

Separate secret values and session signing keys between environments. Sessions from staging/test cannot authenticate to the release. Do not configure a domain-wide cookie covering several applications. A copied browser storage marker, sample ID, query parameter or database name never supplies authority.

### 3.2 Selected deployed request path

The planned flow is browser -> Render HTTPS edge -> one Express HTTP process -> Atlas. Express serves public static files, the SPA document, operational health endpoints and /api/v1. React sends relative /api/v1 requests. There is no separately hosted frontend API URL, browser-facing Atlas connection, Redis, queue worker, object store, payment service or multi-process API cluster in this POC.

Bind the native service to 0.0.0.0 and the provider's PORT; Render's documented default is 10000. Repository root is the service working/build directory. Use Render-managed TLS and its HTTPS delivery, then qualify the actual origin/proxy settings below. This topology follows [Render web services](https://render.com/docs/web-services) and [Render TLS](https://render.com/docs/tls); it does not establish an existing domain or service.

Application state that must survive restart belongs in Atlas: workspace/user state, documents, balances, reservations, movements, accepted operations and sessions. Source assets/build outputs belong to the release. Do not store stock, seed progress, accepted-operation results, owner credentials, backups or a durable CSV queue on the host filesystem. CSV is bounded in-process preparation/delivery under document 23, not a persisted export job.

### 3.3 Provider constraints and POC costs

Render Free can sleep after 15 idle minutes and may take about a minute to wake. Its filesystem is ephemeral and Free web-service hours are limited to 750 per workspace per month. Free instances have no persistent disk; bandwidth/build allowances and account billing settings require inspection. A payment method can permit chargeable usage. These are POC limitations, not uptime promises. [Render Free services](https://render.com/docs/free).

Do not keep a Free service artificially awake with a ping loop or treat a sleeping edge response as a stock outcome. The landing/demo can temporarily show provider startup behavior before application middleware runs. Record cold starts separately from warm latency, explain the POC limitation in release/handoff information and enforce 34's existing application deadlines after admission. If the target cannot meet required behavior, leave its qualification open; do not silently increase budgets or select a paid plan.

Atlas Free currently uses a managed MongoDB 8.0 replica set, with limited configuration and monitoring; its documented backup capability is private preview. It restricts aggregation behavior, including a 50-stage pipeline ceiling and no effective allowDiskUse spill option. Do not assume managed snapshots, free-tier failover testing or unlimited resources. [Atlas Free limitations](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/).

Before any authorized resource creation, record the current region/tier, available storage/connections, platform quotas, billing controls and retention/backup capability. Validate actual compiled pipelines and representative workloads against those limits. Session TTL cleanup, indexes and historical records consume storage; no automatic deletion of business history is a quota remedy. Recheck official provider terms at the deployment date.

Choose compatible available service/database regions using measured latency and account availability; do not claim co-location from a city label or assume a specific Free region exists. Custom domains, paid outbound IPs, paid jobs and tier upgrades are optional future decisions, not prerequisites to silently purchase. Release metadata records which hostname actually serves the app.

## 4. Runtime pins, repository layout and build contract

### 4.1 Versions and tool bootstrap

The current repository and candidate release-build pins are **Node 24.22.1** and **pnpm 10.34.5**, consistent with D03, DEC-020/022, `.node-version`, root `engines.node` and `packageManager`. Set provider `NODE_VERSION=24.22.1` and verify the actual executable. The original Node 24.23.0 / pnpm 12.25.1 values are superseded baseline history, not alternative active deployment instructions. Record actual OS/architecture, versions and lockfile hash when qualifying the build. [Render version selection](https://render.com/docs/node-version).

Before invoking the wrapper, the actual build environment must supply the exact pnpm 10.34.5 executable through a reviewed supported installation path. Local P01 used Corepack; that observation does not prove it is installed or usable on the host. P13-S01-T002 owns inspection of the actual installer/tool provenance, any necessary pinned bootstrap, executable PATH and permissions. Do not use the obsolete pnpm 12 native-installer command or assume a floating/global provider pnpm matches the project. No tool is installed or selected anew by this documentation reconciliation. [pnpm installation](https://pnpm.io/installation).

`scripts/buildRelease.sh` already exists. Source inspection shows version/lockfile checks, frozen install, format/lint/type checks and contract-first build; it **verifies** preinstalled tools and does not bootstrap them. Linux/Bash/provider execution and native Argon2 behavior remain NOT RUN until actual P13 qualification. The wrapper does not connect to databases, provision, migrate, seed or reset. Do not change application/build code as a side effect of reconciling this specification.

If actual host support or resolved engine/peer behavior rejects these pins, record the concrete incompatibility in DECISIONS_LOG and update D03/D35/manifests/lockfile in a separately authorized implementation change. This document does not claim that a provider supports a version merely because the repository pins it.

### 4.2 Workspaces and output

| Owner | Planned package/location | Build/runtime requirement |
| --- | --- | --- |
| Root | @stockroom/workspace | Private pnpm workspace, single pnpm-lock.yaml and orchestrating commands |
| Shared schemas/types | @stockroom/contracts at packages/contracts/ | Built ESM JavaScript and declarations in packages/contracts/dist; runtime dependency of API/web consumers |
| API | @stockroom/api at backend/ | Compiled server and operator entry points in backend/dist |
| Web | @stockroom/web at frontend/ | Vite static build in frontend/dist; no Vite server in deployment |
| Deployment/local support | ops/deployment/ and ops/local/ | Reviewed host/local configuration and instructions under 04; no competing source modules |

Build contracts first, then API and web consumers. Include the workspace manifests, lockfile, required runtime dependencies, pnpm symlink/store layout and contracts dist in the release. Keeping backend/dist alone will break workspace imports. Do not use a filtered prune/deploy command until its output is verified to retain the compiled contracts and native Argon2 runtime on the selected Linux architecture.

Qualify native dependency install/build permissions individually under the pinned pnpm version. Argon2 must hash and verify on the actual target; Linux builds must not reuse Windows node_modules or an incompatible architecture cache. Do not globally allow all dependency lifecycle scripts. Render native runtimes supply a Linux build environment, but availability of tools is not proof that the locked dependency graph builds successfully. [Render native runtimes](https://render.com/docs/native-runtimes).

Use Vite's relative same-origin API client configuration. VITE_-prefixed values are public bundle data; the initial application needs no credential, owner/workspace binding, session secret, database URI or configurable external API origin there. Validate that any later public flag is explicitly allowlisted and cannot disable authorization. Production browser source maps are disabled in the public build; if server source maps are retained privately, stack output remains redacted.

### 4.3 Planned commands and provider fields

Commands below describe interfaces to implement under 03/04, not currently available scripts:

| Action | Planned command / setting | Boundary |
| --- | --- | --- |
| Reproduce dependency graph | pnpm install --frozen-lockfile | Existing reviewed lockfile; no alternative lockfile generation |
| Static checks | pnpm run format:check; pnpm run lint; pnpm run typecheck | Separate invocations; contracts resolved in documented order |
| Build | pnpm run build | Contracts -> API/web; fails on absent outputs/imports |
| Unit/component checks | pnpm run test:unit | Synthetic, no release database |
| Integration checks | pnpm run test:integration | Real guarded test replica set |
| Browser checks | pnpm run test:e2e | Matching installed Playwright browsers and isolated app |
| Local web/API | pnpm run dev:web and pnpm run dev:api | Separate developer processes; explicit local config |
| Native host build command | bash scripts/buildRelease.sh | From repository root; no provisioning/seeding/migration |
| Native host start command | node backend/dist/server.js | From repository root; one process, no watch/cluster |
| Health path | /health/ready | Configured-mode readiness from section 11 |
| Automatic deploys/previews | Off | Explicit release revision selection; no production-connected PR previews |
| Instance count | One | No PM2 cluster, Node cluster, autoscaling or second open writer |
| Persistent disk | None | Database is external; host-local files are disposable |

The semicolons in the static-check row separate documented commands, not a suggested shell command chain. The release wrapper must stop on each failure. Full database/browser suites run in their authorized isolated verification environment, not against Atlas release data from a provider build. Record their evidence for the exact release revision; a host build pass alone is insufficient.

Set build dependency installation to include the tooling needed to compile/typecheck despite production NODE_ENV. The wrapper must explicitly install the reviewed development dependencies for the build, rather than accidentally omitting TypeScript/Vite. Runtime must not execute tests, watchers or the build wrapper. Disable provider install/build defaults that conflict with the selected wrapper.

Do not put secrets in command-line strings, build logs, screenshots, Git remotes or deploy-hook URLs. Build output is not a trusted place for runtime secrets even if the provider makes service variables available during builds. No build step connects to or changes the database.

## 5. Configuration schema and secret ownership

### 5.1 Validation and entry-point profiles

Implement validated server configuration in backend/src/config/env.ts with strict finite enums, bounded strings, integer parsing and cross-field checks. Read process environment once at the composition root into an immutable typed config. Modules receive their required subset; browser/contracts code never imports server env. Imports do not connect/listen, mutate data or prompt for secrets.

Application-owned names below are selected by this document. Standard host variables such as NODE_VERSION and PORT retain their provider meaning. Reject misspelled/unknown STOCKROOM_ names so a typo cannot silently disable a guard; unrelated platform environment variables need not be rejected. A variable intended only for an operator command must not be accepted as runtime authority.

Do not log the entire parsed config or Zod input on failure. Emit the key name and safe error category, exit nonzero and keep the service unready. Missing secrets never get sample defaults. Configuration validation is not DB binding validation; both are required.

### 5.2 Runtime and build inventory

| Key | Type / initial rule | Required context and handling |
| --- | --- | --- |
| NODE_ENV | development, test or production | All Node entry points; validate pair with environment |
| NODE_VERSION | Exact 24.22.1 (DEC-020/022 current repository/candidate pin) | Provider build selection; compare actual executable |
| STOCKROOM_ENVIRONMENT | local, test, staging or production | Every server/operator entry point; no default |
| PORT | Canonical integer 1..65535 | Deployed provider value; local API selects 3000 explicitly |
| STOCKROOM_ORIGIN | One canonical origin with no user info, path, query, fragment or trailing slash | Runtime; HTTPS for staging/production; local HTTP only loopback at the selected web port |
| STOCKROOM_SERVE_MODE | open or maintenance | Runtime; explicit, never an API/body toggle |
| STOCKROOM_MONGODB_URI | Authenticated connection URI; secret | Runtime/operator profile; never exposed to browser/logs |
| STOCKROOM_MONGODB_URI_FILE | Absolute path to protected exact UTF-8 secret file | Alternative to the URI value; never both |
| STOCKROOM_DB_NAME | Explicit application database name, 1..63 ASCII letters/digits/underscore/hyphen | Every database entry; reject unsupported characters or conflict with a nonempty URI database |
| STOCKROOM_PRIVATE_WORKSPACE_ID | Lowercase 24-hex OID | Runtime/provision/seed target guard; preallocated and distinct from sample |
| STOCKROOM_OWNER_USER_ID | Lowercase 24-hex OID | Runtime/provision/recovery binding; preallocated, unique real owner; not a login substitute |
| STOCKROOM_SESSION_SECRETS | JSON array of 1..3 distinct canonical base64url values, each encoding 32..64 random bytes | Runtime secret; first signs, remaining verify during bounded rotation |
| STOCKROOM_SESSION_SECRETS_FILE | Protected absolute file containing the same JSON array | Exclusive alternative to value |
| STOCKROOM_DEMO_ENABLED | Exact true or false; absent means false | Runtime; publication switch only, no seed/apply authority |
| STOCKROOM_DEMO_WORKSPACE_ID | Lowercase 24-hex OID, distinct from private | Required when demo enabled and for seed command; explicitly preallocated root used by 32's deterministic child-ID recipe |
| STOCKROOM_TRUST_PROXY_MODE | off, cidr or hops | Runtime; local/test off unless explicitly exercising a synthetic proxy; deployed policy must be qualified |
| STOCKROOM_TRUST_PROXY_CIDRS | JSON array of 1..32 explicit literal CIDR ranges | Required only for cidr mode; no trust-all range or generic whole-private-network alias |
| STOCKROOM_TRUST_PROXY_HOPS | Canonical integer 1..4 | Required only for hops mode with proven fixed path; rejected in other modes |
| STOCKROOM_LOG_LEVEL | info, warn or error; local/test may additionally select debug | Default info; debug does not permit secret/body dumping |
| STOCKROOM_RELEASE_ID | 1..80 ASCII letters/digits/dot/underscore/hyphen | Required deployed build/runtime context; actual revision bound in evidence, never a public authority claim |

Use the fixed frontend/dist path resolved from the repository/release root; do not accept a public request or arbitrary environment path as a filesystem root. Deployed listen address is fixed 0.0.0.0; local API is fixed 127.0.0.1. No arbitrary CORS origin list, public bypass secret, test clock, seed-on-startup, insecure-cookie toggle or allow-all-network flag exists.

Hostnames may contain lowercase DNS labels or the explicit selected loopback host. Parse origins with URL, then compare the canonical serialized origin against the supplied exact allowed form; reject opaque/null origins, wildcard/regular-expression origins, credentials, ambiguous ports and alternate spellings. Use the selected origin for security decisions, not req.hostname or forwarded-host input. If a custom domain replaces the provider hostname, explicitly qualify the new canonical origin/cookie boundary.

Connection strings may use only supported mongodb:// local or mongodb+srv:// Atlas forms under the profile. Atlas requires verified TLS and authentication; local use may be loopback-only without authentication in an isolated developer-owned process as section 6 describes. Do not allow invalid certificates, arbitrary driver URI overrides or conflicting read/write concerns to weaken 31. Parse and compare relevant options; reject conflicts before connection.

### 5.3 Secret files and templates

Only the documented URI and session-secret keys support the paired _FILE alternative in runtime. Provision/recovery password alternatives are below. Require exactly one source when the secret is needed. Bound each secret file to 16 KiB, require valid UTF-8 without BOM and read only a protected regular file; reject directory/symlink redirection outside the reviewed secret location. Resolve real paths without printing contents. Operator secret files live outside the repository/public build and use restrictive owner access.

Password files are exact text: do not trim, normalize or remove a final newline automatically. A newline accidentally written by a shell is part of the attempted password and must fail the password policy where disallowed. URI text is a single URI with no surrounding whitespace/control characters. Session-secret files contain parsed JSON; JSON formatting whitespace is allowed, not whitespace inside a canonical key value.

Use provider runtime secrets/secret files for deployed values. Render documents runtime secret files and environment-variable save/deploy choices; a saved value may not take effect until deployment. Follow the maintenance sequence when applying changes. Do not echo imported env files or assume a dashboard edit hot-reloads an existing process. [Render environment variables and secrets](https://render.com/docs/configure-environment-variables).

Future .env.example files contain names and harmless placeholders with clear requiredness, never working passwords, credential-bearing URIs or actual secret keys. Real .env variants, secret files, DB dumps, session stores and raw test artifacts must be excluded from Git and public assets. Verify actual ignore rules when implemented; this document creates no template or ignore file. Do not overwrite a developer's existing local config.

Generate secrets with a cryptographically secure local generator in an authorized operator environment. Keep the session signing array stable across ordinary restarts; regenerating it on every boot logs everyone out and breaks recovery assumptions. Rotation procedure: deploy a new first key while retaining current verifier(s), maintain the necessary verifier window for outstanding 8-hour absolute sessions, then remove retired keys in another controlled deployment. Suspected compromise instead requires deliberate session invalidation under 36; do not preserve a compromised verifier merely for convenience.

### 5.4 Operator-only inputs

| Key / input | Required use | Rules |
| --- | --- | --- |
| STOCKROOM_PROVISION_OWNER_NAME | Initial provision apply | Explicit normalized name under 12/29; no sample default |
| STOCKROOM_PROVISION_OWNER_EMAIL | Initial provision apply | Canonical unique owner email under 12/29; no sample login |
| STOCKROOM_PROVISION_OWNER_PASSWORD or STOCKROOM_PROVISION_OWNER_PASSWORD_FILE | Initial provision apply | Exactly one secret source; 12's password and Argon2 policy |
| STOCKROOM_PROVISION_WORKSPACE_NAME | Initial provision apply | Explicit private workspace name |
| STOCKROOM_PROVISION_WORKSPACE_TIMEZONE | Initial provision apply | Supported IANA zone under owning contract; not OS locale |
| STOCKROOM_PROVISION_WORKSPACE_CURRENCY | Initial provision apply | Supported currency code from 29; derive its fixed minor unit, do not accept arbitrary exponent |
| STOCKROOM_RECOVERY_PASSWORD or STOCKROOM_RECOVERY_PASSWORD_FILE | Explicit owner recovery apply only | Separate new credential, same policy; not provision rerun behavior |
| --expect-target | Setup/provision/seed/recovery apply and verification | Non-secret target fingerprint from a separately reviewed target descriptor; mismatch fails before writes |
| --mode | Explicit command mode | Only the finite modes defined in section 10; no inferred apply/reset |

Common runtime binding/DB/environment inputs are reused by each operator's separately loaded configuration profile. A profile must declare which credentials and input subset it accepts. Do not inject provisioning/recovery passwords into the ordinary service or frontend build. Plan/verify operations use only inputs actually needed for read-only inspection; initial apply explicitly requires all initial values. No secret is accepted as a CLI argument or URL.

Application user IDs are provisioned configuration bindings, not email-derived database adoption. Private/sample bindings remain stable across releases. Changing them is an explicit reviewed recovery/migration operation, not a way to select another user's data.

## 6. Local development and test replica sets

### 6.1 Selected local server and ports

Select self-managed **MongoDB Community 8.0.38** as the initial exact local/test server patch, preserving 03's 8.0 line. The official release notes list that public patch; Atlas-only patches are not local binary selections. Record the actual installer/archive checksum, platform, architecture, server version and FCV during environment setup. No floating MongoDB latest image or automatic upgrade is permitted. [MongoDB 8.0 release notes](https://www.mongodb.com/docs/manual/release-notes/8.0/).

Use a developer-owned single-member replica set named stockroom-local on localhost:27017 with a dedicated absolute data/log directory outside repository source and public assets. Bind only loopback. Select stockroom_local as the explicit developer database, with synthetic IDs/credentials and no real private records. If the port/directory is occupied, inspect ownership and select an explicit new local profile; never stop or reuse an unknown database process. Do not expose a local unauthenticated server to LAN/public interfaces.

Initialize the new, empty, verified local set explicitly through an operator setup step. Its member hostname is localhost:27017 and the connection specifies replicaSet=stockroom-local. Wait for writable primary before schema/fixture work. A standalone mongod is not sufficient. MongoDB documents separate development/test replica-set setup; the local single member is deliberately narrower than a resilient deployed topology. [Replica-set development guidance](https://www.mongodb.com/docs/manual/tutorial/deploy-replica-set-for-testing/).

The future ops/local/ procedure must state exact native Windows and qualified Linux setup/start/stop commands for the chosen installation, verified data-directory path, auth choice and logs. Do not introduce Docker Desktop as an assumed installed requirement. A later reviewed container equivalent must pin 8.0.38 and its verified image digest and preserve loopback/replica-set behavior; no invented image digest is supplied here.

Select Vite 127.0.0.1:5173 with strictPort=true and the API 127.0.0.1:3000. Browse the same selected host spelling consistently; localhost and 127.0.0.1 are different cookie/origin contexts. The browser origin is http://127.0.0.1:5173. Vite proxies /api to the loopback API while retaining /api/v1 paths and browser Origin. API validates that configured web origin, not its internal port. Do not enable credential CORS to bypass a broken proxy.

Local cookies use 12's stockroom.sid with Secure=false only in this explicit loopback HTTP profile. Session expiration, CSRF, workspace isolation, entitlements and transactions remain enforced. Vite/HMR gets a development-only resource policy; it is not the deployed CSP. Local runtime does not automatically provision or seed when dev:api starts.

### 6.2 Test target ownership

Follow 34's exact stockroom_test_<32hexRunID> database convention, one owned DB/binding per parallel worker. The test supervisor supplies an independently held capability plus target descriptor, not just a prefix. Validate actual connection, environment, database and app bindings at setup and cleanup. The normal local/demo/private profiles must never be fallback test targets.

Use the selected real replica set and installed 29 constraints for integration/race assertions. Additional synthetic users/workspaces exist only inside isolated fixtures to prove rejection. Exclude test clock/fault hooks, fixture APIs and cleanup permissions from production composition. No HTTP route can create a test database or enable a fault.

A single member proves local transaction/rollback behavior; it does not prove majority survival across an election or Atlas regional failure. Rehearse multi-member faults only on an authorized isolated topology. Atlas Free limitations cannot be worked around by fault injection into a private cluster. Exact workload/fixture and browser limits remain 34's; do not expand timeout allowances because an environment was misconfigured.

## 7. Atlas connection, persistence and database preparation

### 7.1 Account and network boundary

Use the authorized Atlas project/cluster and explicit database. Separate the database user used by the application from the setup/recovery operator. The initial runtime credential may use readWrite on the single application database, including session/index adapter needs; it must not have project administration, cross-database read/write or user-management privileges. This is an operational privilege baseline, not a database-enforced immutable-ledger claim. The API/repository controls still enforce immutable history.

The setup credential may additionally need database-scoped dbAdmin for validators/collMod/index inspection under the reviewed setup plan. Restrict its lifetime and access, then remove it from the service. If a custom least-privilege role is used, verify all actual adapter/schema commands before deployment; do not invent an untested role that prevents sessions from initializing. Operator credential recovery/role propagation is recorded and tested, not assumed instantaneous.

Use authenticated Atlas SRV/TLS with ordinary certificate/hostname verification. Reject tlsAllowInvalidCertificates, tlsAllowInvalidHostnames and insecure transport exceptions. Do not print the parsed URI, username, password or connection error object with credential-bearing fields. Validate unexpected URI query options rather than allowing them to override the selected transaction/read concerns.

Allowlist the actual service outbound ranges in Atlas and the authorized operator workstation's temporary public address for operator work. Obtain ranges for the actual service/region; they are shared outbound ranges, not proof that only this app can connect. Authentication remains mandatory. Remove temporary access after the operation. Do not default to 0.0.0.0/0 or confuse outbound Atlas allowlisting with inbound Express proxy trust. [Render outbound IP documentation](https://render.com/docs/outbound-ip-addresses).

Record network access and actual Atlas server version/FCV/topology in non-secret deployment evidence. Confirm primary-capable replica-set transactions, majority writes and required aggregate/read options. Do not change Atlas's managed server version, tier, retention or network exposure merely to match a local fixture.

### 7.2 Database setup and schema drift

Before open-mode admission, explicitly prepare all **19 collections** from 29: users, workspaces, products, suppliers, customers, warehouses, bins, stock_balances, reservations, purchase_orders, receipts, sales_orders, shipments, sales_order_events, transfers, stock_counts, stock_movements, posting_operations and sessions.

The setup tool reads the model-owned validators, named indexes, key order, uniqueness, collation/options and native session shape. It produces a read-only plan against the exact target, then applies only reviewed non-destructive creation/compatible changes. An incompatible existing validator/index, duplicate key, unsupported field type or unexpected collection metadata is a blocker; never drop an index/collection, delete duplicates or rewrite balances automatically. Existing business data is preserved.

Do not infer business schema from current Mongoose defaults. Install/inspect strict JSON Schema and $expr validation, BSON Long numeric representation, required-null fields, unique constraints, source/operation identities and scope indexes from 29. Record the schema/index definition hash with release evidence; no new migration ledger collection is introduced by this file.

Set production business model autoIndex=false and autoCreate=false. Request handlers, imports and runtime readiness do not run syncIndexes, database setup, migrations or corrective writes. Explicit setup is separate from traffic admission. Ordinary startup may let connect-mongo idempotently create/verify its **exact** native expires_1 TTL index; no general business auto-index behavior follows.

Sessions retain 29's adapter-owned _id/string, session/serialized-string and expires/Date shape, with stringify=true, timestamps=false and touchAfter=0. The TTL index is {expires:1}, expireAfterSeconds=0, named expires_1. Do not add business workspace fields or timestamps to adapter rows, and do not put TTLs on posting operations, movements or other history.

Schema setup is idempotent when exact expected definitions already exist: report unchanged, do not touch records. Verify after apply through fresh metadata reads. A schema migration requiring data transformation needs its own reviewed procedure, rehearsal, compatibility and backup/recovery plan before use; the generic setup command is not permission to perform it.

### 7.3 Client/pool and transaction settings

Prefer one verified compatible MongoClient owned by the database composition, shared with Mongoose/connect-mongo where their resolved driver/client interfaces support it. Inspect actual dependency resolution under pnpm first. If a separate session client is required, record why, its bounded pool and total connection footprint; do not unknowingly instantiate a pool per request or module.

Select the following initial client transport configuration, subject to V35-09 qualification:

| Setting | Selected initial value / interpretation |
| --- | --- |
| maxPoolSize | 10 per client; one business client, at most one separately justified session client |
| minPoolSize | 0 |
| maxConnecting | 2 |
| waitQueueTimeoutMS | 1000 |
| serverSelectionTimeoutMS | 2000 |
| connectTimeoutMS | 5000 |
| socketTimeoutMS | 10000 |
| Read preference / normal coherent reads | Primary, with 31's bounded snapshot/read session rules |
| Transaction options | readPreference=primary; readConcern=snapshot; writeConcern w=majority, j=true; maxCommitTimeMS=2000 |
| API scheduling deadlines | 30/31 budgets, independent monotonic timers and remaining-time checks |

Pool size is not total Atlas connection count: topology-monitoring sockets, operator/test clients and overlapping maintenance processes also consume connections. Measure actual totals and memory against the selected tier. These values are design ceilings, not measured support for a particular concurrency.

Set read command maxTimeMS from the remaining ordinary/lookup/export snapshot budget and close cursors/sessions in tracked finally scopes. Do not set maxTimeMS on operations that do not support it. Session-store operations also need observed finite transport behavior. The transaction runner must honor 31's shared body/commit scheduling limits; transport timeouts alone do not implement that protocol.

Do not use driver 7.9.1's deprecated/no-effect session/commit timeoutMS as the overall deadline, or add a nonexistent TransactionOptions timeoutMS. Do not wrap manual retries in an additional automatic transaction retry loop. In-flight protocol retries may outlive the HTTP response; keep them owned, bounded and observed as 31 requires. Socket errors/timeouts can leave commit outcome unknown. A shorter socket timeout cannot be used to label a possibly committed action rolledBack.

## 8. HTTP delivery, origin and session configuration

### 8.1 Reverse-proxy qualification

Use explicit trust proxy configuration before session/rate-limit middleware. Off means the direct socket is authoritative. cidr trusts only the reviewed literal proxy ranges. hops is permitted only after proving every route to the process has the same trusted path length and the edge sanitizes forwarded headers. Never select true, a copied 1 or all private-network ranges just because TLS terminates upstream. Express documents how forwarded values and alternate path lengths affect trust. [Express proxy guidance](https://expressjs.com/en/guide/behind-proxies/).

The actual Render service must be probed from controlled clients with forged X-Forwarded-For, X-Forwarded-Proto and X-Forwarded-Host, duplicate headers, IPv4/IPv6 and normal traffic. Verify observed req.ip, req.protocol/req.secure, canonical-origin comparison and limiter identity. Check for a shorter/direct origin path and spoofed HTTPS. Redact network identifiers in public evidence; retain sufficient restricted procedure context to reproduce.

A selected mode plus recorded CIDRs/hop count and real probe evidence is a release requirement, not an invented value in this document. Deployed open mode must refuse a missing/unqualified proxy profile. Do not use Render outbound ranges as trust proxy ranges; they describe a different network direction. No public debug endpoint may disclose headers or toggle trust for this check.

### 8.2 Sessions and request protection

Use express-session with the persisted adapter under 12/29. Select resave=false, saveUninitialized=false and rolling=false. Deployed cookie is __Host-stockroom.sid; HttpOnly=true, Secure=true, SameSite=Lax, Path=/ and no Domain. Anonymous lifetime is 10 minutes and authenticated lifetime is 8 hours absolute; cookie, application deadline and store expires must remain aligned. Touch/set must not extend the deadline.

Sign-in regenerates the ID and CSRF state, and awaits persisted authenticated state before success. Sign-out awaits current-session destruction. Ordinary in-flight handlers cannot resurrect a destroyed session or resave an old principal. Current active owner/workspace binding and userAuthVersion are revalidated under 12/31; a cookie or stored plan snapshot is not sufficient.

The CSRF token is 32 random bytes encoded as 43 canonical base64url characters. Preserve 13/30's exact Origin, absent-Origin Referer fallback, Fetch Metadata and X-CSRF-Token rules, including bootstrap restrictions. SameSite and HTTPS do not replace CSRF. Normal public demo reads do not allocate an owner session. Private/demo projections, cookies, query clients and recovery state remain separated by 07/13/25.

Argon2id provisioning/recovery uses 12's memoryCost=19456 KiB, timeCost=2, parallelism=1, at least 16 random salt bytes and 32-byte hash. Password length is 15..128 Unicode code points and at most 512 UTF-8 bytes under the owning validation rules; do not trim or normalize. Use the same configured-cost dummy hash path for unknown/ineligible login subjects without claiming exact timing equality.

Test sessions across a process restart with unchanged signing keys and persistent store. Exercise absolute expiry, regeneration, logout races, store failure and authVersion revocation. A TTL row's continued existence is not eligibility. Do not log or include in evidence raw session IDs, CSRF tokens, signing keys, password hashes or authenticated browser storage exports.

### 8.3 Headers, content and static routing

Preserve the enforced deployed policy from 13:

| Header / surface | Required behavior |
| --- | --- |
| CSP baseline | default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; frame-src 'none'; form-action 'self' |
| Scripts | script-src 'self'; script-src-attr 'none'; no inline/eval permission |
| Styles | style-src 'self' 'unsafe-inline' for selected runtime style attributes only |
| Other sources | connect-src 'self'; font-src 'self'; img-src 'self' data:; manifest-src 'self'; worker-src 'none' |
| Deployed mixed content | upgrade-insecure-requests; no HMR/websocket exception copied into production |
| Frame/MIME/referrer | X-Frame-Options DENY; X-Content-Type-Options nosniff; Referrer-Policy same-origin |
| Transport | HSTS max-age=31536000 after verified HTTPS; no includeSubDomains/preload without separately established ownership/support |
| Other exposure | Cross-Origin-Resource-Policy same-origin; Permissions-Policy disables camera, microphone and geolocation |
| API | Cache-Control no-store; no response ETags; no credential CORS or HTML fallback; server request IDs under 30 |

Use Helmet with explicit compatible policy rather than relying on changing defaults. Disable Express identification. Test Radix/shadcn components, tables, dialogs, print/pick screens, screenshots and downloads under the enforced policy. All required fonts/images/scripts are self-hosted. No service worker, external analytics/CDN font or payment script is added.

Serve only frontend/dist, deny dotfiles and directory listing, and never mount the repository root, backend/dist, node_modules, env files, source maps, database dumps or operator artifacts. Vite content-hashed JS/CSS assets receive public, max-age=31536000, immutable. The SPA HTML receives no-cache and no embedded private workspace/session data. Stable-name public WebP captures use revalidation; do not mark them immutable unless content-addressed. They must be actual seeded-app captures under 25, not mockup evidence.

Register API and health routing before the static/SPA handler. /api and /api/v1 unknown paths return safe API errors, never index.html. Honor 30's method/HEAD/OPTIONS rules and problem types. Missing assets return 404 with the proper non-HTML response.

For initial browser navigation, GET/HEAD with HTML acceptance may serve the SPA at /, /login, /app and /demo plus their documented child paths from 28. React Router handles authorized/private/demo and not-found screens; serving the shell grants no data. Keep unknown prefixes and operational/API paths out of the SPA fallback. Do not install an Express 4-style wildcard route incompatible with selected Express 5; test actual matcher behavior and direct nested navigation.

### 8.4 CSV and upstream transformations

Private Pro CSV must preserve 23/30's complete encoded file, BOM/CRLF/safe cells, byte bound and **uncompressed byte-verifiable Content-Length**. Prepare/validate the whole bounded representation, release DB resources, perform the final eligibility checkpoint, then send headers/body. No partial/truncated success, public demo CSV or visible-page-only export is allowed.

Do not enable application compression on CSV; set Cache-Control: no-store, no-transform on its response, retain the exact length and verify the actual delivered representation. Render documents automatic Brotli/gzip support, so application intent alone cannot prove that the edge honors this contract. [Render native feature support](https://render.com/docs/native-runtimes).

V35-10 must inspect real edge responses for ordinary browser Accept-Encoding, gzip/br and identity negotiation, success/error paths, content encoding, Content-Length and downloaded bytes. Check below/at/over existing row/byte limits and a mid-delivery disconnect. A Fetch-decompressed body or a local Supertest pass is insufficient evidence of uncompressed edge delivery.

If the selected native edge removes/changes the required length or transforms the representation despite the policy, the host remains unqualified. Reconcile an explicitly supported host/edge configuration or a reviewed hosting alternative before release. Do not silently weaken 23/30 or add a paid proxy to make the target appear compliant.

## 9. Admission, timeouts and resource bounds

### 9.1 Preserve existing API limits

Apply 30's JSON request bound of 262144 UTF-8 bytes, depth 12, encoded target 4096 bytes and 32 query entries. Reject compressed request bodies. Maximum successful JSON representation is 2097152 encoded bytes; the application BSON-record limit is separately 1048576 bytes. Page defaults/maxima remain 25/100. Validation and safe error translation must run before costly business work where possible.

Retain these single-process fixed windows from 12/30:

| Admission class | Ceiling |
| --- | --- |
| Login pair and IP | 5 normalized-email/IP attempts per 15 minutes; 30 per IP per 15 minutes |
| CSRF bootstrap | 60/IP/minute before allocating a session |
| General public/demo API | 120/IP/minute |
| General private API | 300/authenticated workspace/minute |
| Private business writes | 60/workspace/minute, additional to general admission |
| Dashboard/report/confirmation-preview reads | 30/private workspace or demo IP/minute, additional to general admission |
| CSV preparation | 3/private workspace/minute; one preparing export per workspace and per process |
| Counter cardinality | At most 8192 active keys/process; bounded expiration cleanup |

Count denied attempts as specified in 30. Use the selected limiter's IPv6-safe normalization after verified proxy interpretation. Return RATE_LIMITED with integer Retry-After for exhausted windows, EXPORT_BUSY for occupied export permits and ADMISSION_CAPACITY when new counters cannot be tracked safely. Do not evict active keys to bypass a ceiling.

These limits reset on process replacement and are not a durable abuse ledger. They require one admitting API process; no second worker/region/cluster is allowed without a coordinated policy review. Provider edge mitigation is supplementary and cannot replace workspace-aware rules. Disable automatic client/test-runner mutation retries outside the safe same-intent protocol.

### 9.2 Response and transport deadlines

| Stage | Selected bound / rule |
| --- | --- |
| Ordinary read snapshot | 5 seconds |
| Body-based operation lookup | 2 seconds |
| Mutation response | 15 seconds after validated admission |
| Transaction body | Shared first 8 seconds; at most 3 bodies total |
| Commit scheduling | At most 3 calls/transaction; start only with at least 2.5 seconds left in response budget; maxCommitTimeMS=2000 |
| CSV database read / preparation | 5 seconds / 10 seconds |
| Browser fetch budgets | Read 8s; lookup 5s; mutation 20s; complete export 60s |
| Export representation | At most 10000 rows and 10485760 encoded bytes under 23/30 |
| Node incoming headers | headersTimeout=10000 ms; maxHeaderSize=16384 bytes |
| Node incoming complete request | requestTimeout=15000 ms |
| Node keep-alive / idle socket | keepAliveTimeout=5000 ms; general socket idle timeout=30000 ms |
| Graceful shutdown target | Stop admission immediately; aim to settle/close within 25 seconds, before the verified provider grace limit |

The Node parser/header/request settings are selected transport protections. requestTimeout concerns receiving the request, not the lifetime or cancellation of a database mutation. Node exposes separate HTTP timeout controls; qualify them on the actual selected runtime. [Node 24 HTTP documentation](https://nodejs.org/download/release/latest-v24.x/docs/api/http.html).

Track monotonic business deadlines independently of incoming parser timers and idle sockets. A continuous slow download may remain active while the browser's full-export budget expires; a browser abort still cannot reverse an accepted posting. Verify edge request/idle/response timeouts support this matrix and record upstream errors that occur before application middleware. Do not claim every upstream/parser rejection carries the JSON Problem Details or requestId generated by Express.

Stop scheduling application body/commit retries when 31's budget is exhausted. Keep already dispatched driver work owned until observed cleanup; do not make it an untracked promise or a background retry queue. If response deadline expires after possible commit dispatch, return/retain unknown semantics as applicable. Do not label it rolledBack because of socket closure, abort signal, endSession, process shutdown or deployment.

Bound database cursors, export buffers, concurrent expensive work and limiter entries. Capture process RSS/heap, connection counts and actual late-command behavior during 34's representative workloads. No heap size or concurrency throughput claim is inferred from a tier name. The configured pools, deadline checks and one-export permit must be exercised under contention. A workload failing target limits remains a release blocker or requires a documented reconciled choice.

## 10. Explicit operator interfaces

### 10.1 Target proof and output contract

The following planned compiled entry points belong under 04's backend scripts boundary. They are not public API endpoints and are not called by install, build, app import, server startup, login, health probes or ordinary HTTP requests.

Every entry point validates its dedicated config, an independently reviewed target descriptor and --expect-target before any write. The descriptor includes environment, canonical SRV seed host or local loopback target, expected replica-set identity, explicit database name and private/owner/demo bindings. Canonicalize a fixed versioned field order and hash it with SHA-256 for the fingerprint; never hash or output the URI/password as target evidence.

After connection, compare actual topology/replica-set identity, TLS profile, selected DB and configured bindings with that descriptor. A correct fingerprint of a wrongly loaded config is not independent target proof. Resolve the expected descriptor from protected operator context, not a public request or a self-approved value printed by apply. Local/test additional ownership guards still apply.

Mode is mandatory. Plan is read-only; apply is explicit; verify is read-only after/before apply where supported. Exit 0 means that requested mode met its stated assertions, not that another mode ran. Select exit 2 for invalid configuration/target and exit 3 for detected drift/conflict; other execution failures use exit 1. No secret/full document/session dump is emitted. Summaries include release ID, mode, non-secret target fingerprint, expected/actual count categories and safe PASS/FAIL/NOT RUN checks.

Plan/verify may query metadata and authorized synthetic manifest facts; they may not create the DB, initialize indexes, allocate sessions, hash/persist owner credentials or repair data. Confirm this through real before/after evidence, not only a --dry-run label. There is no generic --force, --reset, --drop or ignore-target flag.

### 10.2 Planned commands

Commands are shown from the repository root after a successful build. Angle-bracket values are documentation notation for a separately established non-secret fingerprint, not literal input.

~~~text
pnpm --filter @stockroom/api exec node dist/scripts/database/setupDatabase.js --mode plan --expect-target <fingerprint>
pnpm --filter @stockroom/api exec node dist/scripts/database/setupDatabase.js --mode apply --expect-target <fingerprint>
pnpm --filter @stockroom/api exec node dist/scripts/database/setupDatabase.js --mode verify --expect-target <fingerprint>

pnpm --filter @stockroom/api exec node dist/scripts/provisionOwner.js --mode plan --expect-target <fingerprint>
pnpm --filter @stockroom/api exec node dist/scripts/provisionOwner.js --mode apply --expect-target <fingerprint>
pnpm --filter @stockroom/api exec node dist/scripts/provisionOwner.js --mode verify --expect-target <fingerprint>

pnpm --filter @stockroom/api exec node dist/scripts/seedDemo.js --mode plan --dataset stockroom-office-demo --version 1 --expect-target <fingerprint>
pnpm --filter @stockroom/api exec node dist/scripts/seedDemo.js --mode apply --dataset stockroom-office-demo --version 1 --expect-target <fingerprint>
pnpm --filter @stockroom/api exec node dist/scripts/seedDemo.js --mode verify --dataset stockroom-office-demo --version 1 --expect-target <fingerprint>

pnpm --filter @stockroom/api exec node dist/scripts/recoverOwner.js --mode plan --expect-target <fingerprint>
pnpm --filter @stockroom/api exec node dist/scripts/recoverOwner.js --mode apply --expect-target <fingerprint>
pnpm --filter @stockroom/api exec node dist/scripts/recoverOwner.js --mode verify --expect-target <fingerprint>
~~~

Selected source paths are backend/src/scripts/database/setupDatabase.ts, backend/src/scripts/provisionOwner.ts, backend/src/scripts/seedDemo.ts and backend/src/scripts/recoverOwner.ts. They use shared config/services/repositories, not copied business logic. They do not exist by virtue of this table. Do not run these commands until implemented, reviewed and authorized for the named target.

Use a trusted verified operator workstation with the exact release graph/build and temporary Atlas access. Render Free does not provide ordinary SSH/dashboard shell access; a paid shell/job is not assumed. [Render SSH availability](https://render.com/docs/ssh). Never paste a privileged command into a public app input or add a web admin route because a host lacks a shell.

### 10.3 Owner provisioning and credential recovery

Provision plan/verify classifies the configured private workspace/user relationship as absent, exact existing or conflicting. Initial apply requires the full explicit initial values from section 5.4 and exact configured IDs. It creates one active private Starter workspace and one Owner/Admin, respecting supported currency/timezone/name/email constraints. No product, warehouse, stock or sample account is created.

Hash the initial password with the selected Argon2id policy outside retryable transaction callbacks. Create the linked owner/workspace atomically with required unique constraints and 31's applicable controls. A global email collision, occupied ID, unexpected second owner, partial relationship or wrong workspace kind fails closed; do not adopt or overwrite it.

An exact existing owner/workspace is skipped unchanged on normal rerun. Preserve password hash, authVersion, names, timezone, currency/lock, plan, lifecycle, revisions/timestamps and all private records. Changed provision inputs do not reset credentials or update preferences. Verify must prove invariants without printing owner email/hash or changing the row. Do not imply that an existing password was compared merely because its inputs were re-supplied.

Credential recovery is a **separate explicit operation** targeting that same trusted configured owner. In maintenance, plan identifies the affected identity/authVersion and required session invalidation without revealing credentials. Apply validates the separately supplied new password, hashes it outside retry callbacks, then transactionally replaces the credential and increments authVersion with the relevant user/workspace controls from 29/31. It does not change email, membership, plan, base currency or private data.

Old authenticated sessions fail current authVersion checks immediately after acceptance; cleanup of old adapter rows is secondary and must not weaken that authority check. Verify the new credential through the normal login path and prove an earlier session is rejected. Do not store a recovery password, its hash or a reusable recovery token in evidence. Lost response on this non-ledger command requires inspection of its actual credential/authVersion outcome under the reviewed recovery procedure; do not silently apply repeatedly or invent an accepted posting-operation action.

Detailed operator access recovery and compromised-secret/session handling remain 36-owned release prerequisites. No public forgot-password/reset/signup endpoint is added.

### 10.4 Demo plan, apply, verify and publication

Implementation entry: `backend/src/scripts/seedDemo.ts` compiles to the command above. It requires all four flags, the absolute `STOCKROOM_TARGET_DESCRIPTOR_FILE`, explicit unpublished sample binding and the existing schema in verify mode. Apply additionally requires the maintenance barrier; the operator must quiesce actual writers before invoking it. Local/test descriptors retain the existing loopback/owned-run guards. Staging/production descriptors use the same version-1 fingerprint field order with their exact canonical Atlas SRV host, replica-set name, database and distinct bindings; the connected client and topology must match, with certificate/hostname validation enabled. Hosted commands require `STOCKROOM_RELEASE_ID`; URI secret files use the existing protected-file reader. URI, payloads, credentials and operation keys/digests are never printed.

Plan and verify perform no business writes. Apply executes only missing recognized-prefix steps using the frozen original descriptors and normal domain services. Conflicts, holes, edited dependencies and unproven metadata saves stop dependent work; normal reruns preserve existing data. Complete-state verification includes independent literal balances/effect/source/reservation counts and report/dashboard/count-read expectations. Exit 0 means the requested mode met its assertions, 2 means invalid target/configuration, 3 means drift/conflict or incomplete verification, and 1 means another execution failure or unresolved outcome. Pending database work drains before resource closure. Startup only performs read-only verification for a configured public binding; unavailable/incomplete/unsafe samples stay unavailable while otherwise valid private access remains independent. Neither the command nor startup enables publication.

Use exactly 32's stockroom-office-demo version-1 manifest, deterministic IDs, frozen payloads and fixed operation keys. The configured demo root is explicitly preallocated, recorded in the target descriptor and used as the input to 32's child-ID recipe; it must differ from private and match any existing canonical sample root. It is an active Pro INR / Asia/Kolkata synthetic workspace with no application owner user/session; sample contacts remain redacted synthetic records.

Plan reports missing/exact/drift/unproven state read-only. Apply may create a missing sample dataset or resume an exactly recognized accepted prefix under 32, using normal 31 transaction/inventory controls and the original fixed keys/payloads. It cannot rewrite later edits, infer a replacement key from current balances, repair holes, detach seed metadata or silently reset a sample workspace. Uncertain operation results are reconciled under the same accepted-operation rules.

Verify checks the full manifest/invariants, no private contamination, projection redaction and required counts/relationships. Preserve 32's **34 accepted operations and 30 physical movements** and its exact balance/reservation/document/report expectations; do not replace them with old illustrative outstanding-purchase examples. Ordinary rerun must produce no duplicate movements, reservations or quantities.

Set STOCKROOM_DEMO_ENABLED=false while seeding/upgrading/verifying the dataset and during maintenance. The demo workspace may need to be active for normal domain service posting; that is not public publication. No public ready field, fake seed-completion posting, public selector or second production data architecture is introduced.

Only after complete verification may an authorized deployment enable the fixed public binding. Startup verifies root kind/status/plan/binding and the release's completed read-only manifest verification; public requests always enforce the fixed demo scope and finite DTO register. Wrong/unavailable binding yields safe unavailable behavior, never private fallback. Browser hiding is insufficient: API rejects sample writes and CSV.

Destructive reset/replacement is outside normal plan/apply/verify. It needs explicit target/scope authorization, quiescence and 36's reviewed backup/recovery procedure. Rehearse on a separate isolated database first. Do not clone a same-database canonical sample by stripping root seed metadata or introduce undocumented data cleanup.

## 11. Startup, health and graceful shutdown

### 11.1 Startup sequence

The server entry point owns lifecycle; app.ts remains a testable factory. Selected order:

1. Validate the entry-point config, environment pair, canonical origin, explicit mode, secret sources, release identity and proxy profile.
2. Verify compiled API/contracts and frontend/dist/index.html plus referenced release assets exist. Missing/incorrect artifacts fail startup.
3. Connect to the exact authorized database with bounded transport. Check actual target/topology and safe connection state without logging credentials.
4. In open mode, read-verify 29 schema/index metadata and configured private owner/workspace relationships. Initialize/verify the selected persistent session adapter and native TTL behavior. Do not provision, migrate or seed.
5. If demo is enabled, verify its fixed distinct binding, safe manifest/publication qualification and projection readiness. If disabled, keep demo unavailable without blocking otherwise valid private operation.
6. Compose security/admission/API/static/health routing in the documented order, then listen on the selected address/PORT and mark configured-mode readiness.
7. Emit a redacted startup event with release ID, environment, mode and safe readiness categories. Never dump configuration, owner identities, sessions or seed payloads.

Maintenance mode is allowed before schema/owner setup for first deployment. It requires valid config/artifacts and a bounded successful authorized DB connection/probe, but does not initialize sessions or require existing business metadata/owner rows. It rejects all API traffic before session allocation/business admission. This distinction lets the edge cut over to a healthy maintenance instance while trusted operator setup proceeds.

For open mode, unavailable DB/store, invalid binding, missing constraints or incompatible artifact is not a warning to bypass checks. Fail startup/remain unready. During service life, loss of necessary DB/store eligibility marks readiness unavailable and business requests fail closed. Readiness caches are not cached authorization for user/workspace access.

### 11.2 Operational endpoint contract

These operational routes are outside /api/v1 and are deliberately smaller than business envelopes:

| Route | GET response | Meaning |
| --- | --- | --- |
| /health/live | 200 application/json; {"status":"ok"} | Process event loop/handler responds; does not prove DB or business availability |
| /health/ready | 200 application/json; {"status":"ready","mode":"open"} or {"status":"ready","mode":"maintenance"} | Ready to serve the configured mode after its checks |
| /health/ready when unavailable/draining | 503 application/json; {"status":"notReady"} | Do not admit new business traffic |

HEAD returns matching status/headers without body. OPTIONS returns 204 with Allow: GET, HEAD, OPTIONS. Other methods return 405 with that Allow value and a finite {"status":"methodNotAllowed"} body. Unknown /health paths return 404 {"status":"notFound"}. Apply Cache-Control: no-store, nosniff and suitable security headers; no cookies/session allocation, business writes, credentials, topology, counts, stack traces or private IDs. No public debug/version/config/DB-reset endpoints.

Readiness uses initialized dependency state plus a coalesced bounded primary DB probe: target 1 second for a probe and cache its result no longer than 2 seconds. A probe timeout marks notReady; do not queue one probe per external hit. Observe failure and close resources if a driver command finishes later. Rate/cost protection for health must preserve the provider's probes; it does not consume or bypass business admission.

The host health path is /health/ready. An external business-availability check must interpret maintenance mode separately under 36; 200 maintenance is not a claim that sign-in/demo/API works. Provider health checks support deployment routing but do not prove inventory correctness. [Render health checks](https://render.com/docs/health-checks).

### 11.3 Draining and fatal failures

On SIGTERM or controlled local SIGINT, atomically mark draining, return unready and reject new API admission with 30's safe SERVICE_UNAVAILABLE classification. Stop accepting new HTTP connections, account for existing keep-alive requests and track every admitted handler/driver command/export. Do not call server.close and immediately terminate while a commit is still owned.

Allow already admitted work to settle within its existing budgets, including session persistence and already-started CSV delivery where possible. Do not extend a transaction body deadline or start another commit after its scheduling deadline to finish shutdown. Release DB cursors, export permits and sessions only with their actual completion/error state. Close the database client after owned work settles, or record bounded forced termination/unknown outcomes.

Aim for cleanup within 25 seconds. Render documents routing replacement before later SIGTERM and a default 30-second shutdown grace before SIGKILL; verify the actual service setting and behavior. [Render deployment lifecycle](https://render.com/docs/deploys). A force-kill can cut off driver cleanup or delivery. It does not reverse an accepted operation or prove that an uncertain commit failed.

After response headers, an interrupted CSV cannot become a JSON error; the client must not report a truncated file as saved successfully. A mutation connection lost during drain remains subject to original-key/source lookup recovery. Persist no ad hoc retry file on the ephemeral host and create no compensating stock movement automatically.

Fatal startup errors exit nonzero. Unhandled fatal runtime failures mark unready, stop admission, log a safe category and follow controlled shutdown; do not continue with uncertain shared initialization. Test normal termination, forced termination, DB disconnect and lost-response recovery on isolated targets. Windows local signal behavior and Linux host behavior are separate observations.

## 12. Release, maintenance and rollback procedure

### 12.1 Qualification record

Before an authorized rollout, record in the owning implementation task/evidence and handoff:

- Exact source revision, lockfile/schema-contract hashes, build outputs, Node/pnpm/native module versions, OS/architecture and release ID.
- Actual host/service identity, canonical origin, selected region/tier, instance count, auto-deploy/previews off, health path, build/start fields and shutdown setting.
- Database target fingerprint, server/FCV/topology, credential role categories, safe network access record and session-store mode.
- Qualified proxy mode and actual range/hop configuration, spoofing evidence, TLS/cookie/CSP/static/API cache behavior and uncompressed CSV edge result.
- Current quotas/cost controls, backup/restore route and evidence, actual resource/deadline workload results and cold-start limitation.
- PASS/FAIL/NOT RUN check references, remaining blockers, migration compatibility, prior release compatibility and explicit next action.

Keep sensitive account/network/identity detail in restricted operator context rather than public screenshots. Do not write credential values, cookies or full target URIs into Markdown evidence. Actual target values are intentionally not fabricated in this authoring document.

No current deployment record exists merely because these fields are specified. Missing required operational choices/checks remain visible prerequisites, not implicit approvals. The planned P13 deployment/release sprints and 37 will bind the actual tasks; this file does not create or check them.

### 12.2 First deployment order

1. Confirm the intended target/action is authorized, the release graph exists, and isolated checks under 34 passed for that revision. Resolve open contract/host qualification, including CSV/proxy behavior, before claiming readiness.
2. Establish reviewed network/credentials/target descriptor and preallocated private/owner bindings. Select demo binding from 32. Keep operator credentials and initial secrets out of runtime/build assets.
3. Build the release reproducibly. For an initial unpublished host, deploy in maintenance with demo disabled. Validate health/static/error behavior and confirm there is no prior open service using the target.
4. Use explicit operator plan/apply/verify to install exact schema/indexes and provision the real owner. Verify no sample account/private seed side effect. Remove provision inputs from ordinary runtime context.
5. Run demo plan/apply/verify under 32 while unpublished. Check all synthetic/redaction/isolation facts and retain evidence.
6. Rehearse 36's available backup/restore route against an isolated restore target, with independent inventory/operation/session checks. A successful DB connection or dump file alone is insufficient.
7. Confirm production config/proxy/session/store/target facts and publish only qualified features. Deploy open mode with intended demo enablement using the controlled transition below.
8. Run authorized non-destructive release smoke checks and observe logs/readiness; record exact results, remaining limitations and next action.

Do not execute destructive fixtures, race suites, sample resets or full load generation against private records during a smoke check. If an actual posting smoke is required, use a separately authorized synthetic target/workflow with audited expected effects. Normal application service startup never performs steps 4/5 automatically.

### 12.3 Maintenance barrier for later deployments

The API rate windows and one-export permit are process-local. Native zero-downtime replacement may overlap old/new processes. Therefore a normal open-to-open deployment is **not** the selected safe rollout. The first release must include maintenance handling so all later revisions can use this barrier.

Use this sequence:

1. Freeze new operator work, select the current compatible release and validate backup/compatibility evidence. Keep automatic deployment off.
2. Deploy that compatible release with STOCKROOM_SERVE_MODE=maintenance and demo disabled. Its ready response may be 200 mode=maintenance so the provider can route traffic away from the old open instance.
3. The new maintenance instance admits no API business/auth/demo calls and allocates no sessions. The old open instance may finish its already routed/admitted requests under its normal rules until routing removal/drain.
4. Wait for provider confirmation that the old open instance exited, plus tracked handler/driver/export settlement or explicit unresolved-outcome recording. Confirm no other open service/process targets this database. Merely seeing a maintenance page is not proof of old-process exit.
5. Perform only reviewed authorized DB/operator changes while no instance admits business traffic; verify schema/data compatibility and required publication facts.
6. Deploy the qualified new release with open mode and intended fixed demo enablement. During overlap, its predecessor is maintenance and cannot accept business work. Exactly one process may admit business APIs.
7. Confirm old maintenance exit, new readiness, canonical-origin sessions, sample/private boundary and release smoke results. Record process-local counter reset and any uncertain request recovery.

Maintenance /api and /api/v1 requests, including auth/bootstrap/demo/lookup/export, return safe 503 SERVICE_UNAVAILABLE under 30, with no new business admission/session allocation. An attempt classified notAdmitted during maintenance says nothing about an earlier uncertain operation. Public static landing/shell and health may remain reachable; do not queue rejected mutations for later replay.

If the provider cannot establish this routing/drain ordering, or an automatic config save redeploys open mode before the barrier, stop rollout qualification. Do not solve it by temporarily running two open API instances or adding an undocumented distributed lock/collection. A platform-native hard-stop alternative requires its own observed sequence and reconciled deployment record.

### 12.4 Rollback and database compatibility

Rollback is an authorized release action, not an automatic data reversal. Enter the same maintenance barrier, inspect uncertain outcomes, select a previously built compatible revision and check that it understands the current schema, accepted-operation canonical version and seed/public DTO contracts. Reopen only after verification.

Do not run old seed/provision inputs to make data resemble an earlier build. Do not reverse movements, release valid reservations, clear operation evidence, reset authVersion or unlock base currency as rollback cleanup. Shipping/receiving already accepted remains accepted when the UI version changes.

An incompatible database migration blocks simple application rollback. Use the migration-specific forward repair or 36's reviewed restoration/reconciliation procedure; do not drop data or restore an old database over a live private workspace from this generic runbook. Restoring backup changes operational history and session/credential state and requires explicit scope, quiescence and verification.

Keep the prior compatible artifact/config descriptor until the release's operational retention policy permits removal. Source revision rollback does not guarantee compatible native dependencies or secrets. Capture actual post-rollback checks and any unresolved outcomes; do not report the incident resolved merely because /health/live returns 200.

## 13. Logging, monitoring and backup interfaces

Use selected Pino/pino-http with structured event categories, generated requestId, safe route/action type, latency, response status, configured release/environment, readiness transitions and sanitized outcome/cleanup categories. Use route templates instead of raw private URLs/query strings. Do not log request/response bodies, contacts, owner email, cookie/authorization/CSRF headers, operation keys/digests, session JSON or password/hash material.

Redact at collection time and logger serializers, not just after a file is written. Handle startup/driver/parser errors explicitly so nested connection/config objects cannot bypass redaction. Provider build/dashboard logs and browser/test artifacts are also disclosure surfaces. No private data is added to landing telemetry.

36 will define log access/retention, alert thresholds, quota/storage/connection observations, business-availability interpretation, incident escalation, backup encryption/access/retention and measurable RPO/RTO. These are not fabricated service guarantees here. Process-local files are not a persistent log/backup strategy.

Select only a backup facility actually available on the chosen Atlas tier. If managed backup is unavailable, the release needs a verified supported operator route and consistency/quiescence strategy under 36. In particular, do not assume mongodump --oplog or mongorestore --oplogReplay is supported on Atlas Free. A transaction-consistent multi-collection business restore cannot be inferred from an arbitrary live dump. The [Atlas Free restrictions](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) must be checked for the selected route.

Restore rehearsals use a separate verified target, preserve private/demo isolation and reconcile physical balances/reservations/movements/accepted operations, source statuses, revisions, currency lock and session invalidation. Do not expose restored session cookies or replay fixture postings into release data. Until 36's actual procedure and successful evidence exist, backup/recovery readiness is NOT RUN.

## 14. Deployment verification and acceptance

These IDs define deployment-specific obligations; 34 owns the broader test strategy and 37 will bind exact tests/tasks/evidence. All runtime/provider checks below are **NOT RUN at document authoring**.

| Check | Observable acceptance | Verification scope |
| --- | --- | --- |
| V35-01 | Wrong Node/pnpm/lockfile or missing contract dist fails reproduction; correct Linux build starts compiled API and self-hosted web assets | Fresh authorized build/runtime; inspect artifact/import graph and Argon2 hash/verify |
| V35-02 | Missing/invalid/unknown config, conflicting secret sources, unsafe origins/URI options, wrong environment pair and wrong target fail without data effects or leaked inputs | Unit/config and guarded integration; read-only before/after |
| V35-03 | Local loopback proxy preserves exact origin/path; deployed browser uses one HTTPS origin without credential CORS | Real local browser plus actual host nested-navigation/API checks |
| V35-04 | Setup exact definitions is idempotent; mismatched indexes/validators/duplicates fail without drop/repair; runtime does not run schema setup | Isolated real replica set; fresh metadata/state comparisons |
| V35-05 | Initial owner apply creates the configured single pair atomically; rerun preserves hashes/credentials/revisions/private data; conflicts fail closed | Synthetic provision and rollback/race cases, separate from demo |
| V35-06 | Recovery explicitly changes only allowed credential/auth controls; old sessions fail and new login works; provision rerun cannot reset password | Isolated real adapter/browser/API; restricted credential inputs |
| V35-07 | Fixed seed modes honor 32, preserve private records/edits and accepted prefixes; publication requires complete verification; sample writes/CSV fail at API | V32/V34 integrated assertions; exact operation/movement/report counts |
| V35-08 | Qualified proxy resists forged forwarded headers/alternate paths, yields correct HTTPS/IP/cookie and applies IPv6-safe rate identities | Actual edge controlled probes; no public debug endpoint |
| V35-09 | Selected pool/command/selection/socket settings and 31 deadlines are real; DB/store failure, commit ambiguity and late cleanup preserve correct classification | Real replica-set/driver fault evidence and actual target transport observations |
| V35-10 | CSV edge delivery retains complete uncompressed bytes/Content-Length under browser encoding negotiation and boundary/disconnect cases | Real host headers/wire/download evidence plus 23/30 byte fixtures |
| V35-11 | Enforced CSP/security/cookie/cache policies, static allowlist and API/health fallback behavior match specification; sensitive files unavailable | Actual browser/HTTP checks, including nested routes and missing assets |
| V35-12 | Session expiry, regeneration, logout races, restart persistence and authVersion enforcement pass with real store | Isolated API/browser and restart/store-failure evidence |
| V35-13 | Rate/resource limits and representative W-S/W-R/W-L cases meet existing bounds without bypass, truncation or hidden paid scaling | 34 workloads, recorded memory/connections/timing; cold starts separate |
| V35-14 | Liveness/readiness/maintenance are distinct, bounded, no-store and non-sensitive; outage/drain fails closed | Real composition and provider health behavior |
| V35-15 | Two-stage maintenance rollout never has two open admitting instances; restart/kill/lost response retains safe reconciliation | Authorized synthetic host rehearsal with process/routing/in-flight evidence |
| V35-16 | Prior compatible artifact rollback works; incompatible schema rollback is blocked; no accepted inventory/history reset occurs | Synthetic release rehearsal and migration compatibility review |
| V35-17 | Backup/restore route is available, isolated restoration/reconciliation/session handling passes and recovery targets are recorded under 36 | Actual supported backup/restore rehearsal; not a mock or dump-only claim |
| V35-18 | Release record links actual revision/config/target/checks and cost limitations; no required NOT RUN/FAIL is mislabeled ready | Content/evidence review under 34/36/37 and P13 release tasks |

Record procedure/command, expected assertion, actual result, date/timezone, revision, environment and limitations using the future evidence conventions. Keep PASS, FAIL and NOT RUN distinct. A successful local build is not a proxy, edge-compression, failover, restore or production browser result.

Verification is proportional during implementation: run affected checks after changes and reuse valid evidence against unchanged code. Release gates still require the full applicable set. Do not rerun destructive fixtures against private data, turn a required provider probe into a mock or waive a constraint to fit a Free tier.

Acceptance bindings include AS-014 for owner/security writes, AS-015 for currency/history, AS-016 for seed/private separation, AS-017 for operational/public UI and AS-018 for release/restore/traceability under [10](10_User_Journeys_and_Acceptance_Criteria.md). Broader inventory AS scenarios remain required through 34; deployment smoke does not replace them.

## 15. Implementation ownership, pending facts and completion

Future implementation files belong to 04's source owners: typed env/database/session/logging infrastructure, server lifecycle, HTTP middleware/health/static routing, explicit backend scripts, root build orchestration and ops/local/deployment support. API/frontend consumers retain 30/28 behavior. No generated host config, environment template, script or package change is authorized by this document-only request.

The deployment work maps to the planned [P13 phase](Implementation/Phase_13_Deployment_and_Portfolio_Release/00_Phase_Plan.md), [deployment/backup sprint](Implementation/Phase_13_Deployment_and_Portfolio_Release/P13-S01_Production_Configuration_Deployment_Backup_and_Restore.md) and [release/handoff sprint](Implementation/Phase_13_Deployment_and_Portfolio_Release/P13-S02_Release_Smoke_Checks_Demo_Walkthrough_and_Handoff.md). Foundational config, DB, session and test work must exist in earlier dependency-ready tasks; P13 is not permission to postpone security until release. Those planning files may not yet exist.

The following are deliberately unresolved **target facts**, to establish during authorized implementation/deployment rather than invent now:

| Fact / dependency | Required resolution before affected release |
| --- | --- |
| Actual Render/Atlas accounts, service/cluster/database IDs, region/tier/domain and quotas | Named restricted target descriptor, current cost controls and verified connectivity |
| Native target's exact pnpm/Node installation and Argon2/runtime compatibility | Reproducible graph, reviewed bootstrap and actual artifact/runtime evidence |
| Proxy address/path interpretation | Qualified literal ranges or proven hop profile and spoofing/alternate-path evidence |
| CSV automatic edge transformation | V35-10 pass or reconciled supported deployment alternative; no assumed no-transform guarantee |
| Actual Atlas server/FCV and local archive/container checksum | Recorded versions/provenance; local 8.0.38 pin and target-compatible constraints |
| Provider shutdown/routing behavior | Observed maintenance barrier and tracked drain/unknown-outcome behavior |
| Available consistent backup/restore, retention and recovery targets | Authored 36 procedure and successful isolated rehearsal |
| Workload/resource/cold-start behavior | Actual V34/V35 measurements and honest documented POC limitations |
| Executable scripts/templates/host settings and traceability/control records | Implemented in assigned future tasks; not implied by this document |

A source document's use of “implemented,” a provider tutorial's defaults or a phase checkbox is not runtime evidence. Resolve incompatible changes in the owning contracts and decision records before dependent implementation, while preserving this request's one-file scope.

This document is complete when its paths, source-backed provider facts and internal contracts have been reviewed. The deployment is complete only when the actual configuration, implementation, applicable verification, backup/recovery and progress/traceability records agree. At this authoring stage, no resource was created, no credential was provisioned, no database was changed and no deployment/runtime check is claimed to have passed.

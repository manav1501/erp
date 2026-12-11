# Native release preparation

Preparation only: no resource, deployment, backup, restore or publication has been executed. P14-S14 owns Linux/provider, proxy, custody, recovery and release qualification. P11 screenshots remain P14-S12-T041/T042.

The candidate is built from integrated main `31f7d36`, with Node **24.22.1** and pnpm **10.34.5** (DEC-020). The provider must supply that exact Node version and a reviewed installation of that exact pnpm version before the build wrapper runs. A version setting is not proof that the host actually supports the pin. Do not substitute a floating package-manager installer. Provider bootstrap qualification remains open in P14.

`render.yaml` is an unapplied single-instance native-service template. Automatic deployment is disabled; maintenance and demo-disabled are the initial settings. Before any separately authorized deployment, review current provider terms, exact package-manager bootstrap, region, Atlas network access, secrets, proxy behavior and resource limits. The template does not promise free-tier suitability or availability.

From the repository root:

```text
bash scripts/buildRelease.sh
node backend/dist/server.js
```

The wrapper verifies pins and uses the frozen lockfile; it runs formatting, lint, typecheck and ordered contracts/API/web builds. It never connects to MongoDB. The release needs `backend/dist`, `packages/contracts/dist`, `frontend/dist`, workspace manifests/lockfile and installed production dependencies, including the contracts workspace link. Keep the release layout intact; do not copy the API directory alone. Source maps and dot files are not served. Express serves the web artifact on the same origin, while API and health routes retain their own handlers. Missing web artifacts fail production startup before connection.

Use the existing closed environment configuration and `backend/.env.example`; keep secret values outside Git. Hosted operation requires production mode, a canonical HTTPS origin, authenticated Atlas SRV/TLS, distinct configured identity bindings, release ID and reviewed proxy settings. Set `STOCKROOM_SERVE_MODE=maintenance` for setup. It reports liveness but refuses operational admission/readiness. Maintenance is not proof of global quiescence: stop all admitting instances and other writers, settle tracked database work, and retain operator control of the barrier before backup or recovery.

Operator schema/owner commands now accept independently reviewed hosted descriptors as well as existing local/test descriptors. Use compiled entries under `backend/dist/scripts/`, with explicit `--mode plan|apply|verify --expect-target <fingerprint>`, `STOCKROOM_TARGET_DESCRIPTOR_FILE` and `STOCKROOM_MONGODB_URI_FILE`. Follow the exact environment names in `operatorConnection.ts`; do not supply secrets on a command line. Schema apply is explicit and non-destructive; verify never repairs drift. Provisioning never resets an existing owner. Credential recovery remains a distinct explicit command. No startup or GET performs either operation.

Target fingerprints remain the existing D35 SHA-256 of UTF-8 JSON `[1, environment, host, replicaSet, database, privateWorkspaceId, ownerUserId, demoWorkspaceId]`. Derive the descriptor and expected fingerprint independently; copying a live connection string into both inputs does not establish independent review. Secret files must be regular UTF-8 files, not BOM-prefixed. The runtime and operator credentials have distinct responsibilities; never embed them in the Blueprint.

SIGTERM/SIGINT close admission, drain tracked exports/transactions and requests, then close resources. If a platform deadline kills the process first, retain the original uncertainty and inspect accepted operations after recovery. Readiness, schema verification and a healthy process alone do not authorize promotion.

Official source review, 2026-12-11: [Render Blueprint reference](https://render.com/docs/blueprint-spec), [health checks](https://render.com/docs/health-checks), [MongoDB restore options](https://www.mongodb.com/docs/database-tools/mongorestore/). These establish configuration syntax, not actual host qualification or a deployment observation.

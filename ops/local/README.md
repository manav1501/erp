# Stockroom local MongoDB profile (P01-S02)

Non-secret developer/test profile for the owned single-member replica set. Secrets never live in this directory.

## Selected binary

| Field | Value |
| --- | --- |
| Product | MongoDB Community Server |
| Version | `8.0.38` (exact; no floating latest) |
| Platform | Local profile via pinned Docker (DEC-021); native Windows binaries blocked by WDAC on this host |
| Image | `mongo:8.0.38-noble@sha256:872223afd9b2ea8688ed47dad8abbc1eef89d8f2ef4c4a1bebfb448f09420ae2` |
| Compose | `ops/local/docker-compose.replica.yml` |
| Replica set name | `stockroom-local` |
| Bind | `127.0.0.1` only |
| Port | `27017` |
| Member | `localhost:27017` |

## Absolute directories (outside repository)

| Role | Path |
| --- | --- |
| Data | `C:\stockroom-local\data` |
| Logs | `C:\stockroom-local\logs` |
| Downloads | `C:\stockroom-local\downloads` |
| Config | `C:\stockroom-local\mongod.conf` (created by supervisor at first start) |

Never place data/logs under `D:\POC\ERP` or any public/asset path.

## Databases

| Profile | Database name | Notes |
| --- | --- | --- |
| Local development | `stockroom_local` | Synthetic development data and a configured synthetic owner |
| Automated test | `stockroom_test_<32hexRunID>` | One DB per parallel worker; never fall back to local/demo/private |

## Connection shape (non-secret)

```text
mongodb://127.0.0.1:27017/?replicaSet=stockroom-local&directConnection=true
```

URI credentials, if later enabled, stay in protected env / secret files only (`STOCKROOM_MONGODB_URI`), never in `ops/local/` or evidence.

## Ownership and safety rules

1. Before start/stop/init, verify the process/port/data directory belong to this Stockroom profile.
2. Refuse unknown/foreign `mongod` on `27017` or a non-owned data path.
3. Do not stop another application's MongoDB.
4. Standalone `mongod` (no replica set) is insufficient for Stockroom transactions.
5. Linux host qualification of the same profile remains separately owned (P13); this procedure is Windows-native.

## Commands (executed by T002 supervisor)

Exact PowerShell helpers live beside this README once T002 lands:

- `start-replica-set.ps1` — start owned `mongod`, init replica set if needed, wait for writable primary
- `stop-replica-set.ps1` — stop only the owned process
- `status-replica-set.ps1` — print version/FCV/primary/rs name (non-secret)

## Local synthetic owner

Keep the local operator descriptor in a protected JSON file outside the repo. Set `STOCKROOM_TARGET_DESCRIPTOR_FILE` to its absolute path. The descriptor has fields `environment`, `host`, `replicaSet`, `database`, `privateWorkspaceId`, `ownerUserId`, and `demoWorkspaceId`. Use `local`, `127.0.0.1:27017`, `stockroom-local`, `stockroom_local`, two independently generated lowercase ObjectIds and `null` for the demo binding. Verify the actual local container and bindings independently.

The fingerprint is the lowercase hex SHA-256 of the UTF-8 JSON array `[1, environment, host, replicaSet, database, privateWorkspaceId, ownerUserId, demoWorkspaceId]` serialized without whitespace. Supply the fingerprint of the reviewed descriptor to `--expect-target`. The operator environment must separately specify the same environment, URI, database and identity bindings. The provisioning profile additionally supplies the synthetic names, email, password, timezone and currency described in [D35](../../Documents/35_Deployment_and_Environment_Standards.md). Provide the password through the protected operator environment or its documented file alternative.

From the repository root after a build, replace the placeholder with the reviewed fingerprint.

```text
pnpm --filter @stockroom/api exec node dist/scripts/database/setupDatabase.js --mode plan --expect-target <fingerprint>
pnpm --filter @stockroom/api exec node dist/scripts/database/setupDatabase.js --mode apply --expect-target <fingerprint>
pnpm --filter @stockroom/api exec node dist/scripts/database/setupDatabase.js --mode verify --expect-target <fingerprint>
pnpm --filter @stockroom/api exec node dist/scripts/provisionOwner.js --mode plan --expect-target <fingerprint>
pnpm --filter @stockroom/api exec node dist/scripts/provisionOwner.js --mode apply --expect-target <fingerprint>
pnpm --filter @stockroom/api exec node dist/scripts/provisionOwner.js --mode verify --expect-target <fingerprint>
```

Setup refuses to overwrite existing validators or indexes that differ from the manifest. If an older local database reports drift, retain its contents and resolve its schema through the reviewed procedure in [D35](../../Documents/35_Deployment_and_Environment_Standards.md). The automated suites use fresh isolated databases.

Use a separate runtime environment with the configured binding, `STOCKROOM_SERVE_MODE=open`, the same-origin Vite URL `http://127.0.0.1:5173`, API port `3000`, and a stable session secret array generated for this environment. Start `pnpm run dev:api` and `pnpm run dev:web`, then open `/login` on the Vite origin. The Vite proxy forwards API calls to the loopback API.

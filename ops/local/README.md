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
| Local development | `stockroom_local` | Synthetic only; no private/owner records |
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

## S01 producer prerequisites (verified for T001)

- `@stockroom/contracts` dist resolves
- `@stockroom/api` injectable factory importable without DB connect
- Root `pnpm run build` / `test:unit` / Playwright bootstrap green
- `pnpm run test:integration` fails closed until S02 suites exist

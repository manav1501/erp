# EV-P01-S02-T002-20261209T092805Z-r01

> Task: P01-S02-T002 | Layer: Native process and tool observation (Docker and mongosh, read-only)
> Created: 2026-12-09T09:28:05Z | Display: 09/12/2026, 14:58:05 Asia/Calcutta
> Records: sprint rows and checkbox in `Phase_01_Foundation_and_Tooling`; PROGRESS via `ops/progress/progress-sync.mjs`

## Scope

Selected local MongoDB server started for the owned replica set `stockroom-local` on loopback.

## Environment

Windows 10.0.26200 host with Docker; container image `mongo:8.0.38-noble`; port 127.0.0.1:27017; data bind `C:/stockroom-local/data`; logs bind `C:/stockroom-local/logs`.

## Procedure

1. `docker ps`, `docker port` and `docker inspect` for container `stockroom-local-mongo` (mongo-topology.txt).
2. `mongosh --eval` read-only commands inside the container: server version, replica-set status, FCV and `hello` writable-primary state.

Measured UTC instants come from the run logs and terminal timestamps captured in this session. Vitest "Start at" values were local Asia/Calcutta (+05:30) and are converted to UTC here.

## Assertions

| ID | Assertion | Result | Observed |
| --- | --- | --- | --- |
| P01-S02-T002-VERIFY-001 | Selected server actually started | PASS | Container healthy; version 8.0.38; replica set `stockroom-local` with one member (localhost:27017) in state PRIMARY; isWritablePrimary true; FCV 8.0; the only port binding is 127.0.0.1:27017; data and log paths are the owned C:/stockroom-local directories. |
| P01-S02-T002-VERIFY-002 | Missing, wrong or forged capability or target | NOT RUN | Partial: schema.validators refuses a normal `stockroom_local` target and a wrong ownership digest; prefix-only names, mismatched app/worker and private or deployed descriptors not run. |
| P01-S02-T002-VERIFY-003 | Standalone or unexpected set or profile | NOT RUN | Not exercised; only the positive topology was observed. |
| P01-S02-T002-VERIFY-004 | Process, path or port ownership changed | NOT RUN | Not exercised: occupied-port, process-ownership and path-escape refusals. |
| P01-S02-T002-VERIFY-005 | Owned stage ends or fails | NOT RUN | Partial: harness teardown drops only the owned database (name-prefix assertion); owned-stage failure preservation not exercised. |

## Summary

1 of 5 assertions PASS; 4 NOT RUN with the partial coverage stated above. Scope summary is NOT RUN until every row in scope passes.

## Artifacts

- `artifacts/mongo-topology.txt`

## Limitations

- Single-member set; no failover or multi-member topology is claimed.
- Image pinned by tag `8.0.38-noble`, not by digest.

## Owning-record bindings

- P01-S02 sprint rows T002 VERIFY-001 (VERIFY-002..005 NOT RUN). T002 remains IN PROGRESS.

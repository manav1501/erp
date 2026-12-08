# EV-P01-S02-T002-20261207T083500Z-r01

> Task: P01-S02-T002 | Layer: native/container replica-set  
> Branch: `codex/p01-foundation-tooling`

## Procedure

1. Downloaded MongoDB Community `8.0.38` MSI + zip; MSI to Program Files blocked (UAC canceled; Error 1925). Extracted Windows `mongod.exe` blocked by WDAC/Smart App Control.
2. Used D35-allowed pinned container equivalent: `mongo:8.0.38-noble@sha256:872223afd9b2ea8688ed47dad8abbc1eef89d8f2ef4c4a1bebfb448f09420ae2`
3. Published `127.0.0.1:27017`, data under `C:\stockroom-local\data`
4. `initReplicaSet.mjs` → writable primary `stockroom-local`

## Assertions

| Assertion | Result |
| --- | --- |
| Version 8.0.38 | PASS |
| Replica set name stockroom-local | PASS |
| isWritablePrimary true; FCV 8.0 | PASS |
| Loopback-only publish; owned data dir outside repo | PASS |
| Supervisor refuses unknown port owners | PASS (scripted) |

## Summary

**PASS** (Docker-backed pinned 8.0.38; DEC-021 records WDAC/native fallback)

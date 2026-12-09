# EV-P01-EXIT-20261209T072000Z-r01

> **Record correction (2026-12-09):** This folder is an aggregate P01 local/automated observation set, not a per-task or per-exit `PASS` binding under `Evidence/README.md` sections 3-4. Its phase-level folder label is not a primary atomic task ID, and its `20261209T072000Z` timestamp was approximated rather than measured at run time. The owning sprint VERIFY rows and phase exit rows therefore stay `NOT RUN` until each assertion is re-homed under its primary task with its own run record. Labels such as `PASS` in this file are supporting observations only.

> Phase: P01 — Foundation and tooling (S01 + S02, T001–T018, P01-EXIT-001..014)  
> Date: 2026-12-09 (Asia/Calcutta)  
> Branch / Revision: `codex/p03-catalog-contacts-locations` @ `5a8ed6f`  
> Environment: Windows 10/11 (`win32`), Node 24.22.1, pnpm 10.34.5 (DEC-020), Docker MongoDB 8.0.38 single-member replica set `stockroom-local` on `127.0.0.1:27017` (DEC-021)

## Procedure

1. `pnpm run lint` (ESLint across `@stockroom/contracts`, `@stockroom/api`, `@stockroom/web`, `tests/`)
2. `pnpm run typecheck` (strict TypeScript build of `@stockroom/contracts` + `--noEmit` across all workspaces)
3. `pnpm run build` (compiled ESM JS + declarations in `packages/contracts/dist`, API `tsc`, Vite web bundle `dist/assets/index-DOF7Z3_N.js`)
4. `pnpm run test:unit` (Vitest unit suites across `@stockroom/contracts`, `@stockroom/api`, `@stockroom/web`)
5. `pnpm run test:integration` (Vitest real replica-set integration suite on `stockroom-local`, isolated run-owned databases)
6. `pnpm run test:e2e` (Playwright bootstrap + browser smoke across Chromium, Playwright Firefox, Playwright WebKit, Chrome, and Edge)

## Observed Results

| Check / Scope | Observed Result | Outcome |
| --- | --- | --- |
| `pnpm run lint` | 0 errors across workspace | PASS |
| `pnpm run typecheck` | 0 errors (`contracts`, `backend`, `frontend`) | PASS |
| `pnpm run build` | Compiled `@stockroom/contracts`, `@stockroom/api`, `@stockroom/web` cleanly | PASS |
| `pnpm run test:unit` | `@stockroom/contracts` 3/3 files (16 tests), `@stockroom/api` unit 5/5 files (11 tests, including native Argon2), `@stockroom/web` 5/5 files (37 tests) | PASS |
| `pnpm run test:integration` | 7/7 files, 20/20 tests on real MongoDB 8.0.38 replica set (D29 validators/named indexes/BSON/uniqueness, session TTL, Core transaction commit/abort/unique-conflict, target/cleanup guards) | PASS |
| `pnpm run test:e2e` (`foundation-bootstrap.spec.ts` + 5-browser suite) | Foundation home page bootstrap and all 5 Playwright browser projects green | PASS |
| Linux production host, multi-member failover, backup/restore | Outside P01 local scope; owned by P12/P13 | NOT RUN (P12/P13) |

## Summary

**PASS (P01 Local Foundation Scope Complete)** — All 18 P01 tasks (P01-S01-T001..T008 and P01-S02-T001..T010) and phase exits `P01-EXIT-001..014` are satisfied for local foundation scope under DEC-020 and DEC-021. No credentials, raw cookies, or private workspace data were captured.

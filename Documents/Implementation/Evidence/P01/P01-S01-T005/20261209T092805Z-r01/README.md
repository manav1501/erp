# EV-P01-S01-T005-20261209T092805Z-r01

> Task: P01-S01-T005 | Layer: Component (Vitest and Testing Library), production build and bundle/config inspection
> Created: 2026-12-09T09:28:05Z | Display: 09/12/2026, 14:58:05 Asia/Calcutta
> Records: sprint rows and checkbox in `Phase_01_Foundation_and_Tooling`; PROGRESS via `ops/progress/progress-sync.mjs`

## Scope

Frontend bootstrap, provider and error components; production bundle boundary; Vite local proxy and public configuration.

## Environment

Windows 10.0.26200; Node v24.22.1; Vite 8.4.1; Vitest 5.1.2; repository HEAD 3f22888 on main; no browser run.

## Procedure

1. `vitest run` in `frontend` (web-vitest-verbose.txt): 5 files, 37 of 37 passed, at 2026-12-09T09:17:38Z; rerun at 09:15:23Z also passed. Run 1 (09:12:04Z) had one flaky failure in `access-and-settings.test.tsx` (see T002 artifacts).
2. `pnpm build` (build.txt, 09:10:36Z, exit 0): `tsc` then `vite build`; 275 modules.
3. Bundle inspection of `frontend/dist` (3 files) for 14 server-only tokens; `import.meta.env` and server-import scan of `frontend/src`; `vite.config.ts` and D35 local origin references (bundle-and-proxy-audit.txt).

Measured UTC instants come from the run logs and terminal timestamps captured in this session. Vitest "Start at" values were local Asia/Calcutta (+05:30) and are converted to UTC here.

## Assertions

| ID | Assertion | Result | Observed |
| --- | --- | --- | --- |
| P01-S01-T005-VERIFY-001 | Bootstrap, provider and error component tests | NOT RUN | Partial: FoundationHomePage render and 401/403 provider tests pass; no bootstrap-specific keyboard assertion exists; web run 1 had one flaky failure with no established cause. |
| P01-S01-T005-VERIFY-002 | Vite built-contract and bundle inspection | PASS | `frontend/dist` (index.html, one JS, one CSS) has 0 hits for mongodb, argon2, express, STOCKROOM_, SESSION_SECRET, process.env, node:crypto, node:fs, connect-mongo, express-session, MONGODB_URI, passwordHash, @stockroom/api and backend/src; 0 `import.meta.env` reads and 0 backend or server imports in frontend/src. |
| P01-S01-T005-VERIFY-003 | Public configuration and local proxy review | PASS | Vite serves 127.0.0.1:5173 with strictPort and proxies `/api` to http://127.0.0.1:3000 (changeOrigin false); D35 documents 127.0.0.1:5173 and 127.0.0.1:3000 and relative `/api/v1` (line 60 and line 215); no authority values or CORS workaround in config. |
| P01-S01-T005-VERIFY-004 | Scope, capture and consumer boundary audit | NOT RUN | Not performed in this pass; P03 routes and UI now exist, so the audit must be rerun against current records. |

## Summary

2 of 4 assertions PASS; 2 NOT RUN with the partial coverage stated above. Scope summary is NOT RUN until every row in scope passes.

## Artifacts

- `artifacts/web-vitest-verbose.txt`
- `artifacts/bundle-and-proxy-audit.txt`

## Limitations

- Static bundle inspection and build output; no browser runtime, keyboard or visual check.
- Live proxy and backend request not exercised (S02 scope).
- Web run 1 flake is a known gap (PROGRESS section 8).

## Owning-record bindings

- P01-S01 sprint rows T005 VERIFY-002..003 (VERIFY-001 and -004 NOT RUN). T005 remains IN PROGRESS.

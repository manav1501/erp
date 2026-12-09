# EV-P01-S01-T004-20261209T092805Z-r01

> Task: P01-S01-T004 | Layer: Pure/unit (Vitest with supertest in-process) and compiled-import smoke
> Created: 2026-12-09T09:28:05Z | Display: 09/12/2026, 14:58:05 Asia/Calcutta
> Records: sprint rows and checkbox in `Phase_01_Foundation_and_Tooling`; PROGRESS via `ops/progress/progress-sync.mjs`

## Scope

Backend configuration loader, app factory import behavior, HTTP boundary composition and compiled backend import.

## Environment

Windows 10.0.26200; Node v24.22.1; repository HEAD 3f22888 on main; no database used in these checks.

## Procedure

1. `vitest run --project unit` in `backend` (api-unit-vitest-verbose.txt): 5 files, 11 of 11 passed, at 2026-12-09T09:17:04Z (rerun at 09:15:17Z also passed).
2. Compiled import of `backend/dist/app.js` under Node ESM with no database or owner environment: exit 0, 1850 ms, exports `createApp` (compiled-app-import.txt).
3. Raw TS or alias specifier scan of `backend/dist`: 0 matches.

Measured UTC instants come from the run logs and terminal timestamps captured in this session. Vitest "Start at" values were local Asia/Calcutta (+05:30) and are converted to UTC here.

## Assertions

| ID | Assertion | Result | Observed |
| --- | --- | --- | --- |
| P01-S01-T004-VERIFY-001 | Finite configuration, secret and error vector tests | PASS | Maintenance mode accepted without database secrets (PORT parsed); open mode without MongoDB or owner bindings rejected with "Invalid configuration"; unknown STOCKROOM_ key rejected with "Unknown STOCKROOM_ environment key". |
| P01-S01-T004-VERIFY-002 | Side-effect-free factory and import | PASS | Test "imports and serves health without opening a database connection" passed; compiled import exited 0 within 1850 ms with no DB or owner env, so no listener kept the process alive. |
| P01-S01-T004-VERIFY-003 | Compiled backend and public-contract import smoke | PASS | `backend/dist/app.js` imports under Node ESM and exports `createApp`; 0 raw TS or alias specifiers in backend/dist. |
| P01-S01-T004-VERIFY-004 | Fail-closed, production-hook and secret boundary tests | NOT RUN | Partial: unsupported methods return 405 with Allow and no-store; problems do not echo the posted password; open mode returns 503 not_ready. The "privileged authority" test posts to a missing route, not to a privileged route; controlled-dependency labeling and test-bypass absence were not audited. |
| P01-S01-T004-VERIFY-005 | S01 versus connected-startup scope audit | NOT RUN | Partial: maintenance and open config observations pass without a database; the declared S02/P02 ownership and D35 mapping audit was not performed. |

## Summary

3 of 5 assertions PASS; 2 NOT RUN with the partial coverage stated above. Scope summary is NOT RUN until every row in scope passes.

## Artifacts

- `artifacts/api-unit-vitest-verbose.txt`
- `artifacts/compiled-app-import.txt`

## Limitations

- Import smoke does not start the server; health was exercised in-process only.
- Production-hook surface not separately exercised.

## Owning-record bindings

- P01-S01 sprint rows T004 VERIFY-001..003 (VERIFY-004..005 NOT RUN). T004 remains IN PROGRESS.

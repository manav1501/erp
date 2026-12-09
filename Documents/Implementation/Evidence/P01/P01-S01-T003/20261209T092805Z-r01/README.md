# EV-P01-S01-T003-20261209T092805Z-r01

> Task: P01-S01-T003 | Layer: Pure/unit (Vitest) plus built-output and import inspection
> Created: 2026-12-09T09:28:05Z | Display: 09/12/2026, 14:58:05 Asia/Calcutta
> Records: sprint rows and checkbox in `Phase_01_Foundation_and_Tooling`; PROGRESS via `ops/progress/progress-sync.mjs`

## Scope

Shared contract schemas in `packages/contracts`: positive and negative vectors, built output resolution and browser-safe dependency boundary.

## Environment

Windows 10.0.26200; Node v24.22.1; Vitest 5.1.2; repository HEAD 3f22888 on main; contracts source unchanged since 3f22888.

## Procedure

1. `vitest run` in `packages/contracts` (contracts-vitest-verbose.txt): 3 files, 16 of 16 passed, at 2026-12-09T09:17:20Z.
2. Build output from `pnpm build` (build.txt, 09:10:36Z, exit 0): 16 `.js` and 16 `.d.ts` files under `packages/contracts/dist` (contracts-audit.txt).
3. Node ESM import of `@stockroom/contracts` from the backend workspace: exports=143, `CurrencyCodeSchema` present, exit 0 (contracts-audit.txt).
4. Boundary scan of `packages/contracts/src` for `node:`, `mongodb`, `express`, `process.env` and cross-package imports: 0 matches; dependencies: `zod` 4.6.7 only.

Measured UTC instants come from the run logs and terminal timestamps captured in this session. Vitest "Start at" values were local Asia/Calcutta (+05:30) and are converted to UTC here.

## Assertions

| ID | Assertion | Result | Observed |
| --- | --- | --- | --- |
| P01-S01-T003-VERIFY-001 | Schema-to-source inventory review against D29/D30 | NOT RUN | Not performed in this pass; no conclusion on schema fidelity is drawn. |
| P01-S01-T003-VERIFY-002 | Positive and negative precision/shape corpus | PASS | 16 of 16 contracts tests passed: IdSchema, InQtySchema/QtySchema, InMinorSchema, RevSchema/KeySchema/InstantSchema/DaySchema, CurrencySchema, ProblemDetailsSchema, exact access schemas, catalog normalization and read queries. |
| P01-S01-T003-VERIFY-003 | Built export, declaration and runtime import smoke | PASS | Compiled output has 16 `.js` and 16 `.d.ts`; Node ESM import by package name returned 143 exports; 0 raw `.ts` or `@/` alias specifiers in dist. |
| P01-S01-T003-VERIFY-004 | Browser-safe dependency and remaining-scope audit | PASS | Contracts source has no `node:`, `mongodb`, `express`, `process.env` or backend/frontend/tests imports; only dependency is `zod`; frontend src has no backend or server imports (S01-T005 scan). |

## Summary

3 of 4 assertions PASS; 1 NOT RUN with the partial coverage stated above. Scope summary is NOT RUN until every row in scope passes.

## Artifacts

- `artifacts/contracts-vitest-verbose.txt`
- `artifacts/contracts-audit.txt`

## Limitations

- Vectors are those in `packages/contracts/tests`; they are not an independent enumeration of every exported schema (VERIFY-001 remains NOT RUN).
- Runtime import verified from the backend workspace; browser consumption is S01-T005.
- No API, browser or stock acceptance is inferred.

## Owning-record bindings

- P01-S01 sprint rows T003 VERIFY-002..004 (VERIFY-001 NOT RUN). T003 remains IN PROGRESS.

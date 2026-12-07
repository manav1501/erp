# EV-P01-S01-T007-20261207T064200Z-r01

> Task: P01-S01-T007 | Layer: build/export/bundle  
> Branch: `codex/p01-foundation-tooling`  
> Platform: Windows 10.0.26200; Node 24.22.1; pnpm 10.34.5

## Procedure

1. `pnpm install --frozen-lockfile`
2. `pnpm run format:check` / `lint` / `typecheck` / `build` / `test:unit` / Playwright e2e
3. Node import of `@stockroom/contracts` from API and web package contexts
4. Scan `frontend/dist/assets/*.js` for backend/secret markers
5. Added `scripts/buildRelease.sh` (contract-first, no DB; Linux/Bash execution remains P13 NOT RUN)

## Assertions

| Assertion | Result |
| --- | --- |
| Frozen lock + format/lint/typecheck/build PASS | PASS |
| Unit 17 + Playwright bootstrap PASS | PASS |
| contracts dist ESM+d.ts resolve from api and web | PASS |
| Frontend bundle has no mongoose/argon2/session/mongo URI hits | PASS |
| `scripts/buildRelease.sh` present; no DB/provision/seed side effects | PASS (source); Bash/Linux host NOT RUN (P13) |

## Summary

**PASS** (declared Windows local platform only)

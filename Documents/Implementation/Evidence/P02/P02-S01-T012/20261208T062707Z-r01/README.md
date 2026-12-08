# EV-P02-S01-T012-20261208T062707Z-r01

This run records scoped integration evidence. The full sprint verifier remains open.

- Execution on 2026-12-08 (Asia/Calcutta), Windows checkout `D:\POC\ERP`, branch `codex/p02-auth-shell` at `4700413` plus uncommitted Phase 01 and Phase 02 source.
- Node 24.22.1, pnpm 10.34.5, MongoDB 8.0.38 on DEC-021's local single-member replica set. Each case used a fresh run-owned synthetic database with the guarded teardown.
- Ran `pnpm run build` followed by `pnpm run test:integration`. Six test files and 14 test cases passed.

| Obligation | Procedure and observed result | Outcome |
| --- | --- | --- |
| P01-S02-T004/T005/T009, P02-S01-T001 entry | `backend/tests/integration/schema.validators.test.ts` rejected wrong target/capability, left collection metadata unchanged on plan and verify, and refused to apply over a same-name index with different uniqueness. | PASS |
| P01-S02-T007, restricted V31-01/V31-06 | `backend/tests/integration/transaction.runner.test.ts` rolled back a real insert, retried a labeled body fault with a fresh session, and obtained acknowledgment with a second commit call on the same session after suppressing the first real acknowledgment. Independent reads found one committed record. | PASS |
| P02-S01-T003/T004/T006/T007/T008, AS-014-C01/C02/C03/C04 scoped local | `backend/tests/integration/owner.access.test.ts` observed one workspace under concurrent provisioning, unchanged rerun, no bootstrap session from HEAD or missing origin, rotated CSRF, fixed adapter expiration on touch, no resurrection after an admitted read's delayed touch, and rejection of older sessions after real credential recovery. | PASS |
| P02-S01-T007, restart branch of V34-03 | `backend/tests/integration/runtime.restart.test.ts` ran two separate compiled local API processes sequentially against the same owned store and signing configuration. The eligible cookie retained its expiry and current access across restart and stopped working after logout. | PASS |
| P02-S01-T009/T010/T011 and P02-S02-T009, V34-04/V34-16/V34-17 scoped | API run observed Starter with zero stock locations, Pro upgrade, zero-warehouse downgrade denial, eligible downgrade with one synthetic zero-stock warehouse, no-op plan revision stability, locked-out demo effects, stale settings denial and whole-card rejection when a zero-valued product carries a currency. | PASS |

Fault injection used deterministic application test seams around actual MongoDB operations. It does not establish real packet faults, election behavior, the complete D34 contention matrix, every auth/transport branch, or deployed-host acceptance. This record contains no credentials, raw application responses, or session artifacts.


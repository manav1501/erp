# EV-P01-S02-T007-20261209T092805Z-r01

> Task: P01-S02-T007 | Layer: Real replica-set integration (Vitest) with labelled test seams
> Created: 2026-12-09T09:28:05Z | Display: 09/12/2026, 14:58:05 Asia/Calcutta
> Records: sprint rows and checkbox in `Phase_01_Foundation_and_Tooling`; PROGRESS via `ops/progress/progress-sync.mjs`

## Scope

Core transaction runner: commit, abort, retry, ambiguity and deadline behavior on the owned replica-set database.

## Environment

Windows 10.0.26200; Node v24.22.1; MongoDB 8.0.38 single-member replica set `stockroom-local`; repository HEAD 3f22888 on main.

## Procedure

1. `pnpm test:integration` (integration-run-summary.txt, 09:15:52Z): 7 files, 20 of 20 passed on `stockroom-local`.
2. Verbose run at 09:16:36Z (integration-vitest-verbose.txt): 20 of 20 passed; transaction.runner tests took 573 ms to 1945 ms.

Measured UTC instants come from the run logs and terminal timestamps captured in this session. Vitest "Start at" values were local Asia/Calcutta (+05:30) and are converted to UTC here.

## Assertions

| ID | Assertion | Result | Observed |
| --- | --- | --- | --- |
| P01-S02-T007-VERIFY-001 | Successful real transaction | NOT RUN | Partial: same-session commit ("commits a same-session write") and conditional revision update pass; majority write concern and complete multi-write commit not asserted. |
| P01-S02-T007-VERIFY-002 | Failure after a real write or before commit | NOT RUN | Partial: one-insert body aborted with no document ("aborts and leaves no partial insert"); multi-write or later-write failure and full metadata comparison not run. |
| P01-S02-T007-VERIFY-003 | Conditional zero match or named unique conflict | NOT RUN | Partial: unique conflict aborts with one row; reported scoped category and zero-match category not asserted. |
| P01-S02-T007-VERIFY-004 | Definite transient abort | NOT RUN | Partial: one definite abort retried with a fresh session and one document; retry count and time bounds not asserted. |
| P01-S02-T007-VERIFY-005 | Commit sent but acknowledgement suppressed | PASS | Test "preserves ambiguity when commit was applied and the next acknowledgment fails": status unknown, attempts 1, body called once, commitTransaction called twice on the same session, document persisted (count 1). |
| P01-S02-T007-VERIFY-006 | Body, commit or response deadline reached | NOT RUN | Partial: one post-deadline boundary (no commit dispatched); exact 3 s, 8 s, 3, 15 s and 2.5 s schedule constants not asserted. |
| P01-S02-T007-VERIFY-007 | Response ends before command settles | NOT RUN | Not exercised. |
| P01-S02-T007-VERIFY-008 | Exposed interface and proof reviewed | NOT RUN | Not performed in this pass. |

## Summary

1 of 8 assertions PASS; 7 NOT RUN with the partial coverage stated above. Scope summary is NOT RUN until every row in scope passes.

## Artifacts

- `artifacts/integration-vitest-verbose.txt`
- `artifacts/integration-run-summary.txt`

## Limitations

- The ack-loss in VERIFY-005 is a labelled test seam (vi.spyOn on commitTransaction), not network loss.
- Single-member replica set; majority is trivially satisfied; no real packet loss tested.
- No K-action (business posting) evidence; durable action identity belongs to P04.

## Owning-record bindings

- P01-S02 sprint rows T007 VERIFY-005 (VERIFY-001..004, 006..008 NOT RUN). T007 remains IN PROGRESS.

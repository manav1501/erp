# EV-P02-S02-T013-20261208T062707Z-r01

This browser run records scoped UI evidence. The full accessibility and phase gate remain open.

- Execution on 2026-12-08 (Asia/Calcutta), Windows checkout `D:\POC\ERP`, branch `codex/p02-auth-shell` at `4700413` plus uncommitted changes. The build used the Radix-backed settings review and synchronous dirty-card guard before the subsequent CSRF expiration refinement.
- Ran `pnpm run build` followed by `pnpm run test:e2e`. Twelve cases passed. Chromium, matched Playwright Firefox 159.0 and WebKit 27.2, installed Chrome 158.0.8127.108, and installed Edge 158.0.4370.61 ran against a same-origin frontend/API with owned synthetic MongoDB fixtures.
- Two earlier runs exposed ambiguous test labels, a sign-out completion timing issue, and a WebKit narrow-width race in the dirty-card guard. The fresh-fixture rerun below followed fixes. Credential traces, screenshots, and video were disabled.

| Obligation | Procedure and observed result | Outcome |
| --- | --- | --- |
| P02-S02-T006/T011, AS-014-C06 and AS-017-C13 scoped | `tests/e2e/owner-settings.spec.mts` covered direct private route restoration after login, owner save, currency review and explicit confirmation, API-backed reload, Stay/Leave with a dirty card, and denial of access after confirmed logout. Ten browser/width rows passed at 390×844 and 1440×900. | PASS |
| P02-S02-T012, AS-010-C05 and AS-017-C07/C08 scoped | `tests/e2e/owner-access-lifecycle.spec.mts` suppressed delivery of a real HTTP 200 workspace save. The UI retained uncertainty and disabled resubmission. Explicit inspection observed the persisted name with one original write. Logout retired the second tab. | PASS |
| P02-S02-T013, manual NVDA/Edge and stable desktop Firefox | The host's user-scope NVDA package reported no applicable installer. The browser package installed Firefox 137.0.1; the runtime policy rejected the separate current Mozilla installer launch. The matched Playwright Firefox run is recorded above as a different lane. | NOT RUN |

The Chromium foundation smoke also passed. The run does not cover the full D34 layout/settings/fallback matrix, actual touch hardware, or assistive-technology announcements.


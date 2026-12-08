# EV-P02-S02-T013-20261208T063624Z-r01

Follow-up to the [earlier five-browser verification](../20261208T062707Z-r01/README.md).

Execution on 2026-12-08 (Asia/Calcutta), Windows checkout `D:\POC\ERP`, branch `codex/p02-auth-shell` based on `4700413`, with uncommitted code. The built web bundle in this run was `index-B8LbqIzt.js`. Windows Chrome and Edge versions and the matched Playwright engines are recorded in the earlier run. No credential trace, screenshot, video, or raw browser storage was retained as evidence.

Ran `pnpm run build` and `pnpm run test:e2e`. Thirteen cases passed.

| Scope | Observed result | Outcome |
| --- | --- | --- |
| P02-S02-T004/T006/T011/T012, AS-010-C05 and AS-017-C08 | The lifecycle journey observed one accepted workspace save with delivery suppressed, recovered the actual persisted data by explicit read, and retired access in a second tab after logout. Navigating a signed-in browser to the unavailable demo did not call owner session or current access APIs. Returning to the private route resolved current access and restored the settings view. | PASS |
| P02-S02-T005/T006/T011/T013, AS-017-C09/C10 scoped | `owner-keyboard.spec.mts` used Chromium at 320×800 with forced colors and reduced motion. Keyboard sign-in, drawer Escape/focus return, keyboard timezone selection, review Escape/focus return, visible outline and no page-wide horizontal overflow passed. The prior keyboard run used a noncanonical timezone label for the runtime options set. The rerun selected Asia/Tokyo. | PASS |
| P02-S02-T011/T013, AS-017-C13 scoped | Both 390×844 and 1440×900 settings flows passed on Chromium, matched Firefox, matched WebKit, Chrome, and Edge. | PASS |
| P02-S02-T013, manual and native lanes | Current desktop Firefox and manual NVDA/Edge qualification remain unavailable as described in the earlier evidence. Remaining broad D34 layout/lifecycle cases still require independent checks. | NOT RUN |

This is automated keyboard and browser evidence. Manual assistive-technology announcements and native platform qualification are outside its observations.

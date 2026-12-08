# EV-P02-S01-T012-20261208T070400Z-r01

Integrated authentication, control, plan, eligibility, and demo-boundary qualification for P02-S01-T003 through T012.

- Date 2026-12-08 (Asia/Calcutta), Windows `D:\POC\ERP`, branch `codex/p02-auth-shell`, base `4700413` plus uncommitted Phase 02 work.
- Node 24.22.1, pnpm 10.34.5, MongoDB 8.0.38 on owned `stockroom-local` Docker replica set. Fresh run-owned synthetic databases via the P01 harness.
- Commands: `pnpm --filter @stockroom/contracts build`; `pnpm --filter @stockroom/api test:unit` (11 expected after billing policy unit); `pnpm --filter @stockroom/api test:integration` — **6 files, 17 passed**.

| Covered task scope | Actual observation | Result |
| --- | --- | --- |
| T003 provision | Concurrent create/reconcile `created`+`unchanged`; name-change rerun preserves binding; single workspace row | PASS |
| T004 session/CSRF | HEAD csrf 405; OPTIONS Allow; missing/wrong origin 403; URI too long 414; absolute expiry preserved across touch | PASS |
| T005 admission | Ordered workspace/plan/currency mutation fences; ineligible session retired on `/me` after disable | PASS |
| T006 login/`me` | Native login after anonymous CSRF; token rotation; safe owner projection; media/malformed denials | PASS |
| T007 logout/peers | Delayed touch cannot resurrect logged-out session; second authenticated peer survives first logout | PASS |
| T008 recovery/eligibility | `recoverOwner` advances authVersion and denies old sessions; `changeOwnerEligibility` disable/reactivate with login denial then fresh success | PASS |
| T009–T010 plan | Starter→Pro, zero-warehouse downgrade block, exact-one warehouse downgrade, fresh no-op, pure unfinished-transfer policy vector, consumer helpers | PASS |
| T011 isolation/demo | Demo export and billing-write denial with owner session; `/demo/receipts` POST 403; unknown demo post 404; private `/me` still scoped | PASS |
| T012 integration gate | Replica-set suite nonempty assertions; runtime restart suite still included in integration project | PASS |

Limitations: compiled CLI exit-code matrix and full host/operator custody remain P13. Fabricated InTransit history was not inserted; unfinished-transfer blockers used labeled pure-policy vectors plus live warehouse downgrade cases. Desktop Firefox/NVDA are S02 lanes.

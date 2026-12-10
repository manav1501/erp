# Stockroom Phase 02 implementation plan for Cursor

**Current execution contract (DEC-023):** This guide is implementation scope only. P00–P13 DONE means complete buildable implementation and brief progress/handoff updates; continue without asking to run deferred checks. All test authoring/execution, evidence, accessibility/AT qualification and formal reconciliation in the older guide below are routed to [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md) through the [migration index](../Phase_14_Verification_Testing_and_Reconciliation/MIGRATION_INDEX.md). Source task records/protocol own current completion rules. Preserve required production behavior.

Updated 2026-12-08 (Asia/Calcutta). Resume the existing work in `D:\POC\ERP` on `codex/p02-auth-shell` at base `4700413`. The Phase 01 repairs, partial Phase 02 implementation, and verification records are in the uncommitted working tree. Preserve them and the unrelated untracked documentation when opening this checkout in Cursor. The user's preferred execution model is **GPT‑6.1 Sol**. [Current handoff](../HANDOFF.md)

Follow [AGENTS.md](../../../AGENTS.md), the [master execution prompt](../MASTER_EXECUTION_PROMPT.md), the [agent protocol](../AGENT_PROTOCOL.md), the [master plan](../00_Master_Implementation_Plan.md), the [phase plan](00_Phase_Plan.md), and the exact acceptance and verification procedures in the two sprints below. Sprint section 6 owns each task's status and independent acceptance. Use one active task and record the actual scope and remaining work in the existing controls.


**Current resume authority (2026-12-09):** read [HANDOFF](../HANDOFF.md), [PROGRESS](../PROGRESS.md) and the canonical task state before acting. Historical branch/HEAD/task-start instructions in this prompt are superseded by those records. P01/P02 source exists with qualification open; P03 already has partial catalog/contact/location API/UI code on the existing P03 branch. Do not restart P02 or scaffold P03 from an old checkpoint. This prompt owns no task status, verification pass or automatic phase merge.

## Resume from this checkpoint

1. Inspect `git status --short --branch` and the tracked and untracked Phase 02 sources. **Historical entry note: P02-S01-T001/T002 have scoped evidence; current work selection is in HANDOFF.** Compare its four local AC/VERIFY pairs with the current shared access contracts, HTTP boundary, and focused integration cases. Record the observed branches and run the missing checks before closing the task. [Entry evidence](../Evidence/P02/P02-S01-T001/20261208T063330Z-r01/README.md)
2. Reuse the existing setup guards, synthetic replica-set harness, bounded Core runner, owner provisioning and recovery, persisted session and CSRF routes, workspace and plan controls, login and private shell, and profile/workspace settings. Audit each later task against its owning sprint, close evidenced acceptance, and implement the remaining gaps. [API evidence](../Evidence/P02/P02-S01-T012/20261208T062707Z-r01/README.md) · [Browser and keyboard evidence](../Evidence/P02/P02-S02-T013/20261208T063624Z-r01/README.md)
3. The latest local runs reported **20 unit/component, 16 integration, and 13 Playwright tests passing**. The browser run covers the settings journey across Chromium, Playwright Firefox and WebKit, Chrome, and Edge. Current desktop Firefox and manual NVDA with Edge remain `NOT RUN`. Use DEC-021's pinned local replica set and fresh run-owned synthetic databases. Keep runtime, provision, and recovery secrets separate.

## Execute the two sprints in dependency order

The following lists index all 27 tasks, including the completed local entry task. Each sprint's section 6 remains the source for task scope, dependencies, and individual AC/VERIFY procedures.

### P02-S01

[Owning sprint](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md)

- [P02-S01-T001](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md#p02-s01-t001) DONE for isolated local entry.
- [P02-S01-T002](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md#p02-s01-t002) Historical checkpoint only. Consult the canonical task and current HANDOFF before selecting new work.
- [P02-S01-T003](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md#p02-s01-t003) Implement guarded atomic owner provisioning and unchanged reruns.
- [P02-S01-T004](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md#p02-s01-t004) Implement absolute session security bootstrap and CSRF enforcement.
- [P02-S01-T005](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md#p02-s01-t005) Implement current-owner resolution and genuine mutation admission controls.
- [P02-S01-T006](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md#p02-s01-t006) Implement native credential login, throttles and current-access API.
- [P02-S01-T007](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md#p02-s01-t007) Implement confirmed logout, absolute expiry and session race safety.
- [P02-S01-T008](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md#p02-s01-t008) Implement explicit credential recovery and controlled eligibility invalidation.
- [P02-S01-T009](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md#p02-s01-t009) Implement the authoritative catalog, scoped usage queries and billing read.
- [P02-S01-T010](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md#p02-s01-t010) Implement guarded simulated plan changes and transactional consumer ports.
- [P02-S01-T011](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md#p02-s01-t011) Qualify private workspace isolation and demo denial boundaries.
- [P02-S01-T012](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md#p02-s01-t012) Qualify the integrated authentication, control and plan API foundation.
- [P02-S01-T013](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md#p02-s01-t013) Reconcile sprint evidence and the exact S02 and feature handoffs.

### P02-S02

[Owning sprint](P02-S02_Design_System_Navigation_and_Workspace_Settings.md)

- [P02-S02-T001](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t001) Verify the actual S01 handoff and UI/settings execution context.
- [P02-S02-T002](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t002) Implement the canonical semantic token and style integration.
- [P02-S02-T003](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t003) Implement typed HTTP transport and scoped query/mutation policies.
- [P02-S02-T004](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t004) Implement server-resolved access epochs, query boundaries and auth transitions.
- [P02-S02-T005](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t005) Implement accessible shared controls, overlays and read feedback.
- [P02-S02-T006](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t006) Implement the real login flow, private shell and safe route navigation.
- [P02-S02-T007](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t007) Implement reusable validated form fields and stable dirty baselines.
- [P02-S02-T008](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t008) Implement server-driven tables, selectors and canonical URL adapters.
- [P02-S02-T009](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t009) Implement transactional profile and workspace settings APIs with currency guards.
- [P02-S02-T010](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t010) Implement route-lived review, dirty navigation and nonphysical outcomes.
- [P02-S02-T011](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t011) Implement usable profile and workspace settings with truthful currency feedback.
- [P02-S02-T012](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t012) Qualify actual access transitions, dirty navigation and route-lived outcomes.
- [P02-S02-T013](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t013) Qualify composed UI, settings concurrency and accessibility on the required matrix.
- [P02-S02-T014](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t014) Reconcile S02 and P02 acceptance with precise feature handoffs.

## Integration contracts and verification

- D12/D13 own current-owner eligibility, Argon2id, login limits, fixed-duration sessions, CSRF, origin and private/demo boundaries. Apply the exact D29 persistence and D30 request, projection, method and error rules. Use the D31 ordered user/workspace/plan/currency writes and preserve the original reviewed revision. Non-keyed unknown saves inspect authoritative state before another deliberate command.
- D24 owns the authoritative Starter/Pro catalog and downgrade eligibility. Starter starts at zero warehouses. Effective downgrade requires exactly one active warehouse and no Draft/In Transit transfers. Establish the shared controls now. Implement full billing and published sample screens in P11.
- Implement D07 scoped QueryClients, access retirement, late result guards, truthful outcomes and no offline mutation replay. Implement D26–D28 semantic tokens, accessible shared components, declarative routing, guarded navigation, the settings cards and deliberate currency review. D12/D29–D31 own profile/workspace/currency persistence and blockers.
- Run the actual pnpm format check, lint, typecheck, build, unit, integration and Playwright entry points. Keep the foundation smoke and use an owned same-origin frontend/API/DB for Phase 02 journeys. Assert raw before/after state, contention order, persistence, rejected inputs, real store and process behavior and uncertain outcomes.
- Run D34's stable Windows Chrome/Edge/Firefox, matched Playwright Chromium/Firefox/WebKit, narrow and desktop widths, representative reflow/zoom/keyboard/system-color states, and manual NVDA with Edge. Record the actual channel, version, viewport, input and AT. Leave unavailable required checks open.
- Bind sanitized evidence and exact actual assertions in D37 §14. Derive status from the sprints, update the phase gates, consolidated progress and handoff, and retain P03/P04 feature tests, P11 billing and demo, and P13 host/failover/backup obligations. Stop after the verified Phase 02 boundary.

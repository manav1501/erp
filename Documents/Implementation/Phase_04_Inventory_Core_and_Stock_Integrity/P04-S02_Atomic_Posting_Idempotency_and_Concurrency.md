# P04-S02 - Atomic posting, idempotency and concurrency

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-07 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md\
> Phase: P04 - Inventory core and stock integrity\
> Milestone(s): M1 - Foundation\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Complete and qualify the shared accepted-command, concurrency, bounded retry and client-recovery mechanism established safely in P04-S01. Reuse its canonical implementation and genuine opening/evidence/read paths. Deliver guarded inventory/source interfaces, protected operation lookup/history and a scoped, accessible client outcome owner that normal P05+ workflows can consume without a duplicate-posting or uncertainty gap.

The central schedule allocates **4 / 5 / 6 effort days** (low/base/high) and reference **D033–D037** to P04-S02. P04 overall is 7 / 9 / 11 effort days, reference D029–D037. These are planning assumptions, not calendar dates, measured velocity, timeout values or acceptance waivers. Split work within these stable task IDs or reforecast centrally when justified; do not drop required proof to fit the allowance.

Required observable sprint outcomes:

- One canonical coordinator/runner with exact action/source/result contracts, genuine ordered conflict controls, checked inventory/own-reservation collaborators and installed-constraint-aware errors.
- Real current opening atomicity, replay/key/effect/race/response-loss/restart/bounded-driver evidence, with explicitly aborted primitive proof kept distinct from accepted normal workflows.
- Exact protected current-authorized source-bound operation lookup and safe history, including honest unresolved results and no public opening/demo mutation bypass.
- Minimal bounded sessionStorage markers, frozen in-memory commands, route-lived scoped outcomes and read-only recovery; no automatic mutation retry, offline queue or reconstructed replay.
- Accessible shared feedback and required current browser/AT/privacy/resource verification, with actual first public K integration gated in its normal source sprint.
- Reconciled current source/check/evidence/phase/traceability/handoff records during implementation, preserving every unqualified later source/global/host assertion.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Same accepted core and exact contracts | Extend S01; source adapters own lifecycle while inventory owns balances/reservations/movements/accepted evidence | D29/D30/D31; SG-04 |
| Checked kernels and control participation | Numeric/full-baseline CAS, firstUse/unit/currency semantics and exact own commitments at honest proof layer | D31 sections 6/8/13/14; BR-001/021/022/024/025 |
| Bounded runner and actual mechanism qualification | Sequential same-session transaction, body-versus-commit ambiguity, majority evidence/reconfirmation, index-aware conflicts and tracked late commands | D31 sections 4/5/7/15/17; V31-01/05/06/09/15/17 |
| Operation recovery HTTP and client composition | Exact authorized lookup/history; marker/freeze/epochs/outcomes/read-only inspection/explicit exact replay/payload loss | D30 section 13; D31 section 16; V31-13/16 |
| Required current verification and handoff | Actual opening/current API/read UI plus labeled controlled public-action UX and aborted kernels; precise later source gates | P04 sections 3.2/8/9/12; D34 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Normal purchasing, sales, fulfillment, transfers and counts | Real complete source lifecycles, events/effects/reservations, accepted public HTTP lookup and first form integration remain mandatory | P05–P09, P12; before each first K dispatch, not postponed to P12 |
| Full sample/report/public/billing/landing delivery | D32 full 34 accepted operations/30 movements, independent no-opening +60/-30/-1 oracle, reports/CSV and true captures | P10/P11/P12; C32-01 correction in owning D23 before affected reporting |
| Deployed topology/native extensions/backup/restore/lost tail | Actual multi-member election, provider/proxy/deployment/security/custody/quiescence/coherent restore and old-prefix recovery | P13; local restart is not a restore/election proof |
| New architecture or execution authority | No second engine, generic stock API, opening form, test endpoint, repair ledger, lock service, background mutation queue or provider action | Owning contracts and existing authorized workflow; POC scope |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| [P04 phase](00_Phase_Plan.md) sections 3.1–3.3, 6–9 and 12; master/schedule SG-04 | S01 already supplies a safe real opening; complete and qualify the same mechanism, source-bound recovery and downstream action gates | All tasks; no temporary opening writer or second engine |
| [D17 inventory](../../17_Inventory_Balances_Movements_and_Audit_Spec.md) sections 6/7/10; [D29](../../29_Data_Model_Spec.md) sections 4/7/12/13/15–18 | Canonical balances/reservations/movements/accepted evidence, exact types, source/effect identities, required immutable result and constraints | T002–T008; preserve S01 reads/history |
| [D30 API](../../30_API_Contract_Spec.md) sections 2/3/13/14/15/17 | Closed Action/PublicAction, exact accepted/unresolved/history/problem DTOs, security, methods/headers/body bounds and attemptOutcome | T002/T005/T008–T013; actual source-specific endpoint owners remain P05+ |
| [D31 transactions](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) sections 4–8/13–18; sections 9–12 as source integration contracts | Identity/canonical intent, genuine controls, sequential checked same-session posting, bounded body/commit retries, current-authorized majority replay, guarded kernels and outcome/recovery | T002–T011/T013; real normal-source integration P05–P09 |
| [D07 state](../../07_State_Management_Architecture.md), [D13 isolation](../../13_Security_Privacy_and_Workspace_Isolation.md), [D27 components](../../27_Shared_Component_Spec.md), [D28 routes](../../28_Web_Routes_Screens_and_Form_Behavior.md) | Scoped providers/query keys, exact minimal markers and access retirement, outcome panel and route/form behavior | T008–T013; no new opening or generic operations route |
| [D04 layout](../../04_Project_Structure.md), [D33 standards](../../33_Development_and_Agent_Coding_Standards.md), [D34 testing](../../34_Testing_Strategy_and_Test_Data.md) sections 4/7/9/10/11/13/15–18 | Actual canonical owners and scripts, independent safe fixture/oracles, real transaction/race/driver and current browser/AT verification | T001–T014; planned test locations are not existing tooling |
| [D35 environment](../../35_Deployment_and_Environment_Standards.md), [D36 operations](../../36_Monitoring_Backup_and_Recovery.md), [Evidence guide](../Evidence/README.md) | Exact target ownership, bounded resources/late settlement, sanitized evidence and read-only operator recovery; host/restore qualification remains P13 | T001/T006/T007/T011/T013/T014 |
| [D37 traceability](../../37_Requirements_Traceability_Matrix.md) section 14; [protocol](../AGENT_PROTOCOL.md) | Exact requirement/AS/task/local AC/VERIFY/V/source/context/artifact bindings, truthful state and handoff | T014; cross-file associations remain UNBOUND until authorized implementation records them |

Use the central P04-S02 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| BR-001/003/021/022/024/025; NFR-004/005/012/018 | Guarded exact kernels, genuine user/workspace/master/balance controls, own commitments, source/effect uniqueness, atomicity and no partial writes | T001–T007; each task’s AC/VERIFY rows | Actual normal last-unit reservation/dispatch, ship/cancel, count freshness/floor/zero and all source transitions remain P05–P09/P12 |
| BR-023/025; AS-005-C01 through C08; V31-05/06/15/16/17 | Canonical input/key/digest, accepted-only identity, majority replay precedence/reconfirmation, bounded runner, original unknown versus current attempt, marker/outcome recovery | T002/T005–T011/T013; local AC/VERIFY rows | P04 current mechanism proof only; first actual public K source must prove accepted HTTP lookup/replay/storage before enabling its form |
| NFR-001/002/003/014; BR-024; AS-010-C01/C05/C06; V31-13 | Current server authority, source/workspace-scoped lookup/history, no demo/private leakage, minimal storage, retired epochs and no private callback reuse | T008–T013; local AC/VERIFY rows | Other source/plan/demo routes and full public sample require their real owning phases |
| NFR-006/007/008; AS-017-C07 through C10; V34-19 | Persistent accessible outcome/refresh/close/recovery feedback, actual current browser/keyboard/NVDA/style/lifetime matrix | T009–T013; local AC/VERIFY rows | Controlled shared-UX fixture is not accepted business HTTP evidence; all later source forms and native extensions remain owned |
| NFR-018; AS-018-C07; P04-EXIT-007 through 021 | Exact implementation/check/evidence/record reconciliation and consumer action gates | T014; AC-001 through AC-004 | Phase, global requirement and release qualification remain distinct; future atomic associations UNBOUND until authored |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.


### 3.1 Exact action and source-consumer map

K means the durable keyed-command family defined by D30/D31. All thirteen actions use the same coordinator and exact D29 accepted-operation contract; twelve are PublicAction values. This register allocates integration ownership, not endpoint bodies or a new action schema.

| Exact action | Source / required effect boundary | Normal source integration owner | Current S02 contribution |
| --- | --- | --- | --- |
| opening.post | Internal self-source; positive eligible virgin intake and immutable opening movements | Safe real S01 producer, then approved seed/test composition | Real accepted mechanism oracle; never public lookup/marker/form |
| purchase.issue | PO whole transition, expected quantities and required lock/control facts; no physical stock | P05-S01 | Exact adapter/key/result/source-action constraints and recovery interfaces |
| purchase.cancel | Unreceived PO cancellation; no physical movement | P05-S01 | Same mechanism; actual terminal/source race proof with normal PO |
| purchase.close | PO outstanding remainder closure with reason, ordered/received/closed history; no physical movement | P05-S02 | Same mechanism; actual closure/receipt race and old-key replay remain source checks |
| purchase.receive | New receipt of remaining quantity into valid bins; atomic intake, receipt, movement and PO transition | P05-S02 | Guarded intake and key/effect/result hooks; real successive receipts remain allowed |
| sales.confirm | Full allocation in one warehouse; exact own reservations and source events; no physical movement | P06-S01 | Reserve/commitment/control hooks, not an accepted last-unit SO scenario |
| sales.pick | Full required preparation acknowledgement/source event; no H/R change or physical movement | P07-S01 | Keyed nonphysical transition/control/result hooks |
| sales.cancel | Full exact own release and required original-bin picked-return acknowledgement; no physical movement | P06/P07 according to actual source state | Release/terminal hooks; real lifecycle/ship-cancel races remain with source |
| sales.ship | Full own active reservations consumed, H and R reduced, shipment/movements/source events | P07-S02 | Exact consume/ship/effect hooks; no fabricated accepted shipment |
| transfer.dispatch | Full available source stock removed and recorded in transit; source movements | P08-S01 | Dispatch/Pro/control/key hooks; no transit availability |
| transfer.receive | Full transit received into valid destination bins; destination movements/source transition | P08-S02 | Intake/effect/result hooks; normal both-leg conservation proof later |
| transfer.cancel | Draft-only terminal transition; no physical movement | P08-S01 | Keyed nonphysical/source-action hook; no dispatched reversal |
| count.post | Exact reviewed generation/snapshots/revisions and reservation floor; signed nonzero variances only | P09-S02 | Target/freshness/control/effect hooks; accepted zero count still advances freshness without a movement |

Ordinary Draft/master/count creation, entry, review, recount or cancellation, workspace/profile/plan edits, reads and CSV are not K. They retain their documented concurrency/authority rules without an operation key, accepted-operation journal or unresolved marker.

### 3.2 Shared consistency and proof boundaries

- Preserve identity **(workspaceId, action, operationKey)** under `uq_operations_action_key`. Source belongs in the semantic digest rather than an additional key partition. `uq_operations_single_source_action` covers the exact eleven D29 actions, excluding `purchase.receive` and `opening.post`. Keep `uq_balances_tuple`, `uq_movements_source_effect`, `uq_reservations_allocation`, `uq_reservations_line_bin`, `uq_shipments_order`, `uq_receipts_operation` and `uq_shipments_operation` exact. Inspect installed definitions before writes; no request-time DDL.
- Canonical V1 uses the closed normalized authorized workspace/action/source/input, Unicode-code-point object-key order, JSON.stringify escaping, original array order/nulls/canonical quantity and revision strings, UTF-8 without BOM/newline and SHA-256. The independent 157-byte purchase.issue vector is a static contract oracle. Duplicate decoded JSON members reject with 422; malformed JSON with 400. Key/actor/time/current plan/generated IDs/live joins are not semantic input. Freeze generated attempt-stable identities separately.
- Accepted evidence is immutable, accepted-only and inserted last in the same complete transaction. No pending/failed/expired claim, raw request/response, after-balances or TTL. D29/D30 bound result ID arrays to 200 and retain stable source/input order; recorded source status/revision is historical, with null opening source fields as specified. Current source must be read independently.
- Current authority/strict ingress/scoped source identity precede majority accepted preflight; matching accepted intent precedes today's new-command state/revision/master/Pro gates. After genuine user/workspace controls, recheck accepted identity inside the transaction. A hit requires aborting provisional fences and **fresh current-authorized primary-majority reconfirmation** before replay. Missing/unavailable confirmation remains unresolved; no control write or aborted-snapshot-only success.
- Use the actual business client's same session, explicit Core transaction API and sequential repositories, primary/snapshot/majority+journal and maxCommitTimeMS 2000. At most three bodies share eight seconds; at most three commit calls per transaction; commit starts only with at least 2.5 seconds left in the fifteen-second response budget and max two-second server execution. Body backoffs are 25/75ms plus 0–25ms jitter; commit backoffs 50/150ms plus 0–25ms jitter. Client mutation budget is twenty seconds; ordinary snapshot read five seconds and lookup two seconds. D31/D35 own exact driver/transport options. Measure real wire retries and late settlement; unsupported timeoutMS fields and an application timer do not establish a bound.
- Definite transient abort can retry a body with the same frozen intent/key/IDs and fresh controls. Once commit may have been sent, ambiguity takes precedence: same-transaction commit-only retry, accepted evidence or unknown. No fresh body from absent evidence, NoSuchTransaction, elapsed time, abort, endSession, lost response or process death. Track already-started commands/sessions/cursors to settlement; stop scheduling at the deadline, and reconcile before owned cleanup.
- Genuine ordered controls begin with current user/workspace and applicable eligibility/plan/currency, followed by the D31 sorted master and product/bin balance order. Existing affected balance controlRevision increments once; combine scope and effect in one full-baseline checked update. No no-op fence. Preserve monotonic product unit use, exact reviewed snapshots and permitted firstUse/currency provenance.
- With H=onHand and R=reserved, intake adds q to H with checked range; reserve adds q to R only if H−R≥q; dispatch subtracts q from H only if H−R≥q; exact own release subtracts q from R; exact own shipment subtracts q from both H and R. Count sets H=c only from exact reviewed balance identity/H/R/revision and c≥R. H/R changes and every accepted count post, including c=H, advance freshness. Control-only use leaves H/R/freshness unchanged. Full scoped baseline/inequality CAS must match and modify exactly one row. Preserve durable zero identity; no broad upsert/delete/reset.
- Source owners retain complete lifecycle/CAS, typed receipt/shipment/finite required sales event and full effect obligations. Inventory owns canonical balances/reservations/movements/accepted evidence. No source-less committed kernel effects, generic audit/claim collection, alternate ledger, lease service or background mutation job is introduced.

| Proof layer | Required current S02 procedure | What remains unqualified |
| --- | --- | --- |
| Real accepted mechanism | Qualified S01 opening, actual named indexes, full atomicity/key/effect/replay/reconfirmation/driver/restart and current authority/metadata races | Normal PO/SO/transfer/count state/effect/event and accepted public HTTP branches |
| Pure/query/typed contract | Independent all-action intent/numeric/constraint/source/predicate/result vectors | Real accepted source behavior, race winner, replica/network effects |
| Explicitly aborted real primitive transaction | Coherent trusted owned context, observe checked intermediate row/commitment effects, abort and independently verify no durable partial effects | Committed reservation/last-unit shipment/count/transfer or exactly-one accepted reservation |
| Current protected HTTP/read paths | Exact actual source readers, coherent fully valid nonstock witness where needed, validation/auth/method/unresolved/read failures and own opening history; real opening evidence repository | Accepted public-action HTTP branch must be proved on first normal real source before enabling its form |
| Shared client/browser composition | Actual providers/query/storage/transport/outcomes with a clearly labeled test-only PublicAction transport fixture | Accepted normal source/API workflow; no production test action or public opening workaround |
| Normal full source and integration | P05–P09/P12 implement complete legal source services on this same mechanism | Remains NOT RUN here; no fake accepted rows/orphan reservations to manufacture evidence |
| Deployed/native/restore | Actual P13 target, topology, host/barrier/custody/security/recovery procedure | Local timer/restart, DOM or touch emulation does not establish this proof |

An opening needs an existing catalog product whose persisted defaults are currency-bearing. Effective currency edit is already blocked by that data; do not invent a currency-free product or an impossible old-currency opening after a winning edit. Actual first PO issue/SO confirmation/transfer dispatch/zero-count locking belongs to its real source integration. Legal incoming data for C32-01 is 7+2=9; resolve the owning D23 report discrepancy before P10 without editing that sibling in this request.

The independent proposal path is **no opening**, PO100 → receive60 → reserve/pick/ship30 → close40 → count29, ending H29/R0/A29/open0 with exactly +60/−30/−1. The full D32 sample separately requires 34 accepted operations and 30 movements through normal services. Neither oracle is satisfied or changed by a P04 opening fixture.

### 3.3 Exact lookup, marker and client-consumption boundary

The exact protected `POST /api/v1/operations/lookup` body is `{action:PublicAction, operationKey, sourceId}`, without Idempotency-Key. Both plans require current private session/origin/CSRF and actual authorized source binding. Do not apply new-command Pro/state/revision gates to known historical acceptance. Return exact accepted evidence or unresolved with checkedAt and **terminal:false**; conflicting bound source gives safe KEY_REUSE. Absence, outage or missing history is never proof of no effect. `GET /api/v1/operations/:operationId` retains exact scoped safe OperationHistory, including permitted own opening history; scoped RESULT_NOT_FOUND does not establish noncommit. Keep D30 finite methods/HEAD/OPTIONS/no-store/query/projection rules.

The browser uses `stockroom.operations.v1` in sessionStorage, with the exact closed marker:
`{version:1, principalId, workspaceId, action:PublicAction, sourceId, operationKey, submittedAt, operationId:null|id}`.
The maximum is twenty unresolved markers per tab and 2 KiB UTF-8 per marker. No input, quantities, reasons, prices, addresses, DTOs, credential/session/CSRF or digest is stored. Validate storage as untrusted data; current server-resolved access governs display/reconciliation. Full/corrupt/unavailable storage blocks a required new dispatch, while safe existing-result/source/history inspection remains available. No oldest/foreign/aged eviction, hidden fallback or secondary payload store. Access retirement hides original unresolved markers while clearing ordinary private cache/forms/tokens; later exact matching resolution may retire that marker without exposing old DTO/toast/navigation in the new epoch.

Persist the validated minimal marker **before Fetch**; keep immutable complete reviewed body/key/source/epoch only in memory. TanStack mutation uses retry:false and networkMode:'always' with a pre-dispatch connectivity guard. Reject a second local target/action intent rather than queueing it. No mutation persistence/resume/reconnect serialization queue. Known local offline before Fetch is not-sent; a transport error after possible dispatch is unknown. Keep outcome coordination above routes/dialogs, separate from authoritative source status and read-refresh state. Record valid acceptance before invalidation; failed refresh cannot undo acceptance or overwrite newer source with a historical summary.

Automatic recovery is at most four **read-only** inspections after 1/2/4/8 seconds, respecting Retry-After and stopping on acceptance/current denial/unavailability. Exhaustion remains unresolved; deliberate recheck starts a new bounded read sequence. Disable generic retry multipliers. Replay is an **explicit** user action using the exact surviving frozen original body/key/source with current security; never reconstruct from marker/form/current source or rebase expected revision. Reload/payload loss permits read-only lookup/source/history/operator guidance with replay disabled and a reachable explanation. A later 401/403/422/stale/rolledBack/notAdmitted response concerns that attempt and cannot erase an earlier unknown.

Reuse actual canonical `backend/src/modules/inventory/`, database infrastructure and public source-reader owners; `packages/contracts/`; `frontend/src/lib/api/`, app providers/query-key factories and `frontend/src/components/feedback/OperationOutcomePanel.tsx` or inspected existing equivalents. These are planned ownership locations, not observed source. The panel presents typed states/callbacks rather than owning business Fetch/storage. Pending/unknown views retain reachable Close view/Escape and safe links; closing is not server abort or business cancellation. Preserve focus and one live announcement; polling must not steal focus. No `/app/operations`, `/app/opening`, generic execute/repair endpoint or owner opening form is added.

Required current qualification includes stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit; applicable 320×800, 390×844, 768×1024, 1024×768 and 1440×900 layouts, with every evaluated screen at least 390/1440. Touch Chromium/WebKit 390 portrait/landscape is labeled emulation. Actual keyboard, NVDA+Edge, contrast, 200% text/zoom, 320 CSS-pixel reflow, user spacing, forced colors and reduced motion follow D34. A missing required current lane remains NOT RUN and blocks its current gate. Real current private inventory/movement/history UI is evaluated separately from the labeled shared public transport fixture.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Repository inspected 2026-12-07 (Asia/Calcutta) | 68 existing non-.git files; documentation/proposal/supporting PDF baseline; branch master has no commits/HEAD; existing files untracked | Preserve every existing file. This request adds only this sprint document; no commit/branch is authorized |
| P04 producer and task plans | Parent phase and S01 exist. S01 defines T001–T014, all NOT STARTED; no recorded implementation evidence | Read actual producer capability/evidence before execution; authored S01 is not a usable runner or fixture |
| Application/tooling/targets | No application manifests/lockfiles/source/tests/runtime evidence or established owned replica/browser/AT/deployment target observed | All paths/procedures below are planned. No build/test/provider check was run for this documentation-only change |
| Control/index snapshot | Existing phase/index/traceability describe planning and may still show uncreated/unbound sprint tasks | This file now defines T001–T014 only. Historical snapshots and sibling records remain unchanged under one-file authorization |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P04-S02-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P04-S02-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P04-S02-ENTRY-003 | Actual safe S01 core/opening/evidence/current reads and required producer checks usable | [S01](P04-S01_Balances_Movements_and_Opening_Stock.md) T004/T005/T007/T009/T010/T013/T014; P04-ENTRY-003/004 | NONE RECORDED | NOT RUN | T001 inspects implementation and exact missing producer/resource, not document count |
| P04-S02-ENTRY-004 | Current trusted session/user/workspace/CSRF/control/source-read/query/provider interfaces and installed constraints usable for selected task | Actual P01/P02/P03 producer capabilities; D29/D30/D31 | NONE RECORDED | NOT RUN | Verify required interface; do not require an unrelated future normal source service to build this generic mechanism |
| P04-S02-ENTRY-005 | Independent owned run/app/DB/replica/worker/port/constraint and cleanup capability before mutable procedures | D34 section 4; D35; T001 | NONE RECORDED | NOT RUN | Establish exact ownership and fail closed; never substitute private/deployed data |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| Actual S01 -> this sprint | Entry | S01 T004/T005/T007/T009/T010/T013/T014 -> T001 onward | Same already-safe real opening/coordinator/runner/evidence/constraints and producer handoff | NOT RUN; NONE RECORDED | Verify actual capability; extend same code |
| Real stock/fault procedure | Before action | T001/T002 and actual owned harness -> T003–T008/T013 | Owned target and qualified real opening, actual named constraints and independent oracle | NOT RUN; NONE RECORDED | Run scoped procedure; do not demand its future PASS before starting it |
| Lookup source witness | Before action | Actual source readers/current coherent nonstock witness -> T008 | Full real source schema/control/authority, no fake accepted public action | NOT RUN; NONE RECORDED | Implement source-bound query/DTO plus current valid-source unresolved/read tests; normal accepted HTTP later |
| Client dispatch protection | Before action | T009 -> T010; T008/T010 -> T011/T012 | Minimal marker before Fetch, frozen intent/current epoch and exact lookup/result behavior | NOT RUN; NONE RECORDED | Use labeled test-only public transport composition; no production test action |
| First real public K form | Downstream action gate | Actual S02 mechanism -> first normal P05+ source task (atomic association UNBOUND) | Real valid source/API/accepted lookup/replay/marker/storage/outcome/epoch integrated and qualified before enabling dispatch | NOT RUN; NONE RECORDED | Bind and prove in owning source sprint; cannot defer safety to P12 |
| P05/P06 and P08/P09 entry | Downstream | Actual S02 plus P03 contacts/locations/current plan capabilities -> normal consumers | Master/schedule prerequisites; exact stock/source/recovery interfaces | NOT RUN; NONE RECORDED | Receiving task inspects evidence and implements all actual source semantics; no helper-only full acceptance |
| P04 completion/records | Exit | Actual T001–T014 + S01 results -> P04 phase/records | All required current gates/results/traceability/evidence and exact handoff agree | NOT RUN; NONE RECORDED | Keep unqualified later source/global/host branches explicit |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P04-S02-T001](#p04-s02-t001) | Verify the actual S01 mechanism, source context and safe execution handoff | Actual S01 capability and current owned context | Unassigned / NOT STARTED | Exact task-local AC/VERIFY rows and related P04 exits |
| [P04-S02-T002](#p04-s02-t002) | Complete exact action, intent, result and source-adapter contracts | P04-S02-T001 | Unassigned / NOT STARTED | Exact task-local AC/VERIFY rows and related P04 exits |
| [P04-S02-T003](#p04-s02-t003) | Complete guarded inventory quantity, freshness and control primitives | P04-S02-T002 | Unassigned / NOT STARTED | Exact task-local AC/VERIFY rows and related P04 exits |
| [P04-S02-T004](#p04-s02-t004) | Complete exact own-reservation and source commitment collaborators | P04-S02-T002, P04-S02-T003 | Unassigned / NOT STARTED | Exact task-local AC/VERIFY rows and related P04 exits |
| [P04-S02-T005](#p04-s02-t005) | Complete generic accepted coordinator, source CAS and constraint translation | P04-S02-T002, P04-S02-T003, P04-S02-T004 | Unassigned / NOT STARTED | Exact task-local AC/VERIFY rows and related P04 exits |
| [P04-S02-T006](#p04-s02-t006) | Qualify bounded body/commit retry, outcome state and late-command ownership | P04-S02-T005 | Unassigned / NOT STARTED | Exact task-local AC/VERIFY rows and related P04 exits |
| [P04-S02-T007](#p04-s02-t007) | Qualify current real atomicity, key/effect contention and primitive proof layers | P04-S02-T003, P04-S02-T004, P04-S02-T005, P04-S02-T006 | Unassigned / NOT STARTED | Exact task-local AC/VERIFY rows and related P04 exits |
| [P04-S02-T008](#p04-s02-t008) | Implement protected source-bound operation lookup and safe history | P04-S02-T002, P04-S02-T005, P04-S02-T006 | Unassigned / NOT STARTED | Exact task-local AC/VERIFY rows and related P04 exits |
| [P04-S02-T009](#p04-s02-t009) | Implement exact bounded minimal marker storage and scope retirement | P04-S02-T002 | Unassigned / NOT STARTED | Exact task-local AC/VERIFY rows and related P04 exits |
| [P04-S02-T010](#p04-s02-t010) | Implement frozen command dispatch and route-lived outcome coordination | P04-S02-T005, P04-S02-T006, P04-S02-T009 | Unassigned / NOT STARTED | Exact task-local AC/VERIFY rows and related P04 exits |
| [P04-S02-T011](#p04-s02-t011) | Implement bounded read-only recovery, explicit replay and payload-loss behavior | P04-S02-T008, P04-S02-T009, P04-S02-T010 | Unassigned / NOT STARTED | Exact task-local AC/VERIFY rows and related P04 exits |
| [P04-S02-T012](#p04-s02-t012) | Integrate accessible shared outcomes and existing private read consumers | P04-S02-T010, P04-S02-T011 | Unassigned / NOT STARTED | Exact task-local AC/VERIFY rows and related P04 exits |
| [P04-S02-T013](#p04-s02-t013) | Qualify current mechanism, API, recovery, browser and privacy matrix | P04-S02-T001, P04-S02-T002, P04-S02-T003, P04-S02-T004, P04-S02-T005, P04-S02-T006, P04-S02-T007, P04-S02-T008, P04-S02-T009, P04-S02-T010, P04-S02-T011, P04-S02-T012 | Unassigned / NOT STARTED | Exact task-local AC/VERIFY rows and related P04 exits |
| [P04-S02-T014](#p04-s02-t014) | Reconcile S02 evidence, P04 exits and exact normal-source handoff | P04-S02-T001, P04-S02-T002, P04-S02-T003, P04-S02-T004, P04-S02-T005, P04-S02-T006, P04-S02-T007, P04-S02-T008, P04-S02-T009, P04-S02-T010, P04-S02-T011, P04-S02-T012, P04-S02-T013 | Unassigned / NOT STARTED | Record/phase/handoff reconciliation |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P04-S02-T001

**Verify the actual S01 mechanism, source context and safe execution handoff**

- [ ] P04-S02-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify the actual safe opening/coordinator/runner/read/evidence capabilities and independent owned target before extending the same mechanism; authored S01 tasks are not implementation evidence.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify the actual S01 mechanism, source context and safe execution handoff | Verify the actual safe opening/coordinator/runner/read/evidence capabilities and independent owned target before extending the same mechanism; authored S01 tasks are not implementation evidence. | BR-021/023/024; NFR-005/012/018; AS-018-C01/C07; SG-04 |
| Later or excluded boundary | T002 onward consume verified S01 capability. No S02 task is started and no source/global/host acceptance is earned by authoring. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-021/023/024; NFR-005/012/018; AS-018-C01/C07; SG-04 | P04 sections 3.2/4-9/12; S01 T004-T014 and exits; master/schedule/protocol; D29-D31/D34-D36 | Verify the actual safe opening/coordinator/runner/read/evidence capabilities and independent owned target before extending the same mechanism; authored S01 tasks are not implementation evidence. | P04-S02-T001-AC-001, P04-S02-T001-AC-002, P04-S02-T001-AC-003, P04-S02-T001-AC-004 | T002 onward consume verified S01 capability. No S02 task is started and no source/global/host acceptance is earned by authoring. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| S01 authored T004/T005/T007/T009/T010/T013/T014; actual P01/P02/P03 producer capabilities | Entry | Safe same-client opening/runner/evidence/constraints/authority and independently owned current target | NOT RUN; NONE RECORDED | Read [S01](P04-S01_Balances_Movements_and_Opening_Stock.md) and actual source/evidence | Assess precise readiness; no runtime action while authoring |
| Current task-specific procedure and safe target | Before action | Actual scripts/source/topology/authorization and deterministic oracle; mutable target independently owned | NOT RUN; NONE RECORDED | Establish missing resource/context before that procedure, without requiring its own future PASS to begin | Perform authorized scoped procedure; preserve unknown outcomes before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual S01 source/contracts/runner/harness/opening/history/read/UI/evidence and producer records | Inspect current equivalents | Same-client session, installed constraints, real accepted opening/fault/replay oracle and current authority | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| This task and existing phase/control/traceability context | Existing docs; no runtime evidence | Future implementation readiness only; no sibling update by authoring | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual instructions/worktree/Git/status and current task authority; preserve unrelated changes and one active task per agent.
2. Read actual S01 task/exit results and source, especially P04-S01-T004/T005/T007/T009/T010/T013/T014. Verify full safe accepted path existed before first opening and qualified fixture before consumption.
3. Verify real P01/P02 current session/user/workspace/CSRF/control/QueryClient/public contract/harness interfaces, actual client/session ownership and installed D29 indexes/validators.
4. Establish independent owned run/app/database/replica/worker/ports/bindings/constraint and cleanup capability before mutable tests; no private/deployed/ordinary-dev/demo fallback.
5. Inspect actual current code and valid unchanged evidence to identify precise remaining S02 work; extend existing owners, not a second posting engine or retroactive protection.
6. Confirm exact available source read interfaces for protected lookup, current coherent nonstock witness capability and real opening history; no blanket future-source success or contacts prerequisite.
7. Record exact missing current capability/resource/owner and next ready task. No application work or control/evidence update occurs while authoring this file.
8. Run and record each independent acceptance procedure below at its required actual layer; fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T001-AC-001 | Actual S01 handoff inspected | Safe implemented producer/interfaces/required opening evidence verified or precise missing handoff remains open | P04-ENTRY-003/004; SG-04 | [P04-S02-T001-VERIFY-001](#p04-s02-t001) |
| P04-S02-T001-AC-002 | Independent context established | Exact owned app/DB/run/worker/constraint capability before fixture action or cleanup | D34 section 4; D35 | [P04-S02-T001-VERIFY-002](#p04-s02-t001) |
| P04-S02-T001-AC-003 | Remaining mechanism scope identified | Same source/code and valid evidence reused; no duplicate engine or fictitious public action | P04 section 3.2; master | [P04-S02-T001-VERIFY-003](#p04-s02-t001) |
| P04-S02-T001-AC-004 | Readiness recorded | Current task/context/missing owner and concrete next ready action, without invented run/evidence | AS-018-C07 | [P04-S02-T001-VERIFY-004](#p04-s02-t001) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S02-T001-VERIFY-001 - Actual S01 handoff inspected | P04-S02-T001-AC-001; P04-ENTRY-003/004; SG-04; BR-021/023/024; NFR-005/012/018; AS-018-C01/C07; SG-04 | Inspect real source/constraints/accepted fixture/producer assertions, not authored checkbox; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Safe implemented producer/interfaces/required opening evidence verified or precise missing handoff remains open | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T001-VERIFY-002 - Independent context established | P04-S02-T001-AC-002; D34 section 4; D35; BR-021/023/024; NFR-005/012/018; AS-018-C01/C07; SG-04 | Compare independently expected descriptors with actual resources/topology/bindings; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Exact owned app/DB/run/worker/constraint capability before fixture action or cleanup | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T001-VERIFY-003 - Remaining mechanism scope identified | P04-S02-T001-AC-003; P04 section 3.2; master; BR-021/023/024; NFR-005/012/018; AS-018-C01/C07; SG-04 | Actual source/interface/procedure/remaining branch comparison; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Same source/code and valid evidence reused; no duplicate engine or fictitious public action | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T001-VERIFY-004 - Readiness recorded | P04-S02-T001-AC-004; AS-018-C07; BR-021/023/024; NFR-005/012/018; AS-018-C01/C07; SG-04 | Actual record/source/dependency review; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Current task/context/missing owner and concrete next ready action, without invented run/evidence | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Claim and update actual state/checkbox only after actual required implementation/checks | P04-S02-T001; P04-S02-T001-AC-001, P04-S02-T001-AC-002, P04-S02-T001-AC-003, P04-S02-T001-AC-004 | NOT STARTED; no execution or authoring-side sibling update |
| Parent phase and existing PROGRESS.md | Summarize actual task/exit results; do not equate document count with implementation | Exact actual phase gate/procedure/evidence context | NONE RECORDED; update during authorized implementation only |
| Document 37 and affected owning specifications; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirements/AS/task/AC/VERIFY/V/results; resolve genuine contract decision/blocker | BR-021/023/024; NFR-005/012/018; AS-018-C01/C07; SG-04; exact cross-file associations UNBOUND until recorded | Planned records only; do not invent IDs, source evidence or waive missing acceptance |
| Existing Evidence/README.md and HANDOFF.md | Record sanitized actual procedures/results/limits and exact next ready action | T002 onward consume verified S01 capability. No S02 task is started and no source/global/host acceptance is earned by authoring. | NONE RECORDED; no artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing owner, branch/revision, run or target recorded | Documentation defines future work; no application procedure performed | P04-S02-T001-AC-001, P04-S02-T001-AC-002, P04-S02-T001-AC-003, P04-S02-T001-AC-004 | Planned assertions only; no observed runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T002 onward consume verified S01 capability. No S02 task is started and no source/global/host acceptance is earned by authoring. | NOT STARTED; no earned runtime capability | P04-S02-T001; BR-021/023/024; NFR-005/012/018; AS-018-C01/C07; SG-04 | Normal source/public/host and whole-requirement branches remain unqualified as applicable | Execute the next authorized dependency-ready task only after its actual entry capability is established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S02-T002

**Complete exact action, intent, result and source-adapter contracts**

- [ ] P04-S02-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Complete exact action, intent, result and source-adapter contracts | Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint. | BR-021/023/025; NFR-004/014; AS-005-C03/C04 supporting; V31-15 |
| Later or excluded boundary | T003-T012 use these exact contracts; actual normal purchase/sales/fulfillment/transfer/count handlers and accepted public HTTP integration remain P05-P09. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-021/023/025; NFR-004/014; AS-005-C03/C04 supporting; V31-15 | D29 sections 13/15; D30 sections 2-6/9-14; D31 sections 5-7; D04 | Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint. | P04-S02-T002-AC-001, P04-S02-T002-AC-002, P04-S02-T002-AC-003, P04-S02-T002-AC-004 | T003-T012 use these exact contracts; actual normal purchase/sales/fulfillment/transfer/count handlers and accepted public HTTP integration remain P05-P09. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T001](#p04-s02-t001) | Entry | Verify the actual safe opening/coordinator/runner/read/evidence capabilities and independent owned target before extending the same mechanism; authored S01 tasks are not implementation evidence. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| Current task-specific procedure and safe target | Before action | Actual scripts/source/topology/authorization and deterministic oracle; mutable target independently owned | NOT RUN; NONE RECORDED | Establish missing resource/context before that procedure, without requiring its own future PASS to begin | Perform authorized scoped procedure; preserve unknown outcomes before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/inventory/index.ts and existing exact action/input/operation public export owners | PLANNED/reuse S01 contracts | Action13/PublicAction12, AcceptedOperation/LookupResult/OperationHistory/problem/marker types and exact input schemas | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Inventory-owned canonical-intent/action adapter types and existing strict JSON ingress | PLANNED/reuse S01 | Frozen reviewed input and bounded source/effect/result callback contracts; no new model/DSL/action route | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| backend/tests/unit/actionContracts.test.ts, canonicalIntent.test.ts and actual strict-ingress/import checks | PLANNED | Independent action/input/identity/canonical byte and safe DTO oracle | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual S01 contract/parser/canonicalization implementation and installed accepted-operation schema; preserve version1 support, exact bytes/digest and existing callers.
2. Enumerate D29's 13 durable actions and D30 PublicAction excluding opening.post. Keep Draft/master/count create-entry-review-recount-cancel/settings/plan/reads/CSV non-K; no accidental ledger or marker.
3. Map each exact D30 body and source family to server route/action, including ordered allocations/placements/acknowledgements/review generation/reason/tracking/nulls; no arbitrary action/source schema or public generic execute route.
4. Freeze normalized input/source/key and attempt-stable generated IDs; source belongs in digest while key uniqueness remains workspace/action/key. Never rebuild old intent from current masters/source/revisions.
5. Verify decoded duplicate JSON members/Unicode/unknowns and exact independent 157-byte golden vector plus meaningful field/array/source/order differences; static purchase vector is not an executed purchase service.
6. Define nonoptional trusted actor/workspace/session/deadline and typed source read/admission/final-CAS/effect/audit/result hooks, preserving D31 sequence and source ownership.
7. Preserve bounded recorded historical result fields/IDs/nulls and safe DTOs; sourceStatus/revision are recorded, not current source, keys/digests/raw input excluded.
8. Run actual compiled export/type/import/ingress and independent action/source/body/result/bounds vectors. Later source modules supply their real complete coordinator/adapters; no runtime stub that claims acceptance.
9. Run and record each independent acceptance procedure below at its required actual layer; fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T002-AC-001 | Finite action/body parsed | Exact 13/12 action split/input/source contracts and ordinary non-K exclusions, no invented command family | D29/D30; V31-15 | [P04-S02-T002-VERIFY-001](#p04-s02-t002) |
| P04-S02-T002-AC-002 | Canonical identity preserved | Exact V1 bytes/digest, meaningful field/source/review/order binding and no live-data/transport reconstruction | BR-023; D31 section 5 | [P04-S02-T002-VERIFY-002](#p04-s02-t002) |
| P04-S02-T002-AC-003 | Adapter/result boundary typed | Trusted same-session callbacks, finite bounded recorded result/source mapping and safe public projection | D04/D29/D31 | [P04-S02-T002-VERIFY-003](#p04-s02-t002) |
| P04-S02-T002-AC-004 | Consumer scope honest | No fake normal source service/accepted public record or generic POST/action endpoint; exact later adapter owners retained | P04 section 3.2; NFR-018 | [P04-S02-T002-VERIFY-004](#p04-s02-t002) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S02-T002-VERIFY-001 - Finite action/body parsed | P04-S02-T002-AC-001; D29/D30; V31-15; BR-021/023/025; NFR-004/014; AS-005-C03/C04 supporting; V31-15 | Independent all-action body/unknown/null/order/field matrix and compiled types; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Exact 13/12 action split/input/source contracts and ordinary non-K exclusions, no invented command family | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T002-VERIFY-002 - Canonical identity preserved | P04-S02-T002-AC-002; BR-023; D31 section 5; BR-021/023/025; NFR-004/014; AS-005-C03/C04 supporting; V31-15 | Independent reviewed golden bytes plus Unicode/duplicate-member/changed intent vectors; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Exact V1 bytes/digest, meaningful field/source/review/order binding and no live-data/transport reconstruction | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T002-VERIFY-003 - Adapter/result boundary typed | P04-S02-T002-AC-003; D04/D29/D31; BR-021/023/025; NFR-004/014; AS-005-C03/C04 supporting; V31-15 | Actual graph/type/serializer/query contract inspection and exact result bound/null/source vectors; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Trusted same-session callbacks, finite bounded recorded result/source mapping and safe public projection | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T002-VERIFY-004 - Consumer scope honest | P04-S02-T002-AC-004; P04 section 3.2; NFR-018; BR-021/023/025; NFR-004/014; AS-005-C03/C04 supporting; V31-15 | Actual route/public surface and receiving interface review; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | No fake normal source service/accepted public record or generic POST/action endpoint; exact later adapter owners retained | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Claim and update actual state/checkbox only after actual required implementation/checks | P04-S02-T002; P04-S02-T002-AC-001, P04-S02-T002-AC-002, P04-S02-T002-AC-003, P04-S02-T002-AC-004 | NOT STARTED; no execution or authoring-side sibling update |
| Parent phase and existing PROGRESS.md | Summarize actual task/exit results; do not equate document count with implementation | Exact actual phase gate/procedure/evidence context | NONE RECORDED; update during authorized implementation only |
| Document 37 and affected owning specifications; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirements/AS/task/AC/VERIFY/V/results; resolve genuine contract decision/blocker | BR-021/023/025; NFR-004/014; AS-005-C03/C04 supporting; V31-15; exact cross-file associations UNBOUND until recorded | Planned records only; do not invent IDs, source evidence or waive missing acceptance |
| Existing Evidence/README.md and HANDOFF.md | Record sanitized actual procedures/results/limits and exact next ready action | T003-T012 use these exact contracts; actual normal purchase/sales/fulfillment/transfer/count handlers and accepted public HTTP integration remain P05-P09. | NONE RECORDED; no artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing owner, branch/revision, run or target recorded | Documentation defines future work; no application procedure performed | P04-S02-T002-AC-001, P04-S02-T002-AC-002, P04-S02-T002-AC-003, P04-S02-T002-AC-004 | Planned assertions only; no observed runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T003-T012 use these exact contracts; actual normal purchase/sales/fulfillment/transfer/count handlers and accepted public HTTP integration remain P05-P09. | NOT STARTED; no earned runtime capability | P04-S02-T002; BR-021/023/025; NFR-004/014; AS-005-C03/C04 supporting; V31-15 | Normal source/public/host and whole-requirement branches remain unqualified as applicable | Execute the next authorized dependency-ready task only after its actual entry capability is established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S02-T003

**Complete guarded inventory quantity, freshness and control primitives**

- [ ] P04-S02-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Complete exact shared intake/reserve/release/ship/dispatch/count/control arithmetic and full-baseline conditional balance operations without publishing source-less stock effects.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Complete guarded inventory quantity, freshness and control primitives | Complete exact shared intake/reserve/release/ship/dispatch/count/control arithmetic and full-baseline conditional balance operations without publishing source-less stock effects. | BR-001/003/021/022/024/025; AS-004/AS-008 supporting; V31-09/V31-15 |
| Later or excluded boundary | T004/T005 compose these primitives; full normal source/allocation/count generation semantics and accepted business races remain P05-P09/P12. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-001/003/021/022/024/025; AS-004/AS-008 supporting; V31-09/V31-15 | D17 sections 3/5; D29 sections 2-4/7; D31 sections 6/8; P04 section 3.2 | Complete exact shared intake/reserve/release/ship/dispatch/count/control arithmetic and full-baseline conditional balance operations without publishing source-less stock effects. | P04-S02-T003-AC-001, P04-S02-T003-AC-002, P04-S02-T003-AC-003, P04-S02-T003-AC-004, P04-S02-T003-AC-005 | T004/T005 compose these primitives; full normal source/allocation/count generation semantics and accepted business races remain P05-P09/P12. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T002](#p04-s02-t002) | Entry | Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| Current task-specific procedure and safe target | Before action | Actual scripts/source/topology/authorization and deterministic oracle; mutable target independently owned | NOT RUN; NONE RECORDED | Establish missing resource/context before that procedure, without requiring its own future PASS to begin | Perform authorized scoped procedure; preserve unknown outcomes before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/ existing stockBalance repository, checked primitives and inventory.public.ts | PLANNED/reuse S01 owners | Exact trusted tuple/session/H/R/revision/control/inequality and firstUse helpers | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| backend/src/domain/quantity.ts and existing exact Long/bigint helpers | PLANNED/reuse canonical helper | Supported bounds and safe aggregate/revision conversions | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| backend/tests/unit/inventoryPrimitives.test.ts; backend/tests/integration/inventoryKernel.test.ts | PLANNED | Independent target/CAS/BSON/control and real explicitly aborted transaction observations | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect/reuse S01 guarded tuple insertion/intake and extend one canonical interface for D31's finite primitive set; no broad upsert, reset/recreated zero, independent available field or GET materialization.
2. Require current trusted workspace/product/validated parent/bin and caller's nonoptional session/deadline; read all affected active commitment facts in same context, fail DATA_INTEGRITY on inconsistent tuples/sums.
3. Precompute targets with bigint. Conditional update includes exact id/workspace/product/warehouse/bin, observed H/R/revision/control and operation inequality; Long constants and exactly one matched+modified result.
4. Intake requires positive q/no overflow; reserve and dispatch require H-R>=q; own release/ship require exact matching reservation set and adequate R/H; count target requires exact snapshot/floor/range.
5. Advance freshness for H/R changes and every accepted count post including c=H; control-only use leaves H/R/freshness unchanged. Combine per-row scope/effect to one genuine control increment per command.
6. Preserve durable IDs/firstUse and set it only for allowed accepted action when null; capture/review/cancel never sets firstUse. Product use and source snapshot rules remain owning collaborators.
7. On conditional zero match abort whole caller transaction; only permitted fresh retry diagnoses current state without changing original source review. No catch-and-continue or partial line commit.
8. Verify independent boundaries/own-versus-other-order/floor/zero count/control-only/missing row/exhaustion/CAS vectors and real abort-only checkpoints over coherent S01 opening baseline.
9. No committed synthetic reserve/ship/count/dispatch or fake operation/movement to prove a kernel. Actual first-row capture, last-unit SO, zero-count/floor/away-back and source histories remain normal producers.
10. Run and record each independent acceptance procedure below at its required actual layer; fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T003-AC-001 | Arithmetic/inequality varied | Exact finite H/R targets/bounds and Long predicates for each primitive; no unsafe cast/clamp/available invention | BR-001/003; D31 section 8.2 | [P04-S02-T003-VERIFY-001](#p04-s02-t003) |
| P04-S02-T003-AC-002 | Freshness/control differed | One combined control increment, H/R/accepted-count freshness and scope-only distinction, preserved IDs/use facts | D29 section 4/7; AS-008 supporting | [P04-S02-T003-VERIFY-002](#p04-s02-t003) |
| P04-S02-T003-AC-003 | CAS/tuple/read fails | Full scoped baseline and current commitment consistency checked; zero-match/read failure aborts all without fallback | BR-021/024/025 | [P04-S02-T003-VERIFY-003](#p04-s02-t003) |
| P04-S02-T003-AC-004 | Missing/zero row handled | Allowed caller only materializes exact initial zero, no broad upsert/delete/reset/GET write or fake allocatable absence | V31-09; D31 section 8.1 | [P04-S02-T003-VERIFY-004](#p04-s02-t003) |
| P04-S02-T003-AC-005 | Proof layer bounded | Actual current kernel evidence labeled; no orphan committed H/R or normal-source acceptance claimed | P04 section 3.2; NFR-018 | [P04-S02-T003-VERIFY-005](#p04-s02-t003) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S02-T003-VERIFY-001 - Arithmetic/inequality varied | P04-S02-T003-AC-001; BR-001/003; D31 section 8.2; BR-001/003/021/022/024/025; AS-004/AS-008 supporting; V31-09/V31-15 | Independent min/max/adjacent/zero/overflow/own-set/floor/dispatch vectors; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Exact finite H/R targets/bounds and Long predicates for each primitive; no unsafe cast/clamp/available invention | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T003-VERIFY-002 - Freshness/control differed | P04-S02-T003-AC-002; D29 section 4/7; AS-008 supporting; BR-001/003/021/022/024/025; AS-004/AS-008 supporting; V31-09/V31-15 | Independent revision/control/firstUse oracle and actual aborted real row observations; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | One combined control increment, H/R/accepted-count freshness and scope-only distinction, preserved IDs/use facts | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T003-VERIFY-003 - CAS/tuple/read fails | P04-S02-T003-AC-003; BR-021/024/025; BR-001/003/021/022/024/025; AS-004/AS-008 supporting; V31-09/V31-15 | Actual same-session CAS/metadata/read-failure/duplicate tuple checks and independent query predicates; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Full scoped baseline and current commitment consistency checked; zero-match/read failure aborts all without fallback | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T003-VERIFY-004 - Missing/zero row handled | P04-S02-T003-AC-004; V31-09; D31 section 8.1; BR-001/003/021/022/024/025; AS-004/AS-008 supporting; V31-09/V31-15 | Reuse real opening first-row evidence plus bounded aborted zero-materialization tests; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Allowed caller only materializes exact initial zero, no broad upsert/delete/reset/GET write or fake allocatable absence | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T003-VERIFY-005 - Proof layer bounded | P04-S02-T003-AC-005; P04 section 3.2; NFR-018; BR-001/003/021/022/024/025; AS-004/AS-008 supporting; V31-09/V31-15 | Actual write-set/fixture/source/evidence review; normal P05-P09 assertions explicitly open; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Actual current kernel evidence labeled; no orphan committed H/R or normal-source acceptance claimed | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Claim and update actual state/checkbox only after actual required implementation/checks | P04-S02-T003; P04-S02-T003-AC-001, P04-S02-T003-AC-002, P04-S02-T003-AC-003, P04-S02-T003-AC-004, P04-S02-T003-AC-005 | NOT STARTED; no execution or authoring-side sibling update |
| Parent phase and existing PROGRESS.md | Summarize actual task/exit results; do not equate document count with implementation | Exact actual phase gate/procedure/evidence context | NONE RECORDED; update during authorized implementation only |
| Document 37 and affected owning specifications; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirements/AS/task/AC/VERIFY/V/results; resolve genuine contract decision/blocker | BR-001/003/021/022/024/025; AS-004/AS-008 supporting; V31-09/V31-15; exact cross-file associations UNBOUND until recorded | Planned records only; do not invent IDs, source evidence or waive missing acceptance |
| Existing Evidence/README.md and HANDOFF.md | Record sanitized actual procedures/results/limits and exact next ready action | T004/T005 compose these primitives; full normal source/allocation/count generation semantics and accepted business races remain P05-P09/P12. | NONE RECORDED; no artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing owner, branch/revision, run or target recorded | Documentation defines future work; no application procedure performed | P04-S02-T003-AC-001, P04-S02-T003-AC-002, P04-S02-T003-AC-003, P04-S02-T003-AC-004, P04-S02-T003-AC-005 | Planned assertions only; no observed runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T004/T005 compose these primitives; full normal source/allocation/count generation semantics and accepted business races remain P05-P09/P12. | NOT STARTED; no earned runtime capability | P04-S02-T003; BR-001/003/021/022/024/025; AS-004/AS-008 supporting; V31-09/V31-15 | Normal source/public/host and whole-requirement branches remain unqualified as applicable | Execute the next authorized dependency-ready task only after its actual entry capability is established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S02-T004

**Complete exact own-reservation and source commitment collaborators**

- [ ] P04-S02-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Provide strict canonical reservation identity/sum/create/consume/release interfaces for source coordinators, protecting other orders and avoiding numeric-total-only mutation.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Complete exact own-reservation and source commitment collaborators | Provide strict canonical reservation identity/sum/create/consume/release interfaces for source coordinators, protecting other orders and avoiding numeric-total-only mutation. | BR-001/009/010/011/012/021/024/025; AS-003/AS-004/AS-006 supporting; V31-07 |
| Later or excluded boundary | P06/P07 source coordinators consume exact same primitives and prove full own-source/event/stock/replay/ship-cancel races; current tests do not establish those accepted scenarios. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-001/009/010/011/012/021/024/025; AS-003/AS-004/AS-006 supporting; V31-07 | D17 sections 3/5; D19/D20 source allocations; D29 sections 7/9/15; D31 sections 6/8/10 | Provide strict canonical reservation identity/sum/create/consume/release interfaces for source coordinators, protecting other orders and avoiding numeric-total-only mutation. | P04-S02-T004-AC-001, P04-S02-T004-AC-002, P04-S02-T004-AC-003, P04-S02-T004-AC-004 | P06/P07 source coordinators consume exact same primitives and prove full own-source/event/stock/replay/ship-cancel races; current tests do not establish those accepted scenarios. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T002](#p04-s02-t002) | Entry | Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T003](#p04-s02-t003) | Entry | Complete exact shared intake/reserve/release/ship/dispatch/count/control arithmetic and full-baseline conditional balance operations without publishing source-less stock effects. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| Current task-specific procedure and safe target | Before action | Actual scripts/source/topology/authorization and deterministic oracle; mutable target independently owned | NOT RUN; NONE RECORDED | Establish missing resource/context before that procedure, without requiring its own future PASS to begin | Perform authorized scoped procedure; preserve unknown outcomes before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/ reservation repository/commitment services/inventory.public.ts | PLANNED canonical owner | Exact order/line/allocation/product/location/balance/quantity/confirmation operation/status/revision guards | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Actual sales.public.ts narrow scoped source-read contract where needed | PLANNED/reuse canonical sales owner | Source-owned allocation/event rules consumed through public typed context, no inventory source lifecycle writer | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| backend/tests/unit/reservationContracts.test.ts; backend/tests/integration/reservationKernel.test.ts | PLANNED | Independent matching set/uniqueness/sum/failure and explicitly aborted coherent caller witnesses | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement D29 immutable reservation identity and active/consumed/released/null or terminal ActionStamp shape; one complete reservation per accepted SO allocation, no partial remaining counter.
2. Validate exact trusted workspace/order/line/allocation/product/warehouse/bin/balance/quantity/confirmation evidence and current reservation revision/status for every transition.
3. Read complete active matching sums and source allocation relations before balance/reservation effects; other-order stock is not released/consumed merely because total R fits.
4. Coordinate T003 balance change and reservation insert/transition in same caller session in D31 stable order; exactly checked transition, no nested commit or arbitrary decrements.
5. Honor installed allocation and order-line-bin uniqueness; duplicate effect or zero-match aborts complete command and routes to fresh accepted/source reconciliation, never skip existing row.
6. Keep source full-order/lifecycle/pick-return acknowledgment/events/final CAS with sales owner; shared primitive does not implement partial shipping, returns or reallocation policy.
7. Test current real empty/reserved-sum checks and independent all required identity/status/sum/other-order/zero-match/terminal vectors; positive transient witness uses fully coherent trusted composition and always aborts.
8. Do not commit fake confirmation/shipment/cancellation/accepted operation or orphan R for proof. Normal SO confirmation/pick/ship/cancel/full event and race evidence remains P06/P07.
9. Run and record each independent acceptance procedure below at its required actual layer; fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T004-AC-001 | Identity/source set matched | Only exact own immutable allocation/quantity/balance/source identities eligible, other orders/family/parent denied | BR-024; D29 section 7.2 | [P04-S02-T004-VERIFY-001](#p04-s02-t004) |
| P04-S02-T004-AC-002 | Sum/status transition checked | Full active sums/relations and exact active-to-terminal stamp/revision, no partial quantity or arbitrary decrement | BR-001/009/011/012; D31 section 8 | [P04-S02-T004-VERIFY-002](#p04-s02-t004) |
| P04-S02-T004-AC-003 | Atomic balance/reservation scope | Same caller session/order and conditional results, duplicate/zero-match/fault cannot leave partial change | BR-021/025; V31-07 supporting | [P04-S02-T004-VERIFY-003](#p04-s02-t004) |
| P04-S02-T004-AC-004 | Normal source boundary preserved | Full SO lifecycle/checklist/events/accepted effect proof remains real sales/fulfillment task, not kernel PASS | AS-003/004/006 supporting; P04 section 3.2 | [P04-S02-T004-VERIFY-004](#p04-s02-t004) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S02-T004-VERIFY-001 - Identity/source set matched | P04-S02-T004-AC-001; BR-024; D29 section 7.2; BR-001/009/010/011/012/021/024/025; AS-003/AS-004/AS-006 supporting; V31-07 | Independent each-field/other-order/foreign/quantity/revision/parent identity vectors; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Only exact own immutable allocation/quantity/balance/source identities eligible, other orders/family/parent denied | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T004-VERIFY-002 - Sum/status transition checked | P04-S02-T004-AC-002; BR-001/009/011/012; D31 section 8; BR-001/009/010/011/012/021/024/025; AS-003/AS-004/AS-006 supporting; V31-07 | Independent complete set/status/sum cases plus actual available queries/aborted caller checks; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Full active sums/relations and exact active-to-terminal stamp/revision, no partial quantity or arbitrary decrement | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T004-VERIFY-003 - Atomic balance/reservation scope | P04-S02-T004-AC-003; BR-021/025; V31-07 supporting; BR-001/009/010/011/012/021/024/025; AS-003/AS-004/AS-006 supporting; V31-07 | Actual aborted real transaction/fault boundaries and installed index checks; no fabricated committed source; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Same caller session/order and conditional results, duplicate/zero-match/fault cannot leave partial change | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T004-VERIFY-004 - Normal source boundary preserved | P04-S02-T004-AC-004; AS-003/004/006 supporting; P04 section 3.2; BR-001/009/010/011/012/021/024/025; AS-003/AS-004/AS-006 supporting; V31-07 | Actual import/write/public contract review and precise normal consumer matrix; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Full SO lifecycle/checklist/events/accepted effect proof remains real sales/fulfillment task, not kernel PASS | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Claim and update actual state/checkbox only after actual required implementation/checks | P04-S02-T004; P04-S02-T004-AC-001, P04-S02-T004-AC-002, P04-S02-T004-AC-003, P04-S02-T004-AC-004 | NOT STARTED; no execution or authoring-side sibling update |
| Parent phase and existing PROGRESS.md | Summarize actual task/exit results; do not equate document count with implementation | Exact actual phase gate/procedure/evidence context | NONE RECORDED; update during authorized implementation only |
| Document 37 and affected owning specifications; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirements/AS/task/AC/VERIFY/V/results; resolve genuine contract decision/blocker | BR-001/009/010/011/012/021/024/025; AS-003/AS-004/AS-006 supporting; V31-07; exact cross-file associations UNBOUND until recorded | Planned records only; do not invent IDs, source evidence or waive missing acceptance |
| Existing Evidence/README.md and HANDOFF.md | Record sanitized actual procedures/results/limits and exact next ready action | P06/P07 source coordinators consume exact same primitives and prove full own-source/event/stock/replay/ship-cancel races; current tests do not establish those accepted scenarios. | NONE RECORDED; no artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing owner, branch/revision, run or target recorded | Documentation defines future work; no application procedure performed | P04-S02-T004-AC-001, P04-S02-T004-AC-002, P04-S02-T004-AC-003, P04-S02-T004-AC-004 | Planned assertions only; no observed runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| P06/P07 source coordinators consume exact same primitives and prove full own-source/event/stock/replay/ship-cancel races; current tests do not establish those accepted scenarios. | NOT STARTED; no earned runtime capability | P04-S02-T004; BR-001/009/010/011/012/021/024/025; AS-003/AS-004/AS-006 supporting; V31-07 | Normal source/public/host and whole-requirement branches remain unqualified as applicable | Execute the next authorized dependency-ready task only after its actual entry capability is established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S02-T005

**Complete generic accepted coordinator, source CAS and constraint translation**

- [ ] P04-S02-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Extend S01's safe coordinator for exact finite source/action adapters, all-or-nothing evidence and named uniqueness handling while preserving replay-before-new-admission ordering.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Complete generic accepted coordinator, source CAS and constraint translation | Extend S01's safe coordinator for exact finite source/action adapters, all-or-nothing evidence and named uniqueness handling while preserving replay-before-new-admission ordering. | BR-018/019/021/022/023/025; AS-005-C01/C03/C04 supporting; V31-01/V31-05 |
| Later or excluded boundary | T006-T008/T010 reuse same code; all normal source-action final state/effect/key/race/accepted HTTP assertions remain P05-P09/P12. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-018/019/021/022/023/025; AS-005-C01/C03/C04 supporting; V31-01/V31-05 | D29 sections 9/12-13/15; D30 sections 13-14; D31 sections 5-7/15 | Extend S01's safe coordinator for exact finite source/action adapters, all-or-nothing evidence and named uniqueness handling while preserving replay-before-new-admission ordering. | P04-S02-T005-AC-001, P04-S02-T005-AC-002, P04-S02-T005-AC-003, P04-S02-T005-AC-004, P04-S02-T005-AC-005 | T006-T008/T010 reuse same code; all normal source-action final state/effect/key/race/accepted HTTP assertions remain P05-P09/P12. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T002](#p04-s02-t002) | Entry | Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T003](#p04-s02-t003) | Entry | Complete exact shared intake/reserve/release/ship/dispatch/count/control arithmetic and full-baseline conditional balance operations without publishing source-less stock effects. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T004](#p04-s02-t004) | Entry | Provide strict canonical reservation identity/sum/create/consume/release interfaces for source coordinators, protecting other orders and avoiding numeric-total-only mutation. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| Current task-specific procedure and safe target | Before action | Actual scripts/source/topology/authorization and deterministic oracle; mutable target independently owned | NOT RUN; NONE RECORDED | Establish missing resource/context before that procedure, without requiring its own future PASS to begin | Perform authorized scoped procedure; preserve unknown outcomes before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Inventory-owned existing accepted coordinator/operation repository/evidence public helpers and source-adapter types | PLANNED/reuse S01 | One generic pipeline and exact source/effect/result/constraint checks | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Actual source-owner public adapter interfaces and error mapping/serializer owners | PLANNED typed integration contracts only | Source lifecycle/final whole CAS/event/receipt/shipment responsibilities stay canonical owners | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| backend/tests/unit/postingCoordinator.test.ts; backend/tests/integration/acceptedCoordinator.test.ts | PLANNED | Independent branch/constraint/original review and real opening plus declared caller-composition proof | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reuse S01 majority preflight/mandatory gated recheck and trusted same-context boundary; no duplicate runner/ledger/new pending state.
2. Reconfirm matching in-transaction evidence after aborting provisional fences via fresh current-authorized primary majority read; no replay control write or success solely from aborted snapshot.
3. After no accepted identity, acquire applicable current plan/currency/sorted master/balance controls, then validate source state and original expectedRevision/review generation under exact D31 order.
4. Keep source whole CAS with all required fields/status/revision/stamps together, not a preliminary invalid revision write; no original-review rebase after retry.
5. Complete sequential reservations/source/typed receipt-shipment/movement/required finite sales event/currency-lock and accepted operation insert-last orchestration through source-owned callbacks.
6. Prevalidate exact BSON/result/array bounds and winning actor/time before majority commit; no raw body/after-balances/untyped audit collection/external callback side effects.
7. Translate uq_operations_action_key via fresh source/version/digest evidence; single-source partial index gives ALREADY_POSTED for fresh-key repeated protected action, never aliases a new key.
8. Keep purchase.receive multiplicity and opening self-source exception exact; movement/source-effect/reservation/receipt/shipment/event duplicate without coherent accepted evidence is integrity/unknown investigation, not skip-and-commit.
9. Test actual opening same-key/conflict/current-metadata replay/fault behavior and installed constraints plus independent all-action/source/result/predicate/partial-index branches. No fake accepted public source to fill coverage.
10. Own source handlers/events/full effects are implemented and qualified in P05-P09, using these exact hooks rather than a runtime stub or generic HTTP execute endpoint.
11. Run and record each independent acceptance procedure below at its required actual layer; fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T005-AC-001 | Replayed/current source separated | Matching original identity returns immutable accepted summary before new-state/revision/plan/master gates under current authority | AS-005-C01/C04 supporting; V31-05 | [P04-S02-T005-VERIFY-001](#p04-s02-t005) |
| P04-S02-T005-AC-002 | Gated majority recheck correct | Mandatory in-transaction recheck aborts provisional controls then fresh evidence; inconclusive stays unresolved | V31-05/06; D31 section 7 | [P04-S02-T005-VERIFY-002](#p04-s02-t005) |
| P04-S02-T005-AC-003 | Source/effect/evidence atomic contract | Original whole CAS, finite required source/event/effect/result/accepted-last and complete failure semantics preserved | BR-021; V31-01 | [P04-S02-T005-VERIFY-003](#p04-s02-t005) |
| P04-S02-T005-AC-004 | Named uniqueness translated | Correct source/key conflict versus ALREADY_POSTED/allowed receipt/new opening and integrity investigation, no catch-skip/alias | D29 section 15; D31 section 15.2 | [P04-S02-T005-VERIFY-004](#p04-s02-t005) |
| P04-S02-T005-AC-005 | Historical result/ownership safe | Recorded summary not current source/after-balance, source owner responsibilities intact and no new action/ledger/controller store | BR-018/019/023; D04/D30 | [P04-S02-T005-VERIFY-005](#p04-s02-t005) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S02-T005-VERIFY-001 - Replayed/current source separated | P04-S02-T005-AC-001; AS-005-C01/C04 supporting; V31-05; BR-018/019/021/022/023/025; AS-005-C01/C03/C04 supporting; V31-01/V31-05 | Real opening replay after legitimate metadata change plus exact public source adapter ordering vectors; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Matching original identity returns immutable accepted summary before new-state/revision/plan/master gates under current authority | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T005-VERIFY-002 - Gated majority recheck correct | P04-S02-T005-AC-002; V31-05/06; D31 section 7; BR-018/019/021/022/023/025; AS-005-C01/C03/C04 supporting; V31-01/V31-05 | Actual opening preflight-gap/reconfirm visibility fault with independent raw controls/result; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Mandatory in-transaction recheck aborts provisional controls then fresh evidence; inconclusive stays unresolved | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T005-VERIFY-003 - Source/effect/evidence atomic contract | P04-S02-T005-AC-003; BR-021; V31-01; BR-018/019/021/022/023/025; AS-005-C01/C03/C04 supporting; V31-01/V31-05 | Actual opening faults plus typed source-caller/aborted transaction branch checks, explicit layer; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Original whole CAS, finite required source/event/effect/result/accepted-last and complete failure semantics preserved | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T005-VERIFY-004 - Named uniqueness translated | P04-S02-T005-AC-004; D29 section 15; D31 section 15.2; BR-018/019/021/022/023/025; AS-005-C01/C03/C04 supporting; V31-01/V31-05 | Actual installed options/real opening conflicts and independent exact per-index/source-policy corpus; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Correct source/key conflict versus ALREADY_POSTED/allowed receipt/new opening and integrity investigation, no catch-skip/alias | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T005-VERIFY-005 - Historical result/ownership safe | P04-S02-T005-AC-005; BR-018/019/023; D04/D30; BR-018/019/021/022/023/025; AS-005-C01/C03/C04 supporting; V31-01/V31-05 | Actual type/import/query/DTO/write-set/privacy review; real normal public sources later; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Recorded summary not current source/after-balance, source owner responsibilities intact and no new action/ledger/controller store | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Claim and update actual state/checkbox only after actual required implementation/checks | P04-S02-T005; P04-S02-T005-AC-001, P04-S02-T005-AC-002, P04-S02-T005-AC-003, P04-S02-T005-AC-004, P04-S02-T005-AC-005 | NOT STARTED; no execution or authoring-side sibling update |
| Parent phase and existing PROGRESS.md | Summarize actual task/exit results; do not equate document count with implementation | Exact actual phase gate/procedure/evidence context | NONE RECORDED; update during authorized implementation only |
| Document 37 and affected owning specifications; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirements/AS/task/AC/VERIFY/V/results; resolve genuine contract decision/blocker | BR-018/019/021/022/023/025; AS-005-C01/C03/C04 supporting; V31-01/V31-05; exact cross-file associations UNBOUND until recorded | Planned records only; do not invent IDs, source evidence or waive missing acceptance |
| Existing Evidence/README.md and HANDOFF.md | Record sanitized actual procedures/results/limits and exact next ready action | T006-T008/T010 reuse same code; all normal source-action final state/effect/key/race/accepted HTTP assertions remain P05-P09/P12. | NONE RECORDED; no artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing owner, branch/revision, run or target recorded | Documentation defines future work; no application procedure performed | P04-S02-T005-AC-001, P04-S02-T005-AC-002, P04-S02-T005-AC-003, P04-S02-T005-AC-004, P04-S02-T005-AC-005 | Planned assertions only; no observed runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T006-T008/T010 reuse same code; all normal source-action final state/effect/key/race/accepted HTTP assertions remain P05-P09/P12. | NOT STARTED; no earned runtime capability | P04-S02-T005; BR-018/019/021/022/023/025; AS-005-C01/C03/C04 supporting; V31-01/V31-05 | Normal source/public/host and whole-requirement branches remain unqualified as applicable | Execute the next authorized dependency-ready task only after its actual entry capability is established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S02-T006

**Qualify bounded body/commit retry, outcome state and late-command ownership**

- [ ] P04-S02-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Complete actual shared-runner instrumentation/qualification for retry labels, finite deadlines and late settlement without relaxing S01 safety or claiming cleanup cancels a possible commit.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify bounded body/commit retry, outcome state and late-command ownership | Complete actual shared-runner instrumentation/qualification for retry labels, finite deadlines and late settlement without relaxing S01 safety or claiming cleanup cancels a possible commit. | BR-021/023; NFR-005/008/016; AS-005-C02/C07/C08 supporting; V31-06/V31-17 |
| Later or excluded boundary | T007/T008/T010 consume qualified same runner/state; actual native host/election/backup/restore/older-tail evidence remains P13. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-021/023; NFR-005/008/016; AS-005-C02/C07/C08 supporting; V31-06/V31-17 | D31 sections 4/15; D35 sections 7-9/11; D34 section 9; D36 R36-02 | Complete actual shared-runner instrumentation/qualification for retry labels, finite deadlines and late settlement without relaxing S01 safety or claiming cleanup cancels a possible commit. | P04-S02-T006-AC-001, P04-S02-T006-AC-002, P04-S02-T006-AC-003, P04-S02-T006-AC-004, P04-S02-T006-AC-005 | T007/T008/T010 consume qualified same runner/state; actual native host/election/backup/restore/older-tail evidence remains P13. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T005](#p04-s02-t005) | Entry | Extend S01's safe coordinator for exact finite source/action adapters, all-or-nothing evidence and named uniqueness handling while preserving replay-before-new-admission ordering. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| Current task-specific procedure and safe target | Before action | Actual scripts/source/topology/authorization and deterministic oracle; mutable target independently owned | NOT RUN; NONE RECORDED | Establish missing resource/context before that procedure, without requiring its own future PASS to begin | Perform authorized scoped procedure; preserve unknown outcomes before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Existing backend database runner/deadline/cleanup owner, structured error mapping and restricted diagnostics | PLANNED/reuse S01 | Exact Core options/loops/commit state/late command lifecycle and safe response classification | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| backend/tests/unit/transactionOutcome.test.ts; backend/tests/integration/transactionBudgets.test.ts, commitAmbiguity.test.ts and existing safe fault support | PLANNED | Independent state/clock and real driver/network/command/resource observations | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual locked business client/driver options, S01 code and valid measurements; extend exact missing branches/instrumentation in same runner, never replace known safe behavior.
2. Verify primary/snapshot/majority+journal/maxCommitTimeMS 2000 with same-client session and no withTransaction wrapper/parallel commands/nested retries.
3. Enforce at most 3 body attempts sharing 8s and at most 3 commit calls per transaction, commit scheduled only with>=2.5s left in 15s response budget/max 2s commit; D31 delays/jitter consume same monotonic budget.
4. Transient definite abort may fresh-body retry original frozen input/key/IDs with fresh controls; validation/domain/stale/permanent failure never silently changes review.
5. Once commit may be sent, ambiguity wins even if both labels/later NoSuchTransaction/timeout: same-session commit-only/evidence or unknown; never new body on absent lookup.
6. Distinguish commit-not-sent/may-be-sent/acknowledged and exact attemptOutcome. Known majority acceptance survives encode/delivery/log/refetch failure; current rolledBack/notAdmitted never settles earlier unknown.
7. Stop application scheduling at deadline but retain existing command/session/cursor ownership until measured bounded settlement. No unsupported timeoutMS/Promise.race/abort/endSession/process death as cancellation/rollback proof.
8. Observe actual driver-internal wire retry/selection/pool/transport behavior and cleanup resource counts, not only application loop counters or fake clock; real bound failures remain required open.
9. Use qualified opening and legitimate metadata/no-op controls for real cases; label injected error-label/state tests versus genuine commit/network faults and isolated process restart.
10. Preserve uncertain evidence for D36 investigation and actual later host/failover/restore qualification; no new job queue, detached mutation retry or paid topology fallback.
11. Run and record each independent acceptance procedure below at its required actual layer; fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T006-AC-001 | Retry labels/state varied | Exact original-intent definite body versus ambiguous same-transaction commit-only handling, no stale rebase | V31-06; D31 section 15.1 | [P04-S02-T006-VERIFY-001](#p04-s02-t006) |
| P04-S02-T006-AC-002 | Budget/scheduling measured | Exact shared attempt/time/delay/commit scheduling bounds, no per-attempt reset/hidden wrapper/new work past deadline | D31 section 4.2; V31-17 supporting | [P04-S02-T006-VERIFY-002](#p04-s02-t006) |
| P04-S02-T006-AC-003 | Late command settles | Existing in-flight work tracked to actual cleanup, no timer/abort/endSession cancellation inference or new queue | D35; D31 section 4.2 | [P04-S02-T006-VERIFY-003](#p04-s02-t006) |
| P04-S02-T006-AC-004 | Outcome classification truthful | Known accepted stays accepted; no-effect limited to definite current attempt, old unknown retained after later denial/absence | AS-005-C02/C07 supporting; D30 section 14 | [P04-S02-T006-VERIFY-004](#p04-s02-t006) |
| P04-S02-T006-AC-005 | Driver/topology limits explicit | Wire-level retries/options/actual local restart measured, no unsupported field/multi-member/host/restore claim | V31-17; D35/D36 | [P04-S02-T006-VERIFY-005](#p04-s02-t006) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S02-T006-VERIFY-001 - Retry labels/state varied | P04-S02-T006-AC-001; V31-06; D31 section 15.1; BR-021/023; NFR-005/008/016; AS-005-C02/C07/C08 supporting; V31-06/V31-17 | Independent ordered label/commit-state corpus plus actual opening/driver branch observations; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Exact original-intent definite body versus ambiguous same-transaction commit-only handling, no stale rebase | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T006-VERIFY-002 - Budget/scheduling measured | P04-S02-T006-AC-002; D31 section 4.2; V31-17 supporting; BR-021/023; NFR-005/008/016; AS-005-C02/C07/C08 supporting; V31-06/V31-17 | Actual monotonic/client/command timing and independent deterministic boundary vectors; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Exact shared attempt/time/delay/commit scheduling bounds, no per-attempt reset/hidden wrapper/new work past deadline | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T006-VERIFY-003 - Late command settles | P04-S02-T006-AC-003; D35; D31 section 4.2; BR-021/023; NFR-005/008/016; AS-005-C02/C07/C08 supporting; V31-06/V31-17 | Real isolated command/network/resource observation, no cleanup-to-prove-rollback; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Existing in-flight work tracked to actual cleanup, no timer/abort/endSession cancellation inference or new queue | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T006-VERIFY-004 - Outcome classification truthful | P04-S02-T006-AC-004; AS-005-C02/C07 supporting; D30 section 14; BR-021/023; NFR-005/008/016; AS-005-C02/C07/C08 supporting; V31-06/V31-17 | Real opening caller/response loss, exact problem/state mapping and independent original-versus-attempt oracle; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Known accepted stays accepted; no-effect limited to definite current attempt, old unknown retained after later denial/absence | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T006-VERIFY-005 - Driver/topology limits explicit | P04-S02-T006-AC-005; V31-17; D35/D36; BR-021/023; NFR-005/008/016; AS-005-C02/C07/C08 supporting; V31-06/V31-17 | Resolved package/config/source/driver evidence review and exact unavailable later lane ownership; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Wire-level retries/options/actual local restart measured, no unsupported field/multi-member/host/restore claim | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Claim and update actual state/checkbox only after actual required implementation/checks | P04-S02-T006; P04-S02-T006-AC-001, P04-S02-T006-AC-002, P04-S02-T006-AC-003, P04-S02-T006-AC-004, P04-S02-T006-AC-005 | NOT STARTED; no execution or authoring-side sibling update |
| Parent phase and existing PROGRESS.md | Summarize actual task/exit results; do not equate document count with implementation | Exact actual phase gate/procedure/evidence context | NONE RECORDED; update during authorized implementation only |
| Document 37 and affected owning specifications; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirements/AS/task/AC/VERIFY/V/results; resolve genuine contract decision/blocker | BR-021/023; NFR-005/008/016; AS-005-C02/C07/C08 supporting; V31-06/V31-17; exact cross-file associations UNBOUND until recorded | Planned records only; do not invent IDs, source evidence or waive missing acceptance |
| Existing Evidence/README.md and HANDOFF.md | Record sanitized actual procedures/results/limits and exact next ready action | T007/T008/T010 consume qualified same runner/state; actual native host/election/backup/restore/older-tail evidence remains P13. | NONE RECORDED; no artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing owner, branch/revision, run or target recorded | Documentation defines future work; no application procedure performed | P04-S02-T006-AC-001, P04-S02-T006-AC-002, P04-S02-T006-AC-003, P04-S02-T006-AC-004, P04-S02-T006-AC-005 | Planned assertions only; no observed runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T007/T008/T010 consume qualified same runner/state; actual native host/election/backup/restore/older-tail evidence remains P13. | NOT STARTED; no earned runtime capability | P04-S02-T006; BR-021/023; NFR-005/008/016; AS-005-C02/C07/C08 supporting; V31-06/V31-17 | Normal source/public/host and whole-requirement branches remain unqualified as applicable | Execute the next authorized dependency-ready task only after its actual entry capability is established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S02-T007

**Qualify current real atomicity, key/effect contention and primitive proof layers**

- [ ] P04-S02-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify current generic mechanism through real qualified openings, available master writers and honest primitive/caller probes, without manufacturing accepted normal-source scenarios.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify current real atomicity, key/effect contention and primitive proof layers | Verify current generic mechanism through real qualified openings, available master writers and honest primitive/caller probes, without manufacturing accepted normal-source scenarios. | BR-021/022/023/025; NFR-005/012/018; AS-004/AS-005/AS-008 scoped support; V31-01/V31-05/V31-06/V31-09/V34-21 |
| Later or excluded boundary | Current real mechanism evidence supports T013/T014. Each normal source still needs actual accepted effects, last-unit/terminal/floor/plan/key/marker integration. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-021/022/023/025; NFR-005/012/018; AS-004/AS-005/AS-008 scoped support; V31-01/V31-05/V31-06/V31-09/V34-21 | P04 section 3.2/8; D31 sections 6-8/13/15/17; D34 sections 4/7/9; Evidence | Verify current generic mechanism through real qualified openings, available master writers and honest primitive/caller probes, without manufacturing accepted normal-source scenarios. | P04-S02-T007-AC-001, P04-S02-T007-AC-002, P04-S02-T007-AC-003, P04-S02-T007-AC-004, P04-S02-T007-AC-005 | Current real mechanism evidence supports T013/T014. Each normal source still needs actual accepted effects, last-unit/terminal/floor/plan/key/marker integration. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T003](#p04-s02-t003) | Entry | Complete exact shared intake/reserve/release/ship/dispatch/count/control arithmetic and full-baseline conditional balance operations without publishing source-less stock effects. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T004](#p04-s02-t004) | Entry | Provide strict canonical reservation identity/sum/create/consume/release interfaces for source coordinators, protecting other orders and avoiding numeric-total-only mutation. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T005](#p04-s02-t005) | Entry | Extend S01's safe coordinator for exact finite source/action adapters, all-or-nothing evidence and named uniqueness handling while preserving replay-before-new-admission ordering. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T006](#p04-s02-t006) | Entry | Complete actual shared-runner instrumentation/qualification for retry labels, finite deadlines and late settlement without relaxing S01 safety or claiming cleanup cancels a possible commit. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| Current task-specific procedure and safe target | Before action | Actual scripts/source/topology/authorization and deterministic oracle; mutable target independently owned | NOT RUN; NONE RECORDED | Establish missing resource/context before that procedure, without requiring its own future PASS to begin | Perform authorized scoped procedure; preserve unknown outcomes before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Affected existing coordinator/runner/stock/reservation/control source and exact source public readers | PLANNED prior task outputs | Fix introduced control/atomicity/constraint gaps in canonical owners | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| backend/tests/integration/postingAtomicity.test.ts, postingConcurrency.test.ts, acceptedEvidence.test.ts and existing owned barriers/fault/process support | PLANNED | Real current source/effect/control/evidence/resource oracles and exact fixture boundaries | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reuse valid unchanged S01 evidence with exact source/target context; rerun affected current acceptance after modifications before any wider fixture use.
2. Build actual positive stock through full qualified opening/real guarded masters/plan service, never raw H/R/plan/use/history patches or public failpoint endpoints.
3. Inject real failure after each applicable opening balance/use/source/movement/currency/accepted insert boundary; complete definite abort leaves no partial record/control/effect.
4. Run identical same-key requests and changed source/review/reason/quantity/order key conflicts, competing virgin first tuple and actual product/location/current authority writers with separate sessions.
5. Coordinate first-A/first-B/simultaneous before genuine serialized fences and additional bounded 10 fresh-fixture overlaps per affected critical race; no barrier requiring both past shared gate.
6. Force preflight/evidence visibility gap, provisional abort/fresh majority replay reconfirm, lost caller result/restart/commit ambiguity and late settlement with independent DB/session/control/result observations.
7. Check T003/T004 arithmetic/CAS/reservation/source/zero-count/control branches at pure/query/real aborted transaction layer; do not call two aborted kernel probes exactly-one accepted reservation.
8. Use coherent complete trusted nonstock caller witness only with full required schema/context/control and explicit abort where transient physical/commitment state is inspected.
9. Preserve no-opening +60/-30/-1 and normal last-unit/ship-cancel/transfer/floor/count/return-to-zero/global seed oracles for actual P05-P09/P11/P12 services; no fabricated accepted public records.
10. Capture actual failures/layer/source/resource/expected/actual/limits and quiesce/reconcile uncertain work before owned cleanup; any required current assertion unrun remains open.
11. Run and record each independent acceptance procedure below at its required actual layer; fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T007-AC-001 | Actual current atomic boundary | Real required write failure fully aborts current opening/source/use/lock/control/effect/accepted records | V31-01; BR-021 | [P04-S02-T007-VERIFY-001](#p04-s02-t007) |
| P04-S02-T007-AC-002 | Key/tuple/evidence race exercised | One canonical accepted opening/effect set and fresh-majority replay, conflicting intent safe, no replay writes | V31-05/06/09 | [P04-S02-T007-VERIFY-002](#p04-s02-t007) |
| P04-S02-T007-AC-003 | Current producer conflicts legal | Real available master/context/current writer overlap preserves original review and active relationships | V31-11/12 supporting; BR-024 | [P04-S02-T007-VERIFY-003](#p04-s02-t007) |
| P04-S02-T007-AC-004 | Primitive/source proof not overstated | Kernel/reservation/count probes explicitly abort or pure/caller layer; no orphan durable effects or full normal action credit | P04 section 3.2; AS-004/008 supporting | [P04-S02-T007-VERIFY-004](#p04-s02-t007) |
| P04-S02-T007-AC-005 | Safe evidence/resource scope retained | Real commit/restart/late contexts and failure history preserved, no unsafe cleanup or hidden required current gap | NFR-012/018; D34/Evidence | [P04-S02-T007-VERIFY-005](#p04-s02-t007) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S02-T007-VERIFY-001 - Actual current atomic boundary | P04-S02-T007-AC-001; V31-01; BR-021; BR-021/022/023/025; NFR-005/012/018; AS-004/AS-005/AS-008 scoped support; V31-01/V31-05/V31-06/V31-09/V34-21 | Actual replica after-write faults and independent raw baseline; no mock/cleanup substitute; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Real required write failure fully aborts current opening/source/use/lock/control/effect/accepted records | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T007-VERIFY-002 - Key/tuple/evidence race exercised | P04-S02-T007-AC-002; V31-05/06/09; BR-021/022/023/025; NFR-005/012/018; AS-004/AS-005/AS-008 scoped support; V31-01/V31-05/V31-06/V31-09/V34-21 | Separate actual attempts/pre-gate first-order/simultaneous/10 fresh variations with exact IDs/counts/control oracle; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | One canonical accepted opening/effect set and fresh-majority replay, conflicting intent safe, no replay writes | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T007-VERIFY-003 - Current producer conflicts legal | P04-S02-T007-AC-003; V31-11/12 supporting; BR-024; BR-021/022/023/025; NFR-005/012/018; AS-004/AS-005/AS-008 scoped support; V31-01/V31-05/V31-06/V31-09/V34-21 | Actual P02/P03/opening services and independent legal fixture/outcome assertions; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Real available master/context/current writer overlap preserves original review and active relationships | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T007-VERIFY-004 - Primitive/source proof not overstated | P04-S02-T007-AC-004; P04 section 3.2; AS-004/008 supporting; BR-021/022/023/025; NFR-005/012/018; AS-004/AS-005/AS-008 scoped support; V31-01/V31-05/V31-06/V31-09/V34-21 | Actual fixture/write-set/source/layer review and exact remaining P05-P09 assertions; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Kernel/reservation/count probes explicitly abort or pure/caller layer; no orphan durable effects or full normal action credit | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T007-VERIFY-005 - Safe evidence/resource scope retained | P04-S02-T007-AC-005; NFR-012/018; D34/Evidence; BR-021/022/023/025; NFR-005/012/018; AS-004/AS-005/AS-008 scoped support; V31-01/V31-05/V31-06/V31-09/V34-21 | Actual resource/target/ownership/settlement/evidence review; host/restore scope separate; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Real commit/restart/late contexts and failure history preserved, no unsafe cleanup or hidden required current gap | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Claim and update actual state/checkbox only after actual required implementation/checks | P04-S02-T007; P04-S02-T007-AC-001, P04-S02-T007-AC-002, P04-S02-T007-AC-003, P04-S02-T007-AC-004, P04-S02-T007-AC-005 | NOT STARTED; no execution or authoring-side sibling update |
| Parent phase and existing PROGRESS.md | Summarize actual task/exit results; do not equate document count with implementation | Exact actual phase gate/procedure/evidence context | NONE RECORDED; update during authorized implementation only |
| Document 37 and affected owning specifications; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirements/AS/task/AC/VERIFY/V/results; resolve genuine contract decision/blocker | BR-021/022/023/025; NFR-005/012/018; AS-004/AS-005/AS-008 scoped support; V31-01/V31-05/V31-06/V31-09/V34-21; exact cross-file associations UNBOUND until recorded | Planned records only; do not invent IDs, source evidence or waive missing acceptance |
| Existing Evidence/README.md and HANDOFF.md | Record sanitized actual procedures/results/limits and exact next ready action | Current real mechanism evidence supports T013/T014. Each normal source still needs actual accepted effects, last-unit/terminal/floor/plan/key/marker integration. | NONE RECORDED; no artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing owner, branch/revision, run or target recorded | Documentation defines future work; no application procedure performed | P04-S02-T007-AC-001, P04-S02-T007-AC-002, P04-S02-T007-AC-003, P04-S02-T007-AC-004, P04-S02-T007-AC-005 | Planned assertions only; no observed runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current real mechanism evidence supports T013/T014. Each normal source still needs actual accepted effects, last-unit/terminal/floor/plan/key/marker integration. | NOT STARTED; no earned runtime capability | P04-S02-T007; BR-021/022/023/025; NFR-005/012/018; AS-004/AS-005/AS-008 scoped support; V31-01/V31-05/V31-06/V31-09/V34-21 | Normal source/public/host and whole-requirement branches remain unqualified as applicable | Execute the next authorized dependency-ready task only after its actual entry capability is established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S02-T008

**Implement protected source-bound operation lookup and safe history**

- [ ] P04-S02-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Complete the exact private read-only lookup/history APIs with current source binding and majority evidence, returning accepted or unresolved without a no-effect oracle or opening public action.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement protected source-bound operation lookup and safe history | Complete the exact private read-only lookup/history APIs with current source binding and majority evidence, returning accepted or unresolved without a no-effect oracle or opening public action. | BR-023/024; NFR-001/002/003/014; AS-005-C03/C04/C07 and AS-010-C01/C06 scoped; V31-13/V31-16 |
| Later or excluded boundary | T011 reads this exact API. Before first real public K form, its normal source task proves accepted lookup/replay/history across actual source/plan progress on this same code. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023/024; NFR-001/002/003/014; AS-005-C03/C04/C07 and AS-010-C01/C06 scoped; V31-13/V31-16 | D30 sections 3/13-14; D31 section 16; D13; S01 T010; P04 section 3.2 | Complete the exact private read-only lookup/history APIs with current source binding and majority evidence, returning accepted or unresolved without a no-effect oracle or opening public action. | P04-S02-T008-AC-001, P04-S02-T008-AC-002, P04-S02-T008-AC-003, P04-S02-T008-AC-004, P04-S02-T008-AC-005 | T011 reads this exact API. Before first real public K form, its normal source task proves accepted lookup/replay/history across actual source/plan progress on this same code. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T002](#p04-s02-t002) | Entry | Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T005](#p04-s02-t005) | Entry | Extend S01's safe coordinator for exact finite source/action adapters, all-or-nothing evidence and named uniqueness handling while preserving replay-before-new-admission ordering. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T006](#p04-s02-t006) | Entry | Complete actual shared-runner instrumentation/qualification for retry labels, finite deadlines and late settlement without relaxing S01 safety or claiming cleanup cancels a possible commit. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| Current task-specific procedure and safe target | Before action | Actual scripts/source/topology/authorization and deterministic oracle; mutable target independently owned | NOT RUN; NONE RECORDED | Establish missing resource/context before that procedure, without requiring its own future PASS to begin | Perform authorized scoped procedure; preserve unknown outcomes before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Inventory-owned operations routes/controller/service/evidence repository and existing history reader | PLANNED/reuse S01 owner | POST /api/v1/operations/lookup and GET /api/v1/operations/:operationId exact DTO/method/header/security | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Canonical purchasing/sales/transfers/counts public source-read interfaces and application read composition | PLANNED/reuse narrow existing readers | Actual authorized source family/identity lookup, no raw collection selection or fake business writer | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| backend/tests/integration/operationLookup.test.ts, operationHistory.test.ts; independent lookup query/DTO tests | PLANNED | Real validation/unresolved/current history and accepted branch at honest evidence layer | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact protected POST lookup body {action:PublicAction, operationKey, sourceId}, no Idempotency-Key; current private session/origin/CSRF required on both plans, never Pro/new-state admission.
2. Resolve actual current-authorized source family/workspace/identity before evidence disclosure; action/key/marker is no access capability. Do not require source still in pre-action state/original revision.
3. Read exact workspace/action/key through bounded primary-majority evidence; composed authority/source/evidence reads share coherent bounded observation, lookup 2s under D30/D31.
4. Matching source returns safe recorded AcceptedOperation; same key bound another source KEY_REUSE/null private context, missing visible acceptance returns unresolved with checkedAt/terminal:false, not404/never-posted.
5. Preserve S01 exact GET OperationHistory, ordinary method/headers/no-store/scoped RESULT_NOT_FOUND; historical accepted status/revision separate from current source.
6. Reject opening.post in public lookup and PublicAction/marker. Authorized own opening history remains valid GET; no public opening create, demo lookup proxy or new browser route.
7. Implement actual source queries, not hardcoded unresolved/empty success. For real valid-source unresolved tests use only explicitly trusted fully coherent nonstock schema/control caller witness, not fake accepted public operation.
8. Prove real majority repository/own opening evidence and exact accepted DTO/source-match branches at declared layer; actual accepted public HTTP lookup/replay after progress/downgrade is qualified by first normal P05+ source before enabling that form.
9. Test direct current/expired/revoked/CSRF/origin/foreign/wrong-family/action/key/method/header/body/duplicate-member/response-limit/read-outage cases and data/control/session no-effect; owner cookie never elevates demo.
10. Run and record each independent acceptance procedure below at its required actual layer; fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T008-AC-001 | Exact lookup/method/security | Actual current source-bound protected POST and existing GET enforce finite body/action/method/header/auth/scope on both plans | AS-010-C01/C06 scoped; D30 section 13 | [P04-S02-T008-VERIFY-001](#p04-s02-t008) |
| P04-S02-T008-AC-002 | Accepted versus unresolved shape | Exact source/key accepted or terminal:false unresolved, KEY_REUSE safe, absence/missing GET/outage never no-effect | AS-005-C03/C07 supporting; D31 section 16 | [P04-S02-T008-VERIFY-002](#p04-s02-t008) |
| P04-S02-T008-AC-003 | Read authority/majority preserved | Correct primary majority/bounded observation and source binding, no stale cache/current new-command gate or writes | V31-13/16; BR-024 | [P04-S02-T008-VERIFY-003](#p04-s02-t008) |
| P04-S02-T008-AC-004 | Opening/demo/public projection safe | PublicAction rejects opening, own opening history safe, no private result/payload/key/digest demo leak | NFR-003/014; D13/D30 | [P04-S02-T008-VERIFY-004](#p04-s02-t008) |
| P04-S02-T008-AC-005 | Proof/current consumer staged | Real current branches implemented/tested honestly; no fake accepted public row or deferred first normal accepted lookup integration | P04-EXIT-017/020; SG-04 | [P04-S02-T008-VERIFY-005](#p04-s02-t008) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S02-T008-VERIFY-001 - Exact lookup/method/security | P04-S02-T008-AC-001; AS-010-C01/C06 scoped; D30 section 13; BR-023/024; NFR-001/002/003/014; AS-005-C03/C04/C07 and AS-010-C01/C06 scoped; V31-13/V31-16 | Real Supertest/replica current/foreign/source witness/CSRF/origin/unknown/header/HEAD/OPTIONS/method cases; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Actual current source-bound protected POST and existing GET enforce finite body/action/method/header/auth/scope on both plans | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T008-VERIFY-002 - Accepted versus unresolved shape | P04-S02-T008-AC-002; AS-005-C03/C07 supporting; D31 section 16; BR-023/024; NFR-001/002/003/014; AS-005-C03/C04/C07 and AS-010-C01/C06 scoped; V31-13/V31-16 | Independent DTO/source/evidence query oracle plus actual real unresolved/read-failure/history paths; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Exact source/key accepted or terminal:false unresolved, KEY_REUSE safe, absence/missing GET/outage never no-effect | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T008-VERIFY-003 - Read authority/majority preserved | P04-S02-T008-AC-003; V31-13/16; BR-024; BR-023/024; NFR-001/002/003/014; AS-005-C03/C04/C07 and AS-010-C01/C06 scoped; V31-13/V31-16 | Actual installed read context/budget/no-effect and current source relationship observations; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Correct primary majority/bounded observation and source binding, no stale cache/current new-command gate or writes | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T008-VERIFY-004 - Opening/demo/public projection safe | P04-S02-T008-AC-004; NFR-003/014; D13/D30; BR-023/024; NFR-001/002/003/014; AS-005-C03/C04/C07 and AS-010-C01/C06 scoped; V31-13/V31-16 | Actual route/public enum/owner-cookie/foreign-canary/history serializer tests; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | PublicAction rejects opening, own opening history safe, no private result/payload/key/digest demo leak | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T008-VERIFY-005 - Proof/current consumer staged | P04-S02-T008-AC-005; P04-EXIT-017/020; SG-04; BR-023/024; NFR-001/002/003/014; AS-005-C03/C04/C07 and AS-010-C01/C06 scoped; V31-13/V31-16 | Actual source/evidence/fixture-layer review and exact receiving public action gate; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Real current branches implemented/tested honestly; no fake accepted public row or deferred first normal accepted lookup integration | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Claim and update actual state/checkbox only after actual required implementation/checks | P04-S02-T008; P04-S02-T008-AC-001, P04-S02-T008-AC-002, P04-S02-T008-AC-003, P04-S02-T008-AC-004, P04-S02-T008-AC-005 | NOT STARTED; no execution or authoring-side sibling update |
| Parent phase and existing PROGRESS.md | Summarize actual task/exit results; do not equate document count with implementation | Exact actual phase gate/procedure/evidence context | NONE RECORDED; update during authorized implementation only |
| Document 37 and affected owning specifications; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirements/AS/task/AC/VERIFY/V/results; resolve genuine contract decision/blocker | BR-023/024; NFR-001/002/003/014; AS-005-C03/C04/C07 and AS-010-C01/C06 scoped; V31-13/V31-16; exact cross-file associations UNBOUND until recorded | Planned records only; do not invent IDs, source evidence or waive missing acceptance |
| Existing Evidence/README.md and HANDOFF.md | Record sanitized actual procedures/results/limits and exact next ready action | T011 reads this exact API. Before first real public K form, its normal source task proves accepted lookup/replay/history across actual source/plan progress on this same code. | NONE RECORDED; no artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing owner, branch/revision, run or target recorded | Documentation defines future work; no application procedure performed | P04-S02-T008-AC-001, P04-S02-T008-AC-002, P04-S02-T008-AC-003, P04-S02-T008-AC-004, P04-S02-T008-AC-005 | Planned assertions only; no observed runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T011 reads this exact API. Before first real public K form, its normal source task proves accepted lookup/replay/history across actual source/plan progress on this same code. | NOT STARTED; no earned runtime capability | P04-S02-T008; BR-023/024; NFR-001/002/003/014; AS-005-C03/C04/C07 and AS-010-C01/C06 scoped; V31-13/V31-16 | Normal source/public/host and whole-requirement branches remain unqualified as applicable | Execute the next authorized dependency-ready task only after its actual entry capability is established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S02-T009

**Implement exact bounded minimal marker storage and scope retirement**

- [ ] P04-S02-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Provide one validated tab-scoped minimal marker adapter that blocks unsafe new dispatch, preserves hidden unresolved identities and never persists business payload or acts as authorization.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement exact bounded minimal marker storage and scope retirement | Provide one validated tab-scoped minimal marker adapter that blocks unsafe new dispatch, preserves hidden unresolved identities and never persists business payload or acts as authorization. | BR-023; NFR-003/008/014; AS-005-C06/C08 and AS-010-C05/C06; V31-16/V34-19 |
| Later or excluded boundary | T010/T011 consume one adapter. Actual normal form must prove marker-before-network and exact source/API/result binding before first public K dispatch. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023; NFR-003/008/014; AS-005-C06/C08 and AS-010-C05/C06; V31-16/V34-19 | D07 sections 3/10/12; D13 marker/privacy; D30 section 13; D31 section 16.3 | Provide one validated tab-scoped minimal marker adapter that blocks unsafe new dispatch, preserves hidden unresolved identities and never persists business payload or acts as authorization. | P04-S02-T009-AC-001, P04-S02-T009-AC-002, P04-S02-T009-AC-003, P04-S02-T009-AC-004, P04-S02-T009-AC-005 | T010/T011 consume one adapter. Actual normal form must prove marker-before-network and exact source/API/result binding before first public K dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T002](#p04-s02-t002) | Entry | Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| Current task-specific procedure and safe target | Before action | Actual scripts/source/topology/authorization and deterministic oracle; mutable target independently owned | NOT RUN; NONE RECORDED | Establish missing resource/context before that procedure, without requiring its own future PASS to begin | Perform authorized scoped procedure; preserve unknown outcomes before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/lib/api/ existing operation marker adapter and exact shared marker schema/export owner | PLANNED/reuse existing P02/S01 lifecycle | stockroom.operations.v1 exact validated fields/bounds and trusted current scope input | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Actual access/provider retirement boundary and component storage feedback integration | PLANNED/reuse canonical providers | Matching current principal/workspace only, minimal original marker retention and safe update/removal | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| frontend/tests/operations/operationMarkers.test.ts; actual isolated browser storage tests | PLANNED | Independent raw bytes/key/value/scope/quota/version/corruption/no-payload oracle | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact version1 marker fields principalId/workspaceId/PublicAction/sourceId/operationKey/submittedAt/nullable operationId in sessionStorage key stockroom.operations.v1; no new business/seed ledger.
2. Validate untrusted parsed container/entries/closed fields/IDs/UUID/action/time/version/UTF-8 size under owning contract. Maximum 20 unresolved per tab and 2 KiB per marker; no silent oldest/other-scope eviction.
3. Resolve current server access before showing/reconciling matching markers; demo never enumerates or operates private markers. Stored principal/key is not proof of authority.
4. Persist/validate minimal marker before required new K dispatch. Quota/full/unavailable/corrupt/unsupported storage failure blocks new required dispatch with useful reachable feedback, never memory-only fallback/automatic queue.
5. Storage trouble must not block safe existing-result/source/history inspection. Preserve separate original in-memory intent only in active authorized lifetime; never persist quantities/reasons/addresses/prices/DTOs/session/CSRF/digest.
6. On logout/demo/principal/workspace/epoch retirement clear ordinary forms/query/token state and hide original unresolved markers, not globally erase or expose them to new context.
7. Update/retire only exact matching marker on known acceptance or actual supported resolution; no age/timer/absent lookup/later failed attempt clearing original unknown. Late old reply may settle only its matching minimal identity without new-scope DTO/toast.
8. Test empty/19/20/21 boundary,2 KiB UTF-8/adjacent size, blocked APIs/corrupt values/version/unknown keys/forged scope/action/opening, duplicate identity and current versus hidden contexts independently.
9. No cross-tab lock/cross-device payload recovery guarantee, backup store, auth hints or browser mutation persistence is added.
10. Run and record each independent acceptance procedure below at its required actual layer; fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T009-AC-001 | Exact stored shape/bounds | Only closed minimal PublicAction record, exact key and 20/2 KiB UTF-8 boundaries, no raw data/token/digest | AS-005-C06; D30 section 13 | [P04-S02-T009-VERIFY-001](#p04-s02-t009) |
| P04-S02-T009-AC-002 | Storage fails/new dispatch blocked | Full/corrupt/unavailable/version failure prevents required new dispatch, does not prevent safe read inspection | V31-16; D07 section 10 | [P04-S02-T009-VERIFY-002](#p04-s02-t009) |
| P04-S02-T009-AC-003 | Current access scoped | Only resolved matching principal/workspace sees/reconciles; demo/foreign/forged marker cannot authorize/read/mutate | AS-010-C06; NFR-003 | [P04-S02-T009-VERIFY-003](#p04-s02-t009) |
| P04-S02-T009-AC-004 | Retirement/resolution exact | Hidden unresolved original marker retained across retirement; only matching known outcome settles, no timer/absence/later-error eviction | AS-010-C05; AS-005-C07 | [P04-S02-T009-VERIFY-004](#p04-s02-t009) |
| P04-S02-T009-AC-005 | Persistence/claims bounded | No payload/QueryClient/offline queue/extra ledger/cross-tab lock or opening marker | NFR-008/014; D07/D13 | [P04-S02-T009-VERIFY-005](#p04-s02-t009) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S02-T009-VERIFY-001 - Exact stored shape/bounds | P04-S02-T009-AC-001; AS-005-C06; D30 section 13; BR-023; NFR-003/008/014; AS-005-C06/C08 and AS-010-C05/C06; V31-16/V34-19 | Independent literal storage bytes/shape/max-adjacent/Unicode/canary assertions; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Only closed minimal PublicAction record, exact key and 20/2 KiB UTF-8 boundaries, no raw data/token/digest | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T009-VERIFY-002 - Storage fails/new dispatch blocked | P04-S02-T009-AC-002; V31-16; D07 section 10; BR-023; NFR-003/008/014; AS-005-C06/C08 and AS-010-C05/C06; V31-16/V34-19 | Actual browser quota/throw/parse seams and no-network dispatch-count oracle; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Full/corrupt/unavailable/version failure prevents required new dispatch, does not prevent safe read inspection | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T009-VERIFY-003 - Current access scoped | P04-S02-T009-AC-003; AS-010-C06; NFR-003; BR-023; NFR-003/008/014; AS-005-C06/C08 and AS-010-C05/C06; V31-16/V34-19 | Actual provider/browser transition plus independent marker-forgery/access vectors; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Only resolved matching principal/workspace sees/reconciles; demo/foreign/forged marker cannot authorize/read/mutate | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T009-VERIFY-004 - Retirement/resolution exact | P04-S02-T009-AC-004; AS-010-C05; AS-005-C07; BR-023; NFR-003/008/014; AS-005-C06/C08 and AS-010-C05/C06; V31-16/V34-19 | Actual reload/logout/demo/relogin/late callback and exact raw marker/client state comparison; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Hidden unresolved original marker retained across retirement; only matching known outcome settles, no timer/absence/later-error eviction | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T009-VERIFY-005 - Persistence/claims bounded | P04-S02-T009-AC-005; NFR-008/014; D07/D13; BR-023; NFR-003/008/014; AS-005-C06/C08 and AS-010-C05/C06; V31-16/V34-19 | Actual source/bundle/storage/log inspection and full forbidden-field canaries; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | No payload/QueryClient/offline queue/extra ledger/cross-tab lock or opening marker | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Claim and update actual state/checkbox only after actual required implementation/checks | P04-S02-T009; P04-S02-T009-AC-001, P04-S02-T009-AC-002, P04-S02-T009-AC-003, P04-S02-T009-AC-004, P04-S02-T009-AC-005 | NOT STARTED; no execution or authoring-side sibling update |
| Parent phase and existing PROGRESS.md | Summarize actual task/exit results; do not equate document count with implementation | Exact actual phase gate/procedure/evidence context | NONE RECORDED; update during authorized implementation only |
| Document 37 and affected owning specifications; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirements/AS/task/AC/VERIFY/V/results; resolve genuine contract decision/blocker | BR-023; NFR-003/008/014; AS-005-C06/C08 and AS-010-C05/C06; V31-16/V34-19; exact cross-file associations UNBOUND until recorded | Planned records only; do not invent IDs, source evidence or waive missing acceptance |
| Existing Evidence/README.md and HANDOFF.md | Record sanitized actual procedures/results/limits and exact next ready action | T010/T011 consume one adapter. Actual normal form must prove marker-before-network and exact source/API/result binding before first public K dispatch. | NONE RECORDED; no artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing owner, branch/revision, run or target recorded | Documentation defines future work; no application procedure performed | P04-S02-T009-AC-001, P04-S02-T009-AC-002, P04-S02-T009-AC-003, P04-S02-T009-AC-004, P04-S02-T009-AC-005 | Planned assertions only; no observed runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T010/T011 consume one adapter. Actual normal form must prove marker-before-network and exact source/API/result binding before first public K dispatch. | NOT STARTED; no earned runtime capability | P04-S02-T009; BR-023; NFR-003/008/014; AS-005-C06/C08 and AS-010-C05/C06; V31-16/V34-19 | Normal source/public/host and whole-requirement branches remain unqualified as applicable | Execute the next authorized dependency-ready task only after its actual entry capability is established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S02-T010

**Implement frozen command dispatch and route-lived outcome coordination**

- [ ] P04-S02-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Provide the shared public K submission boundary with original frozen intent, pre-dispatch marker, no mutation queue and outcome ownership above route/dialog lifetimes.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement frozen command dispatch and route-lived outcome coordination | Provide the shared public K submission boundary with original frozen intent, pre-dispatch marker, no mutation queue and outcome ownership above route/dialog lifetimes. | BR-023; NFR-007/008/014; AS-005-C02/C05/C07/C08; AS-017-C07/C08; V31-16 |
| Later or excluded boundary | T011/T012 use this same owner. P05+ real source hooks must wire closed route/body/marker/result/query callbacks and qualify actual public action before dispatch. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023; NFR-007/008/014; AS-005-C02/C05/C07/C08; AS-017-C07/C08; V31-16 | D07 sections 5/7-10/12; D27 section 10; D28 section 13; D30/D31 recovery | Provide the shared public K submission boundary with original frozen intent, pre-dispatch marker, no mutation queue and outcome ownership above route/dialog lifetimes. | P04-S02-T010-AC-001, P04-S02-T010-AC-002, P04-S02-T010-AC-003, P04-S02-T010-AC-004, P04-S02-T010-AC-005 | T011/T012 use this same owner. P05+ real source hooks must wire closed route/body/marker/result/query callbacks and qualify actual public action before dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T005](#p04-s02-t005) | Entry | Extend S01's safe coordinator for exact finite source/action adapters, all-or-nothing evidence and named uniqueness handling while preserving replay-before-new-admission ordering. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T006](#p04-s02-t006) | Entry | Complete actual shared-runner instrumentation/qualification for retry labels, finite deadlines and late settlement without relaxing S01 safety or claiming cleanup cancels a possible commit. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T009](#p04-s02-t009) | Entry | Provide one validated tab-scoped minimal marker adapter that blocks unsafe new dispatch, preserves hidden unresolved identities and never persists business payload or acts as authorization. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| Current task-specific procedure and safe target | Before action | Actual scripts/source/topology/authorization and deterministic oracle; mutable target independently owned | NOT RUN; NONE RECORDED | Establish missing resource/context before that procedure, without requiring its own future PASS to begin | Perform authorized scoped procedure; preserve unknown outcomes before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/lib/api/ existing operation coordinator/transport hooks and app/providers/ owner | PLANNED/reuse actual P02 provider/transport | Explicit frozen input/key/source/scope/epoch, per-target duplicate guard and outcome reducer | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Actual feature API adapter interface/query invalidation composition and shared outcome binding | PLANNED typed callbacks | Closed public routes/inputs, domain hooks own source/query responsibilities; no generic arbitrary URL or action execution | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| frontend/tests/operations/operationDispatch.test.ts, operationOutcomes.test.ts | PLANNED | Independent request/payload/state/storage/network/lifetime oracle and controlled transport composition | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact closed PublicAction dispatch adapter; source feature supplies validated complete reviewed input and current source context through typed existing transport, no raw arbitrary route/actor/workspace authority.
2. Freeze deep immutable meaningful body/key/source/current captured principal/workspace/epoch before dispatch; original payload remains in memory only, mutable forms/refetch cannot alter it.
3. Require T009 marker persistence/validation before Fetch; locally known offline before Fetch is not-sent, but navigator.onLine/error/abort after possible dispatch never proves rollback.
4. Configure TanStack mutation retry:false/networkMode:always with pre-dispatch connectivity guard, no persistence/resume/offline reconnect or serialization scope queue. Per-target/action guard rejects second local intent instead of retaining it.
5. Track editing/reviewing/submitting/accepted/rejected/unknown/reconciling independently from source lifecycle and read refresh; route/dialog close or abort does not cancel possible server commit.
6. Validate complete exact successful accepted response and matching scope/action/source/result, record acceptance before invalidation/refetch and retire matching unresolved identity safely.
7. A partial action summary never overwrites complete/newer current source DTO with historical status/revision; refresh current source separately using captured scope and actual implemented feature key factories.
8. Decode exact attemptOutcome versus original intent state. Definite current failure may reject that new attempt only where causally valid; later401/403/422/stale/rolledBack cannot clear an earlier unknown.
9. Timeout/transport/response decode/generic post-dispatch error preserves frozen identity/marker and blocks fresh duplicate; optional diagnostic/refetch failure cannot undo known acceptance.
10. Test controlled valid PublicAction transport through actual provider/storage/query composition, including response/order/unmount/epoch/current error cases; no production test action/opening form or claim normal accepted HTTP business flow.
11. Run and record each independent acceptance procedure below at its required actual layer; fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T010-AC-001 | Freeze/marker/send ordered | Exact original body/key/source scope immutable, valid minimal marker before actual controlled network call, no dispatch on required storage failure | AS-005-C06/C08; SG-04 | [P04-S02-T010-VERIFY-001](#p04-s02-t010) |
| P04-S02-T010-AC-002 | Duplicate/offline queue absent | One local target/action in flight, second rejected/no queued/resumed/reconnect mutation; known local not-sent differs unknown dispatch | NFR-008; D07 section 5 | [P04-S02-T010-VERIFY-002](#p04-s02-t010) |
| P04-S02-T010-AC-003 | Outcome/refresh separated | Valid known acceptance recorded before refresh; failed refresh separate, historical summary not current full DTO | AS-005-C05; D07 section 9 | [P04-S02-T010-VERIFY-003](#p04-s02-t010) |
| P04-S02-T010-AC-004 | Attempt versus original unknown | Later security/schema/stale/rollback response or decode/abort cannot falsely settle original intent; no new key/rebuilt body | AS-005-C02/C07; D30 section 14 | [P04-S02-T010-VERIFY-004](#p04-s02-t010) |
| P04-S02-T010-AC-005 | Route/access owner survives safely | Close view/unmount does not lose outcome or allow old callback to repopulate newer scope; no persistent payload | AS-010-C05; AS-017-C08; NFR-014 | [P04-S02-T010-VERIFY-005](#p04-s02-t010) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S02-T010-VERIFY-001 - Freeze/marker/send ordered | P04-S02-T010-AC-001; AS-005-C06/C08; SG-04; BR-023; NFR-007/008/014; AS-005-C02/C05/C07/C08; AS-017-C07/C08; V31-16 | Independent mutation-after-freeze/marker-write-order/request-count and raw-body oracle; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Exact original body/key/source scope immutable, valid minimal marker before actual controlled network call, no dispatch on required storage failure | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T010-VERIFY-002 - Duplicate/offline queue absent | P04-S02-T010-AC-002; NFR-008; D07 section 5; BR-023; NFR-007/008/014; AS-005-C02/C05/C07/C08; AS-017-C07/C08; V31-16 | Actual query/provider network-mode/connectivity/unmount/pending controlled transport cases; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | One local target/action in flight, second rejected/no queued/resumed/reconnect mutation; known local not-sent differs unknown dispatch | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T010-VERIFY-003 - Outcome/refresh separated | P04-S02-T010-AC-003; AS-005-C05; D07 section 9; BR-023; NFR-007/008/014; AS-005-C02/C05/C07/C08; AS-017-C07/C08; V31-16 | Independent accepted response and deliberately failing/delayed source refetch/cache revision cases; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Valid known acceptance recorded before refresh; failed refresh separate, historical summary not current full DTO | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T010-VERIFY-004 - Attempt versus original unknown | P04-S02-T010-AC-004; AS-005-C02/C07; D30 section 14; BR-023; NFR-007/008/014; AS-005-C02/C05/C07/C08; AS-017-C07/C08; V31-16 | Independent ordered prior-unknown/later-attempt reducer and controlled response-loss vectors; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Later security/schema/stale/rollback response or decode/abort cannot falsely settle original intent; no new key/rebuilt body | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T010-VERIFY-005 - Route/access owner survives safely | P04-S02-T010-AC-005; AS-010-C05; AS-017-C08; NFR-014; BR-023; NFR-007/008/014; AS-005-C02/C05/C07/C08; AS-017-C07/C08; V31-16 | Actual provider/route/epoch/cache/toast/navigation/storage observations; component layer labeled; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Close view/unmount does not lose outcome or allow old callback to repopulate newer scope; no persistent payload | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Claim and update actual state/checkbox only after actual required implementation/checks | P04-S02-T010; P04-S02-T010-AC-001, P04-S02-T010-AC-002, P04-S02-T010-AC-003, P04-S02-T010-AC-004, P04-S02-T010-AC-005 | NOT STARTED; no execution or authoring-side sibling update |
| Parent phase and existing PROGRESS.md | Summarize actual task/exit results; do not equate document count with implementation | Exact actual phase gate/procedure/evidence context | NONE RECORDED; update during authorized implementation only |
| Document 37 and affected owning specifications; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirements/AS/task/AC/VERIFY/V/results; resolve genuine contract decision/blocker | BR-023; NFR-007/008/014; AS-005-C02/C05/C07/C08; AS-017-C07/C08; V31-16; exact cross-file associations UNBOUND until recorded | Planned records only; do not invent IDs, source evidence or waive missing acceptance |
| Existing Evidence/README.md and HANDOFF.md | Record sanitized actual procedures/results/limits and exact next ready action | T011/T012 use this same owner. P05+ real source hooks must wire closed route/body/marker/result/query callbacks and qualify actual public action before dispatch. | NONE RECORDED; no artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing owner, branch/revision, run or target recorded | Documentation defines future work; no application procedure performed | P04-S02-T010-AC-001, P04-S02-T010-AC-002, P04-S02-T010-AC-003, P04-S02-T010-AC-004, P04-S02-T010-AC-005 | Planned assertions only; no observed runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T011/T012 use this same owner. P05+ real source hooks must wire closed route/body/marker/result/query callbacks and qualify actual public action before dispatch. | NOT STARTED; no earned runtime capability | P04-S02-T010; BR-023; NFR-007/008/014; AS-005-C02/C05/C07/C08; AS-017-C07/C08; V31-16 | Normal source/public/host and whole-requirement branches remain unqualified as applicable | Execute the next authorized dependency-ready task only after its actual entry capability is established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S02-T011

**Implement bounded read-only recovery, explicit replay and payload-loss behavior**

- [ ] P04-S02-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Reconcile original submitted identity through exact authorized read-only lookup and safe explicit replay, preserving unresolved status when evidence/payload/access is insufficient.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement bounded read-only recovery, explicit replay and payload-loss behavior | Reconcile original submitted identity through exact authorized read-only lookup and safe explicit replay, preserving unresolved status when evidence/payload/access is insufficient. | BR-023; NFR-003/007/008; AS-005-C02/C04/C05/C06/C07/C08; AS-010-C05/C06; V31-16/V34-19 |
| Later or excluded boundary | T012 exposes truthful shared recovery UX. First normal public K consumer must prove actual accepted lookup/replay after real source progress on this same pipeline. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023; NFR-003/007/008; AS-005-C02/C04/C05/C06/C07/C08; AS-010-C05/C06; V31-16/V34-19 | D07 section 10; D13; D30 sections 13-14; D31 section 16; D36 R36-02 | Reconcile original submitted identity through exact authorized read-only lookup and safe explicit replay, preserving unresolved status when evidence/payload/access is insufficient. | P04-S02-T011-AC-001, P04-S02-T011-AC-002, P04-S02-T011-AC-003, P04-S02-T011-AC-004, P04-S02-T011-AC-005 | T012 exposes truthful shared recovery UX. First normal public K consumer must prove actual accepted lookup/replay after real source progress on this same pipeline. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T008](#p04-s02-t008) | Entry | Complete the exact private read-only lookup/history APIs with current source binding and majority evidence, returning accepted or unresolved without a no-effect oracle or opening public action. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T009](#p04-s02-t009) | Entry | Provide one validated tab-scoped minimal marker adapter that blocks unsafe new dispatch, preserves hidden unresolved identities and never persists business payload or acts as authorization. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T010](#p04-s02-t010) | Entry | Provide the shared public K submission boundary with original frozen intent, pre-dispatch marker, no mutation queue and outcome ownership above route/dialog lifetimes. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| Current task-specific procedure and safe target | Before action | Actual scripts/source/topology/authorization and deterministic oracle; mutable target independently owned | NOT RUN; NONE RECORDED | Establish missing resource/context before that procedure, without requiring its own future PASS to begin | Perform authorized scoped procedure; preserve unknown outcomes before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Existing frontend operation coordinator recovery scheduler/lookup client and feature result/source adapter | PLANNED same owner as T010 | Exact bounded inspections/Retry-After/original identity/current source separation | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Existing access/query/outcome provider and safe operator/source-history guidance | PLANNED | Reload/relogin/demo/payload loss/late replies and explicit permitted replay callbacks | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| frontend/tests/operations/operationRecovery.test.ts; tests/e2e/operationRecoveryComposition.spec.ts | PLANNED | Actual lookup security/unresolved plus labeled controlled accepted transport/browser composition | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use exact T008 protected lookup body from validated matching marker/current authorized scope; keys never in URL or ordinary logs and marker grants no access.
2. Schedule at most 4 automatic read-only inspections after 1/2/4/8 seconds, respect Retry-After, stop on accepted/current access denial/unavailability; exhaustion remains unresolved and deliberate recheck is a new bounded read sequence.
3. Do not multiply lookup attempts through generic Query retries or reconnect handlers; declared recovery inspection bound controls actual requests, no automatic POST mutation/replay.
4. Matching accepted result settles original identity once, safely retires exact marker and preserves recorded accepted status separately from fresh current source/history.
5. KEY_REUSE/read404/absence/stale/auth/CSRF/rate/unavailable or generic failure never proves original no-effect. Later current-attempt denial cannot clear original unknown or cause new-key intent.
6. Explicit same-key replay only while exact original complete in-memory frozen body/key/source survives and action allows it, with current security revalidation; no current-form/source reconstruction or expectedRevision rebase.
7. After reload/payload loss only minimal marker/current authorized result/source/history/operator investigation remains; replay disabled with reachable explanation, not regenerated payload.
8. Retire/hide private data/forms/tokens and guard every delayed lookup/accepted/cache/toast/navigation against originating epoch; original-scope minimal resolution can occur without leaking old DTO into new scope.
9. Persistent uncertainty exposes safe source/history/read refresh guidance under D36, never force-unlock/time-based no-effect/repair/another physical handling cycle.
10. Test exact request counts/timing/Retry-After/accepted/outage/current scope/payload-loss branches through actual available lookup/unresolved paths plus clearly labeled controlled accepted/replay transport; full real public accepted integration later.
11. Run and record each independent acceptance procedure below at its required actual layer; fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T011-AC-001 | Bounded inspection scheduled | Exact maximum 4 read-only lookup sequence/delays/Retry-After/stop/recheck, no hidden Query retry multiplier or mutation | D30 section 13; V31-16 | [P04-S02-T011-VERIFY-001](#p04-s02-t011) |
| P04-S02-T011-AC-002 | Accepted/current results separate | Matching original accepted identity retires only its marker once, historical result never rolls newer source back; refresh failure stays separate | AS-005-C04/C05 | [P04-S02-T011-VERIFY-002](#p04-s02-t011) |
| P04-S02-T011-AC-003 | Inconclusive/later failure retained | No result/error/exhaustion/later attempt establishes original no-effect or permits new-key duplicate | AS-005-C02/C07; D31 section 16.2 | [P04-S02-T011-VERIFY-003](#p04-s02-t011) |
| P04-S02-T011-AC-004 | Replay/payload-loss boundary | Only explicit original in-memory same-key replay, current security; reload missing body permits reads only | AS-005-C06/C08; BR-023 | [P04-S02-T011-VERIFY-004](#p04-s02-t011) |
| P04-S02-T011-AC-005 | Access/lifetime/privacy safe | No retired private result/toast/nav/marker enumeration, uncertainty guidance no physical repeat/force unlock | AS-010-C05/C06; D36 | [P04-S02-T011-VERIFY-005](#p04-s02-t011) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S02-T011-VERIFY-001 - Bounded inspection scheduled | P04-S02-T011-AC-001; D30 section 13; V31-16; BR-023; NFR-003/007/008; AS-005-C02/C04/C05/C06/C07/C08; AS-010-C05/C06; V31-16/V34-19 | Independent clock/request-count/method/retry-header/read-network corpus plus actual current API; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Exact maximum 4 read-only lookup sequence/delays/Retry-After/stop/recheck, no hidden Query retry multiplier or mutation | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T011-VERIFY-002 - Accepted/current results separate | P04-S02-T011-AC-002; AS-005-C04/C05; BR-023; NFR-003/007/008; AS-005-C02/C04/C05/C06/C07/C08; AS-010-C05/C06; V31-16/V34-19 | Controlled accepted DTO/order/cache/current-source oracle with actual evidence/history read regressions; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Matching original accepted identity retires only its marker once, historical result never rolls newer source back; refresh failure stays separate | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T011-VERIFY-003 - Inconclusive/later failure retained | P04-S02-T011-AC-003; AS-005-C02/C07; D31 section 16.2; BR-023; NFR-003/007/008; AS-005-C02/C04/C05/C06/C07/C08; AS-010-C05/C06; V31-16/V34-19 | Independent unresolved/auth/403/422/stale/404/outage/rate/prior-unknown sequence; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | No result/error/exhaustion/later attempt establishes original no-effect or permits new-key duplicate | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T011-VERIFY-004 - Replay/payload-loss boundary | P04-S02-T011-AC-004; AS-005-C06/C08; BR-023; BR-023; NFR-003/007/008; AS-005-C02/C04/C05/C06/C07/C08; AS-010-C05/C06; V31-16/V34-19 | Actual browser reload/memory loss/marker plus controlled explicit replay/frozen body/request oracle; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Only explicit original in-memory same-key replay, current security; reload missing body permits reads only | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T011-VERIFY-005 - Access/lifetime/privacy safe | P04-S02-T011-AC-005; AS-010-C05/C06; D36; BR-023; NFR-003/007/008; AS-005-C02/C04/C05/C06/C07/C08; AS-010-C05/C06; V31-16/V34-19 | Actual access/epoch/delay/unmount/relogin/demo and safe UI/storage observations; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | No retired private result/toast/nav/marker enumeration, uncertainty guidance no physical repeat/force unlock | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Claim and update actual state/checkbox only after actual required implementation/checks | P04-S02-T011; P04-S02-T011-AC-001, P04-S02-T011-AC-002, P04-S02-T011-AC-003, P04-S02-T011-AC-004, P04-S02-T011-AC-005 | NOT STARTED; no execution or authoring-side sibling update |
| Parent phase and existing PROGRESS.md | Summarize actual task/exit results; do not equate document count with implementation | Exact actual phase gate/procedure/evidence context | NONE RECORDED; update during authorized implementation only |
| Document 37 and affected owning specifications; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirements/AS/task/AC/VERIFY/V/results; resolve genuine contract decision/blocker | BR-023; NFR-003/007/008; AS-005-C02/C04/C05/C06/C07/C08; AS-010-C05/C06; V31-16/V34-19; exact cross-file associations UNBOUND until recorded | Planned records only; do not invent IDs, source evidence or waive missing acceptance |
| Existing Evidence/README.md and HANDOFF.md | Record sanitized actual procedures/results/limits and exact next ready action | T012 exposes truthful shared recovery UX. First normal public K consumer must prove actual accepted lookup/replay after real source progress on this same pipeline. | NONE RECORDED; no artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing owner, branch/revision, run or target recorded | Documentation defines future work; no application procedure performed | P04-S02-T011-AC-001, P04-S02-T011-AC-002, P04-S02-T011-AC-003, P04-S02-T011-AC-004, P04-S02-T011-AC-005 | Planned assertions only; no observed runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T012 exposes truthful shared recovery UX. First normal public K consumer must prove actual accepted lookup/replay after real source progress on this same pipeline. | NOT STARTED; no earned runtime capability | P04-S02-T011; BR-023; NFR-003/007/008; AS-005-C02/C04/C05/C06/C07/C08; AS-010-C05/C06; V31-16/V34-19 | Normal source/public/host and whole-requirement branches remain unqualified as applicable | Execute the next authorized dependency-ready task only after its actual entry capability is established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S02-T012

**Integrate accessible shared outcomes and existing private read consumers**

- [ ] P04-S02-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Connect typed outcome/recovery presentation to shared providers and actual existing safe history/read views without inventing a public business action or operations page.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Integrate accessible shared outcomes and existing private read consumers | Connect typed outcome/recovery presentation to shared providers and actual existing safe history/read views without inventing a public business action or operations page. | NFR-006/007/008/014; AS-005-C05/C06; AS-017-C07/C08/C09/C10; V31-16/V34-19 |
| Later or excluded boundary | T013 qualifies shared accessibility/lifetime/privacy; normal P05+ forms reuse this panel with real complete source/API/marker integration before first dispatch. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006/007/008/014; AS-005-C05/C06; AS-017-C07/C08/C09/C10; V31-16/V34-19 | D07/D13; D26/D27 section 10; D28 sections 9/13; P04 section 3.2 | Connect typed outcome/recovery presentation to shared providers and actual existing safe history/read views without inventing a public business action or operations page. | P04-S02-T012-AC-001, P04-S02-T012-AC-002, P04-S02-T012-AC-003, P04-S02-T012-AC-004 | T013 qualifies shared accessibility/lifetime/privacy; normal P05+ forms reuse this panel with real complete source/API/marker integration before first dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T010](#p04-s02-t010) | Entry | Provide the shared public K submission boundary with original frozen intent, pre-dispatch marker, no mutation queue and outcome ownership above route/dialog lifetimes. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T011](#p04-s02-t011) | Entry | Reconcile original submitted identity through exact authorized read-only lookup and safe explicit replay, preserving unresolved status when evidence/payload/access is insufficient. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| Current task-specific procedure and safe target | Before action | Actual scripts/source/topology/authorization and deterministic oracle; mutable target independently owned | NOT RUN; NONE RECORDED | Establish missing resource/context before that procedure, without requiring its own future PASS to begin | Perform authorized scoped procedure; preserve unknown outcomes before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/components/feedback/OperationOutcomePanel.tsx and existing typed dialog/notice/error/status primitives | PLANNED/reuse P02/S01 component | Accessible editing/submitting/accepted/rejected/unknown/reconciling plus independent refresh and safe callbacks | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Existing operation provider/hook bindings and real inventory/movement/source-history components | PLANNED | Actual safe own-history/read acceptance/refresh use, no new opening or generic recovery route | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| frontend/tests/operations/OperationOutcomePanel.test.tsx; test-only OperationRecoveryHarness.tsx and isolated browser/AT procedure | PLANNED under tests only | Controlled PublicAction fixture layer and actual current private read UI evidence distinguished | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reuse semantic tokens/primitives and typed callbacks, not component-owned fetch/storage/business logic; operation owner remains above route/dialog.
2. Render explicit submitting/accepted/rejected/unknown/reconciling and separate read refresh warning with safe source/result links and persistent guidance, not toast-only feedback.
3. Keep reachable Close view/Escape request/back paths explaining commit may continue, no infinite focus/network prison; distinguish close from business cancel.
4. Require exact replay availability/lookup/payload-loss/current access states from coordinator; no arbitrary action URL/key/payload in DOM/links or hidden enabled replay.
5. Preserve focus/labels/live-region/error summaries and announce state once; polling must not repeatedly steal focus or duplicate toast/panel announcements.
6. Wire actual own opening/history/current read consumers without invoking opening PublicAction lookup/marker, no /app/operations,/app/opening or production test endpoint.
7. Use test-only controlled component composition to exercise pending/unknown/replay/lost-payload states with validated PublicAction transport seams. Label it shared UX proof, not normal source/API posting.
8. Qualify actual keyboard/NVDA+Edge/close/error/link/long-text/reflow/motion/forced-color states; required current lane unavailable remains open and native/device extension not inferred.
9. Run and record each independent acceptance procedure below at its required actual layer; fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T012-AC-001 | Outcome/refresh rendered | Typed persistent statuses/callbacks and separate accepted-refresh warning, safe recorded/current links, no toast-only loss | AS-005-C05; AS-017-C07 | [P04-S02-T012-VERIFY-001](#p04-s02-t012) |
| P04-S02-T012-AC-002 | Close/focus/announcement usable | Reachable Close view/Escape and correct focus/live status/error/reflow behavior during pending/unknown | AS-017-C08/C09/C10; D27 | [P04-S02-T012-VERIFY-002](#p04-s02-t012) |
| P04-S02-T012-AC-003 | Forbidden action/payload absent | No opening public lookup/marker/new route/test action or raw key/private payload; replay only allowed exact memory context | NFR-014; P04 section 3.2 | [P04-S02-T012-VERIFY-003](#p04-s02-t012) |
| P04-S02-T012-AC-004 | Composition/business boundary honest | Actual current history/read placement works, future source-specific K hook/form integration still required before dispatch | SG-04; P04-EXIT-018/020 | [P04-S02-T012-VERIFY-004](#p04-s02-t012) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S02-T012-VERIFY-001 - Outcome/refresh rendered | P04-S02-T012-AC-001; AS-005-C05; AS-017-C07; NFR-006/007/008/014; AS-005-C05/C06; AS-017-C07/C08/C09/C10; V31-16/V34-19 | Actual component/private history views and independent status/refresh/DOM/request assertions; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Typed persistent statuses/callbacks and separate accepted-refresh warning, safe recorded/current links, no toast-only loss | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T012-VERIFY-002 - Close/focus/announcement usable | P04-S02-T012-AC-002; AS-017-C08/C09/C10; D27; NFR-006/007/008/014; AS-005-C05/C06; AS-017-C07/C08/C09/C10; V31-16/V34-19 | Real keyboard/NVDA/browser/manual observations, controlled harness layer labeled; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Reachable Close view/Escape and correct focus/live status/error/reflow behavior during pending/unknown | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T012-VERIFY-003 - Forbidden action/payload absent | P04-S02-T012-AC-003; NFR-014; P04 section 3.2; NFR-006/007/008/014; AS-005-C05/C06; AS-017-C07/C08/C09/C10; V31-16/V34-19 | Actual route/bundle/DOM/link/storage/callback review and forbidden branch tests; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | No opening public lookup/marker/new route/test action or raw key/private payload; replay only allowed exact memory context | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T012-VERIFY-004 - Composition/business boundary honest | P04-S02-T012-AC-004; SG-04; P04-EXIT-018/020; NFR-006/007/008/014; AS-005-C05/C06; AS-017-C07/C08/C09/C10; V31-16/V34-19 | Actual component/provider/source/consumer map; no controlled fixture as accepted public workflow; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Actual current history/read placement works, future source-specific K hook/form integration still required before dispatch | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Claim and update actual state/checkbox only after actual required implementation/checks | P04-S02-T012; P04-S02-T012-AC-001, P04-S02-T012-AC-002, P04-S02-T012-AC-003, P04-S02-T012-AC-004 | NOT STARTED; no execution or authoring-side sibling update |
| Parent phase and existing PROGRESS.md | Summarize actual task/exit results; do not equate document count with implementation | Exact actual phase gate/procedure/evidence context | NONE RECORDED; update during authorized implementation only |
| Document 37 and affected owning specifications; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirements/AS/task/AC/VERIFY/V/results; resolve genuine contract decision/blocker | NFR-006/007/008/014; AS-005-C05/C06; AS-017-C07/C08/C09/C10; V31-16/V34-19; exact cross-file associations UNBOUND until recorded | Planned records only; do not invent IDs, source evidence or waive missing acceptance |
| Existing Evidence/README.md and HANDOFF.md | Record sanitized actual procedures/results/limits and exact next ready action | T013 qualifies shared accessibility/lifetime/privacy; normal P05+ forms reuse this panel with real complete source/API/marker integration before first dispatch. | NONE RECORDED; no artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing owner, branch/revision, run or target recorded | Documentation defines future work; no application procedure performed | P04-S02-T012-AC-001, P04-S02-T012-AC-002, P04-S02-T012-AC-003, P04-S02-T012-AC-004 | Planned assertions only; no observed runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T013 qualifies shared accessibility/lifetime/privacy; normal P05+ forms reuse this panel with real complete source/API/marker integration before first dispatch. | NOT STARTED; no earned runtime capability | P04-S02-T012; NFR-006/007/008/014; AS-005-C05/C06; AS-017-C07/C08/C09/C10; V31-16/V34-19 | Normal source/public/host and whole-requirement branches remain unqualified as applicable | Execute the next authorized dependency-ready task only after its actual entry capability is established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S02-T013

**Qualify current mechanism, API, recovery, browser and privacy matrix**

- [ ] P04-S02-T013 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Run all required current server/primitive/lookup/client-storage/recovery/browser/AT/resource assertions at their actual layers and retain precise normal-source/native-host/restore limits.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify current mechanism, API, recovery, browser and privacy matrix | Run all required current server/primitive/lookup/client-storage/recovery/browser/AT/resource assertions at their actual layers and retain precise normal-source/native-host/restore limits. | BR-021/022/023/024/025; NFR-001..008/011/012/014/016/017/018; AS-005/AS-010/AS-017 scoped; V31-01/V31-05/V31-06/V31-09/V31-13/V31-15/V31-16/V31-17; V34-19/V34-21 |
| Later or excluded boundary | T014 reconciles actual scoped P04 output; missing required current verification prevents S02/phase completion, later normal source and host obligations stay open. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-021/022/023/024/025; NFR-001..008/011/012/014/016/017/018; AS-005/AS-010/AS-017 scoped; V31-01/V31-05/V31-06/V31-09/V31-13/V31-15/V31-16/V31-17; V34-19/V34-21 | P04 sections 3/8-9; D34 sections 4-13/16-17; D35/D36; Evidence/README | Run all required current server/primitive/lookup/client-storage/recovery/browser/AT/resource assertions at their actual layers and retain precise normal-source/native-host/restore limits. | P04-S02-T013-AC-001, P04-S02-T013-AC-002, P04-S02-T013-AC-003, P04-S02-T013-AC-004, P04-S02-T013-AC-005 | T014 reconciles actual scoped P04 output; missing required current verification prevents S02/phase completion, later normal source and host obligations stay open. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T001](#p04-s02-t001) | Entry | Verify the actual safe opening/coordinator/runner/read/evidence capabilities and independent owned target before extending the same mechanism; authored S01 tasks are not implementation evidence. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T002](#p04-s02-t002) | Entry | Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T003](#p04-s02-t003) | Entry | Complete exact shared intake/reserve/release/ship/dispatch/count/control arithmetic and full-baseline conditional balance operations without publishing source-less stock effects. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T004](#p04-s02-t004) | Entry | Provide strict canonical reservation identity/sum/create/consume/release interfaces for source coordinators, protecting other orders and avoiding numeric-total-only mutation. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T005](#p04-s02-t005) | Entry | Extend S01's safe coordinator for exact finite source/action adapters, all-or-nothing evidence and named uniqueness handling while preserving replay-before-new-admission ordering. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T006](#p04-s02-t006) | Entry | Complete actual shared-runner instrumentation/qualification for retry labels, finite deadlines and late settlement without relaxing S01 safety or claiming cleanup cancels a possible commit. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T007](#p04-s02-t007) | Entry | Verify current generic mechanism through real qualified openings, available master writers and honest primitive/caller probes, without manufacturing accepted normal-source scenarios. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T008](#p04-s02-t008) | Entry | Complete the exact private read-only lookup/history APIs with current source binding and majority evidence, returning accepted or unresolved without a no-effect oracle or opening public action. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T009](#p04-s02-t009) | Entry | Provide one validated tab-scoped minimal marker adapter that blocks unsafe new dispatch, preserves hidden unresolved identities and never persists business payload or acts as authorization. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T010](#p04-s02-t010) | Entry | Provide the shared public K submission boundary with original frozen intent, pre-dispatch marker, no mutation queue and outcome ownership above route/dialog lifetimes. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T011](#p04-s02-t011) | Entry | Reconcile original submitted identity through exact authorized read-only lookup and safe explicit replay, preserving unresolved status when evidence/payload/access is insufficient. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T012](#p04-s02-t012) | Entry | Connect typed outcome/recovery presentation to shared providers and actual existing safe history/read views without inventing a public business action or operations page. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| Current task-specific procedure and safe target | Before action | Actual scripts/source/topology/authorization and deterministic oracle; mutable target independently owned | NOT RUN; NONE RECORDED | Establish missing resource/context before that procedure, without requiring its own future PASS to begin | Perform authorized scoped procedure; preserve unknown outcomes before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Affected existing backend/frontend/contracts/source readers and tests T002-T012, actual scripts/lockfile/client graph | PLANNED outputs | Fix introduced defects, relevant nonempty checks and valid unchanged S01 evidence reuse | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Existing owned harness/barrier/clock/fault/process/test-only browser composition and tests/e2e/operationRecoveryAccessibility.spec.ts | PLANNED | Independent targets/current real API/history versus controlled shared public transport states | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Actual task-owned safe Evidence artifacts | No runtime evidence at authoring | Source/target/layer/procedure/expected/actual/limitations/failure history only during execution | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual source/manifests/lockfile/scripts/constraints/producer evidence; run relevant format/lint/typecheck/build/unit/API/integration/browser nonempty assertion selectors.
2. Verify S01 opening safety still holds after shared changes; reuse valid unchanged proof, rerun affected source/effects/key/driver/read boundaries before treating fixture as qualified.
3. Run T003-T007 kernel/source/constraint/control/fault/race/majority/commit/deadline/late-command corpus with independent target/row/source/effect/original intent oracles.
4. Run exact POST lookup/GET history HTTP access/CSRF/origin/action/source/key/body/method/no-store/read-budget/unresolved/private/demo boundary and true no-write observations.
5. Test marker 20/2 KiB/19-20-21/UTF-8/corrupt/full/blocked/forged scope and storage-before-send, captured frozen body/duplicate guard/no persistence/resume/network queue.
6. Exercise retry:false/networkMode:always/offline precheck, controlled response/decoding loss/known accepted+failed refresh, original unknown+later definite error,4 lookups/Retry-After/exhaustion/recheck and explicit replay/payload-loss boundaries.
7. Exercise reload/tab/principal/workspace/logout/demo/reauth/unmount/late cache-toast-navigation changes in real browser storage/providers; no old response fills new context or marker authorizes access.
8. Qualify stable supported Windows Chrome/Edge/Firefox and matching Playwright Chromium/Firefox/WebKit, applicable320x800/390x844/768x1024/1024x768/1440x900 with every evaluated screen at least 390/1440; touch Chromium/WebKit390x844 portrait/landscape labeled emulation.
9. Use actual keyboard/NVDA+Edge, focus/close/IME/error/summary/live-status, contrast/200% zoom-text/320CSS reflow/user spacing/forced-colors/reduced-motion checks; required unavailable current lane remains NOT RUN.
10. Keep actual app/read/HTTP/DB evidence distinct from controlled PublicAction component transport and aborted kernel proofs. No fake accepted public rows, normal source write service, opening HTTP form or production test endpoint.
11. Record OS/browser/channel/binary/DPR/viewport/input/AT/timezone/driver/schema/target/source/revision-or-worktree/layer/procedure/result/limits and retained FAIL history.
12. Capture/quiesce/reconcile in-flight unknown work before cleanup and revalidate exact owned target/app/resource/path capability; retain unsettled evidence and no private/deployed fallback.
13. Broaden checks only for affected changes/failures/required exits; full real public source actions/populated seed/W34 workload/host/restore and lost-tail recovery remain exact later obligations.
14. Run and record each independent acceptance procedure below at its required actual layer; fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T013-AC-001 | Required server/kernel/API checks run | Actual exact current source/contracts/constraints/atomicity/key/commit/read/security/limits pass or remain required open | V31-01/05/06/09/13/15/17; V34-21 | [P04-S02-T013-VERIFY-001](#p04-s02-t013) |
| P04-S02-T013-AC-002 | Storage/transport/recovery corpus runs | Exact marker/freeze/no-queue/bounded lookup/replay/payload-loss/accepted-refresh/current-attempt distinction pass | V31-16/V34-19; AS-005 scoped | [P04-S02-T013-VERIFY-002](#p04-s02-t013) |
| P04-S02-T013-AC-003 | Current accessibility/lifetimes qualify | Required initial engines/viewports/keyboard/NVDA/style and real current private/read versus shared UX states verified | AS-017-C07..C10; AS-010-C05 | [P04-S02-T013-VERIFY-003](#p04-s02-t013) |
| P04-S02-T013-AC-004 | Privacy/evidence/resource safety | No key/digest/payload/credential/private leak, unsafe cleanup, fake normal acceptance or native-host proof | NFR-012/014/018; D34-D36/Evidence | [P04-S02-T013-VERIFY-004](#p04-s02-t013) |
| P04-S02-T013-AC-005 | Remaining source/global gates explicit | Normal full source/accepted public lookup/first K form, full seed/report/host/restore assertions remain owned and unqualified | P04-EXIT-020; SG-04/05/07/08 | [P04-S02-T013-VERIFY-005](#p04-s02-t013) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S02-T013-VERIFY-001 - Required server/kernel/API checks run | P04-S02-T013-AC-001; V31-01/05/06/09/13/15/17; V34-21; BR-021/022/023/024/025; NFR-001..008/011/012/014/016/017/018; AS-005/AS-010/AS-017 scoped; V31-01/V31-05/V31-06/V31-09/V31-13/V31-15/V31-16/V31-17; V34-19/V34-21 | Inspected actual scripts/nonempty assertions/real replica/HTTP and independent source/effect/constraint oracle; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Actual exact current source/contracts/constraints/atomicity/key/commit/read/security/limits pass or remain required open | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T013-VERIFY-002 - Storage/transport/recovery corpus runs | P04-S02-T013-AC-002; V31-16/V34-19; AS-005 scoped; BR-021/022/023/024/025; NFR-001..008/011/012/014/016/017/018; AS-005/AS-010/AS-017 scoped; V31-01/V31-05/V31-06/V31-09/V31-13/V31-15/V31-16/V31-17; V34-19/V34-21 | Actual browser/raw storage/request counts/providers with labeled controlled transport states; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Exact marker/freeze/no-queue/bounded lookup/replay/payload-loss/accepted-refresh/current-attempt distinction pass | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T013-VERIFY-003 - Current accessibility/lifetimes qualify | P04-S02-T013-AC-003; AS-017-C07..C10; AS-010-C05; BR-021/022/023/024/025; NFR-001..008/011/012/014/016/017/018; AS-005/AS-010/AS-017 scoped; V31-01/V31-05/V31-06/V31-09/V31-13/V31-15/V31-16/V31-17; V34-19/V34-21 | Actual recorded environment/manual/computed/browser observations, required missing lane open; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Required initial engines/viewports/keyboard/NVDA/style and real current private/read versus shared UX states verified | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T013-VERIFY-004 - Privacy/evidence/resource safety | P04-S02-T013-AC-004; NFR-012/014/018; D34-D36/Evidence; BR-021/022/023/024/025; NFR-001..008/011/012/014/016/017/018; AS-005/AS-010/AS-017 scoped; V31-01/V31-05/V31-06/V31-09/V31-13/V31-15/V31-16/V31-17; V34-19/V34-21 | Actual graph/DOM/bundle/log/storage/resource/evidence/context review and settlement observations; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | No key/digest/payload/credential/private leak, unsafe cleanup, fake normal acceptance or native-host proof | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T013-VERIFY-005 - Remaining source/global gates explicit | P04-S02-T013-AC-005; P04-EXIT-020; SG-04/05/07/08; BR-021/022/023/024/025; NFR-001..008/011/012/014/016/017/018; AS-005/AS-010/AS-017 scoped; V31-01/V31-05/V31-06/V31-09/V31-13/V31-15/V31-16/V31-17; V34-19/V34-21 | Actual receiving interface/assertion map, no helper/fixture as full AS/V/phase/release PASS; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Normal full source/accepted public lookup/first K form, full seed/report/host/restore assertions remain owned and unqualified | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Claim and update actual state/checkbox only after actual required implementation/checks | P04-S02-T013; P04-S02-T013-AC-001, P04-S02-T013-AC-002, P04-S02-T013-AC-003, P04-S02-T013-AC-004, P04-S02-T013-AC-005 | NOT STARTED; no execution or authoring-side sibling update |
| Parent phase and existing PROGRESS.md | Summarize actual task/exit results; do not equate document count with implementation | Exact actual phase gate/procedure/evidence context | NONE RECORDED; update during authorized implementation only |
| Document 37 and affected owning specifications; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirements/AS/task/AC/VERIFY/V/results; resolve genuine contract decision/blocker | BR-021/022/023/024/025; NFR-001..008/011/012/014/016/017/018; AS-005/AS-010/AS-017 scoped; V31-01/V31-05/V31-06/V31-09/V31-13/V31-15/V31-16/V31-17; V34-19/V34-21; exact cross-file associations UNBOUND until recorded | Planned records only; do not invent IDs, source evidence or waive missing acceptance |
| Existing Evidence/README.md and HANDOFF.md | Record sanitized actual procedures/results/limits and exact next ready action | T014 reconciles actual scoped P04 output; missing required current verification prevents S02/phase completion, later normal source and host obligations stay open. | NONE RECORDED; no artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing owner, branch/revision, run or target recorded | Documentation defines future work; no application procedure performed | P04-S02-T013-AC-001, P04-S02-T013-AC-002, P04-S02-T013-AC-003, P04-S02-T013-AC-004, P04-S02-T013-AC-005 | Planned assertions only; no observed runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T014 reconciles actual scoped P04 output; missing required current verification prevents S02/phase completion, later normal source and host obligations stay open. | NOT STARTED; no earned runtime capability | P04-S02-T013; BR-021/022/023/024/025; NFR-001..008/011/012/014/016/017/018; AS-005/AS-010/AS-017 scoped; V31-01/V31-05/V31-06/V31-09/V31-13/V31-15/V31-16/V31-17; V34-19/V34-21 | Normal source/public/host and whole-requirement branches remain unqualified as applicable | Execute the next authorized dependency-ready task only after its actual entry capability is established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S02-T014

**Reconcile S02 evidence, P04 exits and exact normal-source handoff**

- [ ] P04-S02-T014 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Reconcile actual two-sprint phase scope, contracts, source/assertions/evidence and consumer readiness while preserving every later normal-source/public/host acceptance obligation.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Reconcile S02 evidence, P04 exits and exact normal-source handoff | Reconcile actual two-sprint phase scope, contracts, source/assertions/evidence and consumer readiness while preserving every later normal-source/public/host acceptance obligation. | NFR-018; AS-018-C07; P04-EXIT-007..021; SG-04 |
| Later or excluded boundary | Actual next authorized dependency-ready task or precise missing context. Phase completion needs all current P04 gates; normal business-source/public/full sample/host/recovery requirements remain separately earned. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; P04-EXIT-007..021; SG-04 | P04 sections 8-12; master/schedule/protocol; D37 section 14; existing PROGRESS/HANDOFF/DEC/BLK/Evidence | Reconcile actual two-sprint phase scope, contracts, source/assertions/evidence and consumer readiness while preserving every later normal-source/public/host acceptance obligation. | P04-S02-T014-AC-001, P04-S02-T014-AC-002, P04-S02-T014-AC-003, P04-S02-T014-AC-004 | Actual next authorized dependency-ready task or precise missing context. Phase completion needs all current P04 gates; normal business-source/public/full sample/host/recovery requirements remain separately earned. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T001](#p04-s02-t001) | Entry | Verify the actual safe opening/coordinator/runner/read/evidence capabilities and independent owned target before extending the same mechanism; authored S01 tasks are not implementation evidence. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T002](#p04-s02-t002) | Entry | Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T003](#p04-s02-t003) | Entry | Complete exact shared intake/reserve/release/ship/dispatch/count/control arithmetic and full-baseline conditional balance operations without publishing source-less stock effects. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T004](#p04-s02-t004) | Entry | Provide strict canonical reservation identity/sum/create/consume/release interfaces for source coordinators, protecting other orders and avoiding numeric-total-only mutation. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T005](#p04-s02-t005) | Entry | Extend S01's safe coordinator for exact finite source/action adapters, all-or-nothing evidence and named uniqueness handling while preserving replay-before-new-admission ordering. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T006](#p04-s02-t006) | Entry | Complete actual shared-runner instrumentation/qualification for retry labels, finite deadlines and late settlement without relaxing S01 safety or claiming cleanup cancels a possible commit. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T007](#p04-s02-t007) | Entry | Verify current generic mechanism through real qualified openings, available master writers and honest primitive/caller probes, without manufacturing accepted normal-source scenarios. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T008](#p04-s02-t008) | Entry | Complete the exact private read-only lookup/history APIs with current source binding and majority evidence, returning accepted or unresolved without a no-effect oracle or opening public action. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T009](#p04-s02-t009) | Entry | Provide one validated tab-scoped minimal marker adapter that blocks unsafe new dispatch, preserves hidden unresolved identities and never persists business payload or acts as authorization. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T010](#p04-s02-t010) | Entry | Provide the shared public K submission boundary with original frozen intent, pre-dispatch marker, no mutation queue and outcome ownership above route/dialog lifetimes. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T011](#p04-s02-t011) | Entry | Reconcile original submitted identity through exact authorized read-only lookup and safe explicit replay, preserving unresolved status when evidence/payload/access is insufficient. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T012](#p04-s02-t012) | Entry | Connect typed outcome/recovery presentation to shared providers and actual existing safe history/read views without inventing a public business action or operations page. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T013](#p04-s02-t013) | Entry | Run all required current server/primitive/lookup/client-storage/recovery/browser/AT/resource assertions at their actual layers and retain precise normal-source/native-host/restore limits. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| Current task-specific procedure and safe target | Before action | Actual scripts/source/topology/authorization and deterministic oracle; mutable target independently owned | NOT RUN; NONE RECORDED | Establish missing resource/context before that procedure, without requiring its own future PASS to begin | Perform authorized scoped procedure; preserve unknown outcomes before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint, parent P04 phase, Documents/37_Requirements_Traceability_Matrix.md and existing Implementation/PROGRESS.md, HANDOFF.md, DECISIONS_LOG.md, BLOCKERS_AND_OPEN_QUESTIONS.md | Existing documentation | Actual implementation/verification/association updates only; no sibling mutation by authoring | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Actual safe evidence and receiving canonical interfaces/tasks | Runtime evidence absent; receiving atomic IDs UNBOUND until authored | Exact source/revision-or-worktree/target/layer/procedure/result/limits and concrete next action | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Review actual T001-T013 results and all S01/S02/phase required exits; this review does not require its own prior DONE or phase DONE before it can start.
2. Resolve real owning schema/wire/control/canonical/stock/source/lookup/storage/reducer/UX discrepancy in owning specs and DEC/BLK during authorized implementation, not by waiving checks.
3. Bind exact requirement/AS/task/local AC/VERIFY/V/source/target/layer/safe artifact through D37 section14; preserve initial failures/NOT RUN and all later incomplete branches.
4. Derive sprint index/parent phase/PROGRESS from actual canonical task/check/evidence records. P04 DONE only when its actual required exits agree, not because both sprint documents exist.
5. Update existing HANDOFF with actual branch/worktree/task, completed/pending procedures, exact blockers/resource/outcome uncertainty and next real dependency-ready task or UNBOUND locator/context.
6. Hand P05/P06 actual S02 mechanism plus their P03 contacts/master prerequisites, P08 actual P04/P03 locations/current guarded Pro, P09 exact balance/control/freshness/kernel interfaces.
7. Require first actual public K source form to integrate/prove real valid source/API/accepted lookup/replay/marker/storage/epoch path before enabling dispatch; typed shared hooks/fixture alone not that acceptance.
8. Assign each of13 actions' actual state/source/effect/audit/key/partial-index/replay/race and AS scenarios to normal P05-P09/P12. Preserve no-opening +60/-30/-1, zero/away-back/floor, full D32 sample, C32-01 report correction and actual host/restore/tail obligations.
9. Keep actual P04 component completion distinct from global requirement/release; check only when required actual code/verification/evidence/records agree, no automatic next document/task/apply/deploy.
10. Run and record each independent acceptance procedure below at its required actual layer; fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind actual task/phase/progress/traceability/evidence/handoff and affected contract records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T014-AC-001 | Actual sprint/phase reconciliation | Required current task/local procedures/checkbox/index/phase/progress agree, any required gap remains open | AS-018-C07; completion rule | [P04-S02-T014-VERIFY-001](#p04-s02-t014) |
| P04-S02-T014-AC-002 | Traceability/evidence bound | Exact source/AS/task/AC/VERIFY/V/context/real artifact and retained failures/privacy associated | D37 section 14; Evidence/README | [P04-S02-T014-VERIFY-002](#p04-s02-t014) |
| P04-S02-T014-AC-003 | Real receiving capability assessed | Actual next ready task or precise missing context/authority/UNBOUND locator, no invented external task ID or deferred unsafe prerequisite | Master/schedule; SG-04; P04 section 12 | [P04-S02-T014-VERIFY-003](#p04-s02-t014) |
| P04-S02-T014-AC-004 | Global/later scope retained | Every normal action/source/accepted public HTTP/seed/report/native-host/restore assertion remains assigned/open until real service proof | P04-EXIT-020/021; NFR-018 | [P04-S02-T014-VERIFY-004](#p04-s02-t014) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S02-T014-VERIFY-001 - Actual sprint/phase reconciliation | P04-S02-T014-AC-001; AS-018-C07; completion rule; NFR-018; AS-018-C07; P04-EXIT-007..021; SG-04 | Independent actual source/task/check/exit/control-record comparison across both sprints; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Required current task/local procedures/checkbox/index/phase/progress agree, any required gap remains open | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T014-VERIFY-002 - Traceability/evidence bound | P04-S02-T014-AC-002; D37 section 14; Evidence/README; NFR-018; AS-018-C07; P04-EXIT-007..021; SG-04 | Actual artifact/source/worktree/target/layer/forward-reverse binding review; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Exact source/AS/task/AC/VERIFY/V/context/real artifact and retained failures/privacy associated | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T014-VERIFY-003 - Real receiving capability assessed | P04-S02-T014-AC-003; Master/schedule; SG-04; P04 section 12; NFR-018; AS-018-C07; P04-EXIT-007..021; SG-04 | Inspect actual receiving record/interfaces/proof and complete first K gate; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Actual next ready task or precise missing context/authority/UNBOUND locator, no invented external task ID or deferred unsafe prerequisite | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |
| P04-S02-T014-VERIFY-004 - Global/later scope retained | P04-S02-T014-AC-004; P04-EXIT-020/021; NFR-018; NFR-018; AS-018-C07; P04-EXIT-007..021; SG-04 | Review exact consumer/assertion matrix; no component/aborted/composed fixture as complete AS/V/release; use actual owned run/app/DB/browser context and an independent expected result. Expected test ownership is listed in section 4; inspect actual nonempty assertion selectors/scripts before execution. | Every normal action/source/accepted public HTTP/seed/report/native-host/restore assertion remains assigned/open until real service proof | NOT RUN | NONE RECORDED; no run/revision/environment is claimed | Execute at the specified layer during implementation. Required current missing execution blocks this assertion; later normal-source/native/host obligations remain separate. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Claim and update actual state/checkbox only after actual required implementation/checks | P04-S02-T014; P04-S02-T014-AC-001, P04-S02-T014-AC-002, P04-S02-T014-AC-003, P04-S02-T014-AC-004 | NOT STARTED; no execution or authoring-side sibling update |
| Parent phase and existing PROGRESS.md | Summarize actual task/exit results; do not equate document count with implementation | Exact actual phase gate/procedure/evidence context | NONE RECORDED; update during authorized implementation only |
| Document 37 and affected owning specifications; existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirements/AS/task/AC/VERIFY/V/results; resolve genuine contract decision/blocker | NFR-018; AS-018-C07; P04-EXIT-007..021; SG-04; exact cross-file associations UNBOUND until recorded | Planned records only; do not invent IDs, source evidence or waive missing acceptance |
| Existing Evidence/README.md and HANDOFF.md | Record sanitized actual procedures/results/limits and exact next ready action | Actual next authorized dependency-ready task or precise missing context. Phase completion needs all current P04 gates; normal business-source/public/full sample/host/recovery requirements remain separately earned. | NONE RECORDED; no artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing owner, branch/revision, run or target recorded | Documentation defines future work; no application procedure performed | P04-S02-T014-AC-001, P04-S02-T014-AC-002, P04-S02-T014-AC-003, P04-S02-T014-AC-004 | Planned assertions only; no observed runtime result | NOT RUN | NONE RECORDED; inspect actual prerequisites before starting |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual next authorized dependency-ready task or precise missing context. Phase completion needs all current P04 gates; normal business-source/public/full sample/host/recovery requirements remain separately earned. | NOT STARTED; no earned runtime capability | P04-S02-T014; NFR-018; AS-018-C07; P04-EXIT-007..021; SG-04 | Normal source/public/host and whole-requirement branches remain unqualified as applicable | Execute the next authorized dependency-ready task only after its actual entry capability is established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| Canonical/numeric/index corpus | T002/T003/T005; V31-15; P04-EXIT-007/008/010 | Independent literal 157-byte vector, schema corpus and raw BSON/index manifest, not production helper as expected value | Exact scalars/canonical bytes/digest/closed actions/Long/revision/result bounds and actual constraints | NOT RUN | NONE RECORDED; procedure/target/source/layer/environment must be recorded during actual implementation |
| Atomic real opening and retained S01 reads | T005–T007/T013; V31-01/09; P04-EXIT-009/011–014 | Qualified genuine opening, faults after each available balance/source/movement/operation write and before commit; independent whole-scope oracle | Definite abort has no partial effects/locks/controls; accepted opening/history/read results agree | NOT RUN | NONE RECORDED; procedure/target/source/layer/environment must be recorded during actual implementation |
| Controls/kernels/own commitments | T003/T004/T007; V31-07/09/15 | Policy vectors and explicitly aborted real transactions; exact row/identity/full CAS expected values | Correct arithmetic/freshness/control/ownership checks; no fake accepted public source/reservation/count proof | NOT RUN | NONE RECORDED; procedure/target/source/layer/environment must be recorded during actual implementation |
| Key/source/effect overlap and replay | T005/T007; V31-05/09; P04-EXIT-015 | Actual same opening key/changed semantic source/payload/fresh key/effect conflict; named-index independent oracle | One actual acceptance/effect set, current-authorized replay, changed intent conflict; later normal single-source/fresh-receipt branches remain assigned | NOT RUN | NONE RECORDED; procedure/target/source/layer/environment must be recorded during actual implementation |
| Mandatory in-transaction evidence race | T005–T008; D31 section 7 | Pause before controls/recheck, another accepted genuine opening, abort provisional fences; fresh authorized primary-majority observation | No replay writes or aborted-snapshot-only accepted result; missing/unavailable fresh confirmation remains unresolved | NOT RUN | NONE RECORDED; procedure/target/source/layer/environment must be recorded during actual implementation |
| Body-versus-commit budgets and late ownership | T006/T007/T013; V31-06/17; P04-EXIT-016 | Actual locked driver/Core API/command monitoring/faults/response loss/restart and independent clock/session/resource observations | Exact body/commit/backoff/response bounds; ambiguity never starts fresh body; late work owned/quiesced/reconciled | NOT RUN | NONE RECORDED; procedure/target/source/layer/environment must be recorded during actual implementation |
| Race orderings and independent cleanup | T007/T013; D34 section 9; V34-21 | A-first/B-first/simultaneous plus ten fresh-fixture overlap runs per critical initial race, barriers before genuine serialized fence | One legal ordering and preserved invariants; no fabricated accepted reservation from aborted probes; owned cleanup after settlement | NOT RUN | NONE RECORDED; procedure/target/source/layer/environment must be recorded during actual implementation |
| Lookup/history security and no effect | T008/T013; V31-13/16; P04-EXIT-017 | Real HTTP/schema/method/auth/CSRF/origin/source/foreign/demo/primary-majority/read-budget/history and actual unresolved witnesses | Exact safe current lookup/history, both plans, terminal:false absence, no payload/key/digest leak or business/control writes | NOT RUN | NONE RECORDED; procedure/target/source/layer/environment must be recorded during actual implementation |
| Storage bounds and access retirement | T009/T013; V31-16/V34-19 | Independent raw browser storage bytes/19–20–21/2 KiB UTF-8/blocked/corrupt/forged scope/reload/logout/demo/late replies | Exact minimal marker before send, blocked new dispatch on required storage failure, original hidden unresolved marker retained | NOT RUN | NONE RECORDED; procedure/target/source/layer/environment must be recorded during actual implementation |
| Frozen dispatch and outcome/cache lifetimes | T010/T013; AS-005 scoped; AS-010-C05 | Actual provider/storage/query integration with clearly labeled controlled public transport and independent request/body/epoch/cache oracle | No mutation queue/retry/resume; original frozen key/body, accepted before refresh, no stale summary/new-scope callback corruption | NOT RUN | NONE RECORDED; procedure/target/source/layer/environment must be recorded during actual implementation |
| Bounded read-only recovery and replay/payload loss | T011/T013; V31-16/V34-19 | Actual available lookup paths plus controlled accepted transport, independent clock/request counts/Retry-After/lost body/current access | At most four read-only inspections; explicit exact-memory replay only; absence/exhaustion/later errors never settle original unknown | NOT RUN | NONE RECORDED; procedure/target/source/layer/environment must be recorded during actual implementation |
| Outcome accessibility and current read regression | T012/T013; AS-017-C07–C10; P04-EXIT-018/019 | Actual current private read/history plus labeled shared-UX harness; real keyboard/NVDA+Edge/styles/browser observations | Persistent truthful statuses, separate refresh, safe close/Escape/focus/announcements/reflow and no public opening route | NOT RUN | NONE RECORDED; procedure/target/source/layer/environment must be recorded during actual implementation |
| Current browser/input/layout matrix | T013; D34 section 13; V34-19 | Stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit, actual viewport/AT/input/DPR/version recorded | Required current lanes verified or open NOT RUN; touch emulation labeled and no inferred native/host coverage | NOT RUN | NONE RECORDED; procedure/target/source/layer/environment must be recorded during actual implementation |
| Evidence/privacy/records/consumer gate | T013/T014; AS-018-C07; P04-EXIT-020/021 | Actual source/revision-or-worktree/target/layer/artifact/AC/VERIFY/V binding and receiving capability review | All required current gates agree; first real public K form/source safety qualified before dispatch; later scope explicitly unqualified | NOT RUN | NONE RECORDED; procedure/target/source/layer/environment must be recorded during actual implementation |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P04-S02-EXIT-001 | The same safely established accepted core, guarded stock/source interfaces, exact protected lookup/history and scoped accessible recovery are implemented and qualified at their required current layers, ready for gated real normal-source consumption. | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P04-S02-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P04-S02-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P04-S02-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P04-S02-EXIT-005 | Exact schemas, scalars, canonical intent, durable action/key/source/effect identities and installed constraints agree | T002/T005; P04-EXIT-007/008; V31-15 | NONE RECORDED | NOT RUN | Qualify exact selected contract; no new enum/schema/ledger |
| P04-S02-EXIT-006 | Checked kernels/full CAS/controls/freshness/own commitments and generic source adapter are usable without orphan effects | T003–T005/T007; P04-EXIT-009/010 | NONE RECORDED | NOT RUN | Keep explicitly aborted kernel proof distinct from normal accepted source integration |
| P04-S02-EXIT-007 | Actual opening replay/key/effect/mandatory recheck/reconfirmation and real atomicity preserve S01 safety | T005/T007/T013; P04-EXIT-011–015 | NONE RECORDED | NOT RUN | No replay control write, temporary engine, raw balance patch or fake public acceptance |
| P04-S02-EXIT-008 | Actual bounded runner/body-versus-commit/driver retry/late ownership and unknown outcome behavior qualify | T006/T007/T013; P04-EXIT-016 | NONE RECORDED | NOT RUN | No fresh body after unresolved commit; no timeout/cleanup/restart no-effect inference |
| P04-S02-EXIT-009 | Current protected lookup/history and source-bound majority accepted/unresolved interfaces qualify honestly | T008/T013; P04-EXIT-017 | NONE RECORDED | NOT RUN | Own opening history/current validation/unresolved/repository proof distinct from later real accepted public HTTP |
| P04-S02-EXIT-010 | Minimal markers, frozen dispatch, scoped route-lived outcomes and bounded read-only recovery qualify | T009–T013; P04-EXIT-018 | NONE RECORDED | NOT RUN | No private payload persistence, queued/automatic mutation, reconstructed replay, prior-unknown clearing or old-epoch leakage |
| P04-S02-EXIT-011 | Required current browser/keyboard/NVDA/style/API/replica/resource/privacy checks pass with real layer-specific evidence | T013; P04-EXIT-019 | NONE RECORDED | NOT RUN | Required current FAIL/NOT RUN remains open; no later-phase blanket deferral |
| P04-S02-EXIT-012 | Every normal-source/first-public-K/full-sample/report/host/restore branch has a concrete receiving gate and truthful remaining state | T014; P04-EXIT-020; SG-04 | NONE RECORDED | NOT RUN | Atomic association UNBOUND until authored; no component proof as global requirement completion |
| P04-S02-EXIT-013 | Actual S01/S02 task/phase/progress/traceability/evidence/DEC/BLK/HANDOFF agree and exact next action is recorded | T014; P04-EXIT-021 | NONE RECORDED | NOT RUN | Only after authorized implementation; document authoring changes no sibling records |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| Canonical contracts/inventory public interfaces and same bounded coordinator/runner | PLANNED; no source at authoring | T002–T007; EXIT-005–008 | NONE RECORDED |
| Exact protected operation lookup/current safe history and source read composition | PLANNED; reuse S01 history owner | T008; EXIT-009 | NONE RECORDED |
| Minimal marker/frozen command/outcome/recovery owner and accessible panel | PLANNED; reuse P02 canonical providers/transport/query components | T009–T012; EXIT-010 | NONE RECORDED |
| Independent actual replica/API/browser/AT/resource/privacy evidence and sanitized records | PLANNED; no test/evidence file created now | T013/T014; EXIT-011–013 | NONE RECORDED |
| First public K source-consumption gate and action-specific qualification map | Defined here; all receiving implementation proof NOT RUN | Section 3.1/3.2 and T014; EXIT-012 | NONE RECORDED; external atomic associations UNBOUND |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| P05-S01/P05-S02 purchasing (planned atomic associations UNBOUND) | Exact source coordinator/intake/effect/key/lookup/client interfaces; requires actual P03-S02 suppliers/addresses | T002–T014 actual proof when earned; D18/D29–D31 | Actual issue/cancel/close/partial receipt/source races/multiple receipts and first public accepted HTTP/form path NOT RUN | Implement normal valid source and all effects/replay/lookup/storage/epochs before enabling first keyed form |
| P06-S01/P06-S02 and P07 fulfillment (planned atomic associations UNBOUND) | Exact own commitment/CAS/recovery and real safe opening; requires actual customer/location capabilities | T003–T014 actual evidence when earned; D19/D20/D31 | Actual full allocation/last-unit/ship/cancel/pick-return/source event/full source races and marker integration NOT RUN | Use real complete SO services and own reservations; no committed kernel shortcut |
| P08-S01/P08-S02 transfers (planned atomic associations UNBOUND) | Checked dispatch/intake/current Pro/location/operation/recovery; actual P03-S03 and plan controls | T003–T014 actual evidence when earned; D21/D24/D31 | Actual transit/both-leg conservation/downgrade/source races and accepted old-key after plan change NOT RUN | Qualify complete normal source/actions and genuine available-only dispatch; transit cannot be spent |
| P09-S01/P09-S02 counts (planned atomic associations UNBOUND) | Durable balance/full CAS/freshness/control/count target/accepted interfaces | T003–T014 actual evidence when earned; D22/D31 | Actual capture/review/recount/away-and-back/zero/floor/first lock/source archival contention NOT RUN | Integrate complete source; zero count advances freshness but creates no movement |
| P10 reports/P11 sample-public/P12 integrated qualification | Canonical current reads/source evidence/frozen seed action descriptors and safe client interfaces | Actual P04 evidence only; D23/D32/D34 | Full sample, independent no-opening oracle, C32-01 report correction, global AS/workload/consumer matrix NOT RUN | Use normal source services and exact owning oracles; no opening contamination of no-opening expected history |
| P13 operations/deployment/recovery/release | Tracked late work/read-only reconciliation/operator state and exact persisted identities | D35/D36 plus actual current source/target evidence; no deployed proof | Actual provider/proxy/multi-member/native extension/custody/coherent restore/old-prefix lost-tail/security/release NOT RUN | Establish real owned target then qualify; never replay into rewound DB to guess lost-tail outcome |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Source authority/contract drift or duplicate ownership | T002–T008; exact schema/wire/consistency gates | Resolve actual mismatch in owning D29/D30/D31/domain and decisions log before dependent implementation | No new decision adopted; reuse existing selected contracts |
| Absent implementation/targets or unsafe cleanup fallback | T001/T007/T013; required current checks | Existing blockers/handoff record exact missing producer/resource; owned capability before action and quiescent reconciliation before cleanup | No runtime target/evidence observed; all checks NOT RUN |
| Commit uncertainty/late work incorrectly treated as rollback | T005–T008/T010/T011; V31-06/17 | D31/D36; ambiguity precedence, same-transaction commit only, current-authorized evidence and tracked late ownership | Planned qualification; no known actual operation/outcome is reported |
| Lookup oracle or marker grants false authority/no-effect | T008–T011; AS-005/AS-010 scoped | Exact source/current session binding, terminal:false absence, no payloads/auth hints or new-key guess | Unexecuted; real first public accepted path remains a source action gate |
| Component/aborted fixture overclaims normal-source proof | T003/T004/T007/T008/T012–T014 | P04 section 3.2 and exact receiving action map; no fake accepted records/reservations or source-less effects | All normal public-source scenarios NOT RUN and receiving atomic associations UNBOUND |
| Storage/queue/epoch/browser accessibility gap hidden by schedule | T009–T013; SG-04; V34-19 | Required marker/transport/UX lanes must qualify; reforecast centrally if required resources/time unavailable | 4/5/6 days is an assumption; no current lane waived |
| C32-01 / full dataset / provider or restore assumptions | Downstream P10/P11/P12/P13 | Owning D23 report correction before P10; preserve D32 exact normal-service sample and D36 host/lost-tail procedures | Not a current S02 entry blocker; no sibling edit or provider research/choice made here |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

# 24 - Subscription Plans and Simulated Billing Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/24_Subscription_Plans_and_Simulated_Billing_Spec.md`  
> Status: authored plan/entitlement domain specification; no billing, plan-race or acceptance checks executed.

## 1. Purpose and contract ownership

Define Starter/Pro benefits, authoritative usage and eligibility, simulated upgrade/downgrade behavior, specific downgrade blockers, concurrency boundaries and retained historical access. This elaborates **FR-PLN-001 through FR-PLN-004**, BR-026, BR-027, UJ-012, AS-011 and AS-012 from the [requirements](02_Features_and_Requirements.md) and [journeys/acceptance specification](10_User_Journeys_and_Acceptance_Criteria.md).

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [index](README.md), [overview](01_Project_Overview.md) and [POC scope](11_POC_Scope_and_Future_Roadmap.md). Preserve the [stack](03_Tech_Stack.md), [source layout](04_Project_Structure.md), [database architecture](05_Database_Design.md), [API conventions](06_API_Design.md), [client state](07_State_Management_Architecture.md), [UX](08_UI_UX_Guidelines.md) and [system flows](09_System_Architecture_and_Data_Flow.md).

| Owner | Responsibility |
| --- | --- |
| This document | Plan catalog, simulated transitions, usage/blocker semantics, command classification, entitlement checkpoints and plan-specific UI/recovery. |
| [12](12_Authentication_Workspace_and_Profile_Spec.md), [13](13_Security_Privacy_and_Workspace_Isolation.md) | Owner provisioning, current account/workspace eligibility, settings/currency protection, session/CSRF security and demo isolation. |
| [16_Warehouses_and_Bins_Spec.md](16_Warehouses_and_Bins_Spec.md) | Active warehouse identity/counting, limits, location archive eligibility and usage collaboration. |
| [17](17_Inventory_Balances_Movements_and_Audit_Spec.md), [18](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [19](19_Sales_Orders_and_Reservations_Spec.md), [20](20_Picking_and_Shipment_Confirmation_Spec.md), [22](22_Stock_Counts_and_Adjustments_Spec.md) | Included stock/order/count workflows and immutable source/history; plan changes do not rewrite them. |
| [21_Inter_Warehouse_Transfers_Spec.md](21_Inter_Warehouse_Transfers_Spec.md) | Pro transfer actions, Draft/In Transit unfinished classification, terminal history and accepted result identity. |
| [23_Dashboard_Reports_and_CSV_Export_Spec.md](23_Dashboard_Reports_and_CSV_Export_Spec.md) | Included reports, private Pro CSV checkpoint/bounds and selected denial of public demo CSV. |
| [25_Public_Landing_Page_and_Read_Only_Demo_Spec.md](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) | Public presentation, safe sample-only views and consistent illustrative pricing/read-only labels. |
| [29](29_Data_Model_Spec.md), [30](30_API_Contract_Spec.md), [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Exact storage/revisions/indexes, endpoints/DTOs/errors and shared-control/read/write/retry algorithms. |
| [32](32_Seed_Data_and_Demo_Dataset_Spec.md), [34](34_Testing_Strategy_and_Test_Data.md), [36](36_Monitoring_Backup_and_Recovery.md), [37](37_Requirements_Traceability_Matrix.md) | Provision/seed preservation, reproducible fixtures, safe operational recovery and task/check/evidence mappings. |

Future linked documents may be absent. This step creates only this specification, not application code, plan changes, accounts, sibling files or implementation completion records.

## 2. Scope and selected decisions

The private release has one configured Owner/Admin and one designated private workspace. Suppliers/customers are business records, not application seats. The separate public sample workspace is Pro for browsing two warehouses and transfer history; public visitors never acquire private owner permissions.

Billing is a product demonstration: it changes accepted plan entitlements immediately without charging money. Live payments remain deferred under DEF-001. There is no card collection, checkout, payment provider, webhook, invoice/receipt, tax, discount, trial, renewal, proration, debt, scheduled cancellation or period-end downgrade. The illustrative monthly price is a comparison label, not a recurring billing obligation.

The local **D24** labels refine existing requirements and Q-009. They are not new feature/task IDs or evidence of implementation.

| Decision | Selected first-release rule |
| --- | --- |
| D24-01 | Private provisioning starts on Starter in simulated mode under 12; normal provision/seed reruns preserve the accepted plan. The public sample remains a separate read-only Pro context. |
| D24-02 | Starter permits at most one active warehouse, Pro at most three; both have one owner seat and all included base operations/four reports. |
| D24-03 | Every new transfer mutation and private report CSV requires current Pro. Completed history and accepted-result reconciliation remain readable under current access authorization. |
| D24-04 | Upgrade Starter → Pro immediately after explicit owner review and accepted server command; no payment interaction or new resources are created. |
| D24-05 | Downgrade Pro → Starter only when exactly one active warehouse exists and no Draft/In Transit transfers exist at the coordinated acceptance boundary. |
| D24-06 | Return all applicable downgrade blocker categories with authoritative counts and safe bounded links. Preview is advisory and cannot reserve eligibility. |
| D24-07 | Every material plan change requires the reviewed plan revision, advances it once and persists trusted last-change provenance. Same-target commands with a current revision are explicit no-ops. |
| D24-08 | Plan commands are nonphysical settings commands with no automatic mutation retry or assumed durable stock-posting replay. Response loss requires authoritative plan/revision inspection. |
| D24-09 | Plan/warehouse/unfinished-transfer predicates share a genuinely modified workspace control boundary; independent snapshot reads or middleware checks cannot enforce them. |
| D24-10 | CSV retains 23's request-admission and fresh pre-header access/Pro checks. Its final eligibility check defines download admission; an already admitted download is not recalled by downgrade. |
| D24-11 | No public demo plan mutation or CSV download; public Pro describes the sample dataset, not visitor entitlements. Both private plans retain the four report views. |

These decisions preserve earlier owning behavior. Q-007's public CSV choice was resolved by D23-08 and is carried forward here; Q-009 uses D21-07's existing unfinished-transfer definition. Exact literal enums, wire names and database controls remain 29-31 work.

## 3. Plan catalog and entitlement matrix

The server owns a finite Starter/Pro catalog. Clients submit a supported target plan, never a price, payment state, seat limit, warehouse cap, entitlement boolean or arbitrary subscription record. Public pricing and private billing render the same approved catalog facts; private access, usage and blockers are not public pricing data.

| Dimension / capability | Private Starter | Private Pro | Public Pro sample |
| --- | --- | --- | --- |
| Illustrative price | $0 USD/month | $29 USD/month | Sample comparison only; no visitor subscription |
| Owner seats | One configured owner | One configured owner | No visitor owner seat/login |
| Active warehouse ceiling | 1 | 3 | Seeded Pro usage is sample-only |
| Products, suppliers/customers, warehouse/bin setup | Included subject to domain rules/cap | Included subject to domain rules/cap | Supported safe read-only views |
| Inventory, purchasing/partial receiving, sales/reservations, picking/shipment | Included | Included | Supported safe read-only views |
| Stock counts and adjustments | Included | Included | Supported safe read-only history/views |
| Dashboard and four operational report views | Included | Included | Included sample-only browsing/search/filters |
| New transfer create/edit/dispatch/receive/Draft-cancel | Denied | Included subject to 21 | Denied |
| Required existing transfer/source/movement history | Readable with current authorization | Readable with current authorization | Supported synthetic history only |
| Reconcile an already accepted transfer result | Readable with current authorization; no new effect | Readable with current authorization | Only expressly supported safe history; never a private result proxy |
| Report CSV download | Denied | Included under 23 | Denied under D23-08 |
| Simulated private plan changes | Upgrade to Pro | Eligible downgrade to Starter | Denied |

There is no additional plan cap on bins, historical warehouses, products, orders or report-view count in this release. Their owning validation, bounded APIs and measured workload still apply; do not advertise unlimited storage/throughput. No new seats, invitation flow or additional staff roles follow from Pro.

Keep illustrative price metadata separate from workspace money. If represented numerically, prices are server-owned integer minor units **0 and 2900 with currency USD**, monthly display interval and an explicit simulated flag. They are not workspace transactions, invoices, balance entries or a conversion to the workspace's configured base currency. Changing plan neither establishes nor clears the permanent business-currency lock under document 12.

## 4. Authoritative plan and usage facts

The canonical current plan and simulated subscription mode live on the workspace under document 05. Workspace/account active status is separate from plan: Starter is a valid plan, not an expired or disabled account. No paid/unpaid, payment-pending or delinquent lifecycle is introduced. Unknown plan/mode or unreadable authoritative facts fail closed with safe invalid-state/unavailability handling, rather than defaulting to Pro or inventing free capacity.

| Fact | Required meaning and ownership |
| --- | --- |
| Current plan / simulated mode | Server-owned workspace facts changed only through provisioning or the owning authorized simulated-plan command. Ordinary profile/workspace saves cannot patch them. |
| Plan revision | Opaque public edit revision for plan intent; changes on each material accepted transition, including away-and-back transitions. Do not infer freshness from target name or timestamp. |
| Last material change | Previous plan, accepted new plan, trusted owner identity and server UTC change time, persisted atomically with the change. Provision provenance remains distinguishable. |
| Active warehouse usage | Count canonical active warehouses in this workspace, regardless of stock, bins or visible pagination. Archived warehouses and bins do not consume slots. |
| Unfinished transfers | Count canonical Draft and In Transit transfers in this workspace, including stock-free Drafts. Received and Cancelled contribute zero. |
| Current eligibility/blockers | Server-derived from the same observed plan/usage/source facts; not client-maintained fields or a permanent authorization grant. |

Exact field names/types/indexes and last-change representation belong in 29/30. This specification requires retained current/last-change provenance for explanation, not a new payment ledger or unbounded embedded plan-event array. Broader audit/recovery representation remains with 17/29/36; plan changes never create zero-delta physical movements or `posting_operations` merely to imitate stock posting.

A billing read returns a safe current plan/mode/revision, price/benefit comparison, usage/cap, unfinished counts by state, downgrade eligibility and all blocker categories. Use one bounded primary observation for combined facts, following 17's read contract; do not combine cached counts with a fresh plan and label them current. Report server observation time/context honestly, not as a reusable eligibility token. Fail a required read explicitly rather than report missing usage as zero.

Show usage `0/1`, `1/1`, `2/3`, etc. A warehouse consumes a slot even if empty or binless. Sample warehouses never count toward private usage. An eligible last warehouse may be archived under 16: zero active warehouses is a supported setup state on either plan. Capacity ceilings do not themselves require a warehouse; the effective downgrade prerequisite separately requires **exactly one**.

Do not add restore/activation UI merely because a generic concurrency scenario mentions activation. The current domain provides create and eligible archive, with retained history under 16. Any later operation increasing active usage must participate in the same cap boundary before it exists.

## 5. Simulated transition behavior

### 5.1 Review and command classification

The billing screen reads current state and presents an explicit target/benefit comparison. Review identifies old/new plan, active usage, capabilities gained/lost, illustrative price and “Simulation only — no payment is collected.” A downgrade preview also exposes current blockers and their legitimate resolution links. Owner confirmation sends one explicit command with target plan and reviewed plan `expectedRevision`; document 30 owns exact schema/path/method.

| Current → target | Required outcome |
| --- | --- |
| Starter → Pro | Current eligible private owner and valid reviewed revision; atomically accept Pro with new plan revision/provenance. No warehouse, bin, transfer, export or stock operation is auto-created. |
| Pro → Starter | Current eligible private owner and valid reviewed revision plus all section 6 predicates revalidated inside the shared transaction. Accept immediately or reject without changing plan. |
| Starter → Starter or Pro → Pro | With a current revision, explicit unchanged success; no plan revision, last-change timestamp or provenance advancement and no new audit effect. No effective downgrade predicates are applied to a same-plan no-op. |
| Supported target with stale plan revision | Conflict even if the target currently matches. Return safe current revision/state for deliberate re-review; do not silently overwrite intervening intent. |
| Invalid target or privileged/unknown fields | Validation failure; no partial update or permissive plan fallback. |

New action admission applies current access/security before plan/revision/usage checks. Missing access is not a plan denial. Two commands reviewed at the same plan revision cannot both materialize changes. An away-and-back sequence still invalidates the original revision. A same-target no-op does not grant any extra entitlement or prove acceptance of an earlier timed-out command.

### 5.2 Material acceptance boundary

The billing coordinator must, within one coordinated transaction:

1. Resolve the authorized workspace and revalidate its current simulated plan/review revision and required eligibility under 12/13/31.
2. Participate in a genuinely modified shared workspace plan/usage/unfinished-work control so competing warehouse/transfer/plan admission cannot bypass predicates.
3. Read authoritative active warehouse and unfinished-transfer state; for downgrade, enforce exactly one active warehouse and zero unfinished transfers. A preview or browser count is not reused as proof.
4. Conditionally persist the material target, new plan revision and trusted last-change provenance together. Leave workspace name/timezone/currency/status, owner membership/credentials and all business records untouched.
5. Return the committed safe plan/usage context only after acceptance; refresh dependent reads separately. Roll back all material changes on failure.

Document 31 fixes exact control writes, condition ordering, stale-versus-retry classification and bounded transaction retries. Internal retries must preserve the original target/review baseline and revalidate predicates; they must not convert a conflict into a new owner decision. No external payment/network side effect occurs in a retryable callback. No-op responses must make no claim of having acquired or changed plan entitlements.

## 6. Downgrade eligibility and blocker resolution

The effective Pro → Starter predicate is:

```text
activeWarehouseCount == 1
AND count(transfers in Draft or In Transit) == 0
```

Evaluate across the entire authorized workspace, not selected filters, active UI pages or only transfers with positive current source stock. Include all applicable blocker categories in a rejection, with safe bounded examples and truthful category totals. Do not stop at the first category or expose another workspace's IDs/names. Exact machine codes, example bounds and follow-up list filters belong in 30.

| Blocker | Required explanation | Legitimate resolution |
| --- | --- | --- |
| Zero active warehouses | Downgrade requires exactly one; show current 0 and required 1. | Create an eligible warehouse under Pro before requesting downgrade. No implicit warehouse or auto-activation. |
| More than one active warehouse | Show current count, target requirement and authorized warehouse links. | Deliberately clear/archive extras under 16 while retaining one active warehouse; all stock/open-work/child-bin guards still apply. |
| Draft transfer(s) | Show unfinished Draft count and safe transfer links. Drafts block despite no physical movement/reservation. | Explicitly cancel eligible Drafts or legitimately dispatch and fully receive them on Pro. No silent deletion or auto-cancellation. |
| In Transit transfer(s) | Show unresolved count and safe receipt/history links; source zero does not mean completion. | Complete the actual full destination receipt under 21. No fake receipt, dispatched cancellation, transit write-off or history deletion. |

Received and Cancelled do not block. Unrelated open POs/SOs/counts in the one remaining warehouse do not independently block plan downgrade; both plans include those workflows. They may legitimately block archival of an extra warehouse under 16. Explain the distinction through linked location/archive feedback rather than inventing a global “all orders must finish” downgrade condition.

The user chooses legitimate resolution actions; the downgrade command itself never moves goods, releases reservations, posts counts, closes/cancels orders, archives locations, modifies transfers or clears blockers. Revalidate after each actual resolution and again on submission. A successful preview can become blocked before acceptance; a blocked preview can become eligible after work completes.

Under normal 16/21 admission, unfinished transfers retain two distinct active warehouse dependencies. Consequently the warehouse and transfer blockers normally coexist. AS-012-C01's **unfinished-transfer-only** assertion must be a labeled pure-policy fixture or deliberately inconsistent isolated legacy/test state; it is not a reachable ordinary flow that archives an unfinished transfer's warehouse. Verify the independent transfer predicate and safe denial explicitly, while exercising both-category reporting through the reachable integration flow.

An unexpected Starter workspace with unfinished transfers or over-capacity usage is a plan/data inconsistency. Keep authorized history and safe diagnostic feedback; do not silently upgrade, erase work, bypass Pro action gates or rewrite counts to conceal it. Document 36 owns controlled operator investigation/recovery. Such anomaly fixtures do not authorize resetting or patching a real private workspace.

## 7. Entitlement enforcement and concurrent operations

The API derives current plan from trusted workspace state, not session-cached plan, a JWT claim, query flag, price selection, client access epoch or disabled button. Shared pure `backend/src/policies/planPolicy.ts` consumes authoritative supplied facts; it does not read client claims as permission. Each owning service enforces its domain controls as well as plan eligibility.

| Operation / race | Required admission and allowed result |
| --- | --- |
| Warehouse create / competing final-slot creates | Transactional current plan/canonical active usage and real shared workspace control under 16. At Starter usage 0 or Pro usage 2, only one distinct new final-slot warehouse may be accepted. |
| Warehouse create/archive versus plan change | Same plan/usage boundary. A create accepted first may block downgrade; downgrade accepted first prevents a new second active warehouse. Archive and usage reconcile atomically. |
| Transfer Draft create/edit/dispatch/receive/cancel | Current Pro plus 21's source/revision/stock/location/identity rules. Relevant actions participate in the shared unfinished/plan boundary; no independent predicate read can hide new Draft work. |
| Draft creation versus downgrade | New unfinished work accepted first must be observed as a blocker; a valid downgrade accepted first denies new Pro-only work. Normal two-warehouse preconditions still apply to reachable race fixtures. |
| Draft cancel/full receipt versus downgrade | Ending unfinished work is atomic with transfer/source effects and workspace controls. Downgrade may still have multiple-warehouse blockers until legitimate archive; it cannot observe partial cleanup. |
| Two material plan changes | Expected plan revision plus shared workspace write permits one reviewed change; conflicts require current-state review. No lost update or double provenance advancement. |
| Report CSV versus downgrade | Apply request-admission Pro and fresh pre-header access/Pro check from 23. If downgrade is visible before the final check, reject/discard prepared output; if download admission occurs first, the admitted file may complete. |
| Accepted transfer result lookup/replay after downgrade | Current read authorization and exact accepted identity/payload matching precede new-command gating under 21/31. Return accepted history without creating a new effect. |

Database reads, middleware prechecks and no-op control updates cannot enforce cross-record absence/count predicates. Documents 29/31 must select actual shared control fields/writes and a canonical ordering used by billing, warehouse and transfer collaborators. Execute their database operations sequentially within one caller session, without nested independent commits or fallback unguarded saves. This is the existing consistency architecture, not a new distributed lock service.

Canonical warehouse/transfer records determine usage and unfinished counts. If 29/31 selects materialized counters, all relevant transitions must update them transactionally and 36 must define reconciliation. An unchecked counter or cached billing response is not a second source of truth. Plan-public edit revisions and internal usage/eligibility controls have separate meanings: usage changes need not pretend the owner changed plan, but every final command must read current usage.

CSV is a bounded read/download with the specific checkpoint above; it does not hold a stock/plan transaction for browser transfer. A downgrade does not wait for a prepared file to be saved, revoke a previously downloaded file or retroactively delete its contents. Fresh export after downgrade is denied. No report CSV is ever admitted from the public demo, including with a private owner cookie.

## 8. Retained access and uncertain outcomes

After accepted downgrade, keep products, contacts, warehouse/bin/archive history, orders, receipts, shipments, counts, immutable movements, completed/cancelled transfers and permitted source links readable. Both plans keep dashboard/four report access. Operational selectors still require active eligible records; historical visibility never makes an archived location eligible for new stock work. No hidden migration deletes Pro-era records or changes their snapshots.

Reconciliation of an already accepted dispatch/receipt/cancellation is distinct from a new transfer command. Under 21, current access/security and safe identity precede disclosure; accepted matching results are found before current new-command Pro/state/revision rejection. Conflicting payload/key reuse still fails. An old dispatch result returned after full receipt must not roll the displayed current transfer back to In Transit. BR-023's stock guarantees remain intact.

Plan changes themselves use **nonphysical settings recovery**, selected by D24-08. No automatic mutation retry, offline queue, payment callback, stock-operation recovery marker or durable `posting_operations` record is assumed. On response loss, show “Plan change could not be confirmed,” suppress another speculative change and reload the authoritative plan/revision/usage under current access.

If the current plan matches the desired target, report that it is currently active; do not assert that a particular earlier command was accepted solely from matching state. A different/newer revision requires review of current facts, including away-and-back changes. A stale/conflict/plan/auth error on a later request cannot prove that an earlier timed-out change had no effect. A deliberate new command uses the newly reviewed revision, never an automatic rebase of the old intent.

A known accepted plan change remains accepted if refreshing warehouse/blocker/report views fails. Display the accepted result and a separate refresh warning; retry reads. Reauthentication must not automatically replay a previous plan command. No stock operation or data cleanup is triggered to resolve plan uncertainty.

## 9. API, security and privacy boundary

Use the established `/api/v1/billing` family for safe private plan/usage/benefit reads and explicit simulated change commands. Use `/app/settings/billing` for the owner screen. Exact methods/child paths/DTOs/problem codes belong in 30; this file does not invent a generic plan PATCH or payment endpoint. Public catalog presentation and any safe sample billing view are composed under 25's public/demo contracts, never by exposing a private billing response.

Private reads resolve current persisted session, active owner/membership/workspace and server-derived workspace scope under 12/13. Writes require the existing same-origin/CSRF protections, supported target and reviewed plan revision. Reject body workspace/actor/role/mode/status/price/limit/counter/provenance claims and unknown privileged fields rather than mass-assign. Recognized demo mutation attempts deny regardless of owner cookie or CSRF token.

| Outcome | Required behavior under the existing API conventions |
| --- | --- |
| Success or fresh same-target no-op | `data`/`meta` with committed/current safe facts, revision and explicit changed/unchanged meaning. No charge/payment reference. |
| Missing/expired/ineligible private access | 401 authentication family under 12; retire appropriate access context. |
| Security/demo mutation or current new-command Pro/cap denial | 403; plan denial does not log the owner out. |
| Missing/out-of-scope linked target | Non-disclosing 404 family under 13/30. |
| Stale plan revision or downgrade blockers | Actionable 409 with safe current facts/categories; accepted plan unchanged. |
| Invalid target/revision/schema | 422 with safe field feedback; no partial plan update. |
| Authoritative storage/read/preparation unavailable | Sanitized service-unavailable outcome; no guessed plan/zero usage or false success. |

Document 30 fixes exact error types/codes, malformed-body handling and bounded blocker examples. Usage/blocker examples require authorized links and full category totals; list follow-ups retain the same workspace/state meaning. All private/demo API responses, including errors, use `Cache-Control: no-store`, safe DTO projection, request correlation and no raw persistence/control/session objects. Apply the owning API admission/resource bounds before implementation; no new throughput guarantee is selected here.

Safe operational logging may record route, outcome category, duration, correlation and permitted identifiers/old-new plan labels. Exclude session identifiers/tokens, passwords, private contact details, full bodies/URLs/query strings and raw driver errors. Persisted last-change actor/time is domain provenance, separate from operational log retention. There is no card/payment secret to collect or log.

## 10. Billing screen, state and accessibility

Show current plan and simulated mode prominently, one-owner model, active warehouse usage/cap, included benefits, illustrative USD/month prices and the no-payment explanation. Clearly mark the current plan. Private Starter has an explicit simulated upgrade action; private Pro has a downgrade preview/action and all current blocker categories. Do not hide a blocked downgrade behind an unexplained disabled control: provide readable reasons and legitimate navigation to warehouses/transfers.

Review identifies the target, current usage, any capabilities lost and the no-charge behavior before submission. Submission feedback distinguishes loading current data, valid zero usage, unavailable usage, blocked downgrade, pending change, stale review, accepted change, unchanged response, accepted-with-refresh-warning and uncertain outcome. An unavailable counter is never `0/limit` or an enabled eligibility conclusion. Blocker links are safe same-application targets under 28.

Use TanStack Query for current workspace/billing/usage/blocker state. Derive presentation from its authoritative facts instead of duplicating mutable plan flags in Context or local storage. Do not optimistically switch plan, create capacity or enable Pro commands while waiting. A background refresh cannot silently replace a reviewed target/revision; require deliberate re-review after material change. No payment form or additional subscription state store is introduced.

After accepted material plan change, invalidate/revalidate workspace/access entitlement, billing benefits/usage/blockers, warehouse selectors/capacity and affected transfer/report action availability under 07. Keep readable history cached only within the correct authorized scope; refresh it normally without hiding Pro-era records. Pro-only command admission always rechecks the server even if another tab has stale enabled controls. Returning focus/refetch can update a stale plan label without replaying a command.

A plan change within the same authenticated workspace does not rotate the CSRF token or create a new login identity under 12. Sign-out/private-demo transitions still retire query clients, forms and tokens according to 07/12/13. Capture access epochs so late plan responses/toasts/navigation cannot repopulate or change a newer context. Do not persist billing DTOs or command payloads in browser storage.

Use document 08's labeled comparison table/cards, semantic headings, keyboard operability, clear focus/error summaries, contrast/reflow and accessible state announcements. Keep currency/interval/simulation text visible on narrow layouts. Actual supported browser/assistive verification is owned by 28/34; a price screenshot alone cannot establish entitlement or downgrade correctness.

## 11. Module ownership and implementation dependencies

`backend/src/modules/billing/` owns catalog presentation, plan-change orchestration and usage/blocker composition. `workspaces/` retains the canonical plan/mode/revision/provenance/control persistence; `warehouses/` owns location/usage facts and `transfers/` owns unfinished lifecycle facts. Billing uses narrow collaborators with the same transaction session. Warehouse/transfer/report services use shared pure policy plus authoritative facts rather than importing billing controllers or creating a circular dependency.

Shared public schemas/types belong in `packages/contracts/src/`; frontend billing hooks/features and settings page wrappers follow document 04. Documents 29/30 must encode finite catalog/plan/mode values, public revision versus internal controls, safe usage/blocker/provenance DTOs and exact command classification. Document 31 must encode actual write conflicts/counter maintenance/retry behavior. No separate payment ledger, subscription database, job worker or external integration is required.

Document 12 owns initial private Starter provisioning and preservation of existing plans on reruns; 32 owns separate Pro sample setup. A normal deploy/seed rerun must not reset a private Pro owner to Starter, change illustrative prices into workspace money, create extra owners or clear downgrade blockers. Controlled migration/recovery, if required, belongs to 35/36 with explicit scope and reconciliation.

The planned [P11-S01 plan enforcement/simulation/downgrade sprint](Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S01_Plan_Enforcement_Simulated_Changes_and_Downgrade_Guards.md) owns integrated execution. Entitlement enforcement is required from each earlier warehouse/transfer/report implementation; this phase does not authorize temporarily unguarded APIs. The [P11-S02 demo sprint](Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md) and [P11-S03 landing sprint](Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S03_Landing_Page_Pricing_FAQ_and_Application_Screenshots.md) carry consistent sample/pricing copy. These links create no tasks or completion counts.

## 12. Acceptance coverage and independent oracles

| Existing coverage | Required observable assertions |
| --- | --- |
| FR-PLN-001; AS-012-C06 | Current plan/mode/revision, one seat, active usage, benefits, illustrative USD prices and no-payment copy agree with accepted server state before/after accepted, blocked and unchanged attempts. |
| FR-PLN-002; AS-011-C01 through AS-011-C03 | Starter includes ordinary operations/four reports and denies transfer/CSV/second warehouse; accepted Pro enables eligible actions up to three active warehouses and denies a fourth. |
| FR-WHS-001; BR-026; AS-011-C04, AS-011-C05 | Active/archived/bin/sample counting, final-slot contention, stale browser plans, shared warehouse create/archive/plan controls and authoritative usage reconciliation. |
| FR-PLN-003; BR-027; AS-012-C01, AS-012-C02, AS-012-C05 | Exactly-one and Draft/In Transit predicates, all blocker categories, zero-active rejection, legal cleanup, stale preview and real transaction ordering; no partial cleanup or plan update. |
| FR-PLN-004; AS-012-C03, AS-012-C04 | Required completed/cancelled/archived source history and accepted original-key results remain authorized after downgrade; new gated commands fail and conflicting payload reuse remains a conflict. |
| BR-023; AS-005; AS-012-C04 | Transfer accepted history/replay stays distinct from new admission; no repeated physical effect or state rollback. Nonphysical plan response loss uses D24-08 inspection, not an invented stock marker/replay promise. |
| FR-REP-003; AS-013-C06; AS-011-C02 | Export's fresh final Pro check and admitted-download boundary; Starter/demo denial, no private CSV exposure or recall claim. |
| NFR-003, NFR-004; AS-010-C01 through AS-010-C06 | Foreign IDs/usage/blockers, body authority claims, direct demo plan/CSV attempts with owner cookie, safe projections and retired-epoch responses disclose/mutate nothing outside permitted scope. |
| NFR-006 through NFR-008; AS-017-C07 through AS-017-C10 | Explicit loading/blocked/stale/uncertain/accepted-refresh states, keyboard/focus/contrast/reflow, dirty review handling and truthful action availability. |
| FR-ACC-001; AS-016-C04; AS-014-C01 | Normal provision/seed reruns preserve accepted plan, owner credentials and private edits; sample setup remains independent. |
| NFR-012, NFR-014, NFR-017, NFR-018; AS-018-C04 through AS-018-C07 | Isolated real-replica-set race/failure evidence, safe logs, workload qualification, actual contract/task/check mappings and explicit NOT RUN limitations. |

### Plan and downgrade oracle

Each row is an independent synthetic fixture unless a sequence is explicitly described. Use canonical active warehouse records and coherent domain history, not display counts injected into browser state.

| Fixture / command | Independently expected result |
| --- | --- |
| Starter, zero active; create first warehouse | Accept eligible create, usage 1/1. Competing distinct creates for this slot admit at most one. |
| Starter, one active; create second / new transfer / CSV | Direct API plan denials, no new warehouse/transfer/export or physical effect. Both-plan reports/orders/counts remain available. |
| Starter, valid reviewed upgrade | Pro accepted once with new plan revision/provenance, current usage unchanged; illustrative $29 USD/month, charge zero. |
| Pro, two active; competing distinct creates | At most one new warehouse, resulting usage at most 3/3. Archived warehouses/bins/sample records add no usage. |
| Pro, two active, no unfinished transfers; downgrade | Warehouse blocker only; plan/revision/provenance/history unchanged. |
| Pro, two active, Draft or In Transit; downgrade | Warehouse plus appropriate unfinished-state categories; retain source/stock/transit. No auto-cancel/archive. |
| Pro, one active, unfinished transfer policy input | Independent predicate denial in a labeled policy/anomaly fixture only; no claim of normal application reachability. |
| Pro, zero active, no unfinished; downgrade | Exact-one blocker; remain Pro. Initial/continued Starter at zero remains a valid setup state. |
| Pro, one active, only Received/Cancelled history; downgrade | Starter accepted. Read completed/archived history and accepted results; new transfer/CSV/second active warehouse denied. |
| Same current target with fresh revision | Unchanged response, no revision/provenance advancement or stock effect. |
| Any supported target with an old revision, including target matching current | Stale conflict; deliberate current-state review required. |

For a reachable historical sequence: on Pro, legitimately dispatch and fully receive a transfer between two active warehouses; clear/archive the extra warehouse only after all location/stock/open-work guards pass; downgrade with the remaining one. Retain genuine movements and accepted result linkage. Never erase transit, fake a zero count, archive an unfinished dependency or invent a terminal state to prepare the fixture.

Inject real plan/warehouse write races and transfer lifecycle/control races on an isolated replica set. For a valid-downgrade-versus-new-transfer case, distinguish pure admission-policy tests from reachable integration fixtures because a new transfer normally requires two active warehouses. Exercise reachable combined conflicts without weakening location rules, and assert the shared control writes rather than treating a sequential happy path as race evidence.

Separate cases cover two reviewed plan commands, upgrade/downgrade away-and-back freshness, missing authoritative reads, transient transaction conflicts, rollback after plan write/provenance failure, response loss before/after commit, later stale error, accepted-refresh failure and another tab's stale action. Assert exact old/new revision and last-change facts independently. No material plan change alters H/R/A, transit, currency lock, source states or movement counts.

Use Vitest for pure catalog/eligibility/blocker/classification assertions, Supertest for session/CSRF/authority/direct API outcomes, real isolated MongoDB integration for conditional/transaction races and Playwright for billing review/blockers/history/download/access transitions. Documents 34/37 own exact procedures, environment/revision, measured expected/observed results and limitations. No checks execute through this authoring request.

## 13. Remaining contracts and decision handoff

| Existing question/dependency | Established here | Remaining owning work |
| --- | --- | --- |
| Q-003 | Billing usage/blockers use a coherent observation; CSV retains the already selected 23 checkpoint/bounds and safe download behavior. | Exact metadata, blocker example/list bounds, DTO/error/download methods and measured read limits in 29/30/34/35. |
| Q-004 | Illustrative USD catalog is separate from workspace currency; simulation never locks/unlocks/converts business money. | Exact price/configuration/provenance types and presentation contracts in 26-30, preserving 12. |
| Q-006 | Material plan changes use reviewed plan revision; fresh same-target is unchanged, stale is conflict, and nonphysical uncertainty uses inspection rather than assumed stock replay. | Exact command/result/no-op/error schemas and revision/control algorithms in 29-31. Transfer accepted action identity remains 21/31. |
| Q-007 | Carry D23-08: no public sample CSV; private Pro CSV and four-report browsing on both plans remain required. | Consistent public copy/demo routes and direct denial checks in 25/30/34. |
| Q-008 | Downgrade resolves extra warehouses through existing legal archive rules; no cascade cleanup/activation or global order-completion requirement is added. | Exact scoped archive/blocker/control representation and reconciliation in 16/29-31/36. |
| Q-009 | Draft/In Transit unfinished; Received/Cancelled finished; exactly-one downgrade, shared plan/usage/unfinished controls, safe history/result access and independently labeled anomaly fixtures. | Concrete indexes, shared real writes/counter decisions, conflict ordering and real-race qualification in 29-31/34; controlled inconsistency recovery in 36. |
| Q-010, Q-011, Q-012 | Actual entitlement/UI/race/restore evidence is required; normal provisioning preserves plan and the demo is separate. | Runtime topology/resource budgets, supported browser matrix, seed/deployment/recovery commands and traceability in 29-37. |

Carry these choices into later owning specifications, plans and traceability when requested. Missing exact contracts remain dependencies for affected implementation. This step authors only this file; earlier documents, the index and implementation records remain unchanged.

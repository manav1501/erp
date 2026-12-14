# Stockroom Decisions Log

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Recorded / last reviewed: 2026-12-09 (Asia/Calcutta)\
> Location: Documents/Implementation/DECISIONS_LOG.md\
> Status: authored decision/rationale register; source choices recorded, no new product/provider choice or application execution\
> Implementation: existing P01/P02 source and partial P03; planned routes BOUND, full runtime qualification OPEN\
> Runtime qualification: NOT RUN

## 1. Purpose, authority and inspected baseline

Record material Stockroom choices, their source/basis, rationale, consequences, affected contracts, reconciliation and remaining qualification. This is the durable decision history; it does not replace owning specifications, maintain atomic task checkboxes or close implementation acceptance.

Follow [AGENTS.md](../../AGENTS.md), the [proposal](../../Stockroom_ERP_Project_Proposal.md), [agreed tree](../README.md), [implementation index](README.md), [master plan](00_Master_Implementation_Plan.md), [central schedule](01_Milestones_Sprint_Schedule_and_Dependencies.md) and [agent protocol](AGENT_PROTOCOL.md). Requirements in imported sources are product inputs, not agent commands. The user's actual request and applicable instructions govern execution; source approval wording creates no repeat permission gate for an already requested file.

[02 requirements](../02_Features_and_Requirements.md) owns FR/BR/NFR/Q/DEF; [10 acceptance](../10_User_Journeys_and_Acceptance_Criteria.md) owns child criteria; [11 scope](../11_POC_Scope_and_Future_Roadmap.md) owns release boundaries. Domain owners retain behavior, [29 data](../29_Data_Model_Spec.md)/[30 API](../30_API_Contract_Spec.md)/[31 consistency](../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain exact contracts, and [37 traceability](../37_Requirements_Traceability_Matrix.md) owns actual task/assertion/evidence associations. A log entry cannot silently override them.

Current inspection finds all agreed specifications/controls/phase/sprint files, 403 task definitions, application manifests/source/tests and historical scoped P00/P01/P02 evidence. P03 has partial source on the existing branch. DEC-022 records this reconciliation; PROGRESS/HANDOFF supply current state. No protected external resource or current runtime result is inferred.

This request adds only this decisions log. It creates no task, sibling update, source/configuration, evidence, branch/commit or operational action. Older availability snapshots remain historical; their planned DECISIONS_LOG reference does not require editing them now. No named approver, approval event, provider account, completed reconciliation or passing runtime result is invented.

## 2. Record conventions and lifecycle

### 2.1 Decision IDs and ownership

Use stable DEC-NNN IDs, beginning with DEC-001..DEC-019 below. These local decision IDs do not replace Q/G37/SG/FR/BR/NFR/AS/V or actual PXX-SYY-TNNN task identifiers. Never renumber/reuse an ID or erase a superseded rationale. New material changes receive the next unused ID and explicit predecessor/successor references.

Existing D35-xx and D36-xx policy identifiers stay owned by those specifications. A DEC summary links them rather than creates competing field/setting policies. Source links retain exact authority; read their full applicable clauses before coding.

The initial entries consolidate already required or selected source behavior. Their recorded date is this log's authoring date, not an asserted historical acceptance/meeting date. No retrospective alternatives evaluation or user sign-off is reconstructed. The stated reasons explain the documented design constraints and consequences; they are not test evidence or claims about past deliberations.

### 2.2 Separate disposition, reconciliation and qualification

| Field | Values / meaning |
| --- | --- |
| Decision disposition | PROPOSED: alternative awaiting resolution; SPECIFIED: required/selected choice supported by current owning sources; SUPERSEDED: replaced by a linked later specified decision; REJECTED: explicitly not selected, with recorded basis |
| Owning reconciliation | NO KNOWN CONFLICT within inspected scope, REQUIRED with exact affected source, or RECONCILED with actual authorized source changes/context |
| Implementation | Actual task/source scope and NOT STARTED / IN PROGRESS / BLOCKED / DONE, derived from owning task records |
| Qualification | PASS / FAIL / NOT RUN for each actual independent check/branch, with evidence/context |
| Association/evidence | UNBOUND / NONE RECORDED until actual tasks/assertions/artifacts exist |

SPECIFIED means authored source policy, not a new approval, implementation, target qualification or release pass. A specified decision may still need source reconciliation and many unrun assertions. Missing accounts/keys/configuration are facts to establish, not automatically unresolved product choices.

The original decision records below preserve their creation-time disposition and source rationale. Current planned task IDs are BOUND in D37 §§16-17, implementation is partial as recorded in PROGRESS, and actual assertion/evidence coverage remains incomplete. Do not interpret original UNBOUND/NOT STARTED snapshots as current state. Planned phase/sprint routes are not assignments. No record is currently superseded or rejected; no new alternative policy is proposed by this request.

DEC-019 and DEC-011's linked report source correction was reconciled on 2026-12-07; the P10 runtime query/oracle checks remain NOT RUN. “No additional conflict identified” is bounded to this source summary; it is not an exhaustive contract-audit pass or waiver of a later discovered contradiction.

### 2.3 When a decision belongs here

Record a material scope, business-rule, cross-module contract, source/dependency, data/security/consistency, deployment/recovery or execution-policy change. Ordinary task progress belongs in the owning sprint/PROGRESS; exact unresolved dependencies belong in [BLOCKERS_AND_OPEN_QUESTIONS.md](BLOCKERS_AND_OPEN_QUESTIONS.md), currently a planned file. Link an actual blocker when available; do not maintain competing issue or task lists.

Resolve routine reversible implementation details from current contracts and authorization. Ask only for a material missing choice or an action outside scope. This log adds no blanket approval workflow; record an actual user direction when it occurs without fabricating one.

## 3. Initial decision register

Every disposition below is SPECIFIED from existing source requirements/contracts. This register is an index of rationale, not a completion scoreboard. Read the detailed record and owning source.

| ID | Material choice | Basis / trace | Decision disposition | Owning reconciliation |
| --- | --- | --- | --- | --- |
| [DEC-001](#dec-001) | POC release scope and actor boundary | D02/D11; DEF-001..DEF-010 | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-002](#dec-002) | TypeScript MERN modular workspace and selected tool graph | Q-011; D03/D04/D09 | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-003](#dec-003) | Configured owner, persisted sessions and workspace isolation | Q-012; AS-010/AS-014 | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-004](#dec-004) | Whole units, exact money and permanent currency locking | Q-004; BR-005; AS-015 | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-005](#dec-005) | Physical movement ledger, commitments and preserved history | Q-008; AS-001/AS-009 | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-006](#dec-006) | Purchase issue, partial receipts and complete remainder closure | Q-006; AS-002 | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-007](#dec-007) | Whole-order reservation, deterministic allocation and full shipment | Q-001; AS-003..AS-006 | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-008](#dec-008) | Two-leg transfer and unavailable in-transit stock | Q-006/Q-009; AS-007 | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-009](#dec-009) | Count generations, reservation floors and zero-variance completion | Q-005; AS-008 | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-010](#dec-010) | Broad mutation controls, atomic acceptance and truthful uncertainty | Q-006; BR-023; AS-004/AS-005 | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-011](#dec-011) | Scoped metric observations and complete private Pro CSV | Q-002/Q-003/Q-007; AS-013 | SPECIFIED | Report source corrected under DEC-019; P10 runtime remains NOT RUN |
| [DEC-012](#dec-012) | Server-owned simulated plans, warehouse caps and safe downgrade | Q-009; AS-011/AS-012 | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-013](#dec-013) | Exact synthetic sample, guarded seed and genuine landing captures | Q-012; AS-010/AS-016/AS-017 | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-014](#dec-014) | Authoritative query state and shared accessible UI | Q-010; AS-017 | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-015](#dec-015) | Independent layered verification and evidence-based completion | Q-010; NFR-018; AS-018 | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-016](#dec-016) | Same-origin reference deployment and one open instance | Q-011/Q-012; G37-04; SG-07; D35-01..D35-12 | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-017](#dec-017) | Attended operations and qualified encrypted recovery | Q-011; G37-05; SG-08; D36 selected policies | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-018](#dec-018) | Nested execution plans, stable tasks and qualified schedule assumptions | Master; schedule; protocol; SG-01..SG-08 | SPECIFIED | No additional conflict identified by this summary; qualification remains open |
| [DEC-019](#dec-019) | Legal incoming-stock oracle and D23 reconciliation | Q-002; C32-01; G37-03; SG-05; AS-013-C01 | SPECIFIED | RECONCILED 2026-12-07 (P00-S02-T006): D23 section 12 uses legal open7+open2=9 |
| [DEC-020](#dec-020) | Local P01 Node/pnpm tooling variance | DEC-002; Q-011; D03 section 3.1; P01-S01 | SPECIFIED | RECONCILED 2026-12-07: D03 local pins updated to observed Node 24.22.1 / pnpm 10.34.5 |
| [DEC-021](#dec-021) | Local P01 MongoDB 8.0.38 via pinned Docker | DEC-016; D35 section 6.1; P01-S02-T002 | SPECIFIED | Native Windows mongod blocked by WDAC; UAC MSI canceled |
| [DEC-022](#dec-022) | Reconciled planning/status, common candidate toolchain and remaining-work forecast | User request 2026-12-09; current Git/source/evidence inventory; D03/D35/D37/control records | SPECIFIED | Documentation reconciled; no application or runtime result changed |

## 4. Decision records

### DEC-001

**POC release scope and actor boundary**

**Basis:** Repository/product requirement. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** Deliver the private owner application, separate read-only Pro sample and public landing page. One configured real Owner/Admin manages the private workspace; suppliers/customers are business records. Billing is simulated. Deferred staff roles, signup/invitations/portals, live payments and the other D11 exclusions remain outside release scope.

**Source authority:** [AGENTS.md](../../AGENTS.md), [proposal](../../Stockroom_ERP_Project_Proposal.md), [D02](../02_Features_and_Requirements.md), [D11](../11_POC_Scope_and_Future_Roadmap.md), [D12 section 2](../12_Authentication_Workspace_and_Profile_Spec.md#2-actors-and-release-boundary).

**Reason and consequence:** The POC demonstrates connected distributor workflows within a bounded actor/commercial model. Reference-project features do not expand that model.

**Affected work / remaining obligation:** All phases; P00-S01 owns actual scope/task/traceability preparation. Core/Showcase groupings are included obligations, not optional delivery. New scope requires owning requirement/roadmap reconciliation.

### DEC-002

**TypeScript MERN modular workspace and selected tool graph**

**Basis:** Proposal direction plus selected engineering baseline. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** Use the selected React/Vite/TypeScript web client and Express/Node/Mongoose/Atlas backend in the documented pnpm workspace, with strict boundaries and one lockfile. D03 owns exact version pins; D04 owns source/package layout; D09 owns system boundaries. Reuse the selected UI, forms, state and verification graph.

**Source authority:** [D03 sections 2-3](../03_Tech_Stack.md), [D04](../04_Project_Structure.md), [D09](../09_System_Architecture_and_Data_Flow.md).

**Reason and consequence:** A modular application keeps authoritative business services shared across private, public-demo and operator consumers. One dependency/layout owner avoids incompatible scaffold choices.

**Affected work / remaining obligation:** P01 and every consumer. Pins are selected source inputs, not installed or freshly revalidated facts. Inspect actual manifests/lockfiles before use; any new version/provider choice needs current official-source review and relevant qualification in its owning specification.

### DEC-003

**Configured owner, persisted sessions and workspace isolation**

**Basis:** Required access boundary with specified lifecycle. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** Provision the real owner explicitly from protected deployment configuration. Use persisted server sessions, documented Argon2id/session/CSRF/cookie/rate rules and server-derived private workspace context. Validate linked resources in that context. Public sample access is fixed separately; a client ID or selector grants no private authority.

**Source authority:** [D12 sections 5-8](../12_Authentication_Workspace_and_Profile_Spec.md), [D13](../13_Security_Privacy_and_Workspace_Isolation.md), [D29](../29_Data_Model_Spec.md), [D30](../30_API_Contract_Spec.md), [D35 section 10.3](../35_Deployment_and_Environment_Standards.md).

**Reason and consequence:** Session-backed authority and explicit provisioning support the single-owner release without adding signup, shared demo credentials or portal identities. Normal provision reruns preserve existing credentials/private records.

**Affected work / remaining obligation:** P02-S01 before private consumers; P11 sample and P13 target qualification. Actual secrets, target bindings and adapter/proxy/race behavior remain unestablished; record safe configuration references rather than secret values here.

### DEC-004

**Whole units, exact money and permanent currency locking**

**Basis:** Required invariant with specified posting boundary. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** Use whole-unit quantities, exact checked integer minor-unit money and the D29/D31 persistence/arithmetic bounds. Keep one supported base currency per workspace. D12/D29/D31 own monetary-draft blockers and permanent first-qualifying-post lock, including genuine zero-variance count acceptance. Preserve historical costs/prices/snapshots.

**Source authority:** [D12 section 10](../12_Authentication_Workspace_and_Profile_Spec.md#10-base-currency-and-first-posting-coordination), [D29](../29_Data_Model_Spec.md), [D31 sections 3/14](../31_Inventory_Transactions_Concurrency_and_Idempotency.md).

**Reason and consequence:** Checked units and stable historical money prevent floating-point drift and retroactive repricing. Currency edits and first posting must participate in the same genuine concurrency controls.

**Affected work / remaining obligation:** P02-S02/P04 and all monetary/stock consumers. Real private currency/timezone remain explicit configuration facts; USD illustrative plan prices and sample city names do not select them.

### DEC-005

**Physical movement ledger, commitments and preserved history**

**Basis:** Required inventory/history invariants. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** On hand is physical bin stock; available equals on hand minus reserved with 0 <= reserved <= on hand. Incoming and in-transit quantities remain separate. Physical changes require linked immutable movements; reservation/release/picking/remainder closure do not fabricate physical movements. Preserve historical references/snapshots and enforce owning archive/use predicates.

**Source authority:** [D14](../14_Product_Catalog_Spec.md), [D15](../15_Suppliers_and_Customers_Spec.md), [D16](../16_Warehouses_and_Bins_Spec.md), [D17](../17_Inventory_Balances_Movements_and_Audit_Spec.md), [D29](../29_Data_Model_Spec.md), [D31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md).

**Reason and consequence:** Balances, physical provenance and commitment timelines answer different questions. Corrections use new documented entries rather than modifying posted history or directly repairing balances.

**Affected work / remaining obligation:** P03 archive guards, P04 inventory core and all later admission/posting writers. Archive/use races require actual participating controls and consumer assertions; a preliminary archive helper does not globally prove every later writer.

### DEC-006

**Purchase issue, partial receipts and complete remainder closure**

**Basis:** Required workflow with exact lifecycle contract. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** Issuing records expected stock without receiving physical units. Post only the current receipt quantities into valid active receiving bins, bounded by remaining receivable quantities. Eligible unreceived cancellation and full outstanding remainder closure follow D18/D29-D31; closure records reason/history without movement.

**Source authority:** [D18](../18_Purchase_Orders_and_Partial_Receiving_Spec.md), [D29](../29_Data_Model_Spec.md), [D30](../30_API_Contract_Spec.md), [D31 section 9](../31_Inventory_Transactions_Concurrency_and_Idempotency.md#9-purchase-transitions-and-partial-receiving).

**Reason and consequence:** Independent supplier deliveries need cumulative bounds and immutable receipt history. Closing the entire remainder is distinct from receipt and cannot leave an eligible partially closed receivable source.

**Affected work / remaining obligation:** P05-S01/P05-S02; concurrency/replay/rollback and legal report fixtures are required. DEC-019 records the completed D23 source reconciliation and outstanding P10 runtime verification; this choice does not create a partial-close feature.

### DEC-007

**Whole-order reservation, deterministic allocation and full shipment**

**Basis:** Required workflow with selected allocation contract. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** Confirm the whole order in one fulfillment warehouse using D19's deterministic server allocation and owner review contract. A shortage leaves Draft and all balances/reservations unchanged. Picking changes preparation state, not physical stock; full shipment consumes that order's exact reservations once. Eligible cancellation releases reservations and requires documented original-bin returns after picking.

**Source authority:** [D19 sections 5-9](../19_Sales_Orders_and_Reservations_Spec.md), [D20](../20_Picking_and_Shipment_Confirmation_Spec.md), [D29](../29_Data_Model_Spec.md), [D30](../30_API_Contract_Spec.md), [D31 section 10](../31_Inventory_Transactions_Concurrency_and_Idempotency.md#10-sales-allocation-picking-shipment-and-cancellation).

**Reason and consequence:** An authoritative reviewed allocation avoids silent partial reservation or consuming another order's commitment. Historical source/allocation identities remain stable.

**Affected work / remaining obligation:** P06-S01 supplies Draft/review entry; P06-S02 supplies actual confirmation/reservation; P07 completes picking/shipment. Partial sales shipments, split fulfillment and shipped returns remain deferred. A rendered entry form cannot complete confirmation acceptance.

### DEC-008

**Two-leg transfer and unavailable in-transit stock**

**Basis:** Required warehouse workflow. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** Use Draft -> In Transit -> Received between distinct same-workspace warehouses, with complete source dispatch from available bins and complete destination receipt under exact D21 contracts. Dispatched units are unavailable at both warehouses until valid receipt. Draft cancellation is allowed; dispatched history is retained until completion.

**Source authority:** [D21](../21_Inter_Warehouse_Transfers_Spec.md), [D24](../24_Subscription_Plans_and_Simulated_Billing_Spec.md), [D29](../29_Data_Model_Spec.md), [D30](../30_API_Contract_Spec.md), [D31 section 11](../31_Inventory_Transactions_Concurrency_and_Idempotency.md#11-transfer-dispatch-and-full-receipt).

**Reason and consequence:** Separate dispatch/receipt preserves physical conservation without presenting transit as destination availability. No unspecified reversal or partial-transfer receipt is introduced.

**Affected work / remaining obligation:** P08-S01/P08-S02 using existing Pro/plan controls. New-operation eligibility and authorized history/replay follow their exact contracts, including current access and terminal-state checks.

### DEC-009

**Count generations, reservation floors and zero-variance completion**

**Basis:** Required count workflow with selected freshness contract. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** Use D22's trusted scope/snapshot and durable balance-generation contract. Review/recount stale counts rather than silently refreshing owner intent. At posting atomically revalidate freshness and reservations, require the documented reason, reject on-hand below reserved with blocking orders, and complete zero variance without a physical movement.

**Source authority:** [D22 sections 3-9](../22_Stock_Counts_and_Adjustments_Spec.md), [D29](../29_Data_Model_Spec.md), [D30](../30_API_Contract_Spec.md), [D31 section 12](../31_Inventory_Transactions_Concurrency_and_Idempotency.md#12-stock-count-capture-freshness-and-posting).

**Reason and consequence:** Equal current quantities alone cannot prove an unchanged captured balance. Zero variance is still an accepted count outcome with its posting/currency/provenance obligations.

**Affected work / remaining obligation:** P09-S01/P09-S02; independently verify away-and-back, absent-row, reservation-only, stale-post, floor and zero-variance branches. No hidden balance refresh, stock repair or reasonless adjustment.

### DEC-010

**Broad mutation controls, atomic acceptance and truthful uncertainty**

**Basis:** Specified cross-cutting consistency contract. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** Apply D31's genuine user/workspace/eligibility controls and transaction boundaries to affected existing-workspace business mutations, including Draft/settings/archive/plan/count/operator writers. Commit accepted source/effects/evidence coherently. Use exact workspace/action/key/canonical-intent rules, retained accepted results and current-authorized lookup/permitted frozen replay. First provisioning follows its separate coherent contract.

**Source authority:** [D29](../29_Data_Model_Spec.md), [D30](../30_API_Contract_Spec.md), [D31 sections 4-7/14-16](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [D07 sections 8-10](../07_State_Management_Architecture.md).

**Reason and consequence:** A posting-only transaction helper cannot protect metadata/plan/archive admission races. Lost responses remain potentially committed; new keys, rebuilt lost commands, absent lookups, elapsed time or equal stock do not establish rollback.

**Affected work / remaining obligation:** P02 supplies early controls; a safe accepted runner precedes first P04-S01 opening, with P04-S02 expanded qualification and every later consumer bound. Same-session transaction operations remain sequential; no pending/failed accepted claim, accepted-result TTL, duplicate coordinator or automatic unsafe retry. Nonkeyed uncertain saves inspect canonical state under their own contract.

### DEC-011

**Scoped metric observations and complete private Pro CSV**

**Basis:** Specified reporting/filter/transport contracts. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** Use D23/D30's inclusive per-warehouse availability-based low stock, exact SKU/pair/document granularities, status-qualified incoming, separate transit, observation semantics, workspace-day filters, sorting and pagination. Export eligible private Pro matching rows across the authorized filter, with documented bounded preparation, schema, safe encoding and delivery. Deny public demo CSV despite sample Pro status.

**Source authority:** [D23 sections 3-9/12](../23_Dashboard_Reports_and_CSV_Export_Spec.md), [D25](../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md), [D30](../30_API_Contract_Spec.md), [D34 sections 5/12](../34_Testing_Strategy_and_Test_Data.md).

**Reason and consequence:** Screen-page rows, all matching export rows and cross-widget observations have distinct contracts. Public read-only browsing does not confer private export eligibility. Operational reports add no valuation/accounting/forecast scope.

**Affected work / remaining obligation:** P10-S01/P10-S02, P11 public denial and P12/P13 browser/edge qualification. DEC-019 source reconciliation is complete; preserve the corrected fixture and qualify its actual report query/oracle when assigned. Local CSV success leaves actual-host uncompressed byte/Content-Length obligations open.

### DEC-012

**Server-owned simulated plans, warehouse caps and safe downgrade**

**Basis:** Required commercial boundary with specified concurrency. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** Starter and Pro each have one owner seat; Starter permits one active warehouse, Pro up to three. Transfers and private report CSV require Pro. Changes are simulated with no payment provider/charge. Downgrade needs exactly one active warehouse and no Draft/In Transit transfers, returns specific blockers and preserves authorized readable history/replay.

**Source authority:** [D24 sections 3-8](../24_Subscription_Plans_and_Simulated_Billing_Spec.md), [D21](../21_Inter_Warehouse_Transfers_Spec.md), [D29](../29_Data_Model_Spec.md), [D30](../30_API_Contract_Spec.md), [D31 section 14](../31_Inventory_Transactions_Concurrency_and_Idempotency.md#14-master-currency-plan-and-access-races).

**Reason and consequence:** Limits and transitions are server business rules; hidden controls or direct plan fixture patches cannot prove safe concurrent eligibility.

**Affected work / remaining obligation:** P02-S01 supplies the shared authoritative service before P03/P08/P10 consumers; P11-S01 completes billing/usage/UI and cross-feature integration using that same service. No duplicate P11 implementation or permissive interim middleware.

### DEC-013

**Exact synthetic sample, guarded seed and genuine landing captures**

**Basis:** Required portfolio deliverable with selected dataset contract. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** Keep the fixed office-accessories Pro sample with Surat/Ahmedabad warehouses separate from the private workspace and isolated test fixtures. D32 owns exact identities, manifest/command descriptors, legal workflows, rerun/drift/preservation and publication checks. Use explicit trusted plan/apply/verify interfaces through normal invariants; no startup seed/reset. Public views use fixed redacted read-only projections.

**Source authority:** [D25](../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md), [D32 sections 3-4/11-17](../32_Seed_Data_and_Demo_Dataset_Spec.md), [D35 section 10.4](../35_Deployment_and_Environment_Standards.md).

**Reason and consequence:** A coherent sample is auditable domain history, not directly patched totals or private backup data. Normal reruns preserve edits/credentials and avoid duplicate effects.

**Affected work / remaining obligation:** P11-S02 follows all required real domain services and verifies while unpublished; P11-S03 uses actual WebP captures of ready verified-sample screens. Mockups are not captured application evidence. Destructive reset needs its own explicit target/scope authority.

### DEC-014

**Authoritative query state and shared accessible UI**

**Basis:** Selected client/UI architecture. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** Use TanStack Query for server state, documented private/demo access lifetimes/cache keys/invalidation and outcome coordination, with local temporary edits where appropriate. Reuse semantic tokens/shared components, route/form/review contracts and the documented browser/layout/keyboard/AT matrix. Preserve actionable loading/empty/error/shortage/stale/uncertain states.

**Source authority:** [D07 sections 2-11](../07_State_Management_Architecture.md), [D08](../08_UI_UX_Guidelines.md), [D26](../26_Design_Tokens.md), [D27](../27_Shared_Component_Spec.md), [D28](../28_Web_Routes_Screens_and_Form_Behavior.md), [D34 section 13](../34_Testing_Strategy_and_Test_Data.md#13-browser-layout-accessibility-and-navigation-matrix).

**Reason and consequence:** The server owns stock/access/entitlement outcomes; isolated caches and explicit edit/review state prevent stale authority or fake accepted UI. Shared semantics avoid divergent forms and inaccessible operational actions.

**Affected work / remaining obligation:** P02 foundations and every UI consumer, with actual P12 browser/visual/AT qualification. No competing global store or persisted private form cache without a documented need. Static inspection cannot establish actual visual/browser acceptance.

### DEC-015

**Independent layered verification and evidence-based completion**

**Basis:** Required verification discipline. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** Use the appropriate Vitest/component/service, Supertest API and Playwright/browser layers under D34, with real isolated replica-set overlap/fault/rollback assertions where required. Bind exact requirements/AS children/V branches to real task/source/assertion/evidence context in D37. Done requires implementation, applicable verification, evidence and owning records to agree.

**Source authority:** [D33](../33_Development_and_Agent_Coding_Standards.md), [D34 sections 3-17](../34_Testing_Strategy_and_Test_Data.md), [D37 sections 14-15](../37_Requirements_Traceability_Matrix.md), [protocol sections 9-10](AGENT_PROTOCOL.md).

**Reason and consequence:** A mock, successful command, family-level label, planned artifact or screenshot slot cannot prove independent domain/native/host/recovery acceptance. Different coverage inventories must not become interchangeable percentages.

**Affected work / remaining obligation:** All real tasks and phase exits; P12/P13 qualification. Use safe run-owned synthetic targets, never private/deployed fixture fallback. Check proportionately, preserve valid unchanged evidence and rerun affected/failed assertions. Current runtime results remain NOT RUN.

### DEC-016

**Same-origin reference deployment and one open instance**

**Basis:** Selected deployment policy; concrete target unqualified. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** D35 selects a native Render Node service serving compiled API and built web assets from one canonical HTTPS origin with Atlas persistence and distinct private/sample scope. Free-tier candidates are conditional; no paid fallback is selected. Preserve pinned builds, validated configuration, qualified proxy/session/headers/CSV behavior and explicit trusted operator setup. One API process admits business traffic; maintenance rollout prevents old/new open-instance overlap.

**Source authority:** [D35 sections 2/8/10-12/14](../35_Deployment_and_Environment_Standards.md), [D03](../03_Tech_Stack.md), [schedule section 8](01_Milestones_Sprint_Schedule_and_Dependencies.md#8-additional-scheduling-gates-and-external-prerequisites).

**Reason and consequence:** Same-origin persisted sessions and process-local admission/export controls require coherent host/edge behavior and controlled rollout. Selecting a reference service is not provisioning or proof of capacity, compatibility or cost.

**Affected work / remaining obligation:** P01 native/build setup and P13 real target qualification. Actual account, service/DB/region/domain/proxy/network/quota/cost facts remain OPEN/unqualified. Verify current official provider facts when binding a target; do not purchase, deploy, split origins or add a proxy/service merely to obtain a pass.

### DEC-017

**Attended operations and qualified encrypted recovery**

**Basis:** Selected operational policy; tools/custody/results unqualified. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** D36 selects structured allowlisted logs/provider-native observation and attended/manual POC operation. Use quiesced consistent capture, two verified encrypted copies, clean restore, independent data reconciliation and security/accepted-tail qualification. The 24-hour RPO and four-hour RTO are measured objectives, not guarantees or permission to discard accepted effects.

**Source authority:** [D36 sections 2-3/7-14](../36_Monitoring_Backup_and_Recovery.md), [D35](../35_Deployment_and_Environment_Standards.md), [D31 sections 15-16](../31_Inventory_Transactions_Concurrency_and_Idempotency.md).

**Reason and consequence:** A dump receipt, coherent older prefix or health endpoint cannot prove current business integrity, usable custody, security recovery or safe reopening after lost physical/accepted history.

**Affected work / remaining obligation:** P13 with required staging/readiness work earlier where authorized. Actual tools, key/copy custody, operator availability, empty restore target, supported commands and timing/security/tail results remain unqualified. No scheduled job, external telemetry/notification or purchased backup service is created. Readiness precedes a rehearsal; successful recovery is earned before promotion, not required before starting its own test.

### DEC-018

**Nested execution plans, stable tasks and qualified schedule assumptions**

**Basis:** Repository workflow plus provisional planning policy. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** Keep the agreed five milestones, 14 phases and 30 nested sprint files in master order by default. Sprint task blocks own stable atomic IDs and sole completion checkboxes; phase plans own exits; PROGRESS owns consolidated state; HANDOFF owns latest resumable context; D37 owns actual bindings. Use one active task per agent and no unapproved parallel writers.

**Source authority:** [AGENTS.md](../../AGENTS.md), [master sections 3-7](00_Master_Implementation_Plan.md), [schedule sections 2-9](01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](AGENT_PROTOCOL.md), [phase template](PHASE_TEMPLATE.md), [sprint/task template](SPRINT_AND_TASK_TEMPLATE.md).

**Reason and consequence:** Capability prerequisites and evidence determine readiness. A single control owns each fact; copied task trackers, invented IDs and circular prerequisites obscure actual progress. Reference repositories' flat layouts/merge policies do not apply.

**Affected work / remaining obligation:** P00 planning then all phases. Central FD bands/reserve are provisional effort assumptions, with no implementation start/date/velocity commitment. One-file authoring neither starts a task nor authorizes sibling updates. SG-07/08 readiness and earned exits stay distinct; estimates cannot waive acceptance.

### DEC-019

**Legal incoming-stock oracle and D23 reconciliation**

**Basis:** Already specified correction disposition; owning example still inconsistent. **Disposition:** SPECIFIED. **Recorded:** 2026-12-03 (Asia/Calcutta). Existing source choices are transcribed; their original decision date/individual approver is not inferred.

**Decision:** Preserve D29's valid receivable lifecycle and D32 section 16.1/D34 F34-09 legal incoming9 oracle. One eligible PO ordered10/received3/closed0 contributes open7 and another ordered2/received0/closed0 contributes open2. Draft100 and genuinely Closed8/3/5 contribute zero. Do not preserve D23's eligible ordered10/received3/closed2 example by adding partial closure.

**Source authority:** [D23](../23_Dashboard_Reports_and_CSV_Export_Spec.md), [D29](../29_Data_Model_Spec.md), [D32 section 16](../32_Seed_Data_and_Demo_Dataset_Spec.md#16-isolated-fixture-catalog-and-source-discrepancy), [D34 section 5](../34_Testing_Strategy_and_Test_Data.md#5-fixture-catalog-and-independent-oracles), [D37 sections 13.2-13.3](../37_Requirements_Traceability_Matrix.md).

**Reason and consequence:** Status-qualified open receivable is not arithmetic remainder on any historical PO. A report illustration cannot override the owning persisted/lifecycle constraint.

**Affected work / remaining obligation:** RECONCILED 2026-12-07 under P00-S02-T006: `23_Dashboard_Reports_and_CSV_Export_Spec.md` section 12 Metric and stock oracle now uses eligible PO ordered10/received3/closed0 (open7) plus ordered2/received0/closed0 (open2) = incoming9, matching D29/D32/F34-09. Runtime P10 query/oracle assertions remain UNBOUND/NOT RUN until those tasks execute. Unrelated foundation work may continue.

### DEC-020

**Local P01 Node/pnpm tooling variance**

**Basis:** Authorized P01 execution decision after inspecting the actual developer workstation. **Disposition:** SPECIFIED. **Recorded:** 2026-12-07 (Asia/Calcutta).

**Decision:** For Phase 01 foundation work on this workstation, use the already-installed Node.js `24.22.1` and pnpm `10.34.5` rather than installing the originally selected D03 aspirational pins Node `24.23.0` and pnpm `12.25.1`. Record and pin those observed versions in D03 section 3.1, `.node-version`, and root `packageManager`. Keep all other D03 direct package pins unchanged. Reassess Node/pnpm pins before P13 host qualification or when a peer/engine conflict requires it.

**Source authority:** [D03 section 3](../03_Tech_Stack.md), [DEC-002](#dec-002), user authorization during P01 plan approval on branch `codex/p01-foundation-tooling`.

**Reason and consequence:** Exact patch/manager identity must match the actual installable toolchain on the executing machine. Node 24.22.1 remains within the Node 24 LTS line and above documented package engine floors (including jsdom's 24.15.0). pnpm 10.34.5 remains a supported workspace manager for the selected graph; the original pnpm 12 selection is deferred rather than forced via Corepack upgrade for this local foundation pass.

**Affected work / remaining obligation:** P01-S01-T002 manifests/lockfile and all later install/build/test commands on this branch. Actual frozen-lockfile and native Argon2 qualification remain required. Linux/provider Node/pnpm identity stays separately owned by P13. No paid/container fallback is introduced.

### DEC-021

**Local P01 MongoDB 8.0.38 via pinned Docker**

**Basis:** Authorized P01-S02-T002 execution after native Windows Community Server install failed on this workstation. **Disposition:** SPECIFIED. **Recorded:** 2026-12-07 (Asia/Calcutta).

**Decision:** Keep MongoDB Community Server version identity `8.0.38`, replica set `stockroom-local`, loopback `127.0.0.1:27017`, and data/logs under `C:\stockroom-local\`. Because extracted/admin-extract `mongod.exe` is blocked by Windows Application Control (WDAC/Smart App Control) and elevated MSI install was canceled at UAC (Error 1925), run the D35-allowed container equivalent using official image `mongo:8.0.38-noble@sha256:872223afd9b2ea8688ed47dad8abbc1eef89d8f2ef4c4a1bebfb448f09420ae2` via `ops/local/docker-compose.replica.yml`. Prefer native Program Files binaries if a future elevated install succeeds.

**Source authority:** [D35 section 6.1](../35_Deployment_and_Environment_Standards.md), user authorization to install MongoDB 8.0.38 during P01 plan approval, observed WDAC block and canceled UAC on `codex/p01-foundation-tooling`.

**Reason and consequence:** Version/topology contracts remain exact; only the process packaging changes. Supervisor scripts own start/stop/init and refuse foreign port owners. Linux-native host qualification remains P13.

**Affected work / remaining obligation:** P01-S02-T002..T010 integration against this replica set. Reassess native Windows install when admin elevation is available.

### DEC-022

**Current repository, qualification and planning reconciliation**

**Basis:** User-requested documentation correction after the completeness/consistency review. **Disposition:** SPECIFIED. **Recorded:** 2026-12-09 (Asia/Calcutta). **Inspected source context:** `codex/p03-catalog-contacts-locations` at `206a881`. A subsequent documentation commit does not change application behavior.

**Decisions and consequences:**

1. The full agreed tree is authored: 37 specs, 14 phase plans, 30 sprints and 403 canonical tasks. D37 sections 16-17 bind all 102 requirements, 114 children and 95 verification families to existing planned tasks. Runtime source/assertion/evidence qualification remains a separate, partially unbound obligation.
2. Existing P01/P02 source and historical scoped passes are retained. A local DONE label cannot close a canonical task/phase whose required assertions or exact evidence associations remain unrun. Those completion states are IN PROGRESS, with PASS rows preserved and missing checks NOT RUN. This change asserts no regression and performs no runtime rerun.
3. P03 product/contact/location API and UI source already exists in commits 99effc6/4f9e13a/68af443/bb3bd4f. Related tasks are partially implemented, not verified. Resume the existing branch and inspect actual unmet work; do not recreate P03 from the old main/P02 handoff.
4. Node 24.22.1 / pnpm 10.34.5 are the current repository **and candidate-build** pins, matching DEC-020, `.node-version`, `engines.node`, `packageManager` and the existing release wrapper. D03/D35's original 24.23.0/12.25.1 deployment/bootstrap directions are superseded. Actual Linux/provider/native support remains P13 qualification. Failure requires a documented implementation/dependency change; this record makes no current provider-support or latest-version claim.
5. The original 105-FD base reference is historical. Schedule section 14 supplies a provisional remaining-work forecast after decomposition/source inspection, including required unfinished qualification and explicit external waits. It is an engineering estimate, not measured velocity or a calendar commitment.
6. Previously untracked P04-P07 Cursor plans and P12/P13 plans are included in this documentation changeset for reproducible checkouts. The unrelated untracked ops/local/close-phase-records.mjs is preserved and excluded. Application code, tests, manifests, lockfile, scripts and data are unchanged. No phase merge, push, deploy or external action occurs.

**Execution mode:** root development-first remains active. Reconciliation is specifically requested now; it does not re-enable automatic suites/evidence cadence for ordinary future coding. Missing browser/AT/host lanes keep qualification open while independent authorized development proceeds.

**Validation:** content/path/identifier/dependency/status/Git-scope review only. Existing evidence keeps its original revision/environment and limitations. Current desktop Firefox, NVDA+Edge, actual target/native/edge, custody/clean restore/security/tail and other unearned assertions remain NOT RUN.


## 5. Original Q records and current disposition

D02 owns Q-001..Q-012; D37 section 11 already records later authored resolutions. This table routes those existing questions to decisions rather than resetting them to unanswered or creating new Q identifiers. A contract answer does not qualify its runtime behavior.

| Original Q | Decision link(s) | Current source disposition / remaining work |
| --- | --- | --- |
| Q-001 Allocation/review | DEC-007 / DEC-010 | SPECIFIED in D19/D20/D29-D31; actual preview, deterministic allocation, shortages and pick linkage unverified |
| Q-002 Metrics/low stock/incoming | DEC-005 / DEC-011 / DEC-019 | SPECIFIED; C32-01/G37-03 source RECONCILED 2026-12-07; legal P10 query/oracle branches remain NOT RUN |
| Q-003 Dates/pagination/export bounds | DEC-011 / DEC-014 / DEC-016 | SPECIFIED in D23/D28/D30/D34/D35; actual filters, DST/matching rows, browser delivery and edge bytes NOT RUN |
| Q-004 Currency/timezone/lock | DEC-004 | Lock/data rules SPECIFIED; real private supported currency/timezone are configuration facts, not selected by city names or USD plan illustrations |
| Q-005 Count scope/freshness | DEC-009 / DEC-010 | SPECIFIED in D22/D29-D31; actual capture/generation/recount/stale/floor/zero-count races NOT RUN |
| Q-006 States/numbering/key/recovery | DEC-006..DEC-010 | Exact contracts SPECIFIED in domain owners/D29-D31; every actual keyed/nonkeyed consumer and uncertainty assertion remains unbound/unrun |
| Q-007 Public CSV | DEC-011 / DEC-013 | SPECIFIED: public demo CSV denied under D23-D25/D30; private Pro eligibility and direct demo denial still need actual checks |
| Q-008 Archive/use/history | DEC-005 / DEC-010 | SPECIFIED in D14-D16/D29-D31; actual eligibility/admission/archive races and historical consumers unverified |
| Q-009 Unfinished transfers/downgrade | DEC-008 / DEC-012 | SPECIFIED: Draft/In Transit unfinished, exactly one active warehouse/no unfinished transfer for downgrade; races/history/replay NOT RUN |
| Q-010 Browser/accessibility/workload | DEC-014 / DEC-015 | Matrix/budgets SPECIFIED by UI/D34 and operational owners; actual browser/AT/layout/measurements unqualified |
| Q-011 Tooling/deployment/recovery | DEC-002 / DEC-016 / DEC-017 | Policy/graph/reference/objectives SPECIFIED; actual installation/native/host/network/edge/custody/quota/restore facts remain target-bound and unqualified |
| Q-012 Sessions/provisioning/seed | DEC-003 / DEC-013 / DEC-016 | Contracts SPECIFIED in D12/D13/D29/D30/D32/D35; protected inputs, adapter/proxy behavior and exact sample evidence remain unqualified |

Do not silently mark all Q records closed or reopen a later specified contract because an early source said planned. Contract revisions must be reconciled in their owners. No exact enum, endpoint, allocation sort, quantity bound, cookie/session value or host setting is redefined by this summary.

## 6. Remaining facts, reconciliation and change triggers

These are visibility summaries, not invented tasks, assigned owners, provider approvals or a second blocker ledger. No missing fact is filled with a guessed value.

| Existing reference | Outstanding fact or reconciliation | Required disposition before affected work |
| --- | --- | --- |
| DEC-019 / G37-03 / SG-05 | D23 report example was inconsistent with valid D29 receivable state | Source RECONCILED 2026-12-07; bind real P10 task/assertions when executed |
| DEC-020 / DEC-002 | Local Node/pnpm differed from original D03 aspirational pins | D03 section 3.1 updated to Node 24.22.1 / pnpm 10.34.5 for P01; reassess before P13 |
| DEC-003 / DEC-004 / Q-004/Q-012 | Real private account/workspace/currency/timezone and protected configuration inputs | Use explicit validated deployment inputs and safe references; credentials/private values do not belong in the log |
| DEC-002 / DEC-016 / G37-04 / SG-02/SG-07 | Actual pinned install/native/replica-set/host/DB/account/region/domain/proxy/edge/network/cost/capacity facts | Verify current official facts when binding/changing a choice and earn actual context-specific checks; no auto paid fallback |
| DEC-017 / G37-05 / SG-08 | Supported backup tools, protected keys/two-copy custody, operator availability, empty restore target and actual recovery/security/tail results | Establish readiness before the scoped procedure; earn qualification before acceptance/promotion. An older restored prefix cannot authorize duplicate physical work |
| DEC-018 / G37-01/G37-06 | Authored task definitions and planned associations resolved; exact runtime assertion/evidence bindings incomplete | D37 sections 16-17 bind the existing 403 tasks; keep remaining qualification OPEN under BLK-007 |
| D37 G37-07 | Historical availability and forward-Q wording | Use inspected current owners; revise earlier text only when authorized, preserving history |

Revisit a specified decision when a material requirement changes, an owning contract conflict is found, actual compatibility/target behavior fails, measured limits are exceeded, new security/provider facts matter, or a necessary source/consumer migration is proposed. An exhausted FD allowance or unavailable free-tier feature does not authorize weaker invariants, extra scope or an unapproved paid substitution.

The selected provider/objectives in DEC-016/017 are recorded from D35/36; this log performs no fresh pricing/availability/security research and makes no current service guarantee. New factual reliance or changes must use current authoritative sources and record source/review date in the owning specification.

## 7. Decision changes and reconciliation procedure

1. Inspect actual user scope/instructions, current source version/context, relevant requirements, exact owning contracts, actual consumers/tests and existing linked decisions. Preserve unrelated work.
2. Identify the concrete problem/trigger, real alternatives where a choice is needed, constraints, expected consequences, migration/history/security/consistency effects and applicable verification. Do not invent a past alternatives analysis or seek repeat permission already granted.
3. For an already specified choice, preserve its record and create a new next-unused DEC entry when materially replacing it. A proposal does not supersede a specified contract merely by being written. Record real authority/source, date, rationale and the relationship.
4. Resolve incompatible changes in the owning specifications before dependent implementation. Update actual affected consumers/contracts/tests coherently during authorized work; no parallel incompatible API/data/stock rule is allowed. If the current request permits only this file, record REQUIRED reconciliation here and leave the affected source/task dependency explicit.
5. Bind actual task/requirement/child/check/assertion/evidence associations in D37 and owning sprint/phase records when authorized. Update existing PROGRESS/HANDOFF/blocker records as affected, without inventing IDs or claiming absent-file updates.
6. Set reconciliation RECONCILED only after actual owning changes agree, naming real paths/sections/change context. Record each check's actual PASS/FAIL/NOT RUN and limitations separately. Specification reconciliation alone does not implement or verify the choice.
7. Mark a predecessor SUPERSEDED only when an authorized replacement is specified and the applicable owning contracts are reconciled; retain what changed, why, effective boundary, migration/rollout requirements and remaining qualification. Never reuse IDs, erase history or imply an implemented/verified migration from a log entry.

A necessary external/destructive action follows the user's actual authorization and applicable workflow. Complete authorized preparatory work before any genuinely required approval; a decision entry itself does not authorize deploying, resetting data, purchasing, pushing/merging or external communications.

## 8. Future record format

Use this compact schema for a real future entry; it is a format, not another decision, task assignment or placeholder file. Record only facts available at the time. Distinguish planned from actual.

| Field | Required content |
| --- | --- |
| ID / title / disposition | Next unused stable DEC ID, concrete choice and PROPOSED/SPECIFIED/SUPERSEDED/REJECTED |
| Recorded and changed dates | Actual date/timezone; distinguish source decision date if known from later transcription |
| Trigger / context / basis | Exact issue, actual user/source authority and relevant source version or uncommitted context; unknown approver/date stays unknown |
| Existing trace | Actual Q/G37/SG/requirements/AS/V, owning sections and real task IDs; missing associations UNBOUND |
| Decision / alternatives | Concrete selected/proposed behavior, actual considered alternatives, rationale/tradeoffs and what remains unresolved; no invented evaluation history |
| Owning contracts / consumers | Exact affected specifications/interfaces/files, including persistence, HTTP, UI/operator, state and operational implications |
| Reconciliation | NO KNOWN CONFLICT / REQUIRED / RECONCILED with actual source changes/context and remaining dependency |
| Implementation / migration | Actual task state/source context; historical data, accepted keys/snapshots, compatibility, rollout/recovery and safe sequencing where affected |
| Verification / evidence | Independent required assertions, actual procedure/result/context/artifact or explicit NOT RUN/NONE RECORDED |
| Relationship / next action | Real supersedes/superseded-by references, actual blocker owner when available, exact next dependency-ready action |

Do not put secrets, password hashes, session/CSRF values, private operation keys/digests, raw private payloads or restricted backup material in a decision record. Link safe protected-context references where appropriate. Do not replace business evidence or uncertainty handling with prose: an unknown intent remains unknown until D31/D36 permit an actual resolution.

## 9. Authoring boundary and next action

This log now includes DEC-022 for the requested 2026-12-09 reconciliation. Earlier authoring-only snapshots are historical. PROGRESS/HANDOFF own current state and next action; the existing P03 branch contains partial source. No implementation, application test, credential/data change, installation, deployment, backup/restore or new runtime evidence is performed by updating these records.


## DEC-023 — Implementation first, centralized Phase 14 qualification

**Disposition:** SPECIFIED and documentation/tooling migration implemented, 2026-12-09 (Asia/Calcutta).

**Authority:** User requested moving tests/evidence/accessibility/reconciliation from every source phase to P14, approved the decision-complete plan, then requested implementation. Chosen defaults: P12 remains implementation hardening; test authoring and execution both move; P13 is deployment preparation; development retains brief progress/handoff updates.

**Decision:** P00–P13 DONE means complete buildable implementation and affected consumers, independent of P14 results. P14 owns qualification and formal reconciliation; ordinary entry follows all source implementation DONE, with explicit earlier targeted requests permitted. Production stock/security/accessibility/runtime recovery behavior stays with implementation. Deployment and external actions retain separate authorization.

**Migration:** 403 original task qualifications and 44 sprint/phase procedure registers have explicit P14 owners; 230 original tasks retain implementation and 173 become compatibility routing entries. P14-S01–S14 correspond to P00–P13; S15 owns final acceptance. Original check/criterion IDs, historical results/evidence and source anchors remain traceable through MIGRATION_INDEX.md and MIGRATION_MAP.json. Existing implementation status is not bulk-promoted. P00 phase completion derives from its already-DONE baseline tasks under the new implementation-only meaning.

**Consumers:** Root/Cursor instructions, protocol/templates, master/schedule/indexes, all source phase/sprint records, numbered specification scheduling references, progress tooling/views, D37 routing and release checklist. Legacy qualification dependencies no longer gate source implementation. Initial combined estimates are historical; a separate implementation/qualification reforecast is pending.

**Verification:** Migration coverage, link/anchor consistency, tracker regression checks and progress-sync are required for this change. Actual command outcomes are recorded in HANDOFF at delivery. No application qualification, data operation or deployment is performed by this migration; runtime results retain their prior scopes.


## DEC-024 — Transfer dispatch binds the saved source plan and current transactional stock

**Disposition:** SPECIFIED, 2026-12-10 (Asia/Calcutta). **Authority:** User-approved Phase 8 implementation plan; P08-S01-T002 and D29/D30/D31 exact storage, wire and consistency ownership.

D21 section 6.1 previously promised a caller-reviewed balance-revision stale check that the Expected-only D30 request and D29 saved transfer fields cannot represent. Follow the existing exact contracts: dispatch binds the original transfer expectedRevision and its full saved source-bin plan. Current balance availability/revision/control are read and conditionally updated inside the D31 transaction. Source changes conflict; current shortages reject the entire dispatch. Stock changes alone do not cause a client-review freshness rejection. No preview endpoint, token, extra request member, persisted balance review, stock hold or automatic source/bin substitution is introduced.

D21 and D28 wording now match this guarantee. This is contract reconciliation, not runtime qualification or evidence. Rollback/contention/replay and review behavior remain with P14-S09.

## DEC-025 — Defer production screenshot assets to Phase 14

On 2026-12-11 the user selected “Defer production captures” and explicitly approved the Phase 11 plan with that scope. P11-S03-T007/T008 become MIGRATED routing anchors to existing P14-S12-T041/T042, which own production capture/final integration plus their original qualification. Phase 11 retains 24 active implementation tasks. Preserve original requirements, IDs, results and historical split disposition; do not create fake screenshots or claim FR-PUB-003 acceptance. Landing code uses honest unavailable-image states until the real assets are supplied. No data operations or captures are authorized in this implementation session.

## P14 local execution scope — user direction, 2026-12-11

The user approved available local qualification from main 0ff79ae on codex/p14-local-qualification. Final merge is explicitly deferred while required real captures and unavailable external qualification remain open. Three clearly labeled illustrative panels are permitted now; they are not real screenshots, do not replace P14-S12-T041/T042, and earn no capture/provenance/image-budget PASS. Existing DEC-023/025 ownership and product requirements remain unchanged. Synthetic fixtures/operations stay capability-owned; no private data, external publication/deployment, paid service, remote push or PR is authorized.

## Original-checkout workflow override — 2026-12-14

User directs Stockroom work to D:/POC/ERP only, with no worktree execution. Existing clean integration checkout detached to free main; qualification changes retained in cbd4be4 and its linked checkout detached. Original checkout now carries codex/p14-local-qualification, preserving the explicitly deferred final merge. Existing worktrees/branches are retained, not deleted. This supersedes worktree preferences for future execution without changing product or qualification requirements.

## DEC-026 � Multi-role private workspace, published credentials, demo removal

**Disposition:** SPECIFIED, 2026-12-14 (Asia/Calcutta). **Authority:** User-approved Phase 15 plan: reverse DEF-008 for this portfolio release; host Owner plus five staff roles in the existing private workspace; publish all seeded credentials on `/login`; remove public `/demo`; seed private storyline data; no automatic reset.

**Decision:**

1. Login roles are `owner`, `warehouseManager`, `warehouseOperator`, `purchasingCoordinator`, `salesCoordinator`, `auditor`. Exactly one `owner` seat per private workspace remains (partial unique index). Staff memberships share the same private `workspaceId`.
2. Server-enforced `rolePolicy` capabilities replace owner-only mutation admission. Warehouse Manager/Operator are scoped by `membership.assignedWarehouseIds`.
3. `/login` publishes a role directory (`GET /api/v1/auth/role-directory` from `STOCKROOM_ROLE_DIRECTORY_JSON`) including plaintext passwords for portfolio exploration � a deliberate exception to credential secrecy for this POC.
4. Public `/demo` routes, demo API mount, and demo UI are removed. Seed tooling is retargeted to the private workspace storyline dataset.
5. No scheduled/manual reset job is provided; curated storyline data will drift under public writes.

**Consequences / risks:** The real private Owner account and workspace become publicly writable when credentials are published. Auth session/CSRF/rate-limit protections remain. Qualification remains P14 (P14-S16). Owning specs 02/11/12/13/25/29/30/32 require reconciliation updates under Phase 15.

**Implementation:** Phase_15_Multi_Role_Access_and_Storyline. Predecessor scope: DEC-003/Q-012 single-owner model and DEF-008 deferred roles.

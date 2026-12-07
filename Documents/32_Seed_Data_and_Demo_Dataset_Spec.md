# 32 - Seed Data and Demo Dataset Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-03 (Asia/Calcutta)  
> Location: `Documents/32_Seed_Data_and_Demo_Dataset_Spec.md`  
> Status: selected dataset/fixture and rerun contracts; no seed scripts, data files, database records, users, captures or runtime verification created.

## 1. Purpose, authority and dataset boundaries

Define a reproducible office-accessories demonstration, its exact stock/source oracles, safe initialization/resumption and isolated verification fixtures. Follow the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [requirements](02_Features_and_Requirements.md), [acceptance specification](10_User_Journeys_and_Acceptance_Criteria.md) and [agreed tree](README.md). A source document's approval language is not a new execution instruction. This request authors only this specification.

[29_Data_Model_Spec.md](29_Data_Model_Spec.md) owns collections, fields, provenance, indexes and types. [30_API_Contract_Spec.md](30_API_Contract_Spec.md) owns strict payloads, IDs/revisions/numeric serialization, demo projections and errors. [31_Inventory_Transactions_Concurrency_and_Idempotency.md](31_Inventory_Transactions_Concurrency_and_Idempotency.md) owns genuine control writes, transaction boundaries, frozen intent equality and uncertain outcomes. Seeds must exercise those invariants through the same domain services. This file does not authorize direct balance patches, inserted fake movements, force transitions, credentials, public seed/reset endpoints or a second stock truth.

Read the relevant domain owners: [12](12_Authentication_Workspace_and_Profile_Spec.md), [13](13_Security_Privacy_and_Workspace_Isolation.md), [14](14_Product_Catalog_Spec.md), [15](15_Suppliers_and_Customers_Spec.md), [16](16_Warehouses_and_Bins_Spec.md), [17](17_Inventory_Balances_Movements_and_Audit_Spec.md), [18](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [19](19_Sales_Orders_and_Reservations_Spec.md), [20](20_Picking_and_Shipment_Confirmation_Spec.md), [21](21_Inter_Warehouse_Transfers_Spec.md), [22](22_Stock_Counts_and_Adjustments_Spec.md), [23](23_Dashboard_Reports_and_CSV_Export_Spec.md), [24](24_Subscription_Plans_and_Simulated_Billing_Spec.md) and [25](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md). Preserve [state/privacy](07_State_Management_Architecture.md), [routes/forms](28_Web_Routes_Screens_and_Form_Behavior.md), the [stack](03_Tech_Stack.md) and [source layout](04_Project_Structure.md).

| Data class | Purpose / target | Separation rule |
| --- | --- | --- |
| Public demonstration | One explicitly bound synthetic Pro workspace, Surat/Ahmedabad, dataset below | No owner login/session; independent allowlisted public reads only |
| Real private workspace | Configured owner and actual business records | Provision under 12/35; never populate, copy, reset or reprice through demo seed |
| Isolated test fixtures | Named independent valid/invalid/fault cases under section 16 | Run-owned test database/workspaces, synthetic runtime credentials; never published as demo |
| Performance/export-limit fixtures | Measured representative and limit-bound workloads | Explicit isolated target; not extra rows appended to the public dataset |

The public demo is not the transaction test suite. It intentionally retains useful unfinished work and low stock. It does not demonstrate a successful downgrade, expose writable controls or claim that seeded states establish concurrency/security correctness. Planned [33](33_Development_and_Agent_Coding_Standards.md), [34](34_Testing_Strategy_and_Test_Data.md), [35](35_Deployment_and_Environment_Standards.md), [36](36_Monitoring_Backup_and_Recovery.md) and [37](37_Requirements_Traceability_Matrix.md) own implementation discipline, executed tests, command/environment controls, recovery and evidence.

## 2. Selected dataset decisions

| Decision | Selected v1 rule |
| --- | --- |
| D32-01 | Dataset key stockroom-office-demo, creation version 1; explicit target workspace, no automatic private/default target selection. |
| D32-02 | Sample workspace is active kind=demo, Pro/simulated, INR minorUnit=2 and Asia/Kolkata. These are sample choices, never private defaults. |
| D32-03 | Twelve products, two active warehouses, six active bins plus one archived unused bin, synthetic contacts and connected operations below. |
| D32-04 | All stock derives from one 19-line positive opening posting and real purchase/shipment/transfer/count actions. No stored totals, pending claims or direct balance import. |
| D32-05 | Deterministic server-assigned ObjectIds/embedded IDs plus fixed UUIDv4 action keys; identity excludes seed version. Human references still follow 29. |
| D32-06 | Full ordered command descriptors, including reviewed revisions, are reproducible from this manifest and target binding. Reruns never rebuild an old accepted intent from current edited records. |
| D32-07 | Each domain action is separately atomic under 31; the entire multi-step seed is resumable, not one giant transaction. |
| D32-08 | Normal rerun verifies/skips accepted work and preserves edits/archives. Incomplete work resumes only from an unambiguous, unchanged approved prefix. Drift/conflict/uncertainty stops new dependent writes. |
| D32-09 | Publish only after complete reconciliation/redaction review. Partial setup is unavailable to public reads; GET/startup/install never repairs or seeds it. |
| D32-10 | Planned business dates are fixed sample Day values; accepted/capture timestamps are actual trusted execution time, not backdated fake history. |
| D32-11 | Race/fault/26-row/CSV/DST/security/plan-anomaly cases use separate isolated fixtures with independent expected results. |
| D32-12 | Destructive replacement/reset and dataset upgrades require explicit scope and their reviewed operator procedure; ordinary apply never deletes or restores a baseline. |

These refine seed choices left to document 32. All quantities and money below are synthetic. Table integers denote exact whole quantities/minor units; 30 request adapters encode them as canonical decimal strings and revisions as strings. Store Long/BigInt, explicit nullable fields and bounded arrays under 29; no float rounding, fractional units or inferred currency conversion.

## 3. Controlled script responsibilities and admission

Use the planned `backend/src/scripts/seedDemo.ts` entry and server-only definitions under `backend/src/scripts/seedData/` from 04. Owner provisioning remains the separate `provisionOwner.ts`. Tests belong in established `backend/tests/`, root `tests/fixtures/` and their guarded helpers, not production/browser seed bundles. No such files or package scripts are created here. Document 35 owns exact runnable flags, environment names, secret injection and host invocation; inspect actual manifests before running anything.

Select three logical modes:

| Mode | Allowed behavior |
| --- | --- |
| plan | Read-only target/schema/index/manifest/prefix inspection; report proposed missing work, blockers and drift. No writes, index creation, status changes or session allocation. |
| apply | Explicit authorized sample setup/resume after the same preflight, using section 14 and domain coordinators. No private owner or destructive reset side effect. |
| verify | Read-only scoped reconciliation, expected baseline/drift classification and redaction readiness checks. It cannot fix a failed assertion. |

Before any mutation verify the configured connection/database/environment and intended replica-set topology, exact target workspace ID, expected dataset key and designated private binding. Reject missing/ambiguous target, target=private workspace, existing kind=private/disabled/wrong dataset, unexpected root identity or canonical-code collision, unsafe test/deployment target and absent required indexes/validators/transaction capability. The allowed initial state is either an absent explicitly authorized demo root or the matching existing seed-owned demo. Never choose first workspace, infer scope from a public query, borrow owner credentials, create a login-capable sample owner, or require a real password just to seed.

An existing sample must still have correct kind/active/Pro/simulated/currency/timezone and provenance for new work. If these drift, preserve them and report a blocker; do not auto-upgrade, reactivate or switch currency/timezone. Existing real owner/private records must remain untouched. Connection URIs, passwords/hashes, session/CSRF and private bodies stay out of console/evidence. Use safe target fingerprints and synthetic entity aliases; document 35 supplies the actual target-proof procedure, not a database-name substring alone.

Seed actor is `{kind:'seed',userId:null,displayName:'Sample Owner'}` with trusted support provenance, never an impersonated session. Internal services receive the explicit validated seed context and 31's workspace/control/session/deadline protocol. They still enforce Pro, current relationships, ranges, state, reservation floors, first-use rules and required evidence. This is an operator entry point, not authority obtainable through an HTTP header/body or public demo route.

Apply while the public demo is unpublished, stopped or served as unavailable through the deployment's explicit maintenance configuration. Create the root active/Pro as required for normal domain admission; do not bypass 31 by writing stock into a disabled workspace. Enable the public binding only after full verification. No new ready field, seed-complete fake posting, collection, scheduled reset or GET-side readiness repair is introduced. Document 35 must implement the publication/maintenance switch before a deployed seed run; partially completed data must not be advertised as a complete demo.

## 4. Manifest, stable IDs and reproducible command descriptors

### 4.1 Identity and creation provenance

Dataset key is `stockroom-office-demo`; manifest version=1, record creation seed.version=1, data schemaVersion=1 and operation intentVersion=1 are distinct concepts. Existing identity/provenance is not rewritten on rerun/version bump. Every newly created eligible business document carries exactly 29's `{datasetKey,entityKey,version}`. Workspaces have no workspaceId field; users have seed=null and none is created for this demo. Sessions are adapter-owned and never seeded. Embedded value objects get only their declared identity fields, no extra seed/_id fields.

Use the following exact deterministic ObjectId recipe for server-created demo records except the explicitly configured root:

```text
payload = JSON.stringify(["stockroom-seed-id-v1", datasetKey,
                          lowerCaseTargetWorkspaceId, kind, entityKey])
id = first 24 lowercase hexadecimal characters of SHA256(UTF8(payload))
```

The array is serialized without whitespace/BOM/newline; all five values are validated strings. `kind` is the canonical collection name for a document, or embedded.line / embedded.address / embedded.allocation / embedded.placement for an embedded identity. Entity keys below use lowercase ASCII dots/hyphens, not spaces/slashes. Omit seed version and mutable names/prices from the recipe. Root `_id` is the validated configured demo workspace ID; its seed.entityKey is workspace.sample. Actual human references are PO/RC/SO/SH/TR/CT/OP plus uppercase full source ObjectId under 29, never the planning aliases PO01/SO01/TR01/CT01 used in this specification.

| Record family | Seed entityKey / embedded identity convention |
| --- | --- |
| Product / supplier / customer | product.p01 through product.p12 / supplier.s01 through supplier.s03 / customer.c01 through customer.c04 |
| Warehouse / bin | warehouse.srt, warehouse.amd / bin.srt-a01 etc.; archived bin is bin.srt-z99 |
| PO / SO / transfer / count | po.po01..po07 / so.so01..so08 / transfer.tr01..tr04 / count.ct01..ct08 |
| Receipt / shipment | receipt.po01-r01, receipt.po02-r01, receipt.po06-r01, receipt.po06-r02 / shipment.so01, shipment.so07 |
| Balance | balance.<product alias>-<bin alias>, e.g. balance.p03-amd-a02 |
| Reservation | reservation.<so alias>-aNN, allocation index in its accepted deterministic plan |
| Sales event | event.<so alias>-rN, one event for its material source revision |
| Accepted operation | operation.op01..operation.op34, matching section 12 |
| Physical movement | movement.opNN-cMMM; contribution index in canonical accepted source/line/contribution order |
| Source line | <parent seed entityKey>.lNN; one-based source order in tables |
| Address / SO allocation | <contact seed entityKey>.main / <so seed entityKey>.aNN |
| Receipt line / placement | <receipt seed entityKey>.lNN / <receipt seed entityKey>.lNN.pNN |
| Shipment line | <shipment seed entityKey>.lNN; allocation identity remains original SO allocation |
| Transfer source / destination | <transfer seed entityKey>.lNN.aNN / <transfer seed entityKey>.lNN.pNN |
| Opening / count line | operation.op01.lNN in opening-table order / <count seed entityKey>.lNN |

The tuple-based balance name does not create balances for all combinations. Assign provenance only when an allowed workflow first creates that row; reuse it thereafter. Preset IDs are supplied by a trusted server ID factory to ordinary services, never accepted as new client IDs through 30. Its adapter maps logical new rows into 30's new-row/correlation semantics; request-local RowKeys are not persisted business/seed identity. Deterministic assignment is not permission to skip normal field/parent/uniqueness validation.

Preflight all generated IDs, references, seed keys and key lengths. Detect collisions within the manifest and against actual collections: matching seed identity must map to the expected record; a foreign/null-seed record at a derived ID/code is a conflict, not an adoption/overwrite opportunity. Retain 29's named seed/code/tuple/source/effect constraints. Global ObjectId collisions fail safely without foreign data disclosure; do not salt/reallocate silently. Reusing one generated identity in its declared references is required; a collision means distinct logical identities map to the same document identity or incompatible embedded slot. The root seed unique index permits one workspace.sample for this dataset per database; isolated test fixtures use their own database/dataset namespaces.

### 4.2 Frozen inputs and revisions

Compile an ordered server-only manifest containing target binding, entity/line/contribution mapping, every planned non-keyed transition, section 12's fixed operation keys and every normalized command input. It is a pure function of this v1 definition and explicit target, not a query that fills old payloads with current values. Verify its complete expected descriptors before first apply. A manifest digest may identify those definition bytes in operator evidence; it is not a new persisted business schema or an operation intent digest.

For each durable command, 31's V1 envelope/digest includes the original full input, source/workspace/action and meaningful reviewed revisions/array order. Reproduce it exactly on restart from the manifest, even if source state, default price, plan or stock later changed. No raw payload is added to posting_operations. Seed IDs/keys are not credentials, but this server-only registry must not ship in the browser, demo JSON, screenshots or routine logs.

Baseline active warehouse/bin/contact public revisions are 1. Products P02-P10 are revision 1 in the single opening input; its first-use control makes each revision 2 once. P01 first becomes used at PO01 Draft save and is revision 2 for subsequent sources/count; its final price edit makes revision 3. P11 becomes revision 2 at CT08 capture. P12 archives unused at revision 2 with unitLocked=false. All active P01-P11 end unitLocked=true. Group repeated references to one product within opening before applying its one material use change; a command must not conflict with its own unit-lock advancement.

Later PO/SO/transfer/count new selections use product revision 2, except first P01 PO01 and first P11 CT08 selections use 1. Snapshot versions preserve the reviewed fields before their own server use change. Source Drafts start at 1; material transitions advance once. Counts entered/reviewed/posted have revisions 2/3/4 and generation 1; source cancellation without entry is revision 2. Section 12 supplies original keyed expectedRevision and section 13 supplies balance freshness. Internal controls/timestamps are not a hard-coded edit/freshness counter and may not be reset to match a table.

### 4.3 Dates and money

All public sample monetary facts use INR/minorUnit=2. Prices below are integer minor units per whole catalog unit; exact line/order arithmetic is required. No tax, discount, freight, exchange rate, valuation or pack conversion is implied. The final catalog edit is deliberate historical-snapshot coverage, not implicit seed repricing.

Expected/ship Day values are fixed December 2026 illustration dates. Domain rules permit past planned dates; a later run preserves them and does not roll them forward or age/cancel work automatically. AcceptedAt/postedAt/createdAt/capture/review times are trusted actual execution instants under 31, not these planned dates. IDs remain stable despite actual run time. Compare report event dates against recorded observations; do not promise the demo contains movements in an arbitrary future Today filter. Controlled clocks/backdating belong only to explicit isolated fixtures, never an HTTP input or deployed seed shortcut.

## 5. Canonical public master data

### 5.1 Workspace and locations

Workspace name: **Stockroom Sample Office Supplies**. kind=demo, status=active, plan=pro, subscriptionMode=simulated, timezone=Asia/Kolkata, Currency={code:INR,minorUnit:2}. Initial/final settings revision=1 and planRevision=1; no simulated plan change is seeded. CurrencyLock is established by OP01 and remains its original provenance. Two active warehouses consume two of Pro's three places. Catalog ownerSeats=1 describes the plan, not a real sample login account.

| Alias | Code / name / description | Bins |
| --- | --- | --- |
| SRT | SRT / Surat / Sample Surat distribution warehouse | A-01 Primary stationery; A-02 Secondary stationery; B-01 Desk accessories |
| AMD | AMD / Ahmedabad / Sample Ahmedabad distribution warehouse | A-01 Primary stationery; A-02 Secondary stationery; B-01 Desk accessories |

Each listed bin is active, description="Synthetic sample bin" and parent/code immutable. Add SRT Z-99, name="Unused legacy bin", same description, then legitimately archive it before references/stock exist. There are seven bins total, six active; no archived warehouse. Repeated A-01/A-02/B-01 across warehouses are intentional parent-scoped identities. Never flatten them to one bin or infer parents from code.

### 5.2 Catalog

All product names are plain synthetic display labels, with category/unit exactly below. Defaults are initial values unless the final column specifies the one deliberate edit. SKU is immutable across archive.

| Alias / SKU | Name / category / unit | Threshold | Purchase / sales minor units | Final state |
| --- | --- | --- | --- | --- |
| P01 / PEN-BLUE | Blue Ballpoint Pen Pack / Stationery / pack | 10 | 1200 / 1800 initially; sales becomes 2000 at final edit | active |
| P02 / A4-PAPER | A4 Copy Paper / Paper / ream | 5 | 22000 / 28000 | active |
| P03 / NOTE-A5 | A5 Notebook / Stationery / piece | 8 | 4500 / 6500 | active |
| P04 / FILE-A4 | A4 Document File / Filing / piece | 6 | 2500 / 4000 | active |
| P05 / STAPLER | Desktop Stapler / Desk Accessories / piece | 3 | 9000 / 13000 | active |
| P06 / CLIP-BOX | Binder Clip Box / Stationery / box | 4 | 1800 / 2600 | active |
| P07 / TAPE-CLR | Clear Adhesive Tape / Stationery / roll | 5 | 3500 / 5000 | active |
| P08 / MARKER-BLK | Black Whiteboard Marker / Stationery / piece | 4 | 3000 / 4500 | active |
| P09 / USB-32GB | Sample 32 GB USB Drive / Digital Accessories / piece | 2 | 28000 / 39000 | active |
| P10 / DESK-ORG | Desktop Organizer / Desk Accessories / piece | 2 | 16000 / 24000 | active |
| P11 / LABEL-PACK | Label Sticker Pack / Stationery / pack | 0 | 6000 / 8500 | active |
| P12 / LEGACY-TRAY | Legacy Document Tray / Filing / piece | 0 | 10000 / 15000 | archived unused |

Create P12 active then use normal checked archive with no operational references. P11 has no opening stock: SRT stays a derived known zero; AMD gets a durable posted zero through CT08. Product creation itself supplies currency-bearing defaults even at zero values in other fixtures; do not treat zero money as currency-free.

### 5.3 Contacts and non-deliverable addresses

These are business records, never users. The table names/contact aliases are the public approved synthetic values. Each nonempty contact has one main address, label="Sample destination", recipient=its contact alias, line1="Sample address - not deliverable", line2=null, city as below, region="Gujarat", postalCode=null, country=IN. Address IDs derive from its contact.main key. PrimaryAddressId=main unless empty. Only C03 deliberately has no default shipping pointer despite a valid book.

| Alias | Business / contact alias | Email / phone, server sample only | City / shipping default / final status |
| --- | --- | --- | --- |
| S01 | Sample Stationery Supply / Sample Supplier One | supplier-one@example.com / DEMO-0001 | Surat / supplier has no shipping-default field / active |
| S02 | Sample Desk Goods Supply / Sample Supplier Two | supplier-two@example.com / DEMO-0002 | Ahmedabad / supplier has no shipping-default field / active |
| S03 | Sample Retired Supplier / null | null / null | empty book, primary null / archived unused |
| C01 | Sample River Office / Sample Customer One | customer-one@example.com / DEMO-0101 | Surat / main / active |
| C02 | Sample Metro Office / Sample Customer Two | customer-two@example.com / DEMO-0102 | Ahmedabad / main / active |
| C03 | Sample Campus Stores / Sample Customer Three | customer-three@example.com / DEMO-0103 | Surat / null / active |
| C04 | Sample Retired Customer / null | null / null | empty book, primary/default null / archived unused |

Create/archive S03/C04 through normal services with no dependencies. Phone values are intentionally non-dialable labels satisfying 15/30's digit/plain-text rule, not real numbers or E.164 claims. example.com is maintained for documentation by [IANA](https://www.iana.org/help/example-domains); no email delivery, lookup or external integration is required. Public projections omit email/phone and line1/line2/postal/default IDs even though the stored synthetic book is valid. Address snapshots use the copied same-contact main entry; no real private contact is ever sampled or anonymized into this workspace.

## 6. Opening manifest and physical provenance

OP01 is the single opening.post transaction, with reason exactly **Sample initial stock - reviewed office accessories dataset.** All rows are positive, line order below determines l01..l19 and contribution order. Product expectedRevision=1, selected warehouse/bin revision=1 in its frozen internal input. Active master controls, virgin zero/no-use/dependency checks, balance materialization, source evidence, physical contributions, currency lock and accepted identity follow 31 together.

| Opening line | Product | Bin | Quantity |
| --- | --- | --- | --- |
| 01 | P02 | SRT A-01 | 40 |
| 02 | P02 | AMD A-01 | 8 |
| 03 | P03 | SRT A-01 | 25 |
| 04 | P03 | SRT A-02 | 15 |
| 05 | P03 | AMD A-01 | 12 |
| 06 | P04 | SRT A-02 | 20 |
| 07 | P04 | AMD A-02 | 6 |
| 08 | P05 | SRT B-01 | 10 |
| 09 | P05 | AMD B-01 | 2 |
| 10 | P06 | SRT A-01 | 30 |
| 11 | P06 | AMD A-01 | 10 |
| 12 | P07 | SRT A-02 | 18 |
| 13 | P07 | AMD A-02 | 7 |
| 14 | P08 | SRT B-01 | 12 |
| 15 | P08 | AMD B-01 | 4 |
| 16 | P09 | SRT B-01 | 6 |
| 17 | P09 | AMD B-01 | 2 |
| 18 | P10 | SRT B-01 | 8 |
| 19 | P10 | AMD B-01 | 1 |

No P01/P11/P12 opening rows and no zero/negative opening are created. Each opening line creates one positive immutable opening movement, source=OP01's own accepted operation/OP reference, sourceLineId=contributionId=its opening line. This creates 19 balances/movements, not one combined stock row. Do not sum unlike SKU units into a headline stock quantity. Matching OP01 replay after later shipments/counts does not rerun virgin checks as a new posting or add stock again.

## 7. Purchasing scenarios

Planning aliases do not replace actual generated PO/RC references. Every PO line uses the initial catalog purchase cost, selected supplier.main address and one fixed receiving warehouse; products/lines listed in order. Header snapshots/amounts freeze on issue. Draft-only saved lines/progress and closed/cancelled history remain under 18/29. All expected dates are required Day values.

| PO | Supplier / warehouse / expected date | Line / ordered / unit cost | Required workflow and final state |
| --- | --- | --- | --- |
| PO01 | S01 / SRT / 2026-12-05 | P01 / 100 / 1200 | Issue; receive 60; close 40 remainder with reason; closed, revision 4 |
| PO02 | S01 / SRT / 2026-12-10 | P02 / 20 / 22000 | Issue; capture/review CT06 before intake; receive 5; partiallyReceived, revision 3, open 15 |
| PO03 | S02 / AMD / 2026-12-08 | P04 / 12 / 2500 | Issue only; issued, revision 2, open 12 |
| PO04 | S01 / SRT / 2026-12-12 | P07 / 10 / 3500 | Draft only, revision 1; no incoming expectation |
| PO05 | S02 / SRT / 2026-12-09 | P09 / 6 / 28000 | Issue then cancel before any receipt; cancelled, revision 3, issued stamp retained |
| PO06 | S02 / AMD / 2026-12-06 | P08 / 8 / 3000 | Issue; receive 3 then 5 under distinct keys; received, revision 4 |
| PO07 | S02 / AMD / 2026-12-11 | P10 / 2 / 16000 | Cancel unissued Draft; cancelled, revision 2, issued=null |

| Receipt alias / source | Received-now placement input | Preserved progress / physical contributions |
| --- | --- | --- |
| PO01-R01 / PO01 l01 | 60: SRT A-01=40, A-02=20 in that order | received60, later closedRemainder40; two positive movements |
| PO02-R01 / PO02 l01 | 5: SRT A-01=5 | received5, closed0, open15; one positive movement |
| PO06-R01 / PO06 l01 | 3: AMD B-01=3 | first accepted partial intake; one positive movement |
| PO06-R02 / PO06 l01 | 5: AMD B-01=5 | cumulative received8; one positive movement |

PO01 closure reason is exactly **Sample supplier remainder closed: no further delivery.** No receipt draft, over-receive, partial-close state or fake cancelled-line remainder is seeded. Five purchase movements come from four receipts. Incoming is only P02/SRT15 and P04/AMD12, not Draft/cancelled/closed/fully received quantities. PO01 remains ordered100/received60/closed40, not repriced or rewritten as ordered60.

The public main scenario deliberately splits 60 across two bins; its later shipment/count therefore has four physical contributions (+40,+20,-30,-1). It has the proposal's final warehouse H29, but is not the independent **single-bin, exactly-three-movement** proposal test oracle from 17/31. Keep that separate fixture unchanged.

## 8. Sales, reservations and shipment scenarios

Use catalog sales defaults **before** P01's final edit: SO01 retains 1800 per pack afterward. All customer/address selection is explicit: C01/C02/C03 main is copied for populated shipping; SO08 chooses null despite C03's valid book and therefore needs setup. Each order has one warehouse/date and distinct products. Greedy confirmation uses canonical bin code then ID, not manual transfer selection. Prices and addresses freeze at confirmation.

| SO | Customer / warehouse / ship date | Lines: product x quantity @ minor units | Required workflow / final state |
| --- | --- | --- | --- |
| SO01 | C01 main / SRT / 2026-12-07 | P01 x30 @1800 | Confirm, pick, full ship; shipped revision 4 |
| SO02 | C02 main / SRT / 2026-12-09 | P03 x10 @6500 | Confirm only; confirmed revision 2 |
| SO03 | C03 main / SRT / 2026-12-10 | P04 x6 @4000; P05 x2 @13000 | Confirm, pick complete two-line plan; picked revision 3 |
| SO04 | C02 main / AMD / 2026-12-11 | P09 x5 @39000 | Draft revision 1, preview shortage3 from available2; never partially reserve |
| SO05 | C02 main / AMD / 2026-12-08 | P06 x3 @2600 | Confirm then cancel with returnAcknowledgements=[]; cancelled revision 3 |
| SO06 | C01 main / SRT / 2026-12-08 | P07 x4 @5000 | Confirm, pick, acknowledge full return to original bin, cancel; cancelled revision 4 |
| SO07 | C02 main / AMD / 2026-12-07 | P02 x2 @28000 | Confirm, pick, full ship; shipped revision 4 |
| SO08 | C03 null shipping / SRT / 2026-12-12 | P10 x1 @24000 | Draft revision 1, shipping setup required; no confirmation attempt |

| Order | Complete recorded allocation, in source-line order | Final reservation / shipment facts |
| --- | --- | --- |
| SO01 | a01: P01/SRT A-01=30 | consumed; one shipment, tracking DEMO-SHIP-001, one negative movement |
| SO02 | a01: P03/SRT A-01=10 | active; no physical movement |
| SO03 | a01: P04/SRT A-02=6; a02: P05/SRT B-01=2 | both active; picked acknowledgements6/2, no physical movement |
| SO05 | a01: P06/AMD A-01=3 | released; no physical movement |
| SO06 | a01: P07/SRT A-02=4 | released; full picked-return acknowledgement4, no positive return movement |
| SO07 | a01: P02/AMD A-01=2 | consumed; one shipment, tracking DEMO-SHIP-002, one negative movement |

SO04/SO08 have no allocations/reservations. Public seed does not deliberately dispatch invalid confirmation commands to manufacture a failure record; preview/qualification can observe their honest shortage/setup state without changes. There are seven reservations: three active, two consumed, two released; quantities are never detached/reassigned. Exactly two shipments, two negative shipment contributions and 22 sales timeline events: eight draftCreated plus fourteen durable sales transitions. No draftUpdated event is created because these SO Drafts are not edited.

Source revisions/events are SO01:1/2/3/4, SO02:1/2, SO03:1/2/3, SO04:1, SO05:1/2/3, SO06:1/2/3/4, SO07:1/2/3/4 and SO08:1. Pick/full return acknowledgements persist through normal events/source cancellation, never pseudo-movements. Tracking strings are synthetic plain text, not carrier URLs.

## 9. Transfer scenarios and transit

All transfer creation/mutations are trusted Pro domain actions with distinct active warehouses and normal source/bin/current-stock checks. Lines each have one product/source allocation; destination placement IDs are generated only at accepted receipt.

| Transfer | Product / quantity / source allocation | Destination / workflow | Final facts |
| --- | --- | --- | --- |
| TR01 | P03 / 8 / SRT A-02=8 | AMD A-02=8; dispatch then full receive | received revision 3, source -8/destination +8, transit0 |
| TR02 | P06 / 5 / SRT A-01=5 | AMD, no destination placement before arrival; dispatch only | inTransit revision 2, source -5, transit5 |
| TR03 | P08 / 3 / AMD B-01=3 | SRT, no placement; Draft only | draft revision 1, no movement/reservation/transit |
| TR04 | P10 / 2 / SRT B-01=2 | AMD, no placement; cancel Draft | cancelled revision 2, no movement/transit |

TR01's manual source A-02 selection is allowed transfer planning, distinct from greedy sales allocation. Its units are not SO02's reservation in A-01. TR02's five boxes are unavailable at both warehouses until actual full receipt; AMD retains its original physical ten boxes. There are two unfinished transfers (TR02/TR03) and two active warehouses, so an actual downgrade is blocked by both categories. Do not archive a dependent warehouse or fake transfer completion to produce a downgrade showcase.

Three genuine transfer movements exist: TR01 dispatch/receipt and TR02 dispatch. Each uses transfer source/line and its own allocation/placement contribution/leg, affected warehouse for filtering and other warehouse only as counterpart. TR03/TR04 do not create movement or receipt/shipment records.

## 10. Count, variance, stale and known-zero scenarios

Each count has one fixed bin/product and generation1, stable l01, normal captured original/current snapshots and explicit saved counted input. No ordinary seed recount is needed. Counts below with entered values follow create -> save entries/reason -> review; posted ones then post. Capture/entry/review/cancel do not change stock freshness or create physical movement.

| Count | Fixed product / bin; captured H/R and balance revision | Counted / reason | Final state / observable result |
| --- | --- | --- | --- |
| CT01 | P01 / SRT A-01; H10/R0, rev4 after SO01 ship | 9 / Sample variance: one pen pack missing. | posted rev4, variance-1, balance becomes H9/rev5; one -1 movement |
| CT02 | P05 / AMD B-01; H2/R0, rev2 | 2 / null | posted rev4, zero variance, balance rev3; no movement |
| CT03 | P07 / AMD A-02; H7/R0, rev2 | 6 / Sample review: one tape roll requires recount. | reviewed rev3, variance-1, fresh/postable observation; H remains7 |
| CT04 | P09 / SRT B-01; H6/R0, rev2 | null / null | draft rev1, unentered, variance=null |
| CT05 | P04 / SRT A-02; H20/R6, rev3 after SO03 confirm | 4 / Sample count below reserved stock; investigate commitments. | reviewed rev3, variance-16, fresh but floor-blocked by SO03's6; H remains20 |
| CT06 | P02 / SRT A-01; H40/R0, rev2 before PO02 receipt | 39 / Sample earlier paper observation; recount required. | reviewed rev3 then becomes stale when PO02 intake makes H45/rev3; no post/automatic recount |
| CT07 | P10 / AMD B-01; H1/R0, rev2 | null / null | cancel unentered Draft; cancelled rev2, stock unchanged |
| CT08 | P11 / AMD B-01; H0/R0, new durable rev1 | 0 / null | posted rev4, zero variance, balance rev2 and firstUse=count.post; no movement |

CT05 is legitimately reviewable but not postable. Its blocking reservation is an existing order allocation, not an invented count-owned hold. CT06 remains stored Reviewed with historical review; read eligibility is stale, not a new status. Its entered39 is never applied to H45. CT03 intentionally leaves an actionable valid review that public visitors still cannot post.

CT02/CT08 show two kinds of zero completion: already used physical stock and a never-stocked durable zero. They advance real balance freshness under 31 without fabricating zero movements. CT08 creates P11's one real AMD balance; SRT/P11 and AMD/P01 stay absent derived zeros. No GET is allowed to materialize them. Normal rerun cannot repeat a zero post, overwrite capture revisions or turn a stale count into a fresh review.


## 11. Ordered construction and non-keyed steps

Execute the following manifest order. It is deliberately sequential, not a parallel seed writer or a single atomic transaction. Before each new step, verify its recognized predecessor and frozen selection/source baseline under 31. Each checked domain action commits its own required source/stock/reservation/history/control/provenance atomically. Public readiness is a later operational verification, not another fake inventory action.

| Stage | Ordered work / prerequisite | Completion facts |
| --- | --- | --- |
| S00 | Validate explicit target, definitions, ID/key collisions, schema/index/topology, planned prefix and publication state | Read-only admissible plan; no private mutation |
| S01 | Create root; SRT then AMD; SRT A-01/A-02/B-01/Z-99 then AMD A-01/A-02/B-01; P01..P12; S01..S03; C01..C04; archive Z-99, P12, S03, C04 | Full masters and four legitimate unused archives; active selections/revisions as section 4 |
| S02 | OP01 opening, all 19 lines together | 19 genuine stock contributions and first currency lock |
| S03 | Create PO01, issue OP02, receive OP03, close OP04 | Closed PO/receipt with immutable original quantities |
| S04 | Create SO01, confirm/pick/ship OP05..OP07; create CT01, save9/reason, review, post OP08 | P01 SRT bins become9 and20; no reserved units |
| S05 | Create PO02 and issue OP09; create CT06, save39/reason, review while balance is40/rev2 | CT06 valid historical review at this point |
| S06 | Receive PO02 OP10 | P02 SRT H45/rev3; CT06 is now stale without altering it |
| S07 | Create PO03/issue OP11; create PO04 Draft; create PO05/issue OP12/cancel OP13; create PO06/issue OP14/receive OP15 then OP16; create PO07/cancel OP17 | All seven PO states/four receipts complete |
| S08 | SO02/create+OP18; SO03/create+OP19/20; SO04/create only; SO05/create+OP21/22; SO06/create+OP23/24/25; SO07/create+OP26/27/28; SO08/create only | Eight SOs, full history/reservation/shipment facts |
| S09 | TR01/create+OP29/30; TR02/create+OP31; TR03/create only; TR04/create+OP32 | Four transfer states, one unresolved transit contribution |
| S10 | CT02/create/save2/review+OP33; CT03/create/save6/reason/review; CT04/create only; CT05/create/save4/reason/review; CT07/create/cancel; CT08/create/save0/review+OP34 | Eight counts total, including earlier CT01/CT06; CT08's durable zero exists |
| S11 | Deliberate P01 default sales price edit1800->2000 at original product revision2 with Currency context | Product revision3/default2000; SO01 still1800, no stock/event/posted-history rewrite |
| S12 | Read-only full reconciliation, baseline/drift and public projection review, then authorized publication under 35 | No seed-complete posting/ready field; evidence separate from actual screen captures |

Non-keyed creates use strict valid Draft/master/count inputs and stable server-assigned seed IDs. Material count saves/reviews and the final price save retain their original expectedRevision; no automatic rebase. Every count here has one l01, generation1; save goes from1 to2, review2 to3, post3 to4, while unentered cancel goes1 to2. Review reason/null follows section 10. No intermediate count history is fabricated.

SO confirm inputs include the exact complete allocations from section 8, original SO revision1, binRevision1, deterministic tuple balance IDs and the balanceRevision listed in section 12. Each quantity is an InPositiveQty string. All receipt/transfer placement BinSelect inputs use expectedRevision1. Pick/cancel returns use exact accepted allocation IDs; create/request-local row correlation is not substituted for them. The normal shared schemas and genuine controls still validate these compiled descriptors.

## 12. Fixed durable operation registry

These UUIDv4 keys were allocated once for this synthetic manifest; retain them verbatim in its server-only implementation. They are namespaced by workspace/action and grant no access. OP aliases identify actual posting_operations IDs derived by section 4; they are not keys, display references or HTTP request IDs. All headers/internal key fields use canonical lowercase. All inputs are section 4's frozen V1 normalization, not just the shorthand cells below.

| Step | Action | Source | expectedRevision | Additional frozen input | operationKey |
| --- | --- | --- | --- | --- | --- |
| OP01 | opening.post | opening self-source | — | 19-line input, section 6 | 74b0f14f-0e8b-4f14-8ef1-09a53d9df0d7 |
| OP02 | purchase.issue | PO01 | 1 | Expected | 42cb7cfd-5673-4db3-879f-1d7676d08107 |
| OP03 | purchase.receive | PO01 | 2 | 60; SRT A-01=40, A-02=20 | 00024ae6-8593-4335-b8e2-6167bcb5c27e |
| OP04 | purchase.close | PO01 | 3 | Exact closure reason, section 7 | e904c817-0e35-4657-b358-fc9b4ea70902 |
| OP05 | sales.confirm | SO01 | 1 | a01=30; balance rev2 | b21ffa1d-bc43-4169-b97f-0d59de6620f0 |
| OP06 | sales.pick | SO01 | 2 | a01 acknowledgement30 | 25acb436-3d50-4c54-ad7e-d4f66867d4e3 |
| OP07 | sales.ship | SO01 | 3 | DEMO-SHIP-001 | 91ea9877-f29e-4a0a-b2f5-fdf09fde1957 |
| OP08 | count.post | CT01 | 3 | snapshotGeneration=1 | 970075de-9620-4656-bcc0-c40bd73020a5 |
| OP09 | purchase.issue | PO02 | 1 | Expected | e6e74368-e6ac-4464-b3f8-5bd340c47efe |
| OP10 | purchase.receive | PO02 | 2 | 5; SRT A-01=5 | c017174c-f864-4df2-a7a6-e5448dbc376f |
| OP11 | purchase.issue | PO03 | 1 | Expected | 09bc216d-03fb-4381-aa27-d47d944e0370 |
| OP12 | purchase.issue | PO05 | 1 | Expected | fcb08d97-7f58-4885-a785-1ad0b9c05d06 |
| OP13 | purchase.cancel | PO05 | 2 | Expected | 6e8589a6-02f2-4cee-b37c-30afe4a5076a |
| OP14 | purchase.issue | PO06 | 1 | Expected | ffec3b8f-7903-4514-9da1-0e90795c8441 |
| OP15 | purchase.receive | PO06 | 2 | 3; AMD B-01=3 | 863793c7-ba0e-4495-8ce2-c9a44f7d56d6 |
| OP16 | purchase.receive | PO06 | 3 | 5; AMD B-01=5 | 4b452901-b3f9-4ff9-99f2-a78882af6aaf |
| OP17 | purchase.cancel | PO07 | 1 | Expected | 131009b7-793c-4695-b6ac-9db7f2e42c08 |
| OP18 | sales.confirm | SO02 | 1 | a01=10; balance rev2 | 22cbd9ae-5c96-4975-8115-e687151d91e8 |
| OP19 | sales.confirm | SO03 | 1 | a01=6, a02=2; both balances rev2 | cdf753d1-5708-49b4-b83c-c0c98baae92b |
| OP20 | sales.pick | SO03 | 2 | a01/a02 acknowledgement6/2 | fbd825a5-5ead-44c3-b72e-19258856f93c |
| OP21 | sales.confirm | SO05 | 1 | a01=3; balance rev2 | 2048a5c0-b396-401a-8166-89a7e41003eb |
| OP22 | sales.cancel | SO05 | 2 | returnAcknowledgements=[] | 7d5819a3-6eff-4958-b0c8-647194c17bee |
| OP23 | sales.confirm | SO06 | 1 | a01=4; balance rev2 | 2c56e2c5-63c4-4c46-8d1d-803c68986916 |
| OP24 | sales.pick | SO06 | 2 | a01 acknowledgement4 | 13d4403f-7206-4c2a-ac42-9545a5e8a9d7 |
| OP25 | sales.cancel | SO06 | 3 | Full a01 return acknowledgement4 | 0c146ba4-8aca-431f-90d2-c48b78985747 |
| OP26 | sales.confirm | SO07 | 1 | a01=2; balance rev2 | b90e11b6-5994-48e6-93ea-9a04477214e8 |
| OP27 | sales.pick | SO07 | 2 | a01 acknowledgement2 | 85c4ec4a-a6e1-4573-9180-d3190adec2fd |
| OP28 | sales.ship | SO07 | 3 | DEMO-SHIP-002 | a544447c-ab81-46a7-bba6-e66e0df49c3c |
| OP29 | transfer.dispatch | TR01 | 1 | Full saved source allocation8 | 889bf88d-a1a7-4f81-860e-65094ed81201 |
| OP30 | transfer.receive | TR01 | 2 | Full P03 AMD A-02 placement8 | b6c3bbc8-b2f0-4a50-9592-99236dc6d524 |
| OP31 | transfer.dispatch | TR02 | 1 | Full saved source allocation5 | 4c666621-1612-4778-9955-60433ace438e |
| OP32 | transfer.cancel | TR04 | 1 | Expected | 6e824811-4ad3-413b-8238-8a5658443630 |
| OP33 | count.post | CT02 | 3 | snapshotGeneration=1 | 1896a10b-1066-4d55-a04a-ee897bcffc86 |
| OP34 | count.post | CT08 | 3 | snapshotGeneration=1 | 8e5d8db7-60c2-4451-9c0b-9f71aaa7af86 |

Expand Expected as `{expectedRevision:<original revision string>}`; count posts additionally have snapshotGeneration="1". Closing, shipment, acknowledgements and complete receipt/confirmation/transfer inputs use sections 6-10 and 30's exact field sets/order. Shipment trackingReference is the explicit named string; unneeded empty acknowledgement arrays remain []. Opening sourceId is its own preallocated operation ID and its full typed input uses section 6's original master revisions. No key changes because a command times out, a source revision advances or a seed version increments.

There are exactly 34 accepted operations in a fresh complete v1 sample: opening1, purchasing12, sales14, transfer4 and count3. No accepted operation is created for master/Draft/count create/save/review/cancel, archive, plan or price save. Their creation provenance and normal source revisions remain their own evidence. Known accepted matching identity must be reconciled before today's new-action revision/state/plan/master checks. A different meaningful payload with that same action/key conflicts; a fresh key is not a repair for an existing effect.

## 13. Independent baseline and read oracles

These are exact expectations for a **fresh complete, quiescent, unedited v1 sample**. Later legitimate edits/additional actions are preserved and classified as drift, not overwritten to force these numbers. Verify at a coherent scoped snapshot; compare actual recorded quantities/IDs with independent definitions, not a report helper against itself. Table revision is balance freshness, not controlRevision or source revision.

### 13.1 Persisted balances

| Product | Bin | On hand | Reserved | Available | Balance revision |
| --- | --- | --- | --- | --- | --- |
| P01 | SRT A-01 | 9 | 0 | 9 | 5 |
| P01 | SRT A-02 | 20 | 0 | 20 | 2 |
| P02 | AMD A-01 | 6 | 0 | 6 | 4 |
| P02 | SRT A-01 | 45 | 0 | 45 | 3 |
| P03 | AMD A-01 | 12 | 0 | 12 | 2 |
| P03 | AMD A-02 | 8 | 0 | 8 | 2 |
| P03 | SRT A-01 | 25 | 10 | 15 | 3 |
| P03 | SRT A-02 | 7 | 0 | 7 | 3 |
| P04 | AMD A-02 | 6 | 0 | 6 | 2 |
| P04 | SRT A-02 | 20 | 6 | 14 | 3 |
| P05 | AMD B-01 | 2 | 0 | 2 | 3 |
| P05 | SRT B-01 | 10 | 2 | 8 | 3 |
| P06 | AMD A-01 | 10 | 0 | 10 | 4 |
| P06 | SRT A-01 | 25 | 0 | 25 | 3 |
| P07 | AMD A-02 | 7 | 0 | 7 | 2 |
| P07 | SRT A-02 | 18 | 0 | 18 | 4 |
| P08 | AMD B-01 | 12 | 0 | 12 | 4 |
| P08 | SRT B-01 | 12 | 0 | 12 | 2 |
| P09 | AMD B-01 | 2 | 0 | 2 | 2 |
| P09 | SRT B-01 | 6 | 0 | 6 | 2 |
| P10 | AMD B-01 | 1 | 0 | 1 | 2 |
| P10 | SRT B-01 | 8 | 0 | 8 | 2 |
| P11 | AMD B-01 | 0 | 0 | 0 | 2 |

Additionally, active P01/AMD and P11/SRT have **no persisted balance**; their warehouse known-zero rows have H/R/A=0 and null balance identity/revision. All other eligible active product/warehouse pairs have the persisted rows above. Archived P12/Z-99 have no balance/history; no archived derived-zero rows are invented. There are 23 actual balance rows, including P11/AMD's real zero, plus two derived warehouse-zero rows: default active inventory returns 25 rows. Those are different counts. A selected-bin query derives its own permitted binZero rows and need not have that count.

### 13.2 Warehouse/product predicates and cards

| Metric / scope | Exact baseline |
| --- | --- |
| Active warehouses / cap | 2 / 3, Pro; no plan change provenance |
| Warehouse pair low-stock rows | AMD/P01(0<=10), AMD/P04(6<=6), AMD/P05(2<=3), AMD/P09(2<=2), AMD/P10(1<=2), SRT/P11(0<=0), AMD/P11(0<=0): seven pairs |
| Distinct low-stock SKU card, all active | 6: P01/P04/P05/P09/P10/P11; not seven pair rows |
| Low-stock SKU card, SRT / AMD | 1 / 6; SRT only P11, AMD all six |
| Open-receipt PO card, all / SRT / AMD | 2 / 1 / 1: PO02 and PO03; not outstanding line quantities |
| Outstanding purchases report | Two lines: P02/SRT15 (PO02), P04/AMD12 (PO03) |
| Awaiting-dispatch SO card, all / SRT / AMD | 2 / 2 / 0: SO02 Confirmed and SO03 Picked |
| Inbound/outbound transfer context | P06: SRT outbound5, AMD inbound5, workspace unresolved transit5 once; no destination availability from transit |
| Recent movements | Last at most10 real movements under recorded postedAt/ID ordering; no pseudo pick/release/closure rows |
| Private plan-policy preview on equivalent isolated facts | Two active warehouses and two unfinished transfers block downgrade with both categories; no public plan command |

P03 stock is SRT H32/R10/A22 and AMD H20/R0/A20; TR01 conserved eight units across its two genuine legs. P04 AMD available6 equals threshold6 and is low despite incoming12. P06 AMD H10/A10 stays physical10 while inbound transit5 is separate. A bin filter never changes the full-warehouse low-stock basis. Never add unlike product units, incoming, transit and H together as one physical stock metric.

### 13.3 Collection, lifecycle and effect counts

| Scoped record family | Complete v1 baseline |
| --- | --- |
| Demo workspaces / owner users / sessions created by seed | 1 / 0 / 0 |
| Products | 12: active11, archived1 |
| Suppliers / customers | 3 (active2/archived1) / 4 (active3/archived1) |
| Warehouses / bins | 2 active / 7 (active6/archived1) |
| Purchase orders | 7: draft1, issued1, partiallyReceived1, received1, closed1, cancelled2 |
| Receipts | 4, with five placements/positive receipt movements |
| Sales orders | 8: draft2, confirmed1, picked1, shipped2, cancelled2 |
| Reservations | 7: active3, consumed2, released2 |
| Shipments / sales events | 2 / 22 |
| Transfers | 4: draft1, inTransit1, received1, cancelled1 |
| Counts | 8: draft1, reviewed3, posted3, cancelled1 |
| Balances | 23 real rows, including one retained durable zero |
| Physical movements | 30: opening19, purchaseReceipt5, salesShipment2, transferDispatch2, transferReceipt1, countAdjustment1 |
| Accepted operations | 34 under section 12; accepted only, no pending/failed rows |

Default movement pagination over this unedited all-scope sample is page1=25/page2=5, total30. It intentionally differs from AS-013's independent exactly26-row filter fixture. Group H by complete signed contributions and R by matching active reservations; do not assert grand mixed-unit totals. Receipt/shipment/transfer/count source/contribution IDs, operation results, actor/time agreement and first-use/lock provenance must reconcile, not merely these collection counts.

The opening establishes currencyLock source=OP01's typed opening, with its original accepted operation/time/actor. Settings revision/planRevision stay1. Baseline product revisions are P01=3, P02-P11=2, P12=2; unitLocked is true for active11 and false for archived unused P12. Active contacts/locations stay public revision1; archived unused S03/C04/Z-99 are revision2. Repeated verification cannot advance counters/timestamps or manufacture matches.

Event instants reflect actual execution; derive movement date-filter expectations from those instants and configured timezone. Same-millisecond ties use the documented stable ID ordering, not an assumed seed-row chronology or ObjectId timestamp (these IDs are derived hashes). Public demo exports remain denied; a matching equivalent private Pro test exercises CSV.

## 14. Rerun, interruption, edits and upgrade policy

### 14.1 Analyze before writing

Normal apply is **verify-or-resume**, never restore-baseline. Read the whole known manifest/target state first and identify an unambiguous recognized prefix of S01-S11. Validate seed identity/ownership, immutable source/effect/operation correspondence and expected material before/after states; do not infer prefix solely from a mutable counter, latest timestamp, row count or absence of a final marker. A later accepted record with a missing required predecessor/effect is a hole/integrity failure, not permission to recreate a missing movement/source.

| Observed condition | Required outcome |
| --- | --- |
| Authorized absent demo root | Create root/records through the declared sequence, with constraints/control protocol and no private side effect |
| Recognized exact incomplete prefix | Resume missing steps only with original descriptors and dependencies; previously committed steps are inspected/skipped, not re-posted |
| Complete exact v1 | Read-only verification/skip; no row, counter, timestamp, key or stock changes from normal rerun |
| Complete manifest plus legitimate later edits/archives/additional operations | Preserve them; report completed manifest with baseline drift, reconcile current valid history separately; do not restore catalog/order/stock/plan values |
| Later mutable edit removed the only observable postcondition of a non-keyed step | Preserve it and report historical completion as unprovable/drift, not a certified completed step or permission to replay/restore it |
| Incomplete prefix plus edited/deleted/reassigned/archived dependency | Stop new dependent writes, report exact drift/blocker; no rebase, adoption, automatic cancellation or substitute SKU/bin |
| Existing canonical ID/code with different/null seed provenance or wrong parent | Conflict; never adopt it as this dataset or overwrite it |
| Accepted operation but missing/inconsistent effect/source/result | Integrity failure; stop/unpublish as appropriate and use 36 investigation, no effect-by-effect repair |
| Unknown commit/store outage or temporarily absent evidence | Preserve uncertainty; bounded original-intent reconciliation/replay only, never replacement key or absence-based failed claim |
| Wrong workspace kind/binding/currency/plan/version/environment | Fail closed before mutation; preserve actual data |

For a durable step, query accepted evidence by the exact workspace/action/key, validate version/source/digest against the original compiled input and use 31's majority/read/transaction protocol. On an explicit subsequent apply, the full immutable manifest can reproduce an exact original intent in memory; this is not reconstructing a browser's lost payload from a minimal marker or today's edited source. Safe same-key processing still acquires genuine controls and reconciles any original commit in progress. Absence is not proof that it failed.

For a non-keyed step, inspect deterministic seed-owned identity and expected source revision/state/field projection, including later coherent provenance when the workflow already advanced. Mere revision advancement does not prove an overwritten name/price save occurred: there is no arbitrary metadata-edit history in 29. For example, if P01's final price differs and no surviving evidence establishes S11, leave that historical step unproven and preserve the price; do not manufacture a completion seal or rewrite it to2000. Only an exact recognized postcondition establishes that step's desired state; an arbitrary equal business value does not identify an ordinary lost create. Any bounded reattempt in explicit seed orchestration retains the same server-assigned identity and original CAS baseline; uniqueness/revision guards permit one effect, with duplicate/stale outcomes re-inspected. This internal deterministic orchestration does not add a durable API ledger, automatically retry ordinary browser POSTs or claim proof of which HTTP exchange succeeded.

Do not set product/source revisions to table values, reset firstUse/controls, replace snapshots, delete a prior operation or rerun count post just because a current value differs. All declared work is several atomic actions: if stage S07 fails, committed S01-S06 remain. Report that truthful partial prefix and next guarded step. Do not claim the entire run rolled back or automatically delete it to simulate that result.

### 14.2 Preservation and public safety

A seeded record is normal persisted data with creation provenance; its seed tag grants no overwrite authority. Rerun preserves permitted threshold/name/default edits, legitimate source/count work, archives and real owner/private changes. An operator-authoring edit to demo data must use trusted scoped domain services; the public visitor is never granted edit access to make this test pass. A separate owner editing private data must remain completely unaffected by demo apply.

If preserved changes make public content unsafe, incomplete or inconsistent, keep/unmake the demo available through its operational publication control and report the problem. Do not copy private values, relax redaction or restore safe-looking seed defaults silently. An owner-like edit test in an isolated demo uses an explicit test/operator context, not a sample login account. Missing data on a GET never triggers restoration.

### 14.3 Version changes and destructive replacement

Identity excludes version, and normal rerun never bumps existing seed.version to claim a migration. A future dataset revision must retain old entity IDs/keys/descriptors/accepted history and define a reviewed additive/change migration with affected expectations and preservation policy. It may not append another opening with a new key for already used stock, rebuild all IDs from version2 or reinterpret old price/currency/snapshots. Implementation of a changed dataset requires its owning specification and 35/36 procedure before apply.

No destructive reset is a normal mode here. Any separately requested replacement must explicitly identify authorized environment/database/sample binding and scope, quiesce public access/writers/in-flight setup, prove private/user/session separation, preserve required backup/evidence and define coherent reconciliation/publication afterward. Rehearse replacement on an isolated database/target first; this does not change the documented production business-connection architecture. Root seed uniqueness means an extra same-dataset sample in one database is not an ordinary clone. Replacing a published sample inside an existing business database needs a reviewed scoped procedure that accounts for that constraint. Never clear the database, drop collections or detach seed metadata to free identity slots implicitly. Document 35 owns exact command safeguards; 36 owns backup/restore and historical/uncertain-client consequences. This authoring task runs none of them.

## 15. Public projection, landing captures and bundle boundaries

The complete seed is still a private persistence representation, not a public JSON dump. Use 30's exact finite demo routes/DTO transforms and 25's approved presentation. Omit owner/user/session linkage, operation keys/digests, seed/control/schema metadata, mutation revisions/identities, contact channels, street/postal/default-ID fields and private result lookup. Redact every nested source/address/event/actor/error/summary before serialization. Safe sample IDs may support supported read links but grant no authority; public q cannot search omitted contact text.

Demo context remains fixed to this configured kind=demo/active/Pro workspace. Private owner cookies/CSRF never broaden sample permissions or make /demo a mutation proxy. Recognized writes and CSV return 30's explicit403 families, including direct requests; all four report JSON views remain supported. Seed actors render Sample Owner; actual licensed owner-seat catalog metadata does not imply demo credentials. Tracking/reasons are plain synthetic text, no links or executable HTML.

Runtime scripts/manifests, key registry, test-only data/control clocks and expected-result builders stay server/test-only. No import through packages/contracts that reaches the browser, frontend/public dump, Vite environment variable, service-worker cache or downloadable fixture bundle. Public screenshots are derived from the actual running seeded views, never from a raw database export or fake UI data.

After successful runtime verification, the planned WebP captures from 25 are:

- `frontend/public/images/screenshots/dashboard.webp`: actual public sample dashboard with all-active scope, low-stock SKU6/open-receipt2/awaiting-dispatch2 and visible sample context.
- `frontend/public/images/screenshots/inventory.webp`: actual SRT inventory with P01's9/20 bins and/or P03's reserved10 visible; clearly identify selected scope and H/R/A.
- `frontend/public/images/screenshots/sales-order.webp`: actual SO03 pick/source view or SO01 shipment history with its generated source reference, reviewed lines and sample indicator.

Use 28's real routes and actual generated IDs. Record app revision, dataset/manifest version, target fingerprint, capture date/viewport/route/scope, and redaction review in later implementation evidence. Do not hard-code the actual event date into a caption from this spec. Images must agree with verified current data; preserve legibility, alt/captions and metadata privacy. A baseline drift may require recapture after explicit content review, not changing displayed numbers or seed data to fit an old picture. No captures/assets are produced by this request.

## 16. Isolated fixture catalog and source discrepancy

Fixtures are independent, small, run-owned branches, not extra statuses/documents patched into the public seed. Use separate dataset keys such as stockroom-fixture-proposal and stockroom-fixture-mr26, unique configured test workspace IDs and isolated databases under 34. Provision test owners through 12's valid binding with ephemeral runtime secret inputs; never ship default real/demo credentials or copy a private account. Start private plan Starter and perform a real supported simulated upgrade when a Pro path is required; public demo initial-Pro setup is a different profile.

| Fixture family | Minimum construction / independent oracle | Coverage |
| --- | --- | --- |
| Proposal single-bin | No opening; PO100, receive60 into one bin, reserve/pick/ship30, close40, count29. H29/R0/A29, open0; exactly +60/-30/-1 movements | AS-001, AS-002; 17/31 arithmetic |
| Last-unit / rollback / source races | One real unit, two overlapping orders; receipt versus closure, ship versus cancel, transfer versus reserve, failure after intermediate writes | AS-003 through AS-007; BR-021 through BR-023; V31 matrix |
| Count generations / zero / floor | H10/R4, count9 legal, count3 blocked, count10 zero; reservation-only/away-and-back change stale; capture/missing-row/overlapping-count conflicts and explicit recount clearing | AS-008, AS-015; 22/31 |
| Master archive / snapshots | Canonical SKU/code collisions, same code in two parents, zero available/nonzero H, all open dependency kinds, first unit use, retained address/default, historical 1250 minor units then default1500 | AS-009, AS-015; 14-16 |
| Access and owner/demo | At least two private scopes plus one bound demo; direct foreign links/aggregates/errors, old auth version/CSRF/expiry/session race, owner cookie on demo, no public key/export access | AS-010, AS-014, AS-016 |
| Plans and currency | Starter0/1, Pro2/3 warehouses, exact-one downgrade, Draft/In Transit blockers, first posting including zero count versus currency, zero money guard | AS-011, AS-012, AS-015; 12/24/31 |
| Reports and matching26 | Exact observation/low-stock/incoming/transit oracle plus 26 included contribution IDs and three exclusions described below | AS-013; 23/30 |
| CSV boundary/encoding | Zero/10000/10001 rows, encoded10MiB/exact+1 byte, formula/delimiter/quote/multibyte text, numeric negative versus text, permit/time/Pro/session/disconnect faults | AS-013, AS-017; 23/30 |
| Recovery and UI lifecycle | Commit succeeds/response suppressed, accepted-refresh failure, delayed/absent lookup, lost payload/marker storage, logout/reauth/demo/unmount/dirty form/old epoch | AS-005, AS-017; 07/13/30/31 |
| Deployment/restore/workload | Installed constraints, measured datasets/index plans/deadlines, local replica-set versus multi-member failover, coherent isolated restore/session handling | AS-018; 34-36 |

Construct valid operational fixture stock through guarded openings/receipts/source actions with the same invariants. Do not seed reservation totals, order progress, stock movements or accepted results by unrelated direct inserts merely to obtain a UI state. Fault injection/constraint-negative tests may intentionally submit invalid rows to prove rejection, or use pure-policy/anomaly fixtures explicitly marked unreachable; these are isolated tests, not an accepted canonical baseline or production bypass. Both concurrent contenders cannot be forced to wait inside the serializing workspace gate: use 31's pre-fence overlap barriers.

### 16.1 Legal report oracle and recorded discrepancy

**C32-01:** Document 23's illustrative incoming9 example uses an eligible PO line ordered10/received3/closed2. Document 29's exact progress matrix permits no closedRemainder on an eligible Issued/Partially Received source; a Closed source closes all remaining quantity and contributes no incoming. Do not insert that incompatible state. The owning future report-document correction is recorded here without changing 23 in this one-file request.

For the intended legal incoming9 fixture, use the same product/receiving warehouse on two real POs: ordered10/received3/closed0 gives open7; ordered2/received0/closed0 gives open2. Draft100 and a genuinely Closed ordered8/received3/closed5 contribute zero. Retain 23's intended two receivable PO IDs and incoming9 through these legal sources, not a partial-close feature. All receipts/closure history is genuine. Document 37 must carry this reconciliation note when binding the report fixture.

For 23's H/R low-stock oracle, final A bins have H10/R4 and H2/R1, B has H5/R1, threshold5; A available7 is not low, B available4 is low. Known-zero Z/threshold0 is low at A/B: all-active card2, report pairs3, A card1/B card2. One legal combined construction is:

1. Open A's bins with7 and2 units of P; leave B physically empty. Dispatch a transfer of3 from A's first bin to B and retain it In Transit.
2. Confirm an A sales order for5. Greedy policy allocates4 in the first bin and1 in the second; keep it unshipped. Then receive a separate fully received PO for6 into A's first bin. Final A is10/4 and2/1; this completed PO contributes no incoming.
3. At B, receive3 on the partially received ordered10 PO and3 on the ordered8 PO, then close the latter's5 remainder. B now holds6. Fully confirm/pick/ship1 there, then confirm a separate order for1 and keep it unshipped. Final B is5/1.
4. Issue the separate ordered2 PO and retain the Draft100. Eligible incoming is7+2=9; closed/completed/Draft sources contribute zero. Transit3 remains separate and unavailable. Z has no balance or contribution.

These actions account for every intake, dispatch, shipment and reservation while respecting greedy allocation; do not patch per-bin R to force the oracle. Fixtures that use separate stock/incoming branches must label that separation rather than accidentally add setup receipts to an already asserted H baseline. Test the independent response snapshot under an injected concurrent posting separately.

### 16.2 Exactly26 matching movements

Use private Pro test scope, Asia/Kolkata and a controlled trusted test clock. Build one product with separate virgin bins and positive openings: 26 contributions in warehouse A at 2026-12-03T10:00:00.000Z, one extra contribution in B inside that day, one in A at 2026-12-02T10:00:00.000Z, and one in a foreign workspace inside the day. Execute the older operation first; all inputs/revisions and movements remain coherent. The 26 included rows can be one bounded opening with 26 distinct product/bin tuples; each creates its own genuine contribution.

Filter A with local from/to=2026-12-03: inclusive start is 2026-12-02T18:30:00.000Z and exclusive end 2026-12-03T18:30:00.000Z. Exactly26 expected contribution IDs match, independently enumerated/sorted by the documented postedAt/ID keys; page1=25, page2=1 and export from either page=26 plus header. Outside-warehouse, outside-interval and foreign rows never appear. The public sample's30 rows cannot substitute for this fixture.

The test clock is an injected trusted harness capability restricted to verified isolated targets, not a client timestamp field, deployment seed flag or API route. A separate supported America/New_York transition-day case proves calendar boundaries can span23/25 hours rather than fixed24; fixture inputs/expected instants must be independently enumerated under 34. No sample geography/timezone inference is an implementation substitute.

### 16.3 Encoder, failure and workload separation

CSV encoder unit vectors may contain CR/LF or other delimiter text that normal domain field validation rejects; label them encoder-only instead of bypassing domain validation to persist them. Persisted formula-prefix/name/identifier fixtures must themselves obey owning field rules. Number -3 in a movement column remains numeric while text "-3" is protected text. Numeric-looking codes remain strings; no executable spreadsheet formula workaround for formatting.

Export limit/performance fixtures must declare product/bin/operation counts, selection filters, stable expected ID sets, row/encoded-byte limits, preparation/read budgets and topology. Build in explicit bounded transactions, not one impossible opening over100 lines or unchecked bulk stock import. Payload/response/BSON ceilings and 30's admission/deadline semantics still apply. No claim of representative capacity is established merely by this catalog; 34/35 must select measured volumes and record results before release.

## 17. Seed verification and evidence obligations

All application/database/browser checks in this section are **NOT RUN** by documentation authoring. Implement actual isolated Vitest/Supertest/replica-set/Playwright verification under 34/37, with run-owned target guards. Content arithmetic/reference review is not proof that a seed command, domain invariant or public projection works.

| Check | Required actual assertion |
| --- | --- |
| V32-01 Target/admission | Wrong private/demo binding, environment, dataset, plan/currency, topology/index/schema or ID collision fails before mutation; install/startup/GET never seed |
| V32-02 Fresh baseline | Every master/state/input/amount/row in sections 5-13 and complete domain source/stock/evidence linkage reconciles, including expected numeric BSON types |
| V32-03 Exact rerun | Rerun complete unchanged v1: no added/updated/deleted records, duplicate H/R, changed timestamp/revision/control or key/effect; verify hashes/projections under quiescent isolation |
| V32-04 Prefix resumption | Interrupt after each committed boundary, including after commit before reply, before/after count review/zero post and final price edit; explicit rerun reaches the same accepted manifest without a replacement key or duplicated source/effect |
| V32-05 Preserved edits | Edit permitted private records/credentials and isolated sample authoring records; rerun preserves them, reports drift and stops unsafe pending dependencies; no forced baseline or restore |
| V32-06 Identity/version | Stable document/embedded IDs across rerun, all registered UUIDv4s and named unique constraints, no version-derived duplicate, correct seed provenance and actual HumanRef family |
| V32-07 Frozen intent | Reproduce original V1 digests from fixed inputs after later source/master/stock changes; exact replay succeeds, altered payload/key reuse conflicts, missing evidence stays unresolved |
| V32-08 Independent conservation | H=sum accepted signed contributions and R=sum active matching reservations at one snapshot, source received/closed/shipped/transit/count facts and all result IDs/stamps agree |
| V32-09 Public safety | Fixed sample-only routes, forbidden writes/CSV/key lookup, nested channel/address/control redaction, no sample owner session and no server/test manifest in browser bundles/public assets |
| V32-10 Read observations | Active25 inventory rows versus23 persisted balances, low SKU6 versus pair7, receipt/dispatch cards and scoped filters, no GET-side materialization; independent26-row/CSV/DST fixtures qualify separately |
| V32-11 Failure/limits | Real action rollback, concurrent seed/setup contention, bounded retries/deadlines, unsafe prefix/hole detection, row/byte/encoding faults and no fake success/partial published dataset |
| V32-12 Capture/restore | Real WebP capture scope/values/privacy evidence and coherent isolated restore reconciliation/session policy are completed independently before release |

Verify actual seed-owned collection counts/immutable identity and material source projections, not a complete raw private database dump. A legal seed prefix may contain fewer records; report its exact last recognized action and pending original descriptor. A complete preserved-drift run must separate baseline differences from true invariant violations and cannot be labeled exact-baseline PASS. Where prerequisites or runtime tooling are absent, report NOT RUN and keep related acceptance open.

Evidence records the source revision, actual manifest/dataset version, safe target fingerprint, schema/index/server/topology/driver context, mode and interruption point, expected/actual assertions, outcome, limitations and exact next action. Keep keys/payloads/private data/credentials out of ordinary evidence; the fixed synthetic server manifest is the reproducibility source. Relevant requirement anchors are FR-SED-001/FR-SED-002, FR-INV-004, FR-DEM-001 through FR-DEM-003, FR-PUB-003, BR-001 through BR-027 and AS-016-C01 through AS-016-C05, plus the module/AS cases above. These definitions do not complete tasks or release checks.

## 18. Implementation ownership and handoff

The seed script orchestrates narrow domain services and trusted ID/provenance factories; inventory alone changes canonical balances/reservations/movements. Source modules retain their lifecycle models and transaction coordination, workspace/master modules their genuine controls, and demo its binding/projection/denial. Do not duplicate a faster seed stock engine, fabricate a session or bypass validators because input is synthetic. Follow 04/33 for module/public interfaces and inspect eventual code before adding filenames/helpers.

The planned [P01-S02 replica-set/test foundation](Implementation/Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) supplies constraints and isolation. Domain sprints establish valid posting capabilities before the full sample can be run. [P11-S02 seeded read-only demo](Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md) and [P11-S03 landing/screenshots](Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S03_Landing_Page_Pricing_FAQ_and_Application_Screenshots.md) integrate verified scenarios with actual screens. Missing prerequisites block affected setup; they do not justify direct stock inserts or fabricated captures.

| Existing question | Fixed here | Remaining owning work |
| --- | --- | --- |
| Q-001, Q-005 | Exact allocation/count inputs and original revisions, genuine stale/floor/zero/missing-row scenarios | Runtime domain/transaction implementation and independent races/fixture oracles under 31/34 |
| Q-002, Q-003 | Exact public baseline, known-zero/low-stock/card/receipt/transit distinctions and legal incoming9 reconciliation C32-01 | Owning23 correction when requested; real query/observation/CSV/index-plan evidence in 34/35/37 |
| Q-004 | Explicit sample currency/timezone/amounts/dates, original lock and historical default-price change | Private configuration stays explicit; converter/currency-race/runtime metadata evidence under 29-35 |
| Q-006 | Stable ID/key registry, reproducible original intent, non-keyed prefix inspection, safe interruption/drift/uncertainty handling | Actual guarded runner/manifest bytes/digests, fault/browser/restart and operator investigation qualification |
| Q-007 through Q-009 | Public redaction/no CSV, useful archive/unfinished states and independent valid/anomaly plan fixtures | API/bundle/capture/plan/archive integration evidence without exposing test-only capabilities |
| Q-010 through Q-012 | Dataset shape/counts, isolated fixture families, publication/reset/owner separation and verification boundaries | Exact environment/command/maintenance/secret/backup/restore procedures, representative volumes and actual results in 34-37 |

Carry these contracts into the later testing/deployment/recovery specifications and real task/evidence bindings when requested. No seed or private-data operation was executed in this step. Only this file is authored; existing specifications/index, application/configuration, assets, databases and implementation records remain unchanged.


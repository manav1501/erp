# 10 - User Journeys and Acceptance Criteria

**Qualification routing (DEC-023, 2026-12-09):** P00–P13 own implementation; all test authoring/execution, evidence, accessibility/AT qualification and formal reconciliation now belong to [P14](Implementation/Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Earlier phase labels in procedure/traceability tables identify source context and route through the [migration index](Implementation/Phase_14_Verification_Testing_and_Reconciliation/MIGRATION_INDEX.md). They do not gate implementation completion. Product requirements and independent proof obligations are unchanged.


> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/10_User_Journeys_and_Acceptance_Criteria.md`  
> Status: authored journeys and acceptance specification; no journeys, tests or release checks executed.

## 1. Purpose, authority and identifiers

This document describes how the intended actors use Stockroom and expands the acceptance scenarios already defined in [02_Features_and_Requirements.md](02_Features_and_Requirements.md). It supplies observable assertions for future domain specifications, implementation tasks and verification procedures. It is not a task tracker or a record of completed software.

Follow the [proposal](../Stockroom_ERP_Project_Proposal.md), [overview](01_Project_Overview.md) and [AGENTS.md](../AGENTS.md). Preserve the selected [stack](03_Tech_Stack.md), [project structure](04_Project_Structure.md), [database design](05_Database_Design.md), [API conventions](06_API_Design.md), [state management](07_State_Management_Architecture.md), [UI/UX guidance](08_UI_UX_Guidelines.md) and [system data flows](09_System_Architecture_and_Data_Flow.md).

| Identifier | Ownership and use |
| --- | --- |
| Existing FR/BR/NFR IDs | Requirement authority remains document 02. References here do not renumber, replace or expand their release scope silently. |
| `UJ-001` through `UJ-013` | Journey identifiers owned by this document; each describes an actor goal and its expected path. |
| `AS-001` through `AS-018` | Existing scenario families from document 02, preserved with their original meaning. |
| `AS-001-C01` style IDs | Stable child acceptance criteria owned here under their existing AS family; not new top-level requirements or implementation tasks. |

Preserve IDs when clarifying wording; do not reuse retired IDs. Each child criterion must be checked independently. Where a row contains several related assertions, evidence must address each one rather than infer a pass from a screenshot or unrelated assertion.

Detailed schemas, status/error codes, limits and retry protocols remain in documents [29](29_Data_Model_Spec.md), [30](30_API_Contract_Spec.md) and [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md). Document [34](34_Testing_Strategy_and_Test_Data.md) owns actual fixtures, runners, fault injection and procedures; document [37](37_Requirements_Traceability_Matrix.md) will map real tasks/checks/evidence. These and other linked future files remain planned unless independently present. This request creates only this document.

## 2. Actors, fixtures and evaluation rules

### Actors and access

- The configured private Owner/Admin can perform included operations on the owner's authorized workspace, subject to current plan, state and stock constraints.
- A public demo visitor can browse permitted synthetic sample records through the server-bound Pro demo context. Owner cookies must not elevate that context.
- Suppliers/customers are contact records, not login actors. Additional staff roles, public signup, invitations, real billing, returns and the other deferred capabilities remain outside first-release acceptance.
- Provisioning, sample seeding, deployment and restore are operator/support procedures, not extra public application screens. Their acceptance remains AS-014, AS-016 and AS-018.

### Fixture conventions

`W-PRIVATE`, `W-FOREIGN`, `W-DEMO`, product/order labels and bin names below are fixture aliases, not actual database IDs, credentials or production configuration. Tests use synthetic records and authorized isolated targets. Foreign-workspace fixtures establish denial boundaries; they do not add a multi-owner onboarding feature to the POC.

Each scenario/branch starts from an independent known fixture unless explicitly described as a sequence. Positive starting stock must have auditable opening/posting history. Capture baseline counts/quantities and assert **additional effects**, so an opening movement is not mistaken for an extra shipment/receipt. Never patch production balances or run destructive setup to obtain the fixture.

| Fixture type | Required setup |
| --- | --- |
| Access/isolation | Configured test owner/private workspace, foreign records outside that membership and a separately bound sample workspace. |
| Plan variants | Independent valid Starter/Pro configurations, with required active-warehouse counts and transfer states. |
| Stock workflows | Active products/contacts/bins in the correct workspace/warehouse, whole-unit balances and independently known reservations/history. |
| Currency/history | A valid configured currency and preserved line-price fixture; alternative currency tests use actual supported codes chosen by the owning contract. |
| Reports | An independently expected matching row set, excluded rows and stable sort/filter boundaries. |
| Recovery/races | Real replica-set posting plus controlled concurrency/transport faults through a test-only harness; no public fail/reset endpoints. |

Use the documented route/action/schema with valid unrelated prerequisites when testing a guard. A request rejected for malformed input does not prove shortage, plan or isolation behavior. A denial case does not prove the corresponding eligible positive journey works.

All criteria are initially **NOT RUN**. Missing owning contracts or unavailable environments leave affected checks open with the dependency identified; they do not turn required outcomes into optional scope. Numeric stock examples below are fixed acceptance oracles, not a second canonical sample dataset. Document 32 will own the exact seed records.

## 3. Journey register

| Journey | Actor goal | Primary scenario families |
| --- | --- | --- |
| UJ-001 | Discover Stockroom and browse the read-only sample workspace. | AS-010, AS-017 |
| UJ-002 | Sign in, work privately and sign out safely. | AS-010, AS-014 |
| UJ-003 | Set workspace/profile information and respect currency locking. | AS-015, AS-017 |
| UJ-004 | Maintain products, suppliers and customers with preserved history. | AS-009, AS-017 |
| UJ-005 | Set up warehouses/bins and inspect/archive eligible locations. | AS-009, AS-011, AS-017 |
| UJ-006 | Issue a purchase order, receive in parts and resolve the remainder. | AS-001, AS-002, AS-005 |
| UJ-007 | Confirm a whole sales order or understand shortages/cancellation. | AS-003, AS-004, AS-006 |
| UJ-008 | Pick and ship the complete order against its commitments. | AS-001, AS-005, AS-006 |
| UJ-009 | Dispatch and receive a Pro warehouse transfer. | AS-007, AS-011, AS-012 |
| UJ-010 | Count stock, review variance and post a permitted adjustment. | AS-001, AS-008 |
| UJ-011 | Follow dashboard/movement history and run filtered reports/CSV. | AS-009, AS-013, AS-017 |
| UJ-012 | Simulate plan changes and resolve downgrade blockers. | AS-011, AS-012 |
| UJ-013 | Recover a submission whose outcome could not be confirmed. | AS-005, AS-010, AS-017 |

## 4. Journey steps and postconditions

### UJ-001 - Discover and explore

**Entry:** Public landing page; no private credentials required. **Requirements:** FR-PUB-001 through FR-PUB-003, FR-DEM-001 through FR-DEM-003.

1. Read product benefits, the receive-to-ship example, illustrative plans and FAQ.
2. Choose Explore Demo and see a persistent read-only indicator for the synthetic Pro workspace.
3. Browse supported dashboard, inventory, order, movement and transfer views; search/filter across the sample warehouses.
4. Follow linked sample records without private-data exposure or accepted mutations. Sign in remains the separate private entry.

**Postcondition:** The visitor understands the sample workflow without changing records or needing a shared owner account. Real screenshot slots use the seeded workspace after implementation; private data and mockup-as-evidence claims are excluded.

### UJ-002 - Access the private workspace

**Entry:** Configured owner account and session/CSRF services available. **Requirements:** FR-ACC-001, FR-ACC-002, FR-ACC-004.

1. Open `/login`, enter the configured credentials and submit the protected sign-in flow.
2. On success, resolve the server-authorized owner/workspace before private queries render.
3. Use private navigation; inappropriate workspace selectors/IDs cannot change membership.
4. Sign out. Retire private caches/forms/tokens, resolve the server logout outcome and notify other tabs under document 07.

**Postcondition:** A valid session grants only the intended workspace; confirmed logout removes that session's private access. Network uncertainty is shown honestly and does not expose retired data.

### UJ-003 - Configure workspace and profile

**Entry:** Authorized owner; a separate pre-first-posting fixture is needed for currency editing. **Requirements:** FR-ACC-003, FR-ACC-004.

1. Open settings and inspect owner/workspace identity, timezone, currency and relevant status.
2. Edit permitted owner/workspace name and timezone values, then save and inspect the accepted result.
3. Set/change base currency only while the owning contract permits it before first posting.
4. After the defined first-posting boundary, see the locked state and a useful rejection if a direct request tries to change currency.

**Postcondition:** Accepted settings are reflected consistently; event instants/history are not rewritten. Draft-money/currency-change semantics must be resolved in documents 12/29 before their branch is qualified.

### UJ-004 - Maintain catalog and contacts

**Entry:** Authorized owner; valid active/archive fixtures. **Requirements:** FR-CAT-001 through FR-CAT-003, FR-CON-001, FR-CON-002.

1. Create/edit a product with SKU/name, category, unit, threshold and default cost/price; find it by SKU/name and inspect balance/movement links.
2. Create/edit supplier and customer business/contact/address records; inspect linked PO and sales/shipment histories.
3. Attempt invalid/duplicate input and verify actionable feedback without unintended records.
4. Archive eligible records under the finalized domain rules, then inspect required historical references and frozen order values.

**Postcondition:** Current master data is maintainable without changing accepted history or creating supplier/customer login accounts.

### UJ-005 - Establish storage locations

**Entry:** Owner with capacity under the current plan; existing history fixtures for archive checks. **Requirements:** FR-WHS-001, FR-WHS-002.

1. Create/edit an eligible warehouse and its bins; verify warehouse/bin relationships and stock detail.
2. Use warehouse/bin filters without leaving the authorized workspace.
3. Attempt creation beyond the plan limit and inspect the server-enforced restriction.
4. Attempt archival with stock/open work, resolve blockers through permitted workflows, then archive only when eligible.

**Postcondition:** Locations remain unambiguous, plan limits hold and history survives archival. Stock is never cleared through direct balance editing.

### UJ-006 - Purchase and receive

**Entry:** Owner on either plan, active supplier/product and receiving warehouse/bins. **Requirements:** FR-PUR-001 through FR-PUR-006, FR-INV-004.

1. Save a PO draft with supplier, warehouse, expected date, quantities and costs; review and issue it.
2. Open receiving, enter quantities arriving now and valid bins, review and post one partial receipt.
3. Inspect receipt detail, PO ordered/received/closed/open progress, receiving balances and physical movement links.
4. Receive the remaining eligible quantity or close the outstanding remainder with a reason. In an independent eligible unreceived branch, cancel the PO.

**Postcondition:** Only accepted receipts create physical stock. Remainder closure/cancellation affects expectation/history and creates no physical movement.

### UJ-007 - Confirm or cancel a sales order

**Entry:** Owner, active customer/product and one fulfillment warehouse with known stock. **Requirements:** FR-SAL-001 through FR-SAL-004.

1. Save a sales draft with customer, warehouse, ship date, quantities and prices.
2. Review/confirm. If any line is short, inspect line-level feedback and retain Draft with no partial reservation.
3. With sufficient stock, inspect complete bin allocations, commitments and order timeline.
4. In an independent cancellation branch, cancel before shipment and follow the required return-to-bin procedure for picked goods.

**Postcondition:** The whole order is committed or nothing is reserved; cancellation releases only its matching commitments without a physical deduction.

### UJ-008 - Pick and ship

**Entry:** Confirmed whole order with valid reservations. **Requirements:** FR-FUL-001 through FR-FUL-004.

1. Find the order in the pick queue and use the SKU/bin/quantity pick list.
2. Mark it picked; inspect preparation history without a stock deduction.
3. Review the full shipment, add an optional tracking reference if desired and confirm shipment.
4. Inspect order/customer shipment history, reservation consumption and physical movement links.

**Postcondition:** On hand and matching reserved quantities decrease once; other orders remain protected. Shipped-order cancellation, partial shipment and returns are not first-release alternatives.

### UJ-009 - Transfer between warehouses

**Entry:** Pro owner, two distinct active warehouses and valid source/destination bins. **Requirements:** FR-TRF-001 through FR-TRF-004.

1. Create a transfer draft with full source allocations and destination warehouse.
2. Review and dispatch from available stock; inspect the accepted in-transit state.
3. Receive into valid destination bins and inspect the completed transfer/history.
4. In a separate draft branch, cancel without physical effects; confirm dispatched records cannot be canceled/deleted to erase transit.

**Postcondition:** Source/transit/destination reconcile and destination stock increases once. Starter denial is checked separately from the eligible Pro path.

### UJ-010 - Count and adjust

**Entry:** Owner on either plan and an eligible count scope with durable expected balance/revision. **Requirements:** FR-CNT-001 through FR-CNT-004.

1. Open a count, enter the actual counted quantity and review expected/count/difference values.
2. If stock changed, review/recount instead of accepting an automatically refreshed baseline.
3. Supply a reason for a nonzero variance and post only when reservations permit it.
4. Inspect the accepted count/movement, or the completed zero-variance count without a movement.

**Postcondition:** Posted stock reflects the accepted variance, reservations remain covered and all stale/floor rejection branches leave no partial adjustment.

### UJ-011 - Inspect work and report

**Entry:** Authorized operational data; Pro is required for owner CSV. **Requirements:** FR-DSH-001, FR-DSH-002, FR-INV-001 through FR-INV-003, FR-REP-001 through FR-REP-003.

1. Apply a dashboard warehouse scope and follow low-stock/open-receipt/dispatch/recent-movement drilldowns.
2. Search inventory by SKU/warehouse/bin and distinguish on hand, reserved, available, incoming and transit.
3. Filter physical movement history and follow its authorized source/actor/time context.
4. Run each included report; on Pro, export matching filtered rows across pages and verify a complete safe file.

**Postcondition:** View/filter meaning and exported scope agree. Empty, stale, failed and unavailable states do not masquerade as zero stock or successful downloads.

### UJ-012 - Simulate a plan change

**Entry:** Private owner; independent valid Starter/Pro and blocker fixtures. **Requirements:** FR-PLN-001 through FR-PLN-004.

1. Inspect current plan, active-warehouse usage, benefits and clearly illustrative prices.
2. Simulate upgrade from Starter to Pro and use an eligible Pro-only capability.
3. Request downgrade with warehouse/unfinished-transfer blockers and inspect the specific authorized feedback.
4. With one active warehouse and no unfinished transfers, accept downgrade; inspect retained transfer history and denial of new gated operations.

**Postcondition:** No payment is requested/charged, plan/usage races remain safe and historical reads remain useful after downgrade.

### UJ-013 - Resolve an uncertain posting

**Entry:** A reviewed frozen intent, original key/revision and the authorized recovery contract. **Requirements:** FR-APP-003, BR-023, NFR-007, NFR-008.

1. Submit once; keep identity through a timeout, lost response or navigation.
2. See an uncertain state rather than a fresh duplicate-post button. If the tab reloads, resolve current access before reading its matching minimal recovery marker.
3. Check accepted source/operation status, or replay the exact original intent under the same key only where the contract permits it.
4. If accepted, follow the result/history and refresh views. If definitively not accepted, allow a deliberate corrected/new submission. If still unresolved, retain the safe inspection path.

**Postcondition:** No extra physical/commitment effect arises from response loss, a new access lifetime or view-refresh failure. Missing client payload/key data is not replaced by a guessed new operation.

## 5. Expanded acceptance scenarios

For every criterion, verify the stated fixture/actor/plan first. "Rejected" means the required API classification/context and unchanged-effect assertions pass, not merely that any request failed. Check persistence/API results as well as visible UI where needed. Exact fields/error codes come from the owning contracts; do not invent them in tests before those documents exist.

### AS-001 - Receive-to-ship arithmetic and traceability

**Journeys:** UJ-006, UJ-007, UJ-008, UJ-010, UJ-011. **Fixture:** One SKU, one bin A-01, initial on hand/reserved/open PO all zero; no unrelated concurrent work.

| Criterion | When | Independently expected result |
| --- | --- | --- |
| AS-001-C01 | Draft and issue a PO for 100. | On hand 0, reserved 0, available 0, PO open 100; issue creates no physical movement. |
| AS-001-C02 | Post receipt of 60 into A-01. | On hand 60, reserved 0, available 60, PO open 40; one corresponding positive physical contribution. |
| AS-001-C03 | Confirm a sales order for 30. | On hand 60, reserved 30, available 30, PO open 40; complete reservation/timeline, no additional physical movement. |
| AS-001-C04 | Pick and ship the full 30. | Pick changes no quantity; after shipment on hand 30, reserved 0, available 30, PO open 40; matching negative physical contribution. |
| AS-001-C05 | Close the remaining PO 40 with a reason. | On hand 30, reserved 0, available 30, PO open 0; ordered 100, received 60, closed 40 retained; no physical movement for closure. |
| AS-001-C06 | Count 29, review and post -1 with a reason. | On hand 29, reserved 0, available 29; one count-linked -1 physical contribution. |
| AS-001-C07 | Inspect source/physical history. | Exactly the three physical contributions above explain stock; issue/reserve/pick/closure are not extra physical movements. Required actor/time/source/reason context and stable historical values are present. |

### AS-002 - Receipt bounds, validation and rollback

**Journey:** UJ-006. **Fixture:** Independent PO ordered 100, already received 60, remaining 40, with corresponding auditable stock/history.

| Criterion | Given / when | Expected result |
| --- | --- | --- |
| AS-002-C01 | Attempt to receive 41 more. | Documented bound rejection; PO progress, stock, receipts and movements have no additional accepted effect. |
| AS-002-C02 | Receive the valid remaining 40. | Total received 100, open 0 and correct receiving-bin stock; exactly one accepted receipt effect. |
| AS-002-C03 | Independently submit a receipt using an inactive, wrong-warehouse or foreign bin. | Each invalid reference is rejected under its contract; no partial receipt or leaked foreign record. |
| AS-002-C04 | Submit two valid competing requests for the remaining 40. | Exactly one 40-unit receipt succeeds; total never exceeds 100, the losing request has no receipt/stock/movement effect. |
| AS-002-C05 | Inject failure after an intermediate receipt write before commit. | No partial PO status/progress, receipt, balance, movement or accepted-operation record commits. |
| AS-002-C06 | Independently cancel an eligible unreceived PO or close a partial remainder. | Cancellation clears eligible expectation without physical change; closure requires its reason and retains ordered/received/closed history. Ineligible receiving/cancel/close transitions are rejected. |

### AS-003 - Full-order reservation or no change

**Journey:** UJ-007. **Fixture:** Product A available 5 and B available 1; one-warehouse draft requests A=3 and B=2.

| Criterion | When | Expected result |
| --- | --- | --- |
| AS-003-C01 | Confirm the shortage fixture. | Order stays Draft; B shortage is identified and A is not left partly reserved. Both balances/commitments remain at baseline. |
| AS-003-C02 | Confirm an independent sufficient fixture with B available 2. | Complete A=3/B=2 reservations are recorded from the selected warehouse; on hand is unchanged. |
| AS-003-C03 | Use an inactive/foreign product or bin outside that fulfillment warehouse. | The correct reference/eligibility rejection occurs with no order/stock/commitment partial effect. |
| AS-003-C04 | Inspect accepted detail, pick list and timeline. | Stable order-line/bin allocations explain each commitment; no physical movement is created by confirmation. Allocation ordering must follow resolved Q-001. |

### AS-004 - Competing requests for the last unit

**Journey:** UJ-007. **Fixture:** One available unit and two otherwise eligible orders each requiring one, on a real replica set.

| Criterion | When | Expected result |
| --- | --- | --- |
| AS-004-C01 | Coordinate competing confirmations so both contend for the unit. | Exactly one order confirms/reserves it; the other remains Draft with the documented unavailable-stock result. |
| AS-004-C02 | Inspect all relevant records after both settle. | On hand 1, total reserved 1, available 0; no losing-order allocation or additional physical movement. |
| AS-004-C03 | Repeat using the defined contention harness. | No observed execution oversells or leaves inconsistent partial state; record actual repetitions/environment without claiming proof from sequential requests or mocks. |

### AS-005 - Duplicate posting and lost response

**Journeys:** UJ-006, UJ-008, UJ-013. **Fixture:** Eligible receipt/shipment intents and controlled response-loss/failure points.

| Criterion | Given / when | Expected result |
| --- | --- | --- |
| AS-005-C01 | Retry an accepted receipt and shipment with their original key/intent. | Return the corresponding accepted result; quantities and physical contributions occur once, not once per request. |
| AS-005-C02 | Commit the real operation but suppress its browser response. | UI enters uncertain recovery; authorized same-key/result reconciliation finds the accepted effect without a replacement key or duplicate posting. |
| AS-005-C03 | Reuse an accepted key with a conflicting payload or from an unauthorized scope. | Correct conflict/denial; no new effect or foreign result disclosure. |
| AS-005-C04 | Retry the original accepted intent with its original now-old revision. | Accepted matching reconciliation is not falsely treated as a new stale command; current read authorization still applies. |
| AS-005-C05 | Fail inventory/view refresh after a valid accepted response. | Business outcome stays accepted with result link and separate refresh warning; no new posting is offered as the remedy. |
| AS-005-C06 | Reload the tab during uncertainty, or change access before a delayed response. | Validate current principal/workspace before using the minimal marker; no full payload/credentials persist and no old-scope DTO enters the new cache. Missing/corrupt/unavailable storage fails safely. |
| AS-005-C07 | A later retry gets auth/CSRF failure or a lookup sees no result while commit may be pending. | Neither observation alone declares the original attempt rejected; follow bounded authoritative lookup semantics and retain unresolved status if inconclusive. |
| AS-005-C08 | Disconnect before/after dispatch, then reconnect or restart the API. | No paused client queue automatically posts a new intent; accepted identity survives server restart. Exact original replay or result lookup follows the contract. |

Repeat equivalent duplicate/failure assertions for reservation, cancellation, transfer and count actions where document 31 requires them. Identical PO/quantity payloads with different new receipt identities are not automatically retries; tests must preserve the intended operation identity.

### AS-006 - Picking and cancellation boundaries

**Journeys:** UJ-007, UJ-008. **Fixture:** On hand 10, O1 reserves 4 and O2 reserves 2 in the same bin; independent branches start reserved 6/available 4.

| Criterion | When | Expected result |
| --- | --- | --- |
| AS-006-C01 | Cancel confirmed O1 before picking. | On hand 10, reserved 2, available 8; only O1's 4 release, O2's 2 remain committed; no physical movement. |
| AS-006-C02 | Mark O1 picked in an independent branch. | On hand 10, reserved 6, available 4; pick list/preparation state is recorded without deduction. |
| AS-006-C03 | Cancel picked O1 using the documented return-to-bin workflow. | Required physical-return acknowledgement/procedure is enforced; final quantities match C01 and no double deduction occurs. Exact procedure awaits documents 19/20. |
| AS-006-C04 | Instead ship picked O1 in its own branch. | On hand 6, reserved 2, available 4; one full shipment/negative effect consumes O1's matching commitment and preserves O2's. Optional tracking works both omitted and supplied. |
| AS-006-C05 | Cancel after shipment or repeat shipment as a new terminal action. | Rejected with no further stock effect; original shipment/history remains. No returns or partial shipment is silently introduced. |
| AS-006-C06 | Race ship versus eligible cancel. | At most one terminal action wins; quantities, reservations, source state and history agree with that winner, with no mixed consume/release. |

### AS-007 - Transfer conservation and state protection

**Journey:** UJ-009. **Fixture:** Pro; source on hand 12/reserved 2/available 10, destination on hand 3/reserved 0, transit 0; transfer quantity 5.

| Criterion | When | Expected result |
| --- | --- | --- |
| AS-007-C01 | Dispatch the eligible full transfer. | Source on hand 7/reserved 2/available 5; destination remains 3; transit 5 unavailable at either location. Bin on hand plus transit totals 15. |
| AS-007-C02 | Receive into valid destination bins. | Source remains 7/reserved 2; destination on hand/available 8; transit 0; total remains 15 and accepted destination effects occur once. |
| AS-007-C03 | Retry dispatch/receipt under the original identities. | Existing results reconcile without another source deduction/destination addition or duplicate movement contribution. |
| AS-007-C04 | Cancel an independent draft, then attempt cancel/delete after dispatch in another branch. | Draft cancellation creates no physical effect; dispatched stock/history cannot disappear. |
| AS-007-C05 | Use insufficient available source stock, same source/destination, inactive/wrong destination bin or foreign reference. | Each intended invalid case is rejected with unchanged relevant accepted stock/transit state and no cross-workspace disclosure. |
| AS-007-C06 | Submit equivalent operations as Starter. | Direct API action is denied even if controls are bypassed; test Pro positive behavior separately. |

### AS-008 - Count freshness, reservation floor and zero variance

**Journey:** UJ-010. **Fixture:** Independent count branches with on hand 10 and reserved 4 unless otherwise stated.

| Criterion | Given / when | Expected result |
| --- | --- | --- |
| AS-008-C01 | Enter counted 9, review variance -1 and post with a valid reason. | On hand 9, reserved 4, available 5; count and one -1 physical contribution commit together. |
| AS-008-C02 | Enter counted 3 and attempt post. | Reservation-floor rejection identifies authorized blocking orders; on hand 10/reserved 4 remain and no adjustment movement appears. |
| AS-008-C03 | Change the relevant balance/reservation revision after snapshot/review, then post. | Stale-count rejection requires review/recount; the client cannot silently replace expected stock/revision and proceed. |
| AS-008-C04 | Change stock away from 10 and back to 10 through legitimate operations before post. | Durable revision detects the intervening change even though the number matches again. |
| AS-008-C05 | Review/post counted 10 with an unchanged snapshot. | Completed count, on hand 10/reserved 4/available 6, no additional physical movement. |
| AS-008-C06 | Test missing reason for nonzero variance, negative/fractional count, zero count in an independent unreserved bin, retry and injected precommit failure. | Invalid cases reject; valid zero is not confused with blank; replay creates no second effect and injected abort leaves no partial count/balance/movement result. |

### AS-009 - Preserved history and valid archival

**Journeys:** UJ-004, UJ-005, UJ-011. **Fixture:** Existing orders/movements and independent eligible/blocked archive records.

| Criterion | When | Expected result |
| --- | --- | --- |
| AS-009-C01 | Change a product default price after a recorded order line at 1250 minor units. | The required original line value remains 1250, with stored quantities/currency/snapshots preserved under its freeze contract. |
| AS-009-C02 | Try to mutate/delete posted movements or rewrite posted receipt/shipment/count facts through ordinary routes. | Unsupported/history-changing actions are rejected; corrections cannot be hidden balance patches. |
| AS-009-C03 | Archive a warehouse/bin with stock or open work; later test a separately cleared eligible location. | Blocked cases identify the relevant constraints; eligible archival preserves readable source/history references. |
| AS-009-C04 | Archive products under the finalized rules, then inspect linked orders/balances/movements. | Eligibility/key-reuse policy is enforced and required history remains inspectable; no arbitrary cascade deletion. |
| AS-009-C05 | Edit/archive supplier/customer records under their finalized rules. | Current contact updates and archive behavior work; required historical addresses/links and order/shipment snapshots remain faithful. |
| AS-009-C06 | Race eligible archive with creation/admission of dependent work. | The chosen shared eligibility protocol prevents an inconsistent accepted pair; a precheck alone cannot pass this case. |

### AS-010 - Workspace and public-demo isolation

**Journeys:** UJ-001, UJ-002, UJ-013. **Fixture:** Private, foreign and designated demo data with distinctive expected records.

| Criterion | When | Expected result |
| --- | --- | --- |
| AS-010-C01 | Guess foreign IDs in private list/detail/action/aggregate/report/export and result-lookup requests. | No foreign data/effects; responses follow the missing/out-of-scope non-disclosure policy. |
| AS-010-C02 | Attempt direct demo create/edit/post/cancel/plan mutations. | All recognized mutation attempts are denied with no accepted sample/private change, regardless of UI visibility or CSRF/owner cookies. |
| AS-010-C03 | Supply workspace/mode/actor/privilege selectors in URLs/bodies or attach a private owner cookie while browsing demo. | Server-derived context wins; demo stays sample-only and cannot become an owner proxy. |
| AS-010-C04 | Traverse demo lists, filters, links and supported reports. | Only permitted synthetic/redacted fields appear; owner credentials, private contacts, internal sessions and other workspace records are absent. |
| AS-010-C05 | Change access lifetime with delayed old reads/mutations/401 responses, including cross-tab auth notification. | Private caches/forms retire; old completions cannot repopulate the new scope, redirect its new session or show old-context records/toasts. |
| AS-010-C06 | Load another identity's/invalid recovery marker or try its operation key. | Marker input grants no access; no result disclosure or automatic mutation; private DTO/payload data is not persisted in the marker. |

Public demo export exposure must follow resolved Q-007. Leaving that policy unresolved cannot be reported as a passed export-capability check.

### AS-011 - Plan eligibility and concurrent usage limits

**Journeys:** UJ-005, UJ-009, UJ-012. **Fixture:** Otherwise eligible Starter/Pro workspaces.

| Criterion | When | Expected result |
| --- | --- | --- |
| AS-011-C01 | Use included Starter workflows within one active warehouse. | Inventory/orders/receipts/shipments/counts/reports operate; these are not incorrectly Pro-gated. |
| AS-011-C02 | Starter attempts a second active warehouse, transfer operation or CSV. | Intended plan denials occur through direct API calls without new accepted effects. |
| AS-011-C03 | Upgrade to Pro and create up to three active warehouses/use eligible transfer and CSV operations. | Accepted simulated plan state enables the included Pro capabilities; excess warehouse creation is denied. |
| AS-011-C04 | Race competing creation/activation requests at the final warehouse slot. | Limit cannot be exceeded; accepted usage/current workspace state reconcile under the shared write boundary. |
| AS-011-C05 | Race warehouse/transfer admission with a plan change. | Outcomes are consistent with one allowed ordering; stale client eligibility cannot admit an invalid operation. |

### AS-012 - Downgrade blockers and retained access

**Journey:** UJ-012. **Fixture:** Separate Pro cases with multiple active warehouses, unfinished transfers, both blockers, and a valid one-active/no-unfinished case containing legitimate completed transfer history.

| Criterion | When | Expected result |
| --- | --- | --- |
| AS-012-C01 | Downgrade with the warehouse blocker alone, transfer blocker alone and both. | Each specific authorized blocker is reported; plan remains Pro and records/history remain intact. |
| AS-012-C02 | Downgrade with one active warehouse and no unfinished transfers. | Simulated Starter change succeeds with no payment/charge. Any historical second warehouse has been legitimately cleared/archived under its rules. |
| AS-012-C03 | Read completed transfer/source history after valid downgrade, then attempt new gated operations. | Required history remains readable while new transfer/CSV/excess warehouse actions are denied. |
| AS-012-C04 | Reconcile an old accepted transfer key/result after downgrade. | Current authorized history/result is available without a new effect or false new-command plan denial; conflicting payload reuse still fails. |
| AS-012-C05 | Introduce competing unfinished transfer/warehouse change during a downgrade request. | Shared controls prevent an invalid final plan/usage/state combination. Exact unfinished-state classification must resolve Q-009. |
| AS-012-C06 | Inspect billing before/after simulated changes and blocked attempts. | Plan, benefits, usage and illustrative prices agree with accepted server state; no card/payment-provider flow appears. |

### AS-013 - Filtered reports and complete CSV rows

**Journey:** UJ-011. **Fixture:** One specified report with 26 independently expected matching rows, two rows excluded by supported warehouse/date filters, and a foreign-workspace row; default page size 25.

| Criterion | When | Expected result |
| --- | --- | --- |
| AS-013-C01 | Run current inventory, low-stock, outstanding-purchase and movement reports against their independent oracles. | Each report uses the finalized metric/observation semantics and only authorized rows/totals; Q-002 must be resolved for low-stock/incoming/transit assertions. |
| AS-013-C02 | Browse the 26-row matching fixture. | Page 1 has 25 and page 2 has 1 in the documented stable order; excluded/foreign rows are absent and authorized matching total is 26. |
| AS-013-C03 | Change filters/search/page size or use browser back/forward; submit invalid filters/pages. | Correct URL/query meaning and page reset; invalid input does not silently become an unfiltered query. Max page size 100 is enforced; a valid beyond-range page is empty. |
| AS-013-C04 | Export as Pro from either visible page. | A complete accepted CSV contains exactly the 26 matching rows under the same agreed observation, not just the visible page or excluded rows. |
| AS-013-C05 | Include delimiter/newline/quote and spreadsheet-formula text plus valid negative numeric movement fixtures. | Output preserves intended values and applies the documented safe encoding/formula policy; numeric/text handling is checked independently. |
| AS-013-C06 | Export as Starter, exceed the decided bound, or fail before/after download output. | Plan/bound errors are actionable; no silent truncation or JSON-as-CSV success. Partial/failed output is not reported as a complete file. |
| AS-013-C07 | Combine date boundaries, workspace timezone and concurrent updates using the defined report observation contract. | Expected included/excluded rows and totals agree at the specified boundary; do not substitute a fixed UTC day or assume cross-page snapshot stability. |

### AS-014 - Owner access and protected writes

**Journey:** UJ-002; also the operator provisioning procedure. **Fixture:** Synthetic configured owner and valid session/security settings.

| Criterion | When | Expected result |
| --- | --- | --- |
| AS-014-C01 | Provision the owner from safe deployment inputs, then repeat normal provisioning. | Required identity/membership/status exists without public signup; existing credentials/private records are not silently reset. |
| AS-014-C02 | Sign in with valid/invalid credentials and test defined inactive/account/session cases. | Eligible owner access succeeds; invalid cases give safe documented feedback without account-existence disclosure or wrong workspace access. |
| AS-014-C03 | Sign out, refresh/private-navigate, and exercise an uncertain logout response. | Confirmed sign-out removes that session's access; local private data is hidden on uncertainty without claiming a successful server logout. |
| AS-014-C04 | Inspect configured cookies/session persistence and missing/invalid CSRF writes, including login/logout coverage. | Session/CSRF contract is enforced; browser-only hidden controls or SameSite alone cannot pass. Exact Q-012 values must be defined first. |
| AS-014-C05 | Exercise login throttling and documented proxy/IP behavior. | Limits/retry guidance work without an unintended proxy bypass; no credentials/tokens enter logs or problems. |
| AS-014-C06 | Use keyboard, password manager/autocomplete and paste through sign-in. | Labels, focus and generic errors are usable; no new memory/puzzle barrier or unsupported auth feature is introduced. |

### AS-015 - Currency boundary and exact historical values

**Journey:** UJ-003. **Fixture:** Independent pre/post-first-posting contexts and contract-valid supported currencies/ranges.

| Criterion | When | Expected result |
| --- | --- | --- |
| AS-015-C01 | Edit permitted owner/workspace name and timezone, and set currency before the allowed boundary. | Accepted values persist and format relevant views correctly; event instants/history are not rewritten. |
| AS-015-C02 | Attempt currency edit after the defined first posting. | Server rejection and visible lock reason; workspace and historical money retain their currency. |
| AS-015-C03 | Race first posting with currency change. | One valid ordering results; no accepted operation combines incompatible workspace/line currency assumptions. |
| AS-015-C04 | Submit fractional stock, invalid count signs or unsafe/out-of-range money/conversion under the defined schemas. | Correct validation failures without silent rounding or partial posting; allowed whole-unit/zero-count and boundary values succeed in eligible branches. |
| AS-015-C05 | Change a catalog default after preserving 1250 minor units on an order line. | Recorded line quantity/value/currency remains unchanged; current defaults update independently. |
| AS-015-C06 | Change currency before first posting while monetary drafts already exist. | Follow the explicit owning contract without silent draft-money reinterpretation or invented conversion. Documents 12/18/19/29 must resolve this Q-004 detail before qualification. |

### AS-016 - Seed repeatability and owner/demo separation

**Support procedure:** Operator sample setup, not a public UI action. **Fixture:** Isolated authorized seed target, synthetic office-accessories scenarios and separately configured owner.

| Criterion | When | Expected result |
| --- | --- | --- |
| AS-016-C01 | Run the normal seed once. | Surat/Ahmedabad sample master/operation records are coherent; positive opening stock is explained by adjustment movements. |
| AS-016-C02 | Reconcile seeded PO/SO/reservation/shipment/transfer/count history. | Quantities, sources, transit and commitments agree; sample Pro browsing is useful and read-only at public access. |
| AS-016-C03 | Rerun the same normal seed, then repeat after permitted user edits. | No duplicate stock/documents/movements; preservation behavior matches document 32 rather than restoring edits/soft archives implicitly. |
| AS-016-C04 | Include an existing configured owner and private records. | Credentials/private data are not reset or copied publicly; sample contacts/actors are synthetic/redacted. |
| AS-016-C05 | Run setup with an invalid/unsafe target or invoke normal install/startup. | Target guard fails safely; ordinary startup/install performs no destructive reset or repeated stock creation. |

### AS-017 - Operational UI and portfolio experience

**Journeys:** UJ-001 through UJ-013 as applicable. **Fixture:** Eligible domain records plus long/empty/error/stale variants; supported browser/layout/accessibility matrix must be defined.

| Criterion | When | Expected result |
| --- | --- | --- |
| AS-017-C01 | Navigate all included public/private/demo views and linked records. | Routes and Dashboard/Products/Contacts/Inventory/Purchasing/Sales/Reports/Settings grouping work; no inaccessible or unrelated deferred module is needed. |
| AS-017-C02 | Create/edit/find/detail/archive eligible products. | SKU/name/category/unit/threshold/cost/price fields, duplicate/invalid feedback and authorized balance/movement links work under domain rules. |
| AS-017-C03 | Create/edit/find/detail/archive eligible suppliers/customers. | Business/contact/address/status fields and linked supplier PO/customer sales/shipment histories work; no portal account is created. |
| AS-017-C04 | Create/edit/browse warehouses and bins. | Relationships, active/archive state, stock views and blockers are visible/usable; plan enforcement still works through the API. |
| AS-017-C05 | Save/edit PO and SO drafts and inspect operational detail/history. | Required contacts/warehouse/dates/line quantities/costs/prices, stable line identity and subsequent receipt/pick/shipment links work. Save draft has no hidden posting. |
| AS-017-C06 | Filter dashboard and inventory/movement views and follow summaries. | Included metrics/drilldowns and SKU/warehouse/bin/date/type filters match their server meaning; quantity labels distinguish physical/committed/incoming/transit. |
| AS-017-C07 | Exercise first-load, paused/offline, empty, read-error, background-stale, rejected, accepted-refresh-failed and uncertain states. | Distinct actionable presentation with no fabricated zeros, false success or generic new-key retry after uncertainty. |
| AS-017-C08 | Refetch while a form is dirty; review/submit; navigate or dismiss the view during submission. | No silent overwrite/revision advance; explicit review occurs and application-level outcome survives unmount. No navigation claim cancels a server commit. |
| AS-017-C09 | Complete relevant controls/forms/tables/dialogs by keyboard and inspect assistive-technology feedback. | Labels, order, focus, modal close/restore, field summaries and status announcements work under document 08. |
| AS-017-C10 | Check contrast/targets, long content, 200% text enlargement, 320 CSS-pixel equivalent reflow and reduced motion. | Applicable WCAG 2.2 AA target is met for the evaluated scope; table exceptions retain usable labeled access. Record individual failures and actual matrix coverage. |
| AS-017-C11 | Inspect landing copy, both entry points and final screenshot slots. | Required benefits/workflow/plans/FAQ are accurate; dashboard/inventory/sales WebP captures are actual synthetic-workspace screens with useful alternatives. |
| AS-017-C12 | Browse the synthetic Pro demo across both warehouses. | Persistent read-only/sample context, meaningful linked transfer/history views and safe redaction; no public owner credentials or locally simulated accepted mutations. |
| AS-017-C13 | Use workspace/profile/billing views after accepted settings/plan changes. | Permitted editable fields and currency-lock/plan/blocker feedback reflect server state; no unsupported profile/payment feature appears. |
| AS-017-C14 | Download CSV or receive a problem/failed transfer. | File/error content types are handled correctly; output is not cached/persisted as private query data and a partial file is not labeled complete. |

AS-017 does not certify a complete interface from one viewport/screenshot. Its component assertions require their own evidence; direct API/database security and stock checks remain separate.

### AS-018 - Release configuration, restore and traceability

**Support procedure:** Authorized release/operator qualification, not extra end-user functionality.

| Criterion | Given / when | Expected result |
| --- | --- | --- |
| AS-018-C01 | Build/check the actual workspace under selected toolchain and verify runtime/native dependencies. | Shared contracts resolve in web/API, intended type/lint/test/build checks pass and browser bundles contain no server/test secrets or code. Metadata review alone is insufficient. |
| AS-018-C02 | Deploy within existing authorization and run defined smoke checks. | One HTTPS origin, API/SPA route separation, actual session/proxy/cookie configuration and private/demo navigation work on the recorded target. |
| AS-018-C03 | Back up and restore into an appropriate isolated target, then reconcile before allowing writes. | Source/balance/reservation/movement/operation identities are coherent and restored-session handling follows the procedure; backup-file existence alone does not pass. |
| AS-018-C04 | Qualify the specified workload, pagination/export limits and recovery targets. | Measured results meet previously defined budgets; unresolved Q-010/Q-011 or unmeasured capacity cannot become PASS. |
| AS-018-C05 | Review request/application logs, health output and retained evidence. | Required correlation/diagnosis is available with credentials/session/CSRF/private-body redaction; no public environment dump. |
| AS-018-C06 | Rehearse applicable migration/index/recovery procedures under their safe target controls. | Constraints and history survive; no implicit startup reset, destructive index workaround or direct stock patch conceals a mismatch. |
| AS-018-C07 | Reconcile first-release requirements to real tasks/checks/evidence. | Included FR/BR/NFR obligations are addressed; blocked/failed/not-run assertions stay open. Deferred items are excluded explicitly, not silently counted as completed. |

## 6. Functional coverage index

This is a planning/navigation index, not the live traceability matrix or proof of passed coverage. Ranges include every existing ID between their stated endpoints. The final matrix must bind actual task/check/evidence references and retain all applicable BR/NFR obligations.

| Functional requirement group | Journey / expanded acceptance anchors |
| --- | --- |
| FR-ACC-001, FR-ACC-002, FR-ACC-004 | UJ-002; AS-014, AS-010, AS-016-C04. |
| FR-ACC-003 | UJ-003; AS-015, AS-017-C13. |
| FR-CAT-001 through FR-CAT-003 | UJ-004; AS-017-C02, AS-009-C01, AS-009-C04. |
| FR-CON-001, FR-CON-002 | UJ-004; AS-017-C03, AS-009-C05. |
| FR-WHS-001, FR-WHS-002 | UJ-005; AS-017-C04, AS-009-C03, AS-009-C06, AS-011. |
| FR-INV-001 through FR-INV-003 | UJ-011; AS-001, AS-007, AS-013, AS-017-C06. |
| FR-INV-004 | UJ-006 and operator setup; AS-001, AS-016-C01. |
| FR-PUR-001 through FR-PUR-006 | UJ-006; AS-001, AS-002, AS-005, AS-017-C05. |
| FR-SAL-001 through FR-SAL-004 | UJ-007; AS-003, AS-004, AS-006, AS-017-C05. |
| FR-FUL-001 through FR-FUL-004 | UJ-008; AS-001-C04, AS-005, AS-006. |
| FR-TRF-001 through FR-TRF-004 | UJ-009; AS-007, AS-011, AS-012. |
| FR-CNT-001 through FR-CNT-004 | UJ-010; AS-008, AS-001-C06. |
| FR-DSH-001, FR-DSH-002 | UJ-011; AS-017-C06, AS-013-C01. |
| FR-REP-001 through FR-REP-003 | UJ-011; AS-013, AS-017-C14. |
| FR-PLN-001 through FR-PLN-004 | UJ-012; AS-011, AS-012, AS-017-C13. |
| FR-PUB-001 through FR-PUB-003 | UJ-001; AS-017-C11. |
| FR-DEM-001 through FR-DEM-003 | UJ-001; AS-010, AS-017-C12. |
| FR-APP-001 through FR-APP-003 | Relevant UJ flows; AS-017-C01, AS-017-C07 through AS-017-C10, AS-013-C03, AS-005. |
| FR-SED-001, FR-SED-002 | Operator setup; AS-016. |

## 7. Evidence, unresolved details and completion rules

Document 34 must turn these assertions into actual checks with independently expected results, safe environments and repeatable procedures. Use real replica-set evidence for transactional/concurrency claims, API checks for direct authorization/plan guards, and browser/component/visual/keyboard/assistive-technology checks for the UI claims they can establish. A mocked timeout, viewport emulation or automated accessibility scan must be labeled with its actual scope rather than certify untested production/network/device behavior.

Required evidence identifies criterion ID, requirement links, actual revision/configuration, fixture baseline, action/procedure, independently expected result, observed result, environment and limitations. Record PASS, FAIL or NOT RUN for checks. Implementation task states remain the separate NOT STARTED/IN PROGRESS/BLOCKED/DONE system. Criteria are not checked tasks; this file has no completion percentage.

Contract-dependent branches remain explicitly open until their owners settle the following:

| Existing decision | Acceptance affected / owning detail |
| --- | --- |
| Q-001 | Allocation/bin ordering in AS-003/AS-006; document 19/29-31. |
| Q-002, Q-003 | Low-stock/incoming/transit/date/filter/report observation/export semantics in AS-013 and AS-017-C06; documents 17/23/30. Pagination defaults already follow document 06. |
| Q-004 | Currency-lock boundary and treatment of existing monetary drafts in AS-015; documents 12/18/19/29/31. |
| Q-005 | Count scope/snapshot/freshness in AS-008; documents 22/29-31. |
| Q-006 | State/line/effect identity, revision binding, operation-key/replay/result/no-effect lookup in AS-002 through AS-009 and UJ-013; documents 29-31 plus domain owners. |
| Q-007 | Public demo export policy in AS-010/AS-013/AS-017; documents 23-25/30. |
| Q-008, Q-009 | Archive/key-reuse and unfinished-transfer/downgrade classifications in AS-009/AS-012; documents 14-16/21/24/29-31. |
| Q-010, Q-011 | Browser/workload/performance/recovery targets and actual replica-set/host setup for AS-004/AS-017/AS-018; documents 08/34-36. |
| Q-012 | Provisioning/session/CSRF/throttling inputs and exact seed scenarios in AS-014/AS-016; documents 12/13/30/32/35. |

The accepted light-theme/accessibility direction, API/page defaults and state-recovery architecture already selected in documents 03-09 must be carried forward; unresolved details are not permission to discard them. Conversely, this document does not invent a new enum, endpoint, allocation algorithm, currency conversion, exact recovery deadline or additional paid service merely to make an acceptance row executable.

Future phase/sprint plans must map these stable references to real dependency-ready tasks. Document 37 and the [release checklist](Implementation/RELEASE_ACCEPTANCE_CHECKLIST.md) will consolidate actual coverage without waiving any included outcome. Preserve the [agreed documentation tree](README.md), keep the existing AS family meanings intact and author related files only when requested. No implementation, test execution or release acceptance is established by this file.

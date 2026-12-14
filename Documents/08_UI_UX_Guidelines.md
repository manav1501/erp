# 08 - UI/UX Guidelines

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date and accessibility-source review: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/08_UI_UX_Guidelines.md`  
> Status: selected experience/design guidance; no screens, components, assets or accessibility verification implemented.

## 1. Purpose and design authority

Stockroom must help an owner understand stock and complete warehouse work accurately. This document defines the shared visual direction, navigation, layout, interaction, feedback and accessibility principles for its public landing page, private workspace and read-only demo.

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [overview](01_Project_Overview.md) and [requirements](02_Features_and_Requirements.md) under [AGENTS.md](../AGENTS.md). Follow the selected stack in [03_Tech_Stack.md](03_Tech_Stack.md), source boundaries in [04_Project_Structure.md](04_Project_Structure.md), stock semantics in [05_Database_Design.md](05_Database_Design.md), API conventions in [06_API_Design.md](06_API_Design.md), and state/recovery architecture in [07_State_Management_Architecture.md](07_State_Management_Architecture.md).

This document owns shared experience rules. Exact visual values belong in [26_Design_Tokens.md](26_Design_Tokens.md); component interfaces, variants and accessibility contracts in [27_Shared_Component_Spec.md](27_Shared_Component_Spec.md); exact routes/screen interactions in [28_Web_Routes_Screens_and_Form_Behavior.md](28_Web_Routes_Screens_and_Form_Behavior.md). Domain specifications own business behavior. Do not copy incompatible values, components or workflows from the reference repositories.

The proposal's private landing draft is design-reference context, not a reviewed application screen or proof of implemented behavior. Other linked specifications remain planned unless independently present. This request authors only this document and does not create UI code, screenshots, mockups, tests or sibling files.

## 2. Experience principles and visual direction

| Principle | Application to Stockroom |
| --- | --- |
| Show operational context | Keep document identity/status, warehouse, relevant dates and source links visible near the task. |
| Distinguish stock concepts | Label on hand, reserved, available, incoming and in transit explicitly; avoid an unexplained single "Stock" number. |
| Make actions predictable | Use explicit verbs and review the actual submitted intent before posting. |
| Keep results truthful | Loading, stale, rejected, accepted and uncertain outcomes must look and read differently. |
| Preserve working context | Retain applied filters/navigation and useful draft input without overwriting dirty forms on refetch. |
| Make traceability reachable | Link posted operations to movements, source records and relevant history. |
| Keep access understandable | Show private/demo context, plan restrictions and blockers without implying that UI controls enforce authorization. |
| Design for keyboard and varied layouts | Included operations remain usable without hover, precise pointer control or a wide monitor. |

Select a light primary theme for the POC: restrained neutral surfaces, readable dark text, clear borders and one semantic brand accent for primary actions/selection. Use a system sans-serif font stack initially, with tabular numerals for quantity/money columns where supported. The exact palette, type scale, spacing, radii, control sizes and elevation values must be specified in document 26 rather than invented per screen.

A complete dark theme is not required by the proposal. Semantic tokens should permit later extension without making an unimplemented theme a release claim. Use Lucide icons and the selected shadcn/Radix-backed component path. Favor informative tables, lists and cards; avoid decorative dashboards, excessive gradients, large animations or charts without an included requirement.

Use clear English interface copy for the initial release while supporting Unicode business/product names. Do not infer a translated interface or additional localization module from the sample warehouse cities. Currency/timezone presentation still follows the configured workspace.

## 3. Information architecture and navigation

| Navigation group | Included destinations | Entry routes from the proposal |
| --- | --- | --- |
| Dashboard | Operational overview and filtered drilldowns. | `/app` |
| Products | Catalog list/detail/create/edit/archive. | `/app/products` |
| Contacts | Suppliers and customers. | `/app/suppliers`, `/app/customers` |
| Inventory | Balances, warehouses/bins, transfers, stock counts and movements. | `/app/inventory`, `/app/warehouses`, `/app/transfers`, `/app/counts`, `/app/movements` |
| Purchasing | Purchase orders and receiving. | `/app/purchase-orders`, `/app/receipts` |
| Sales | Sales orders, picking and shipment history. | `/app/sales-orders`, `/app/shipments` |
| Reports | Included operational reports and eligible CSV export. | `/app/reports` |
| Settings | Workspace/profile and simulated billing. | `/app/settings`, `/app/settings/billing` |

Public entry points are `/`, `/login` and `/demo`. Document 28 will define detail/action suffixes and demo navigation paths. These UI routes are distinct from `/api/v1` resources. Do not add navigation for deferred accounting, returns, staff invitations, barcode scanning or carrier integrations.

Use a stable workspace shell with a navigation region, top context/account area and main content. On wide layouts, a persistent sidebar is appropriate; on narrow layouts, use an accessible menu/drawer. Active location must be identifiable by text/state as well as color. Use breadcrumbs where document relationships help, without making them the only route back.

Display the current workspace identity and private/demo mode. This POC does not need a multi-workspace switcher, invite button, global search engine or notification center. Warehouse filters narrow the current view; they do not change workspace access. Demo navigation reuses the operational structure for permitted reads and does not expose private profile/account data.

## 4. Page layout and responsive behavior

### 4.1 Shared page hierarchy

Use a consistent sequence: page title and concise context; principal action; filter/search toolbar when applicable; primary table/form/detail content; related history or supporting information. A document detail should identify its number/reference, lifecycle status, contact, warehouse and dates before line items and actions.

Use one prominent primary next action for the current context. Put secondary actions nearby and less frequent eligible actions in a labeled menu. An order's ordinary progression should not require hunting through an icon-only overflow menu. Keep cancellation/archive actions distinct from back-navigation and from normal posting.

Use summary cards only for the included metrics: low-stock SKUs, open receipts, orders awaiting dispatch and recent movement context. Do not invent revenue, valuation, profit or forecast metrics to fill a layout. Keep dashboard warehouse scope visible and drilldowns faithful to the displayed filter context.

### 4.2 Responsive rules

Layouts adapt to available content width, not device names. Stack form sections and review summaries on narrow screens; wrap filter/action toolbars; preserve visible labels and keyboard reachability. Exact breakpoints/layout tokens belong in document 26.

Ordinary content must reflow at a 320 CSS-pixel equivalent width without losing functionality. Genuine two-dimensional tables can use a clearly bounded horizontal-scroll region; the whole page must not become a wide canvas. Provide a usable narrow-screen presentation for line-entry fields rather than forcing a complete desktop form to shrink. [W3C reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

For dense data, prioritize key columns and offer labeled access to remaining details; do not silently remove warehouse/bin identity, quantity meaning or the action needed to complete a task. A stacked/card alternative must retain equivalent labels and relationships. Sticky headers/action bars must not hide focused fields, error messages or final rows, including with mobile keyboards and zoom.

Responsive web behavior is included. A native mobile app, offline warehouse client and barcode-device workflow are not added by these guidelines.

## 5. Visual semantics and data presentation

### 5.1 Semantic styles

Use document 26's semantic tokens through shared components. Do not hardcode a different palette/status style for every module.

| Meaning | Use |
| --- | --- |
| Neutral | Draft, archived/canceled/closed history and secondary information where no current problem exists. |
| Informational | Issued, confirmed, picked or in-transit progress, with the exact state label. |
| Success | Known accepted/completed results, such as received, shipped or posted. |
| Warning | Low stock, partial receiving, stale data/review and unresolved conditions needing attention. |
| Error/danger | Invalid input, denied/failed actions and destructive-action emphasis where appropriate. |

Color never supplies the sole meaning. Pair semantic styling with readable text and appropriate icons. A normal shipment confirmation is a business action, not automatically a danger-red button; reserve strong destructive emphasis for the actual consequence. Completed cancellation/history need not look like an active system failure.

Status labels must map to documented server states or explicit presentation groupings. Do not invent a persisted "Partially Shipped" state or treat the dashboard phrase "awaiting dispatch" as a new enum. Exact badges/variants belong in document 27.

### 5.2 Quantities, money and time

- Right-align comparable numeric columns and keep headers/units visible. Use tabular numerals where appropriate and distinguish SKU/bin identifiers from quantities.
- Show on hand, reserved and available separately. Explain availability in plain language; incoming and in-transit units must not appear as available destination stock.
- Display signed variance/movement values with an explicit sign/type and context. A negative movement is not a negative physical balance.
- Show a known zero as zero. Use a labeled unavailable/loading state for missing or failed data; never substitute zero for an error.
- Format money from validated minor units using the workspace currency; show a currency code where a symbol alone could be ambiguous. Subscription USD prices remain a separate illustrative pricing context.
- Display dates/times with the applicable workspace timezone and useful precision. Relative time can supplement an absolute timestamp but must not replace traceable event time.
- Label last-observed/refreshed data honestly. A browser refresh time is not a warehouse event time or proof that stock cannot have changed.
- Preserve recorded order prices/addresses and other required snapshots. A catalog/contact edit must not make historical documents appear to have changed.

Do not hide critical identifiers only in hover tooltips or truncate different records into indistinguishable labels. Long text should wrap or have accessible access to its full value. Browser-visible values and formatting do not become authoritative stock calculations.

## 6. Lists, filters and tables

Use a common toolbar pattern: labeled search, applicable filters, current result scope, clear-filters control and the eligible main action. Keep active filters visible through fields or removable labels. Distinguish an empty dataset from no matches under filters, and provide the appropriate permitted next action.

Applied search/filter/sort/page state follows document 07's URL ownership. Reset page on a changed dataset/filter and keep browser back/forward meaningful. Show page size/count information using authorized server metadata; the selected API default is 25 and maximum is 100. A visual page is not the entire report/export dataset.

Use native table semantics for ordinary data lists, with associated headers and labeled sort controls. A table containing links/buttons is not automatically an ARIA grid; only adopt a grid interaction model when its keyboard contract is deliberately implemented and tested. [WAI table pattern](https://www.w3.org/WAI/ARIA/apg/patterns/table/).

Row actions need specific accessible names, such as "View purchase order [reference]" or "More actions for [product]". A row click can supplement an explicit link but cannot be the only way to open a record. Keep keyboard focus visible and pagination usable. Do not implement bulk posting, mass editing or selection-driven CSV behavior unless the owning scope requires it.

Keep loading geometry stable with appropriate skeletons or progress feedback. On background refetch, retain only same-scope/same-query last-known data with refresh/stale feedback. Do not show previous private/demo or differently filtered rows as if they match the new view. Export labels must state matching rows/filter scope rather than imply that only the visible page downloads.

## 7. Forms and validation

Group related fields with visible labels and concise instructions. Mark required fields consistently, including textual meaning; placeholders do not replace labels. Show units/currency and constraints next to relevant inputs, not only after an error. Use native/accessible controls for dates, choices and searchable product/bin selection.

React Hook Form/Zod manage editable values and input validation under document 07. Entering a decimal quantity must produce validation feedback, not silent rounding. Money entry must preserve the contract's exact conversion rules. Distinguish blank from zero, especially in stock counts. Product/contact defaults initialize permitted draft values; background refetch does not overwrite edits or silently update the submission revision.

Use an error summary for a form with multiple errors and associate field messages with their controls. Move focus appropriately after a failed submit and allow the user to reach each correction. Keep useful input after a definitive rejection. Do not clear a long order form because one line is short or one bin is invalid. [WAI form-notification guidance](https://www.w3.org/WAI/tutorials/forms/notifications/).

Dependent selectors must reflect the operation's context: receiving bins belong to the source PO warehouse; sales allocations belong to its fulfillment warehouse; destination transfer bins belong to the destination. If a parent selection changes, invalidate incompatible child selections visibly rather than submit hidden stale IDs. The server still validates all references.

Use appropriate line-entry patterns with stable line identity and explicit add/remove controls. Do not require drag-only reordering or treat array position as source-line identity. Reasons are required where the domain specifies them, including PO remainder closure and nonzero count adjustments; do not invent a mandatory reason for every ordinary action.

If navigation would discard dirty edits, use a clear in-app choice to stay or leave where practical. Explain what is saved versus local. A pending/uncertain operation follows the application-level recovery flow even if its form/dialog is closed; browser navigation cannot be presented as canceling a server commit.

## 8. Review, confirmations and stock workflows

### 8.1 Common action pattern

Separate editable preparation, review, explicit submission and observed outcome. Review shows source document, contact when relevant, warehouse(s), SKU/bin allocations, quantities and required reasons. Display a stock-impact preview only when its meaning is supported by the server/contract; do not invent client-computed authoritative after-balances or require an unspecified preview endpoint.

Use action-specific labels: **Issue purchase order**, **Post receipt**, **Confirm sales order**, **Mark picked**, **Confirm shipment**, **Dispatch transfer**, **Receive transfer**, **Post count** and **Close remainder**. "Save draft" must not issue, reserve, receive or ship. Use "Back to editing" for review navigation so it cannot be confused with a business cancellation.

During submission, disable duplicate submission for that target/action and show an indeterminate working label. Do not fabricate percentage progress or accepted state. Other unrelated work may remain available. If the user dismisses an in-flight dialog, explain that it closes the view, not the operation; retain its application-level outcome/recovery state.

### 8.2 Workflow-specific communication

| Workflow | Required review/result guidance |
| --- | --- |
| Purchase issue | Explain expected supply is recorded; no physical stock is added by issue. |
| Partial receipt | Distinguish ordered, previously received, arriving now, closed and remaining quantities. Review destination bins and source PO; an over-receipt rejection leaves no partial posting. |
| PO cancellation/remainder closure | State eligible action and affected outstanding quantity. Require the documented closure reason and explain that physical stock/history is preserved. |
| Sales confirmation | Show one fulfillment warehouse and intended lines/allocations. Report shortages by line; failed confirmation keeps Draft and reserves nothing. |
| Picking | Show SKU, bin and quantity in a clear pick list. Marking picked is preparation, not another stock deduction. |
| Shipment | Review the full order, matching commitments and optional tracking reference. Explain that shipment consumes reserved/on-hand units and shipped orders have no first-release returns/cancellation flow. |
| Unshipped sales cancellation | Explain reservation release and the required return of picked goods to assigned bins. Reflect the documented workflow; a checkbox must not pretend to verify a physical action. |
| Transfer dispatch | Identify distinct source/destination warehouses, source bins and full quantity; explain that units become unavailable in transit. |
| Transfer receipt | Identify the dispatched transfer and destination bins; receipt makes units available there once. Dispatched transfers are not offered a draft-cancel shortcut. |
| Count review/post | Show expected, entered counted and signed variance values. Require review/recount for stale balances; show reservation-blocking orders; a matching count completes without a movement. |
| Opening stock | Use the documented controlled setup/adjustment route and auditable history; do not add an editable balance cell as an alternative. |

Do not prefill a counted value with expected stock in a way that silently confirms a count the owner has not entered. Do not hide the available/committed distinction to make a shortage appear resolved. Document 28 and the module specifications will define exact fields, action eligibility and any physical-return acknowledgement procedure.

## 9. Feedback, errors and uncertain outcomes

Follow document 07's separation of business outcome from refresh state. Feedback must be persistent enough to complete the next action; a brief toast is not the only record of a failed post, shortage, blocker or uncertain result.

| State | Required experience |
| --- | --- |
| Access resolving | Gate private content/actions while the server context is unresolved. |
| First load | Show labeled loading feedback without fabricated records or stock values. |
| Offline/paused read | Explain that current data is unavailable; do not render an empty-result claim. |
| Successful empty result | Explain whether there are no records or no matches and offer a permitted next action. |
| Background refresh | Retain only permitted last-known data and communicate refresh activity where meaningful. |
| Refresh error with old data | Label it stale/refresh failed; offer a read refresh and avoid implying current availability is guaranteed. |
| Validation/domain rejection | Preserve edits, highlight fields/lines and explain the required correction or blocker. |
| Accepted posting | Show the committed source/result and history link; refresh affected views. |
| Accepted posting, refresh failed | Keep success explicit and offer refresh; never offer a fresh duplicate as the remedy. |
| Outcome unknown | State that acceptance could not be confirmed and offer the documented check-status/source-history path, not a new posting. |
| Session confirmed invalid | Hide retired private data, show sign-in recovery and preserve only the scoped unresolved metadata allowed by document 07. |
| Forbidden/plan restriction | Explain the relevant eligibility issue without treating every `403` as logout. |

Example copy illustrates meaning, not final contract messages or assertions that a feature works:

- Shortage: "This order could not be confirmed. Review the quantities marked short. No stock was reserved."
- Stale count: "Stock changed after this count was reviewed. Review or recount before posting."
- Accepted with refresh failure: "Receipt posted. Inventory could not refresh. Refresh inventory."
- Uncertain outcome: "We could not confirm whether this receipt posted. Check its status before receiving again."
- Locked currency: "Base currency is locked after the first posted operation."

Only use definitive "no stock changed" copy when the API contract establishes that outcome for the intent. A timeout, request abort or later authentication error does not prove an earlier attempt failed. Display an authorized support/reference identifier when useful for recovery, without exposing raw tokens, stack traces or request bodies.

Do not show a generic retry button that creates a new operation key after uncertainty. Dirty edits, accepted results and scoped reload markers follow document 07; no draft/order payload is persisted merely for UI convenience.

## 10. Accessibility target and interaction requirements

Select **WCAG 2.2 Level AA for applicable included interfaces** as the design/verification target. This is a target to implement and test, not an existing conformance claim or external certification. Document 34 must record actual scope, assistive-technology/browser checks, failures and limitations. [WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/).

### 10.1 Perception and layout

- Meet applicable text contrast: at least 4.5:1 for ordinary text and 3:1 for qualifying large text, subject to the criterion's exceptions. Do not use low contrast merely to make dense data feel subdued. [Text contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
- Meaningful authored control/state indicators and graphics need the applicable 3:1 non-text contrast. Validate actual token combinations, including focus and selected states. [Non-text contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
- Use readable text, sufficient spacing and zoom/reflow support. Test 200% text enlargement and the narrow/zoomed reflow behavior; do not solve long content by clipping it.
- Pair status/variance colors with text, labels or symbols. Informative icons/images have useful alternatives; decorative icons do not add repeated screen-reader noise.
- Respect reduced-motion preferences. Avoid required animation, flashing attention cues and skeleton effects that obscure the task.

### 10.2 Keyboard, focus and targets

Use semantic landmarks, a main-content skip link, logical headings and meaningful control/link names. Keyboard users must reach search, filters, line fields, menus, pagination, dialogs and primary actions without a pointer. Do not introduce drag-only or hover-only essential behavior.

Keep a clear visible focus indicator. Sticky navigation, banners, footers and mobile keyboards must not entirely hide focused controls; aim to keep the focused control and relevant message fully visible in ordinary use. [Focus-not-obscured guidance](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html).

Meet the applicable 24 by 24 CSS-pixel minimum target-size rule or its valid spacing/other exceptions. Prefer larger comfortable hit areas for primary/touch controls; document 26/27 must encode the actual sizes without shrinking table actions into inaccessible targets. [Target-size guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).

Disabled actions need an adjacent or otherwise keyboard-reachable reason. A tooltip attached only to a disabled, unfocusable button is insufficient. If an action is absent in demo, the persistent demo notice explains why editing is unavailable.

### 10.3 Dialogs and announcements

Modal dialogs need a meaningful title/description, appropriate initial focus, contained tab order, an accessible close path and sensible focus restoration. Escape/close behavior must not strand the user or imply that an already dispatched server operation was undone. Keep large review content readable and choose initial focus appropriate to the consequence/content rather than always focusing the destructive action. [WAI modal-dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

Announce significant validation/outcome changes using appropriate status/alert semantics without repeated announcements on every background refetch. Associate field errors with inputs and keep an accessible persistent summary when correction is required. Move focus on route/dialog/error transitions intentionally; a toast alone must not steal focus away from a working form.

Use the selected Radix-backed components for their appropriate interaction patterns, but verify the assembled screen's labels, composition, focus and contrast. A primitive's accessibility support does not certify the application. [Radix accessibility guidance](https://www.radix-ui.com/primitives/docs/overview/accessibility).

### 10.4 Sign-in accessibility

Allow password-manager use, autocomplete and paste. Provide visible email/password labels, an accessible password-visibility control if included, and generic invalid-credential feedback. Do not introduce a memory/puzzle task or forced manual transcription as the only way to sign in. No signup, social login or password-recovery module is added by this guideline. [Accessible-authentication guidance](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html).

## 11. Module presentation rules

| Module/view | Presentation emphasis |
| --- | --- |
| Products | SKU/name first, clear unit/threshold/default cost/price labels, active/archive state and links to balances/movements. |
| Suppliers/customers | Business/contact identity and relevant addresses; linked authorized orders/history. Do not present them as portal users. |
| Warehouses/bins | Warehouse/bin relationships, active/archive state and bin stock. Archive blockers explain stock/open operations and link only to authorized records. |
| Inventory | Visible warehouse/bin/product scope, separate quantity columns and clearly labeled incoming/transit context. |
| PO/receipts | Ordered/received/closed/open progress and receiving history, with the source warehouse retained. |
| Sales/fulfillment | One fulfillment warehouse, reservation/shortage detail, pick list and shipment timeline. Do not expose partial-shipment controls. |
| Movements | Physical type/delta, source/destination, actor, timestamp and linked document; reservation events belong on sales history. |
| Transfers/counts | Two-stage transfer progress and count review/variance with the specific safeguards in section 8. |
| Reports | Report type, applied filters, observation context and eligible matching-row export. No accounting/valuation/forecast dashboard. |
| Workspace/profile | Editable owner/workspace name and timezone; base currency's permitted/locked state. Do not add unsupported email/password-management forms. |

All detail pages must distinguish editable drafts from accepted history. Read-only records remain useful for inspection; an archived/master or downgraded plan must not make required historical links disappear. Exact fields and relationships remain in the corresponding module and API contracts.

## 12. Simulated billing, demo and public landing

### Simulated plans

Billing shows the current plan, active-warehouse usage and included benefits. Label plan changes explicitly as simulated and avoid payment/card collection or language suggesting money is charged. Starter is illustratively $0/month with one active warehouse; Pro is $29 USD/month with up to three. Both have one owner seat; transfer operations and CSV export are Pro capabilities.

Show specific server-reported downgrade blockers and direct the owner toward eligible records/actions. A preview is not final authorization. After downgrade, maintain readable transfer/history views while preventing newly gated actions. A plan-gated private action can show an explanatory upgrade affordance; do not confuse it with demo read-only restrictions.

### Public demo

Display a persistent, concise "Read-only demo" notice and identify the synthetic sample workspace/Pro context. Visitors can browse supported operational records, search and filter. Do not bait them with create/post buttons that appear to work, simulate accepted stock changes locally or expose private settings/account data.

Use synthetic/redacted contact and actor information according to documents 25/32. The demo must remain isolated even when visited by a privately signed-in owner. Do not publish real owner credentials or ask visitors to share an owner login. Public CSV exposure remains Q-007; a Pro badge alone does not enable a demo export control.

### Landing page

Use the required product headline, stock/order benefits, receive-to-ship example, pricing comparison and FAQ, with **Explore Demo** and **Sign in** entry points. Copy must match the POC: simulated billing, one-owner access and current release boundaries. Avoid invented customer counts, testimonials, integrations, savings or production-readiness claims.

After the application is ready, use WebP captures from the same seeded workspace: dashboard hero, inventory by warehouse, and a sales order with its pick list or shipment history. Provide useful alternative text and readable contextual captions. A draft screenshot slot/mockup is not a captured application screen or release evidence. Keep private data out of captures.

## 13. Component reuse and implementation boundaries

Implement reviewed shadcn/Radix-backed primitives under `frontend/src/components/ui/` and shared forms/tables/feedback in the locations defined by document 04. Feature-specific forms/detail views stay with their feature until actual reuse justifies promotion. Do not invent a competing design system or import the reference projects' gallery requirements as an existing Stockroom feature.

Document 27 must cover normal, long-content, loading, empty, invalid, disabled, focused, pending and read-only variants where relevant. Document 26 owns exact semantic values; component/page code consumes those tokens rather than adding arbitrary palette values or duplicate theme branches. The selected component library supplies building blocks, not a reason to add unrelated widgets. [shadcn component catalog](https://ui.shadcn.com/docs/components).

Document 28 must reconcile route labels, actions, form/review behavior and state transitions with documents 06/07 and the domain contracts. Do not add a preview endpoint, new persisted status, automatic stock adjustment or hidden write merely to make a screen easier to draw. Backend authorization, transaction/retry identity and history remain the authority behind every visible action.

## 14. Verification scope and remaining decisions

| Guideline area | Required future evidence | Existing requirements/scenarios |
| --- | --- | --- |
| Navigation and module coverage | Reach every included route/read/action in its permitted context; correct Purchasing/Sales/Inventory grouping and dashboard drilldowns. | FR-APP-001, FR-DSH-002; AS-017. |
| Data clarity and history | Distinct quantities, ordered/received/closed/open progress, signed variance, currency/time context and preserved snapshots. | BR-001, BR-002, BR-006, BR-018, BR-019; AS-001, AS-009. |
| Tables and responsive forms | Search/filter/page behavior, narrow layouts, long values, zoom, focus visibility and equivalent accessible detail/action access. | FR-APP-002; NFR-006; AS-013, AS-017. |
| Review and domain blockers | Shortage, over-receipt, picked cancellation, transit, stale count and reservation-floor cases remain actionable without partial-success claims. | FR-APP-003; BR-007 through BR-017; AS-002, AS-003, AS-006, AS-007, AS-008. |
| Honest outcome states | Loading/offline/empty/stale, accepted-refresh-failed and uncertain posting are distinct; navigation does not create a duplicate intent. | NFR-007, NFR-008; AS-005, AS-017. |
| Access, plans and demo | Read-only indicator, direct-write denial evidence, private/demo transitions, blocked downgrade and retained historical views. | FR-DEM-002, FR-DEM-003, FR-PLN-003, FR-PLN-004; AS-010, AS-012. |
| Reports and CSV | Visible scope agrees with matching-row export; plan errors/failed downloads are not shown as successful files. | FR-REP-002, FR-REP-003; NFR-010; AS-013. |
| Accessibility | Keyboard, labels/errors, dialog focus, contrast/target checks, zoom/reflow, reduced motion and assistive-technology behavior across the defined matrix. | NFR-006; AS-014, AS-017. |
| Public portfolio | Correct landing copy/entry points and real synthetic-workspace screenshot slots with alternatives. | FR-PUB-001 through FR-PUB-003, FR-DEM-001; AS-017. |

These checks have not been run. Use component/API/browser checks as appropriate, plus actual visual/keyboard/assistive-technology review where needed. Automated accessibility scans and Playwright viewport emulation alone do not establish complete WCAG conformance, actual device coverage or real-browser assistive-technology behavior. Document 34 must record the procedures, actual environment, failures and limits; document 37 must connect real tasks/checks/evidence to the requirements.

This document selects visual direction, shared interaction rules and the WCAG 2.2 AA target, partially resolving the design/accessibility portion of Q-010. Document 26 must define exact tokens; document 27 component contracts; document 28 screen-level behavior; document 34 the supported browser/layout/assistive-technology matrix and procedures. Domain documents and 29-31 must still finalize exact allocation, count, archive, error and recovery contracts. Q-007 remains open for public demo CSV.

Do not mark unverified screens, asset slots, component variants or accessibility checks complete. Preserve the [agreed documentation tree](README.md) and one-file authoring scope; this file does not authorize creation of those related artifacts.

## 15. Addendum — confident visual execution (2026-12-14)

| Decision | Selected rule |
| --- | --- |
| D08-13 | Execute the existing light blue/neutral direction with confident elevation, Lucide icons, and brand-derived gradient accents on public surfaces. Restraint means no competing palettes or decorative dashboards; it does not mean flat unstyled native controls. |
| D08-14 | Tasteful micro-interactions are authorized: hover/focus color and lift transitions, fade-slide-in on page/section mount, animated menu/dialog open, and brief staggered list reveals. All are optional and must honor `prefers-reduced-motion: reduce` per document 26. |
| D08-15 | Shared primitives under `frontend/src/components/ui/` (Button, Card, Badge/StatusBadge, form controls, Dialog, and related surfaces) are the required presentation path. Pages consume those primitives rather than inventing one-off visual styles. |

Exact durations, easing, and token-derived gradient stops remain owned by [26_Design_Tokens.md](26_Design_Tokens.md). Component prop/state contracts remain owned by [27_Shared_Component_Spec.md](27_Shared_Component_Spec.md).

## 16. Addendum — full UI re-platform direction (2026-12-14)

This addendum authorizes a confident, Tailwind-first enterprise-SaaS visual direction for the private workspace and public landing page, building on §15's D08-13 through D08-15 rather than replacing them.

| Decision | Selected rule |
| --- | --- |
| D08-16 | Adopt an enterprise-SaaS look built entirely from Tailwind utilities and the shared primitives under `frontend/src/components/ui/`: confident type scale, indigo brand accent (document 26 D26-17), slate neutrals, denser default control sizing (D26-16), and purposeful elevation/gradient accents per document 26 §14. This is a styling direction within the existing shadcn/Radix-backed stack (document 03); it does not add a competing component runtime. |
| D08-17 | Dashboard, report and trend visualizations use Recharts (`components/charts/*`: `TrendAreaChart`, `GroupBarChart`, `BreakdownDonutChart`) as the sole charting library, and Framer Motion as the sole animation/micro-interaction library beyond plain CSS transitions already authorized by D08-14. Charts consume document 26's `--sr-chart-1..6` tokens only; no invented series colors, 3D effects, or chart types outside line/area, grouped bar and donut without a documented requirement. |
| D08-18 | The private workspace supports a light theme and a dark theme, switched only by the explicit `ThemeToggle` inside the authenticated shell (document 26 D26-15). Dark mode is private-app-only: the public landing page, `/login` and the public read-only `/demo` shell always render light, matching their existing truthful/simple-first posture and avoiding a second maintained theme on unauthenticated surfaces. |
| D08-19 | Shared list/filter toolbars adopt the `FilterBar` primitive (`components/filters/FilterBar.tsx`) and paginated tables adopt the shared `Pagination` primitive (`components/ui/pagination.tsx`) as the required toolbar/pagination path for server-driven lists, superseding any earlier per-screen bespoke toolbar/pagination markup while preserving the toolbar/pagination contracts already defined in §6 and document 27 §6–7. |
| D08-20 | Controls across the private app and public pages default to the denser 36px/40px/32px sizing in document 26 D26-16. The 24×24 CSS-pixel pointer-target minimum and keyboard-reachable disabled-reason rules in §10.2 are unchanged; density may not be used to shrink a primary/touch target below its documented minimum. |
| D08-21 | The public landing page direction (headline, benefits, receive-to-ship illustration, screen gallery, pricing, FAQ) is restyled onto the same enterprise-SaaS visual language and may use illustrative Recharts sample charts purely for marketing texture, provided document 25's labeling, no-private-data and no-personalization rules are followed; see document 25's companion addendum for the exact labeling requirement. |

Exact token values, contrast recalculation and the `.dark` scoping mechanism remain owned by [26_Design_Tokens.md](26_Design_Tokens.md) §15. Exact component props/variants for `FilterBar`, `Pagination`, charts and `ThemeToggle`/`ThemeProvider` remain owned by [27_Shared_Component_Spec.md](27_Shared_Component_Spec.md)'s companion addendum. This addendum does not reopen §1–14 or change navigation, routes, WCAG target or business behavior; dark-mode and chart accessibility/browser verification remain NOT RUN pending document 34/P14.

## 17. Addendum — Design System v2 visual direction (2026-12-14)

| Decision | Selected rule |
| --- | --- |
| D08-22 | **Supersedes D08-16 brand literals.** Enterprise-SaaS visual direction uses deep teal brand + warm ink neutrals (document 26 D26-21), 40/32/48px control heights (D26-22), 4/8/12px radii and 20px card padding (D26-24), and the Inter / JetBrains Mono type stack (D26-25). |
| D08-23 | `/login` uses a dedicated split-screen `AuthLayout` (brand gradient panel + form panel) and is not nested under the marketing `PublicLayout` header. Public landing remains under `PublicLayout` and is restyled onto the teal/ink language without changing routes, plan catalog or demo/read-only rules. |
| D08-24 | Dashboard and report summary presentation uses shared `KpiCard` and `ChartCard` wrappers around already-fetched API data. This pass is visual/structural only: no command palette, saved views, multi-sort, bulk toolbars or other power-user interaction features are added. |

Token ownership remains document 26 §16; component ownership remains document 27 §15. Browser/AT verification remains P14 / document 34 and is NOT RUN by this addendum.

## 18. Addendum — detail shell and filter modal (2026-12-14)

| Decision | Selected rule |
| --- | --- |
| D08-25 | Private record detail pages use a shared `DetailPageShell` composition: page header and primary actions outside cards, optional status row, optional KPI strip (`KpiCard`), then titled `SectionCard` sections for identity facts (`DefinitionList`), primary lines/tables, related documents and operation history. Card-per-line stacks are replaced by tabular line presentation where line items exist. |
| D08-26 | Server-driven list/report toolbars keep search on the left of `FilterBar` (URL-live, document 07). All non-search filters open through a filter icon into a draft `FilterModal`; Apply writes URL-owned applied state, Clear resets draft and applied filters. Active filter chips reflect applied state only. View switchers that define distinct list modes (e.g. receipt receivable/history, fulfillment to-pick/ready/history) remain page-level navigation. |

Component prop contracts remain document 27. Browser/AT verification remains P14 / document 34 and is NOT RUN by this addendum.

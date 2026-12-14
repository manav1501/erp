# 27 - Shared Component Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date and interaction-source review: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/27_Shared_Component_Spec.md`  
> Status: authored shared component contracts; no components, application code or browser/assistive checks implemented.

## 1. Purpose and contract ownership

Define the reusable presentation and interaction contracts for Stockroom's public pages, private workspace and read-only sample: primitives, fields, selectors, searchable tables, feedback, navigation, dialogs and posting review. Apply [26_Design_Tokens.md](26_Design_Tokens.md) and [08_UI_UX_Guidelines.md](08_UI_UX_Guidelines.md) to the [requirements](02_Features_and_Requirements.md) and [journeys/acceptance criteria](10_User_Journeys_and_Acceptance_Criteria.md), particularly FR-APP-001 through FR-APP-003, NFR-006 through NFR-008 and AS-017.

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [index](README.md), [overview](01_Project_Overview.md), [POC scope](11_POC_Scope_and_Future_Roadmap.md), [stack](03_Tech_Stack.md), [source layout](04_Project_Structure.md), [API conventions](06_API_Design.md), [client state](07_State_Management_Architecture.md) and [system flows](09_System_Architecture_and_Data_Flow.md).

| Owner | Responsibility |
| --- | --- |
| This document | Shared component inventory, public prop/event meanings, defaults, state composition, keyboard/focus, responsive behavior and integration limits. |
| [26_Design_Tokens.md](26_Design_Tokens.md) | Exact visual values, approved contrast pairs, dimensions, typography, layers and motion; this document consumes them without a second palette. |
| [28_Web_Routes_Screens_and_Form_Behavior.md](28_Web_Routes_Screens_and_Form_Behavior.md) | Exact screens/routes, action labels/placement, fields, navigation and screen-specific interaction. |
| [12](12_Authentication_Workspace_and_Profile_Spec.md), [13](13_Security_Privacy_and_Workspace_Isolation.md) | Access/bootstrap/session/CSRF, privacy, epoch retirement and safe errors. UI state never grants access. |
| [14](14_Product_Catalog_Spec.md) through [24](24_Subscription_Plans_and_Simulated_Billing_Spec.md) | Domain validation, stock/source/plan eligibility, immutable snapshots, action/result meaning and report/download rules. |
| [25_Public_Landing_Page_and_Read_Only_Demo_Spec.md](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) | Allowed sample reads, public projection, persistent read-only context and actual screenshot/copy obligations. |
| [29](29_Data_Model_Spec.md), [30](30_API_Contract_Spec.md), [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Exact data/wire fields, validation/error classifications, revisions, transaction/retry/result contracts. |
| [33](33_Development_and_Agent_Coding_Standards.md), [34](34_Testing_Strategy_and_Test_Data.md), [37](37_Requirements_Traceability_Matrix.md) | Implementation standards, actual component/browser checks and evidence mapping. |

Linked future files may be absent. This step creates only this specification, not component source, dependencies, galleries, test fixtures, screenshots or implementation status. Names and prop contracts below are frontend selections, not new API endpoints, database enums or authorization facts.

## 2. Selected decisions and component boundaries

| Decision | Selected first-release rule |
| --- | --- |
| D27-01 | Acquire only needed shadcn/Radix-backed primitives through the selected stack; review their source and adapt tokens/behavior. No second UI runtime or mandatory component-gallery application. |
| D27-02 | Prefer native HTML button/link/form/table/date controls and appropriate reviewed composites. A custom widget must implement its complete interaction contract, not only ARIA attributes. |
| D27-03 | Components accept typed data, presentation state and explicit callbacks; feature hooks/providers own queries, access, mutations and outcome reconciliation. |
| D27-04 | Server-driven lists use controlled filters/sort/1-based pagination, stable row identity and matching totals; the Table adapter alone converts zero-based library indexing. |
| D27-05 | Fields preserve raw editable values and blank-versus-zero meaning; shared validation never guesses stock/currency/lifecycle policy. |
| D27-06 | Async reads distinguish gated, loading, paused, failed, successful empty and same-query stale data. Mutation business outcome and refresh state are independent. |
| D27-07 | Review freezes deliberate intent through the feature coordinator. Closing a view never means cancelling an admitted stock operation or creating a new retry identity. |
| D27-08 | Private/demo scope comes from resolved application context; reusable read components cannot silently switch routes, cache, actor or source links. |
| D27-09 | Default/compact targets, focus, palette, layers and motion use 26. All important messages and disabled-action explanations are keyboard reachable and not toast/tooltip-only. |
| D27-10 | Search uses a 300ms debounce for ordinary applied text/searchable selectors, immediate explicit submit, composition-aware input and cancellation on scope/unmount. Domain matching/limits remain unchanged. |
| D27-11 | Dialogs/drawers use controlled open state and deliberate dismiss/focus behavior; network status cannot trap the user in a modal. |
| D27-12 | Read-only demo has no mutation/plan/CSV action; private Starter restrictions show the owning explanation while required history/four reports remain readable. |

All exported props use strict TypeScript, meaningful unions and explicit generic row/value types; no `any` or raw persistence objects. Shared components preserve standard `id`, name, focus/ref, label/description and native attribute capabilities where applicable. Callbacks are event requests, not proof that an operation committed. Do not use a boolean prop such as `isAdmin` as an authorization mechanism.

Controlled values have one owner. A component must not mirror a prop into another mutable entity store, silently fetch on import, persist private payloads or mutate a DTO. Use safe text nodes for user/sample strings. Shared presentation accepts decoded safe problems, not raw Fetch/Mongoose errors or executable server markup.

## 3. Inventory and source placement

These are planned canonical names/locations within document 04's structure. Implement them when a real consumer requires them; this specification does not require one wrapper per trivial element or every listed primitive installed upfront.

| Location | Required reusable surface |
| --- | --- |
| `frontend/src/components/ui/` | Reviewed Button, Input, Textarea, Label, Select, Checkbox, RadioGroup, Card, Badge, Separator, Dialog/AlertDialog, Sheet, Popover, DropdownMenu, Tabs, Accordion, Tooltip and Skeleton primitives as actually used. |
| `frontend/src/components/forms/` | FormField, FormErrorSummary, TextField, PasswordField, WholeQuantityField, MoneyField, DateField, SearchableSelect, FieldArraySection and FormActions compositions. |
| `frontend/src/components/tables/` | DataTable, TableToolbar, Pagination, RowActions and shared QuantityText/MoneyText/DateTimeText/ReferenceLink cell presentation where reused. |
| `frontend/src/components/feedback/` | AsyncContent, EmptyState, ErrorPanel, InlineNotice, StatusBadge, BlockerList, OperationOutcomePanel and the application toast/live-region composition. |
| `frontend/src/app/layouts/` | PublicLayout, WorkspaceShell, shared PageHeader/Breadcrumbs/SectionCard/ResponsiveNavigation composition and read-only demo framing. |
| `frontend/src/features/<domain>/` | Domain selectors/forms/line editors/review content/status mapping/query hooks; dashboard MetricCard, report export controls, billing comparison and landing screenshot/FAQ content stay with their feature. |
| `frontend/src/lib/formatters/`, `lib/api/`, `lib/query/` | Shared formatting, decoded problem/transport handling and query scope conventions; these are not hidden inside visual primitives. |

Promote a feature composition only when more than one actual consumer shares its contract. Reuse primitives and presentation without generalizing purchase receipts, sales allocations, transfer placements and count snapshots into a universal stock form. Domain-specific lifecycle/identity/reason rules remain with their feature and backend owner.

## 4. Primitive controls and visual-state contract

### 4.1 Actions, links and badges

| Component | Contract / defaults | Required behavior |
| --- | --- | --- |
| Button | `variant`: default, secondary, outline, ghost, destructive or link; default `default`. `size`: default, compact, icon or iconCompact; default `default`. Native type defaults to `button`; submit must be explicit. | Default uses primary tokens, destructive uses destructive tokens. Default/icon hit area uses 44px minimum, compact variants 36px under 26. `disabled` and `busy` prevent activation; busy needs meaningful visible text such as Posting receipt. |
| IconButton | Button composition with required accessible `label`, icon and optional nonessential tooltip. | Full target area independent of SVG size; decorative SVG hidden from accessible name. Tooltip cannot supply the only accessible name. |
| ReferenceLink / navigation link | Required validated application destination, label and optional reference/context; navigation renders an anchor/router link. | Preserve link semantics, keyboard/new-tab behavior and private/demo destination. No button nested in anchor or clickable div as sole navigation. Disabled links are explanatory text or an explicitly handled non-navigating presentation, never a fake href. |
| StatusBadge | Required `label`, `tone`: neutral/info/success/warning/danger; optional semantic icon. | Label is always visible; tone has no authority and is not inferred from text. Feature maps canonical states using 26, including neutral cancelled/closed history. |
| Card / SectionCard | Title/context/actions/body slots, optional labeled description; no automatic heading-level inference from size. | Native readable hierarchy and sufficient padding; card is not wholly a button when it contains other actions. |

Visual states include rest, hover, pressed, focus-visible, disabled, busy, read-only and invalid where applicable. A busy button is not a server lock or a queued second command. Put a persistent disabled reason adjacent to a prohibited action or in its containing restriction notice; a tooltip on an unfocusable disabled element is insufficient. Preserve focus location if a submitting button becomes disabled and provide a stable outcome/recovery focus target; do not shift focus on every spinner update.

Apply `border-control`/input tokens to identifying outlines, `border-subtle` only to decorative separation, and 26's full visible focus stroke/gap. Do not introduce translucent text/rings or generic container opacity. Read-only values remain legible/selectable and distinguishable from an unavailable/disabled control; native unsupported `readonly` behavior must not be assumed for selects/checkboxes.

### 4.2 Finite icon meanings

Use the selected Lucide vocabulary: Check/CheckCircle2 for known completion, Info for information/demo context, AlertTriangle for attention/uncertainty, CircleAlert for definitive error, LoaderCircle for pending, Search for search, MoreHorizontal for row actions, ChevronDown/Up for disclosure/order, ArrowLeft/Right for navigation, LockKeyhole for a restriction and ExternalLink only for an actual supported external destination. Names are intended icon exports to qualify against the installed package; equivalent reviewed export naming does not change the meaning.

Follow 26's icon sizes/stroke/currentColor. Do not use a check mark for an uncertain operation, lock for an authenticated Starter account's identity status, or an error icon for a routine negative shipment delta. Text remains sufficient when icons are unavailable or motion/forced colors changes their appearance.

## 5. Fields, validation and numeric/calendar values

### 5.1 Common field composition

FormField receives stable `id`, visible `label`, required/optional meaning, description, current error text and one control. Associate label/control and helper/error IDs; set invalid state only when a real validation outcome exists. Placeholder text supplements, never replaces, a label. Group related choices/line sections with fieldset/legend or an equivalent meaningful group.

TextField/PasswordField/Textarea accept the controlled value or the agreed React Hook Form binding, onChange/onBlur, disabled/readOnly, max-length rules from the owning input schema and appropriate autocomplete/input hints. Do not register the same field twice or overwrite RHF's ref/change handler in a wrapper. Features choose validation timing; ordinary submit validation and correction feedback must not announce an error on every keystroke.

FormErrorSummary accepts ordered safe messages with stable field/line targets and an optional form-level message. After a rejected submit, focus the summary or first relevant field according to screen complexity; each summary link reaches the actual control, including its current field-array location. Unmapped server problems stay visible. Do not clear useful input or expose raw problem payloads merely because a message cannot be mapped.

| Field / composition | Input contract | Required handling |
| --- | --- | --- |
| WholeQuantityField | Raw text value; feature-provided required/min/max and unsigned/signed policy. Editing emits raw text; validated domain parsing is a separate step. | Preserve blank versus explicit `0`; no `Number("")` coercion, silent rounding, fractional/e-notation acceptance or auto-clamping to availability. Stock/count entry is unsigned under the owning workflow; signed movement/variance is ordinarily display only. |
| MoneyField | Raw text plus explicit currency/minor-unit metadata and allowed range from 29/30. | Never assume every currency has two decimals or parse binary float then multiply/round. Keep blank distinct; no automatic conversion/repricing. Features preserve recorded monetary snapshots. |
| DateField | Native date input by default; raw valid date-only string or blank as permitted by the feature. | Keep calendar dates as date-only values; do not round-trip through UTC midnight/browser timezone. Required expected/planned dates follow source rules. A custom calendar is unnecessary until its full accessibility contract is justified. |
| Textarea / reason field | Plain controlled text with domain limit, requiredness and whitespace policy. | Required only for the owning action, such as nonzero count variance or PO remainder closure. No blanket mandatory reason or HTML editor. Grow/reflow under 26. |
| Checkbox / RadioGroup | Explicit checked/value state, visible label/group legend, description/error. | Keyboard-operable native/reviewed semantics; 20px visual marker inside the larger labeled target. Do not turn an acknowledgement into proof of physical counting/return/arrival. |
| Native Select | Controlled supported value/blank policy and finite labeled options. | Unknown values are invalid, not automatically All/first option. Use for short finite enums/status/page sizes; keep selection separate from displayed label. |

PasswordField permits paste/autocomplete/password managers; an optional visibility toggle is a labeled non-submit button that preserves input/focus. Clear secret input under 12 and access retirement; shared fields never persist credentials. No signup/recovery/authentication puzzle is added.

### 5.2 Field arrays and dirty baselines

FieldArraySection receives rows with stable local UI keys, stable persisted line/allocation identity where applicable, row render content, allowed add/remove callbacks, domain bounds and section/row errors. The shared shell handles labels, row focus and layout; the feature owns row schemas, quantity sums, duplicate-product/bin rules and source relationships. Removal moves focus to a predictable adjacent row/add control. No drag-only reordering or hidden line truncation.

Do not use array index as line identity, rewrite persisted IDs on reorder or let a selector refetch overwrite a saved price/unit snapshot. Product/warehouse changes invalidate incompatible child selections visibly through feature logic; the field must not silently submit a hidden old bin or auto-select a same-code bin from another parent.

Features initialize from the accepted DTO and baseline revision. Background refetch does not reset dirty fields or advance their `expectedRevision`; present an explicit stale/reload/review choice. Reset only after known accepted save or deliberate reload. Shared FormActions renders primary save/review/submit and secondary navigation with explicit labels; it never decides whether Save draft issues/reserves/posts, nor automatically retries a failed mutation.

## 6. Searchable selectors and list search

SearchableSelect is a controlled discrete-identity selector, not a free-text record creator. Its contract includes `value` (ID or permitted empty), `selectedOption` display context, current `query`, `onQueryChange`, `onValueChange`, safe `options` with stable IDs/labels/context/disabled reason, `loading/error`, and bounded pagination/load-more state supplied by the feature. Provide a visible field label and associated instructions/error.

Typing searches; only deliberate option selection commits the ID. Preserve an existing selection's label during search; clearing query is not silently clearing the selected product. Allow explicit clear only when the field permits it. Do not accept arbitrary typed SKU/name as a trusted ID or create a record when no result exists. Display warehouse/bin/SKU context when names repeat; scoped active operational options differ from authorized archived history filters.

Use editable-combobox/listbox behavior: expose expanded/controlled-popup state, maintain a valid active option, support arrow navigation, Enter selection and Escape popup dismissal while preserving the previous committed selection. Tab moves normally; typing/editing keys remain available. Do not capture a composing IME Enter as a submit/selection. Qualify the complete implementation against the [WAI combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/); a popover with visual rows is not automatically a working combobox.

Apply D27-10's 300ms search debounce after composition ends; explicit search submit applies immediately and cancels the pending timer. Cancel/ignore old option responses after parent/query/access change using the feature's query keys/signals/epochs; a late response cannot restore a forbidden/old-parent selection. No cross-scope cached options or query persistence. Domain search rules, maximum 100-code-point input where specified, case/accent semantics and pagination remain in the owning contract.

Option loading, no matches, unavailable and more-results states are distinct; failed options are not an empty allowed set. Bounded server search never downloads the full catalog for client filtering. A load-more control remains keyboard reachable without becoming an invalid selectable option; implementation must compose it outside listbox-option semantics appropriately. No automatic “first available bin” allocation or unrequested multi-select mode is introduced.

TableToolbar receives controlled applied search/filter values, transient text where needed, `onApply`, `onClear` and optional eligible actions. Label every filter and show current scope. Clear resets only that screen's supported filters/page under 28, not workspace identity. No shared component chooses API filter encodings or silently drops invalid URL input. Applying search/filter/sort/page-size resets page to 1; back/forward restores the canonical applied state.

## 7. Data tables, pagination and display cells

### 7.1 Server-driven DataTable contract

| Input / callback | Required meaning |
| --- | --- |
| `rows`, typed `columns`, `getRowId` | Exactly the returned authorized page; stable real/derived row identity from the owning DTO, never array position or an invented balance ID. |
| `caption` or accessible table label | Visible/associated result purpose and scope; empty/error descriptions are linked where useful. |
| `page`, `pageSize`, `totalRows` | Controlled API-oriented page >=1, default size25/max100 and full matching row count. Total is not `rows.length`; feature supplies validated server metadata. |
| `sort`, `onSortChange` | Controlled finite allowlisted server sort; column definitions identify sortable meaning, not executable database expressions. |
| `onPageChange`, `onPageSizeChange` | Request navigation to the owning URL/query adapter; no direct Fetch, independent hidden page store or mutation retry. |
| `readState`, `emptyContent`, `rowActions` | Explicit loading/paused/error/stale/empty rendering and feature-supplied permitted actions. |
| `density` | default or compact; default default. Use 26's text/padding/control targets without clipping long content. |

Use TanStack Table v8's manual server pagination/filter/sort arrangement; translate zero-based `pageIndex` at **one** adapter boundary only. Do not apply client pagination/sorting/filtering a second time to an already paged dataset or fetch all matching rows for it. [TanStack server pagination guidance](https://tanstack.com/table/v8/docs/guide/pagination).

Render ordinary lists with native table/header/cell semantics, associated headers and named sort buttons; expose sort direction on the relevant header. Links/buttons inside cells remain ordinary tab stops. Do not add ARIA grid/roving cell navigation merely because a row contains actions. [WAI table guidance](https://www.w3.org/WAI/ARIA/apg/patterns/table/).

Pagination shows truthful page/range/count and accessible previous/next controls. Disable impossible navigation from validated metadata; a valid requested page beyond results remains empty with matching totals, not an automatic unfiltered redirect. Page-size options are 25, 50 and 100 for the shared default control, bounded by the API; exact direct URL page-size validation remains 30. Browser back/forward restores applied state; table page changes do not move keyboard focus to an unrelated header on every response. Announce result/page updates concisely without rereading every row.

Retain an explicit row source/reference link; optional row-click navigation must not swallow text selection, nested buttons, modifier keys or keyboard access. RowActions has a record-specific accessible name and feature-provided items/reasons. Bulk stock posting/mass editing, cross-page row selection, column-preference persistence and virtualization are not required. If local display selection is later needed, it never defines CSV scope or proves current revision.

For narrow layouts, use a labeled local horizontal-scroll region for genuinely two-dimensional data; header/actions/filters still reflow. Important fields cannot become hover-only or indistinguishable truncated labels. Long line-entry forms instead use the feature's stacked labeled rows; hiding half a stock review's allocations to fit is unacceptable. Sticky columns/headers use 26's layers and must not cover focus or create a second inconsistent copy of an interactive control.

### 7.2 Read-only cell presentation

QuantityText accepts a validated quantity, unit, optional explicit sign and observation state; known 0 renders 0, unavailable/loading is a labeled state. Use tabular numerals/end alignment and distinguish H/R/A/incoming/transit by headers/labels. MoneyText requires amount/currency/precision from the formatter contract; DateTimeText requires the instant/date-only kind and explicit timezone where applicable. Never infer currency/timezone from a symbol, sample city or browser locale.

ReferenceLink receives safe display text plus an already authorized-context destination. A current master link and recorded historical snapshot are different presentation facts; formatting cannot substitute today's contact/name/unit for the immutable source snapshot. Show a safe missing/unsupported link state rather than falling back to private `/app` from demo.

## 8. Read feedback, problems and announcements

AsyncContent consumes a feature-mapped discriminated read model, not loose `isLoading/isEmpty/isError` guesses. The shared model is conceptual frontend state; exact TypeScript generics are fixed when implemented, preserving these mutually exclusive meanings.

| Read kind | Required input / behavior |
| --- | --- |
| gated | Destination access/required context unresolved or query intentionally disabled; render appropriate access/setup content without business values or a false running-load indicator. |
| loading | An enabled initial read is actually running, no usable data; labeled skeleton/progress, no fabricated rows/zeroes. |
| paused | Initial read cannot run/offline; actionable connectivity/read feedback, not endless loading or no matches. |
| failed | No usable authorized data; safe ErrorPanel with permitted read-refresh callback, not a generic re-post callback. |
| success | Accepted data/meta, explicit empty-versus-records meaning and freshness current/refreshing/stale. Retain old data only for the same authorized query/scope; stale includes a refresh warning. |

The feature's mapper derives empty only from successful validated results; known zero is data, not empty. Same-query cached data plus background error is success with stale warning, not failed-as-empty. A change of filters/private-demo context cannot carry another dataset as placeholder success. AsyncContent does not own authentication, cache/query retries or decide whether data still belongs to a live epoch.

| Feedback composition | Contract |
| --- | --- |
| EmptyState | Title, explanation, current filter context and optional permitted action; distinguish initial no records from no matches. |
| ErrorPanel | Safe summary/problem category, permitted correction/read-refresh/sign-in link and safe request correlation; no raw body/stack/secrets. |
| InlineNotice | Tone, title/body, optional links/dismiss meaning; persistent when required for stale/blocked/uncertain/read-only context. |
| BlockerList | Safe category labels/counts, bounded authorized examples/links and total/truncation explanation; preserve all applicable categories from the API. |
| Toast | Supplemental accepted/info notification with optional safe link; never the only record of errors, blockers or uncertain/accepted-refresh-failed state. |

Display problems by decoded machine classification under 30, not string-matching English text. Current-scope confirmed 401 triggers the access provider; plan/CSRF 403 is not automatically logout. A later error cannot prove a previous uncertain action had no effect. No universal Retry button sends a mutation with a new key.

Use one coordinated live-region path for each meaningful result: polite status for normal progress/acceptance and appropriate alert semantics for significant errors needing attention. Avoid duplicate announcements from a toast, inline panel and repeated polling simultaneously. Do not move focus to a toast. In-context outcome/errors/blockers remain until addressed; supplemental toasts are explicitly dismissible and have no required auto-expiry in this POC. Retire their content on access changes. A toast at the higher token layer must not cover a modal action.

## 9. Dialogs, drawers, menus and disclosure

### 9.1 Controlled modal behavior

Dialog/Sheet contracts include controlled `open`, `onOpenChange`, required title, suitable description/content labels, size sm/md/lg from 26, trigger/return-focus reference and deliberate `onRequestDismiss`. The feature decides dirty/pending intent; the primitive does not assume closing cancels work. Ordinary overlay dismissal is disabled by default for form/review/confirmation compositions to prevent accidental loss, while a visible close/back path and Escape request remain available. Dirty-dismiss confirmation can be rendered as an explicit stay/leave choice without stacking an unplanned second modal.

On open, move focus inside; contain Tab/Shift+Tab; make background inert; Escape requests dismissal and restore focus on close to the still-existing trigger or a logical destination. For a long review, initially focus a static heading/intro rather than the first destructive/submit control or one far below the viewport. Label the dialog and avoid describing a long structured table as one huge flattened string. Qualify the composed behavior against the [WAI modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

Pending/uncertain work must have a clear “Close view” path explaining that the operation continues/requires status checking. The feature coordinator survives unmount and records outcome separately. Never disable every escape/close route until a network request ends. An AlertDialog is for an important short consequence/decision; receipt/order line review is a normal structured dialog/page, not automatically an alertdialog. Destructive confirmation labels name the actual action; Close view, Back to editing and Cancel order remain distinct.

Use 26's viewport-capped width/block size, growable headers, scrollable content and reachable actions at narrow/zoomed widths. Account for actual demo/header/footer occupied space and keyboard occlusion. Nested popovers/menus opened from a dialog stay within its permitted focus/portal context, with parent-aware dismissal: Escape first closes the active child, then can dismiss the parent. One Radix layering strategy must coordinate backdrop, scroll lock and focus; z-index alone is insufficient.

### 9.2 Other interactive surfaces

| Surface | Selected interaction |
| --- | --- |
| DropdownMenu / RowActions | Explicit named button; Enter/Space opens into menu, arrows/Home/End navigate, Enter/Space activates eligible item, Escape closes/returns focus. Use the reviewed menu implementation; do not turn arbitrary form fields into menuitems. [WAI menu-button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/). |
| Popover | Nonmodal related content with explicit trigger/name and suitable focus/dismiss behavior. Form content uses an appropriate accessible content container, not tooltip semantics. Collision/width respects viewport and parent modality. |
| Tooltip | Noninteractive supplemental text on hover/focus, dismissible with Escape and pointer-accessible while displayed; trigger retains focus. Never the only error/restriction/identifier content or a container of links/buttons. [WAI tooltip discussion](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) is informative work in progress, not an app conformance certificate. |
| Tabs | Controlled value and labeled panels; manual activation for panels involving fetch/navigation cost. Arrows move tab focus, Enter/Space activates, Tab leaves tablist normally. Separate route navigation remains links, not fake tabs. [WAI tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/). |
| Accordion / FAQ | Button headings expose expanded/controlled panel state; Enter/Space toggles, ordinary tab sequence remains. Required landing FAQ content is readable without animation; decorative disclosure icons do not replace titles. |
| Responsive navigation Sheet | Same modal/dismiss/focus contract as above, active destination announced with current-state semantics, normal navigation links and persistent sample identity. Close drawer after successful deliberate navigation; do not hide the only sign-in/demo exit. |

Radix supplies interaction foundations; the application must still provide correct labels, content and composition. Review actual acquired source/dependencies and verify assembled behavior; upstream support is not Stockroom certification. [Radix accessibility responsibilities](https://www.radix-ui.com/primitives/docs/overview/accessibility).

## 10. Review, operation outcomes and downloads

Review is a shared layout, not a universal stock engine. A feature composes source/reference, contact where needed, warehouse/bin, complete bounded lines/allocations, recorded units/amounts, reasons and consequences from its domain specification. Do not omit offscreen lines from acceptance review, auto-truncate placements, silently allocate stock or fabricate an authoritative after-balance. Inline sums are advisory validation, not proof of server eligibility.

| Feature-facing presentation contract | Required meaning |
| --- | --- |
| Review content + Back to editing | Show deliberate reviewed intent and current observed facts; returning permits edits and invalidates any stale frozen intent as the feature requires. |
| Submit action | Feature validates and freezes payload/revision/identity/access before dispatch; shared Button invokes once and shows submitting state. No new key/request is created by the visual component. |
| OperationOutcomePanel | Receives editing/reviewing/submitting/accepted/rejected/unknown/reconciling plus separately tracked refresh state, safe result/source links and explicit allowed callbacks. |
| Accepted + failed refresh | Keep accepted result visible; offer read refresh, not another receipt/shipment/post. |
| Unknown / reconciling | Keep original intent unresolved; show authorized check-status/history path, no fresh duplicate submit or automatic reconnect replay. |
| Rejected | Only the owning contract's definitive no-effect classification permits correction/new intent. Display safe field/line/blocker details and retain useful input. |

The outcome coordinator lives above route/dialog components under 07; it guards captured access epochs and per-target duplicate admission. Closing or aborting Fetch cannot undo an accepted commit. Recovery markers/keys and exact replay/lookup behavior remain 07/13/30/31; a reusable panel never persists full payloads or reconstructs a replay from current edits. Nonphysical settings/plan uncertainty follows 12/24's inspect-current-state rules rather than acquiring stock replay merely by using the same panel.

Report ExportButton/DownloadStatus stays in `features/reports/` but uses shared Button/feedback. Its hook follows 23: current applied matching filters/sort across pages, private Pro check, no demo CSV, bounded complete response and correct media/error handling. The shared table never serializes visible/selected rows as the export. A complete offered Blob/download link is not proof of a saved/imported file. Keep bytes out of query/storage caches and revoke object URLs through the hook's lifecycle/epoch handling.

Restriction presentation distinguishes read-only demo, private Starter gate, missing setup, stale revision and server denial. Demo removes mutation/plan/CSV controls and explains sample-only browsing under 25; a private plan notice may link to simulated billing under 24. Do not hide existing transfer history or block accepted-result reconciliation merely because a new transfer action requires Pro. UI explanations never replace direct API enforcement.

## 11. Shell, public composition and cross-context behavior

WorkspaceShell receives resolved safe workspace/mode/plan display context, finite navigation items, main content, optional breadcrumbs and the owning account/demo-exit composition. It does not bootstrap authentication or infer the workspace from a selected warehouse. Use landmarks, skip link, current destination, readable title/context and a responsive navigation surface. Route change focus is deliberately placed on the new page heading/main target after navigation; background refetch does not steal it.

PageHeader receives title, description/context, primary/secondary action slots and observation/status content; one principal next action remains prominent. Breadcrumbs are explicit validated links with current item text. SectionCard groups content without inferring a new heading level or wrapping nested controls in a click target. No global workspace switcher, notification center, theme chooser or deferred-module navigation is introduced.

Persistent DemoNotice belongs to demo layout/feature composition and uses info tokens. It reads “Read-only demo · Synthetic Pro sample” with sample name, Return to site and Sign in. It persists through loading/error/narrow views and never includes private owner identity. Public landing/pricing/screenshot/FAQ components stay under their features and consume shared primitives/tokens without importing private query hooks. Real screenshot/alt/caption obligations remain 25, not a generic Image component's claim.

Before rendering after private/demo/login lifetime changes, the provider retires old QueryClients/forms/selected records/tokens; components unmount/reset record-bearing transient state. Callback/query/debounce/outcome handlers must be guarded by the originating epoch before cache writes, toasts or navigation. Keeping the private server session intact during demo browsing does not allow reusing old client permission/token state on return. No browser persistent storage of forms/DTOs/CSV is introduced.

Cross-cutting hooks may manage browser-only concerns, but shared primitives cannot own authentication, call arbitrary endpoints, navigate on a stale 401, mutate a plan or become a hidden global entity store. Dependency direction stays feature → shared presentation/lib contracts; shared components do not import feature controllers or domain query caches. Access/data/transport policies remain the existing owners.

## 12. Implementation and verification obligations

The planned [P02-S02 design-system/navigation/settings sprint](Implementation/Phase_02_Authentication_and_Application_Shell/P02-S02_Design_System_Navigation_and_Workspace_Settings.md) owns initial primitives/forms/shell adoption. Domain and public sprints add only their actual shared consumers. No component-gallery product, comprehensive up-front scaffold or extra dependency set is required by this document.

| Existing coverage | Required observable assertions |
| --- | --- |
| FR-APP-001; AS-017-C01, AS-017-C09 | Correct public/private/demo shell/nav/reference semantics, source links, skip/route focus, keyboard menus/dialogs and no added deferred route dependence. |
| FR-APP-002; AS-013-C02, AS-013-C03; AS-017-C06 | Stable 26-row fixture shows 25+1 via one adapter, truthful total26, URL/back/forward/filter/sort/reset, max100 and valid beyond-page empty; no double pagination/client-only matching. |
| FR-APP-003; AS-017-C08 | Dirty refetch preserves input/baseline, stable line identity/error focus, complete review, explicit submit and outcome surviving dialog/route dismissal. |
| NFR-004; AS-017-C02 through AS-017-C05 | Blank/zero/whole-unit/money/date inputs and duplicate/parent/stale/server errors remain accurate with no silent coercion or hidden invalid child IDs. |
| NFR-006; AS-017-C09, AS-017-C10 | Actual label/name/description/ref semantics, target sizes, focus/portals, token contrast, 200% text, 320-CSS-pixel reflow, user spacing, forced colors and reduced motion. |
| NFR-007; AS-017-C07; AS-005 | Gated/paused/loading/empty/known-zero/stale/failure distinctions and accepted versus rejected/unknown/refresh-failed outcomes; no generic fresh-key mutation retry. |
| NFR-008; AS-010-C05, AS-010-C06 | Scope retirement/cancelled debounce and late option/read/mutation/401/toast/navigation guards; markers/private payloads never enter another context. |
| FR-REP-003; AS-013-C04 through AS-013-C06; AS-017-C14 | Full matching private Pro CSV via owning hook, safe error/complete file handling and demo/Starter denial; no table-page/selection export or stored Blob. |
| FR-PLN-004; AS-012-C03, AS-012-C04; FR-DEM-002; AS-017-C12 | New-action gates differ from historical read/reconciliation; persistent demo notice/no fake local mutation/no public credentials or CSV. |
| FR-PUB-001, FR-PUB-003; AS-017-C11 | Accurate reusable public comparison/FAQ/navigation and actual screenshot alternatives without hidden private requests or mockup-as-capture claims. |
| NFR-011, NFR-012, NFR-018; AS-018-C01, AS-018-C07 | Reviewed actual component imports/build, strict interfaces/token consumption, isolated meaningful checks and real evidence mapping; library defaults are not inferred app passes. |

Use Vitest/component tests where they verify meaningful behavior: blank count versus zero, exact field/error association, duplicate activation guard, stable field-array removal focus, stale option cancellation and single page-index conversion. Supertest/API and isolated replica-set checks remain necessary for server plan/isolation/transaction guarantees; component tests cannot prove them. Browser/assistive checks must verify composed controls, not only shallow snapshots/prop literals.

Exercise representative long-text/data/error variants across login, product/contact/location form, PO/SO line editor, selector inside dialog, count review/floor blocker, report table/export, billing notice and demo/landing navigation. Test Enter in an input/IME/selector versus form submit, Escape child-popup versus parent, missing trigger on focus restoration, dirty-dismiss stay/leave, keyboard-open menu and pending-close recovery. Verify no hidden columns/lines/actions, whole-page overflow, clipped focus or duplicate announcements at narrow/zoomed layouts.

Use the isolated 26-row report fixture and explicit excluded/foreign records from 10/23; expected IDs/totals are independent of the table adapter. Delay old selector/query/mutation responses while changing parent/filter/access, and verify no retired completion changes the current view. Inject known accepted result plus failed refetch and uncertain response separately: the first stays accepted, the second does not offer fresh duplicate posting. Check bytes/download behavior through the actual report hook rather than a simulated success button.

Document 34 owns exact tools/procedures/supported browser-assistive matrix; document 37 maps actual tasks/checks/evidence with revision/environment/expected-observed results and limitations. No runtime/component/browser test has run through this authoring request. Static specification consistency does not establish application accessibility or stock correctness.

## 13. Remaining contracts and decision handoff

| Existing dependency/question | Established here | Remaining owning work |
| --- | --- | --- |
| Q-010 design/accessibility | Required component surfaces/props/defaults, token use, 300ms search behavior, focus/modal/keyboard/state and responsive composition rules. | Actual acquired source/primitive dependency review, exact screen contracts in 28 and measured browser/assistive evidence in 34/35/37. |
| Q-002, Q-003 | Stable server-page adapter, safe display/filter/observation contracts, known-zero handling and matching-row export separation. | Exact schemas/query/sort/date/derived-row keys and observed-result metadata in 29/30; independent fixture qualification in 34. |
| Q-004 | Explicit whole-unit/money/calendar/timezone fields and shared formatters without guessed precision/conversion. | Supported numeric/currency/date conversion/ranges and exact DTOs/formatters in 29/30 plus feature input acceptance. |
| Q-006 | Frozen review intent, outcome panel versus refresh, original-key recovery boundary and distinct nonphysical inspection behavior. | Exact action/result/no-effect/replay/mutation classification and application coordinator algorithms in 30/31. |
| Q-007 | Carry no public CSV under 23-25; Starter report views/history remain included while new private Pro actions are gated. | Exact API denial schemas and integrated positive/negative evidence in 30/34/37. |
| Q-008, Q-009 | Blocker/source/history/link presentation follows owning archive/plan rules without automatic cleanup or state inference. | Exact safe blocker/link fields and conditional action enforcement in domain contracts/29-31. |
| Q-012 | Fields/shell/providers preserve session/privacy/access lifetime and allow safe password-manager use; no component-owned credentials/provisioning. | Exact bootstrap/API/problem contracts, sample projection and real auth/retirement checks under 12/13/25/30/34. |

Carry these contracts into actual components, screens and task/evidence records when requested. Missing exact wire/implementation/verification work remains a dependency for affected features. This step authors only this file; the index, design tokens, other specifications, source files and implementation records remain unchanged.

## 14. Addendum — full UI re-platform shared primitives (2026-12-14)

Register the following additional shared surfaces, required under document 08's addendum (D08-16 through D08-21) and document 26's addendum (D26-15 through D26-20). Existing `frontend/src/components/ui/*` primitives in §3 remain the required path for buttons/inputs/dialogs/etc.; these additions do not replace them.

| Decision | Selected rule |
| --- | --- |
| D27-13 | `components/charts/TrendAreaChart`, `components/charts/GroupBarChart` and `components/charts/BreakdownDonutChart` are the required reusable Recharts wrappers for line/area trend, grouped-bar comparison and proportional-breakdown presentation respectively. Each accepts typed, already-validated series data and a `chartColors`/`--sr-chart-1..6` palette reference (`components/charts/chartTheme`); charts never fetch, compute aggregates client-side beyond display formatting, or invent a color outside the registered token set. Data labels/axes/legends must use document 26 typography/contrast tokens and remain legible in both themes. |
| D27-14 | `components/filters/FilterBar` is the required shared toolbar composition for server-driven list/report filtering, composing the existing TableToolbar contract (§6) with controlled applied/transient filter values, `onApply`/`onClear`, and labeled filter controls. It supersedes bespoke per-screen filter markup; it does not change the underlying URL-owned applied-state contract in document 07/08 §6. |
| D27-15 | `components/ui/pagination` is the required shared pagination control consumed by the DataTable contract in §7.1, exposing controlled `page`/`pageSize`/`totalRows` and `onPageChange`/`onPageSizeChange` per D27-04's one-adapter-boundary rule. It renders accessible previous/next and page-size controls using document 26's denser control sizing (D26-16) without changing the 25/50/100 page-size contract. |
| D27-16 | `components/ui/theme-toggle` (`ThemeToggle`) and `components/providers/ThemeProvider` (`ThemeProvider`/`ThemeShell`, exposing `useTheme`) are the required shared theme primitives. `ThemeProvider` owns the `light`/`dark` preference and persistence; `ThemeShell` is mounted once, inside the private authenticated shell only, and applies/removes `.dark` on its wrapped element. `ThemeToggle` is an icon button with an explicit accessible name (`Switch to light/dark mode`) placed in the private workspace shell. Public/demo layouts (`PublicLayout`, demo shell) must not mount `ThemeShell`, read `useTheme`, or expose a toggle, per document 26 D26-15 and document 08 D08-18. |

These primitives follow the existing strict-TypeScript, controlled-value, no-hidden-fetch contract in §2's general rules. Component/browser verification (keyboard operation of the toggle, chart accessible-name/legend behavior, FilterBar/Pagination composed keyboard and focus behavior in both themes) remains owned by document 34/P14 and is NOT RUN by this addendum. This addendum does not reopen §1–13; it adds inventory entries only.

## 15. Addendum — Design System v2 shared surfaces (2026-12-14)

| Decision | Selected rule |
| --- | --- |
| D27-17 | `components/ui/kpi-card` (`KpiCard`) is the required presentation for dashboard/report KPI tiles: caption label, metric value, optional delta badge, optional sparkline slot, optional footnote and optional click-through `href`. It never fetches data. |
| D27-18 | `components/ui/chart-card` (`ChartCard`) is the required chrome for chart sections: title, optional description, optional controls slot, chart children and optional legend footer. Existing `components/charts/*` wrappers remain the only chart renderers inside it. |
| D27-19 | `app/layouts/AuthLayout` owns the split-screen login shell (teal brand panel + form outlet). `/login` mounts under `AuthLayout`, not `PublicLayout`. Button `size="auth"` maps to `--sr-control-auth-min-block` (48px) for the login submit control. |
| D27-20 | Button sizes are `compact` 32px, `default`/`lg` 40px, `auth` 48px. Card/`SectionCard` comfortable padding is `--sr-space-5` (20px). `CardTitle` uses `--sr-type-card-*`. |

Browser/AT verification of these surfaces remains P14 / document 34 and is NOT RUN by this addendum.

## 16. Addendum — detail shell, definition list and filter modal (2026-12-14)

| Decision | Selected rule |
| --- | --- |
| D27-21 | `components/layout/DetailPageShell` is the required private-record detail chrome: `PageHeader` (title/description/actions), optional status slot, optional KPI strip slot, then stacked children (`SectionCard` / feature panels). It never fetches data. |
| D27-22 | `components/ui/definition-list` (`DefinitionList`) is the required labeled fact grid for detail identity/header sections (1–3 columns). |
| D27-23 | **Supersedes the inline-select layout of D27-14 for non-search filters.** `components/filters/FilterBar` owns search (left) plus a filter trigger (right) with applied-count badge and optional chips. Non-search controls render inside `components/filters/FilterModal` as a draft; parent supplies `filterContent`, `onApplyFilters`, `onClearFilters` and `activeFilterCount`. Search remains URL-live; modal Apply/Clear owns non-search applied state per document 07/08 §6 and D08-26. |
| D27-24 | `components/tables/ServerTable` column `meta` may declare `align` (`left`/`right`/`center`) and `variant` (`text`/`numeric`/`mono`). Shared `components/tables/tableStyles` supplies header/cell classes for nested detail tables. Visible result summary and filtered-empty copy are required; sticky header and horizontal scroll remain. |

Browser/AT verification of these surfaces remains P14 / document 34 and is NOT RUN by this addendum.

# 26 - Design Tokens

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date and source review: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/26_Design_Tokens.md`  
> Status: selected token specification with static contrast calculations; no stylesheet, component, screen or browser accessibility verification implemented.

## 1. Purpose and ownership

Define the exact shared visual values for Stockroom's private workspace, public landing page and read-only demo: colors, typography, spacing, responsive dimensions, control sizes, borders, radii, elevation, focus, layering and motion. These tokens implement the direction and accessibility target in [08_UI_UX_Guidelines.md](08_UI_UX_Guidelines.md), supporting NFR-006, NFR-007, AS-017-C09 and AS-017-C10 in the [requirements](02_Features_and_Requirements.md) and [acceptance specification](10_User_Journeys_and_Acceptance_Criteria.md).

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [documentation index](README.md), [overview](01_Project_Overview.md) and [POC scope](11_POC_Scope_and_Future_Roadmap.md). Preserve the [selected stack](03_Tech_Stack.md), [source layout](04_Project_Structure.md), [client state](07_State_Management_Architecture.md), [system boundaries](09_System_Architecture_and_Data_Flow.md) and domain meaning in documents 12-25.

| Owner | Responsibility |
| --- | --- |
| This document | Token names, selected values, approved color pairings, semantic status appearance and responsive/density/motion rules. |
| [08_UI_UX_Guidelines.md](08_UI_UX_Guidelines.md) | Experience hierarchy, target WCAG level, responsive/readability/focus principles and truthful interface states. |
| [27_Shared_Component_Spec.md](27_Shared_Component_Spec.md) | Component variants/props, state composition, keyboard/focus/announcement behavior and use of these tokens. |
| [28_Web_Routes_Screens_and_Form_Behavior.md](28_Web_Routes_Screens_and_Form_Behavior.md) | Actual screen layout, route/toolbar/form/review behavior and narrow-screen presentations. |
| [17](17_Inventory_Balances_Movements_and_Audit_Spec.md) through [24](24_Subscription_Plans_and_Simulated_Billing_Spec.md) | Quantities, source lifecycle, operational eligibility, report/plan/recovery meanings. Styling never creates business states or permissions. |
| [25_Public_Landing_Page_and_Read_Only_Demo_Spec.md](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) | Public copy, persistent sample/read-only context and actual synthetic-workspace screenshot obligations. |
| [33](33_Development_and_Agent_Coding_Standards.md), [34](34_Testing_Strategy_and_Test_Data.md), [37](37_Requirements_Traceability_Matrix.md) | Token implementation discipline, actual checks/limitations and task-to-evidence mapping. |

Linked future documents may be absent. This step authors only this file, not CSS, configuration, components, screenshots, test files or implementation records. Local D26 decisions are specification choices, not new feature IDs or completed tasks.

## 2. Selected design decisions and token conventions

| Decision | Selected first-release rule |
| --- | --- |
| D26-01 | One light theme, restrained neutral surfaces and one blue brand accent. No theme toggle, complete dark theme or per-workspace custom branding. |
| D26-02 | Use semantic CSS custom properties prefixed `--sr-` as the canonical app token values, with explicit Tailwind/shadcn aliases. No separate feature palettes. |
| D26-03 | Use opaque foreground/background pairs for meaningful text/status/control states; decorative separators are distinct from identifying control boundaries. |
| D26-04 | Ordinary operational body/input text is 1rem; dense table/helper text is at least 0.875rem. A 0.75rem caption is supporting, never essential stock/error/action information. |
| D26-05 | Use the 4px-based spacing scale below, a 2px half-step, comfortable 44px default controls and a bounded 36px compact variant. |
| D26-06 | Layouts start from narrow content, then adapt at shared rem breakpoints. Ordinary pages reflow at 320 CSS-pixel equivalent width; genuinely two-dimensional tables use a local scroll region. |
| D26-07 | Focus uses a 2px solid blue outline separated by 2px of surface space; selected/error/status treatments remain independently visible. |
| D26-08 | A finite semantic status family maps documented states to text/icons/colors. Positive/negative movement sign is independent of lifecycle or system success/failure. |
| D26-09 | Keep motion brief, optional and nonessential. Reduced motion removes decorative transitions/rotation/shimmer without removing progress/status information. |
| D26-10 | Token adoption includes static contrast checks and actual assembled-screen/browser verification; token tables alone cannot establish WCAG conformance. |

Token names are lowercase kebab-case. Values are CSS values unless a table explicitly specifies a role/alias. Prefer `rem` for type, spacing and layout; use CSS px for thin borders, focus strokes and reference measurements. Pixel equivalents below assume a 16px default font and are explanatory, not a forced root size. Keep the root at `100%`; honor user text/zoom settings rather than fixing it at 16px or using a 62.5% reset.

Do not scatter raw colors, alternative radii, arbitrary breakpoint values or feature-local replacements through JSX. A component-specific semantic alias may reference an existing token; a new underlying visual value requires a documented reason and contrast/layout review here. Ordinary geometry and domain-specific table column widths are screen/component concerns under 27/28, not a reason to create a token for every pixel.

## 3. Semantic color values

### 3.1 Surfaces, content and interactions

These values are opaque sRGB hex colors. Surface roles may intentionally share a value; preserve their semantic names so a later deliberate theme change does not couple unrelated roles.

| Canonical token | Value | Intended use |
| --- | --- | --- |
| `--sr-color-canvas` | `#f8fafc` | Workspace/landing page background |
| `--sr-color-surface` | `#ffffff` | Cards, forms, table body, navigation |
| `--sr-color-surface-raised` | `#ffffff` | Dialog, popover, menu surface |
| `--sr-color-surface-muted` | `#f1f5f9` | Secondary panels, table header/hover and read-only field surface |
| `--sr-color-foreground` | `#0f172a` | Primary text and meaningful icons |
| `--sr-color-foreground-muted` | `#475569` | Secondary text, helpers and placeholders; not faint/transparent text |
| `--sr-color-border-subtle` | `#cbd5e1` | Decorative card/table/section separation only |
| `--sr-color-border-control` | `#64748b` | Identifying input/select/checkbox/secondary-button outline |
| `--sr-color-primary` | `#1d4ed8` | Principal action, link and focus accent |
| `--sr-color-primary-hover` | `#1e40af` | Primary action/link hover |
| `--sr-color-primary-active` | `#1e3a8a` | Pressed primary action |
| `--sr-color-on-primary` | `#ffffff` | Text/icons on opaque primary buttons |
| `--sr-color-selection` | `#dbeafe` | Selected row/item/navigation background |
| `--sr-color-selection-foreground` | `#0f172a` | Readable selected content |
| `--sr-color-selection-indicator` | `#1d4ed8` | Selected border/check/active-location marker |
| `--sr-color-disabled-surface` | `#e2e8f0` | Disabled control fill |
| `--sr-color-disabled-foreground` | `#475569` | Disabled label/icon; keep legible |
| `--sr-color-disabled-border` | `#64748b` | Disabled outline where shown |
| `--sr-color-focus` | `#1d4ed8` | Focus outline |
| `--sr-color-focus-gap` | `#ffffff` | Separating focus ring gap where a painted gap is needed |

Use primary links with an underline in prose and clear focus/hover feedback. Navigation can use its own selected indicator plus current-state semantics; color alone is insufficient. A white secondary/outline control uses foreground text and `border-control`, with muted hover fill. Ghost controls need a readable label/icon and focus treatment; they do not require a decorative border to pretend to be an input.

Do not use `border-subtle` as the sole visual information identifying an enabled input or meaningful selected state: its contrast against white is only about 1.48:1. Use `border-control` for those boundaries. Do not apply generic 50% opacity to a container of important text/icons, focus rings or status badges. State changes use the explicit pairs below.

### 3.2 Status and feedback families

Token family names expand exactly as `--sr-color-{family}-foreground`, `--sr-color-{family}-surface` and `--sr-color-{family}-border`.

| Family | Foreground | Surface | Border | Meaning |
| --- | --- | --- | --- | --- |
| `neutral` | `#334155` | `#f1f5f9` | `#64748b` | Draft, inactive/archived/closed/cancelled history and nonproblem secondary facts |
| `info` | `#1e40af` | `#eff6ff` | `#2563eb` | Informational progress, context and read-only demo notice |
| `success` | `#166534` | `#f0fdf4` | `#15803d` | Known accepted/completed result |
| `warning` | `#92400e` | `#fffbeb` | `#b45309` | Low stock, partial receipt, stale/uncertain outcome or attention needed |
| `danger` | `#b91c1c` | `#fef2f2` | `#dc2626` | Invalid/denied/failed action and actual destructive emphasis |

For an opaque destructive button, use `--sr-color-destructive: #b91c1c`, `--sr-color-destructive-hover: #991b1b`, `--sr-color-destructive-active: #7f1d1d`, and `--sr-color-on-destructive: #ffffff`. Do not use the lighter danger border as a fill with small white text without separately checking that combination. A routine receipt/shipment/count posting uses the principal action style, not danger merely because stock changes.

Feedback/banner content uses its matching surface/foreground/border; do not combine one family's light surface with another family's faint text. Demo styling aliases info; it does not introduce a second brand or mean the visitor has Pro mutation rights. Starter/Pro badges are neutral/info labels with text, not payment-status indicators.

## 4. Contrast and focus contract

Target ordinary text at **at least 4.5:1**; qualifying large text can use **3:1**, but the selected heading colors also use the ordinary text pairs. Meaningful authored control/state indicators use the applicable **3:1** adjacent-color contrast. Evaluate actual combinations and criterion exceptions rather than claiming every decorative line needs the same ratio. [W3C text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [W3C non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

The following ratios were calculated from the selected opaque sRGB values during authoring using relative luminance and `(lighter + 0.05) / (darker + 0.05)`. Values are displayed approximately to two decimals; threshold evaluation uses unrounded values. This is mathematical token checking, not browser/assistive testing or a whole-interface conformance claim.

| Foreground / background pair | Approximate ratio | Intended check |
| --- | ---: | --- |
| Foreground / white surface | 17.85:1 | Body/headings/icons |
| Muted foreground / white surface | 7.58:1 | Helpers/placeholders |
| Muted foreground / canvas | 7.24:1 | Supporting page text |
| White / primary | 6.70:1 | Default primary button text/icons |
| White / primary hover / primary active | 8.72:1 / 10.36:1 | Hover/pressed button text |
| Foreground / selection | 14.63:1 | Selected row content |
| Info foreground / info surface | 8.01:1 | Info/demo text |
| Success foreground / success surface | 6.81:1 | Accepted/completed text |
| Warning foreground / warning surface | 6.84:1 | Attention/stale/uncertain text |
| Danger foreground / danger surface | 5.91:1 | Error text |
| Neutral foreground / neutral surface | 9.45:1 | Neutral history/status text |
| Disabled foreground / disabled surface | 6.15:1 | Deliberately readable disabled labels |
| Control border / white surface / canvas | 4.76:1 / 4.55:1 | Enabled control boundary |
| Selection indicator / selection | 5.49:1 | Meaningful selected marker |
| Info / success / warning / danger border against its matching surface | 4.75 / 4.79 / 4.84 / 4.41:1 | Meaningful status boundary/icon when used |

For keyboard focus use `--sr-focus-width: 2px`, `--sr-focus-offset: 2px` and `--sr-color-focus`. Prefer a real solid outline on `:focus-visible`; a two-ring implementation must preserve the same visible blue stroke and white separation around filled controls. The white separation distinguishes the outline from a blue primary button. Do not replace the ring with translucent `ring/50`, a shadow alone, a color change only or `outline: none` without an equivalent visible indicator.

Retain invalid red boundaries and selected markers while adding the focus outline. Avoid clipping it in overflow regions; provide sufficient inset/scroll margin or focus a visible contained target. Sticky headers, demo banners and action bars must not obscure the focused item; aim to show it fully. Document 27/28 must account for the actual combined sticky heights and mobile keyboard rather than assume a fixed header token proves this. [W3C focus-not-obscured guidance](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html).

In forced-colors mode, preserve system color adjustment and meaningful borders/outlines; use an appropriate system-color outline such as `Highlight` where authored colors are replaced. Do not globally set `forced-color-adjust: none` to preserve the brand. Verify selected/invalid/disabled/check states without relying on box shadows/background colors. This follows the platform's [forced-color adjustment model](https://www.w3.org/TR/css-color-adjust-1/#forced-colors-mode); actual supported-browser coverage belongs in 34.

## 5. Typography and data readability

| Token | Selected value |
| --- | --- |
| `--sr-font-sans` | `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` |
| `--sr-font-mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace` |
| `--sr-font-weight-regular` | `400` |
| `--sr-font-weight-medium` | `500` |
| `--sr-font-weight-semibold` | `600` |
| `--sr-font-weight-bold` | `700` |
| `--sr-tracking-normal` | `0em` |
| `--sr-tracking-heading` | `-0.015em` |

No remote/commercial font download or font-loading service is selected. Allow Unicode fallback fonts; do not force business names into uppercase or letter spacing that damages readability. Font-weight availability varies with the system font; verify actual rendering instead of assuming identical glyph metrics on every OS.

Role tokens use `--sr-type-{role}-size`, `--sr-type-{role}-leading` and `--sr-type-{role}-weight`, with leading a unitless multiplier.

| Role | Size | Leading | Weight | Intended use |
| --- | --- | ---: | ---: | --- |
| `caption` | `0.75rem` (12px reference) | 1.5 | 400 | Nonessential supporting metadata only |
| `small` | `0.875rem` (14px) | 1.5 | 400 | Table cells, helpers, secondary descriptions |
| `label` | `0.875rem` (14px) | 1.5 | 500 | Field/table labels and compact actions |
| `body` | `1rem` (16px) | 1.5 | 400 | Main prose, input values and default action labels |
| `lead` | `1.125rem` (18px) | 1.5 | 400 | Short landing/page introduction |
| `section` | `1.25rem` (20px) | 1.4 | 600 | Form/detail section title |
| `page` | `1.5rem` (24px) | 1.25 | 600 | Operational page title |
| `metric` | `1.875rem` (30px) | 1.2 | 600 | Included dashboard count, with separate readable label |
| `hero` | `2rem` (32px) below md; `3rem` (48px) at md and above | 1.15 | 700 | Landing headline, wrapping naturally |

Heading roles use heading tracking; other roles use normal tracking. These are visual roles, not a mandatory HTML heading level: preserve logical semantic hierarchy. Critical quantities, status, errors, helper constraints and actions never depend on 12px captions. Do not shrink text to fit an overflowing toolbar or put essential values only in hover tooltips.

Comparable numeric cells use `font-variant-numeric: tabular-nums`, end alignment and visible column/unit context. Identifiers remain text; use the mono family sparingly for SKU/bin/reference where useful, without preventing wrapping/access to full values. Signed deltas show a visible sign/type; color is secondary. A negative movement is not a negative on-hand balance.

Typography tokens do not format money/dates or calculate inventory. Use the existing shared formatters/domain DTOs: whole units; validated minor-unit workspace currency with code when needed; explicitly labeled workspace timezone; ISO date-only meaning where applicable. Keep business currency distinct from illustrative USD subscription prices. Known zero is `0`; unavailable is labeled unavailable, never styled as zero.

Permit 200% text enlargement and user text-spacing overrides without lost content/function. Verify line-height 1.5, paragraph spacing 2 times font size, letter spacing 0.12em and word spacing 0.16em as an override combination; these are resilience checks, not mandated defaults. Avoid fixed text containers that clip expanded content. [W3C text-spacing guidance](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html).

## 6. Spacing, controls and density

The spacing token form is `--sr-space-{step}`; steps are finite names, not arithmetic at runtime.

| Step | Value | Step | Value |
| --- | --- | --- | --- |
| `0` | `0` | `0-5` | `0.125rem` (2px reference) |
| `1` | `0.25rem` (4px) | `1-5` | `0.375rem` (6px) |
| `2` | `0.5rem` (8px) | `3` | `0.75rem` (12px) |
| `4` | `1rem` (16px) | `5` | `1.25rem` (20px) |
| `6` | `1.5rem` (24px) | `8` | `2rem` (32px) |
| `10` | `2.5rem` (40px) | `12` | `3rem` (48px) |
| `16` | `4rem` (64px) | `20` | `5rem` (80px) |
| `24` | `6rem` (96px) | — | — |

Use gap 2 for related icon/label or small action groups, gap 4 for fields/cards, gap 6 for sections and gap 8 for distinct page regions. Card padding is space 4 below md and space 6 at md+. Ordinary page gutters follow section 7. These are consistent defaults; do not use negative margins to squeeze an operation's review or reason field into a desktop-only shape.

| Canonical dimension token | Value | Rule |
| --- | --- | --- |
| `--sr-control-min-block` | `2.75rem` (44px) | Default inputs/selects/buttons and touch-friendly menu actions |
| `--sr-control-compact-min-block` | `2.25rem` (36px) | Explicit compact table/toolbar action; readable text and complete hit target remain |
| `--sr-control-padding-inline` | `0.75rem` | Standard control inline padding |
| `--sr-control-padding-block` | `0.5rem` | Standard padding with minimum height, not a fixed text box |
| `--sr-icon-button-size` | `2.75rem` | Default square hit area; compact uses compact control minimum |
| `--sr-check-visual-size` | `1.25rem` (20px) | Checkbox/radio visual, with associated label/44px hit area |
| `--sr-textarea-min-block` | `6rem` | Initial minimum; allow vertical growth/resizing and wrapping |
| `--sr-table-cell-padding-inline` | `0.75rem` | Body/header cells |
| `--sr-table-cell-padding-block` | `0.75rem` | Default rows; content/controls can increase row height |
| `--sr-table-compact-padding-block` | `0.5rem` | Explicit compact read-only/table variant |
| `--sr-field-stack-gap` | `0.375rem` | Label/control/help grouping |

These are minimums/padding, not fixed maximum heights. Multiline labels, translated-length/Unicode names, zoom and errors expand their region. A 44px control can contain a smaller icon; do not shrink its actual click target to the SVG. Compact density cannot be selected to make required actions inaccessible. There is no user density preference or second theme in scope; component variants are owned by 27.

The applicable WCAG AA pointer target minimum is 24 by 24 CSS pixels with specified exceptions; Stockroom chooses larger default/compact targets above rather than relying on spacing exceptions for ordinary buttons. Inline prose links and native controls follow their appropriate criterion handling. [W3C target-size guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).

## 7. Responsive layout and content widths

Declare the selected breakpoint values once in the Tailwind theme; do not attempt to interpolate a runtime CSS variable inside a media-query condition. Names describe available width, not a device type or guaranteed column count. Tailwind's `--breakpoint-*` namespace defines responsive variants. [Tailwind theme documentation](https://tailwindcss.com/docs/theme).

| Tailwind theme token / variant | Value | Reference width / default adaptation |
| --- | --- | --- |
| Base / no prefix | Below sm | Single-column content, wrapping toolbar; no assumed 320px minimum page width |
| `--breakpoint-sm` / `sm` | `40rem` | 640px reference; optional paired short fields if they fit |
| `--breakpoint-md` / `md` | `48rem` | 768px; larger card/page gutters and landing hero type |
| `--breakpoint-lg` / `lg` | `64rem` | 1024px; persistent sidebar becomes available if remaining content fits |
| `--breakpoint-xl` / `xl` | `80rem` | 1280px; optional secondary detail column |
| `--breakpoint-2xl` / `2xl` | `96rem` | 1536px; content still respects its maximum width |

| Canonical layout token | Value | Use |
| --- | --- | --- |
| `--sr-layout-operational-max` | `90rem` | Maximum main operational content width; fit available width after sidebar |
| `--sr-layout-public-max` | `75rem` | Landing content container |
| `--sr-layout-form-max` | `48rem` | Typical single-flow form width; line/review sections can use wider available content |
| `--sr-layout-prose-max` | `65ch` | Longer help/FAQ prose measure |
| `--sr-layout-sidebar-inline` | `15rem` | Persistent navigation reference width |
| `--sr-layout-header-min-block` | `4rem` | Context header minimum, growing for wrapped content |
| `--sr-layout-gutter-narrow` | `1rem` | Base page inline padding |
| `--sr-layout-gutter-wide` | `1.5rem` | Page inline padding from md |
| `--sr-layout-dialog-gap` | `1rem` | Minimum viewport edge gap where feasible |
| `--sr-layout-dialog-sm` | `28rem` | Short confirmation maximum inline size |
| `--sr-layout-dialog-md` | `48rem` | Normal form/review maximum inline size |
| `--sr-layout-dialog-lg` | `64rem` | Broad line review maximum inline size |
| `--sr-layout-notice-padding` | `0.75rem` | Demo/error/context notice padding; no fixed banner height |

All maximums are capped by available width. Dialog inline size is at most its token and `calc(100vw - 2rem)`; block size is bounded by the available viewport with scrollable content, using a dynamic viewport-aware value and tested fallback under 27/28. Do not force a minimum dialog width larger than a 320-CSS-pixel equivalent viewport. A fixed dialog footer/header cannot hide the only close action or focused field under an on-screen keyboard.

At base widths, use a labeled navigation drawer/menu; do not compress a permanent sidebar into the content. Large review/line-entry forms stack into labeled sections rather than shrink inputs. Genuine two-dimensional tables may scroll inside a labeled bounded container; ordinary page content and controls reflow. Grid/flex children need shrink/wrap behavior, and sticky action/filter rows must not force page-wide horizontal overflow.

Dashboard uses the included metric cards only; extra columns do not justify invented profit/revenue/forecast cards. Landing/plan cards wrap or stack; screenshot dimensions remain truthful under 25. Demo context must stay visible without covering the task; header/notice tokens are minimums, so 27/28 must measure actual occupied space for sticky/focus behavior. There is no print/PDF-specific design or native mobile/barcode layout added by these tokens.

## 8. Borders, radii, elevation and layers

| Token | Value | Use |
| --- | --- | --- |
| `--sr-border-width` | `1px` | Normal control/section boundary |
| `--sr-border-emphasis-width` | `2px` | Invalid/selected emphasis where the component needs it |
| `--sr-status-stripe-width` | `4px` | Optional alert/active navigation marker, paired with text/state |
| `--sr-radius-none` | `0` | Unrounded grid/edge where appropriate |
| `--sr-radius-xs` | `0.25rem` | Small inner markers |
| `--sr-radius-sm` | `0.375rem` | Inputs/buttons/badges |
| `--sr-radius-md` | `0.5rem` | Standard popovers/menus |
| `--sr-radius-lg` | `0.75rem` | Cards/dialogs |
| `--sr-radius-xl` | `1rem` | Landing screenshot frame/large public panel |
| `--sr-radius-full` | `9999px` | Pill badge/round marker, never a substitute for target sizing |
| `--sr-shadow-none` | `none` | Ordinary panels where border suffices |
| `--sr-shadow-sm` | `0 1px 2px rgb(15 23 42 / 0.08)` | Small raised surface |
| `--sr-shadow-md` | `0 4px 12px rgb(15 23 42 / 0.12)` | Popover/menu |
| `--sr-shadow-lg` | `0 12px 32px rgb(15 23 42 / 0.18)` | Dialog/drawer |
| `--sr-color-overlay` | `rgb(15 23 42 / 0.40)` | Modal backdrop only; not a text/status surface |

Shadows supplement borders and do not identify controls/focus by themselves. Focus is an outline independent of elevation; do not overwrite a menu's shadow with a focus style or hide focus using a rounded clipping container. Avoid decorative glass/translucent panels behind operational text.

Layer tokens use `--sr-z-{role}` with unitless values: `base: 0`, `sticky: 10`, `navigation: 20`, `backdrop: 40`, `dialog: 50`, `popover: 60`, `tooltip: 70`, `toast: 80`. A modal navigation drawer uses backdrop/dialog roles, not the ordinary navigation layer. A popover opened inside a dialog belongs to its allowed portal/focus context; a higher z-index alone does not provide correct modality.

Document 27 must handle portal containment, interaction with inert background, initial/returned focus and announcement placement. A toast at layer 80 must not cover or steal focus from a modal's action; critical outcome messages have persistent in-context presentation. Do not use arbitrary `z-9999` fixes or stack several independent backdrops to solve composition bugs.

## 9. Operational status and data presentation mapping

Use the exact state label from the owning specification. These are appearance mappings, not persisted enums, workflow transitions or permission checks.

| Meaning / documented examples | Token family | Required companion information |
| --- | --- | --- |
| Draft; archived/inactive master; Cancelled; PO Closed | Neutral | Explicit state label; closed/cancelled history is not a current server error |
| PO Issued; SO Confirmed/Picked; transfer In Transit; count Reviewed | Info | Exact state, warehouse/source context and relevant quantity/observation |
| PO Received; SO Shipped; transfer Received; count Posted; known accepted operation | Success | Committed source/result identity; zero-variance Posted still has no physical movement |
| PO Partially Received; low stock; stale review/read; unresolved outcome | Warning | Specific remaining/threshold/staleness/uncertainty explanation and permitted next step |
| Invalid field; denied request; failed operation | Danger | Associated field/problem text, safe correlation/context and actionable correction |
| Public read-only sample; informational Pro context | Info | Persistent sample/read-only text; no inferred mutation/export right |

Do not use success green to imply that an HTTP response or background refetch guarantees a stock posting. An accepted operation with refresh failure keeps its known accepted result and a separate warning. An uncertain operation remains warning/unknown until reconciled; it is not labeled failed or given a fresh-post action solely because a request timed out. Stale data is labeled, never disguised with a decorative skeleton over authoritative-looking zeroes.

Movement/variance increase uses an explicit `+` and increase/type label; decrease uses `-` and decrease/type label. Success/danger text may supplement those signs only when the chosen component still conveys the correct domain meaning. Do not call a routine shipment decrement an error, a positive count variance a profit or transit an available balance. Use units and separate H/R/A/incoming/transit labels under 17/23.

Lucide icon geometry uses `--sr-icon-sm: 1rem`, `--sr-icon-md: 1.25rem`, `--sr-icon-lg: 1.5rem` and `--sr-icon-stroke: 2` (SVG stroke-width value). Use `currentColor`; informative icons follow the paired text color. Decorative icons are hidden from assistive naming; icon-only buttons have a meaningful accessible name and the full control hit area. Document 27 owns the finite icon/status vocabulary, not each feature's improvised pictogram.

## 10. Motion, loading and state dimensions

| Canonical token | Value | Use |
| --- | --- | --- |
| `--sr-motion-none` | `0ms` | Immediate state where animation adds no value |
| `--sr-motion-fast` | `100ms` | Hover/focus color transitions where used |
| `--sr-motion-standard` | `150ms` | Small menu/accordion opacity or limited movement |
| `--sr-motion-slow` | `200ms` | Maximum ordinary drawer/dialog entry transition |
| `--sr-motion-spin` | `1000ms` | Optional indeterminate spinner rotation period |
| `--sr-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Ordinary transition easing |
| `--sr-skeleton-surface` | `#e2e8f0` | Static non-data loading placeholder |

Animate only explicitly chosen opacity/color/limited transform properties, not `transition: all`, control dimensions or stock values. Do not count up dashboard numbers, fabricate progress percentages or animate a state change into acceptance before the server establishes it. Loading placeholders have no numeric values and an accessible status label; preserve useful geometry without pretending a record exists.

Under `prefers-reduced-motion: reduce`, use immediate nonessential transitions, disable spinner rotation/shimmer/decorative transforms and use normal scroll behavior. Keep a static progress icon plus readable loading text/status; do not remove the pending state or depend on an animation-end event for correctness. Skeletons are static by default. No motion preference persistence, animation package, autoplay hero or animated charts are required.

Transition duration is not toast/message lifetime, network timeout, transaction retry or export deadline. Critical validation, blockers, accepted-refresh failure and uncertainty remain accessible until the task/recovery path is understood under 07/08/27/28. Token values cannot shorten those domain obligations.

## 11. CSS, Tailwind and shadcn integration contract

Canonical app values belong in `frontend/src/styles/tokens.css`; `frontend/src/styles/index.css` is the Tailwind/global entry under document 04. Load one root definition into the web app. Keep full color values, not old HSL channel fragments; consumers use `var(--token)` as a color rather than wrapping a hex token in `hsl(...)`.

Use the selected Tailwind 4/shadcn Radix-backed path from document 03, preserving its package/version decisions. Tailwind supports semantic theme namespaces and `@theme inline` for aliases referring to other variables; shadcn components use background/foreground pairs. Review acquired component source rather than accepting generated palette/ring/opacity defaults as Stockroom tokens. [Tailwind theme aliases](https://tailwindcss.com/docs/theme), [shadcn theming conventions](https://ui.shadcn.com/docs/theming).

| shadcn-compatible variable(s) | Canonical source |
| --- | --- |
| `--background` / `--foreground` | Canvas / foreground |
| `--card`, `--popover` / corresponding `-foreground` | Surface or raised surface / foreground |
| `--primary` / `--primary-foreground` | Primary / on-primary |
| `--secondary` / `--secondary-foreground` | Muted surface / foreground |
| `--muted` / `--muted-foreground` | Muted surface / muted foreground |
| `--accent` / `--accent-foreground` | Selection / selection foreground |
| `--destructive` / `--destructive-foreground` | Destructive / on-destructive |
| `--border` / `--input` / `--ring` | Subtle separator / control boundary / focus |
| `--sidebar` / `--sidebar-foreground` | Surface / foreground |
| `--sidebar-primary` / `--sidebar-primary-foreground` | Primary / on-primary |
| `--sidebar-accent` / `--sidebar-accent-foreground` | Selection / selection foreground |
| `--sidebar-border` / `--sidebar-ring` | Subtle separator / focus |
| `--radius` | `--sr-radius-lg`; explicit size aliases still follow the fixed radius table |

Expose matching `--color-*` Tailwind theme aliases so primitives can use `bg-background`, `text-foreground`, `border-input` and other semantic utilities. Expose named status/background/foreground/border, focus, spacing/type/dimension/radius/elevation aliases as needed by real components. Do not map a destructive filled-button foreground onto the pale danger alert, or map an input border to the low-contrast separator by habit.

The following is an illustrative mapping pattern, not a complete generated stylesheet or a file created by this request:

```css
:root {
  --sr-color-canvas: #f8fafc;
  --sr-color-primary: #1d4ed8;
  --background: var(--sr-color-canvas);
  --primary: var(--sr-color-primary);
}
@theme inline {
  --color-background: var(--background);
  --color-primary: var(--primary);
}
```

Implementation must add the complete specified values/aliases and correct import order, then inspect built CSS and representative acquired components. Breakpoints are declared with their literal values in the appropriate theme block; no Tailwind 3 configuration scaffold is required to introduce them. Avoid accidentally creating a second size scale when mapping named role/spacing tokens to utility namespaces.

Do not ship an unreviewed `.dark` palette or automatic dark switch from acquired source. Set the supported light color scheme consistently for native controls and app surfaces while preserving forced-colors/user settings. No chart tokens, illustration colors, icon families or token JSON package are required without an actual included consumer. Tokens stay browser presentation data; they never belong in stock calculations, authentication decisions or API entitlement policy.

## 12. Verification and acceptance coverage

The planned [P02-S02 design-system/navigation/settings sprint](Implementation/Phase_02_Authentication_and_Application_Shell/P02-S02_Design_System_Navigation_and_Workspace_Settings.md) owns initial adoption. Later domain/public screens consume the same tokens and qualify their actual composition. The linked sprint is a planned execution owner, not an existing task/check completion claim.

| Existing coverage | Required observable assertions |
| --- | --- |
| NFR-006; AS-017-C09, AS-017-C10 | Specified type/spacing/target/focus/contrast values exist in computed styles; keyboard/focus/zoom/reflow/user-text-spacing/forced-colors/reduced-motion cases work in the recorded supported matrix. |
| NFR-007; AS-017-C07 | Distinct loading/zero/empty/stale/error/accepted/uncertain states; no palette-only meaning, invisible errors or false accepted/zero states. |
| FR-APP-002; AS-017-C06 | Legible searchable tables/filters, comparable whole-unit values and local table scroll without page-wide overflow or hidden primary actions. |
| FR-APP-003; AS-017-C08, AS-017-C09 | Readable complete review/line/reason/error content and visible dialog/field focus; minimum heights do not clip dirty forms or imply dismissed actions were cancelled. |
| FR-PUB-001, FR-PUB-003; AS-017-C11 | Consistent landing/pricing typography/layout and readable truthful screenshot frames/alternatives; no dark-theme/mockup substitution. |
| FR-DEM-002; AS-017-C12 | Persistent readable sample context at narrow/zoomed layouts; badge color/Pro appearance grants no mutation/CSV capability. |
| NFR-011, NFR-018; AS-018-C01, AS-018-C07 | One canonical stylesheet/alias path, reviewed primitive defaults and real build/evidence/traceability rather than duplicated hardcoded feature values or assumed conformance. |

Required implementation checks include the selected default/hover/pressed/selected/focus/invalid/disabled/read-only pairs, muted placeholder text and status boundaries on their actual surfaces. Recalculate after opacity, images, overlays or token changes; the table in section 4 does not qualify an arbitrary new color combination. Use actual computed colors and unrounded thresholds, with expected values independent of the token mapper under test.

Exercise a representative login, long-label form, multi-line order/count review, filter toolbar, quantity table, menu/popover/dialog, status/error panel, billing comparison, persistent demo notice and landing headline/gallery. Check 320-CSS-pixel equivalent reflow, 200% text, spacing overrides, supported desktop/narrow layouts, actual sticky layers, open mobile keyboard and forced-colors/reduced-motion behavior. Focus must remain visible across clipping/portals; readable color values alone cannot prove keyboard/announcement correctness.

Use lightweight static/compiled-style assertions where they catch meaningful alias/contrast regressions, and Playwright/manual visual/keyboard/assistive checks for actual layout and interaction. Do not create tests that merely repeat every table literal without testing consumption. Document 34 owns procedures and the supported matrix; 37 owns actual task/check/evidence bindings. The contrast calculations in this document are authoring evidence only; application/browser checks remain NOT RUN until executed.

## 13. Handoff and change discipline

| Dependency / existing question | Established here | Remaining owning work |
| --- | --- | --- |
| Q-010 design/accessibility | Finite light palette/type/spacing/control/layout/focus/layer/motion values, approved contrast pairs and explicit verification boundaries. | Component props/state/portal behavior in 27, concrete layouts in 28 and actual browser/assistive/performance evidence in 34/35/37. |
| Q-002, Q-003 data presentation | No palette-based quantity math; clear H/R/A/incoming/transit and sign/observation labels reuse domain meaning. | Exact DTOs/formatters and report/date/query semantics in domain specs/29/30, consumed by 27/28. |
| Q-004 money/timezone | Workspace money/timezone are separate from subscription USD and document reference pixel calculations. | Exact supported currency/timezone formatting contracts and actual locale/fallback rendering qualification. |
| Public/demo obligations | Same semantic tokens, visible read-only sample context and real capture frames; no public entitlement implied by appearance. | Implement 25/27/28, create actual safe captures only when screens exist, and verify in 34/37. |
| Source/stack adoption | Canonical stylesheet paths, Tailwind 4 semantic aliases and reviewed shadcn defaults without added theme/chart infrastructure. | Author actual files/configuration/imports and qualify selected acquired components/build under 03/04/27/33. |

Change semantic values here before introducing incompatible component/feature overrides. Reassess dependent contrast pairs, focus/layers, density/reflow, public captures and existing evidence when values materially change; do not infer a business-state or permissions change from a visual update. This step authors only this file; existing documents, source/configuration, screenshots and implementation records remain unchanged.

## 14. Addendum — confident elevation and micro-interactions (2026-12-14)

| Decision | Selected rule |
| --- | --- |
| D26-11 | Cards, dialogs, and primary public panels use existing `--sr-shadow-sm` / `--sr-shadow-md` / `--sr-shadow-lg` with `--sr-radius-lg` / `--sr-radius-xl`. Elevation supplements borders; it does not replace focus outlines or control borders. |
| D26-12 | Public hero and section accents may use gradients derived only from existing brand tokens (for example `--sr-color-primary` into `--sr-color-primary-hover` / `--sr-color-selection`). No new hex palette values. |
| D26-13 | Authorized micro-interaction vocabulary (CSS only; no animation package): |
| | • Mount: opacity + `translateY(0.5rem → 0)` over `--sr-motion-slow` with `--sr-ease-standard` (class `sr-enter`). |
| | • Hover/focus lift on cards and default buttons: `box-shadow` / background color over `--sr-motion-fast`. |
| | • Menu/dialog open: opacity + limited scale/translate over `--sr-motion-standard` / `--sr-motion-slow`. |
| | • Staggered list/table row reveal: optional `--sr-motion-standard` delay steps capped so the last item starts within 300ms. |
| D26-14 | Under `prefers-reduced-motion: reduce`, all nonessential transitions/transforms/shimmer/spinner rotation become immediate (`--sr-motion-none`). Loading/status text remains. |

Utility class names (`sr-enter`, `sr-lift`, `sr-dialog-enter`) are implementation aliases for the rules above; they must reference the canonical `--sr-motion-*` tokens rather than inventing durations.

## 15. Addendum — full UI re-platform: light+dark, indigo brand, denser controls, charts (2026-12-14)

This addendum supersedes D26-01 and D26-05 for the private workspace while preserving every other section's semantics, contrast method and verification boundary.

| Decision | Selected rule (supersedes) |
| --- | --- |
| D26-15 | **Supersedes D26-01.** Stockroom ships a light theme and a dark theme. Both are selectable only inside the private workspace via an explicit `ThemeToggle` (`frontend/src/components/ui/theme-toggle.tsx`), backed by a `ThemeProvider`/`ThemeShell` (`frontend/src/components/providers/ThemeProvider.tsx`) that applies/removes a `.dark` class on a shell element scoped to the private app only. The public landing page, `/login` and the public `/demo` read-only shell remain light-only; they must not mount `ThemeShell` or read/write the theme preference. Choice persists client-side (`localStorage` key `sr-theme`) per browser, not per workspace record, and carries no business/authorization meaning. |
| D26-16 | **Supersedes D26-05.** Control block-size tokens are redefined as `--sr-control-min-block: 2.25rem` (36px, new default), `--sr-control-lg-min-block: 2.5rem` (40px, `size="lg"` primary/hero actions) and `--sr-control-compact-min-block: 2rem` (32px, dense table/toolbar actions). The prior 44px/36px pair is retired for newly styled surfaces. Pointer-target exceptions and keyboard-reachable disabled-reason rules from section 6 and document 08 §10.2 still apply; compact 32px targets must keep a full accessible name and remain individually reachable. |
| D26-17 | Brand accent is indigo: light `--sr-color-primary: #4f46e5` / hover `#4338ca` / active `#3730a3`; dark-theme `--sr-color-primary: #818cf8` / hover `#a5b4fc` / active `#6366f1`. `--sr-color-focus` and `--sr-color-selection-indicator` track the same per-theme primary value. Neutral surfaces move to the slate ramp (slate-50/100/200/900 family) in light, and an inverted slate-900/800/700 ramp in dark; both keep the opaque foreground/background pairing contract in section 3 and must be recalculated for contrast per theme before shipping new surfaces. |
| D26-18 | New chart palette `--sr-chart-1` through `--sr-chart-6`, one defined value per theme (light: `#4f46e5, #0284c7, #059669, #d97706, #7c3aed, #e11d48`; dark: `#818cf8, #38bdf8, #34d399, #fbbf24, #a78bfa, #fb7185`). These are the only authorized colors for `components/charts/*` series; charts never invent ad hoc hex values or reuse status-family colors as series colors. |
| D26-19 | Table density tightens with the control resize: `--sr-table-cell-padding-block` moves to `0.5rem` as the shared default (was the former compact-only value); an explicit denser variant may use `--sr-table-compact-padding-block` unchanged. `--sr-table-cell-padding-inline` is unchanged at `0.75rem`. Column headers/sort affordances and the compact-density opt-in contract in document 27 §7.1 are otherwise unchanged. |
| D26-20 | A `.dark` surface swap is a presentation change only: it carries no new stock, authorization or plan meaning, must preserve every status-family/semantic mapping in section 9 with per-theme contrast, and must preserve the focus-visible contract in section 4 (solid outline, theme-appropriate separating gap) without regressing to a translucent ring. |

Implementation status: `frontend/src/styles/tokens.css` defines the light values in `:root` and the dark overrides in `.dark`, including D26-15 through D26-19's literal values as currently authored. Component/browser contrast verification for the dark palette, and 200%/reflow/forced-colors/reduced-motion checks across both themes, remain owned by document 34/P14 and are NOT RUN by this addendum. This addendum does not reopen D26-02 through D26-04, D26-06 through D26-14 or sections 7–13; it narrows D26-01/D26-05 and adds the listed new token families only.

## 16. Addendum — Design System v2: teal brand, warm ink ramps, auth control height (2026-12-14)

This addendum supersedes the indigo/slate literal values and 36px default control height from §15 while preserving the private-app-only dark theme, chart-token family and focus contracts.

| Decision | Selected rule (supersedes) |
| --- | --- |
| D26-21 | **Supersedes D26-17.** Brand accent is deep teal (Tailwind teal family). Light: numbered `--sr-primary-50`…`--sr-primary-950` with semantic `--sr-color-primary` → `--sr-primary-700` (`#0f766e`), hover → `--sr-primary-800`, active → `--sr-primary-900`. Dark: `--sr-color-primary` → `#2dd4bf` (teal-400) with brighter hover/active. Neutrals are a warm teal-undertone ink ramp (`--sr-ink-0`…`--sr-ink-900`); semantic canvas/surface/border/foreground tokens alias those ink stops. Danger/destructive remains the rose family (`#e11d48`) and success remains green so brand and critical never collide. |
| D26-22 | **Supersedes D26-16.** Control heights are compact `2rem` (32px), default `2.5rem` (40px), and auth-only `--sr-control-auth-min-block: 3rem` (48px) for `/login` inputs and the auth submit size. `--sr-control-lg-min-block` stays `2.5rem` for marketing CTAs that need an explicit `size="lg"`. |
| D26-23 | **Supersedes D26-18.** Chart palette `--sr-chart-1..6` is ordered teal-led: primary teal, secondary cyan/teal, warm-neutral comparison, amber warning/target, contrast royal blue, success green. Series still must use only these tokens. |
| D26-24 | **Supersedes D26-19.** Table cell block padding default is `0.625rem` so compact rows land near 40px; caption headers use uppercase `0.04em` tracking (`--sr-tracking-caption`). Radius core is `4px/8px/12px` (`--sr-radius-sm/md/lg`). Card comfortable padding is `--sr-space-5` (20px). |
| D26-25 | Typography adds `--sr-type-card-*` (16/24, weight 600) for card/drawer titles distinct from `--sr-type-section-*` (20/28) and `--sr-type-page-*` (24/32). Metric KPI size is 28/36. Self-hosted Inter (400/500/600/700) and JetBrains Mono (400) lead `--sr-font-sans` / `--sr-font-mono`. |
| D26-26 | Info status family moves to royal blue (`#1d4ed8` / `#eff6ff` / `#93c5fd`) so it stays distinct from the teal brand. Private `.dark` overrides remain presentation-only per D26-20; public/login stay light-only per D26-15. |

Implementation status: authored in `frontend/src/styles/tokens.css` with fonts imported from `frontend/src/main.tsx`. Contrast/AT/browser verification remains P14/document 34 and is NOT RUN by this addendum.

## 17. Addendum — indigo brand restore, cool ink neutrals, sky info (2026-12-14)

This addendum restores an indigo brand after the teal v2 experiment while keeping private-app-only dark theme (D26-15), focus contracts (D26-20), and charcoal-neutral dark surfaces (not brand-washed).

| Decision | Selected rule (supersedes) |
| --- | --- |
| D26-27 | **Supersedes D26-21.** Brand accent is Tailwind indigo. Light: numbered `--sr-primary-50`…`--sr-primary-950` with semantic `--sr-color-primary` → `--sr-primary-700` (`#4338ca`), hover → `--sr-primary-800`, active → `--sr-primary-900`. Dark: `--sr-color-primary` → `#818cf8` / hover `#a5b4fc` / active `#6366f1`; `--sr-color-on-primary` → `#1e1b4b`. Neutrals are a cool slate-leaning ink ramp (`--sr-ink-0`…`--sr-ink-900`); dark canvas/surface remain neutral charcoal (not indigo-washed). Danger/destructive remains rose; success remains green. |
| D26-28 | **Supersedes D26-23.** Chart palette `--sr-chart-1..6` is indigo-led: primary indigo, secondary sky, muted comparison, amber warning, violet contrast, success green. Series still must use only these tokens. |
| D26-29 | **Supersedes D26-26.** Info status family moves to sky (`#0284c7` / `#f0f9ff` / `#7dd3fc` light; `#7dd3fc` / `#0c4a6e` / `#38bdf8` dark) so it stays distinct from the indigo brand. Private `.dark` remains presentation-only per D26-20; public/login stay light-only per D26-15. |

Implementation status: authored in `frontend/src/styles/tokens.css`. Contrast/AT/browser verification remains P14/document 34 and is NOT RUN by this addendum.

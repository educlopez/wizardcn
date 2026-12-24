# Spellwork component inventory

Generated from `registry.json` and the live catalog source. Do not edit rows: run `node scripts/document-spellwork-catalog.mjs` to refresh, or add `--check` to verify it. Props (including variants, sizes and defaults) are defined by the linked implementation.

This inventory includes 76 catalog entries. [Foundations](../../app/spellwork/docs/system/page.tsx), [blocks](../../app/spellwork/blocks/page.tsx) and [chart families](../../app/spellwork/charts/page.tsx) have separate indexes.

## Signature

| Component source | Purpose | Live route and existing example |
| --- | --- | --- |
| [SealedLetter](../../registry/default/sealed-letter/sealed-letter.tsx) | A letter that stays closed until you break its wax seal. | `/spellwork/docs/sealed-letter` · [Usage](../../app/spellwork/docs/catalog.ts#L6) |
| [OwlPost](../../registry/default/owl-post/owl-post.tsx) | The owl familiar flies in and drops a wax-sealed letter you can open. | `/spellwork/docs/owl-post` · [Usage](../../app/spellwork/docs/catalog.ts#L12) |
| [InkMap](../../registry/default/ink-map/ink-map.tsx) | A parchment floor plan for navigation, with footsteps that patrol the corridors. | `/spellwork/docs/ink-map` · [Usage](../../app/spellwork/docs/catalog.ts#L18) |
| [PotionMeter](../../registry/default/potion-meter/potion-meter.tsx) | A glass flask of simulated potion that fills with your value and sloshes when it changes. | `/spellwork/docs/potion-meter` · [Usage](../../app/spellwork/docs/catalog.ts#L24) |

## Actions

| Component source | Purpose | Live route and existing example |
| --- | --- | --- |
| [SpellworkButton](../../registry/default/spellwork-button/spellwork-button.tsx) | A brass and enamel button with a perimeter charge and release. | `/spellwork/docs/button` · [Usage](../../app/spellwork/docs/catalog.ts#L30) |
| [SpellworkToggle](../../registry/default/spellwork-toggle/spellwork-toggle.tsx) | A pressed-state button with an etched edge response. | `/spellwork/docs/toggle` · [Usage](../../app/spellwork/docs/catalog-more.ts#L100) |
| [SpellworkToggleGroup](../../registry/default/spellwork-toggle-group/spellwork-toggle-group.tsx) | A related set of single- or multiple-choice toggle buttons. | `/spellwork/docs/toggle-group` · [Usage](../../app/spellwork/docs/catalog-more.ts#L106) |
| [SpellworkButtonGroup](../../registry/default/spellwork-button-group/spellwork-button-group.tsx) | Connect related actions in a labeled horizontal or vertical group. | `/spellwork/docs/button-group` · [Usage](../../app/spellwork/docs/catalog-final.ts#L14) |
| [SpellworkCommand](../../registry/default/spellwork-command/spellwork-command.tsx) | Filter commands from the keyboard and execute the selected action. | `/spellwork/docs/command` · [Usage](../../app/spellwork/docs/catalog-final.ts#L50) |

## Forms

| Component source | Purpose | Live route and existing example |
| --- | --- | --- |
| [SpellworkInput](../../registry/default/spellwork-input/spellwork-input.tsx) | A native text field with an engraved nib and an ink trace. | `/spellwork/docs/input` · [Usage](../../app/spellwork/docs/catalog.ts#L36) |
| [SpellworkTextarea](../../registry/default/spellwork-textarea/spellwork-textarea.tsx) | A multiline ink field that preserves native editing and resizing. | `/spellwork/docs/textarea` · [Usage](../../app/spellwork/docs/catalog.ts#L42) |
| [SpellworkFileInput](../../registry/default/spellwork-file-input/spellwork-file-input.tsx) | A native file chooser with an English attachment face and ink response. | `/spellwork/docs/file-input` · [Usage](../../app/spellwork/docs/catalog.ts#L48) |
| [SpellworkCheckbox](../../registry/default/spellwork-checkbox/spellwork-checkbox.tsx) | A native checkbox that stamps its mark into wax. | `/spellwork/docs/checkbox` · [Usage](../../app/spellwork/docs/catalog.ts#L54) |
| [SpellworkRadioGroup](../../registry/default/spellwork-radio-group/spellwork-radio-group.tsx) | Single choice with diamond wax marks and native keyboard navigation. | `/spellwork/docs/radio-group` · [Usage](../../app/spellwork/docs/catalog.ts#L60) |
| [SpellworkSwitch](../../registry/default/spellwork-switch/spellwork-switch.tsx) | A levitating quill inside a native switch. | `/spellwork/docs/switch` · [Usage](../../app/spellwork/docs/catalog.ts#L66) |
| [SpellworkSlider](../../registry/default/spellwork-slider/spellwork-slider.tsx) | A brass knob on a glass tube that fills as the value rises. | `/spellwork/docs/slider` · [Usage](../../app/spellwork/docs/catalog.ts#L72) |
| [SpellworkSelect](../../registry/default/spellwork-select/spellwork-select.tsx) | An illuminated listbox with a native select fallback. | `/spellwork/docs/select` · [Usage](../../app/spellwork/docs/catalog.ts#L78) |
| [SpellworkDatePicker](../../registry/default/spellwork-date-picker/spellwork-date-picker.tsx) | A keyboard-operable almanac with a native date input fallback. | `/spellwork/docs/date-picker` · [Usage](../../app/spellwork/docs/catalog.ts#L84) |
| [SpellworkCalendar](../../registry/default/spellwork-calendar/spellwork-calendar.tsx) | An inline DayPicker calendar with selection modes and keyboard navigation. | `/spellwork/docs/calendar` · [Usage](../../app/spellwork/docs/catalog-final.ts#L20) |
| [SpellworkCombobox](../../registry/default/spellwork-combobox/spellwork-combobox.tsx) | Search available options and commit a selection from a popover. | `/spellwork/docs/combobox` · [Usage](../../app/spellwork/docs/catalog-final.ts#L44) |
| [SpellworkField](../../registry/default/spellwork-field/spellwork-field.tsx) | Pair a control with a programmatic label, description or error. | `/spellwork/docs/field` · [Usage](../../app/spellwork/docs/catalog-final.ts#L68) |
| [SpellworkInputGroup](../../registry/default/spellwork-input-group/spellwork-input-group.tsx) | Add a visible prefix or suffix to a labeled input. | `/spellwork/docs/input-group` · [Usage](../../app/spellwork/docs/catalog-final.ts#L80) |
| [SpellworkInputOtp](../../registry/default/spellwork-input-otp/spellwork-input-otp.tsx) | An autofill-friendly one-time code input with individually styled slots. | `/spellwork/docs/input-otp` · [Usage](../../app/spellwork/docs/catalog-final.ts#L86) |
| [SpellworkLabel](../../registry/default/spellwork-label/spellwork-label.tsx) | Use a styled native label to name a form control. | `/spellwork/docs/label` · [Usage](../../app/spellwork/docs/catalog-final.ts#L98) |
| [SpellworkNativeSelect](../../registry/default/spellwork-native-select/spellwork-native-select.tsx) | Use the platform option picker with a Spellwork field. | `/spellwork/docs/native-select` · [Usage](../../app/spellwork/docs/catalog-final.ts#L128) |
| [SpellworkQuestionnaire](../../registry/default/spellwork-questionnaire/spellwork-questionnaire.tsx) | Guide users through text, single-choice and multiple-choice prompts. | `/spellwork/docs/questionnaire` · [Usage](../../app/spellwork/docs/catalog-final.ts#L140) |

## Overlays

| Component source | Purpose | Live route and existing example |
| --- | --- | --- |
| [SpellworkDialog](../../registry/default/spellwork-dialog/spellwork-dialog.tsx) | A native modal with a seal that blooms at the latch. | `/spellwork/docs/dialog` · [Usage](../../app/spellwork/docs/catalog.ts#L90) |
| [SpellworkDrawer](../../registry/default/spellwork-drawer/spellwork-drawer.tsx) | A side panel with a light charge along its brass rails. | `/spellwork/docs/drawer` · [Usage](../../app/spellwork/docs/catalog.ts#L96) |
| [SpellworkDisclosure](../../registry/default/spellwork-disclosure/spellwork-disclosure.tsx) | Native details with a turning clasp and illuminated edge. | `/spellwork/docs/disclosure` · [Usage](../../app/spellwork/docs/catalog.ts#L102) |
| [SpellworkCollapsible](../../registry/default/spellwork-collapsible/spellwork-collapsible.tsx) | Native details with a brief luminous opening trace. | `/spellwork/docs/collapsible` · [Usage](../../app/spellwork/docs/catalog-more.ts#L88) |
| [SpellworkAccordion](../../registry/default/spellwork-accordion/spellwork-accordion.tsx) | Grouped disclosures with native single- or multiple-open behavior. | `/spellwork/docs/accordion` · [Usage](../../app/spellwork/docs/catalog-more.ts#L94) |
| [SpellworkDropdownMenu](../../registry/default/spellwork-dropdown-menu/spellwork-dropdown-menu.tsx) | A keyboard-driven action menu edged with a pulse of light. | `/spellwork/docs/dropdown-menu` · [Usage](../../app/spellwork/docs/catalog-more.ts#L112) |
| [SpellworkPopover](../../registry/default/spellwork-popover/spellwork-popover.tsx) | An anchored panel for small settings and actions. | `/spellwork/docs/popover` · [Usage](../../app/spellwork/docs/catalog-more.ts#L118) |
| [SpellworkTooltip](../../registry/default/spellwork-tooltip/spellwork-tooltip.tsx) | A brief description for hover and keyboard focus. | `/spellwork/docs/tooltip` · [Usage](../../app/spellwork/docs/catalog-more.ts#L124) |
| [SpellworkAlertDialog](../../registry/default/spellwork-alert-dialog/spellwork-alert-dialog.tsx) | An explicit confirmation panel with a luminous seal. | `/spellwork/docs/alert-dialog` · [Usage](../../app/spellwork/docs/catalog-more.ts#L130) |
| [SpellworkContextMenu](../../registry/default/spellwork-context-menu/spellwork-context-menu.tsx) | A context menu for actions on a specific record. | `/spellwork/docs/context-menu` · [Usage](../../app/spellwork/docs/catalog-final.ts#L56) |
| [SpellworkHoverCard](../../registry/default/spellwork-hover-card/spellwork-hover-card.tsx) | A supplementary preview for a link, with the destination still reachable directly. | `/spellwork/docs/hover-card` · [Usage](../../app/spellwork/docs/catalog-final.ts#L74) |
| [SpellworkSheet](../../registry/default/spellwork-sheet/spellwork-sheet.tsx) | A modal sheet anchored to the start, end or bottom edge. | `/spellwork/docs/sheet` · [Usage](../../app/spellwork/docs/catalog-final.ts#L158) |

## Effects

| Component source | Purpose | Live route and existing example |
| --- | --- | --- |
| [SpellworkVeil, type SpellworkVeilHandle](../../registry/default/spellwork-veil/spellwork-veil.tsx) | Scoped Glimm sweeps with optional HTML-in-Canvas motion. | `/spellwork/docs/veil` · [Usage](../../app/spellwork/docs/catalog.ts#L110) |
| [SpellworkBeam](../../registry/default/spellwork-beam/spellwork-beam.tsx) | An intent-driven or continuous animated border, powered by Border Beam. | `/spellwork/docs/beam` · [Usage](../../app/spellwork/docs/catalog.ts#L116) |
| [SpellworkVoice](../../registry/default/spellwork-voice/spellwork-voice.tsx) | A local audio-reactive glow with explicit microphone opt-in. | `/spellwork/docs/voice` · [Usage](../../app/spellwork/docs/catalog.ts#L122) |
| [SpellworkFamiliar](../../registry/default/spellwork-familiar/spellwork-familiar.tsx) | Seven small animals with fur, feathers and scales that watch the pointer and act out agent states. | `/spellwork/docs/familiar` · [Usage](../../app/spellwork/docs/catalog.ts#L128) |

## Surfaces

| Component source | Purpose | Live route and existing example |
| --- | --- | --- |
| [SpellworkCard](../../registry/default/spellwork-card/spellwork-card.tsx) | An engraved surface for related content and actions. | `/spellwork/docs/card` · [Usage](../../app/spellwork/docs/catalog-more.ts#L2) |
| [SpellworkAvatar](../../registry/default/spellwork-avatar/spellwork-avatar.tsx) | An initials medallion with an optional image. | `/spellwork/docs/avatar` · [Usage](../../app/spellwork/docs/catalog-more.ts#L20) |
| [SpellworkKbd](../../registry/default/spellwork-kbd/spellwork-kbd.tsx) | A small engraved keycap for a keyboard shortcut. | `/spellwork/docs/kbd` · [Usage](../../app/spellwork/docs/catalog-more.ts#L26) |
| [SpellworkSeparator](../../registry/default/spellwork-separator/spellwork-separator.tsx) | A horizontal or vertical dividing rule. | `/spellwork/docs/separator` · [Usage](../../app/spellwork/docs/catalog-more.ts#L27) |
| [SpellworkAspectRatio](../../registry/default/spellwork-aspect-ratio/spellwork-aspect-ratio.tsx) | Keeps media inside a stable frame at a custom ratio. | `/spellwork/docs/aspect-ratio` · [Usage](../../app/spellwork/docs/catalog-more.ts#L52) |
| [SpellworkAttachment](../../registry/default/spellwork-attachment/spellwork-attachment.tsx) | A document row with an optional image, metadata and link. | `/spellwork/docs/attachment` · [Usage](../../app/spellwork/docs/catalog-final.ts#L2) |
| [SpellworkBubble](../../registry/default/spellwork-bubble/spellwork-bubble.tsx) | A message surface for incoming, outgoing and exceptional content. | `/spellwork/docs/bubble` · [Usage](../../app/spellwork/docs/catalog-final.ts#L8) |
| [SpellworkCarousel](../../registry/default/spellwork-carousel/spellwork-carousel.tsx) | Browse one panel at a time with manual controls and position feedback. | `/spellwork/docs/carousel` · [Usage](../../app/spellwork/docs/catalog-final.ts#L26) |
| [SpellworkDirection](../../registry/default/spellwork-direction/spellwork-direction.tsx) | Provide text direction to styled content and compatible Radix primitives. | `/spellwork/docs/direction` · [Usage](../../app/spellwork/docs/catalog-final.ts#L62) |
| [SpellworkItem](../../registry/default/spellwork-item/spellwork-item.tsx) | A content row with optional media and actions. | `/spellwork/docs/item` · [Usage](../../app/spellwork/docs/catalog-final.ts#L92) |
| [SpellworkMarker](../../registry/default/spellwork-marker/spellwork-marker.tsx) | Highlight important words without changing the reading order. | `/spellwork/docs/marker` · [Usage](../../app/spellwork/docs/catalog-final.ts#L104) |
| [SpellworkMessage](../../registry/default/spellwork-message/spellwork-message.tsx) | A conversational row with author, portrait, time and message content. | `/spellwork/docs/message` · [Usage](../../app/spellwork/docs/catalog-final.ts#L116) |
| [SpellworkMessageScroller](../../registry/default/spellwork-message-scroller/spellwork-message-scroller.tsx) | Follow newly appended messages without pulling readers away from history. | `/spellwork/docs/message-scroller` · [Usage](../../app/spellwork/docs/catalog-final.ts#L122) |
| [SpellworkResizable](../../registry/default/spellwork-resizable/spellwork-resizable.tsx) | A split pane that responds to pointer and keyboard resizing. | `/spellwork/docs/resizable` · [Usage](../../app/spellwork/docs/catalog-final.ts#L146) |
| [SpellworkScrollArea](../../registry/default/spellwork-scroll-area/spellwork-scroll-area.tsx) | A labeled native scroll region with a themed scrollbar. | `/spellwork/docs/scroll-area` · [Usage](../../app/spellwork/docs/catalog-final.ts#L152) |
| [SpellworkTypography](../../registry/default/spellwork-typography/spellwork-typography.tsx) | Set a visual hierarchy independently of the semantic HTML tag. | `/spellwork/docs/typography` · [Usage](../../app/spellwork/docs/catalog-final.ts#L176) |

## Feedback

| Component source | Purpose | Live route and existing example |
| --- | --- | --- |
| [SpellworkAlert](../../registry/default/spellwork-alert/spellwork-alert.tsx) | A quiet, readable notice with optional live announcements. | `/spellwork/docs/alert` · [Usage](../../app/spellwork/docs/catalog-more.ts#L8) |
| [SpellworkBadge](../../registry/default/spellwork-badge/spellwork-badge.tsx) | Compact labels with distinct neutral, success, warning and danger tones. | `/spellwork/docs/badge` · [Usage](../../app/spellwork/docs/catalog-more.ts#L14) |
| [SpellworkProgress](../../registry/default/spellwork-progress/spellwork-progress.tsx) | An accessible native progress track for a known or unknown value. | `/spellwork/docs/progress` · [Usage](../../app/spellwork/docs/catalog-more.ts#L28) |
| [SpellworkSkeleton](../../registry/default/spellwork-skeleton/spellwork-skeleton.tsx) | A low-motion loading placeholder that stays out of the accessibility tree. | `/spellwork/docs/skeleton` · [Usage](../../app/spellwork/docs/catalog-more.ts#L34) |
| [SpellworkSpinner](../../registry/default/spellwork-spinner/spellwork-spinner.tsx) | An hourglass that runs out and turns over, with a readable loading state. | `/spellwork/docs/spinner` · [Usage](../../app/spellwork/docs/catalog-more.ts#L40) |
| [SpellworkEmpty](../../registry/default/spellwork-empty/spellwork-empty.tsx) | An empty tray with text and room for a next action. | `/spellwork/docs/empty` · [Usage](../../app/spellwork/docs/catalog-more.ts#L46) |
| [SpellworkToastProvider, SpellworkToast](../../registry/default/spellwork-toast/spellwork-toast.tsx) | Dismissible notifications in a shared viewport. | `/spellwork/docs/toast` · [Usage](../../app/spellwork/docs/catalog-more.ts#L136) |

## Navigation

| Component source | Purpose | Live route and existing example |
| --- | --- | --- |
| [SpellworkBreadcrumb](../../registry/default/spellwork-breadcrumb/spellwork-breadcrumb.tsx) | A trail of real links with the current page identified. | `/spellwork/docs/breadcrumb` · [Usage](../../app/spellwork/docs/catalog-more.ts#L58) |
| [SpellworkPagination](../../registry/default/spellwork-pagination/spellwork-pagination.tsx) | Previous and next actions with a compact page window. | `/spellwork/docs/pagination` · [Usage](../../app/spellwork/docs/catalog-more.ts#L64) |
| [SpellworkTabs](../../registry/default/spellwork-tabs/spellwork-tabs.tsx) | Tabbed content with keyboard navigation and a flash on activation. | `/spellwork/docs/tabs` · [Usage](../../app/spellwork/docs/catalog-more.ts#L70) |
| [SpellworkMenubar](../../registry/default/spellwork-menubar/spellwork-menubar.tsx) | Organize keyboard-navigable action menus in a persistent bar. | `/spellwork/docs/menubar` · [Usage](../../app/spellwork/docs/catalog-final.ts#L110) |
| [SpellworkNavigationMenu](../../registry/default/spellwork-navigation-menu/spellwork-navigation-menu.tsx) | Top-level links and grouped destinations for a site or application. | `/spellwork/docs/navigation-menu` · [Usage](../../app/spellwork/docs/catalog-final.ts#L134) |
| [SpellworkSidebar](../../registry/default/spellwork-sidebar/spellwork-sidebar.tsx) | Collapsible application navigation with named sections and an active link. | `/spellwork/docs/sidebar` · [Usage](../../app/spellwork/docs/catalog-final.ts#L164) |

## Data

| Component source | Purpose | Live route and existing example |
| --- | --- | --- |
| [SpellworkTable](../../registry/default/spellwork-table/spellwork-table.tsx) | A semantic table inside a scrollable frame. | `/spellwork/docs/table` · [Usage](../../app/spellwork/docs/catalog-more.ts#L76) |
| [SpellworkDataTable](../../registry/default/spellwork-data-table/spellwork-data-table.tsx) | Filter, sort and page records without leaving the table. | `/spellwork/docs/data-table` · [Usage](../../app/spellwork/docs/catalog-more.ts#L82) |
| [SpellworkChart](../../registry/default/spellwork-chart/spellwork-chart.tsx) | Horizontal comparison bars with text labels and visible values. | `/spellwork/docs/chart` · [Usage](../../app/spellwork/docs/catalog-final.ts#L32) |
| [SpellworkCodeBlock](../../registry/default/spellwork-code-block/spellwork-code-block.tsx) | A scrollable code specimen with clipboard feedback. | `/spellwork/docs/code-block` · [Usage](../../app/spellwork/docs/catalog-final.ts#L38) |
| [SpellworkTrace](../../registry/default/spellwork-trace/spellwork-trace.tsx) | Make execution steps, progress and failures easy to scan. | `/spellwork/docs/trace` · [Usage](../../app/spellwork/docs/catalog-final.ts#L170) |

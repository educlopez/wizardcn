# Overlays and feedback

## Overlays

```text
Is the user being asked to confirm a risky action?
├─ Yes → SpellworkAlertDialog with a specific actionLabel and onConfirm
└─ No
   ├─ Blocking, centered task → SpellworkDialog
   ├─ Blocking, side/bottom interaction → SpellworkDrawer / SpellworkSheet
   ├─ Local editable content, nonmodal → SpellworkPopover
   ├─ List of actions → SpellworkDropdownMenu
   └─ Short explanatory text, no interactive children → SpellworkTooltip
```

[Dialog](../../registry/default/spellwork-dialog/spellwork-dialog.tsx), [Drawer](../../registry/default/spellwork-drawer/spellwork-drawer.tsx) and [Sheet](../../registry/default/spellwork-sheet/spellwork-sheet.tsx) use the [shared panel](../../registry/default/spellwork-core/panel.tsx). By default `dismissOnOutside` is true, the labels are “Open”/“Close”, and side panels default to `"end"`. The supported sides are `"start"`, `"end"`, and `"bottom"`; use logical sides for RTL. Prefer a specific trigger label. Put persistent actions in `footerActions`, not at the bottom of scrollable body content. For a required decision with unsaved work, opt out of outside dismissal and keep an explicit exit.

```tsx
// Correct: an actual live settings dialog in folio-chapters.tsx.
<SpellworkDialog title="Archive settings" description={workspace || "Untitled workspace"} openLabel="Open settings" closeLabel="Done">
  <SpellworkSwitch checked={needsReview} onChange={(e) => setNeedsReview(e.currentTarget.checked)}>Require review</SpellworkSwitch>
</SpellworkDialog>
// Incorrect: a tooltip cannot host settings or focusable controls.
<SpellworkTooltip content={<SpellworkSwitch>Require review</SpellworkSwitch>}><button type="button">Settings</button></SpellworkTooltip>
```

## Alert, Badge and Toast

```text
What must remain visible?
├─ A message someone needs in context → SpellworkAlert
├─ A status next to an item → SpellworkBadge
├─ A transient result of an action → SpellworkToast
└─ No items yet → SpellworkEmpty; not a warning
```

[Alert](../../registry/default/spellwork-alert/spellwork-alert.tsx) tones are `info` (default), `success`, `warning` and `danger`. [Badge](../../registry/default/spellwork-badge/spellwork-badge.tsx) uses `neutral` (default), `success`, `warning` and `danger`. Nothing else exists. Use success only for a completed result, warning for a condition that needs attention and danger for a failure. Status must still be understandable from the words.

[Toast](../../registry/default/spellwork-toast/spellwork-toast.tsx) requires its provider; the provider’s default duration is 6500 ms. Type is `foreground` (default, in response to a user action) or `background` (passive update). Do not use a timeout for a validation error that someone still needs to fix.

```tsx
// Correct: status used in the live archive table in folio-chapters.tsx.
<SpellworkBadge tone={row.status === "Reviewed" ? "success" : "neutral"}>{row.status}</SpellworkBadge>
// Incorrect: "info" belongs to Alert, not Badge.
<SpellworkBadge tone="info">Draft</SpellworkBadge>
```

When motion is available, the distinct spell belongs to the event (success, failure, delivery). Preserve title, text, controls and state when motion is reduced.

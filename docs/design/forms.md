# Actions and forms

## Button

Use [SpellworkButton](../../registry/default/spellwork-button/spellwork-button.tsx) for actions and for destinations that need button styling. Use an ordinary link for inline navigation or a nav list. The public appearance props are `quiet` and `sigil`; there is no `variant` or `size` prop.

```text
Destination?
├─ Yes, inline or in navigation → link
├─ Yes, styled as a button → SpellworkButton href (as={Link} for Next.js)
└─ No → SpellworkButton; use type="submit" for form submission
    ├─ Only primary action in this view → default, quiet=false
    └─ Secondary action → quiet; sigil defaults to false when quiet
```

```tsx
// Correct: used in folio-gallery.tsx.
<SpellworkButton as={Link} href="/spellwork/docs">Explore components</SpellworkButton>
// Incorrect: loses native link semantics and invents a variant.
<SpellworkButton variant="primary" onClick={() => router.push("/spellwork/docs")}>Explore components</SpellworkButton>
```

Default HTML type is `button`; specify `type="submit"` only when the form handles the submission. Reserve one full-intensity action per view; repeated sparks dilute feedback.

## Text fields

```text
What is entering the form?
├─ One line → SpellworkInput
├─ Multiple lines → SpellworkTextarea
├─ Editable text with a prefix or suffix → SpellworkInputGroup
├─ Numeric verification code → SpellworkInputOtp (default length 6)
├─ Local file → SpellworkFileInput
└─ Native or composite control not covered above → SpellworkField
```

Use the [Input](../../registry/default/spellwork-input/spellwork-input.tsx) and [Textarea](../../registry/default/spellwork-textarea/spellwork-textarea.tsx) `label`, `hint` and `error` props. They carry the association and field state. Use [Field](../../registry/default/spellwork-field/spellwork-field.tsx) with its render binding only when composing a native or custom field; spreading the supplied binding connects the label, hint and error. Don't wrap a labeled Spellwork control in a second Field just to give it a border.

```tsx
// Correct: the actual controlled field in folio-chapters.tsx.
<SpellworkInput label="Workspace name" value={workspace} onChange={(e) => setWorkspace(e.currentTarget.value)} />
// Incorrect: a placeholder disappears and is not an accessible name.
<input placeholder="Workspace name" />
```

## Selectors

```text
What is selected?
├─ Date in a form → SpellworkDatePicker (name and optional defaultValue)
├─ Calendar visible as part of the screen → SpellworkCalendar
├─ One value with search → SpellworkCombobox (value / onValueChange)
├─ One non-searchable value → SpellworkSelect (name / defaultValue / onValueChange)
│  └─ Deliberate native OS picker → SpellworkNativeSelect
├─ One value with all choices visible → SpellworkRadioGroup
└─ Run a command, not pick a value → SpellworkDropdownMenu or SpellworkCommand
```

[SpellworkSelect](../../registry/default/spellwork-select/spellwork-select.tsx) is enhanced from a native select. Omit `disabled` to enable it (default); do not pass `value` as a controlled prop. [SpellworkCombobox](../../registry/default/spellwork-combobox/spellwork-combobox.tsx) holds the choice via `value` and has no `name` or native form submission contract; serialize its choice yourself when needed.

```tsx
// Correct: the filter from folio-chapters.tsx.
<SpellworkSelect label="Report status" name="report-status" options={statuses.map((label) => ({ label, value: label }))} defaultValue={statuses[0]} onValueChange={setStatus} />
// Incorrect: value is not part of this component's props.
<SpellworkSelect label="Report status" name="report-status" options={options} value={status} />
```

## Binary choices and continuous values

- [Switch](../../registry/default/spellwork-switch/spellwork-switch.tsx) is for an on/off setting, with a persistent label in `children`. [Checkbox](../../registry/default/spellwork-checkbox/spellwork-checkbox.tsx) is for selection or inclusion; several can be on together. Both take native `checked`/`defaultChecked` and `onChange`, not a design-system `variant`.
- Use [Toggle](../../registry/default/spellwork-toggle/spellwork-toggle.tsx) for a pressed toolbar action, not for remembering a form setting. Use [Slider](../../registry/default/spellwork-slider/spellwork-slider.tsx) for a bounded value, not a yes/no question. Give its value a unit when it has one.
- For a group of settings, put labeled switches inside a Card with the heading level the page needs. The switch's wrapping label is already the 44 px hit area; `className` targets its native input, not the label, so do not pass `sw-size` there. Model the initial value and persistence separately; the Switch does not save settings.

```tsx
// Correct: the weekly setting in folio-chapters.tsx.
<SpellworkSwitch checked={digest} onChange={(e) => setDigest(e.currentTarget.checked)}>Weekly digest</SpellworkSwitch>
// Incorrect: a button with no checked state is not a switch.
<SpellworkButton onClick={toggleDigest}>Weekly digest</SpellworkButton>
```

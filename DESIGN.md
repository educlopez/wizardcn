# Wizardcn design system

Wizardcn is a shadcn registry for working interfaces, not a set of decorated mockups. Paper is for reading, ink records state, and brass marks an action. The palette is night stone, aged brass and parchment, with cold blue light kept for focus and effects. Headings are engraved in Cinzel. Magic is an optional presentation layer: it never owns data, focus or the result of an action.

## Start here

1. Choose the closest existing component from the [registry inventory](docs/design/catalog.md). Use its real options, not variants borrowed from shadcn.
2. Read the relevant recipe: [actions and forms](docs/design/forms.md), [overlays and feedback](docs/design/overlays.md), or [navigation and data](docs/design/data.md).
3. Use the [semantic tokens](docs/design/tokens.md). New component styling uses roles, not hardcoded structural colors, private `--_sw-*` aliases or arbitrary hex and spacing utilities.
4. Verify keyboard interaction, reduced motion and a 320 px viewport. Start at the 40 px desktop default; reserve 32 px for explicitly dense toolbars. Use the utility's 44 px minimum for coarse pointers. Dense composite grids such as a calendar's day grid need to fit without horizontal page scroll; do not make every cell 44 px at the expense of that layout.

## Materials

Every control is made of six materials, lit by the same room: a leaded window to the left and candles to the right. Pick the material by what the part does.

| Material | Meaning | Used by |
| --- | --- | --- |
| Well | You write or choose here. Dark and recessed, with a brass lip. | Input, textarea, file input, select, combobox, date picker, OTP |
| Plate | You press it. Enamel set in brass; a held plate stays down and lit. | Button, toggle, active tab, current page |
| Wax | You decided it. | Checkbox, radio, selected option, chosen day |
| Glass | It is an amount. | Progress, slider, potion meter |
| Panel | It holds or opens. Night lacquer with a brass hairline. | Card, menu, popover, calendar, dialog |
| Parchment | You read it as a page. | Letter, map, folio tab, page sections |

On the site, each material also has its own sound, off until someone turns it on. The registry components stay silent unless a prop asks for sound.

Focus is candlelight, on every control. Red is wax, or an error with a message. Do not add a seventh material for one component.

## Reuse and scope

- **Use the live catalog for public examples.** Its routes come from [catalog.ts](app/spellwork/docs/catalog.ts) and its sibling catalogs; [registry.json](registry.json) is the source for installable names and files. Prop types in the linked implementation win if a note or example differs.
- **Do not copy the landing's art direction into an app.** Use registry controls for controls. Keep the landing’s choreography and effects outside library-wide style changes.
- **Do not use a raw button to imitate the registry.** Use `SpellworkButton` for actions and `SpellworkButton href` for button-styled navigation. Keep ordinary text navigation as a link. A native control inside `SpellworkField` is intentional when no component matches.
- **Use one full-intensity primary action per view or panel.** Use `quiet` on secondary buttons so their effects do not compete. No invented `variant` or `size` on `SpellworkButton`.
- **Do not use a glow as the only state signal.** Keep visible labels, focus, selected and invalid states when effects are off. Do not copy colors from one animation to another merely to unify the palette.
- **Safe fallbacks are part of the design.** Keep visible controls in the DOM, not only in canvas. Keep portalled overlays keyboard-accessible and dismissible as their component specifies.

## Sources

- [Foundations implementation](registry/default/spellwork-foundations/spellwork-foundations.css)
- [Shared control materials](registry/source/charm-materials.css) and [their finish](registry/source/charm-finish.css)
- [Catalog and live previews](app/spellwork/docs/catalog.ts)

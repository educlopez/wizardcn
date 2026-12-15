# Spellwork visual design pass

Scope: the reusable Spellwork registry and its documentation. The landing’s
layout and scroll choreography are outside this pass.

| Area | Finding | Evidence |
| --- | --- | --- |
| Token source | Partial | Foundations defines 28 root roles and scales; the four hand-authored charm CSS files still contain over 450 color literals, including intentional effect colors. Migrate recurring structural colors before touching bespoke effects. |
| Component guidance | Partial | The catalog covers the 68 Spellwork component entries and the Foundations page now explains the surface roles. The component review records motion intent, but there is no consistent, per-component “when not to use” format. |
| Style guardrails | Not verified | The pass did not probe forbidden restyling in a scratch implementation. |
| Drift check | Missing in the package scripts | Build, registry generation and TypeScript exist. None of those scripts checks UI token or component usage. An agent drift test was not run. |

## What changed

- Cards, alerts and empty states now read the Foundation’s paper, ink, surface
  and border roles, with built-in fallbacks for standalone registry installs.
- The ledger distinguishes unsorted, ascending and descending columns without a
  label-weight change. Numeric data, progress and code-entry slots use tabular
  digits.
- Sort buttons, calendar navigation and Copy reach 40 px high on desktop and
  44 px on coarse pointers. The table viewport and Copy button have their own
  visible keyboard outline.
- The live Foundations page shows the actual surface tokens and their purposes.

## Control materials

The installable core bundles the defaults from `public/spellwork/charm-materials.css`.
Override public variables on an ancestor of the controls (on the document root
for portalled menus):

- `--sw-control-surface`, `--sw-control-border`, `--sw-control-text` and
  `--sw-control-muted` set the common enclosure and text for fields and pickers.
- `--sw-menu-surface` and `--sw-menu-border` describe the raised menu.
  `--sw-menu-active`, `--sw-menu-active-text` and `--sw-menu-active-border`
  describe the currently highlighted option.
- `--sw-control-focus`, `--sw-field-focus` and `--sw-field-invalid` keep
  keyboard and validation states separate from the spell effects.

The gradients for particles, the ink trace, and the calendar's wash are not
shared structural tokens. Keep those local to their effects.

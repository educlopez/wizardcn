# Semantic tokens

Import `spellwork-foundations.css` and add `sw-foundation` to the styled section or application. The [live Foundations page](../../app/(site)/docs/foundations/page.tsx) shows the utilities. Standalone registry components carry core defaults; do not manually copy those defaults into a consumer.

## Surface and text roles

| Role | Default | Use |
| --- | --- | --- |
| `--sw-ink` | `#111c23` | Recess and base of the shared surface. |
| `--sw-surface` | `#1a2730` | Raised card, panel or component body. |
| `--sw-paper` | `#ffe8ce` | Primary text on dark material. |
| `--sw-muted` | `#b6c3ca` | Supporting text, not the disabled-state mechanism. |
| `--sw-border` | `#5e7481` | Separating two structural surfaces. |
| `--sw-brass` | `#f0bf88` | Action marks, not paragraphs. |
| `--sw-focus` | `#ffd393` | General keyboard outline, not the hover treatment. |
| `--sw-scroll-thumb` | `#758a96` | Shared thin scrollbar treatment on opted-in surfaces. |

```text
Background?
├─ Editable control → --sw-control-surface
├─ Open choice/action list → --sw-menu-surface
├─ Raised content card → --sw-surface
└─ Recess or panel base → --sw-ink
Text?
├─ Field value or placeholder → --sw-control-text / --sw-control-muted
├─ Active menu option → --sw-menu-active-text
├─ Supporting prose → --sw-muted
└─ Primary prose → --sw-paper
```

## Control and menu overrides

These are public override names, read by [the core material aliases](../../public/spellwork/charm-materials.css). Set them above the component; use the document root when a menu portals outside that ancestor. Do not consume the private `--_sw-*` aliases in app CSS.

| Role | Default in core | Use |
| --- | --- | --- |
| `--sw-control-text` | `#ffedcf` | Field and picker text. |
| `--sw-control-muted` | `#a8b2b7` | Placeholder text, never the input's only label. |
| `--sw-control-border` | `#a9814d` | Resting field and select border. |
| `--sw-control-surface` | `linear-gradient(180deg, #080f14, #101b23 45%, #15232c)` | Common field well. |
| `--sw-control-recess` | `#131e24` | Native options. |
| `--sw-control-inset` | `#26394a` | File input inset action. |
| `--sw-control-focus` | `#ffdcab` | Picker keyboard outline. |
| `--sw-control-accent` | `#f0c284` | Static picker glyphs and menu state mark. |
| `--sw-field-focus` | `#ffe1ad` | Field keyboard edge. |
| `--sw-field-invalid` | `#ffa5a1` | Invalid field edge and error text. |
| `--sw-menu-surface` | `linear-gradient(160deg, #1d2e39, #101b23 70%)` | Open menu and options list. |
| `--sw-menu-border` | `#a9814d` | Raised menu outline. |
| `--sw-menu-active` | `#25394a` | Highlighted option background. |
| `--sw-menu-active-text` | `#ffe7c0` | Highlighted option text. |
| `--sw-menu-active-border` | `#7a909d` | Highlighted or open menu edge. |

Use the [Foundations plate](../../app/(site)/docs/foundations/system.module.css) as the example: it reads `var(--sw-surface)`, `var(--sw-border)` and `var(--sw-paper)`. Do not paste the values above into a new selector. New gradients for particles, the ink trace and the date picker’s wash belong beside the effect, not in this role list.

## Size, space and typography

- Use `sw-size` with `data-size="sm"` (32 px), `"md"` (40 px, default) or `"lg"` (48 px). Coarse-pointer minimum: 44 px; the large control stays at 48 px. These are Foundation utilities, not props on `SpellworkButton`.
- Use `--sw-space-1`, `-2`, `-3`, `-4`, `-6`, `-8`: respectively 4, 8, 12, 16, 24 and 32 px at the default root size.
- Use `--sw-font-display` (Georgia stack) for headings, `--sw-font-body` (system sans) for controls and prose, and `--sw-font-code` (platform monospace) for commands or key labels. Do not substitute the landing-only font.
- `sw-text` styles body (1rem) by default. It also exposes `caption` (.8125rem), fluid `lead`, `title`, and `display`. Use `--sw-line-prose` (1.55) and `--sw-line-heading` (1.13). Use `sw-measure` for prose width and tabular digits for quantities that change.
- See the [live size and type examples](../../app/(site)/docs/foundations/page.tsx); wrapper CSS, not HTML heading level, sets the visual scale.

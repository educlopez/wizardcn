# Semantic tokens

Import `spellwork-foundations.css` and add `sw-foundation` to the styled section or application. The [live Foundations page](../../app/spellwork/docs/system/page.tsx) shows the utilities. Standalone registry components carry core defaults; do not manually copy those defaults into a consumer.

## Surface and text roles

| Role | Default | Use |
| --- | --- | --- |
| `--sw-ink` | `#1d1728` | Recess and base of the shared surface. |
| `--sw-surface` | `#2b2034` | Raised card, panel or component body. |
| `--sw-paper` | `#ffe8ce` | Primary text on dark material. |
| `--sw-muted` | `#d3b8c2` | Supporting text, not the disabled-state mechanism. |
| `--sw-border` | `#8d6178` | Separating two structural surfaces. |
| `--sw-brass` | `#f0bf88` | Action marks, not paragraphs. |
| `--sw-focus` | `#ffd393` | General keyboard outline, not the hover treatment. |
| `--sw-scroll-thumb` | `#a27890` | Shared thin scrollbar treatment on opted-in surfaces. |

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
| `--sw-control-muted` | `#baaab9` | Placeholder text, never the input's only label. |
| `--sw-control-border` | `#b78a85` | Resting field and select border. |
| `--sw-control-surface` | `linear-gradient(180deg, #141626, #1a1e32)` | Common field well. |
| `--sw-control-recess` | `#171b2b` | Native options. |
| `--sw-control-inset` | `#354369` | File input inset action. |
| `--sw-control-focus` | `#ffdcab` | Picker keyboard outline. |
| `--sw-control-accent` | `#f6bf94` | Static picker glyphs and menu state mark. |
| `--sw-field-focus` | `#ffe1ad` | Field keyboard edge. |
| `--sw-field-invalid` | `#ffa5a1` | Invalid field edge and error text. |
| `--sw-menu-surface` | `linear-gradient(155deg, #302139, #1d1b32)` | Open menu and options list. |
| `--sw-menu-border` | `#c99789` | Raised menu outline. |
| `--sw-menu-active` | `#4b3149` | Highlighted option background. |
| `--sw-menu-active-text` | `#ffe7c0` | Highlighted option text. |
| `--sw-menu-active-border` | `#ac7d8f` | Highlighted or open menu edge. |

Use the [Foundations plate](../../app/spellwork/docs/system/system.module.css) as the example: it reads `var(--sw-surface)`, `var(--sw-border)` and `var(--sw-paper)`. Do not paste the values above into a new selector. New gradients for particles, the ink trace and the date picker’s wash belong beside the effect, not in this role list.

## Size, space and typography

- Use `sw-size` with `data-size="sm"` (32 px), `"md"` (40 px, default) or `"lg"` (48 px). Coarse-pointer minimum: 44 px; the large control stays at 48 px. These are Foundation utilities, not props on `SpellworkButton`.
- Use `--sw-space-1`, `-2`, `-3`, `-4`, `-6`, `-8`: respectively 4, 8, 12, 16, 24 and 32 px at the default root size.
- Use `--sw-font-display` (Georgia stack) for headings, `--sw-font-body` (system sans) for controls and prose, and `--sw-font-code` (platform monospace) for commands or key labels. Do not substitute the landing-only font.
- `sw-text` styles body (1rem) by default. It also exposes `caption` (.8125rem), fluid `lead`, `title`, and `display`. Use `--sw-line-prose` (1.55) and `--sw-line-heading` (1.13). Use `sw-measure` for prose width and tabular digits for quantities that change.
- See the [live size and type examples](../../app/spellwork/docs/system/page.tsx); wrapper CSS, not HTML heading level, sets the visual scale.

# Wizardcn

A [shadcn](https://ui.shadcn.com) registry of React components made of wax, ink, brass and glass.

[wizardcn.educalvolopez.com](https://wizardcn.educalvolopez.com)

- **Signature pieces:** a sealed letter, an owl that delivers it, a map that unfolds and potions that pour.
- **Familiars:** seven small animals that act out what an agent is doing.
- **Everyday controls:** buttons, forms, menus, tables, charts and blocks in the same six materials.

The scenes are drawn in WebGL 2 without extra packages. They stop when nothing moves, respect reduced motion, and have drawn versions for browsers without WebGL 2.

## Install

In a React and TypeScript project set up for shadcn:

```sh
npx shadcn@latest add https://wizardcn.educalvolopez.com/r/potion-meter.json
```

```tsx
import { PotionMeter } from "@/components/wizardcn/potion-meter/potion-meter";

<PotionMeter label="Storage used" value={64} tone="moonwater" />;
```

Or register the short name once per project:

```sh
npx shadcn@latest registry add "@wizardcn=https://wizardcn.educalvolopez.com/r/{name}.json"
npx shadcn@latest add @wizardcn/sealed-letter
```

Each component has a page with a live preview, usage and source in the [catalog](https://wizardcn.educalvolopez.com/spellwork/docs). The components keep your shadcn theme: their variables start with `--wz-` and `--sw-`.

## Skills for coding agents

```sh
npx skills add wizardcn.educalvolopez.com
npx skills update
```

## Development

Requires Node.js 22+ and pnpm.

```sh
pnpm install
pnpm dev
```

| Path | Contents |
| --- | --- |
| `registry.json` | Every installable item |
| `registry/default/` | Component source |
| `registry/source/` | Shared styles and engines, bundled by `scripts/build-spellwork-core.mjs` |
| `app/spellwork/docs/` | Catalog entries and previews |
| `.agents/skills/` | Skills served by the site |

To add a component, declare it in `registry.json`, add its usage to `app/spellwork/docs/catalog.ts` and its preview to `app/spellwork/docs/preview.tsx`, then run `node scripts/document-spellwork-catalog.mjs`. `pnpm registry:build` writes the registry to `public/r/`.

Read [DESIGN.md](DESIGN.md) before designing something new. Set `SITE_URL` to the public address when you deploy it (see `.env.example`).

## License

[MIT](LICENSE). Bundled fonts keep the SIL Open Font License, and the demo portraits keep the terms in their [credits](public/spellwork/portraits/credits.txt).

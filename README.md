# WizardCN

A shadcn registry of React components made of wax, ink, brass and paper. Four signature pieces carry the idea (Sealed Letter, Owl Post, Ink Map and Potion Meter), and the everyday controls share the same materials.

## Development

Requires Node.js 22+ and pnpm. The demo, install example and registry links are on the home page.

```sh
pnpm install
pnpm dev
```

Open `http://localhost:3000`. The catalog is at `/spellwork/docs`; each component has its own page with a live preview, usage, source and install command. Both `pnpm dev` and `pnpm build` generate the static shadcn registry under `public/r/`. Run `pnpm registry:build` after editing a registry component if the dev server is already running.

To add a component, declare it in `registry.json`, add its usage to `app/spellwork/docs/catalog.ts` and its preview to `app/spellwork/docs/preview.tsx`. Then run `node scripts/document-spellwork-catalog.mjs`. The home page index, sidebar, search and spellbook read that catalog. The old `/components` addresses redirect to it.

## Spellwork

Read [DESIGN.md](DESIGN.md) before composing new UI. It links to the current component inventory, token roles and decisions for choosing between controls.

The Spellwork edition lives at `/spellwork/docs`. Use **Cmd+K** or **Ctrl+K** to jump to components, foundations and patterns.

- `/spellwork/docs/coverage` tracks the 66 shadcn equivalents separately from Spellwork originals.
- `/spellwork/docs/system` documents the separately installable `spellwork-foundations`: shared hover, scrollbar, size, spacing and typography utilities.
- `/spellwork/blocks` stacks installable blocks with isolated responsive previews and source files.
- `/spellwork/charts` shows installable area, bar, line, pie, radar, radial and tooltip examples.
- The Effects category in `/spellwork/docs` has installable Veil Transition, Border Beam, Voice Relay, and Agent Familiar components, each with its own preview and source.
- See the [component-by-component motion review](docs/spellwork-catalog-review.md) before adding another effect to a routine interaction.

## Install a component

Run this from a React + TypeScript shadcn project with CSS Modules. Replace the origin with the one running WizardCN:

```sh
npx shadcn@latest add http://localhost:3000/r/potion-meter.json
```

```tsx
import { PotionMeter } from "@/components/wizardcn/potion-meter/potion-meter";

<PotionMeter label="Storage used" value={64} tone="moonwater" />;
```

`PotionMeter` takes `value`, `max`, `format` and one of four tones: `moonwater`, `ember`, `verdant` or `amethyst`. It exposes a native meter role. The potion is simulated in WebGL 2 with one shared context, moves when the value or the pointer moves it, and stops drawing once it settles. Reduced motion shows it still, and a drawn flask covers browsers without WebGL 2.

`OwlPost` wraps Sealed Letter in a delivery. Mount it once per letter and change its `key` to send the owl again. Set `animateDelivery={false}` to show the letter already on the page.

The letter and the owl are drawn in WebGL 2 and stop once they settle. The wax cracks where it is pressed. Keyboard use and reduced motion skip to the open letter, and drawn versions cover browsers without WebGL 2.

The signature pieces also install `tokens.css`, scoped to `--wz-*` variables, with an offline Latin subset of [Cinzel Variable](https://fontsource.org/fonts/cinzel/about) and its SIL Open Font License. They do not change your shadcn theme. Set `data-wizardcn-theme="parchment"` for a light subtree.

## Install Sealed Letter

From a React + TypeScript project with a shadcn configuration and CSS Modules, run:

```sh
npx shadcn@latest add http://localhost:3000/r/sealed-letter.json
```

Use the registry origin if it is hosted elsewhere. Or add its namespace to your `components.json`:

```json
{
  "registries": {
    "@wizardcn": "http://localhost:3000/r/{name}.json"
  }
}
```

Then run `npx shadcn@latest add @wizardcn/sealed-letter`.

```tsx
import { SealedLetter } from "@/components/sealed-letter/sealed-letter";

export function Invitation() {
  return (
    <SealedLetter>
      <h2>Join the editorial workspace</h2>
      <p>Your team has invited you to The Scriptorium.</p>
      <a href="/invite">Review invitation</a>
    </SealedLetter>
  );
}
```

- The seal is a native button. Opening reveals your children without performing any application action.
- `defaultOpen` is for initial visibility. Use `open` and `onOpenChange` for app-controlled visibility and to reseal it.
- `openLabel` localizes the seal's accessible label. `sound` defaults to false; enable it only after the visitor opts in. Keyboard activation and reduced-motion preferences use a shortened presentation.
- Pass `className` and standard div props to the root. Supported CSS custom properties are listed in the component stylesheet.
- The registry installs four files under the consumer's configured components directory. SVG assets are inline and CSS is scoped; there are no extra runtime packages, downloads or changes to global styles.

## Install Ink Map

```sh
npx shadcn@latest add http://localhost:3000/r/ink-map.json
```

Provide real destination URLs and SVG routes; the same links are available in List view.

## Deploy and share

Set `SITE_URL` to your public HTTPS origin in the build environment or in `.env.local` (see `.env.example`). A Vercel project can also use its supplied production hostname. Otherwise development uses `http://localhost:3000`.

`pnpm build` creates the production app and registry. The rendered metadata uses the static PNG first, offers the GIF as an alternate Open Graph image, exposes the MP4 as `og:video`, and uses a PNG poster for Twitter cards. A sharing platform may still choose the static image. The approved assets and source pipeline are in `public/social/` and `social/`.

The standalone prototype in `prototype/` remains as the artwork reference for reproducing the social cards. The website itself imports the installable registry component directly.

## Application blocks

Browse the blocks catalog at `/spellwork/blocks` or open `/spellwork/blocks/dashboard-01` for the current dashboard preview, source and installation command.

## License

[MIT](LICENSE). The bundled fonts keep their SIL Open Font License. Portrait photos keep the terms listed in their [credits](public/spellwork/portraits/credits.txt).

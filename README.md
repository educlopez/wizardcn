# WizardCN

Installable React components for real products, with the texture of wax, ink, and paper. The catalog includes Button, Input, Card, Alert, Dialog, Tabs, Sealed Letter, and Ink Map, with shared WizardCN tokens.

## Development

Requires Node.js 22+ and pnpm. The demo, install example and registry links are on the home page.

```sh
pnpm install
pnpm dev
```

Open `http://localhost:3000`. The catalog is at `/components`; each component has its own `/components/<name>` page with a live demo, variants, copyable code, and its own install command. Both `pnpm dev` and `pnpm build` generate the static shadcn registry under `public/r/`. Run `pnpm registry:build` after editing a registry component if the dev server is already running.

To add a catalog entry, declare the component and its files in `registry.json`, add the usage and category to `app/library-data.ts`, and supply its demos in `app/components/component-demos.tsx`. The homepage cards, sidebar and generated routes use that shared index.

## Spellwork

The Spellwork edition lives at `/spellwork/docs`. Use **Cmd+K** or **Ctrl+K** to jump to components, foundations and patterns.

- `/spellwork/docs/coverage` tracks the 66 shadcn equivalents separately from Spellwork originals.
- `/spellwork/docs/system` documents the separately installable `spellwork-foundations`: shared hover, scrollbar, size, spacing and typography utilities.
- `/spellwork/blocks` stacks installable blocks with isolated responsive previews and source files.
- `/spellwork/charts` shows installable area, bar, line, pie, radar, radial and tooltip examples.
- The Effects category in `/spellwork/docs` has installable Veil Transition, Border Beam, Voice Relay, and Agent Familiar components, each with its own preview and source.
- See the [component-by-component motion review](docs/spellwork-catalog-review.md) before adding another effect to a routine interaction.

## Install the foundations

Run this from a React + TypeScript shadcn project with CSS Modules. Replace the origin with the one running WizardCN:

```sh
npx shadcn@latest add http://localhost:3000/r/button.json http://localhost:3000/r/input.json http://localhost:3000/r/card.json
```

Each item can also be installed independently. The CLI installs the same shared `tokens.css` automatically, scoped to WizardCN’s `--wz-*` variables. No dependencies or changes to your global shadcn theme are required. If you want only the variables, install `/r/tokens.json` and import the generated `tokens.css` explicitly. It includes an offline Latin subset of [Cinzel Variable](https://fontsource.org/fonts/cinzel/about) for display type, with its SIL Open Font License in the same installed folder. Body and form text keep system fonts.

| Item | Variants | API and states |
| --- | --- | --- |
| Button | `primary`, `secondary`, `outline`, `ghost`, `destructive`; `sm`, `md`, `lg` | Native `button`, defaults to `type="button"`; `loading` sets native disabled and `aria-busy`. Use `ButtonLink` for navigation. |
| Input | `outline`, `filled`; `compact`, `comfortable` | Native input props and ref. Pair a visible label with `id`, hints or errors with `aria-describedby`, and validation with `aria-invalid`. `disabled` and `readOnly` have distinct styles. |
| Card | `default`, `outline`, `featured`; `compact`, `comfortable` | Compose `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` and `CardFooter`. The container is not interactive; use a link or button inside. |

New primitives install under `components/wizardcn/` (or the equivalent alias in your consumer's shadcn config). For example:

```tsx
import { Button } from "@/components/wizardcn/button/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/wizardcn/card/card";
import { Input } from "@/components/wizardcn/input/input";

export function WorkspaceForm() {
  return (
    <Card data-wizardcn-theme="midnight">
      <CardHeader><CardTitle as="h2">Request access</CardTitle></CardHeader>
      <CardContent>
        <form action="/request-access" method="post">
          <label htmlFor="email">Work email</label>
          <Input id="email" name="email" type="email" autoComplete="email" required />
          <Button type="submit">Request access</Button>
        </form>
      </CardContent>
    </Card>
  );
}
```

Midnight is the default: blue stone, aged brass and cold-blue focus. Set `data-wizardcn-theme="parchment"` for a warm light subtree, or `"midnight"` to nest a dark surface. The earlier `"candlelight"` selector is accepted as an alias for Midnight. The token file separates palette primitives from semantic roles for canvas, surface, ink, actions, focus, validation and disabled controls; spacing, radii, typography and density are shared across themes. Override semantic `--wz-*` variables on a wrapper for your own palette.

## Feedback and navigation

```sh
npx shadcn@latest add http://localhost:3000/r/alert.json http://localhost:3000/r/dialog.json http://localhost:3000/r/tabs.json
```

Each can be installed separately. Alert has no additional runtime dependency; choose a tone and opt into a live announcement only when intended. Dialog and Tabs use Radix for focus and keyboard behavior, and only their registry items pull the corresponding package. The component pages include usage, variants and source.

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

## Scriptorium templates

Browse the two demos at `/templates`. Install the dashboard or the companion landing in a configured shadcn project:

```sh
npx shadcn@latest add http://localhost:3425/r/dispatch-dashboard.json
npx shadcn@latest add http://localhost:3425/r/dispatch-landing.json
```

Mount `DispatchDashboard` and `DispatchLanding` from the installed WizardCN component folders. Pass your own `home`, `landing`, `archive` or `dashboard` URLs as appropriate. These are demo templates, not an authenticated or multi-user reporting backend. The inbox stores report text and read status in this browser's localStorage. Replace this with a per-account service for production. An arrival never marks a report read: opening its seal or explicitly reading it in plain mode does.

The catalog also documents Sidebar, Navbar, Form Controls, Filters, Table, Data Table, Charts and Marketing Sections as separate installable items.

---
name: spellwork-design-system
description: >-
  Build screens with Wizardcn, a shadcn registry of components made of wax, ink, brass and glass. Use when installing a Wizardcn component, block or chart, or when deciding which control, material or motion a screen needs.
version: "0.3.0"
metadata:
  category: Design systems
  summary: Compose Wizardcn screens from installed components and six materials.
  author: Eduardo Calvo
---

Use this workflow for screens built with Wizardcn. It does not restyle your shadcn theme, and it does not invent product actions.

1. Find the mechanic in the request or the product spec. Look for a component, block or chart that already does that job in the catalog at `https://wizardcn.educalvolopez.com/spellwork/docs`. Ask when a product rule has no source.
2. Install only what you need with `npx shadcn@latest add "https://wizardcn.educalvolopez.com/r/<item>.json"`. Files land in `components/wizardcn/`, except Sealed Letter, which lands in `components/sealed-letter/`. Read the new files before importing them.
3. Choose the material by what the part does:
   - **Well**, dark with a brass lip: you write or choose here.
   - **Plate**, enamel set in brass: you press it. A held plate stays down and lit.
   - **Wax**: you decided it. Checkbox, radio, selected option, chosen day.
   - **Glass**: it is an amount. Slider, progress, potion.
   - **Panel**, night lacquer with a brass hairline: it holds or opens.
   - **Parchment**: you read it as a page.
4. Keep one full primary button per view or panel. Use `quiet` on the others.
5. Place a signature piece only where it carries the moment, and only once per page. Sealed Letter opens something, Owl Post delivers it, Ink Map leads somewhere, Potion Meter shows an amount, and a Familiar shows what an agent is doing.
6. Keep tables, inputs and menus calm. People use them a hundred times a day.
7. Keep text, focus and actions in the DOM. The state must update at once and read well with reduced motion, a screen reader and a keyboard.
8. Check the screen on desktop and mobile widths, with the keyboard and with reduced motion. Run the type check of your project.

`InkMap` unfolds once on sight. To drive it yourself, for example with scroll, pass `opening`: it receives a setter from 0 to 1 and returns its cleanup. `bare` leaves out the title bar and the list.

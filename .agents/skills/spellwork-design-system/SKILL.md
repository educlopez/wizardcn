---
name: spellwork-design-system
description: >-
  Compose Spellwork components, blocks and charts. Use when building a WizardCN screen, installing a Spellwork registry item, or deciding how an interaction should look, move or be documented.
version: "0.2.0"
metadata:
  category: Design systems
  summary: Compose Spellwork surfaces with verified primitives.
  author: Eduardo Calvo
---

Use this workflow for Spellwork UI. It is not a new theme or a generator for fake product actions.

1. Find the actual mechanic in the user request or product spec. Use the existing component, block, or chart for that job. Ask when a product rule has no source. Verify the match in the local catalog and `registry.json`.
2. Install only the required items with `npx shadcn@latest add "<registry-origin>/r/<item>.json"`. Use the real origin and inspect the new files and dependencies. Install and import Spellwork Foundations at a container boundary when using its hover, type or size utilities.
3. For scrolling surfaces use `sw-scrollbar`. Use `useSpellworkScroll` with `sw-scroll-edges` and `data-sw-axis` for overflow cues. Keep native scroll physics, direction and keyboard navigation. Reserve document-level scrolling for the document.
4. Compose with semantic labels, real actions and one primary button, not decorative substitutes. In the docs, reuse the registry components for real controls (for example Command, Kbd, Tabs and Code Block). See `docs/spellwork-catalog-review.md` before choosing an effect: metal answers, paper reveals, ink records, light is for deliberate actions.
5. Keep effects optional and decorative. The state must update immediately and be readable with reduced motion, screen reader and keyboard. If using HTML-in-Canvas, keep all actions, text and focus in the DOM.
6. Verify behavior at desktop and mobile widths, keyboard focus and reduced motion. Run `pnpm typecheck`, `pnpm registry:build` and install the new item in an isolated shadcn project if you changed its registry definition.

Do not deploy, commit, push or edit an external service without explicit instruction.

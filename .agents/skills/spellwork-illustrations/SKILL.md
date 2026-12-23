---
name: spellwork-illustrations
description: >-
  Create art that belongs with Wizardcn: portraits, empty states, marks and lit objects. Use when adding a portrait, drawing an empty state, or preparing a vector or a WebGL piece for a Wizardcn screen.
version: "0.2.0"
metadata:
  category: Design systems
  summary: Make art share the light, colours and restraint of Wizardcn.
  author: Eduardo Calvo
---

Use this workflow for art next to Wizardcn components. Art never replaces a label or an action.

1. Decide what the art identifies at its real display size: a portrait for a person, a quiet scene for empty content, a simple vector for a mark. Skip images that only add texture to dense data.
2. Light everything from the same room: a leaded window at the upper left, cold and soft, and candles at the right, low and warm. Shadows fall down and to the right.
3. Use the palette of the materials: night blue, brass, parchment, oxblood wax and moonwater blue. No purple and no neon.
4. For portraits, make original people with coherent light. Tell them apart by clothing and setting, never by the likeness of an actor or a copied crest. Check the crop at 26 px and 50 px, and export a square WebP with its dimensions.
5. For marks, use few clean shapes and open negative space. Remove metadata, external references and embedded rasters from the SVG. Check it on dark and light at 16 px, 32 px and hero size.
6. For empty states, let the figure answer the pointer a little and leave the text and the action still. On touch and with reduced motion it must read as a finished picture.
7. For WebGL pieces, draw only while something moves and the piece is on screen, and provide a drawn version for browsers without WebGL 2.
8. Write alternative text when the image informs, and leave it empty when it decorates. The page must not depend on the service that made the image.

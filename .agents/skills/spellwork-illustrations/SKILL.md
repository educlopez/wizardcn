---
name: spellwork-illustrations
description: >-
  Create art for Spellwork portraits, empty states and brand details. Use when adding a wizard avatar, designing a responsive vignette, or preparing an interactive vector for the site.
version: "0.1.0"
metadata:
  category: Design systems
  summary: Make art serve a Spellwork state, surface or identity.
  author: Eduardo Calvo
---

Use this workflow for Spellwork art. It is not a way to replace interface labels or actions with imagery.

1. Decide what the art identifies at its actual display size. Use portraits to identify people, a quiet vignette for empty content, and a simple vector for a brand mark. Skip images that only add texture to dense data.
2. For portraits, use Magnific to generate original cinematic photos with coherent lighting. Differentiate the four academy palettes by wardrobe, not by using real actor likenesses or copied crests. Verify the face crop at 26 px and 50 px. Export square WebP with dimensions.
3. For marks, request a vector with few clean shapes and open negative space. Inspect the SVG, remove metadata, external references, raster embeds and unwanted backgrounds. Verify the mark on dark and light backgrounds at 20 px, 32 px and hero size.
4. For empty states follow the Pharo vignette principle: a short introduction, then small cursor response inside the figure. The pointer can move the art, never the text or action. On touch or reduced motion the illustration still reads as a complete still. Test the illustration next to the real empty-state text.
5. Inspect assets before saving them in `public/spellwork/art`. Add meaningful alt text when the image conveys information and empty alt text for decorative art. Verify assets resolve without reaching the generation service in production.

Do not publish artwork, copy another project's client assets, or spend beyond the agreed budget.

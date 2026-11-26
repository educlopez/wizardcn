# WizardCN link previews

The 1200 × 630 composition uses the original mark, parchment, wax SVG and instrument drawing from `prototype/index.html`. The static card and the video poster use the same frame at 1.6 s, when the pieces of wax are suspended. The 5.4 s loop is silent and does not rely on the prototype audio.

| File in `public/social/` | Purpose |
| --- | --- |
| `og-image.png` | Static Open Graph image |
| `og-animated.gif` | Looped animated image |
| `og-animated.mp4` | H.264 video for surfaces that render video previews |
| `og-animated-poster.png` | Still fallback and poster |

## Render

Requires Python 3, Node.js with Playwright Core, system Google Chrome, and FFmpeg. ImageMagick and gifsicle are used only if the original exports exceed their size budgets. To use an existing Playwright Core install, set `WIZARDCN_PLAYWRIGHT` to its module directory.

```sh
python3 social/build.py
```

The renderer reuses one tab, takes deterministic frames, checks that the first and last source frames match, and closes Chrome. Build intermediates are temporary.

## Publish later

The site serves the assets under `/social/`. The metadata uses the PNG as its primary image, the GIF as an alternative, the MP4 as `og:video` and the PNG poster for Twitter cards. Set the public `SITE_URL` before building, then verify the absolute URLs and robots rules on the deployed site.

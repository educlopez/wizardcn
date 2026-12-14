# Spellwork — enchanted controls study

Independent from the existing registry, tokens and templates. This is a working motion study, not a component release.

## Standalone button study

Open `/spellwork/button.html` for the same button on a landing, in a compact form and over light paper. The face compresses on press, briefly catches light on activation and rebounds. Two traces walk its perimeter in opposite directions and spill small drawn fragments from the corners. The action stays synchronous; the animation is not the action.

The portable pieces are `charm-button.css`, `charm-button.js` and the native button markup inside `[data-charm]`. Call `mountCharm(root)` to enhance it and the returned function on unmount. An optional `onImpact` hook connects sound; styling, sound and action handlers are separate. The default motion does not use a fixed full-screen layer. The compact example uses `data-intensity="quiet"`.

The SFX is a local synthesized draft (filtered noise for the release, damped partials for the chime), silent by default. A future ElevenLabs Foley brief: dry mechanical snap under a 100 ms air release; a short glass harmonic with no voice, bed or reverb; isolated dry take. Reserve Magnific for painted plates or sequential drawings if the vectors cannot deliver that look, not for audio.

## What each reference changed

| Reference | Rule used here |
|---|---|
| [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx/tree/main/making-of) | Rest, anticipation, hit, follow-through and settle are different poses. Expecto Patronum draws a charge, a ribbon and then a recognizable stag; the origin is the moving wand tip, not the button position. |
| [Rubber Hose UI](https://github.com/finktheartist/rubber-hose-ui) | Draw articulated pieces separately. The feather keeps its original silhouette while its body tilts and the shadow stays behind. |
| [Zen Sand UI](https://github.com/finktheartist/zen-sand-ui) | The material reports the value: changing a slider changes the emitted light, not just the number. |
| [Pinball UI](https://github.com/finktheartist/pinball-ui) | Keep the stationary artwork separate from the expensive moving parts. One canvas, active only while an effect is visible. |
| [Cutout](https://github.com/finktheartist/cutout) | Give each control its own physical role rather than putting the same burst on each press. |
| [Cockpit UI](https://github.com/finktheartist/cockpit-ui) | Labels and states remain legible without interpreting an illustration. |
| [Capsule Club UI](https://github.com/finktheartist/capsule-club-ui) | Present the controls as a cohesive collection, with the interaction in the foreground rather than an install screen. |

## Motion sheet

| Sample | Rest | Anticipation | Hit | Follow-through / settle |
|---|---|---|---|---|
| Button | Wand tilted toward the plate | Tip gathers light as the shaft draws back | Flick, ribbon from the tip and split shock rings | A silver stag resolves from the light and dissipates |
| Switch | Quill lies over its engraved stand | Native control changes state immediately | An orbit curls upward or downward | Feather comes to rest in its new position; shadow stays on the stand |
| Slider | Prism at its current intensity | No charge-up or blocking motion | Light responds at every step | Ribbons decay while the value and light stay put |

The button, checkbox switch and slider are native HTML. The shared canvas is ornamental and not HTML-in-Canvas; the three controls do not depend on it. Reduced motion removes the transient effects and audio is opt-in. Artwork and synthesized tones are original. No film or series assets are used.

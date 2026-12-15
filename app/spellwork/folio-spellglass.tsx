"use client";

import { useId, useState } from "react";
import { SpellworkSlider } from "@/registry/default/spellwork-slider/spellwork-slider";
import { SpellworkToggleGroup } from "@/registry/default/spellwork-toggle-group/spellwork-toggle-group";
import { FolioLine } from "./folio-gallery";
import { useFolioMotion } from "./folio-motion";
import s from "./folio-spellglass.module.css";

const modes = [
	{ value: "off", label: "Off", note: "The engraving without refraction." },
	{ value: "prism", label: "Prism", note: "Separates the violet and gold edges." },
	{ value: "bend", label: "Bend", note: "Warps the engraving inside the glass." },
	{ value: "flare", label: "Flare", note: "Casts a warm glow through the glass." },
];

function LensPreview({ mode, amount }: { mode: string; amount: number }) {
	const id = useId();
	const engraving = `${id}-engraving`;
	const warp = `${id}-warp`;
	const flare = `${id}-flare`;
	const glass = `${id}-glass`;
	const shift = amount * .17;
	return (
		<svg className={s.lens} viewBox="0 0 400 400" fill="none" aria-hidden="true">
			<defs>
				<g id={engraving} stroke="currentColor">
					<circle cx="200" cy="200" r="115" strokeWidth="1.5" />
					<circle cx="200" cy="200" r="104" strokeDasharray="1 5" />
					<circle cx="200" cy="200" r="92" strokeOpacity=".6" />
					<ellipse cx="200" cy="200" rx="43" ry="94" transform="rotate(58 200 200)" />
					<ellipse cx="200" cy="200" rx="43" ry="94" transform="rotate(-58 200 200)" />
					<path d="M200 86v228M86 200h228M120 120l160 160m0-160L120 280" strokeDasharray="3 7" opacity=".7" />
					<path d="M200 151q8 40 49 49-41 9-49 49-8-40-49-49 41-9 49-49Z" strokeWidth="1.7" />
					<circle cx="200" cy="200" r="9" />
				</g>
				<filter id={warp} x="-25%" y="-25%" width="150%" height="150%">
					<feTurbulence type="fractalNoise" baseFrequency=".014 .019" numOctaves="2" seed="12" result="glassNoise" />
					<feDisplacementMap in="SourceGraphic" in2="glassNoise" scale={amount * .63} xChannelSelector="R" yChannelSelector="G" />
				</filter>
				<radialGradient id={flare} cx=".38" cy=".42" r=".58">
					<stop stopColor="#ffde9e" stopOpacity=".93" />
					<stop offset=".43" stopColor="#c98673" stopOpacity=".52" />
					<stop offset="1" stopColor="#ad64a8" stopOpacity="0" />
				</radialGradient>
				<radialGradient id={glass} cx=".39" cy=".36">
					<stop stopColor="#39274c" />
					<stop offset="1" stopColor="#20172d" />
				</radialGradient>
			</defs>
			<circle cx="200" cy="200" r="149" fill={`url(#${glass})`} stroke="#a97e8f" strokeOpacity=".63" />
			<circle cx="200" cy="200" r="141" stroke="#f6c991" strokeDasharray="1 7" strokeOpacity=".48" />
			<path d="M200 19v25m0 312v25M19 200h25m312 0h25" stroke="#ae8295" strokeOpacity=".6" />
			{mode === "flare" && <circle className={s.flare} cx="200" cy="200" r="148" fill={`url(#${flare})`} opacity={amount / 100} />}
			{mode === "prism" && amount > 0 && (
				<g opacity={Math.min(1, amount / 40)}>
					<use className={s.echo} href={`#${engraving}`} style={{ transform: `translateX(${-shift}px)` }} color="#c0a1ff" />
					<use className={s.echo} href={`#${engraving}`} style={{ transform: `translateX(${shift}px)` }} color="#efac70" />
				</g>
			)}
			<use href={`#${engraving}`} color="#ffe7c0" filter={mode === "bend" && amount > 0 ? `url(#${warp})` : undefined} opacity={mode === "prism" && amount > 0 ? .61 : .89} />
		</svg>
	);
}

export function FolioSpellglass() {
	const [mode, setMode] = useState("prism");
	const [amount, setAmount] = useState(55);
	const { enabled } = useFolioMotion();
	const selected = modes.find((entry) => entry.value === mode) ?? modes[0];

	return (
		<section className={s.lab} id="spellglass" aria-labelledby="spellglass-heading" data-folio-surface="ink" data-motion={enabled ? "on" : "off"}>
			<div className={s.copy}>
				<p className={s.kicker}>THE SPELLGLASS / OPTIONAL EFFECTS</p>
				<h2 id="spellglass-heading" aria-label="Bend the light. Keep the UI."><FolioLine text="Bend the light." /><FolioLine text="Keep the UI." /></h2>
				<p className={s.lead}>Change the lens effect and its intensity to see what happens to the engraving.</p>
			</div>
			<fieldset className={s.controlDeck}>
				<legend>Lens controls</legend>
				<SpellworkToggleGroup label="Refraction mode" items={modes} value={[mode]} onValueChange={(next) => setMode(next[0] ?? "off")} />
				<SpellworkSlider label="Intensity" value={amount} onChange={(event) => setAmount(event.currentTarget.valueAsNumber)} format={(n) => `${n}%`} disabled={mode === "off"} />
			</fieldset>
			<figure className={s.preview} data-lens-mode={mode}>
				<LensPreview mode={mode} amount={amount} />
				<figcaption className={s.caption}>
					<span className={s.previewLabel}>Optical preview</span>
					<span>{selected.note}</span>
				</figcaption>
			</figure>
		</section>
	);
}

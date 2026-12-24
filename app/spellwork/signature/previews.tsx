"use client";
import { useEffect, useRef, useState } from "react";
import { InkMap } from "@/registry/default/ink-map/ink-map";
import { OwlPost } from "@/registry/default/owl-post/owl-post";
import { PotionMeter } from "@/registry/default/potion-meter/potion-meter";
import { SealedLetter } from "@/registry/default/sealed-letter/sealed-letter";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { SpellworkSlider } from "@/registry/default/spellwork-slider/spellwork-slider";
import { SpellworkSwitch } from "@/registry/default/spellwork-switch/spellwork-switch";
import { setSound, useSound } from "../sound/sound";
import { CloisterMap } from "./floor-plan";
import s from "./signature.module.css";

function LetterPreview() {
	const [open, setOpen] = useState(false);
	const sound = useSound();
	return (
		<div className={s.stack}>
			<SealedLetter className={s.letter} open={open} onOpenChange={setOpen} sound={sound}>
				<div className={s.message}>
					<h3>The Scriptorium</h3>
					<p>You’ve been invited to the editorial team’s workspace.</p>
				</div>
			</SealedLetter>
			<div className={s.row}>
				<SpellworkSwitch checked={sound} onChange={(e) => setSound(e.currentTarget.checked)}>Sound</SpellworkSwitch>
				<SpellworkButton quiet disabled={!open} onClick={() => setOpen(false)}>Seal it again</SpellworkButton>
			</div>
		</div>
	);
}

function OwlPreview() {
	const sound = useSound();
	const [dispatch, setDispatch] = useState(1);
	return (
		<div className={s.stack}>
			<OwlPost key={dispatch} sound={sound} className={s.owl} postmark={`North tower · No. ${dispatch}`}>
				<div className={s.message}>
					<h3>Your report has arrived</h3>
					<p>The latest observations are ready to read.</p>
				</div>
			</OwlPost>
			<SpellworkButton quiet onClick={() => setDispatch((n) => n + 1)}>Send another owl</SpellworkButton>
		</div>
	);
}

/** With pour, the flask starts almost empty and fills when it is first seen. */
export function PotionBench({ pour = false }: { pour?: boolean }) {
	const [used, setUsed] = useState(64);
	const bench = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const element = bench.current;
		if (!pour || !element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const sight = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return setUsed(6);
			setUsed(64);
			sight.disconnect();
		}, { threshold: 0.55 });
		sight.observe(element);
		return () => sight.disconnect();
	}, [pour]);
	return (
		<div className={s.stack} ref={bench}>
			<div className={s.shelf}>
				<PotionMeter label="Storage used" value={used} tone="moonwater" />
				<PotionMeter label="Credits left" value={100 - used} tone="ember" />
			</div>
			<div className={s.pour} data-sound="pour">
				<SpellworkSlider label="Pour" value={used} onChange={(e) => setUsed(Number(e.currentTarget.value))} format={(n) => `${n}%`} />
			</div>
		</div>
	);
}

export function SignaturePreview({ slug, compact }: { slug: "sealed-letter" | "owl-post" | "ink-map" | "potion-meter"; compact?: boolean }) {
	switch (slug) {
		case "sealed-letter": return <LetterPreview />;
		case "owl-post": return <OwlPreview />;
		case "potion-meter": return <PotionBench />;
		case "ink-map": return compact ? (
			<InkMap
				label="The archive"
				defaultView="list"
				destinations={[
					{ id: "letter", title: "Sealed Letter", href: "/spellwork/docs/sealed-letter", x: 210, y: 170 },
					{ id: "potion", title: "Potion Meter", href: "/spellwork/docs/potion-meter", x: 590, y: 320 },
				]}
			/>
		) : <div className={s.map}><CloisterMap /></div>;
	}
}

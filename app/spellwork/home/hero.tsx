"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { OwlPost } from "@/registry/default/owl-post/owl-post";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { Opening } from "./opening";
import { InstallCommand } from "./install-command";
import s from "./home.module.css";

export function Hero({ origin }: { origin: string }) {
	const [sound, setSound] = useState(false);
	const rest = useRef<HTMLDivElement>(null);
	// The owl waits until the emblem has come out of the clouds.
	const [ready, setReady] = useState(true);
	useLayoutEffect(() => { if (document.documentElement.hasAttribute("data-opening")) setReady(false); }, []);
	const arrive = useCallback(() => setReady(true), []);
	return (
		<section className={s.hero} aria-labelledby="hero-heading" data-folio-surface="ink">
			<div className={s.title}>
				<div className={s.rest} ref={rest} aria-hidden="true">
					<img src="/spellwork/art/wizardcn-emblem.webp" width="1201" height="701" alt="" />
				</div>
				<h1 id="hero-heading">UI components, under a spell.</h1>
			</div>
			{/* After the title: it measures the space kept for the emblem. */}
			<Opening rest={rest} onArrive={arrive} />
			{ready ? <OwlPost className={s.post} size="grand" sound={sound} openLabel="Break the seal and open your invitation">
				<div className={s.invitation}>
					<h2>You’re expected.</h2>
					<p>The library is open, and a map has been left out for you.</p>
					<SpellworkButton href="#unfolded">Unfold the map</SpellworkButton>
				</div>
			</OwlPost> : <div className={`${s.post} ${s.awaited}`} />}
			<div className={s.start}>
				<p>Sealed letters, living maps and potions that pour. Real React components you install with the shadcn CLI.</p>
				<InstallCommand origin={origin} item="sealed-letter" />
				<button type="button" className={s.sound} aria-pressed={sound} onClick={() => setSound(!sound)}>
					<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
						<path d="M3 8v4h3l4 3V5L6 8H3Z" />
						<path d={sound ? "M13 7a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10" : "m13 8 4 4m0-4-4 4"} />
					</svg>
					Wax sound
				</button>
			</div>
		</section>
	);
}

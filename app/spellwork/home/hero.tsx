"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { SealedLetter } from "@/registry/default/sealed-letter/sealed-letter";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { still } from "../scrub";
import { Opening } from "./opening";
import { InstallCommand } from "./install-command";
import s from "./hero.module.css";

/** A letter on a desk at night. The storm is outside: its lightning lights the table through the window. */
export function Hero({ origin }: { origin: string }) {
	const [sound, setSound] = useState(false);
	const desk = useRef<HTMLElement>(null);
	const lightning = useRef<HTMLImageElement>(null);
	// The letter waits until the clouds have opened.
	const [ready, setReady] = useState(true);
	useLayoutEffect(() => { if (document.documentElement.hasAttribute("data-opening")) setReady(false); }, []);
	const arrive = useCallback(() => setReady(true), []);

	useEffect(() => {
		const element = desk.current, bolt = lightning.current;
		if (!element || !bolt || !ready || still()) return;
		let timer: ReturnType<typeof setTimeout> | undefined;
		const strike = () => {
			const force = 0.3 + Math.random() * 0.5;
			if (!document.hidden) bolt.animate(
				[{ opacity: 0 }, { opacity: force, offset: 0.06 }, { opacity: force * 0.15, offset: 0.16 }, { opacity: force * 0.8, offset: 0.22 }, { opacity: 0 }],
				{ duration: 900, easing: "ease-out" },
			);
			timer = setTimeout(strike, 7000 + Math.random() * 8000);
		};
		// Nothing burns or flashes while the desk is out of sight.
		const sight = new IntersectionObserver(([entry]) => {
			element.toggleAttribute("data-away", !entry.isIntersecting);
			clearTimeout(timer);
			if (entry.isIntersecting) timer = setTimeout(strike, 3200);
		});
		sight.observe(element);
		return () => { clearTimeout(timer); sight.disconnect(); };
	}, [ready]);

	return (
		<section ref={desk} className={s.desk} aria-labelledby="hero-heading" data-folio-surface="ink" data-folio-still="" data-ready={ready || undefined}>
			<div className={s.copy}>
				<h1 id="hero-heading">UI components, under a spell.</h1>
				<p>Sealed letters, living maps and potions that pour. Real React components you install with the shadcn CLI.</p>
				<SpellworkButton href="/spellwork/docs">Browse the components</SpellworkButton>
				<div className={s.command}><InstallCommand origin={origin} item="sealed-letter" /></div>
			</div>
			<div className={s.scene}>
				<img className={s.plate} src="/spellwork/art/desk.webp" width="2560" height="1440" alt="" fetchPriority="high" />
				<img ref={lightning} className={`${s.plate} ${s.lightning}`} src="/spellwork/art/desk-lightning.webp" width="2560" height="1440" alt="" fetchPriority="low" />
				<span className={s.glow} aria-hidden="true" />
				<div className={s.letter}>
					<span className={s.shade} aria-hidden="true" />
					<SealedLetter sound={sound} openLabel="Break the seal and open your invitation">
						<div className={s.invitation}>
							<h2>You’re expected.</h2>
							<p>The library is open, and a map has been left out for you.</p>
							<SpellworkButton href="#unfolded">Unfold the map</SpellworkButton>
						</div>
					</SealedLetter>
				</div>
				{/* The owl that brought it is only ever seen as a shadow on the wood. */}
				<img className={s.owl} src="/spellwork/art/owl-shadow.webp" width="720" height="390" alt="" />
			</div>
			<button type="button" className={s.sound} aria-pressed={sound} onClick={() => setSound(!sound)}>
				<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<path d="M3 8v4h3l4 3V5L6 8H3Z" />
					<path d={sound ? "M13 7a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10" : "m13 8 4 4m0-4-4 4"} />
				</svg>
				Wax sound
			</button>
			<Opening onArrive={arrive} />
		</section>
	);
}

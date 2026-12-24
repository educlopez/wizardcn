"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "@fontsource/italianno/latin-400.css";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { portraitCredits } from "./portraits";
import { play } from "./sound/sound";
import { still } from "./scrub";
import type { Gate } from "./home/storm-engine";
import s from "./folio-footer.module.css";

const source = "https://github.com/educlopez/wizardcn";
const links = [
	["Components", "/spellwork/docs"], ["Blocks", "/spellwork/blocks"], ["Charts", "/spellwork/charts"], ["Skills", "/spellwork/skills"],
	["Design system", "/spellwork/docs/system"], ["Coverage", "/spellwork/docs/coverage"], ["Source code", source], ["Photo credits", portraitCredits],
] as const;

/** Other work by the same author. */
const workshop = [
	{ name: "Orbis", note: "Run several coding agents at once, straight from Linear", url: "https://orbis.educalvolopez.com" },
	{ name: "SmoothUI", note: "Animated React components for shadcn/ui", url: "https://smoothui.dev" },
	{ name: "The Gridcn", note: "A Tron UI kit for React on shadcn/ui", url: "https://thegridcn.com" },
	{ name: "UI Craft", note: "Design taste for coding agents, as a skill you can fail a build on", url: "https://ui-craft.smoothui.dev" },
	{ name: "Mallard", note: "One CLI that keeps skills and subagents in sync across agents", url: "https://mallard.educalvolopez.com" },
	{ name: "Codevator", note: "Background music while your agent codes, silence when it\u2019s done", url: "https://codevator.dev" },
	{ name: "Telltale", note: "Every routine and background job on your Mac, explained", url: "https://telltale.educalvolopez.com" },
	{ name: "Wingtics", note: "One dashboard for any analytics tool", url: "https://wingtics.com" },
	{ name: "Sparkbites", note: "A curated directory of web design inspiration", url: "https://sparkbites.dev" },
] as const;

/** The page ends in the storm it began with. The seal hangs there, and flying through it leads back to the top. */
export function FolioFooter() {
	const footer = useRef<HTMLElement>(null);
	const canvas = useRef<HTMLCanvasElement>(null);
	const ring = useRef<HTMLButtonElement>(null);
	const gate = useRef<Gate | null>(null);
	const [drawn, setDrawn] = useState(false);
	const [leaving, setLeaving] = useState<"" | "through" | "dark">("");

	const top = () => {
		scrollTo({ top: 0, behavior: "instant" });
		document.getElementById("spellwork-content")?.focus({ preventScroll: true });
	};

	useEffect(() => {
		const element = footer.current;
		if (!element) return;
		let alive = true;
		let clear: ReturnType<typeof setTimeout> | undefined;
		// The sky is only made when the end of the page is near.
		const near = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			near.disconnect();
			void import("./home/storm-engine").then(({ mountGate }) => {
				if (!alive || !canvas.current || !ring.current) return;
				gate.current = mountGate(canvas.current, ring.current, {
					still: still(),
					onThrough() {
						setLeaving("dark");
						requestAnimationFrame(() => {
							top();
							clear = setTimeout(() => { setLeaving(""); gate.current?.reset(); }, 120);
						});
					},
				});
				setDrawn(Boolean(gate.current));
			}).catch(() => undefined);
		}, { rootMargin: "700px" });
		near.observe(element);
		return () => {
			alive = false;
			clearTimeout(clear);
			near.disconnect();
			gate.current?.dispose();
			gate.current = null;
		};
	}, []);

	const leave = () => {
		if (!gate.current || still()) return top();
		setLeaving("through");
		play("whoosh");
		gate.current.through();
	};

	return (
		<footer className={s.footer} ref={footer} role="contentinfo" data-folio-surface="ink" data-leaving={leaving || undefined}>
			<canvas ref={canvas} className={s.sky} data-drawn={drawn || undefined} aria-hidden="true" />
			<div className={s.closing}>
				<button type="button" className={s.ring} ref={ring} onClick={leave} data-drawn={drawn || undefined}>
					<img src="/spellwork/art/wizardcn-mark.svg" width="200" height="200" alt="" loading="lazy" />
					<span>Fly back to the top</span>
				</button>
				<p className={s.last}>A little magic, neatly typed.</p>
				<div className={s.ways}>
					<SpellworkButton href="/spellwork/docs">Open the library</SpellworkButton>
					<a href={source}>See the source</a>
				</div>
			</div>
			<div className={s.base}>
				<div className={s.maker}>
					<p>
						Made by <a href="https://educalvolopez.com">Eduardo Calvo</a>
					</p>
					<a className={s.post} href="https://x.com/educalvolpz" aria-label="Eduardo Calvo on X, @educalvolpz">
						<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
							<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
						</svg>
						@educalvolpz
					</a>
				</div>
				<section className={s.workshop} aria-labelledby="footer-workshop">
					<h2 id="footer-workshop">More from the same workshop</h2>
					<ul>
						{workshop.map((project) => (
							<li key={project.name}>
								<a href={project.url}>
									<strong>{project.name}</strong>
									<span>{project.note}</span>
								</a>
							</li>
						))}
					</ul>
				</section>
				<nav aria-label="Footer">
					{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
				</nav>
				<p className={s.small}>Free to use under the MIT license. An independent project with original artwork, no affiliation with any film, book or series.</p>
			</div>
			<div className={s.veil} aria-hidden="true" />
		</footer>
	);
}

"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useFolioMotion } from "./folio-motion";
import { portraitCredits } from "./portraits";
import s from "./folio-footer.module.css";

const groups = [
	{ name: "Library", links: [["Components", "/spellwork/docs"], ["Blocks", "/spellwork/blocks"], ["Charts", "/spellwork/charts"]] },
	{ name: "Try it", links: [["The map", "#map"], ["The spellbook", "#spellbook"], ["The cabinet", "#cabinet"], ["Everyday pieces", "#everyday"]] },
	{ name: "Reference", links: [["Design system", "/spellwork/docs/system"], ["Skills", "/spellwork/skills"], ["Coverage", "/spellwork/docs/coverage"], ["Photo credits", portraitCredits]] },
] as const;

export function FolioFooter() {
	const node = useRef<HTMLElement>(null);
	const { enabled } = useFolioMotion();

	useEffect(() => {
		const footer = node.current;
		if (!footer || !enabled) return;
		const motion = matchMedia("(prefers-reduced-motion: no-preference)");
		let cleanup: (() => void) | undefined;
		let generation = 0;
		const prepare = async () => {
			const run = ++generation;
			cleanup?.();
			cleanup = undefined;
			if (!motion.matches) return;
			const [{ gsap }, { ScrollTrigger }] = await Promise.all([
				import("gsap"), import("gsap/ScrollTrigger"),
			]);
			if (generation !== run) return;
			gsap.registerPlugin(ScrollTrigger);
			const context = gsap.context(() => {
				const emblem = footer.querySelector("[data-footer-signature] img");
				if (emblem) ScrollTrigger.create({
					trigger: emblem,
					start: "top 90%",
					once: true,
					onEnter: () => gsap.fromTo(emblem, { y: 18 }, {
						y: 0, duration: .65, ease: "power3.out", clearProps: "transform",
					}),
				});
			}, footer);
			cleanup = () => context.revert();
		};
		const update = () => { void prepare().catch(() => undefined); };
		motion.addEventListener("change", update);
		update();
		return () => { generation++; cleanup?.(); motion.removeEventListener("change", update); };
	}, [enabled]);

	return (
		<footer className={s.footer} ref={node} role="contentinfo" data-folio-surface="ink">
			<div className={s.index}>
				<div className={s.note}>
					<p>A little magic, neatly typed.</p>
				</div>
				<nav aria-label="Footer">
					{groups.map((group) => (
						<div className={s.group} key={group.name}>
							<h2>{group.name}</h2>
							{group.links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
						</div>
					))}
				</nav>
			</div>
			<Link className={s.signature} data-footer-signature="" aria-label="Wizardcn, back to top" href="#spellwork-content">
				<img src="/spellwork/art/wizardcn-emblem.svg" width="2402" height="1402" alt="" loading="lazy" decoding="async" />
			</Link>
			<div className={s.bottom}>
				<p>An independent project. Original artwork, no affiliation with any film, book or series.</p>
				<a href="#spellwork-content">Back to top <span aria-hidden="true">↑</span></a>
			</div>
		</footer>
	);
}

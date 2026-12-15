"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import { preload } from "react-dom";
import Link from "next/link";
import { SpellworkFamiliar } from "@/registry/default/spellwork-familiar/spellwork-familiar";
import { SpellworkButton } from "@/registry/default/spellwork-button/spellwork-button";
import { useSpark } from "@/registry/default/spellwork-core/runtime";
import { useFolioMotion } from "./folio-motion";
import { FolioSpecimen, interactiveSpecimens, specimens } from "./folio-specimens";
import s from "./folio-home.module.css";

const categories = [
	["Forms", "/spellwork/docs/field"],
	["Overlays", "/spellwork/docs/dialog"],
	["Feedback", "/spellwork/docs/alert"],
	["Blocks", "/spellwork/blocks"],
	["Charts", "/spellwork/charts"],
] as const;

const familiars = [
	["owl", 75, 38, 89],
	["frog", 21, 65, 66],
	["cat", 46, 26, 78],
	["eagle", 62, 70, 70],
] as const;

export function FolioLine({ text }: { text: string }) {
	return (
		<span className={s.typeLine} aria-hidden="true">
			{text.split(" ").map((word, i) => (
				<Fragment key={i}>
					{i > 0 && " "}
					<span className={s.typeWord} data-folio-word="">{word}</span>
				</Fragment>
			))}
		</span>
	);
}

export function FolioGallery() {
	preload("/spellwork/fonts/Allo-Text-Display.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
	const section = useRef<HTMLElement>(null);
	const target = useRef<HTMLDivElement>(null);
	const carrier = useRef<HTMLDivElement>(null);
	const stageFx = useRef<HTMLDivElement>(null);
	const spark = useSpark();
	const [cast, setCast] = useState(false);
	const { enabled } = useFolioMotion();

	useEffect(() => {
		const host = section.current;
		const surface = target.current;
		if (!host || !surface || !enabled) return;
		const gallery = host;
		const media = matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 480px)");
		const sticky = gallery.querySelector<HTMLElement>("[data-folio-stage]");
		let dispose: (() => void) | undefined;
		let generation = 0;
		const sync = async () => {
			const run = ++generation;
			dispose?.();
			dispose = undefined;
			if (!sticky || !media.matches) return;
			const [{ createFlight }, { gsap }, { ScrollTrigger }] = await Promise.all([
				import("./folio-flight"),
				import("gsap"),
				import("gsap/ScrollTrigger"),
			]);
			if (generation !== run) return;
			const flight = createFlight(Array.from(surface.querySelectorAll<HTMLElement>("[data-specimen]")));
			gsap.registerPlugin(ScrollTrigger);
			const state = { p: 0 };
			let frame = 0;
			let active = true;
			let at = 0;
			let elapsed = 0;
			let lastAct = -1;
			let lastCategory = -1;
			let x = 0, y = 0;
			let hovered = false, releaseAt = 0;
			let dirty = true;
			gallery.dataset.flight = "";
			function enterType(selector: string, scope: ParentNode = gallery) {
				const words = Array.from(scope.querySelectorAll<HTMLElement>(selector));
				if (!words.length) return;
				gsap.fromTo(words, { yPercent: 105, rotate: 9, opacity: .35 }, {
					yPercent: 0, rotate: 0, opacity: 1, duration: .72,
					stagger: { each: .055, from: "start" },
					ease: "power3.out", overwrite: true, clearProps: "transform,opacity",
				});
			}
			const render = () => {
				const p = state.p;
				const act = p < .115 ? 0 : p < .37 ? 1 : p < .57 ? 2 : p < .72 ? 3 : 4;
				if (lastAct !== act) {
					const previous = lastAct;
					gallery.dataset.act = String(act);
					lastAct = act;
					if (previous >= 0 && act > previous) {
						const bounds = stageFx.current?.getBoundingClientRect();
						const origin = bounds ? { x: bounds.width * (act === 2 ? .33 : .56), y: bounds.height * .52 } : undefined;
						if (act === 1) spark.current?.(stageFx.current, "seal", { tone: "wax", origin });
						if (act === 2) spark.current?.(stageFx.current, "lattice", { tone: "seal", count: 7 });
						if (act === 4) spark.current?.(stageFx.current, "rune", { tone: "prism", origin });
					}
					if (act === 0) enterType("[data-folio-heading] [data-folio-word]");
					if (act === 2) enterType("[data-wall-heading] [data-folio-word]");
					if (act === 4) enterType("[data-family] [data-folio-word]");
				}
				const category = Math.min(categories.length - 1, Math.max(0, Math.floor((p - .74) * 20)));
				if (category !== lastCategory) {
					gallery.dataset.category = String(category);
					lastCategory = category;
					if (act === 4) enterType(`[data-family="${category}"] [data-folio-word]`);
				}
				gallery.style.setProperty("--p", String(p));
				gallery.style.setProperty("--aim-x", String(x));
				gallery.style.setProperty("--aim-y", String(y));
				flight.paint(p, elapsed, x, y, hovered);
				dirty = false;
			};
			const tick = (now: number) => {
				if (!active || document.hidden) { frame = 0; return; }
				if (now - at >= 1000 / 30) {
					elapsed += at ? Math.min((now - at) / 1000, .08) : 0;
					at = now;
					if (dirty || state.p < .12 || hovered || now < releaseAt) render();
				}
				frame = requestAnimationFrame(tick);
			};
			const start = () => { if (!frame) frame = requestAnimationFrame(tick); };
			const size = new ResizeObserver(() => {
				flight.resize(surface.clientWidth, surface.clientHeight);
				render();
			});
			size.observe(surface);
			flight.resize(surface.clientWidth, surface.clientHeight);
			render();
			const viewport = new IntersectionObserver(([entry]) => {
				active = entry.isIntersecting;
				if (active) start();
			});
			viewport.observe(sticky);
			const timeline = gsap.timeline({
				scrollTrigger: {
					trigger: gallery,
					start: () => `top ${getComputedStyle(sticky).top}`,
					end: "bottom bottom",
					scrub: .68,
					invalidateOnRefresh: true,
				},
			});
			timeline.to(state, { p: 1, duration: 1, ease: "none", onUpdate: () => { dirty = true; } });
			const workbench = gallery.parentElement?.querySelector<HTMLElement>("#specimens");
			const receiver = workbench?.querySelector<HTMLElement>("[data-folio-receiver]");
			const paper = carrier.current;
			let landed = false;
			const stopCarry = () => {
				landed = false;
				if (paper) {
					delete paper.dataset.inFlight;
					paper.style.removeProperty("--handoff-progress");
					flight.carry(false);
				}
				receiver?.style.removeProperty("--arrival");
			};
			const thread = workbench && receiver && paper ? ScrollTrigger.create({
				trigger: gallery,
				start: "bottom bottom",
				endTrigger: workbench,
				end: () => `top ${getComputedStyle(sticky).top}`,
				onUpdate: ({ progress }) => {
					if (progress <= 0 || progress >= 1) { stopCarry(); return; }
					flight.carry(true);
					paper.dataset.inFlight = "";
					paper.style.setProperty("--handoff-progress", String(progress));
					const stageBox = sticky.getBoundingClientRect();
					const startRect = flight.carryBounds(stageBox.width, stageBox.height);
					const finish = receiver.getBoundingClientRect();
					const t = progress * progress * (3 - 2 * progress);
					const fromY = parseFloat(getComputedStyle(sticky).top) + startRect.cy;
					const x = stageBox.left + startRect.cx + (finish.left + finish.width / 2 - stageBox.left - startRect.cx) * t;
					const y = fromY + (finish.top + finish.height * .45 - fromY) * t - Math.sin(Math.PI * progress) * 55;
					const fit = Math.min(finish.width * .62, 237);
					const w = startRect.w + (fit - startRect.w) * t;
					const scale = w / paper.offsetWidth;
					const h = paper.offsetHeight * scale;
					const fade = Math.max(0, (progress - .64) / .36);
					paper.style.opacity = String(1 - fade * fade);
					paper.style.transform = `translate3d(${x - w / 2}px,${y - h / 2}px,0) scale(${scale})`;
					receiver.style.setProperty("--arrival", String(Math.sin(fade * Math.PI)));
					if (progress >= .69 && !landed) {
						landed = true;
						spark.current?.(paper, "stamp", { tone: "wax" });
					}
					if (progress < .45) landed = false;
				},
				onLeave: stopCarry,
				onLeaveBack: stopCarry,
			}) : undefined;
			ScrollTrigger.refresh(true);
			function aim(event: PointerEvent) {
				if (event.pointerType !== "mouse" || !sticky) return;
				if (event.target instanceof Element && event.target.closest("a, button, label")) { reset(); return; }
				const r = sticky.getBoundingClientRect();
				x = (event.clientX - r.left) / r.width - .5;
				y = .5 - (event.clientY - r.top) / r.height;
				hovered = true;
				gallery.dataset.lens = "";
				dirty = true;
			}
			function reset() {
				if (hovered) releaseAt = performance.now() + 550;
				hovered = false;
				delete gallery.dataset.lens;
				dirty = true;
			}
			sticky.addEventListener("pointermove", aim);
			sticky.addEventListener("pointerleave", reset);
			const refreshInteraction = () => { dirty = true; };
			surface.addEventListener("focusin", refreshInteraction);
			surface.addEventListener("focusout", refreshInteraction);
			document.addEventListener("visibilitychange", start);
			start();
			dispose = () => {
				active = false;
				cancelAnimationFrame(frame);
				size.disconnect();
				viewport.disconnect();
				timeline.scrollTrigger?.kill();
				timeline.kill();
				thread?.kill();
				stopCarry();
				const words = gallery.querySelectorAll<HTMLElement>("[data-folio-word]");
				if (words) {
					gsap.killTweensOf(words);
					words.forEach((word) => { word.style.removeProperty("transform"); word.style.removeProperty("opacity"); });
				}
				sticky.removeEventListener("pointermove", aim);
				sticky.removeEventListener("pointerleave", reset);
				surface.removeEventListener("focusin", refreshInteraction);
				surface.removeEventListener("focusout", refreshInteraction);
				document.removeEventListener("visibilitychange", start);
				delete gallery.dataset.flight;
				delete gallery.dataset.act;
				delete gallery.dataset.category;
				delete gallery.dataset.lens;
				flight.dispose();
				ScrollTrigger.refresh(true);
			};
		};
		const update = () => { void sync().catch(() => undefined); };
		media.addEventListener("change", update);
		update();
		return () => { generation++; media.removeEventListener("change", update); dispose?.(); };
	}, [enabled, spark]);

	return (
		<section className={s.gallery} id="gallery" ref={section} aria-labelledby="gallery-heading" data-folio-surface="paper">
			<div className={s.stage} data-folio-stage="">
				<div className={s.collection} ref={target}>
					{specimens.map(([kind, width]) => {
						const interactive = interactiveSpecimens.has(kind);
						return (
							<div
								className={s.specimen}
								key={kind}
								data-specimen={kind}
								data-width={width}
								data-interactive={interactive || undefined}
								inert={!interactive}
								style={{ width }}
								onPointerEnter={(event) => {
									if (interactive) event.currentTarget.dataset.held = "";
								}}
								onPointerLeave={(event) => { delete event.currentTarget.dataset.held; }}
							>
								<FolioSpecimen kind={kind} interactive={interactive} />
							</div>
						);
					})}
				</div>
				<div className={`${s.stageFx} spellwork-ui`} ref={stageFx} aria-hidden="true" />
				<div className={s.beasts} aria-hidden="true" inert>
					{familiars.map(([kind, left, top, size], i) => (
						<div key={kind} className={s.beast} style={{ "--left": `${left}%`, "--top": `${top}%`, "--beast-size": `${size}px`, "--beast-index": i } as CSSProperties}>
							<SpellworkFamiliar kind={kind} size={size} material="fluffy" live={enabled} followPointer={false} />
						</div>
					))}
				</div>
				<div className={s.opening}>
					<h1 id="gallery-heading" aria-label="Familiar components. Unfamiliar magic." data-folio-heading="">
						<span><FolioLine text="Familiar" /><FolioLine text="components." /></span>
						<span><FolioLine text="Unfamiliar" /><FolioLine text="magic." /></span>
					</h1>
					<div className={s.cast}>
						<SpellworkButton onClick={(event) => {
							setCast(true);
							if (!enabled || !stageFx.current) return;
							const stage = stageFx.current.getBoundingClientRect();
							const button = event.currentTarget.getBoundingClientRect();
							spark.current?.(stageFx.current, "rune", { tone: "seal", origin: { x: button.x + button.width / 2 - stage.x, y: button.y + button.height / 2 - stage.y } });
						}}>{cast ? "Cast again" : "Cast a spell"}</SpellworkButton>
					</div>
					<div className={s.openingFoot}>
						<p>A shadcn registry for React.<br />Install real UI. Keep the magic optional.</p>
						<Link href="/spellwork/docs" className={s.cta}>Explore components <span aria-hidden="true">→</span></Link>
					</div>
				</div>
				<div className={s.wallCopy} aria-hidden="true">
					<p className={s.eyebrow}>THE LIBRARY</p>
				<p className={s.sceneTitle} data-wall-heading=""><FolioLine text="Start with" /><FolioLine text="the useful part." /></p>
				</div>
				<div className={s.ringCopy} aria-hidden="true">
					<p className={s.eyebrow}>THE COLLECTION</p>
					<ul>{categories.map(([label], i) => <li key={label} data-family={i}><FolioLine text={label} /></li>)}</ul>
				</div>
			</div>
			<div ref={carrier} className={`${s.carrier} spellwork-ui`} aria-hidden="true" inert><FolioSpecimen kind="dialog" /></div>
		</section>
	);
}

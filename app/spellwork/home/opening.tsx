"use client";

import { useLayoutEffect, useRef } from "react";
import s from "./home.module.css";

const root = () => document.documentElement;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const smooth = (v: number) => { const t = Math.min(1, Math.max(0, v)); return t * t * (3 - 2 * t); };
const RATIO = 1201 / 701;
const FLIGHT = 7;
/** Seconds from the end of the flight until the emblem is in its corner. */
const LANDING = 1.35;

/**
 * The flight through the storm, once per visit. The emblem is the one in the header: it comes out of the
 * clouds in the middle of the window and goes to its corner while the clouds open over the desk.
 */
export function Opening({ onArrive }: { onArrive: () => void }) {
	const canvas = useRef<HTMLCanvasElement>(null);
	const skip = useRef<() => void>(() => undefined);
	const arrive = useRef(onArrive);
	const plays = useRef<boolean | null>(null);
	arrive.current = onArrive;

	useLayoutEffect(() => {
		// At the top of the page the header is part of the scene; further down it is a bar.
		const mark = () => {
			const state = root().hasAttribute("data-opening") ? "flying" : scrollY < 40 ? "resting" : "docked";
			if (root().dataset.emblem !== state) root().dataset.emblem = state;
		};
		mark();
		addEventListener("scroll", mark, { passive: true });
		return () => { removeEventListener("scroll", mark); delete root().dataset.emblem; };
	}, []);

	useLayoutEffect(() => {
		// Remembered, because development mounts twice and the first cleanup clears the mark.
		plays.current ??= root().hasAttribute("data-opening");
		const sky = canvas.current;
		const brand = document.querySelector<HTMLElement>("[data-brand]");
		const emblem = brand?.querySelector("img");
		if (!plays.current) return;
		if (!sky || !brand || !emblem) { delete root().dataset.opening; return; }
		root().dataset.opening = "";
		root().dataset.emblem = "flying";
		let seconds = 0, settle = 0, flash = 0, frame = 0, last = 0, alive = true, called = false;
		let storm: import("./storm-engine").Storm | null = null;
		let opened: ReturnType<typeof setTimeout> | undefined;
		let dock = { x: 0, y: 0, width: 1 }, large = 1;
		const measure = () => {
			const b = brand.getBoundingClientRect();
			dock = { x: b.left + b.width / 2, y: b.top + b.height / 2, width: b.width };
			large = Math.min(innerWidth * 0.82, 760, innerHeight * 0.95);
		};
		const fly = () => {
			const k = smooth(settle);
			const near = 1 - (1 - Math.min(1, Math.max(0, (seconds - 4.35) / 2.4))) ** 3;
			// Sideways first, clear of the menu.
			const x = mix(innerWidth / 2, dock.x, 1 - (1 - k) ** 1.8), y = mix(innerHeight / 2, dock.y, k ** 1.25);
			const width = Math.exp(mix(Math.log(large), Math.log(dock.width), k)) * mix(0.16, 1, near) * (1 + Math.max(0, FLIGHT - seconds) * 0.012);
			const clear = smooth((seconds - 4.5) / 1.6), warm = smooth((seconds - 5.5) / 1.3);
			Object.assign(emblem.style, {
				position: "fixed", left: "0", top: "0", height: "auto", width: `${large}px`, maxWidth: "none", transformOrigin: "0 0", pointerEvents: "none",
				transform: `translate(${(x - width / 2).toFixed(2)}px, ${(y - width / RATIO / 2).toFixed(2)}px) scale(${(width / large).toFixed(5)})`,
				opacity: String(smooth((seconds - 4.35) / 0.9)),
				filter: seconds >= FLIGHT ? "" : `blur(${mix(16, 0, clear).toFixed(1)}px) grayscale(${(1 - warm).toFixed(2)}) brightness(${(mix(0.35, 1, warm) + flash * 0.9).toFixed(2)})`,
			});
		};
		const land = (now: number) => {
			settle = Math.min(1, settle + (last ? Math.min(0.05, (now - last) / 1000) : 0.016) / LANDING);
			last = now;
			if (settle > 0.6 && !called) { called = true; arrive.current(); }
			if (settle < 1) { fly(); frame = requestAnimationFrame(land); return; }
			emblem.removeAttribute("style");
			storm?.dispose();
			storm = null;
		};
		const finish = () => {
			if (!alive || seconds >= FLIGHT) return;
			seconds = FLIGHT;
			plays.current = false;
			root().dataset.landing = "";
			opened = setTimeout(() => { delete root().dataset.landing; }, 2400);
			root().dataset.emblem = scrollY < 40 ? "resting" : "docked";
			delete root().dataset.opening;
			delete root().dataset.playing;
			try { sessionStorage.setItem("wizardcn-opening", "1"); } catch { /* Private windows play it again. */ }
			frame = requestAnimationFrame(land);
		};
		const hurry = (event: Event) => {
			if (event instanceof KeyboardEvent && !["Escape", "Enter", " ", "ArrowDown", "PageDown"].includes(event.key)) return;
			storm?.skip();
		};
		const resized = () => { if (settle < 1) { measure(); fly(); } };
		skip.current = () => storm?.skip();
		measure();
		fly();
		root().dataset.playing = "1";
		void import("./storm-engine").then(({ mountStorm }) => {
			if (!alive) return;
			storm = mountStorm(sky, {
				onFrame(t, light) {
					if (seconds >= FLIGHT) return;
					seconds = Math.min(FLIGHT - 0.001, t);
					flash = light;
					fly();
				},
				onArrive: finish,
			});
			if (!storm) finish();
		}).catch(finish);
		addEventListener("resize", resized);
		for (const kind of ["wheel", "touchmove", "keydown"]) addEventListener(kind, hurry, { passive: true });
		return () => {
			alive = false;
			cancelAnimationFrame(frame);
			clearTimeout(opened);
			storm?.dispose();
			removeEventListener("resize", resized);
			for (const kind of ["wheel", "touchmove", "keydown"]) removeEventListener(kind, hurry);
			emblem.removeAttribute("style");
			for (const key of ["opening", "playing", "landing"]) delete root().dataset[key];
		};
	}, []);

	return (
		<>
			<canvas ref={canvas} className={s.storm} aria-hidden="true" />
			<button type="button" className={s.skip} onClick={() => skip.current()}>Skip intro</button>
		</>
	);
}

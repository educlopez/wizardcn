"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import { still } from "../scrub";
import s from "./home.module.css";

const root = () => document.documentElement;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const smooth = (v: number) => { const t = Math.min(1, Math.max(0, v)); return t * t * (3 - 2 * t); };

/**
 * The storm behind the hero, and the emblem in front of it. The emblem is the one in the header:
 * it comes out of the clouds, rests above the title and returns to its corner as the page scrolls.
 * While the owl is out, a twin inside the hero takes its place, so the owl passes in front of it.
 */
export function Opening({ rest, onArrive }: { rest: RefObject<HTMLElement | null>; onArrive: () => void }) {
	const canvas = useRef<HTMLCanvasElement>(null);
	const skip = useRef<() => void>(() => undefined);
	const arrive = useRef(onArrive);
	const plays = useRef<boolean | null>(null);
	arrive.current = onArrive;

	useLayoutEffect(() => {
		const brand = document.querySelector<HTMLElement>("[data-brand]");
		const emblem = brand?.querySelector("img");
		const place = rest.current;
		const twin = place?.querySelector("img");
		if (!brand || !emblem || !place || !twin || !canvas.current) return;
		// Remembered, because development mounts twice and the first cleanup clears the mark.
		plays.current ??= root().hasAttribute("data-opening");
		const flight = plays.current;
		if (flight) root().dataset.opening = "";
		let seconds = flight ? 0 : 99, settle = flight ? 0 : 1, flash = 0, frame = 0, last = 0, alive = true, called = false, owlOut = !flight, landed: ReturnType<typeof setTimeout> | undefined;
		let storm: import("./storm-engine").Storm | null = null;

		const pose = () => {
			const home = place.getBoundingClientRect();
			const dock = brand.getBoundingClientRect();
			const ratio = 1201 / 701;
			const small = parseFloat(getComputedStyle(brand).getPropertyValue("--emblem")) || 66;
			// Travels home over the first stretch of scrolling.
			const away = smooth(scrollY / Math.max(180, home.bottom + scrollY - dock.bottom * 0.4));
			if (away >= 1) {
				root().dataset.emblem = "docked";
				for (const image of [emblem, twin]) image.removeAttribute("style");
				root().style.removeProperty("--menu");
				return;
			}
			root().dataset.emblem = owlOut ? "resting" : "flying";
			const large = Math.min(innerWidth * 0.82, 760, innerHeight * 0.95);
			const k = smooth(settle);
			let width = mix(large, home.width, k);
			let x = mix(innerWidth / 2, home.left + home.width / 2, k);
			let y = mix(innerHeight / 2, home.top + home.height / 2, k);
			let veil = "", opacity = 1;
			if (seconds < 7) {
				const near = 1 - (1 - Math.min(1, Math.max(0, (seconds - 4.35) / 2.4))) ** 3;
				width *= mix(0.16, 1, near) * (1 + Math.max(0, 7 - seconds) * 0.012);
				opacity = smooth((seconds - 4.35) / 0.9);
				const clear = smooth((seconds - 4.5) / 1.6), warm = smooth((seconds - 5.5) / 1.3);
				veil = `blur(${mix(16, 0, clear).toFixed(1)}px) grayscale(${(1 - warm).toFixed(2)}) brightness(${(mix(0.35, 1, warm) + flash * 0.9).toFixed(2)})`;
			}
			const e = away;
			width = Math.exp(mix(Math.log(width), Math.log(small * ratio), e));
			// Sideways first, so it reaches the corner without crossing the menu.
			x = mix(x, dock.left + (small * ratio) / 2, 1 - (1 - e) ** 2.4);
			y = mix(y + scrollY * 0.55, dock.top + dock.height / 2, e ** 1.5);
			// On a phone the menu sits under the corner, so it steps aside for a moment.
			root().style.setProperty("--menu", innerWidth <= 720 ? (1 - Math.sin(Math.PI * away) ** 0.6).toFixed(2) : "1");
			for (const image of [emblem, twin]) Object.assign(image.style, {
				position: "fixed", left: "0", top: "0", height: "auto", width: `${large}px`, maxWidth: "none", transformOrigin: "0 0",
				transform: `translate(${(x - width / 2).toFixed(2)}px, ${(y - width / ratio / 2).toFixed(2)}px) scale(${(width / large).toFixed(4)})`,
				opacity: String(opacity), filter: veil, pointerEvents: "none",
			});
		};
		const home = () => { clearTimeout(landed); if (owlOut) { owlOut = false; pose(); } };
		// The clock covers a delivery that is skipped or cut short.
		const send = () => { owlOut = true; clearTimeout(landed); landed = setTimeout(home, 5200); };
		const left = (event: AnimationEvent) => { if (event.target instanceof Element && event.target.hasAttribute("data-owl")) home(); };
		const lift = (now: number) => {
			frame = 0;
			settle = Math.min(1, settle + (last ? Math.min(0.05, (now - last) / 1000) : 0.016) / 1.25);
			last = now;
			pose();
			if (settle > 0.62 && !called) { called = true; send(); arrive.current(); }
			if (settle < 1) frame = requestAnimationFrame(lift);
		};
		const finish = () => {
			if (!alive) return;
			seconds = 99;
			plays.current = false;
			delete root().dataset.opening;
			delete root().dataset.playing;
			try { sessionStorage.setItem("wizardcn-opening", "1"); } catch { /* Private windows play it again. */ }
			frame = requestAnimationFrame(lift);
		};
		// The sky starts at the top of the window, behind the header.
		const cover = () => { if (canvas.current?.parentElement) canvas.current.style.top = `${-(canvas.current.parentElement.getBoundingClientRect().top + scrollY)}px`; };
		cover();
		const resized = () => { cover(); ask(); };
		const ask = () => { if (seconds > 7 && !frame && settle >= 1) frame = requestAnimationFrame(() => { frame = 0; pose(); }); };
		const hurry = (event: Event) => {
			if (event instanceof KeyboardEvent && !["Escape", "Enter", " ", "ArrowDown", "PageDown"].includes(event.key)) return;
			storm?.skip();
		};
		skip.current = () => storm?.skip();
		if (owlOut) send();
		pose();
		addEventListener("animationend", left);
		if (flight) root().dataset.playing = "1";
		void import("./storm-engine").then(({ mountStorm }) => {
			if (!alive || !canvas.current) return;
			storm = mountStorm(canvas.current, {
				flight, still: still(),
				onFrame(t, light) {
					if (!flight || seconds > 7) return;
					seconds = Math.min(6.999, t);
					flash = light;
					pose();
				},
				onArrive: finish,
			});
			if (!storm && flight) finish();
		}).catch(() => { if (flight) finish(); });
		addEventListener("scroll", ask, { passive: true });
		addEventListener("resize", resized);
		if (flight) for (const kind of ["wheel", "touchmove", "keydown"]) addEventListener(kind, hurry, { passive: true });
		return () => {
			alive = false;
			cancelAnimationFrame(frame);
			clearTimeout(landed);
			removeEventListener("animationend", left);
			storm?.dispose();
			removeEventListener("scroll", ask);
			removeEventListener("resize", resized);
			root().style.removeProperty("--menu");
			for (const kind of ["wheel", "touchmove", "keydown"]) removeEventListener(kind, hurry);
			for (const image of [emblem, twin]) image.removeAttribute("style");
			for (const key of ["emblem", "opening", "playing"]) delete root().dataset[key];
		};
	}, [rest]);

	return (
		<>
			<canvas ref={canvas} className={s.storm} aria-hidden="true" />
			<button type="button" className={s.skip} onClick={() => skip.current()}>Skip intro</button>
		</>
	);
}

"use client";

import { useEffect, useRef } from "react";
import { createFolioNavInk } from "./folio-nav-ink";
import { useFolioMotion } from "./folio-motion";
import s from "./folio-atmosphere.module.css";

const maxBands = 6;

export function FolioAtmosphere() {
	const ref = useRef<HTMLCanvasElement>(null);
	const { enabled } = useFolioMotion();

	useEffect(() => {
		const canvas = ref.current;
		const host = canvas?.parentElement;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !host || !ctx) return;
		const header = host.parentElement?.querySelector<HTMLElement>(":scope > [data-folio-nav]");
		const navInk = header && createFolioNavInk(header);
		const reduced = matchMedia("(prefers-reduced-motion: reduce)");
		const sections = Array.from(host.querySelectorAll<HTMLElement>(":scope > [data-folio-surface]"));
		const bands: { top: number; ink: number }[] = [];
		const thresholds = new Float32Array(maxBands * 4);
		let paint: ReturnType<typeof import("./folio-atmosphere-engine").getAtmosphereEngine>;
		let alive = true, frame = 0, last = 0, clock = 0, dirty = true;
		let width = 0, height = 0, viewHeight = 0, navProbe = 0, x = .5, y = .5, aimX = .5, aimY = .5;

		const active = () => enabled && !reduced.matches && !document.hidden;
		const syncNav = () => {
			if (!header) return;
			const probe = scrollY + navProbe;
			let tone = "paper";
			for (const { top, ink } of bands) {
				if (top > probe) break;
				tone = ink ? "ink" : "paper";
			}
			if (header.dataset.folioNavTone !== tone) header.dataset.folioNavTone = tone;
		};
		const measure = () => {
			bands.length = 0;
			const box = canvas.getBoundingClientRect();
			let previous = "paper";
			for (const section of sections) {
				const surface = section.dataset.folioSurface;
				if (!surface || surface === previous || bands.length === maxBands) continue;
				// An ink opening runs under the header, so its edge stays off screen.
				const top = section === sections[0] ? -box.height * 4 : section.getBoundingClientRect().top + scrollY;
				bands.push({ top, ink: surface === "ink" ? 1 : 0 });
				previous = surface;
			}
			navProbe = (header?.offsetHeight ?? 0) * .68;
			syncNav();
			viewHeight = box.height;
			if (!box.width || !viewHeight) return;
			navInk?.measure(box);
			const ratio = Math.min(.95, 1100 / Math.max(box.width, viewHeight));
			const w = Math.max(1, Math.round(box.width * ratio));
			const h = Math.max(1, Math.round(viewHeight * ratio));
			if (width !== w || height !== h) {
				width = canvas.width = w;
				height = canvas.height = h;
			}
			dirty = true;
		};
		const draw = () => {
			if (!paint || !width || !height) return;
			// A fixed screen-space canvas keeps the ink in place as content moves over it.
			const feather = Math.min(110, viewHeight * .115, width < height ? 61 : 110) / viewHeight;
			bands.forEach(({ top, ink }, i) => {
				thresholds.set([(top - scrollY) / viewHeight, feather, ink, 3.17 + i * 5.51], i * 4);
			});
			const painted = paint(ctx, width, height, clock, thresholds, bands.length, x, y);
			host.toggleAttribute("data-folio-flow", painted);
			if (header && painted) {
				const nearFront = bands.some(({ top }) =>
					Math.abs(top - scrollY - navProbe) <= feather * viewHeight * 1.7 + navProbe / .68,
				);
				navInk?.paint(canvas, nearFront, header.dataset.folioNavTone ?? "paper");
			} else {
				navInk?.clear();
			}
			header?.toggleAttribute("data-folio-nav-flow", painted);
		};
		const clearNavInk = () => {
			header?.removeAttribute("data-folio-nav-flow");
			navInk?.clear();
		};
		const tick = (now: number) => {
			frame = 0;
			if (!active()) return;
			if (dirty || !last || now - last >= 1000 / 24) {
				clock += last ? Math.min((now - last) / 1000, .1) : 0;
				last = now;
				x += (aimX - x) * .11;
				y += (aimY - y) * .11;
				draw();
				dirty = false;
			}
			if (paint) frame = requestAnimationFrame(tick);
		};
		const sync = () => {
			if (active()) {
				if (paint && !frame) { measure(); frame = requestAnimationFrame(tick); }
			} else {
				cancelAnimationFrame(frame);
				frame = 0; last = 0;
				if (reduced.matches) {
					host.removeAttribute("data-folio-flow");
					clearNavInk();
				}
			}
		};
		const onMotion = () => {
			if (active() && paint === undefined) {
				paint = null;
				void import("./folio-atmosphere-engine").then(({ getAtmosphereEngine }) => {
					if (!alive) return;
					paint = getAtmosphereEngine();
					sync();
				}).catch(() => undefined);
			}
			sync();
		};
		const mark = () => { dirty = true; syncNav(); };
		const aim = (event: PointerEvent) => {
			if (event.pointerType !== "mouse" || !active()) return;
			aimX = event.clientX / innerWidth;
			aimY = 1 - event.clientY / viewHeight;
		};
		const reset = () => { aimX = aimY = .5; };
		const resize = new ResizeObserver(measure);
		resize.observe(canvas);
		if (header) resize.observe(header);
		sections.forEach((section) => resize.observe(section));
		void document.fonts.ready.then(() => { if (alive) measure(); });
		window.addEventListener("scroll", mark, { passive: true });
		host.addEventListener("pointermove", aim, { passive: true });
		host.addEventListener("pointerleave", reset);
		reduced.addEventListener("change", onMotion);
		document.addEventListener("visibilitychange", onMotion);
		measure();
		onMotion();
		return () => {
			alive = false;
			resize.disconnect();
			cancelAnimationFrame(frame);
			host.removeAttribute("data-folio-flow");
			clearNavInk();
			if (header) delete header.dataset.folioNavTone;
			window.removeEventListener("scroll", mark);
			host.removeEventListener("pointermove", aim);
			host.removeEventListener("pointerleave", reset);
			reduced.removeEventListener("change", onMotion);
			document.removeEventListener("visibilitychange", onMotion);
		};
	}, [enabled]);

	return <canvas ref={ref} className={s.field} data-folio-field="" aria-hidden="true" />;
}

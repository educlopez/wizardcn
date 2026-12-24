"use client";

import { useEffect, useRef } from "react";
import { useFolioMotion } from "./folio-motion";
import s from "./folio-atmosphere.module.css";

/** Ink that turns slowly behind the night sections. Paper sections cover it. */
export function FolioAtmosphere() {
	const ref = useRef<HTMLCanvasElement>(null);
	const { enabled } = useFolioMotion();

	useEffect(() => {
		const canvas = ref.current;
		const host = canvas?.parentElement;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !host || !ctx || !enabled) return;
		const reduced = matchMedia("(prefers-reduced-motion: reduce)");
		const seen = new Set<Element>();
		let paint: ReturnType<typeof import("./folio-atmosphere-engine").getAtmosphereEngine> = null;
		let alive = true, frame = 0, last = 0, clock = 0, viewHeight = 1, scroll = scrollY;
		let x = .5, y = .5, aimX = .5, aimY = .5;

		const draw = () => {
			if (!paint || !canvas.width) return;
			host.toggleAttribute("data-folio-flow", paint("ink", ctx, { time: clock, aim: [x, y] }));
		};
		const active = () => alive && paint && !reduced.matches && !document.hidden && seen.size > 0;
		const tick = (now: number) => {
			frame = 0;
			if (!active()) { last = 0; return; }
			if (!last || now - last >= 1000 / 30) {
				// Scrolling turns the ink faster.
				clock += last ? Math.min((now - last) / 1000, .1) + Math.min(90, Math.abs(scrollY - scroll)) * .0035 : 0;
				scroll = scrollY;
				last = now;
				x += (aimX - x) * .09;
				y += (aimY - y) * .09;
				draw();
			}
			frame = requestAnimationFrame(tick);
		};
		const sync = () => { if (!frame && active()) frame = requestAnimationFrame(tick); };
		const measure = () => {
			const box = canvas.getBoundingClientRect();
			viewHeight = box.height || 1;
			const ratio = Math.min(1, 1280 / Math.max(box.width, viewHeight, 1));
			canvas.width = Math.round(box.width * ratio);
			canvas.height = Math.round(box.height * ratio);
			draw();
		};
		// Nothing is drawn while only paper is on screen, or the desk, which covers the ink itself.
		const sight = new IntersectionObserver((entries) => {
			for (const { target, isIntersecting } of entries)
				if (isIntersecting) seen.add(target); else seen.delete(target);
			sync();
		});
		const aim = (event: PointerEvent) => {
			if (event.pointerType !== "mouse") return;
			aimX = event.clientX / innerWidth;
			aimY = 1 - event.clientY / viewHeight;
		};
		const reset = () => { aimX = aimY = .5; };
		const resize = new ResizeObserver(measure);
		void import("./folio-atmosphere-engine").then(({ getAtmosphereEngine }) => {
			if (!alive) return;
			paint = getAtmosphereEngine();
			resize.observe(canvas);
			for (const section of host.querySelectorAll(':scope > [data-folio-surface="ink"]:not([data-folio-still])')) sight.observe(section);
		}).catch(() => undefined);
		host.addEventListener("pointermove", aim, { passive: true });
		host.addEventListener("pointerleave", reset);
		reduced.addEventListener("change", sync);
		document.addEventListener("visibilitychange", sync);
		return () => {
			alive = false;
			cancelAnimationFrame(frame);
			resize.disconnect();
			sight.disconnect();
			host.removeAttribute("data-folio-flow");
			host.removeEventListener("pointermove", aim);
			host.removeEventListener("pointerleave", reset);
			reduced.removeEventListener("change", sync);
			document.removeEventListener("visibilitychange", sync);
		};
	}, [enabled]);

	return <canvas ref={ref} className={s.field} data-folio-field="" aria-hidden="true" />;
}

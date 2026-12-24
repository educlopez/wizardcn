"use client";

import { useEffect, useRef } from "react";
import { useFolioMotion } from "./folio-motion";
import s from "./folio-atmosphere.module.css";

/** Ink creeping into a paper section, above and below it. */
export function InkEdges({ seed }: { seed: number }) {
	return <><Edge side="top" seed={seed} /><Edge side="bottom" seed={seed + 53} /></>;
}

/* The canvas belongs to the page, so it scrolls with it. Only the ink inside moves by itself. */
function Edge({ side, seed }: { side: "top" | "bottom"; seed: number }) {
	const ref = useRef<HTMLCanvasElement>(null);
	const { enabled } = useFolioMotion();
	useEffect(() => {
		const canvas = ref.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx) return;
		const reduced = matchMedia("(prefers-reduced-motion: reduce)");
		let paint: ReturnType<typeof import("./folio-atmosphere-engine").getAtmosphereEngine> = null;
		let alive = true, seen = false, frame = 0, last = 0, clock = seed, ratio = 1, scroll = scrollY;
		let tide = .5, force = 0, touchX = 0, touchY = 1e5;
		const draw = () => {
			if (!paint || !canvas.width) return;
			const reach = canvas.offsetHeight / 2;
			if (paint("edge", ctx, { time: clock, ratio, seed, below: side === "bottom" ? 1 : 0, reach, tide, force, touch: [touchX, touchY] }))
				canvas.dataset.inked = "";
		};
		const active = () => alive && paint && seen && enabled && !reduced.matches && !document.hidden;
		const tick = (now: number) => {
			frame = 0;
			if (!active()) { last = 0; return; }
			// Scrolling stirs the ink a little.
			const moved = Math.min(60, Math.abs(scrollY - scroll));
			scroll = scrollY;
			clock += last ? Math.min((now - last) / 1000, .1) + moved * .0016 : 0;
			last = now;
			force *= .965;
			// The paper gains ground as the seam climbs the window.
			const box = canvas.getBoundingClientRect();
			const climb = Math.min(1, Math.max(0, 1 - (box.top + box.height / 2) / innerHeight));
			tide += ((side === "top" ? climb : 1 - climb) - tide) * .12;
			draw();
			frame = requestAnimationFrame(tick);
		};
		const sync = () => { if (!frame && active()) { scroll = scrollY; frame = requestAnimationFrame(tick); } };
		const stir = (event: PointerEvent) => {
			if (event.pointerType !== "mouse" || !seen) return;
			const box = canvas.getBoundingClientRect();
			const x = event.clientX - box.left;
			const y = box.top + box.height / 2 - event.clientY;
			if (Math.abs(y) > box.height * .75) return;
			touchX = x;
			// The shader keeps ink above and paper below, whichever way the seam faces.
			touchY = side === "top" ? -y : y;
			force = Math.max(-3.2, Math.min(3.2, force + event.movementX * .035));
		};
		const resize = new ResizeObserver(() => {
			ratio = Math.min(1.5, devicePixelRatio || 1, 2600 / Math.max(1, canvas.offsetWidth));
			const width = Math.round(canvas.offsetWidth * ratio), height = Math.round(canvas.offsetHeight * ratio);
			if (canvas.width === width && canvas.height === height) return;
			canvas.width = width;
			canvas.height = height;
			draw();
		});
		const sight = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; sync(); }, { rootMargin: "80px" });
		void import("./folio-atmosphere-engine").then(({ getAtmosphereEngine }) => {
			if (!alive) return;
			paint = getAtmosphereEngine();
			resize.observe(canvas);
			sight.observe(canvas);
			addEventListener("pointermove", stir, { passive: true });
		}).catch(() => undefined);
		reduced.addEventListener("change", sync);
		document.addEventListener("visibilitychange", sync);
		return () => {
			alive = false;
			cancelAnimationFrame(frame);
			removeEventListener("pointermove", stir);
			resize.disconnect();
			sight.disconnect();
			reduced.removeEventListener("change", sync);
			document.removeEventListener("visibilitychange", sync);
		};
	}, [side, seed, enabled]);
	return <canvas ref={ref} className={s.edge} data-side={side} aria-hidden="true" />;
}

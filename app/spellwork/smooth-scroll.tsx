"use client";

import { useEffect } from "react";
import "lenis/dist/lenis.css";

/** Gives the wheel some weight. Touch, keyboard focus and open dialogs keep native scrolling. */
export function SmoothScroll() {
	useEffect(() => {
		const reduced = matchMedia("(prefers-reduced-motion: reduce)");
		let alive = true;
		let stop: (() => void) | undefined;
		const start = () => {
			stop?.();
			stop = undefined;
			if (reduced.matches) return;
			void import("lenis").then(({ default: Lenis }) => {
				if (!alive || reduced.matches || stop) return;
				const lenis = new Lenis({
					autoRaf: true,
					lerp: 0.11,
					allowNestedScroll: true,
					stopInertiaOnNavigate: true,
					anchors: { duration: 2.2, easing: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2) },
					virtualScroll: () => !document.body.hasAttribute("data-scroll-locked") && !document.querySelector("dialog[open]"),
				});
				stop = () => lenis.destroy();
			}).catch(() => undefined);
		};
		start();
		reduced.addEventListener("change", start);
		return () => {
			alive = false;
			stop?.();
			reduced.removeEventListener("change", start);
		};
	}, []);
	return null;
}

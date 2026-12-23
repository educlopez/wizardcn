"use client";

import { useEffect } from "react";
import "lenis/dist/lenis.css";

const soft = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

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
					anchors: { duration: 1.6, easing: soft },
					virtualScroll: () => !document.body.hasAttribute("data-scroll-locked") && !document.querySelector("dialog[open]"),
				});
				// Two moves: reach the folded map, then unfold it at the pace of a hand.
				const unfold = (event: MouseEvent) => {
					const link = (event.target as Element).closest?.('a[href$="#unfolded"]');
					const end = document.getElementById("unfolded");
					const track = end?.parentElement;
					if (!link || !end || !track || event.metaKey || event.ctrlKey || event.shiftKey) return;
					event.preventDefault();
					const sheet = track.firstElementChild as HTMLElement;
					const rest = parseFloat(getComputedStyle(sheet).top) || 0;
					const pinned = getComputedStyle(sheet).position === "sticky";
					const start = scrollY + track.getBoundingClientRect().top - (pinned ? rest : innerHeight * 0.7);
					const last = pinned
						? start + (track.offsetHeight - sheet.offsetHeight) * 0.86
						: scrollY + track.getBoundingClientRect().top - 120;
					lenis.scrollTo(start, {
						duration: 1.5,
						easing: soft,
						onComplete: () => lenis.scrollTo(last, { duration: 5, easing: (t) => (1 - Math.cos(Math.PI * t)) / 2 }),
					});
					end.focus({ preventScroll: true });
				};
				// After Lenis's own listener, so this journey replaces the plain one.
				addEventListener("click", unfold);
				stop = () => {
					removeEventListener("click", unfold);
					lenis.destroy();
				};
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

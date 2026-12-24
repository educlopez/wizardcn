/** Calls back with 0 to 1 as an element travels up the window. Positions are fractions of its height. */
export function scrub(
	element: Element,
	update: (progress: number) => void,
	{ from, to, hold = 0 }: { from: number; to: number; hold?: number | (() => number) },
) {
	let frame = 0, last = -1;
	const measure = () => {
		frame = 0;
		const extra = typeof hold === "number" ? hold : hold();
		const top = element.getBoundingClientRect().top / innerHeight;
		const next = Math.min(1, Math.max(0, (from - top) / (from - to + extra / innerHeight)));
		if (next !== last) update(last = next);
	};
	const ask = () => { frame ||= requestAnimationFrame(measure); };
	addEventListener("scroll", ask, { passive: true });
	addEventListener("resize", ask);
	measure();
	return () => {
		cancelAnimationFrame(frame);
		removeEventListener("scroll", ask);
		removeEventListener("resize", ask);
	};
}

export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

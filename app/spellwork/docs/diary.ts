// Pen guides in a ten-unit em, projected onto the actual shaped glyph boxes.
const strokes: Record<string, string> = {
	a: "M9 4Q4 2 1 7T8 5L7 8L10 7",
	b: "M2 7Q10 -3 4 2L1 8Q9 2 9 5T3 8",
	c: "M9 4Q4 2 1 6T10 7",
	d: "M8 4Q3 3 1 7T8 5L10 1L7 8L10 7",
	e: "M0 6Q10 6 8 4T1 6T10 7",
	f: "M10 1Q5 0 3 6L1 10M0 5H9",
	g: "M9 4Q2 3 1 7T9 4Q7 11 2 10T10 7",
	h: "M1 8L6 1L1 8Q9 1 8 6L7 8L10 7",
	i: "M6 4L3 8L9 7M7 2L7 2.5",
	j: "M7 4Q6 11 0 10M8 2L8 2.5",
	k: "M6 1L1 8M9 4L3 6L9 8",
	l: "M1 7Q11 -2 6 2T2 8L9 7",
	m: "M0 8L2 4L1 8Q6 1 5 8Q10 1 9 8",
	n: "M0 8L3 4L1 8Q9 1 8 6L8 8L10 7",
	o: "M8 4Q2 3 1 7T9 6T6 4L10 5",
	p: "M4 4L1 10M3 6Q10 1 9 6T3 7",
	q: "M8 4Q1 3 1 7T9 4L7 10",
	r: "M1 8L3 4L2 7Q6 3 10 4",
	s: "M9 4Q1 3 4 5T6 8L1 8",
	t: "M7 2L2 8L9 7M0 5L10 4",
	u: "M3 4Q-2 12 9 4L7 8L10 7",
	v: "M1 4L3 8L10 4",
	w: "M1 4L2 8L5 5L6 8L10 4",
	x: "M1 4L9 8M9 4L1 8",
	y: "M2 4Q0 11 9 4Q7 11 1 10L10 7",
	z: "M1 4L9 4L1 8L10 7",
	B: "M4 2L1 8M0 3Q10 -1 9 3Q8 5 3 5Q12 4 8 7T0 8",
	I: "M2 2H10M7 2L3 8M0 8H8",
	D: "M4 2L1 8M0 3Q9 -1 9 4T0 8",
};
let sequence = 0;
export function writeDiary(page: HTMLElement, delay: number) {
	page.style.setProperty("--landing", delay + "ms");
	const animations: Animation[] = [];
	const cleanups: (() => void)[] = [];
	const ink = (el: HTMLElement, from: number, duration: number) => {
		const text = el.firstChild;
		if (!text || text.nodeType !== Node.TEXT_NODE || !el.offsetWidth) return;
		const ns = "http://www.w3.org/2000/svg";
		const svg = document.createElementNS(ns, "svg"),
			mask = document.createElementNS(ns, "mask");
		svg.setAttribute("data-pen", "");
		svg.setAttribute("aria-hidden", "true");
		svg.style.cssText =
			"position:absolute;width:0;height:0;pointer-events:none";
		mask.id = "quill-" + ++sequence;
		mask.setAttribute("maskUnits", "userSpaceOnUse");
		mask.setAttribute("maskContentUnits", "userSpaceOnUse");
		mask.setAttribute("width", String(el.offsetWidth + 20));
		mask.setAttribute("height", String(el.offsetHeight + 20));
		svg.append(mask);
		page.append(svg);
		const box = el.getBoundingClientRect(),
			range = document.createRange(),
			value = text.textContent ?? "";
		const step = duration / Math.max(1, value.length);
		for (let i = 0; i < value.length; i++) {
			const c = value[i];
			if (c === " ") continue;
			range.setStart(text, i);
			range.setEnd(text, i + 1);
			const r = range.getBoundingClientRect();
			const path = document.createElementNS(ns, "path");
			path.setAttribute(
				"d",
				strokes[c] ?? strokes[c.toLowerCase()] ?? "M1 2L8 8",
			);
			path.setAttribute(
				"transform",
				"translate(" +
					(r.left - box.left) +
					" " +
					(r.top - box.top) +
					") scale(" +
					r.width / 10 +
					" " +
					r.height / 10 +
					")",
			);
			path.setAttribute("fill", "none");
			path.setAttribute("stroke", "white");
			path.setAttribute("stroke-linecap", "round");
			path.setAttribute("stroke-width", "3.4");
			path.setAttribute("pathLength", "1");
			path.setAttribute("stroke-dasharray", "1");
			// Contain the wet nib in this line, even on overlapping script descenders.
			const line = document.createElementNS(ns, "svg");
			line.setAttribute("y", String(r.top - box.top));
			line.setAttribute("height", String(r.height));
			line.setAttribute("width", String(box.width + 10));
			line.setAttribute(
				"viewBox",
				[0, r.top - box.top, box.width + 10, r.height].join(" "),
			);
			line.setAttribute("overflow", "hidden");
			line.append(path);
			mask.append(line);
			const timing = {
				delay: delay + from + i * step,
				duration: step * 1.65,
				fill: "both" as const,
			};
			animations.push(
				path.animate(
					[
						{ strokeDashoffset: 1, opacity: 0 },
						{ strokeDashoffset: 0.98, opacity: 1, offset: 0.02 },
						{ strokeDashoffset: 0, opacity: 1 },
					],
					timing,
				),
			);
			animations.push(
				path.animate(
					[
						{ strokeWidth: 1.9 },
						{ strokeWidth: 2.9, offset: 0.8 },
						{ strokeWidth: 12 },
					],
					timing,
				),
			);
		}
		el.style.mask = "url(#" + mask.id + ")";
		const clear = () => {
			el.style.removeProperty("mask");
			svg.remove();
		};
		const timer = window.setTimeout(clear, delay + from + duration + step * 2);
		cleanups.push(() => {
			clearTimeout(timer);
			clear();
		});
	};
	const title = page.querySelector("h1"),
		text = page.querySelector<HTMLElement>("[data-entry]");
	const titleTime = Math.min(
		1050,
		Math.max(540, (title?.textContent?.length ?? 0) * 80),
	);
	if (title) ink(title, 0, titleTime);
	if (text)
		ink(text, titleTime, Math.min(1900, (text.textContent?.length ?? 0) * 26));
	const demo = page.querySelector<HTMLElement>("[data-preview]");
	if (demo)
		animations.push(
			demo.animate(
				[
					{
						opacity: 0,
						filter: "sepia(1) contrast(2) blur(4px)",
						clipPath: "ellipse(0% 0% at 45% 50%)",
					},
					{
						opacity: 1,
						filter: "sepia(.7) contrast(1.3) blur(.4px)",
						clipPath: "ellipse(47% 60% at 45% 50%)",
						offset: 0.64,
					},
					{
						opacity: 1,
						filter: "none",
						clipPath: "ellipse(110% 140% at 45% 50%)",
					},
				],
				{
					delay: delay + 260,
					duration: 760,
					fill: "backwards",
					easing: "ease-out",
				},
			),
		);
	const finish = () => {
		cleanups.forEach((fn) => fn());
		animations.forEach((animation) => animation.cancel());
	};
	page.addEventListener("focusin", finish, { once: true });
	return () => {
		page.removeEventListener("focusin", finish);
		finish();
	};
}

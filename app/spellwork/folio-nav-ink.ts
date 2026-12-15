const columns = 160;
const rows = 8;
const linear = Array.from({ length: 256 }, (_, value) => {
	const n = value / 255;
	return n <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4;
});

export function createFolioNavInk(header: HTMLElement) {
	const targets = Array.from(header.querySelectorAll<HTMLElement>(
		"[data-folio-nav-bar] > :is(a, button), nav a",
	)).map((element) => ({ element, left: 0, right: 0, top: 0, bottom: 0 }));
	const strip = document.createElement("canvas");
	strip.width = columns;
	strip.height = rows;
	const ctx = strip.getContext("2d", { willReadFrequently: true });
	let fraction = 0;

	const apply = (element: HTMLElement, tone: string, shield = false) => {
		if (element.dataset.folioNavLabel !== tone) element.dataset.folioNavLabel = tone;
		element.toggleAttribute("data-folio-nav-shield", shield);
	};

	return {
		measure(canvas: DOMRect) {
			const bar = header.getBoundingClientRect();
			fraction = bar.height / canvas.height;
			for (const target of targets) {
				const box = target.element.getBoundingClientRect();
				const inset = target.element.matches("nav a") ? box.height * .24 : 0;
				target.left = Math.max(0, Math.floor((box.left - canvas.left - 4) / canvas.width * columns));
				target.right = Math.min(columns, Math.ceil((box.right - canvas.left + 4) / canvas.width * columns));
				target.top = Math.max(0, Math.floor((box.top + inset - bar.top) / bar.height * rows));
				target.bottom = Math.min(rows, Math.ceil((box.bottom - inset - bar.top) / bar.height * rows));
			}
		},
		paint(canvas: HTMLCanvasElement, nearFront: boolean, fallback: string) {
			// Read only the header strip, and only while a wet edge is nearby.
			if (!ctx || !fraction || !nearFront) {
				for (const { element } of targets) apply(element, fallback);
				return;
			}
			ctx.drawImage(canvas, 0, 0, canvas.width, canvas.height * fraction, 0, 0, columns, rows);
			const { data } = ctx.getImageData(0, 0, columns, rows);
			for (const { element, left, right, top, bottom } of targets) {
				let low = 1, high = 0, sum = 0, count = 0;
				for (let y = top; y < bottom; y++) {
					for (let x = left; x < right; x++) {
						const i = (y * columns + x) * 4;
						const light = .2126 * linear[data[i]] + .7152 * linear[data[i + 1]] + .0722 * linear[data[i + 2]];
						low = Math.min(low, light);
						high = Math.max(high, light);
						sum += light;
						count++;
					}
				}
				if (!count) continue;
				const paper = sum / count > (element.dataset.folioNavLabel === "paper" ? .26 : .36);
				// Don't tween through low-contrast colors: protect only the text the edge touches.
				apply(element, paper ? "paper" : "ink", paper ? low < .46 : high > .10);
			}
		},
		clear() {
			for (const { element } of targets) {
				delete element.dataset.folioNavLabel;
				delete element.dataset.folioNavShield;
			}
		},
	};
}

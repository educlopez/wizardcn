const columns = 384;
const rows = 26;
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
	const mask = document.createElement("canvas");
	mask.width = columns;
	mask.height = rows;
	const maskCtx = mask.getContext("2d");
	const alpha = maskCtx?.createImageData(columns, rows);
	const luminances = new Float32Array(columns * rows);
	let fraction = 0;

	const apply = (element: HTMLElement, tone: string) => {
		if (element.dataset.folioNavLabel !== tone) element.dataset.folioNavLabel = tone;
	};
	const clearMask = () => {
		if (!header.hasAttribute("data-folio-nav-mask")) return;
		header.removeAttribute("data-folio-nav-mask");
		header.style.removeProperty("--folio-nav-mask-image");
	};

	return {
		measure(canvas: DOMRect) {
			const bar = header.getBoundingClientRect();
			fraction = bar.height / canvas.height;
			header.style.setProperty("--folio-nav-mask-size", `${canvas.width}px ${bar.height}px`);
			for (const target of targets) {
				const box = target.element.getBoundingClientRect();
				target.element.style.setProperty("--folio-nav-mask-offset", `${canvas.left - box.left}px ${bar.top - box.top}px`);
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
				clearMask();
				for (const { element } of targets) apply(element, fallback);
				return;
			}
			ctx.drawImage(canvas, 0, 0, canvas.width, canvas.height * fraction, 0, 0, columns, rows);
			const { data } = ctx.getImageData(0, 0, columns, rows);
			let covered = 0;
			for (let i = 0; i < luminances.length; i++) {
				const pixel = i * 4;
				const light = .2126 * linear[data[pixel]] + .7152 * linear[data[pixel + 1]] + .0722 * linear[data[pixel + 2]];
				luminances[i] = light;
				const isPaper = light >= .19;
				if (isPaper) covered++;
				if (alpha) alpha.data[pixel + 3] = isPaper ? 255 : 0;
			}
			// Only the lettering and vector silhouette get masked, never a filled plate.
			if (maskCtx && alpha && covered > 0 && covered < luminances.length) {
				maskCtx.putImageData(alpha, 0, 0);
				header.style.setProperty("--folio-nav-mask-image", `url("${mask.toDataURL()}")`);
				header.setAttribute("data-folio-nav-mask", "");
			} else {
				clearMask();
			}
			for (const { element, left, right, top, bottom } of targets) {
				let sum = 0, count = 0;
				for (let y = top; y < bottom; y++) {
					for (let x = left; x < right; x++) {
						sum += luminances[y * columns + x];
						count++;
					}
				}
				if (!count) continue;
				const paper = sum / count > (element.dataset.folioNavLabel === "paper" ? .26 : .36);
				apply(element, paper ? "paper" : "ink");
			}
		},
		clear() {
			clearMask();
			header.style.removeProperty("--folio-nav-mask-size");
			for (const { element } of targets) {
				delete element.dataset.folioNavLabel;
				element.style.removeProperty("--folio-nav-mask-offset");
			}
		},
	};
}

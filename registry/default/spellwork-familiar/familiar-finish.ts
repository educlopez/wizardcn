import type { CanvasMaterial } from "open-bot-avatar/dom";
import { familiarArt } from "./familiar-art";
import type { FamiliarKind } from "./spellwork-familiar";

/** Decorate the original coat before its pose, ribbons, and state marks are composited. */
export function withFamiliarArt(
	material: CanvasMaterial,
	kind: FamiliarKind,
	onUnavailable: () => void,
): CanvasMaterial {
	const marks = familiarArt[kind].map(
		([color, d]) => [color, new Path2D(d)] as const,
	);
	const coat = document.createElement("canvas");
	const ink = document.createElement("canvas");
	const out = coat.getContext("2d");
	const mask = ink.getContext("2d");
	let failed = false;

	return {
		...material,
		render(shape, view, look, scale) {
			const image = material.render(shape, view, look, scale);
			// State marks have no eyes. Keep them in their original material.
			if (!("eyeZ" in shape) || !look.eyes.length) return image;
			if (!image || !out || !mask) {
				if (!failed) {
					failed = true;
					onUnavailable();
				}
				return image;
			}
			const facing = Math.min(1, Math.max(0, (view.facing - 0.12) / 0.6));
			if (!facing) return image;

			const { size, cx, cy, radius } = image;
			if (coat.width !== size || coat.height !== size) {
				coat.width = coat.height = ink.width = ink.height = size;
			}
			const pixels = size / (radius * 2);
			// The package's projected sprite is centred on the model bounds. Use the same
			// orthographic basis and eye-plane depth so the illustration turns with the body.
			const project = (depth: number, x = 0, y = 0) => {
				const a = view.cY;
				const b = view.sY * view.sP;
				const d = view.cP;
				mask.setTransform(
					pixels * a,
					pixels * b,
					0,
					pixels * d,
					size / 2 + pixels * (a * (x - cx) + view.sY * depth),
					size / 2 +
						pixels * (b * (x - cx) + d * (y - cy) - view.cY * view.sP * depth),
				);
			};
			mask.resetTransform();
			mask.clearRect(0, 0, size, size);
			mask.globalCompositeOperation = "source-over";
			project((shape.eyeZ[0] + shape.eyeZ[1]) / 2);
			for (const [color, path] of marks) {
				mask.fillStyle = color;
				mask.fill(path);
			}
			// Expose the original eyes, including their highlights and changing expressions.
			mask.globalCompositeOperation = "destination-out";
			mask.lineCap = "round";
			mask.lineJoin = "round";
			mask.lineWidth = 3.2;
			look.eyes.forEach(({ mark, dx, dy }, index) => {
				project((shape.eyeZ[index] ?? 0) + 0.8, dx, dy);
				if (mark.shape === "pill") {
					mask.beginPath();
					mask.ellipse(
						mark.x + mark.width / 2,
						mark.y + mark.height / 2,
						mark.width / 2 + 0.8,
						mark.height / 2 + 0.8,
						0,
						0,
						Math.PI * 2,
					);
					mask.fill();
				} else {
					const path = new Path2D(mark.d);
					if (mark.shape === "path") mask.fill(path);
					mask.lineWidth = (mark.shape === "arc" ? mark.strokeWidth : 0) + 3.2;
					mask.stroke(path);
				}
			});

			out.clearRect(0, 0, size, size);
			out.drawImage(
				image.canvas,
				image.x,
				image.y,
				size,
				size,
				0,
				0,
				size,
				size,
			);
			out.globalCompositeOperation = "source-atop";
			out.globalAlpha = facing * (material.id === "glass" ? 0.7 : 0.77);
			out.drawImage(ink, 0, 0);
			// A light enamel pass keeps the marks readable through the clear centre of glass.
			if (material.id === "glass") {
				out.globalCompositeOperation = "source-over";
				out.globalAlpha = facing * 0.25;
				out.drawImage(ink, 0, 0);
			}
			out.globalAlpha = 1;
			out.globalCompositeOperation = "source-over";
			return { ...image, canvas: coat, x: 0, y: 0 };
		},
	};
}

import * as T from "three";

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
const carryPose = { x: .7, y: -1.22, z: 3.25 };
const opening = [
	[-3.8, .25, 1.5, .15],
	[.5, -.18, 2.5, -.12],
	[3.9, .45, .8, -.2],
	[-2.25, -2.05, 2.1, .07],
	[2.8, -1.92, 1.2, -.07],
	[.25, 1.55, .4, .11],
] as const;

export function createFlight(elements: HTMLElement[]) {
	const sheets = elements.map(() => new T.Object3D());
	const widths = elements.map((element) => Number(element.dataset.width) || 260);
	const camera = new T.PerspectiveCamera(42, 1, .1, 80);
	camera.position.z = 16;
	const cursor = new T.Vector2(), pointer = new T.Vector2();
	const pose = new T.Vector3(), rotate = new T.Vector3(), projected = new T.Vector3();
	const count = sheets.length;
	const carryIndex = elements.findIndex((element) => element.dataset.specimen === "dialog");
	let dead = false, carried = false, progress = 0, rest = 0;
	let hover = 0, targetHover = 0, lastTime = 0, focused = -1;
	let width = 0, height = 0;
	function render(p: number, drift = 0) {
		if (dead) return;
		progress = p;
		rest = drift;
		const dt = Math.max(0, Math.min(.09, drift - lastTime));
		lastTime = drift;
		const ease = 1 - Math.exp(-dt * 10);
		cursor.lerp(pointer, ease);
		hover = T.MathUtils.lerp(hover, targetHover, ease);
		const a = camera.aspect;
		const mobile = a < .9;
		const gather = smooth(p / .235);
		const wall = smooth((p - .23) / .23);
		const ring = smooth((p - .57) / .19);
		const turn = p * 4.65;
		const center = mobile ? 0 : 3.2;
		const s = mobile ? .66 : 1;
		const yDesk = mobile ? -.8 : 0;
		const dock = smooth((p - .88) / .12);
		sheets.forEach((card, i) => {
			card.visible = i !== carryIndex || !carried;
			const phase = i * 2.399963;
			const distance = Math.sqrt((i + 1) / count);
			card.position.set(
				Math.cos(phase) * distance * (mobile ? 5.2 : 10.1) + Math.sin(drift * .8 + phase) * .19,
				Math.sin(phase) * distance * 5.25 + yDesk + Math.cos(drift * .73 + phase) * .19,
				Math.sin(phase * 2) * 2.15 + .35,
			);
			card.rotation.set(.21 * Math.cos(phase), .9 * Math.sin(phase), .75 * Math.cos(i * 3.6));
			const anchor = opening[i];
			if (anchor) {
				const [x, y, z, angle] = anchor;
				const sway = Math.sin(drift * 1.25 + phase) * .075;
				card.position.set(x * (mobile ? .57 : 1), y + yDesk + sway, z);
				card.rotation.set(0, .13 * x, angle + sway * .26);
			}
			const fan = (i - (count - 1) / 2) / count;
			const page = fan * 2.72 + p * 2.2;
			card.position.lerp(pose.set(Math.sin(page) * 3.1 * s, Math.sin(page * 1.7) * .56 + yDesk, Math.cos(page) * 2.15), gather);
			card.rotation.x *= 1 - gather;
			card.rotation.y = T.MathUtils.lerp(card.rotation.y, page * 1.19, gather);
			card.rotation.z = T.MathUtils.lerp(card.rotation.z, fan * .82, gather);

			const row = Math.floor(i / 5);
			const column = i % 5;
			const x = (column - 2) * 2.62;
			const y = (1.1 - row) * 2.6;
			const tilt = -.8;
			card.position.lerp(pose.set(
				s * (x * Math.cos(tilt) - y * Math.sin(tilt)) - (mobile ? .85 : 5),
				s * (x * Math.sin(tilt) + y * Math.cos(tilt)) + yDesk + .72,
				-y * .24,
			), wall);
			rotate.set(-.35, .29, tilt);
			card.rotation.x = T.MathUtils.lerp(card.rotation.x, rotate.x, wall);
			card.rotation.y = T.MathUtils.lerp(card.rotation.y, rotate.y, wall);
			card.rotation.z = T.MathUtils.lerp(card.rotation.z, rotate.z, wall);

			const angle = i * Math.PI * 2 / count + turn;
			const layer = i % 2;
			const radius = (layer ? 4.05 : 3.3) * s;
			card.position.lerp(pose.set(
				Math.sin(angle) * radius + center,
				Math.cos(angle) * 1.10 + (layer ? .5 : -.45) + yDesk + Math.sin(angle) * 1.38,
				Math.cos(angle) * radius,
			), ring);
			card.rotation.x = T.MathUtils.lerp(card.rotation.x, .15 + Math.cos(angle) * .25, ring);
			card.rotation.y = T.MathUtils.lerp(card.rotation.y, angle, ring);
			card.rotation.z = T.MathUtils.lerp(card.rotation.z, Math.sin(angle) * .31, ring);
			card.scale.setScalar(s * (i % 5 === 0 ? 1.15 : 1) * (i === focused ? 1 + .055 * hover : 1));
			if (i === focused) card.position.z += .5 * hover;
			if (i === carryIndex && dock > 0) {
				card.position.lerp(pose.set(carryPose.x, carryPose.y, carryPose.z), dock);
				card.rotation.x *= 1 - dock;
				card.rotation.y *= 1 - dock;
				card.rotation.z *= 1 - dock;
				card.scale.setScalar(T.MathUtils.lerp(card.scale.x, s, dock));
			}
		});
		camera.position.x = cursor.x * .65 * (1 - dock);
		camera.position.y = cursor.y * .48 * (1 - dock);
		camera.lookAt(0, 0, 0);
		camera.updateMatrixWorld();
		const pixelUnit = height / (2 * Math.tan(T.MathUtils.degToRad(camera.fov / 2)));
		const interactiveAct = p < .115 || (p >= .72 && p < .985);
		let nearest = 0.13;
		let hit = -1;
		sheets.forEach((card, i) => {
			const element = elements[i];
			const depth = camera.position.distanceTo(card.position);
			projected.copy(card.position).project(camera);
			const x = (projected.x / 2 + .5) * width, y = (.5 - projected.y / 2) * height;
			const peeking = i >= opening.length ? smooth((p - .025) / .12) : 1;
			const side = Math.abs(Math.cos(card.rotation.y));
			const visible = card.visible && peeking > .01 && projected.z < 1;
			const factor = pixelUnit / depth * 2.65 * card.scale.x / widths[i];
			const isControl = element.dataset.interactive === "true";
			const focused = isControl && element.matches(":focus-within");
			const dialogOpen = isControl && element.matches(":has(dialog[open])");
			if (isControl && !element.inert && (focused || dialogOpen || (interactiveAct && element.hasAttribute("data-held")))) return;
			if (isControl) {
				const halfWidth = factor * side * widths[i] / 2;
				element.inert = !interactiveAct || !visible || side * factor < .31
					|| x - halfWidth < 10 || x + halfWidth > width - 10 || y < 72 || y > height - 64;
				if (element.inert) delete element.dataset.held;
			}
			element.style.visibility = visible ? "visible" : "hidden";
			if (!visible) return;
			element.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) translate(-50%,-50%) rotate(${-card.rotation.z.toFixed(3)}rad) skewY(${(-Math.sin(card.rotation.y) * .16).toFixed(3)}rad) scale(${(factor * Math.max(.17, side)).toFixed(4)},${(factor * Math.cos(card.rotation.x)).toFixed(4)})`;
			element.style.setProperty("--specimen-layer", String(Math.round((20 - depth) * 10) + 60));
			element.style.opacity = String(peeking * (.58 + side * .42));
			const distance = Math.hypot(projected.x / 2 - pointer.x, projected.y / 2 - pointer.y);
			if (targetHover && distance < nearest) { nearest = distance; hit = i; }
		});
		focused = hit;
	}
	return {
		carry(value: boolean) {
			if (carried === value) return;
			carried = value;
			render(value ? 1 : progress, rest);
		},
		carryBounds(w: number, h: number) {
			const halfH = Math.tan(T.MathUtils.degToRad(camera.fov / 2)) * (16 - carryPose.z);
			const unit = h / (halfH * 2);
			const scale = w / h < .9 ? .66 : 1;
			return { cx: w / 2 + carryPose.x * unit, cy: h / 2 - carryPose.y * unit, w: 2.65 * scale * unit };
		},
		resize(w: number, h: number) {
			if (!w || !h || (width === w && height === h)) return;
			width = w; height = h;
			camera.aspect = w / h;
			camera.updateProjectionMatrix();
			render(progress, rest);
		},
		paint(p: number, time = 0, x = 0, y = 0, hovered = false) {
			pointer.set(x, y);
			targetHover = hovered ? 1 : 0;
			render(p, time);
		},
		dispose() {
			dead = true;
			elements.forEach((element) => {
				for (const property of ["transform", "opacity", "visibility", "--specimen-layer"]) element.style.removeProperty(property);
				element.inert = element.dataset.interactive !== "true";
				delete element.dataset.held;
			});
		},
	};
}

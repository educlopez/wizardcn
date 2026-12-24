import * as T from "three";
import { toCanvas } from "html-to-image";

// Marginalia printed into the stock, so it bends and casts shadows with the leaf.
function engrave(ctx: CanvasRenderingContext2D, left: boolean) {
	const draw = (path: string) => ctx.stroke(new Path2D(path));
	ctx.save();
	ctx.strokeStyle = "#77421b";
	ctx.globalAlpha = 0.53;
	ctx.lineWidth = 1.7;
	ctx.lineCap = "round";
	ctx.lineJoin = "round";
	ctx.translate(left ? 70 : 812, left ? 960 : 88);
	ctx.rotate(left ? -0.12 : 0.13);
	if (left) {
		draw("M0 104Q24 62 62 0Q35 1 17 30L15 41L9 45Q0 66 6 91 M9 82Q25 76 41 52L32 51L48 43Q60 18 62 0 M14 72L10 58M24 56L21 37M36 40L38 19 M4 106C-22 115-27 90-7 96S38 118 63 101 M64 101Q78 90 81 101T109 101");
		draw("M4 121Q39 118 62 122M25 129Q61 126 78 130");
	} else {
		draw("M-12 8Q0 4 12 8V13H-12Z M-8 13V36Q-8 44-23 56C-55 87-32 119 0 119C32 119 55 87 23 56Q8 44 8 36V13 M-34 75Q0 87 34 75 M-33 84Q0 96 33 84 M-21 98Q-14 108 0 109 M0 3C-42-13 29-20-4-40 M9 58Q19 63 24 68 M-15 58Q-25 64-29 70");
		draw("M-7 141H7M0 134V148 M-19 159Q0 155 18 159 M-12 167Q0 165 12 166");
	}
	ctx.restore();
	ctx.save();
	ctx.translate(left ? 60 : 845, left ? 191 : 973);
	ctx.globalAlpha = 0.32;
	ctx.strokeStyle = "#77421b";
	ctx.lineWidth = 1.5;
	draw("M0 0V72 M-9 12L0 1L9 12L0 23Z M0 34A7 7 0 1 0 0 48A7 7 0 1 0 0 34 M-14 63H14");
	ctx.restore();
}

// The stock is generated independently from the ink. No baked-in binding or dog ears.
function stock(left: boolean) {
	const paper = document.createElement("canvas");
	paper.width = 900;
	paper.height = 1160;
	const ctx = paper.getContext("2d")!;
	const wash = ctx.createLinearGradient(left ? 900 : 0, 0, left ? 0 : 900, 0);
	for (const [x, color] of [
		[0, "#92633b"],
		[0.024, "#c79c65"],
		[0.085, "#e2c28e"],
		[0.42, "#f6e2b9"],
		[0.94, "#efcf99"],
		[1, "#d4ab72"],
	] as const)
		wash.addColorStop(x, color);
	ctx.fillStyle = wash;
	ctx.fillRect(0, 0, 900, 1160);
	const pixels = ctx.getImageData(0, 0, 900, 1160);
	for (let i = 0; i < pixels.data.length; i += 4) {
		const n = (Math.random() - 0.5) * 18;
		for (let j = 0; j < 3; j++) pixels.data[i + j] += n;
	}
	ctx.putImageData(pixels, 0, 0);
	for (let i = 0; i < 800; i++) {
		const x = Math.random() * 900,
			y = Math.random() * 1160;
		ctx.fillStyle = "rgba(110,52,10,.065)";
		ctx.fillRect(x, y, Math.random() * 5, 1.3);
	}
	ctx.strokeStyle = "#95612c80";
	ctx.lineWidth = 1.4;
	const x = left ? 30 : 870,
		sign = left ? 1 : -1;
	for (const y of [32, 1128]) {
		const v = y === 32 ? 1 : -1;
		ctx.beginPath();
		ctx.moveTo(x, y + v * 80);
		ctx.lineTo(x, y);
		ctx.lineTo(x + sign * 80, y);
		ctx.moveTo(x, y + v * 36);
		ctx.quadraticCurveTo(x + sign * 36, y + v * 36, x + sign * 36, y);
		ctx.stroke();
	}
	engrave(ctx, left);
	return paper;
}
const sheets = [stock(true), stock(false)];
export async function capture(node: HTMLElement) {
	return toCanvas(node, {
		pixelRatio: Math.min(devicePixelRatio, 1.6),
		preferredFontFormat: "woff2",
		filter: (el) =>
			!["DIALOG", "IFRAME", "VIDEO", "AUDIO"].includes(el.nodeName) &&
			!(el instanceof Element && el.hasAttribute("data-pen")),
		style: {
			opacity: "1",
			visibility: "visible",
			transform: "none",
			background: "transparent",
		},
	});
}

/** Tooled leather for the front cover. The seal is drawn again once its file arrives. */
function tool(w: number, h: number, ready: () => void) {
	const hide = document.createElement("canvas");
	const k = Math.min(2, devicePixelRatio || 1);
	hide.width = Math.round((w + 12) * k);
	hide.height = Math.round((h + 18) * k);
	const ctx = hide.getContext("2d")!;
	const [W, H] = [hide.width, hide.height];
	const skin = ctx.createLinearGradient(0, 0, W, H);
	skin.addColorStop(0, "#7a2e29");
	skin.addColorStop(0.55, "#5a1d1b");
	skin.addColorStop(1, "#3f1213");
	ctx.fillStyle = skin;
	ctx.fillRect(0, 0, W, H);
	// Pebbled grain: a light and a dark crescent for each pore.
	for (let i = 0; i < (W * H) / 90; i++) {
		const x = Math.random() * W, y = Math.random() * H, r = (0.8 + Math.random() * 1.9) * k;
		ctx.fillStyle = "#1e060730";
		ctx.fillRect(x, y, r, r * 0.6);
		ctx.fillStyle = "#e4a08a16";
		ctx.fillRect(x - k * 0.7, y - k * 0.7, r, r * 0.5);
	}
	const hinge = ctx.createLinearGradient(0, 0, W * 0.11, 0);
	for (const [at, tone] of [[0, "#1405058c"], [0.4, "#ffb59a24"], [0.66, "#14050599"], [0.8, "#ffb59a1f"], [1, "#0000"]] as const)
		hinge.addColorStop(at, tone);
	ctx.fillStyle = hinge;
	ctx.fillRect(0, 0, W * 0.11, H);
	const gold = ctx.createLinearGradient(0, 0, W, H);
	for (const [at, tone] of [[0, "#fff0c6"], [0.25, "#d69e55"], [0.5, "#f6d699"], [0.75, "#a56f33"], [1, "#eabf7c"]] as const)
		gold.addColorStop(at, tone);
	const x0 = W * 0.16, x1 = W * 0.93, y0 = H * 0.06, y1 = H * 0.94;
	const press = (paint: () => void) => {
		// Tooling sinks: a shadow above, a glint below, gold in between.
		for (const [dy, tone] of [[-1.4, "#1c0506"], [1.2, "#c0705d70"]] as const) {
			ctx.save();
			ctx.translate(0, dy * k);
			ctx.strokeStyle = ctx.fillStyle = tone;
			paint();
			ctx.restore();
		}
		ctx.strokeStyle = ctx.fillStyle = gold;
		paint();
	};
	const frame = (inset: number, line: number) => press(() => {
		ctx.lineWidth = line * k;
		ctx.strokeRect(x0 + inset * k, y0 + inset * k, x1 - x0 - 2 * inset * k, y1 - y0 - 2 * inset * k);
	});
	frame(0, 2.6);
	frame(7, 0.9);
	frame(30, 1);
	const r = 46 * k;
	for (const [cx, cy, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]] as const)
		press(() => {
			ctx.save();
			ctx.translate(cx, cy);
			ctx.scale(sx, sy);
			ctx.lineWidth = 1.5 * k;
			ctx.beginPath();
			ctx.moveTo(7 * k, r * 1.5);
			ctx.quadraticCurveTo(r * 0.95, r * 0.95, r * 1.5, 7 * k);
			ctx.moveTo(14 * k, r * 0.92);
			ctx.quadraticCurveTo(r * 0.55, r * 0.55, r * 0.92, 14 * k);
			ctx.stroke();
			ctx.beginPath();
			for (let i = 0; i < 8; i++) {
				const a = (i / 8) * Math.PI * 2, l = (i % 2 ? 2.2 : 8) * k;
				ctx.lineTo(r * 0.44 + Math.cos(a) * l, r * 0.44 + Math.sin(a) * l);
			}
			ctx.fill();
			ctx.restore();
		});
	const middle = (x0 + x1) / 2;
	const title = () => press(() => {
		ctx.textAlign = "center";
		ctx.font = `600 ${Math.round(W * 0.088)}px "WizardCN Cinzel", Georgia, serif`;
		ctx.fillText("SPELLBOOK", middle, H * 0.72);
		ctx.lineWidth = 1.2 * k;
		ctx.beginPath();
		ctx.moveTo(middle - W * 0.16, H * 0.765);
		ctx.lineTo(middle + W * 0.16, H * 0.765);
		ctx.stroke();
	});
	const seal = new Image();
	const side = Math.min(W * 0.36, H * 0.32);
	seal.onload = () => {
		ctx.save();
		ctx.shadowColor = "#0c0203cc";
		ctx.shadowBlur = 16 * k;
		ctx.shadowOffsetY = 7 * k;
		ctx.drawImage(seal, middle - side / 2, H * 0.4 - side / 2, side, side);
		ctx.restore();
		ready();
	};
	seal.src = "/spellwork/art/wizardcn-mark.svg";
	void document.fonts.load('600 40px "WizardCN Cinzel"').catch(() => undefined).then(() => {
		title();
		ready();
	});
	return hide;
}

export function createBook(
	canvas: HTMLCanvasElement,
	w: number,
	h: number,
	single: boolean,
	progress: number,
) {
	const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
	if (!gl) throw Error("WebGL2 unavailable");
	gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
	gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
	const renderer = new T.WebGLRenderer({
		canvas,
		context: gl,
		alpha: true,
		antialias: true,
	});
	renderer.shadowMap.enabled = true;
	renderer.shadowMap.type = T.PCFShadowMap;
	renderer.setPixelRatio(Math.min(2, devicePixelRatio));
	const margin = 86,
		W = single ? w : w / 2;
	renderer.setSize(w + 2 * margin, h + 2 * margin, false);
	const camera = new T.OrthographicCamera(
		-w / 2 - margin,
		w / 2 + margin,
		h / 2 + margin,
		-h / 2 - margin,
		0.1,
		5000,
	);
	camera.position.z = 2200;
	const scene = new T.Scene();
	const light = new T.DirectionalLight(0xfff6e8, 1.45);
	light.position.set(-450, 570, 1200);
	light.castShadow = true;
	light.shadow.mapSize.set(1024, 1024);
	Object.assign(light.shadow.camera, {
		left: -w / 2 - 160,
		right: w / 2 + 160,
		top: h / 2 + 200,
		bottom: -h / 2 - 200,
		near: 1,
		far: 3000,
	});
	light.shadow.camera.updateProjectionMatrix();
	light.shadow.bias = -0.00015;
	light.shadow.radius = 5;
	scene.add(light, new T.AmbientLight(0xffffff, 2.1));
	const textures: T.Texture[] = [];
	// Each half hangs from the spine, so the left one can swing shut over the right.
	const tome = new T.Group(), left = new T.Group(), right = new T.Group();
	tome.add(left, right);
	scene.add(tome);
	const thickness = [0, 0];
	function surface(left: boolean, ink?: HTMLCanvasElement, mirror = false) {
		const sheet = document.createElement("canvas");
		sheet.width = Math.round(W * Math.min(2, devicePixelRatio));
		sheet.height = Math.round(h * Math.min(2, devicePixelRatio));
		const ctx = sheet.getContext("2d")!;
		ctx.drawImage(sheets[left ? 0 : 1], 0, 0, sheet.width, sheet.height);
		if (ink) {
			const sw = single ? ink.width : ink.width / 2;
			ctx.drawImage(
				ink,
				left || single ? 0 : sw,
				0,
				sw,
				ink.height,
				0,
				0,
				sheet.width,
				sheet.height,
			);
		}
		const t = new T.CanvasTexture(sheet);
		t.colorSpace = T.SRGBColorSpace;
		if (mirror) {
			t.repeat.x = -1;
			t.offset.x = 1;
		}
		textures.push(t);
		return t;
	}
	// The third is the back of a right-hand page.
	const blank = [surface(true), surface(false), surface(true, undefined, true)];
	const bases: T.Mesh<T.PlaneGeometry, T.MeshLambertMaterial>[] = [];
	for (const side of single ? [1] : [-1, 1]) {
		const cx = single ? 0 : (side * W) / 2;
		const half = side < 0 ? left : right;
		const depth = 4 + Math.round(9 * (side === 1 ? 1 - progress : progress));
		const board = new T.Mesh(
			new T.BoxGeometry(W + 12, h + 18, 7),
			new T.MeshStandardMaterial({ color: 0x552111, roughness: 0.72 }),
		);
		board.position.set(cx + side * 4, -5, -depth - 6);
		board.castShadow = board.receiveShadow = true;
		half.add(board);
		thickness[side < 0 ? 0 : 1] = depth + 10;
		for (let j = 1; j <= depth; j++) {
			const edge = new T.Mesh(
				new T.BoxGeometry(W, h, 1),
				new T.MeshLambertMaterial({ color: j % 3 === 0 ? 0x94613a : 0xd9ae70 }),
			);
			edge.position.set(cx + side * j * 0.63, -j * 0.76, -j);
			half.add(edge);
		}
		const stockMesh = new T.PlaneGeometry(W, h, 64, 64);
		const xyz = stockMesh.attributes.position;
		for (let i = 0; i < xyz.count; i++) {
			const u = 0.5 + (side * xyz.getX(i)) / W;
			xyz.setZ(i, arch(u));
		}
		stockMesh.computeVertexNormals();
		const base = new T.Mesh(
			stockMesh,
			new T.MeshLambertMaterial({ map: blank[side < 0 ? 0 : 1] }),
		);
		base.material.side = T.DoubleSide;
		base.castShadow = true;
		base.material.shadowSide = T.BackSide;
		base.receiveShadow = true;
		base.position.x = cx;
		half.add(base);
		bases.push(base);
	}
	function arch(u: number) {
		return Math.min(W * 0.04, 18) * Math.sin(Math.PI * Math.pow(u, 0.55));
	}
	const geom = new T.PlaneGeometry(W, h, 96, 80);
	const front = new T.Mesh(geom, new T.MeshLambertMaterial({ map: blank[1] }));
	const back = new T.Mesh(
		geom,
		new T.MeshLambertMaterial({ map: blank[0], side: T.BackSide }),
	);
	front.frustumCulled = back.frustumCulled = false;
	front.castShadow = true;
	front.material.shadowSide = T.DoubleSide;
	scene.add(front, back);
	let direction = 1;

	/* The binding: front cover, spine and a few leaves that follow the cover over. */
	const leather = new T.CanvasTexture(tool(W, h, () => {
		leather.needsUpdate = true;
		if (shown < 1) open(shown);
	}));
	leather.colorSpace = T.SRGBColorSpace;
	leather.anisotropy = 8;
	const face = new T.Mesh(
		new T.PlaneGeometry(W + 12, h + 18),
		new T.MeshStandardMaterial({ map: leather, roughness: 0.62 }),
	);
	face.position.set(-W / 2 - 4, -5, -thickness[0] - 0.2);
	face.rotation.y = Math.PI;
	face.receiveShadow = true;
	const spine = new T.Mesh(
		new T.CylinderGeometry(1, 1, h + 18, 28, 1, false, 0, Math.PI),
		new T.MeshStandardMaterial({ color: 0x4a1a17, roughness: 0.6 }),
	);
	spine.castShadow = true;
	const STEPS = 30;
	const leaves = single ? [] : Array.from({ length: 6 }, () => {
		const leaf = new T.Mesh(
			new T.PlaneGeometry(W, h, STEPS, 1),
			new T.MeshLambertMaterial({ map: blank[1] }),
		);
		const verso = new T.Mesh(leaf.geometry, new T.MeshLambertMaterial({ map: blank[2], side: T.BackSide }));
		leaf.material.shadowSide = T.DoubleSide;
		leaf.castShadow = leaf.receiveShadow = verso.receiveShadow = true;
		leaf.frustumCulled = verso.frustumCulled = false;
		leaf.add(verso);
		return leaf;
	});
	if (!single) {
		left.add(face);
		tome.add(spine, ...leaves);
	}
	const eye = new T.PerspectiveCamera(30, (w + 2 * margin) / (h + 2 * margin), 10, 60000);
	let shown = 1;
	const ramp = (t: number, from: number, length: number) => {
		const v = Math.min(1, Math.max(0, (t - from) / length));
		return v * v * (3 - 2 * v);
	};
	function open(progress: number) {
		shown = progress;
		if (single) return;
		const swing = ramp(progress, 0.06, 0.74), rest = 1 - ramp(progress, 0.1, 0.9);
		front.visible = back.visible = false;
		spine.visible = face.visible = true;
		// A shut book is thick. The halves settle as it opens.
		const bulk = 1 + 1.7 * rest;
		left.scale.z = right.scale.z = bulk;
		const reach = 9 * rest;
		left.rotation.y = Math.PI * (1 - swing);
		left.position.z = reach * (1 - swing);
		bases.forEach((base) => (base.scale.z = 0.08 + 0.92 * swing));
		const [a, b] = thickness.map((d) => d * bulk);
		const span = (a + b + reach) / 2;
		spine.scale.set(3 + 9 * (1 - swing), 1, span * (1 - swing) + 9 * swing);
		spine.rotation.y = -Math.PI - (Math.PI / 2) * swing;
		spine.position.set(-1, -5, ((a - b) / 2) * (1 - swing) - (Math.min(a, b) + 1) * swing);
		leaves.forEach((leaf, n) => {
			const turn = Math.PI * ramp(progress, 0.16 + n * 0.045, 0.6);
			const { position } = leaf.geometry.attributes;
			leaf.visible = turn > 0;
			let x = 0, z = 0;
			for (let i = 0; i <= STEPS; i++) {
				const u = i / STEPS;
				const flat = arch(u) * Math.abs(Math.cos(turn)) ** 3 * (0.08 + 0.92 * swing);
				const lift = 1.2 + (turn > Math.PI / 2 ? n : leaves.length - n) * 0.5;
				for (const row of [i, i + STEPS + 1])
					position.setXYZ(row, x, row === i ? h / 2 : -h / 2, z + flat + lift);
				// The free edge trails behind the binding, as paper does.
				const angle = Math.max(0, turn - Math.sin(turn) * (0.15 + 0.95 * u * u));
				x += (Math.cos(angle) * W) / STEPS;
				z += (Math.sin(angle) * W) / STEPS;
			}
			position.needsUpdate = true;
			leaf.geometry.computeVertexNormals();
		});
		tome.position.x = (-W / 2) * (1 - ramp(progress, 0.06, 0.74));
		tome.rotation.set(-0.5 * rest, 0.16 * rest, -0.045 * rest);
		// The lens grows longer until it matches the flat view used for reading.
		const distance = 2900 / Math.max(0.05, rest) ;
		eye.position.z = distance;
		eye.near = distance / 4;
		eye.far = distance * 2;
		eye.fov = (2 * Math.atan((h / 2 + margin) / distance) * 180) / Math.PI;
		eye.updateProjectionMatrix();
		renderer.render(scene, eye);
	}
	function lie() {
		shown = 1;
		tome.position.set(0, 0, 0);
		tome.rotation.set(0, 0, 0);
		left.rotation.y = left.position.z = 0;
		left.scale.z = right.scale.z = 1;
		bases.forEach((base) => (base.scale.z = 1));
		spine.visible = face.visible = false;
		for (const leaf of leaves) leaf.visible = false;
	}
	// Roll just the free corner of the actual resting mesh; the book block
	// underneath remains in place. Never draw a separate floating triangle.
	let hoverFrame = 0,
		aim = 0,
		lift = 0;
	function corner(value: number) {
		bases.forEach((base, i) => {
			const side = single ? Math.sign(value) || 1 : i === 0 ? -1 : 1;
			const { position, uv } = base.geometry.attributes;
			const size = Math.max(0, value * side) * Math.min(112, W * 0.26);
			const r = Math.max(1, size * 0.31);
			for (let j = 0; j < position.count; j++) {
				const u = uv.getX(j),
					v = uv.getY(j);
				const x = W * (side === 1 ? u : 1 - u);
				const dist = Math.max(0, (size - (W - x) - h * v) * Math.SQRT1_2);
				const a = dist / r;
				const retreat = (dist - r * Math.sin(a)) * Math.SQRT1_2;
				position.setXYZ(
					j,
					(u - 0.5) * W - side * retreat,
					(v - 0.5) * h + retreat,
					arch(single ? u : x / W) + r * (1 - Math.cos(a)),
				);
			}
			position.needsUpdate = true;
			base.geometry.computeVertexNormals();
		});
	}
	function hover(to: number) {
		if (aim === to) return;
		aim = to;
		cancelAnimationFrame(hoverFrame);
		const from = lift,
			start = performance.now();
		function step(now: number) {
			const p = Math.min(1, Math.max(0, (now - start) / 240));
			lift = from + (to - from) * (1 - (1 - p) ** 3);
			corner(lift);
			renderer.render(scene, camera);
			if (p < 1) hoverFrame = requestAnimationFrame(step);
		}
		hoverFrame = requestAnimationFrame(step);
	}
	function rest() {
		cancelAnimationFrame(hoverFrame);
		if (lift) corner(0);
		aim = lift = 0;
	}
	function idle() {
		rest();
		lie();
		front.visible = back.visible = false;
		bases.forEach((base, i) => (base.material.map = blank[single ? 1 : i]));
		renderer.render(scene, camera);
		while (textures.length > 3) textures.pop()?.dispose();
	}
	idle();
	return {
		idle,
		hover,
		open,
		prepare(dir: number, current: HTMLCanvasElement, next: HTMLCanvasElement) {
			rest();
			direction = dir;
			const left = dir < 0;
			front.material.map = surface(left, current);
			back.material.map = surface(!left, next, true);
			bases.forEach(
				(base, i) =>
					(base.material.map = surface(
						!single && i === 0,
						single || (i === 0) === left ? next : current,
					)),
			);
		},
		draw(p: number, rise: number) {
			front.visible = back.visible = true;
			const dx = 2 * W * p,
				dy = Math.min(
					Math.max(0, rise),
					Math.sqrt(Math.max(0, dx * (2 * W - dx))),
				);
			const d = Math.hypot(dx, dy),
				nx = d ? dx / d : 1,
				ny = d ? dy / d : 0;
			const crease = W * nx + h * ny - d / 2;
			const radius = Math.max(
				0.001,
				Math.min(
					W * 0.135,
					d * 0.21,
					(1 - p) * W * 0.45,
					Math.max(0, crease - h * ny) * 0.6,
				),
			);
			const arc = (radius * Math.PI) / 2;
			const pos = geom.attributes.position,
				uv = geom.attributes.uv;
			const dir = direction;
			for (let i = 0; i < pos.count; i++) {
				const x = W * (dir > 0 ? uv.getX(i) : 1 - uv.getX(i)),
					y = h * (1 - uv.getY(i));
				const t = x * nx + y * ny - crease;
				// Preserve arc length through the cylindrical fold; the two planar
				// portions join it tangentially. The binding itself never moves.
				const a = Math.max(0, Math.min(Math.PI, (t + arc) / radius));
				const shift =
					t <= -arc ? 0 : t >= arc ? -2 * t : radius * Math.sin(a) - arc - t;
				const z = radius * (1 - Math.cos(a));
				const X = dir * (x + nx * shift - (single ? W / 2 : 0)),
					Y = h / 2 - y - ny * shift;
				pos.setXYZ(
					i,
					X,
					Y,
					z + arch(Math.min(1, Math.abs(x + nx * shift) / W)) + 1,
				);
			}
			pos.needsUpdate = true;
			geom.computeVertexNormals();

			renderer.render(scene, camera);
		},
		dispose() {
			cancelAnimationFrame(hoverFrame);
			scene.traverse((obj) => {
				if (obj instanceof T.Mesh) {
					obj.geometry.dispose();
					obj.material.dispose();
				}
			});
			textures.forEach((t) => t.dispose());
			leather.dispose();
			light.shadow.dispose();
			renderer.dispose();
		},
	};
}

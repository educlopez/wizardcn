const ns = "http://www.w3.org/2000/svg";
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const forced = matchMedia("(forced-colors: active)");
const active = new Map();
const easing = "cubic-bezier(.16,.68,.26,1)";
const tones = {
	ink: ["#e6f3fa", "#68bfeb", "#ffcb91"],
	wax: ["#fff2c0", "#ff986f", "#ffc583"],
	feather: ["#e9f2f7", "#52b3e2", "#c3e2f3"],
	prism: ["#fff1c0", "#ffb27a", "#f9cf88"],
	seal: ["#e6f4ff", "#54b1dd", "#ffca9b"],
	rails: ["#d9fbff", "#77bfff", "#f9c089"],
};
function node(tag, attrs = {}) {
	const shape = document.createElementNS(ns, tag);
	for (const [key, value] of Object.entries(attrs))
		shape.setAttribute(key, value);
	return shape;
}
function attach(parent, tag, attrs) {
	const shape = node(tag, attrs);
	parent.append(shape);
	return shape;
}

function stop(host) {
	const previous = active.get(host);
	if (!previous) return;
	active.delete(host);
	clearTimeout(previous.timer);
	previous.layer.remove();
}
function reset() {
	if (calm.matches || forced.matches || document.hidden)
		for (const host of active.keys()) stop(host);
}
calm.addEventListener("change", reset);
forced.addEventListener("change", reset);
document.addEventListener("visibilitychange", reset);

function animate(shape, frames, options) {
	shape.animate(frames, { fill: "both", easing, ...options });
}
function curve(layer, d, colors, delay = 0, duration = 570, thickness = 1.65) {
	for (const [i, color] of [colors[1], colors[0]].entries()) {
		const path = attach(layer, "path", {
			d,
			pathLength: 100,
			fill: "none",
			stroke: color,
			"stroke-width": i === 0 ? thickness * 4.5 : thickness,
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			class: i === 0 ? "light-halo" : "light-filament",
		});
		animate(
			path,
			[
				{ strokeDasharray: "0 100", strokeDashoffset: 0, opacity: 0 },
				{
					strokeDasharray: "21 100",
					strokeDashoffset: -13,
					opacity: i === 0 ? 0.85 : 1,
					offset: 0.21,
				},
				{
					strokeDasharray: "29 100",
					strokeDashoffset: -54,
					opacity: i === 0 ? 0.64 : 0.97,
					offset: 0.68,
				},
				{ strokeDasharray: "4 100", strokeDashoffset: -96, opacity: 0 },
			],
			{ duration, delay },
		);
	}
}
function ring(layer, x, y, r, colors, delay = 0, duration = 510) {
	const element = attach(layer, "circle", {
		cx: x,
		cy: y,
		r,
		fill: "none",
		stroke: colors[1],
		"stroke-width": 1.1,
		class: "light-ring",
	});
	animate(
		element,
		[
			{
				transform: `translate(${x}px,${y}px) scale(.34) translate(${-x}px,${-y}px)`,
				opacity: 0,
			},
			{ opacity: 0.95, offset: 0.17 },
			{
				transform: `translate(${x}px,${y}px) scale(1.13) translate(${-x}px,${-y}px)`,
				opacity: 0,
			},
		],
		{ duration, delay },
	);
}
function dust(
	layer,
	x,
	y,
	colors,
	{ count = 9, spread = 26, arc = 0, fan = Math.PI * 2, delay = 0 } = {},
) {
	for (let i = 0; i < count; i++) {
		const angle = arc + (fan * (i + 0.3)) / count + Math.sin(i * 9) * 0.13;
		const distance = spread * (0.43 + (0.56 * ((i * 17) % 11)) / 10);
		const dx = Math.cos(angle) * distance,
			dy = Math.sin(angle) * distance;
		const size = i % 4 === 0 ? 2.8 : 1.55,
			flight = 320 + ((i * 29) % 170);
		const trace = attach(layer, "path", {
			d: `M${x} ${y - size * 1.6}q0 ${size * 1.4} ${size} ${size * 1.6}q${-size} ${size * 0.2} ${-size} ${size * 1.6}q0 ${-size * 1.4} ${-size} ${-size * 1.6}q${size} ${-size * 0.2} ${size} ${-size * 1.6}Z`,
			fill: colors[i % 3 === 0 ? 2 : 0],
			class: "light-spark",
		});
		animate(
			trace,
			[
				{ transform: "translate(0,0)", opacity: 0 },
				{ opacity: 1, offset: 0.15 },
				{ transform: `translate(${dx}px,${dy}px)`, opacity: 0 },
			],
			{ duration: flight, delay: delay + ((i * 23) % 74) },
		);
	}
}
function flash(layer, x, y, r, colors, duration = 360) {
	const element = attach(layer, "circle", {
		cx: x,
		cy: y,
		r,
		fill: colors[1],
		class: "light-bloom",
	});
	animate(
		element,
		[{ opacity: 0.08 }, { opacity: 0.84, offset: 0.21 }, { opacity: 0 }],
		{ duration },
	);
}
const scenes = {
	edge(g, w, h, c) {
		const x = 6,
			y = h - 6,
			start = Math.max(x, w - 28);
		flash(g, start, 13, 12, c);
		curve(
			g,
			`M${start} 7H9Q5 7 5 12V${y - 4}Q5 ${y} 10 ${y}H${w - 8}`,
			c,
			0,
			500,
		);
		curve(
			g,
			`M${start} 7H${w - 10}Q${w - 5} 7 ${w - 5} 11V${y - 5}Q${w - 5} ${y} ${w - 10} ${y}H${x + 4}`,
			c,
			38,
			575,
		);
		dust(g, start, 11, c, { count: 6, spread: 22, arc: -2.95, fan: 2.9 });
		dust(g, x + 3, y, c, {
			count: 6,
			spread: 23,
			arc: 0.2,
			fan: 2.55,
			delay: 115,
		});
	},
	stamp(g, w, h, c) {
		const x = w / 2,
			y = h / 2;
		flash(g, x, y, 12, c);
		ring(g, x, y, 20, c);
		ring(g, x, y, 25, c, 62);
		dust(g, x, y, c, { count: 12, spread: 29, delay: 26 });
	},
	lift(g, w, h, c, o) {
		const x = o.reverse ? w - 14 : 14,
			y = h / 2,
			z = w - x;
		flash(g, x, y, 13, c);
		curve(
			g,
			`M${x} ${y}Q${w * 0.5} ${y - 42} ${z} ${y - 8}Q${w * 0.65} ${y + 15} ${w * 0.4} ${y - 5}`,
			c,
			0,
			540,
			2,
		);
		ring(g, z, y - 6, 13, c, 100, 390);
		dust(g, z, y - 5, c, {
			count: 9,
			spread: 28,
			arc: -Math.PI,
			fan: Math.PI,
			delay: 98,
		});
	},
	beam(g, w, h, c, o) {
		const x = 9 + (w - 18) * o.fraction,
			y = h / 2;
		flash(g, x, y, 14, c, 270);
		for (const dir of [-1, 1]) {
			const z = x + dir * 27;
			curve(
				g,
				`M${x} ${y}q${dir * 11} -14 ${dir * 18} -4t${z - x - dir * 18} 3`,
				c,
				0,
				280,
				1.3,
			);
		}
		dust(g, x, y, c, { count: 5, spread: 23, arc: -Math.PI, fan: Math.PI });
	},
	seal(g, w, h, c, o) {
		const x = o.origin?.x ?? 49,
			y = o.origin?.y ?? 49;
		flash(g, x, y, 34, c, 475);
		ring(g, x, y, 37, c, 0, 610);
		ring(g, x, y, 55, c, 78, 610);
		dust(g, x, y, c, { count: 16, spread: 72, delay: 36 });
		const rim = attach(g, "rect", {
			x: 7,
			y: 7,
			width: Math.max(1, w - 14),
			height: Math.max(1, h - 14),
			rx: 4,
			fill: "none",
			stroke: c[1],
			"stroke-width": 2,
			class: "light-filament",
		});
		animate(
			rim,
			[{ opacity: 0 }, { opacity: 0.8, offset: 0.19 }, { opacity: 0 }],
			{
				duration: 520,
				delay: 93,
			},
		);
		curve(g, `M${x} 12H${w - 13}V${Math.max(14, h - 13)}H13`, c, 24, 685, 2);
		curve(g, `M${x} 12H13V${Math.max(14, h - 13)}H${w - 13}`, c, 50, 685, 2);
	},
	rails(g, w, h, c) {
		const x = 13,
			low = Math.max(36, h - 16);
		flash(g, x, 32, 28, c);
		curve(g, `M${w - 7} 11H${x}V${low}H${w - 7}`, c, 0, 655, 2.1);
		curve(g, `M${w - 7} 19H${x + 7}V${low - 7}H${w - 7}`, c, 56, 625, 1.35);
		for (const [i, y] of [
			34,
			Math.round(h * 0.42),
			Math.round(h * 0.69),
			low,
		].entries()) {
			dust(g, x, y, c, {
				count: 7,
				spread: 31,
				arc: -1,
				fan: 2.15,
				delay: 90 + i * 74,
			});
		}
	},
	unfold(g, w, h, c) {
		flash(g, 13, 13, 16, c);
		curve(g, `M13 13H${w - 8}V${Math.max(18, h - 8)}H8`, c, 0, 630, 1.8);
		curve(g, `M13 13H8V${Math.max(18, h - 8)}H${w - 8}`, c, 21, 540, 1.1);
		dust(g, 13, 14, c, {
			count: 9,
			spread: 34,
			arc: -1.6,
			fan: 3.3,
			delay: 34,
		});
	},
	rune(g, w, h, c, o) {
		const x = o.origin?.x ?? w / 2,
			y = o.origin?.y ?? h / 2,
			r = Math.min(13, w * 0.25, h * 0.32);
		flash(g, x, y, r * 1.4, c, 300);
		curve(
			g,
			`M${x} ${y - r}L${x + r} ${y} ${x} ${y + r} ${x - r} ${y}Z`,
			c,
			0,
			350,
			1.3,
		);
		for (const dir of [-1, 1]) {
			curve(
				g,
				`M${x + dir * r} ${y}q${dir * 4} -7 ${dir * 13} -4`,
				c,
				70,
				270,
				1.05,
			);
		}
		dust(g, x, y, c, { count: 5, spread: Math.max(r, 18), delay: 55 });
	},
	trace(g, w, h, c, o) {
		const y = h - 5,
			a = o.reverse ? w - 7 : 7,
			b = o.reverse ? 7 : w - 7;
		curve(g, `M${a} ${y}H${w * 0.43}l5 -4 5 4H${b}`, c, 0, 335, 1.35);
		flash(g, b, y - 2, 9, c, 300);
		dust(g, b, y - 2, c, { count: 4, spread: 14, delay: 58 });
	},
	leaf(g, w, h, c, o) {
		const x = o.reverse ? w - 9 : 9,
			end = o.reverse ? 9 : w - 9,
			y = 9;
		flash(g, x, y, 10, c, 310);
		curve(
			g,
			`M${x} ${y}Q${w * 0.45} ${Math.min(40, h * 0.24)} ${end} 5`,
			c,
			0,
			565,
			1.7,
		);
		curve(
			g,
			`M${x} ${y}Q${w * 0.55} 3 ${end} ${Math.min(26, h * 0.16)}`,
			c,
			36,
			490,
			1.05,
		);
		dust(g, end, y, c, {
			count: 7,
			spread: 24,
			arc: 1.55,
			fan: 2.1,
			delay: 98,
		});
	},
	lattice(g, w, h, c, o) {
		const count = Math.min(16, Math.max(1, Math.trunc(o.count ?? 6)));
		const y = h * (o.baseline ?? 0.43),
			step = w / count;
		const xs = Array.from({ length: count - 1 }, (_, i) => step * (i + 1));
		const joints = xs.map((x, i) => `L${x} ${y + (i % 2 ? 3 : -3)}`).join("");
		curve(
			g,
			`M${step * 0.18} ${y}${joints}L${w - step * 0.18} ${y}`,
			c,
			0,
			455,
			1.5,
		);
		xs.forEach((x, i) => flash(g, x, y, 8, c, 280 + i * 22));
	},
};

export function spark(host, scene, options = {}) {
	if (
		!host ||
		calm.matches ||
		forced.matches ||
		document.hidden ||
		!host.isConnected ||
		!scenes[scene]
	)
		return;
	const { width: w, height: h } = host.getBoundingClientRect();
	if (w < 1 || h < 1) return;
	stop(host);
	// A local, inert surface. No body overlay, hit target or layout changes.
	if (host.localName !== "dialog") host.classList.add("light-host");
	const layer = node("svg", {
		viewBox: `0 0 ${w} ${h}`,
		class: "control-light",
		focusable: "false",
		"aria-hidden": "true",
		"data-scene": scene,
	});
	host.append(layer);
	const palette = tones[options.tone || scene] || tones.ink;
	scenes[scene](layer, w, h, palette, options);
	const timer = setTimeout(() => stop(host), 860);
	active.set(host, { layer, timer });
}

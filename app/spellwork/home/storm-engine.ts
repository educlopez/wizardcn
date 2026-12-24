/* A night storm the camera flies through, with a cast metal seal on the way.
   The clouds are marched through a small tiling noise volume made once on load.
   They are soft, so they are drawn small and stretched; the seal is drawn over them at full size. */
const VERTEX = `#version 300 es
void main() { vec2 v = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(v * 2. - 1., 0., 1.); }`;

const COMMON = `#version 300 es
precision highp float; precision highp sampler3D;
uniform vec2 uSize; uniform float uTime, uTravel, uSeal, uFade, uCalm, uFlash, uClear;
uniform vec3 uBolt; uniform vec2 uSway, uTurn; uniform sampler3D uNoise;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec3 ahead(vec2 uv) { float roll = uSway.x * .12; vec3 rd = normalize(vec3(uv, 1.75)); rd.xy = mat2(cos(roll), -sin(roll), sin(roll), cos(roll)) * rd.xy; return rd; }
vec2 spot() { return (gl_FragCoord.xy * 2. - uSize) / min(uSize.y, uSize.x * .82); }`;

/* Two pictures of the same clouds: what hangs in front of the seal, and all of it. Alpha is what still shows through. */
const CLOUDS = `${COMMON}
layout(location = 0) out vec4 oNear; layout(location = 1) out vec4 oAll;
float cloud(vec3 p) {
  p += vec3(uTime * .05, uTime * .018, 0.);
  float n = texture(uNoise, p * .085).r * .56 + texture(uNoise, p * .21 + .3).r * .29 + texture(uNoise, p * .63 + .7).r * .15;
  return n;
}
float density(vec3 p) {
  // Thinner along the way ahead, so whatever is coming can be seen.
  float lane = exp(-dot(p.xy * vec2(.62, .85), p.xy * vec2(.62, .85))) * mix(.15, .08, uCalm) * (1. - smoothstep(7.5, 11.5, p.z - uTravel));
  return clamp((cloud(p) - .47 - lane) * 5.2, 0., 1.);
}
void main() {
  vec3 ro = vec3(uSway.x, uSway.y, uTravel), rd = ahead(spot());
  float far = 13., step0 = mix(.20, .26, uCalm), t = step0 * hash(gl_FragCoord.xy + fract(uTime) * 61.), through = 1.; vec3 col = vec3(0.);
  vec3 moon = normalize(vec3(-.5, .8, .35)); oNear = vec4(0., 0., 0., 1.);
  for (int i = 0; i < 38; i++) {
    if (t > far || through < .03) break;
    vec3 p = ro + rd * t; float d = density(p); if (p.z < uSeal + .3) d *= 1. - uClear;
    if (d > .004) {
      float shade = exp(-density(p + moon * .7) * 1.9 - d * .5), a = 1. - exp(-d * (step0 + t * .045) * 2.6);
      vec3 lit = mix(vec3(.008, .014, .023), vec3(.120, .165, .215), shade * shade * (.55 + .45 * smoothstep(-2., 3., p.y)));
      vec3 b = p - uBolt; lit += vec3(.62, .76, 1.) * uFlash * 1.7 / (1. + dot(b, b) * .22) * (.35 + .65 * shade);
      // Fresh cloud just in front of the lens would hide everything.
      a *= smoothstep(.05, .9, t); col += lit * a * through; through *= 1. - a;
    }
    if (p.z < uSeal) oNear = vec4(col, through);
    t += step0 + t * .045;
  }
  oAll = vec4(col, through);
}`;

const PICTURE = `${COMMON}
uniform sampler2D uNear, uAll; out vec4 o;
float seg(vec2 p, vec2 a, vec2 b) { vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)); }
// The seal, seen from the front: a poured rim, a fine inner ring and the letter.
float outline(vec2 p) {
  float r = length(p), a = atan(p.y, p.x), edge = 1.02 + .040 * sin(a * 6. + .6) + .022 * sin(a * 11. + 2.) + .015 * sin(a * 3.);
  float rim = max(r - edge, .800 - r), ring = abs(r - .735) - .016;
  p.x = abs(p.x); float w = min(seg(p, vec2(.545, .335), vec2(.270, -.420)), seg(p, vec2(.270, -.420), vec2(0., .100))) - .072;
  float serif = max(abs(p.y - .345) - .026, abs(p.x - .545) - .150);
  // Two bars tie the letter to the rim.
  float tie = max(abs(p.y + .420 + (p.x - .27) * .3) - .030, abs(p.x - .515) - .235);
  return min(min(rim, ring), min(min(w, serif), tie));
}
float seal(vec3 p) { float d = outline(p.xy), h = .13 + .035 * smoothstep(0., -.09, d); vec2 w = vec2(d, abs(p.z) - h); return min(max(w.x, w.y), 0.) + length(max(w, 0.)) - .012; }
vec3 facing(vec3 q) { vec2 c = cos(uTurn), s = sin(uTurn); q.xz = mat2(c.x, s.x, -s.x, c.x) * q.xz; q.yz = mat2(c.y, s.y, -s.y, c.y) * q.yz; return q; }
float hung(vec3 q) { return seal(facing(q)); }
void main() {
  vec2 uv = spot(), at = gl_FragCoord.xy / uSize;
  vec3 ro = vec3(uSway.x, uSway.y, uTravel), rd = ahead(uv);
  vec4 all = texture(uAll, at);
  vec3 col = all.rgb + (mix(vec3(.014, .022, .032), vec3(.040, .058, .080), smoothstep(-.8, 1.1, uv.y)) + vec3(.2, .27, .4) * uFlash * .25) * all.a;
  // The seal only fills a thin slab, so it is marched there and nowhere else.
  float slab = .2 + 1.1 * (abs(uTurn.x) + abs(uTurn.y)), enter = (uSeal - slab - ro.z) / rd.z, leave = (uSeal + slab - ro.z) / rd.z;
  vec3 middle = ro + rd * max(0., (uSeal - ro.z) / rd.z);
  if (leave > 0. && uCalm < .5 && dot(middle.xy, middle.xy) < 2.2) {
    float t = max(enter, .02), least = 9., hit = t, pixel = 2. / (1.75 * min(uSize.y, uSize.x * .82));
    for (int i = 0; i < 48; i++) { vec3 q = ro + rd * t - vec3(0., 0., uSeal); float d = hung(q); if (d < least) { least = d; hit = t; } if (d < .0008) break; t += d * .8; if (t > leave) break; }
    // A ray that only just misses covers part of its pixel.
    float cover = 1. - smoothstep(.0012, .0012 + pixel * hit * 1.1, least);
    if (cover > 0.) {
      vec3 q = ro + rd * hit - vec3(0., 0., uSeal); vec2 e = vec2(1., -1.) * max(.003, pixel * hit);
      vec3 n = normalize(e.xyy * hung(q + e.xyy) + e.yyx * hung(q + e.yyx) + e.yxy * hung(q + e.yxy) + e.xxx * hung(q + e.xxx));
      q = facing(q); float pit = texture(uNoise, q * 1.7).r, scratch = texture(uNoise, vec3(q.x * 9., q.y * .9, q.z)).r;
      n = normalize(n + (vec3(texture(uNoise, q * 3.1).r, texture(uNoise, q * 3.1 + .4).r, .5) - .5) * .34);
      vec3 r = reflect(rd, n), key = normalize(vec3(-.55, .75, -.55)); float up = r.y * .5 + .5;
      vec3 sky = mix(vec3(.010, .014, .020), vec3(.20, .25, .31), smoothstep(.42, .95, up)) + vec3(.62, .72, .84) * pow(max(0., dot(r, key)), 9.);
      vec3 tint = mix(vec3(.56, .58, .60), vec3(.80, .60, .36), smoothstep(.45, .75, pit) * .55);
      vec3 metal = sky * tint * (.55 + .8 * scratch) * mix(.45, 1., smoothstep(.35, .6, pit));
      metal += tint * max(0., dot(n, key)) * .11;
      vec3 bolt = uBolt - (ro + rd * hit); metal += tint * vec3(.75, .88, 1.) * uFlash * (max(0., dot(n, normalize(bolt))) * .7 + pow(max(0., dot(r, normalize(bolt))), 14.) * 1.6);
      vec4 near = texture(uNear, at); col = mix(col, near.rgb + metal * (1. + uClear * 1.1) * near.a, cover);
    }
  }
  col *= mix(1., .74, uCalm); float v = length(uv * vec2(.52, .72)); col *= 1. - .55 * smoothstep(.45, 1.35, v);
  col = 1. - exp(-col * 1.7); col = pow(col, vec3(1. / 1.75)); col += (hash(gl_FragCoord.xy + uTime) - .5) * .018;
  o = vec4(col * uFade, 1.);
}`;

function volume(gl: WebGL2RenderingContext) {
	const n = 48;
	const data = new Float32Array(n * n * n);
	for (const [cells, weight] of [[6, 0.55], [12, 0.29], [24, 0.16]] as const) {
		const lattice = Float32Array.from({ length: cells ** 3 }, () => Math.random());
		const at = (x: number, y: number, z: number) => lattice[((z % cells) * cells + (y % cells)) * cells + (x % cells)];
		const axis = Array.from({ length: n }, (_, i) => {
			const v = (i / n) * cells, f = v - Math.floor(v);
			return [Math.floor(v), f * f * (3 - 2 * f)] as const;
		});
		let i = 0;
		for (const [z, fz] of axis) for (const [y, fy] of axis) for (const [x, fx] of axis) {
			const row = (yy: number, zz: number) => at(x, yy, zz) * (1 - fx) + at(x + 1, yy, zz) * fx;
			const face = (zz: number) => row(y, zz) * (1 - fy) + row(y + 1, zz) * fy;
			data[i++] += (face(z) * (1 - fz) + face(z + 1) * fz) * weight;
		}
	}
	gl.bindTexture(gl.TEXTURE_3D, gl.createTexture());
	gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
	gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, n, n, n, 0, gl.RED, gl.UNSIGNED_BYTE, Uint8Array.from(data, (v) => v * 255));
	for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.REPEAT], [gl.TEXTURE_WRAP_R, gl.REPEAT]])
		gl.texParameteri(gl.TEXTURE_3D, key, value);
}

const NAMES = ["uSize", "uTime", "uTravel", "uSeal", "uFade", "uCalm", "uFlash", "uBolt", "uSway", "uTurn", "uClear"] as const;
/** Seconds from black to the emblem at rest. */
export const FLIGHT = 7;
const PASS = 3.7;
const bolts = [[0.95, -2.2, 1.6, 6.5, 0.8], [2.35, 1.9, 1.1, 5, 1], [4.5, -1.2, 0.8, 5, 0.9], [5.75, 0.4, 1.5, 7, 1.15]] as const;
const ramp = (t: number, a: number, b: number) => {
	const v = Math.min(1, Math.max(0, (t - a) / (b - a)));
	return v * v * (3 - 2 * v);
};

export type Storm = { skip: () => void; dispose: () => void };
type Sky = {
	time: number; travel: number; seal: number; fade: number; calm: number; flash: number;
	bolt: readonly [number, number, number]; sway: readonly [number, number]; turn?: readonly [number, number]; clear?: number;
};

/** A sky on a canvas: its program, its size and how much detail the machine can afford. */
function openSky(canvas: HTMLCanvasElement) {
	const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, powerPreference: "high-performance" });
	if (!gl) return null;
	const link = (fragment: string) => {
		const program = gl.createProgram();
		for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]] as const) {
			const shader = gl.createShader(type);
			if (!shader) return null;
			gl.shaderSource(shader, source);
			gl.compileShader(shader);
			gl.attachShader(program, shader);
		}
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
		return { program, at: Object.fromEntries(NAMES.map((n) => [n, gl.getUniformLocation(program, n)])) };
	};
	const clouds = link(CLOUDS), picture = link(PICTURE);
	if (!clouds || !picture) return null;
	const deep = gl.getExtension("EXT_color_buffer_float") ?? gl.getExtension("EXT_color_buffer_half_float");
	gl.activeTexture(gl.TEXTURE0);
	volume(gl);
	const buffer = gl.createFramebuffer();
	gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
	const layers = [0, 1].map((i) => {
		const texture = gl.createTexture();
		gl.activeTexture(gl.TEXTURE1 + i);
		gl.bindTexture(gl.TEXTURE_2D, texture);
		for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]])
			gl.texParameteri(gl.TEXTURE_2D, key, value);
		gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, texture, 0);
		return gl.TEXTURE1 + i;
	});
	gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
	gl.useProgram(picture.program);
	gl.uniform1i(gl.getUniformLocation(picture.program, "uNear"), 1);
	gl.uniform1i(gl.getUniformLocation(picture.program, "uAll"), 2);
	const touch = matchMedia("(pointer: coarse)").matches;
	let scale = 1, fine = 1, cost = 0, soft = [1, 1];
	const size = () => {
		const { offsetWidth: w, offsetHeight: h } = canvas;
		const area = Math.max(1, w * h);
		const sharp = Math.min(devicePixelRatio, 2, Math.sqrt((touch ? 1.3e6 : 3.2e6) / area)) * fine;
		canvas.width = Math.max(1, Math.round(w * sharp));
		canvas.height = Math.max(1, Math.round(h * sharp));
		const ratio = Math.min(1, Math.sqrt((touch ? 330000 : 560000) / area)) * scale;
		soft = [Math.max(1, Math.round(w * ratio)), Math.max(1, Math.round(h * ratio))];
		for (const unit of layers) {
			gl.activeTexture(unit);
			if (deep) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, soft[0], soft[1], 0, gl.RGBA, gl.HALF_FLOAT, null);
			else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, soft[0], soft[1], 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
		}
	};
	let scrolled = -1e4;
	const moving = () => { scrolled = performance.now(); };
	if (touch) addEventListener("scroll", moving, { passive: true });
	return {
		size,
		/** On touch screens the clouds hold still under a moving finger, so the scroll gets every frame. */
		held: () => performance.now() - scrolled < 120,
		/** A slow machine gets a softer picture instead of a slow one. */
		weigh(seconds: number, target: number) {
			cost = cost ? cost + (Math.min(0.12, seconds) - cost) * 0.1 : target;
			if (cost < target * 1.7 || scale < 0.5) return;
			// The clouds give way first: nobody misses detail in a cloud.
			scale *= 0.8;
			if (scale < 0.7) fine = Math.max(0.6, fine * 0.85);
			cost = target;
			size();
		},
		draw(sky: Sky) {
			for (const [{ program, at }, target, w, h] of [[clouds, buffer, soft[0], soft[1]], [picture, null, canvas.width, canvas.height]] as const) {
				gl.bindFramebuffer(gl.FRAMEBUFFER, target);
				gl.viewport(0, 0, w, h);
				gl.useProgram(program);
				gl.uniform2f(at.uSize, w, h);
				gl.uniform1f(at.uTime, sky.time);
				gl.uniform1f(at.uTravel, sky.travel);
				gl.uniform1f(at.uSeal, sky.seal);
				gl.uniform1f(at.uFade, sky.fade);
				gl.uniform1f(at.uCalm, sky.calm);
				gl.uniform1f(at.uFlash, sky.flash);
				gl.uniform3f(at.uBolt, ...sky.bolt);
				gl.uniform2f(at.uSway, ...sky.sway);
				gl.uniform2f(at.uTurn, ...(sky.turn ?? [0, 0] as const));
				gl.uniform1f(at.uClear, sky.clear ?? 0);
				gl.drawArrays(gl.TRIANGLES, 0, 3);
			}
		},
		close() {
			removeEventListener("scroll", moving);
			gl.getExtension("WEBGL_lose_context")?.loseContext();
		},
	};
}

/** Runs a picture while its canvas is in the window and the page is in front. */
function keepTurning(canvas: HTMLCanvasElement, still: boolean, step: (now: number, asleep: boolean) => void, size: () => void) {
	let frame = 0, seen = false, slept = true;
	const tick = (now: number) => {
		frame = 0;
		if (!seen || document.hidden) { slept = true; return; }
		frame = requestAnimationFrame(tick);
		step(now, slept);
		slept = false;
	};
	const wake = () => { if (!still && !frame && seen && !document.hidden) frame = requestAnimationFrame(tick); };
	const resize = new ResizeObserver(size);
	const sight = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; wake(); });
	resize.observe(canvas);
	sight.observe(canvas);
	document.addEventListener("visibilitychange", wake);
	return () => {
		cancelAnimationFrame(frame);
		resize.disconnect();
		sight.disconnect();
		document.removeEventListener("visibilitychange", wake);
	};
}

/** Far away thunder, now and then. */
function thunder(clock: number): { flash: number; bolt: readonly [number, number] } {
	const rest = clock % 11;
	const flash = rest < 0.8 ? 0.3 * (Math.exp(-rest * 7) + 0.6 * Math.exp(-Math.abs(rest - 0.2) * 24)) : 0;
	return { flash, bolt: [Math.sin(Math.floor(clock / 11) * 2.4) * 3.4, 1.8] };
}

/** Plays the flight once, and lets the clouds drift until it is taken down. */
export function mountStorm(
	canvas: HTMLCanvasElement,
	{ onFrame, onArrive }: { onFrame: (seconds: number, flash: number) => void; onArrive: () => void },
): Storm | null {
	const sky = openSky(canvas);
	if (!sky) return null;
	let t = 0, clock = 20, drift = 0, last = 0, arrived = false;
	const render = () => {
		// The camera leans into the seal, slips through above the letter, then slows down.
		const seal = 8.6;
		const travel = (t < PASS ? seal * (0.30 * (t / PASS) + 0.70 * (t / PASS) ** 2.6) : seal + 9 * (1 - Math.exp(-(t - PASS) * 0.9))) + drift;
		const near = ramp(t, PASS - 1.5, PASS - 0.15) * (1 - ramp(t, PASS + 0.1, PASS + 1.6));
		let flash = 0, bolt: readonly number[] = bolts[0];
		if (arrived) {
			const far = thunder(clock);
			flash = far.flash;
			bolt = [0, ...far.bolt, 6];
		} else for (const b of bolts) {
			const age = t - b[0];
			if (age < 0 || age > 0.9) continue;
			flash = b[4] * (Math.exp(-age * 9) + 0.7 * Math.exp(-Math.abs(age - 0.17) * 26));
			bolt = b;
		}
		sky.draw({
			time: clock, travel, seal, flash,
			fade: ramp(t, 0.1, 1.3),
			calm: ramp(t, FLIGHT - 2.2, FLIGHT),
			bolt: [bolt[1], bolt[2], travel + bolt[3]],
			sway: [Math.sin(clock * 0.31) * 0.10 * (1 - near), Math.cos(clock * 0.23) * 0.06 * (1 - near) + near * 0.37],
		});
		return flash;
	};
	const stop = keepTurning(canvas, false, (now, asleep) => {
		const real = asleep ? 0.016 : (now - last) / 1000;
		last = now;
		const dt = Math.min(0.05, real);
		if (!asleep && t > 0.4 && real < 0.4) sky.weigh(real, 0.0167);
		clock += dt;
		if (t < FLIGHT) t = Math.min(FLIGHT, t + dt);
		if (arrived) drift += dt * 0.09;
		onFrame(t, render());
		if (t >= FLIGHT && !arrived) { arrived = true; onArrive(); }
	}, () => { sky.size(); render(); });
	return {
		skip() { if (t < FLIGHT - 0.9) t = FLIGHT - 0.9; },
		dispose() { stop(); sky.close(); },
	};
}

export type Gate = { through: () => void; reset: () => void; dispose: () => void };

/** The seal hangs in the storm where the frame element sits, and the camera can fly through it. */
export function mountGate(canvas: HTMLCanvasElement, frame: HTMLElement, { still, onThrough }: { still: boolean; onThrough: () => void }): Gate | null {
	const sky = openSky(canvas);
	if (!sky) return null;
	let clock = 31, travel = 0, last = 0, pass = -1, told = false, distance = 3.6, offset = [0, 0], goal = [0, 0], turn = [0, 0];
	const layout = () => {
		const a = canvas.getBoundingClientRect(), b = frame.getBoundingClientRect();
		const unit = Math.min(a.height, a.width * 0.82) / 2;
		distance = (1.04 * 1.75 * unit) / Math.max(1, b.width / 2);
		offset = [((a.left + a.width / 2 - b.left - b.width / 2) / unit) * (distance / 1.75), ((b.top + b.height / 2 - a.top - a.height / 2) / unit) * (distance / 1.75)];
	};
	const render = () => {
		const far = thunder(clock), k = pass < 0 ? 0 : Math.min(1, pass / 1.25), aim = ramp(k, 0, 0.6);
		const left = distance * (1 - k ** 2.4 * 1.12);
		const calm = 1 - aim;
		sky.draw({
			time: clock, travel, seal: travel + left, calm: 0, clear: 0.8 * calm, flash: far.flash + (k > 0.5 ? (k - 0.5) * 1.3 : 0),
			fade: 1 - ramp(k, 0.86, 1), bolt: [...far.bolt, travel + 6.5],
			sway: [offset[0] * calm, offset[1] * calm + aim * 0.37],
			turn: [(turn[0] + Math.sin(clock * 0.5) * 0.10) * calm, (turn[1] + Math.cos(clock * 0.37) * 0.05) * calm],
		});
		if (k >= 1 && !told) { told = true; onThrough(); }
	};
	const watch = (event: PointerEvent) => {
		if (event.pointerType !== "touch") goal = [(event.clientX / innerWidth - 0.5) * 0.7, (event.clientY / innerHeight - 0.5) * 0.4];
	};
	addEventListener("pointermove", watch, { passive: true });
	const stop = keepTurning(canvas, still, (now, asleep) => {
		if (pass < 0 && !asleep && (now - last < 31 || sky.held())) return;
		const real = asleep ? 0.016 : (now - last) / 1000;
		last = now;
		const dt = Math.min(0.05, real);
		if (!asleep && real < 0.4) sky.weigh(real, pass < 0 ? 0.033 : 0.0167);
		clock += dt;
		travel += dt * 0.42;
		if (pass >= 0) pass += dt;
		turn = turn.map((v, i) => v + (goal[i] - v) * (1 - Math.exp(-dt * 3.5)));
		render();
	}, () => { sky.size(); layout(); render(); });
	return {
		through() {
			if (pass >= 0) return;
			// The canvas has just grown to the window.
			requestAnimationFrame(() => { sky.size(); layout(); pass = 0; });
		},
		reset() { pass = -1; told = false; },
		dispose() { stop(); removeEventListener("pointermove", watch); sky.close(); },
	};
}

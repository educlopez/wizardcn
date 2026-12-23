/* A night storm the camera flies through, with a cast metal seal on the way.
   The clouds are marched through a small tiling noise volume made once on load. */
const VERTEX = `#version 300 es
void main() { vec2 v = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(v * 2. - 1., 0., 1.); }`;

const FRAGMENT = `#version 300 es
precision highp float; precision highp sampler3D;
uniform vec2 uSize; uniform float uTime, uTravel, uSeal, uFade, uCalm, uFlash;
uniform vec3 uBolt; uniform vec2 uSway; uniform sampler3D uNoise; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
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
float seg(vec2 p, vec2 a, vec2 b) { vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)); }
// The seal, seen from the front: a poured rim, a fine inner ring and the letter.
float outline(vec2 p) {
  float r = length(p), a = atan(p.y, p.x), edge = 1.02 + .040 * sin(a * 6. + .6) + .022 * sin(a * 11. + 2.) + .015 * sin(a * 3.);
  float rim = max(r - edge, .800 - r), ring = abs(r - .735) - .016;
  p.x = abs(p.x); float w = min(seg(p, vec2(.545, .335), vec2(.270, -.420)), seg(p, vec2(.270, -.420), vec2(0., .100))) - .072;
  float serif = max(abs(p.y - .345) - .026, abs(p.x - .545) - .150);
  // Two bars tie the letter to the rim.
  float tie = max(abs(p.y + .420 + (p.x - .27) * .3) - .030, abs(p.x - .53) - .27);
  return min(min(rim, ring), min(min(w, serif), tie));
}
float seal(vec3 p) { float d = outline(p.xy), h = .13 + .035 * smoothstep(0., -.09, d); vec2 w = vec2(d, abs(p.z) - h); return min(max(w.x, w.y), 0.) + length(max(w, 0.)) - .012; }
void main() {
  vec2 uv = (gl_FragCoord.xy * 2. - uSize) / min(uSize.y, uSize.x * .82);
  vec3 ro = vec3(uSway.x, uSway.y, uTravel), rd = normalize(vec3(uv, 1.75));
  float roll = uSway.x * .12; rd.xy = mat2(cos(roll), -sin(roll), sin(roll), cos(roll)) * rd.xy;
  float far = 13., hit = far; vec3 metal = vec3(0.);
  // The seal only fills a thin slab, so it is marched there and nowhere else.
  float enter = (uSeal - .2 - ro.z) / rd.z, leave = (uSeal + .2 - ro.z) / rd.z;
  if (leave > 0. && uCalm < .5) {
    float t = max(enter, .02);
    for (int i = 0; i < 40; i++) { vec3 q = ro + rd * t - vec3(0., 0., uSeal); float d = seal(q); if (d < .0018) { hit = t; break; } t += d * .8; if (t > leave) break; }
    if (hit < far) {
      vec3 q = ro + rd * hit - vec3(0., 0., uSeal); vec2 e = vec2(1., -1.) * .003;
      vec3 n = normalize(e.xyy * seal(q + e.xyy) + e.yyx * seal(q + e.yyx) + e.yxy * seal(q + e.yxy) + e.xxx * seal(q + e.xxx));
      float pit = texture(uNoise, q * 1.7).r, scratch = texture(uNoise, vec3(q.x * 9., q.y * .9, q.z)).r;
      n = normalize(n + (vec3(texture(uNoise, q * 3.1).r, texture(uNoise, q * 3.1 + .4).r, .5) - .5) * .34);
      vec3 r = reflect(rd, n), key = normalize(vec3(-.55, .75, -.55)); float up = r.y * .5 + .5;
      vec3 sky = mix(vec3(.010, .014, .020), vec3(.20, .25, .31), smoothstep(.42, .95, up)) + vec3(.62, .72, .84) * pow(max(0., dot(r, key)), 9.);
      vec3 tint = mix(vec3(.56, .58, .60), vec3(.80, .60, .36), smoothstep(.45, .75, pit) * .55);
      metal = sky * tint * (.55 + .8 * scratch) * mix(.45, 1., smoothstep(.35, .6, pit));
      metal += tint * max(0., dot(n, key)) * .11;
      vec3 bolt = uBolt - (ro + rd * hit); metal += tint * vec3(.75, .88, 1.) * uFlash * (max(0., dot(n, normalize(bolt))) * .7 + pow(max(0., dot(r, normalize(bolt))), 14.) * 1.6);
    }
  }
  float step0 = mix(.20, .26, uCalm), t = step0 * hash(gl_FragCoord.xy + fract(uTime) * 61.), through = 1.; vec3 col = vec3(0.);
  vec3 moon = normalize(vec3(-.5, .8, .35));
  for (int i = 0; i < 38; i++) {
    if (t > min(hit, far) || through < .03) break;
    vec3 p = ro + rd * t; float d = density(p);
    if (d > .004) {
      float shade = exp(-density(p + moon * .7) * 1.9 - d * .5), a = 1. - exp(-d * (step0 + t * .045) * 2.6);
      vec3 lit = mix(vec3(.008, .014, .023), vec3(.120, .165, .215), shade * shade * (.55 + .45 * smoothstep(-2., 3., p.y)));
      vec3 b = p - uBolt; lit += vec3(.62, .76, 1.) * uFlash * 1.7 / (1. + dot(b, b) * .22) * (.35 + .65 * shade);
      // Fresh cloud just in front of the lens would hide everything.
      a *= smoothstep(.05, .9, t); col += lit * a * through; through *= 1. - a;
    }
    t += step0 + t * .045;
  }
  vec3 behind = hit < far ? metal : mix(vec3(.014, .022, .032), vec3(.040, .058, .080), smoothstep(-.8, 1.1, uv.y)) + vec3(.2, .27, .4) * uFlash * .25;
  col += behind * through;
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

const NAMES = ["uSize", "uTime", "uTravel", "uSeal", "uFade", "uCalm", "uFlash", "uBolt", "uSway"] as const;
/** Seconds from black to the emblem at rest. */
export const FLIGHT = 7;
const PASS = 3.7;
const bolts = [[0.95, -2.2, 1.6, 6.5, 0.8], [2.35, 1.9, 1.1, 5, 1], [4.5, -1.2, 0.8, 5, 0.9], [5.75, 0.4, 1.5, 7, 1.15]] as const;
const ramp = (t: number, a: number, b: number) => {
	const v = Math.min(1, Math.max(0, (t - a) / (b - a)));
	return v * v * (3 - 2 * v);
};

export type Storm = { skip: () => void; dispose: () => void };

/** Plays the flight once and then keeps the clouds drifting behind the hero. */
export function mountStorm(
	canvas: HTMLCanvasElement,
	{ flight, still, onFrame, onArrive }: { flight: boolean; still: boolean; onFrame: (seconds: number, flash: number) => void; onArrive: () => void },
): Storm | null {
	const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, powerPreference: "high-performance" });
	if (!gl) return null;
	const program = gl.createProgram();
	for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
		const shader = gl.createShader(type);
		if (!shader) return null;
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		gl.attachShader(program, shader);
	}
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
	gl.useProgram(program);
	volume(gl);
	const at = Object.fromEntries(NAMES.map((n) => [n, gl.getUniformLocation(program, n)]));

	let t = flight ? 0 : FLIGHT, clock = 20, drift = 0, last = 0, frame = 0, seen = true, arrived = !flight, cost = 0, scale = 1;
	const render = () => {
		// The camera leans into the seal, slips through above the letter, then slows down.
		const seal = 8.6;
		const travel = t < PASS ? seal * (0.30 * (t / PASS) + 0.70 * (t / PASS) ** 2.6) : seal + 9 * (1 - Math.exp(-(t - PASS) * 0.9));
		const near = ramp(t, PASS - 1.5, PASS - 0.15) * (1 - ramp(t, PASS + 0.1, PASS + 1.6));
		let flash = 0, bolt: readonly number[] = bolts[0];
		for (const b of bolts) {
			const age = t - b[0];
			if (age < 0 || age > 0.9 || arrived) continue;
			flash = b[4] * (Math.exp(-age * 9) + 0.7 * Math.exp(-Math.abs(age - 0.17) * 26));
			bolt = b;
		}
		// Far away thunder now and then, once the page is at rest.
		const rest = clock % 11;
		if (arrived && rest < 0.8) {
			flash = 0.3 * (Math.exp(-rest * 7) + 0.6 * Math.exp(-Math.abs(rest - 0.2) * 24));
			bolt = [0, Math.sin(Math.floor(clock / 11) * 2.4) * 3.4, 1.8, 6, 1];
		}
		gl.viewport(0, 0, canvas.width, canvas.height);
		gl.uniform2f(at.uSize, canvas.width, canvas.height);
		gl.uniform1f(at.uTime, clock);
		gl.uniform1f(at.uTravel, travel + drift);
		gl.uniform1f(at.uSeal, seal);
		gl.uniform1f(at.uFade, flight ? ramp(t, 0.1, 1.3) : 1);
		gl.uniform1f(at.uCalm, ramp(t, FLIGHT - 2.2, FLIGHT));
		gl.uniform1f(at.uFlash, flash);
		gl.uniform3f(at.uBolt, bolt[1], bolt[2], travel + drift + bolt[3]);
		gl.uniform2f(at.uSway, Math.sin(clock * 0.31) * 0.10 * (1 - near), Math.cos(clock * 0.23) * 0.06 * (1 - near) + near * 0.37);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		return flash;
	};
	const size = () => {
		const box = canvas.getBoundingClientRect();
		const ratio = Math.min(1, Math.sqrt(560000 / Math.max(1, box.width * box.height))) * scale;
		canvas.width = Math.max(1, Math.round(box.width * ratio));
		canvas.height = Math.max(1, Math.round(box.height * ratio));
		render();
	};
	const tick = (now: number) => {
		frame = 0;
		if (!seen || document.hidden) { last = 0; return; }
		frame = requestAnimationFrame(tick);
		// Calm clouds need fewer frames than the flight.
		if (arrived && last && now - last < 1000 / 32) return;
		const real = last ? (now - last) / 1000 : 0.016;
		last = now;
		const dt = Math.min(0.05, real);
		// A slow machine gets a softer picture instead of a slow one.
		if (!arrived && t > 0.4) {
			cost += (real - cost) * 0.1;
			if (cost > 0.028 && scale > 0.5) { scale *= 0.8; cost = 0.016; size(); }
		}
		clock += dt;
		if (t < FLIGHT) t = Math.min(FLIGHT, t + dt);
		if (arrived) drift += dt * 0.09;
		onFrame(t, render());
		if (t >= FLIGHT && !arrived) { arrived = true; onArrive(); }
	};
	const wake = () => { if (!still && !frame && seen && !document.hidden) frame = requestAnimationFrame(tick); };
	const resize = new ResizeObserver(size);
	const sight = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; wake(); });
	resize.observe(canvas);
	sight.observe(canvas);
	document.addEventListener("visibilitychange", wake);
	wake();
	return {
		skip() { if (t < FLIGHT - 0.9) t = FLIGHT - 0.9; },
		dispose() {
			cancelAnimationFrame(frame);
			resize.disconnect();
			sight.disconnect();
			document.removeEventListener("visibilitychange", wake);
			gl.getExtension("WEBGL_lose_context")?.loseContext();
		},
	};
}

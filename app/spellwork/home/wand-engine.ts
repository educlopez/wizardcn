/* One wand, turned on a lathe inside a fragment shader. Every component gets its own wood,
   handle and length, and the tip gives off light. */
export type WandCut = { wood: number; handle: number; length: number; seed: number };

export function cutFor(name: string): WandCut {
	let h = 2166136261;
	for (let i = 0; i < name.length; i++) h = Math.imul(h ^ name.charCodeAt(i), 16777619) >>> 0;
	return { wood: h % 5, handle: (h >>> 4) % 4, length: 0.86 + ((h >>> 9) % 100) / 700, seed: (h >>> 13) % 97 };
}

const VERTEX = `#version 300 es
void main() { vec2 v = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(v * 2. - 1., 0., 1.); }`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uSize; uniform vec3 uAim; // yaw, pitch, spin
uniform vec4 uCut; // wood, handle, length, seed
uniform vec2 uGlow; // light at the tip, how far the wand has arrived
out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float bead(float x, float at, float w, float h) { float d = (x - at) / w; return h * sqrt(max(0., 1. - d * d)); }
float tip() { return -1.25 + 2.55 * uCut.z; }
// Radius of the turned wood along the wand. The handle ends at x = -.42.
float profile(float x, float a) {
  float end = tip(), shaft = mix(.050, .020, smoothstep(-.42, end, x)) + .0035 * noise(vec2(x * 9. + uCut.w, 1.));
  float grip = .070 + .012 * sin((x + 1.25) * 3.6), r;
  if (uCut.y < .5) { r = grip; for (int i = 0; i < 4; i++) r = max(r, .052 + bead(x, -1.14 + float(i) * .16, .075, .050)); }
  else if (uCut.y < 1.5) r = grip + .011 * sin(a * 3. + x * 34.);
  else if (uCut.y < 2.5) r = max(.056 + .022 * smoothstep(-.6, -1.1, x), bead(x, -1.12, .125, .118));
  else r = grip + .016 * (noise(vec2(x * 11., a * 1.3 + uCut.w)) - .3) + bead(x, -.86, .05, .012) + bead(x, -.66, .04, .010);
  r = max(r, bead(x, -1.235, .045, .074));
  if (uCut.y > 2.5) shaft += bead(x, .12, .05, .010) + bead(x, .55, .04, .007);
  r = mix(r, shaft, smoothstep(-.47, -.42, x));
  r = max(r, .070 * smoothstep(.034, .030, abs(x + .44)));
  return r;
}
float shape(vec3 p) {
  float a = atan(p.z, p.y), end = tip(), x = clamp(p.x, -1.27, end);
  return length(vec2(length(p.yz) - 0., max(abs(p.x - x), 0.))) - profile(x, a);
}
vec3 wood(float k) { return k < .5 ? vec3(.26, .115, .045) : k < 1.5 ? vec3(.085, .050, .036) : k < 2.5 ? vec3(.34, .19, .075) : k < 3.5 ? vec3(.30, .070, .040) : vec3(.40, .275, .15); }
void main() {
  vec2 uv = (gl_FragCoord.xy * 2. - uSize) / uSize.x * 1.62;
  float cy = cos(uAim.x), sy = sin(uAim.x), cp = cos(uAim.y), sp = sin(uAim.y), cs = cos(uAim.z), ss = sin(uAim.z);
  // The hand holds the wand at x = -.8.
  mat3 turn = mat3(cp, sp, 0., -sp, cp, 0., 0., 0., 1.) * mat3(cy, 0., sy, 0., 1., 0., -sy, 0., cy);
  vec3 hold = vec3(-.8, 0., 0.), tipAt = turn * (vec3(tip(), 0., 0.) - hold) + hold;
  vec3 ro = vec3(uv, 1.6), rd = vec3(0., 0., -1.), p; float t = 0.; bool hit = false;
  mat3 back = transpose(turn); vec3 lo = back * (ro - hold) + hold, ld = back * rd;
  mat3 roll = mat3(1., 0., 0., 0., cs, -ss, 0., ss, cs); lo = roll * lo; ld = roll * ld;
  for (int i = 0; i < 48; i++) { p = lo + ld * t; float d = shape(p) * .72; if (d < .0012) { hit = true; break; } t += d; if (t > 3.4) break; }
  float lit = uGlow.x, far = length(uv - tipAt.xy);
  vec3 col = vec3(0.); float alpha = 0.;
  if (hit) {
    vec2 e = vec2(1., -1.) * .0016;
    vec3 n = normalize(e.xyy * shape(p + e.xyy) + e.yyx * shape(p + e.yyx) + e.yxy * shape(p + e.yxy) + e.xxx * shape(p + e.xxx));
    vec3 w = turn * (transpose(roll) * n), at = vec3(uv, ro.z - t);
    float a = atan(p.z, p.y), grain = noise(vec2(p.x * 7., a * 6. + uCut.w)) * .55 + noise(vec2(p.x * 30., a * 21.)) * .45;
    vec3 c = wood(uCut.x) * (.62 + .75 * grain); c *= .72 + .28 * smoothstep(.0, .012, abs(fract(p.x * 1.7 + grain * .4) - .5));
    float brass = smoothstep(.036, .032, abs(p.x + .44)) + smoothstep(-1.235, -1.25, p.x); brass = clamp(brass, 0., 1.); c = mix(c, vec3(.80, .52, .20), brass);
    float key = max(0., dot(w, normalize(vec3(-.55, .62, .55))) * .8 + .2), candle = max(0., dot(w, normalize(vec3(.8, -.2, .4))));
    vec3 h = normalize(normalize(vec3(-.55, .62, .55)) + vec3(0., 0., 1.)); float shine = pow(max(0., dot(w, h)), mix(38., 70., brass));
    vec3 toTip = tipAt - at; float reach = 1. / (1. + dot(toTip, toTip) * 5.);
    col = c * (vec3(1., 1.03, 1.08) * key * 1.25 + vec3(.10, .14, .19) + vec3(.7, .36, .12) * candle * .8);
    col += shine * mix(vec3(.34), vec3(1.2, .92, .55), brass);
    col += c * vec3(.75, .92, 1.15) * reach * min(lit, 1.6) * (.55 + 1.5 * max(0., dot(w, normalize(toTip))));
    col = pow(1. - exp(-col * 1.12), vec3(1. / 2.2)); alpha = smoothstep(0., .6, uGlow.y);
  }
  float core = exp(-far * far * 1700.), halo = .0042 / (far * far + .006) * smoothstep(.95, .1, far);
  float light = (core * 1.6 + halo * .85) * lit;
  vec3 beam = mix(vec3(.48, .76, 1.), vec3(1., .98, .92), clamp(core * 1.4 + halo * .22, 0., 1.)) * light;
  col = col * alpha + beam; alpha = clamp(alpha + light * .75, 0., 1.);
  o = vec4(min(col, vec3(1.)), alpha);
}`;

export type Wand = { choose: (cut: WandCut) => void; draw: () => void; dispose: () => void };

export function mountWand(canvas: HTMLCanvasElement, first: WandCut, still: boolean, onLight?: (x: number, y: number, power: number) => void): Wand | null {
	const surface = document.createElement("canvas");
	const gl = surface.getContext("webgl2", { alpha: true, antialias: false, depth: false, powerPreference: "low-power" });
	const g = canvas.getContext("2d");
	if (!gl || !g) return null;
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
	const at = Object.fromEntries(["uSize", "uAim", "uCut", "uGlow"].map((n) => [n, gl.getUniformLocation(program, n)]));

	let cut = first, since = still ? 9 : 0, t = 0, last = 0, frame = 0, seen = false;
	let yaw = 0.2, pitch = 0.1, goalYaw = 0.2, goalPitch = 0.12;
	type Spark = { x: number; y: number; vx: number; vy: number; age: number; life: number; size: number };
	let sparks: Spark[] = [];

	const render = (dt: number) => {
		const { width, height } = canvas;
		if (!width || !height || gl.isContextLost()) return;
		if (surface.width !== width || surface.height !== height) {
			surface.width = width;
			surface.height = height;
		}
		const arrive = Math.min(1, since / 0.9), eased = 1 - (1 - arrive) ** 3;
		const strike = Math.max(0, since - 0.65);
		const flare = strike > 0 ? 1 + 2.6 * Math.exp(-strike * 4) : 0;
		const glow = Math.min(1, strike * 5) * flare * (0.92 + 0.08 * Math.sin(t * 2.3) * Math.sin(t * 5.1));
		const p = pitch + (1 - eased) * 0.7 + Math.sin(t * 1.1) * 0.012;
		gl.viewport(0, 0, width, height);
		gl.uniform2f(at.uSize, width, height);
		gl.uniform3f(at.uAim, yaw, p, (1 - eased) * 7 + t * 0.12);
		gl.uniform4f(at.uCut, cut.wood, cut.handle, cut.length, cut.seed);
		gl.uniform2f(at.uGlow, glow, eased);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		g.clearRect(0, 0, width, height);
		g.drawImage(surface, 0, 0);

		const reach = -1.25 + 2.55 * cut.length + 0.8, unit = width / 2 / 1.62;
		const tx = width / 2 + (-0.8 + Math.cos(p) * Math.cos(yaw) * reach) * unit;
		const ty = height / 2 - Math.sin(p) * Math.cos(yaw) * reach * unit;
		onLight?.(tx / width, ty / height, glow);
		if (still) return;
		const k = width / 900;
		const birth = strike > 0 && strike < 0.12 ? 9 : strike > 0 && Math.random() < dt * 7 ? 1 : 0;
		for (let i = 0; i < birth; i++) {
			const a = Math.random() * Math.PI * 2, v = (birth > 1 ? 60 + Math.random() * 260 : 12 + Math.random() * 36) * k;
			sparks.push({ x: tx, y: ty, vx: Math.cos(a) * v, vy: Math.sin(a) * v, age: 0, life: 0.7 + Math.random() * 1.3, size: (1 + Math.random() * 2.2) * k });
		}
		g.globalCompositeOperation = "lighter";
		sparks = sparks.filter((s) => (s.age += dt) < s.life);
		for (const s of sparks) {
			s.vx *= 1 - 1.9 * dt;
			s.vy = s.vy * (1 - 1.9 * dt) + 42 * k * dt;
			s.x += s.vx * dt;
			s.y += s.vy * dt;
			const left = 1 - s.age / s.life;
			g.globalAlpha = left * (0.6 + 0.4 * Math.sin(s.age * 30 + s.size));
			g.fillStyle = left > 0.6 ? "#eaf7ff" : "#ffd79a";
			g.beginPath();
			for (let i = 0; i < 8; i++) {
				const a = (i / 8) * Math.PI * 2, l = s.size * (i % 2 ? 0.5 : 2.4);
				g.lineTo(s.x + Math.cos(a) * l, s.y + Math.sin(a) * l);
			}
			g.fill();
		}
		g.globalAlpha = 1;
		g.globalCompositeOperation = "source-over";
	};
	const tick = (now: number) => {
		frame = 0;
		if (!seen || document.hidden) { last = 0; return; }
		const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
		last = now;
		t += dt;
		since += dt;
		yaw += (goalYaw - yaw) * (1 - Math.exp(-dt * 6));
		pitch += (goalPitch - pitch) * (1 - Math.exp(-dt * 6));
		render(dt);
		frame = requestAnimationFrame(tick);
	};
	const wake = () => { if (!still && !frame && seen && !document.hidden) frame = requestAnimationFrame(tick); };
	const aim = (event: PointerEvent) => {
		if (event.pointerType === "touch") return;
		const box = canvas.getBoundingClientRect();
		const x = event.clientX - (box.left + box.width * 0.26), y = box.top + box.height / 2 - event.clientY;
		goalPitch = Math.max(-0.2, Math.min(0.24, Math.atan2(y, Math.max(160, x))));
		goalYaw = Math.max(-0.1, Math.min(0.5, 0.42 - x / 2400));
	};
	const resize = new ResizeObserver(() => {
		const ratio = Math.min(1.75, Math.max(1.5, devicePixelRatio || 1));
		canvas.width = Math.round(canvas.offsetWidth * ratio);
		canvas.height = Math.round(canvas.offsetHeight * ratio);
		render(0);
	});
	const sight = new IntersectionObserver(([entry]) => {
		if (entry.isIntersecting && !seen && since < 0.05) since = 0;
		seen = entry.isIntersecting;
		wake();
	}, { threshold: 0.25 });
	resize.observe(canvas);
	sight.observe(canvas);
	addEventListener("pointermove", aim, { passive: true });
	document.addEventListener("visibilitychange", wake);
	return {
		choose(next) { cut = next; since = still ? 9 : 0; if (still) render(0); },
		draw: () => render(0),
		dispose() {
			cancelAnimationFrame(frame);
			resize.disconnect();
			sight.disconnect();
			removeEventListener("pointermove", aim);
			document.removeEventListener("visibilitychange", wake);
			gl.getExtension("WEBGL_lose_context")?.loseContext();
		},
	};
}

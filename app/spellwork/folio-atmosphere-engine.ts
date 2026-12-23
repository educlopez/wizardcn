const vertex = `#version 300 es
void main() {
	vec2 vertex = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
	gl_Position = vec4(vertex * 2.0 - 1.0, 0.0, 1.0);
}`;

const noise = `
float random(vec2 p) { p = fract(p * vec2(.1031, .11369)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float noise(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	return mix(mix(random(i), random(i + vec2(1,0)), f.x), mix(random(i + vec2(0,1)), random(i + 1.0), f.x), f.y);
}
float mist(vec2 p) { return noise(p) * .54 + noise(p * 2.13 + 19.0) * .27 + noise(p * 4.23 - 13.0) * .13 + noise(p * 8.67) * .06; }
`;

/* Ink turning in water, behind the night sections. */
const ink = `#version 300 es
precision highp float;
uniform vec2 size, aim;
uniform float time;
out vec4 outColor;
${noise}
vec2 rotate(vec2 p, float a) { return mat2(cos(a), -sin(a), sin(a), cos(a)) * p; }
void main() {
	vec2 uv = gl_FragCoord.xy / size;
	vec2 p = (uv - .5) * vec2(max(size.x / size.y, .78), 1.0) - (aim - .5) * vec2(size.x / size.y, 1.0) * .14;
	float t = time * .24, tooth = random(floor(gl_FragCoord.xy));
	vec2 q = p - vec2(.27, -.015);
	float r = length(q);
	float blend = mist(rotate(q, 4.0 * exp(-r * 1.75) + t * .83) * 4.2 + vec2(t * .28, -t * .43));
	float stream = exp(-abs(blend - .51) * 14.0);
	vec3 pigment = mix(mix(vec3(.07,.22,.38), vec3(.36,.60,.74), smoothstep(.40, .54, blend)), vec3(1.,.70,.47), stream * .46);
	float opacity = (.29 + stream * .54) * exp(-2.5 * r * r) * (.84 + tooth * .16) * (.35 + .65 * smoothstep(.17, .58, uv.x));
	if (size.x < size.y) opacity *= .35 + .65 * (1.0 - smoothstep(.63, .91, uv.y));
	vec3 base = vec3(.045,.076,.104) + (tooth - .5) * .012;
	outColor = vec4(mix(base, pigment, clamp(opacity, 0.0, .9) * .74), 1.0);
}`;

/* Where ink meets paper. The canvas straddles the seam between two sections.
   Units are CSS pixels; y runs from the ink (-reach) to the paper (+reach). */
const edge = `#version 300 es
precision highp float;
uniform vec2 size;
uniform float time, ratio, seed, below, reach, tide, force;
uniform vec2 touch;
out vec4 outColor;
${noise}
vec2 stir(vec2 at, float t) {
	float pitch = reach * 4.6, cell = floor(at.x / pitch);
	for (float i = -1.; i <= 1.; i++) {
		float id = cell + i, a = random(vec2(id + 3., seed)), b = random(vec2(id + 11., seed + 5.));
		vec2 c = vec2((id + .22 + .56 * a) * pitch, (b - .5) * reach * .42);
		vec2 o = at - c;
		float turn = (a > .5 ? 1. : -1.) * (2.5 + .55 * sin(t * .55 + b * 6.28)) * exp(-dot(o, o) / (reach * reach * (.62 + .5 * b)));
		at = c + mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * o;
	}
	// The pointer drags a small eddy behind it.
	vec2 o = at - touch;
	float turn = force * exp(-dot(o, o) / (reach * reach * .16));
	return touch + mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * o;
}
/* Spatter on the sheet: each drop lands, spreads and is drunk by the paper. */
float spatter(vec2 at, float t) {
	float pitch = reach * .62, cell = floor(at.x / pitch), near = 1.;
	for (float i = -1.; i <= 1.; i++) {
		float id = cell + i, a = random(vec2(id, seed + 9.)), life = t * .045 + a * 7., turn = floor(life);
		life = fract(life);
		float b = random(vec2(id + turn * 3., seed + 2.)), c = random(vec2(id + 5., turn + seed));
		float size = reach * (.012 + .045 * b * b) * smoothstep(0., .10, life) * (1. - smoothstep(.62, 1., life)) * step(.60, c);
		vec2 o = at - vec2((id + .2 + .6 * c) * pitch, reach * (.10 + .58 * b));
		near = min(near, (length(o) * (1. + .22 * (noise(at / 5. + id) - .5)) - size) / reach + step(size, .5));
	}
	return near;
}
void main() {
	vec2 at = vec2(gl_FragCoord.x / ratio, (gl_FragCoord.y - size.y * .5) / ratio);
	if (below < .5) at.y = -at.y;
	float raw = at.y / reach, t = time;
	vec2 q = stir(at, t);
	vec2 drift = vec2(mist(q / 150. + vec2(t * .07, seed)), mist(q / 150. + vec2(seed, -t * .06) + 31.)) - .5;
	float body = mist((q + drift * 150.) / 118. + vec2(seed * 3., t * .05)) - .5;
	float fine = mist((q + drift * 60.) / 27. + vec2(-t * .10, seed)) - .5;
	float f = q.y / reach + body * 1.25 + fine * .26;
	f += (tide - .5) * .62;
	f = mix(f, raw, smoothstep(.55, .96, abs(raw)));
	float drop = spatter(at + drift * 18., t);
	// Wet stretches feather into the sheet; dry ones stop sharp.
	float wet = smoothstep(.42, .68, noise(q / 74. + seed + t * .04));
	float capillary = (noise(q / 2.3 + drift * 9.) - .5) * .07 * wet;
	float soft = mix(fwidth(f) * .8, .13, wet * wet);
	float paper = smoothstep(-soft, soft, f + capillary);
	float grain = random(floor(gl_FragCoord.xy)) - .5;
	vec3 sheet = vec3(.925, .863, .725) + grain * .014;
	float stain = exp(-max(f, 0.) * mix(16., 5.5, wet)), ring = exp(-abs(f - .10 - .10 * wet) * 30.) * wet;
	sheet = mix(sheet, vec3(.42, .47, .48), stain * .34);
	sheet = mix(sheet, vec3(.50, .36, .20), ring * .22);
	// Drops keep a clean rim and leave a faint tide mark.
	float blot = 1. - smoothstep(-.004, .008, drop);
	sheet = mix(sheet, vec3(.55, .52, .46), exp(-max(drop, 0.) * 60.) * .22 * step(drop, .4));
	sheet = mix(sheet, vec3(.040, .070, .098), blot * .94);
	// Pigment gathers just before the edge.
	float pool = exp(min(f, 0.) * 7.) * .72 * smoothstep(-1., -.8, raw);
	vec3 pigment = mix(vec3(.030, .055, .080), vec3(.10, .24, .34), smoothstep(.0, .5, body + .2) * .5);
	float alpha = paper + (1. - paper) * pool;
	outColor = vec4(sheet * paper + pigment * (1. - paper) * pool, alpha);
}`;

type Uniforms = Record<string, number | readonly [number, number]>;

let engine: ReturnType<typeof createEngine> | undefined;
export function getAtmosphereEngine() {
	return engine ??= createEngine();
}

function createEngine() {
	const source = document.createElement("canvas");
	const gl = source.getContext("webgl2", {
		alpha: true, antialias: false, depth: false, stencil: false,
		powerPreference: "low-power", preserveDrawingBuffer: true,
	});
	if (!gl) return null;
	const compile = (code: string) => {
		const program = gl.createProgram();
		for (const [type, text] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, code]] as const) {
			const shader = gl.createShader(type);
			if (!shader) return null;
			gl.shaderSource(shader, text);
			gl.compileShader(shader);
			gl.attachShader(program, shader);
			gl.deleteShader(shader);
		}
		gl.linkProgram(program);
		return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
	};
	const programs = { ink: compile(ink), edge: compile(edge) };
	if (!programs.ink || !programs.edge) return null;
	return (kind: "ink" | "edge", target: CanvasRenderingContext2D, uniforms: Uniforms) => {
		const program = programs[kind];
		if (!program || gl.isContextLost()) return false;
		const { width, height } = target.canvas;
		// One surface serves canvases of several sizes, so it only ever grows.
		if (source.width < width) source.width = width;
		if (source.height < height) source.height = height;
		gl.viewport(0, 0, width, height);
		gl.useProgram(program);
		for (const [name, value] of Object.entries({ size: [width, height] as const, ...uniforms })) {
			const at = gl.getUniformLocation(program, name);
			if (typeof value === "number") gl.uniform1f(at, value);
			else gl.uniform2f(at, value[0], value[1]);
		}
		gl.enable(gl.SCISSOR_TEST);
		gl.scissor(0, 0, width, height);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		target.clearRect(0, 0, width, height);
		target.drawImage(source, 0, source.height - height, width, height, 0, 0, width, height);
		return true;
	};
}

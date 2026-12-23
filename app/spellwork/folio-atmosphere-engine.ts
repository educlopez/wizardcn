const vertex = `#version 300 es
void main() {
	vec2 vertex = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
	gl_Position = vec4(vertex * 2.0 - 1.0, 0.0, 1.0);
}`;

const fragment = `#version 300 es
precision highp float;
uniform vec2 size;
uniform vec2 aim;
uniform float time;
uniform vec4 bands[6];
uniform int bandCount;
out vec4 outColor;

float random(vec2 p) {
	p = fract(p * vec2(.1031, .11369));
	p += dot(p, p.yx + 33.33);
	return fract((p.x + p.y) * p.x);
}
float noise(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	return mix(mix(random(i), random(i + vec2(1,0)), f.x),
		mix(random(i + vec2(0,1)), random(i + 1.0), f.x), f.y);
}
float mist(vec2 p) {
	return noise(p) * .54 + noise(p * 2.13 + 19.0) * .27
		+ noise(p * 4.23 - 13.0) * .13 + noise(p * 8.67) * .06;
}
vec2 rotate(vec2 p, float a) { return mat2(cos(a), -sin(a), sin(a), cos(a)) * p; }

vec2 vortex(vec2 p, float t) {
	float r = length(p);
	return rotate(p, 4.0*exp(-r*1.75) + t*.83);
}
// Fold a wet edge around a local eddy. The signed distance can double back,
// so the front can leave paper pockets and ink fingers rather than a rising strip.
vec3 wetEdge(float x, float depth, vec4 band, float t) {
	float aspect = clamp(size.x/size.y, .86, 2.4);
	float direction = band.z > .5 ? 1.0 : -1.0;
	float center = .60 + .06*sin(band.w);
	vec2 fibre = vec2((x-center)*aspect, depth*.73-.09*direction);
	float eddy = exp(-dot(fibre,fibre)*3.25);
	float twist = direction*eddy*(2.55 + .26*sin(t*.9 + band.w));
	vec2 dragged = rotate(fibre,twist);
	float tendon = mist(dragged*vec2(5.5,4.0) + vec2(band.w,t*.31))-.46;
	float capillary = noise(dragged*15.0 - vec2(t*.3,band.w))-.5;
	float curl = dragged.y + tendon*.78 + capillary*.19
		+ .12*sin(dragged.x*17.0 + dragged.y*6.0 + band.w);
	float local = mix(curl,depth,smoothstep(.85,1.62,abs(depth)));
	return vec3(local, (dragged-fibre)*eddy);
}
const vec3 deep = vec3(.07,.22,.38);
const vec3 cold = vec3(.36,.60,.74);
const vec3 umber = vec3(.50,.33,.17);
const vec3 sepia = vec3(.76,.57,.33);
const vec3 gold = vec3(1.,.70,.47);

vec4 grain(vec2 p, float t, float tooth, float safeTop) {
	vec2 q = rotate(p, -.43);
	float wind = mist(q*3.3 + vec2(t,-t*.47));
	float folds = q.y + .16*sin(q.x*4.3 + wind*3.1 + t) + .16*(wind-.5);
	float sheet = exp(-12.0*abs(folds)) * exp(-.95*abs(q.x));
	float ribs = .5 + .5*cos(folds*53. + wind*13.0 + q.x*5.);
	float glow = exp(-24.0*abs(folds+.063))*.52;
	vec3 ink = mix(mix(umber, sepia, ribs*.64), gold, glow);
	float opacity = (sheet*(.44 + ribs*.55) + glow*.36)*(.52 + tooth*.48)*safeTop;
	return vec4(ink,opacity);
}
vec4 swirl(vec2 p, float t, vec2 uv, float tooth, float safeTop) {
	vec2 q = p - vec2(.27,-.015);
	float r = length(q);
	float blend = mist(vortex(q,t)*4.2 + vec2(t*.28,-t*.43));
	float edge = smoothstep(.40,.54,blend);
	float stream = exp(-abs(blend-.51)*14.0);
	vec3 ink = mix(mix(deep,cold,edge),gold,stream*.46);
	float opacity = (.29 + stream*.54) * exp(-2.5*r*r) * (.68+tooth*.32)
		* (.35+.65*smoothstep(.17,.58,uv.x));
	if (size.x < size.y) opacity *= .35 + .65*safeTop;
	return vec4(ink,opacity);
}

void main() {
	vec2 uv = gl_FragCoord.xy / size;
	vec2 p = (uv - .5) * vec2(max(size.x / size.y, .78), 1.0);
	p -= (aim - .5) * vec2(size.x/size.y, 1.0) * .14;
	float t = time * .24;
	float tooth = random(floor(gl_FragCoord.xy));
	float safeTop = 1.0 - smoothstep(.63,.91,uv.y);
	float inkiness = 0.0;
	float wake = 0.0;
	vec2 drag = vec2(0.0);
	for (int i = 0; i < 6; i++) {
		if (i >= bandCount) break;
		vec4 band = bands[i];
		float depth = (1.0-uv.y-band.x) / band.y;
		if (depth > 1.7) {
			inkiness = band.z;
		} else if (depth > -1.7) {
			vec3 curl = wetEdge(uv.x,depth,band,t);
			float front = smoothstep(-.21,.19,curl.x);
			inkiness = mix(inkiness,band.z,front);
			wake = max(wake, exp(-5.3*abs(curl.x))*(1.0-smoothstep(.92,1.46,abs(depth))));
			drag += curl.yz*.51;
		}
	}
	// Blotches form along the fibres. They are dragged by the same edge as the grain.
	float capillary = noise((p+drag)*92.0 + vec2(71.0,12.0));
	float absorption = smoothstep(.38,.57,inkiness + (capillary-.5)*.24 + (tooth-.5)*.07);
	if (inkiness < .001) absorption = 0.0;
	if (inkiness > .999) absorption = 1.0;
	vec3 base = mix(vec3(.925,.863,.725),vec3(.045,.076,.104),absorption);
	base += (tooth-.5)*mix(.036,.024,absorption);
	base = mix(base,vec3(.27,.19,.11),wake*(1.0-absorption)*.30);
	vec4 pigment;
	if (inkiness < .001) {
		pigment = grain(p,t,tooth,safeTop);
	} else if (inkiness > .999) {
		pigment = swirl(p,t,uv,tooth,safeTop);
	} else {
		pigment = mix(grain(p+drag,t,tooth,safeTop),swirl(p+drag*.37,t,uv,tooth,safeTop),absorption);
	}
	outColor = vec4(mix(base,pigment.rgb,clamp(pigment.a,0.0,.9)*.74),1.0);
}
`;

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
	const program = gl.createProgram();
	if (!program) return null;
	for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
		const shader = gl.createShader(type);
		if (!shader) return null;
		gl.shaderSource(shader, code);
		gl.compileShader(shader);
		if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { gl.deleteShader(shader); return null; }
		gl.attachShader(program, shader);
		gl.deleteShader(shader);
	}
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { gl.deleteProgram(program); return null; }
	gl.useProgram(program);
	const size = gl.getUniformLocation(program, "size");
	const time = gl.getUniformLocation(program, "time");
	const aim = gl.getUniformLocation(program, "aim");
	const bands = gl.getUniformLocation(program, "bands[0]");
	const bandCount = gl.getUniformLocation(program, "bandCount");
	return (target: CanvasRenderingContext2D, width: number, height: number, clock: number, thresholds: Float32Array, count: number, x: number, y: number) => {
		if (gl.isContextLost()) return false;
		if (source.width !== width || source.height !== height) {
			source.width = width;
			source.height = height;
		}
		gl.viewport(0,0,width,height);
		gl.uniform2f(size, width, height);
		gl.uniform2f(aim, x, y);
		gl.uniform1f(time, clock);
		gl.uniform4fv(bands, thresholds);
		gl.uniform1i(bandCount, count);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		target.clearRect(0,0,width,height);
		target.drawImage(source,0,0);
		return true;
	};
}

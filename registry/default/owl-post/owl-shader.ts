const LIGHT = `
const vec3 KEY = vec3(-.55, .56, .62);
float hash(float n) { return fract(sin(n * 91.345) * 47453.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); float n = i.x + i.y * 57.; return mix(mix(hash(n), hash(n + 1.), f.x), mix(hash(n + 57.), hash(n + 58.), f.x), f.y); }
vec3 lit(vec3 albedo, vec3 n, float through) {
  float key = dot(n, normalize(KEY)), wrap = max(0., key * .72 + .28);
  float candle = max(0., dot(n, normalize(vec3(.85, -.05, .35))));
  vec3 c = albedo * (vec3(1.02, 1.05, 1.10) * wrap * 1.02 + vec3(.13, .18, .24) * (.55 + .45 * n.y) + vec3(.52, .27, .10) * candle);
  return c + albedo * vec3(.9, .62, .38) * through * max(0., -key) * .5;
}
vec4 shown(vec3 c) { c = 1. - exp(-c * 1.22); return vec4(pow(max(c, 0.), vec3(1. / 2.2)), 1.); }
`;

const CAMERA = `
const float EYE = 9.;
vec4 view(vec3 p) { float k = EYE / (EYE - p.z); return vec4(p.x * k / 1.85, ((p.y * k) + .95) / 1.2 - 1., -p.z * .3, 1.); }
`;

/* One feather, drawn many times. aGrid: along the shaft, across the vane. */
export const FEATHER_VS = `#version 300 es
precision highp float;
layout(location=0) in vec2 aGrid;
layout(location=1) in vec3 aBase;
layout(location=2) in vec3 aAlong;
layout(location=3) in vec3 aNormal;
layout(location=4) in vec4 aShape; // length, half width, bend, kind
layout(location=5) in vec2 aLook;  // seed, tone
${CAMERA}
out vec2 vGrid; out vec3 vN; flat out vec2 vLook; flat out float vKind; flat out float vLen;
void main() {
  float t = aGrid.x, u = aGrid.y; vec3 along = normalize(aAlong), n = normalize(aNormal - along * dot(aNormal, along)), side = cross(n, along);
  float tip = sqrt(max(0., 1. - pow(max(0., (t - .70) / .30), 2.6))), root = smoothstep(-.05, .30, t);
  float w = aShape.y * mix(.34, 1., root) * tip; if (aShape.w > 1.5) w = aShape.y * mix(.5, 1., t) * sqrt(max(0., 1. - pow(max(0., (t - .8) / .2), 2.)));
  vec3 p = aBase + along * aShape.x * t + side * w * u + n * (aShape.z * aShape.x * t * t + aShape.y * .22 * (1. - u * u));
  vN = normalize(n - along * 2. * aShape.z * t + side * u * .42); vGrid = aGrid; vLook = aLook; vKind = aShape.w; vLen = aShape.x;
  gl_Position = view(p);
}`;
/* kind 0 wing and tail, 1 body, 2 face, 3 rim of the face */
export const FEATHER_FS = `#version 300 es
precision highp float;
in vec2 vGrid; in vec3 vN; flat in vec2 vLook; flat in float vKind; flat in float vLen; out vec4 o;
${LIGHT}
void main() {
  float t = vGrid.x, u = vGrid.y, s = vLook.x, tone = vLook.y;
  vec3 cream = vec3(.80, .71, .57), gold = vec3(.50, .235, .062), slate = vec3(.21, .185, .175), dark = vec3(.085, .052, .034);
  float barb = sin((t * vLen * 330. - abs(u) * 7.) + noise(vec2(t * 20., s * 30.)) * 5.) * .5 + .5;
  vec3 c = cream * (.92 + .12 * hash(s * 7.));
  vec3 n = normalize(vN); if (gl_FrontFacing) n = -n; n = normalize(n + vec3((barb - .5) * .16, (barb - .5) * .10, 0.));
  float through = 0.;
  if (vKind < .5) {
    float bar = smoothstep(.56, .80, sin(t * 21. + s * 1.7 + noise(vec2(u * 3., s * 9.)) * 1.7) * .5 + .5);
    c = mix(c, mix(gold, slate, .35), bar * (.42 + .30 * tone) * smoothstep(.12, .35, t)); c = mix(c, gold, tone * .85);
    c = mix(c, slate, smoothstep(.80, 1., t) * .30 * (1. - tone)); through = .9;
    c *= 1. - .34 * smoothstep(.35, 1., u); c = mix(c, vec3(.60, .44, .26), smoothstep(.10, .03, abs(u)) * .7);
    c *= .42 + .58 * smoothstep(0., .48, t);
  } else if (vKind < 1.5) {
    c = mix(c, mix(gold, slate, step(.62, hash(s * 3.)) * .75), tone);
    float spot = smoothstep(.36, .16, length(vec2(u * .8, (t - .80) * 3.1))) * step(.60, hash(s * 13.)); c = mix(c, tone > .4 ? mix(cream, dark, step(.5, hash(s * 5.))) : dark, spot * .82);
    c *= .38 + .62 * smoothstep(.10, .70, t); through = .25;
  } else if (vKind < 2.5) {
    c = mix(vec3(.90, .84, .75), vec3(.60, .33, .20), smoothstep(.34, .0, t) * .62 * (1. - tone)); c *= .80 + .20 * barb; c *= 1. - .16 * smoothstep(.55, 1., t); through = .3;
  } else {
    c = mix(gold * .85, dark * 1.5, smoothstep(.30, .85, t)); c = mix(c, cream, smoothstep(.92, 1., t) * .4);
  }
  c *= .90 + .16 * barb; o = shown(lit(c, n, through));
}`;

/* Eyes, beak, legs and the solid shapes the plumage lies on. */
export const SOLID_VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aP;
uniform vec3 uCentre; uniform mat3 uAxes;
${CAMERA}
out vec3 vN, vQ;
void main() { vec3 q = uAxes * aP; mat3 m = uAxes; vN = normalize(m[0] * aP.x / dot(m[0], m[0]) + m[1] * aP.y / dot(m[1], m[1]) + m[2] * aP.z / dot(m[2], m[2])); vQ = aP; gl_Position = view(uCentre + q); }`;
export const SOLID_FS = `#version 300 es
precision highp float;
in vec3 vN, vQ; uniform int uKind; out vec4 o;
${LIGHT}
void main() {
  vec3 n = normalize(vN), r = reflect(vec3(0., 0., -1.), n), c;
  if (uKind == 0) c = lit(vec3(.40, .31, .22), n, 0.) * .6;
  else if (uKind == 1) { // the window from the room, small and curved, in a black eye
    vec2 w = (r.xy - vec2(-.62, .52)) / vec2(.20, .26); float pane = smoothstep(1.1, .85, max(abs(w.x), abs(w.y))) * (.3 + .7 * smoothstep(.04, .16, abs(w.x))) * (.3 + .7 * smoothstep(.04, .16, abs(w.y)));
    c = vec3(.010, .006, .005) + vec3(.034, .016, .010) * pow(1. - max(n.z, 0.), 2.) + pane * vec3(1.6, 1.9, 2.1) + vec3(1.5, .75, .28) * exp(-dot(r.xy - vec2(.66, .20), r.xy - vec2(.66, .20)) * 70.);
  } else if (uKind == 2) c = lit(mix(vec3(.62, .43, .33), vec3(.72, .62, .48), vQ.y * .5 + .5), n, 0.) + vec3(.55) * pow(max(dot(r, normalize(KEY)), 0.), 18.) * .5;
  else if (uKind == 3) c = lit(vec3(.72, .62, .48) * (.75 + .25 * noise(vQ.xy * vec2(9., 5.))), n, .2);
  else if (uKind == 4) c = lit(vec3(.30, .19, .135) * (.8 + .4 * step(.5, fract(vQ.y * 4.))), n, 0.);
  else c = lit(vec3(.035, .026, .022), n, 0.) + vec3(.5) * pow(max(dot(r, normalize(KEY)), 0.), 24.) * .6;
  o = shown(c);
}`;

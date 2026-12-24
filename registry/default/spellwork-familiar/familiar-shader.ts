import type { FamiliarKind } from "./spellwork-familiar";

export const VERTEX = `#version 300 es
void main() { vec2 v = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(v * 2. - 1., 0., 1.); }`;

/* Each animal is a small sculpture: head(h) and body(p) return distance and part.
   Parts: 1 coat, 2 eye, 3 wet nose, 4 horn, 5 tongue, 6 second coat. */
type Sculpture = {
  /** Eye position and radius on the head. */
  eye: string;
  iris: string;
  slit: number;
  /** Depth of the coat and how finely it is combed. */
  coat: [depth: number, comb: number];
  head: string;
  body: string;
  /** Sets c, the colour at h (head space) or p (body space). */
  paint: string;
};

/* The owl on the wing: the same head and belly, with the side wings opened out.
   Both wings come from one side of the mirror. Part 1.4 is coat that keeps its shape. */
const FLIGHT = {
  uniforms: `uniform vec4 uWing; // shoulder, wrist, sweep, bend
uniform vec4 uTrunk; // pitch, yaw, roll, feet`,
  shapes: `mat3 trunk;
vec4 feather(vec3 q, int i) { // direction and length of each quill, from the body to the tip
  float t = float(i) / 10., out1 = smoothstep(.36, 1., t);
  vec2 base = vec2(mix(.02, .60, min(1., t * 1.75)) + out1 * .10, -.02); float a = mix(-1.72, -1.42, min(1., t * 2.2)) + out1 * mix(1.35, 1.62, uWing.y * .5 + .5);
  return vec4(base, a, mix(.40, .62, smoothstep(.1, .75, t)));
}
vec3 inWing(vec3 p) {
  vec3 q = vec3(abs(p.x), p.yz) - vec3(.33, -.36, -.06); float a = uWing.x; q.xy = mat2(cos(a), -sin(a), sin(a), cos(a)) * q.xy;
  if (q.x > .46) { q.x -= .46; float b = uWing.y * smoothstep(0., .25, q.x); q.xy = mat2(cos(b), -sin(b), sin(b), cos(b)) * q.xy; q.x += .46; }
  q.z -= uWing.z * q.x + uWing.w * dot(q.xy, q.xy) * .5; return q;
}
vec3 quill(vec3 q) { // distance, which quill, how far along it
  vec3 best = vec3(9., 0., 0.);
  for (int i = 0; i < 11; i++) {
    vec4 f = feather(q, i); vec2 d = vec2(cos(f.z), sin(f.z)), r = q.xy - f.xy; float along = clamp(dot(r, d), 0., f.w), wide = .078 * (.55 + .45 * smoothstep(0., .22, along));
    vec2 e = vec2(length(r - d * along) - wide, abs(q.z + .012 * float(i) - .02 * dot(r, vec2(-d.y, d.x)) / wide) - .013); float v = min(max(e.x, e.y), 0.) + length(max(e, 0.)) - .012;
    if (v < best.x) best = vec3(v, float(i), along / f.w);
  }
  return best;
}
float covert(vec3 q) { float d = rc(q, vec3(-.06, -.02, .02), vec3(.46, .0, .02), .15, .115); d = smin(d, rc(q, vec3(.46, .0, .02), vec3(.80, -.03, .01), .115, .055), .05); return d; }
`,
  body: `p = trunk * (p + vec3(0., .5, 0.)) - vec3(0., .5, 0.); vec3 q = vec3(abs(p.x), p.yz);
      float d = ell(p - vec3(0., -.55, 0.), vec3(.44, .42, .38)); vec2 near = u(d, 1.);
      float tail = max(ell(p - vec3(0., -.95, -.16), vec3(.27, .30, .07)), -9.); near = U(near, u(tail, 1.4));
      vec3 g = inWing(p); float off = length(g - vec3(.55, -.22, 0.)) - .98;
      if (off < .12) near = U(near, U(u(covert(g), 1.4), u(quill(g).x * .82, 1.4))); else near = U(near, u(off, 1.4));
      float r = uTrunk.w; vec3 ankle = vec3(.15, -.97 + r * .1, .16 - r * .1);
      float leg = min(rc(q, vec3(.15, -.80, .08), ankle, .075, .042), min(rc(q, ankle, ankle + vec3(-.055, -.03 + r * .02, .13), .042, .03), rc(q, ankle, ankle + vec3(.065, -.03 + r * .02, .125), .042, .03)));
      return U(near, u(leg, 4.));`,
  paint: `if (!onHead) { p = trunk * (p + vec3(0., .5, 0.)) - vec3(0., .5, 0.);
        if (part > 1.3) { vec3 g = inWing(p); vec3 k = quill(g); float cover = covert(g), edge = smoothstep(.0, .05, k.x - cover);
          vec3 vane = mix(gold, slate, smoothstep(.35, .8, sin(k.z * 17. + k.y * 1.3) * .5 + .5) * .85); vane = mix(vane, cream, smoothstep(.80, .97, k.z) * .75); vane *= .82 + .18 * mod(k.y, 2.);
          vec3 down = mix(gold, slate, smoothstep(.42, .7, n3(p * vec3(9., 15., 9.)))); down = mix(down, cream, smoothstep(.70, .78, n3(p * vec3(12., 15., 12.) + 4.)) * .7);
          c = p.y < -.86 && abs(p.x) < .3 ? vane = mix(gold, slate, smoothstep(.3, .7, sin(p.y * 42.) * .5 + .5)) : mix(vane, down, edge); }
        else c = mix(cream, slate, smoothstep(.62, .72, n3(p * vec3(13., 17., 13.))) * .8); }`,
};

const PAWS = `u(rc(vec3(abs(p.x), p.yz), vec3(.17, -.80, .10), vec3(.20, -.90, .27), .115, .10), 1.)`;

export const SCULPTURES: Record<FamiliarKind, Sculpture> = {
  owl: {
    eye: "vec4(.265, .05, .515, .150)", iris: "vec3(.95, .50, .10)", slit: 0, coat: [0.05, 15],
    head: `float d = ell(h, vec3(.76, .68, .60)); d = smin(d, rc(m, vec3(.42, .48, .05), vec3(.60, .82, -.02), .15, .02), .12);
      d = smin(d, ell(m - vec3(.27, .03, .36), vec3(.33, .36, .20)), .05);
      return U(u(d, 1.), u(rc(h, vec3(0., -.06, .60), vec3(0., -.22, .66), .075, .018), 4.));`,
    body: `float d = ell(p - vec3(0., -.55, 0.), vec3(.44, .42, .38)); d = min(d, ell(vec3(abs(p.x), p.yz) - vec3(.42, -.52, -.02), vec3(.13, .34, .26)) );
      vec3 q = vec3(abs(p.x), p.yz); return U(u(d, 1.), u(min(rc(q, vec3(.13, -.90, .2), vec3(.09, -.93, .36), .045, .03), rc(q, vec3(.17, -.90, .2), vec3(.24, -.93, .34), .045, .03)), 4.));`,
    paint: `vec3 gold = vec3(.50, .255, .085), cream = vec3(.86, .77, .62), slate = vec3(.16, .115, .085);
      if (onHead) { float disc = smoothstep(.40, .33, length((m.xy - vec2(.27, .03)) * vec2(1., .92))) * step(.1, h.z), rim = smoothstep(.05, .0, abs(length((m.xy - vec2(.27, .03)) * vec2(1., .92)) - .385)) * step(.1, h.z);
        c = mix(gold, slate, smoothstep(.45, .75, n3(h * vec3(9., 14., 9.)))); c = mix(c, cream, disc); c = mix(c, slate, rim * .8); c = mix(c, gold, disc * smoothstep(.22, .13, length(m.xy - vec2(.20, .02))) * .55); }
      else { float wing = smoothstep(.33, .40, abs(p.x)); c = mix(cream, slate, smoothstep(.62, .72, n3(p * vec3(13., 17., 13.))) * .8); c = mix(c, mix(gold, slate, smoothstep(.4, .7, n3(p * vec3(8., 16., 8.)))), wing); }`,
  },
  eagle: {
    eye: "vec4(.27, .10, .475, .098)", iris: "vec3(1., .62, .10)", slit: 0, coat: [0.055, 13],
    head: `float d = ell(h, vec3(.62, .64, .60)); d = smin(d, ell(m - vec3(.27, .215, .42), vec3(.23, .075, .20)), .06); d = smin(d, ell(h - vec3(0., -.42, -.02), vec3(.62, .30, .52)), .2);
      float b = smin(rc(h, vec3(0., .02, .52), vec3(0., -.03, .82), .150, .10), rc(h, vec3(0., -.03, .82), vec3(0., -.27, .87), .098, .012), .05);
      return U(u(d, 1.), u(b, 4.));`,
    body: `float d = ell(p - vec3(0., -.55, 0.), vec3(.42, .42, .38)); d = min(d, ell(vec3(abs(p.x), p.yz) - vec3(.41, -.52, -.03), vec3(.14, .38, .27)));
      vec3 q = vec3(abs(p.x), p.yz); return U(u(d, 1.), u(min(rc(q, vec3(.13, -.90, .2), vec3(.09, -.93, .37), .05, .03), rc(q, vec3(.17, -.90, .2), vec3(.25, -.93, .35), .05, .03)), 4.));`,
    paint: `vec3 snow = vec3(.88, .84, .76), bark = vec3(.135, .075, .042);
      if (onHead) c = mix(snow, bark, smoothstep(-.40, -.58, h.y + (n3(h * 11.) - .5) * .3)); else c = mix(bark, vec3(.34, .20, .10), smoothstep(.5, .78, n3(p * vec3(10., 18., 10.))) );
      if (onHead) c *= mix(1., .45, smoothstep(.10, .03, length(m.xy - vec2(.27, .12)) - .09));`,
  },
  cat: {
    eye: "vec4(.275, .03, .480, .148)", iris: "vec3(.42, .82, .22)", slit: 1, coat: [0.045, 24],
    head: `float d = ell(h, vec3(.72, .60, .56)); float e = rc(m, vec3(.44, .36, -.02), vec3(.58, .82, -.02), .20, .025); e = max(e, -ell(m - vec3(.515, .60, .14), vec3(.10, .21, .12))); d = smin(d, e, .08);
      d = smin(d, ell(m - vec3(.115, -.235, .50), vec3(.155, .12, .13)), .05);
      float w = min(rc(m, vec3(.20, -.21, .55), vec3(.78, -.14, .42), .007, .002), rc(m, vec3(.20, -.25, .55), vec3(.76, -.31, .42), .007, .002));
      return U(U(u(d, 1.), u(ell(h - vec3(0., -.135, .605), vec3(.062, .042, .04)), 3.)), u(w, 7.));`,
    body: `float d = ell(p - vec3(0., -.56, 0.), vec3(.38, .40, .34)); d = smin(d, rc(p, vec3(.30, -.78, -.15), vec3(.62, -.60, .0), .10, .085), .06); d = smin(d, rc(p, vec3(.62, -.60, .0), vec3(.58, -.28, .05), .085, .06), .04); return U(u(d, 1.), ${PAWS});`,
    paint: `vec3 ink = vec3(.052, .046, .062), ash = vec3(.19, .175, .21); float s = sin((onHead ? atan(h.x, h.y + .15) * 13. : p.y * 24.) + n3(q * 4.) * 2.); c = mix(ink, ash, smoothstep(.1, .8, s) * .55);
      if (onHead) { c = mix(c, vec3(.55, .50, .52), smoothstep(.05, -.03, ell(m - vec3(.115, -.235, .50), vec3(.165, .13, .15)))); c = mix(c, vec3(.42, .17, .17), smoothstep(.04, -.02, ell(m - vec3(.515, .60, .10), vec3(.10, .21, .14)))); }
      else c = mix(c, vec3(.55, .50, .52), smoothstep(.22, .10, length((p.xy - vec2(0., -.42)) * vec2(1., .8))) * step(0., p.z));`,
  },
  lion: {
    eye: "vec4(.235, .07, .560, .108)", iris: "vec3(.90, .52, .12)", slit: 0, coat: [0.05, 20],
    head: `float d = ell(h - vec3(0., 0., .10), vec3(.56, .55, .54)); d = smin(d, ell(m - vec3(.13, -.20, .56), vec3(.19, .145, .15)), .06); d = smin(d, ell(h - vec3(0., .02, .58), vec3(.10, .19, .10)), .07);
      float a = atan(h.x, h.y), lock = .040 * sin(a * 7. + n3(h * 2.4) * 7.) + .030 * n3(vec3(h.xy * 9., 2.)); float mane = max(ell(h - vec3(0., -.03, -.14), vec3(.96, .94, .46)) - lock, -1.);
      d = min(d, ell(m - vec3(.50, .50, .16), vec3(.15, .15, .09)));
      return U(U(u(d, 1.), u(mane, 6.)), u(ell(h - vec3(0., -.085, .705), vec3(.095, .058, .05)), 3.));`,
    body: `float d = ell(p - vec3(0., -.58, 0.), vec3(.38, .40, .34)); return U(u(d, 1.), ${PAWS});`,
    paint: `vec3 sand = vec3(.66, .385, .145), pale = vec3(.88, .72, .50); c = sand;
      if (onHead && part < 3.) { c = mix(sand, pale, smoothstep(.06, -.03, ell(m - vec3(.13, -.20, .56), vec3(.20, .16, .18)))); c = mix(c, pale, smoothstep(.09, .04, length(m.xy - vec2(.235, .20))) * .6); }
      if (part > 5.) { float s = strands(h) + .5; c = mix(vec3(.17, .050, .016), vec3(.60, .255, .075), smoothstep(.2, .8, s)); c *= mix(.55, 1.15, smoothstep(.45, .95, length(h.xy))); }`,
  },
  badger: {
    eye: "vec4(.245, .06, .525, .092)", iris: "vec3(.30, .15, .06)", slit: 0, coat: [0.055, 22],
    head: `float d = ell(h, vec3(.68, .58, .55)); d = smin(d, rc(h, vec3(0., -.10, .35), vec3(0., -.19, .70), .26, .135), .14); d = smin(d, ell(m - vec3(.50, .42, .0), vec3(.15, .16, .08)), .05);
      return U(u(d, 1.), u(ell(h - vec3(0., -.12, .83), vec3(.095, .065, .055)), 3.));`,
    body: `float d = ell(p - vec3(0., -.56, 0.), vec3(.44, .40, .38)); return U(u(d, 1.), ${PAWS});`,
    paint: `vec3 white = vec3(.84, .80, .72), black = vec3(.040, .036, .038); if (onHead) { float w = (n3(h * 18.) - .5) * .05, s = smoothstep(.115, .150, m.x + w - .02 * h.y) * smoothstep(.385, .345, m.x + w - .05 * h.y); c = mix(white, black, s); c = mix(c, black, smoothstep(.40, .47, h.y - m.x * .25 + .12) * smoothstep(.35, .42, m.x)); c = mix(c, white, smoothstep(.53, .57, h.y) * step(.35, m.x)); }
      else c = mix(vec3(.30, .285, .27), black, smoothstep(.12, -.02, p.z + p.y * .1) * .4 + smoothstep(-.72, -.80, p.y) + smoothstep(.20, .08, length(p.xy - vec2(0., -.45))) * .5 * step(0., p.z));`,
  },
  frog: {
    eye: "vec4(.40, .43, .30, .185)", iris: "vec3(.92, .66, .10)", slit: -1, coat: [0.007, 9],
    head: `float d = ell(h, vec3(.80, .50, .60)); d = smin(d, length(m - vec3(.40, .40, .18)) - .235, .09); d = smax(d, -(abs(h.y + .13 - .16 * h.x * h.x * 1.6) - .006 - .010 * step(0., h.z)), .03) ; return u(d, 1.);`,
    body: `vec3 q = vec3(abs(p.x), p.yz); float d = ell(p - vec3(0., -.55, 0.), vec3(.42, .36, .38)); d = smin(d, ell(q - vec3(.42, -.70, .0), vec3(.20, .17, .27)), .07); d = smin(d, rc(q, vec3(.22, -.58, .26), vec3(.25, -.88, .33), .075, .06), .05);
      d = smin(d, min(rc(q, vec3(.25, -.90, .33), vec3(.17, -.925, .47), .04, .035), rc(q, vec3(.25, -.90, .33), vec3(.36, -.925, .45), .04, .035)), .03); return u(d, 1.);`,
    paint: `vec3 moss = vec3(.135, .30, .050), leaf = vec3(.30, .48, .085), belly = vec3(.70, .70, .38); c = mix(leaf, moss, smoothstep(.45, .62, n3(q * 6.))); c = mix(c, vec3(.05, .12, .025), smoothstep(.68, .74, n3(q * 7. + 5.)) * .7);
      float low = onHead ? smoothstep(-.10, -.20, h.y - .20 * h.x * h.x) : smoothstep(.30, .16, length((p.xy - vec2(0., -.56)) * vec2(1., .9))) * step(.1, p.z); c = mix(c, belly, low);`,
  },
  serpent: {
    eye: "vec4(.315, .12, .400, .118)", iris: "vec3(.98, .78, .12)", slit: 1, coat: [0.010, 1],
    head: `float d = ell(h - vec3(0., .02, .0), vec3(.56, .40, .56)); d = smin(d, ell(h - vec3(0., -.07, .34), vec3(.40, .235, .42)), .16); d = smin(d, ell(m - vec3(.30, .235, .33), vec3(.18, .075, .24)), .06);
      d = smax(d, -(abs(h.y + .155 - .10 * h.x * h.x) - .005), .02); float t = uTongue; float g = min(rc(h, vec3(0., -.16, .68), vec3(0., -.20, .70 + .22 * t), .020, .014), rc(m, vec3(0., -.20, .70 + .22 * t), vec3(.07 * t, -.24, .70 + .36 * t), .013, .006));
      return U(u(d, 1.), u(t > .02 ? g : 9., 5.));`,
    body: `float a = atan(p.x, p.z); vec2 k = vec2(length(p.xz), p.y); float d = length((k - vec2(.45, -.80)) * vec2(1., 1.05)) - .165; d = min(d, length(k - vec2(.33, -.565)) - .145); d = smin(d, rc(p, vec3(0., -.50, -.12), vec3(0., -.05, -.08), .20, .17), .06); return u(d, 1.);`,
    paint: `vec3 jade = vec3(.028, .205, .125), mint = vec3(.16, .52, .30), belly = vec3(.70, .74, .48); float a = atan(p.x, p.z); float band = sin(onHead ? h.z * 9. + m.x * 7. : a * 7.); c = mix(jade, mint, smoothstep(.35, .75, band) * .75); if (onHead) c = mix(c, belly, smoothstep(-.13, -.19, h.y)); else c = mix(c, belly, smoothstep(.10, -.05, abs(p.x) - .05) * smoothstep(-.52, -.42, p.y) * step(-.1, p.z)); c = mix(c, vec3(.9, .68, .25), smoothstep(.93, .99, band) * .5);`,
  },
};

/** Only the owl can fly: it carries the letters. */
export function fragment(kind: FamiliarKind, flying = false) {
  const { eye, iris, slit, coat, head, body, paint } = SCULPTURES[kind];
  const scaled = kind === "serpent", wet = kind === "frog" || scaled;
  return `#version 300 es
precision highp float;
uniform vec2 uSize; uniform vec4 uHead; // yaw, pitch, roll, lift
uniform vec4 uEyes; // look x, look y, upper lid, lower lid
uniform vec3 uRest; // squash, breath, glass
uniform float uTongue; out vec4 o;
${flying ? FLIGHT.uniforms : ""}
const vec3 KEY = vec3(-.55, .56, .62); const vec4 EYE = ${eye};
float hash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + 1.), f.x), f.y), f.z); }
float ell(vec3 p, vec3 r) { float a = length(p / r), b = length(p / (r * r)); return a * (a - 1.) / max(b, 1e-4); }
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
float smax(float a, float b, float k) { return -smin(-a, -b, k); }
float rc(vec3 p, vec3 a, vec3 b, float r1, float r2) { vec3 ba = b - a, pa = p - a; float l2 = dot(ba, ba), rr = r1 - r2, a2 = l2 - rr * rr, il2 = 1. / l2, y = dot(pa, ba), z = y - l2; vec3 x = pa * l2 - ba * y; float x2 = dot(x, x), y2 = y * y * l2, z2 = z * z * l2, k = sign(rr) * rr * rr * x2;
  if (sign(z) * a2 * z2 > k) return sqrt(x2 + z2) * il2 - r2; if (sign(y) * a2 * y2 < k) return sqrt(x2 + y2) * il2 - r1; return (sqrt(x2 * a2 * il2) + y * rr) * il2 - r1; }
vec2 u(float d, float part) { return vec2(d, part); }
vec2 U(vec2 a, vec2 b) { return a.x < b.x ? a : b; }
mat3 spin(vec3 a) { vec3 c = cos(a), s = sin(a); return mat3(c.y, 0., -s.y, 0., 1., 0., s.y, 0., c.y) * mat3(1., 0., 0., 0., c.x, s.x, 0., -s.x, c.x) * mat3(c.z, s.z, 0., -s.z, c.z, 0., 0., 0., 1.); }
mat3 turn;
const float SCALE = .80;
vec3 toHead(vec3 p) { return (p - vec3(0., .20 + uHead.w, .06)) * turn / SCALE; }
vec2 head(vec3 h) { vec3 m = vec3(abs(h.x), h.yz); ${head} }
${flying ? FLIGHT.shapes : ""}vec2 body(vec3 p) { ${flying ? FLIGHT.body : body} }
float comb(vec3 q) {
  ${scaled
    ? `vec2 g = vec2(atan(q.x, q.z) * 11., q.y * 26.); g.x += step(.5, fract(g.y * .5)) * .5; vec2 f = fract(g) - .5; return smoothstep(.55, .1, length(f * vec2(1., .8))) - .5;`
    : `float k = ${coat[1].toFixed(1)}; return n3(q * vec3(k, k * .62, k)) * .62 + n3(q * vec3(k * 2.3, k * 1.3, k * 2.3) + 7.) * .38 - .5;`}
}
float strands(vec3 q) { float a = atan(q.x, q.y), r = length(q.xy); a += (n3(q * 3.) - .5) * .5; vec2 d = vec2(sin(a), cos(a)); return n3(vec3(d * 17., r * 2.6)) * .6 + n3(vec3(d * 38., r * 4. + q.z * 3.)) * .4 - .5; }
bool onHead;
vec2 scene(vec3 p, bool fine) {
  p.y = (p.y + .95) / (1. - uRest.x) - .95; p.xz *= 1. - uRest.x * .5;
  vec3 h = toHead(p), b = p; b.xz /= 1. + uRest.y * .03;
  vec2 a = head(h); a.x *= SCALE; vec2 c = body(b); onHead = a.x < c.x;
  vec2 d = onHead ? a : c;
  if (fine && uRest.z < .5 && (d.y < 1.5 || (d.y > 5.5 && d.y < 6.5)) && d.x < .12) d.x -= d.y > 5.5 ? strands(h) * .12 : comb(onHead ? h : b) * ${coat[0].toFixed(3)} * (d.y > 1.3 && d.y < 1.5 ? .3 : 1.) * (onHead ? 1. - .8 * smoothstep(.12, .0, length(vec3(abs(h.x), h.yz) - EYE.xyz) - EYE.w) : 1.);
  vec3 e = vec3(abs(h.x), h.yz) - EYE.xyz; float eye = (length(e) - EYE.w) * SCALE;
  if (eye < d.x) { d = vec2(eye, 2.); onHead = true; }
  return d;
}
vec3 room(vec3 r) {
  vec2 w = (r.xy - vec2(-.50, .46)) / vec2(.21, .27); float pane = smoothstep(1.1, .85, max(abs(w.x), abs(w.y))) * (.25 + .75 * smoothstep(.04, .16, abs(w.x))) * (.25 + .75 * smoothstep(.04, .16, abs(w.y)));
  return vec3(1.6, 1.9, 2.1) * pane + vec3(1.5, .75, .28) * exp(-dot(r.xy - vec2(.62, .10), r.xy - vec2(.62, .10)) * 45.);
}
void main() {
  vec2 uv = (gl_FragCoord.xy * 2. - uSize) / uSize.y * 1.06; turn = spin(vec3(uHead.y, uHead.x, uHead.z));${flying ? " trunk = transpose(spin(uTrunk.xyz)); uv *= 1.22; uv.y += .02;" : ""}
  vec3 ro = vec3(uv, 2.2), p = ro; float t = 0., near = 9.; vec2 d = vec2(1.); bool hit = false; float px = 2.4 / uSize.y;
  for (int i = 0; i < 72; i++) { p = ro - vec3(0., 0., t); d = scene(p, true); near = min(near, d.x); if (d.x < .0022) { hit = true; break; } t += d.x * .78; if (t > 3.6) break; }
  float ground = ${flying ? "0. * " : ""}exp(-pow(length((uv - vec2(.05, -.955)) / vec2(.62, .075)), 2.) * 1.6) * .55;
  if (!hit) { o = vec4(0., 0., 0., ground); return; }
  bool top = onHead; float part = d.y; vec2 e = vec2(1., -1.) * .0045;
  vec3 n = normalize(e.xyy * scene(p + e.xyy, true).x + e.yyx * scene(p + e.yyx, true).x + e.yxy * scene(p + e.yxy, true).x + e.xxx * scene(p + e.xxx, true).x);
  float open = clamp(scene(p + n * .16, false).x / .16, 0., 1.); open = mix(.34, 1., open);
  onHead = top; vec3 b = p; b.y = (b.y + .95) / (1. - uRest.x) - .95; vec3 h = toHead(b), m = vec3(abs(h.x), h.yz), q = onHead ? h : b, c = vec3(.5); p = b;
  vec3 r = reflect(vec3(0., 0., -1.), n); float gloss = ${wet ? ".55" : ".05"}, key = max(0., dot(n, normalize(KEY)) * .74 + .26), candle = max(0., dot(n, normalize(vec3(.85, -.05, .35))));
  { ${paint} ${flying ? FLIGHT.paint : ""} }
  if (uRest.z > .5) c = mix(c, vec3(dot(c, vec3(.33))), -.35);
  float shade = part > 5.5 ? strands(h) : comb(q);
  if (part > 6.5) c = vec3(.80, .78, .76);
  else if (part < 1.5 || part > 5.5) c *= .80 + ${wet ? ".25" : ".62"} * (shade + .35);
  if (part > 1.5 && part < 2.5) {
    vec3 s = (m - EYE.xyz) / EYE.w; float flip = h.x < 0. ? -1. : 1.; vec3 at = normalize(vec3(uEyes.x * .42 * flip, uEyes.y * .40, 1.)); vec3 w = s - at * dot(s, at); float a = dot(s, at);
    float lid = 1.15 - 2.3 * uEyes.z + .16 * s.x * s.x, low = -1.15 + 1.75 * uEyes.w - .55 * s.x * s.x * uEyes.w;
    if (s.y > lid || s.y < low) { c *= .72; gloss = .06; }
    else {
      float ring = length(w * vec3(1., 1., 1.)), hole = length(w * ${slit > 0 ? "vec3(1.75, .82, 1.)" : slit < 0 ? "vec3(.72, 1.55, 1.)" : "vec3(1.)"});
      c = mix(${iris} * (.55 + .75 * smoothstep(.80, .35, ring)) * (.82 + .35 * n3(vec3(atan(w.y, w.x) * 7., ring * 3., 2.))), vec3(.008, .006, .007), smoothstep(${slit === 0 ? ".66, .60" : ".60, .54"}, hole)); c = mix(c, vec3(.010, .007, .006), smoothstep(.84, .93, ring) + step(a, 0.));
      c *= .55 + .45 * smoothstep(lid, lid - .5, s.y); vec3 col = c * (.65 + .5 * key) + room(r) * .9; col = 1. - exp(-col * 1.55); o = vec4(pow(col, vec3(1. / 2.2)), 1.); return;
    }
  } else if (part > 2.5 && part < 3.5) { c = vec3(.050, .030, .032); gloss = .7; }
  else if (part > 3.5 && part < 4.5) { c = ${kind === "owl" ? "vec3(.36, .24, .13)" : "vec3(.86, .50, .07)"}; gloss = .42; }
  else if (part > 4.5 && part < 5.5) { c = vec3(.62, .05, .09); gloss = .5; }
  float rim = pow(1. - max(n.z, 0.), 2.6);
  vec3 col = c * (vec3(1.02, 1.05, 1.10) * key * 1.18 + vec3(.13, .18, .24) * (.6 + .4 * n.y) + vec3(.60, .31, .11) * candle) * open;
  col += c * rim * ${wet ? ".25" : ".55"} * vec3(.75, .85, 1.) * open + room(r) * gloss * (.12 + .88 * rim) * open;
  float alpha = 1.;
  if (uRest.z > .5) { // blown glass: the colour gathers at the edges, the window sits on top
    float thick = 1. - max(n.z, 0.); col = c * (.35 + 1.5 * thick) * (.55 + .6 * key) + c * pow(max(0., dot(n, normalize(vec3(.5, -.7, .3)))), 2.) * 1.4 + room(r) * (.35 + .65 * rim) + vec3(.55, .75, .9) * rim * .5; alpha = mix(.72, 1., thick); }
  col = 1. - exp(-col * 1.42); o = vec4(pow(max(col, 0.), vec3(1. / 2.2)) * alpha, alpha);
}`;
}

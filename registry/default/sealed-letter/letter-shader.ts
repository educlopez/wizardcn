export const SHARDS = 14;
export const CHIPS = 8;

export const VERTEX = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2. - 1., 0., 1.);
}`;

/*
 * The envelope is 1.65 wide and 1 tall, centred on the origin. Pass 0 paints
 * what sits behind the letter, pass 1 what sits in front of it.
 */
export const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform int uPass;
uniform float uFlap, uCurl, uCrack, uBroken;
uniform vec2 uHit, uAim;
uniform vec2 uSeed[${SHARDS}];
uniform vec4 uPose[${SHARDS}];
uniform vec2 uKind[${SHARDS}];
uniform vec4 uChip[${CHIPS}];
out vec4 outColor;

const vec2 HALF = vec2(.822, .497);
const vec2 SEAL = vec2(0., .035);
const float WAX = .158, FOLD = .497, LENGTH = .575, EYE = 6.;
const vec3 KEY = vec3(-.50, .56, .66);

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { return noise(p) * .55 + noise(p * 2.13 + 7.1) * .29 + noise(p * 4.41 + 3.7) * .16; }
vec2 turn(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
float seg(vec2 p, vec2 a, vec2 b) { vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)); }
float box(vec2 p, vec2 b, float r) { vec2 d = abs(p) - b + r; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; }

/* The same room every Wizardcn material reflects: window left, candles right. */
vec3 room(vec3 d) {
  float az = atan(d.x, d.z), el = asin(clamp(d.y, -1., 1.));
  vec3 c = mix(vec3(.012, .015, .02), vec3(.06, .075, .09), smoothstep(-.5, 1., d.y));
  vec2 w = vec2(az + .72, el - .56) / vec2(.34, .46);
  float arch = max(abs(w.x), w.y > .25 ? length(vec2(abs(w.x) + .55, (w.y - .25) * 1.25)) / 1.55 : -w.y);
  float lead = smoothstep(.03, .12, abs(w.x)) * smoothstep(.02, .10, abs(fract(w.y * 1.6 + .2) - .5));
  c += smoothstep(1.06, .86, arch) * (.35 + .65 * lead) * vec3(4.6, 6., 7.2);
  for (int i = 0; i < 3; i++) { vec2 k = vec2(az - .70 - float(i) * .2, el - .22 - .09 * float(i == 1)); c += vec3(8., 4., 1.3) * exp(-dot(k, k) * 190.) + vec3(.5, .22, .07) * exp(-dot(k, k) * 12.); }
  return c;
}

/* ---------- paper */
float fibre(vec2 p) { return fbm(p * 95.) * .55 + noise(turn(p, .5) * vec2(36., 260.)) * .25 + noise(turn(p, -.9) * vec2(240., 30.)) * .20; }
vec3 paper(vec2 p, vec2 slope, float seed) {
  p += seed; float e = .0035, h = fibre(p);
  vec3 n = normalize(vec3((h - fibre(p + vec2(e, 0.))) * .55 + slope.x, (h - fibre(p + vec2(0., e))) * .55 + slope.y, 1.));
  float age = fbm(p * 3.1), spot = smoothstep(.70, .82, fbm(p * 9. + 4.));
  vec3 c = mix(vec3(.80, .60, .345), vec3(.66, .445, .225), age * .85) * (.90 + .20 * h);
  c = mix(c, vec3(.42, .23, .10), spot * .16);
  float light = .30 + .95 * max(dot(n, normalize(KEY + vec3(uAim * .25, 0.))), 0.);
  return c * light * vec3(1., .985, .95) + c * vec3(.16, .075, .02) * max(dot(n, normalize(vec3(.8, -.1, .5))), 0.);
}
vec3 lining(vec2 p, vec2 slope) {
  vec3 n = normalize(vec3(slope, 1.)); vec3 c = vec3(.012, .034, .060) * (.65 + .6 * fbm(p * 60.));
  vec2 g = p * 11., i = floor(g), f = fract(g) - .5; f -= (vec2(hash(i + 3.), hash(i + 8.)) - .5) * .5; float h = hash(i);
  float size = h > .82 ? .34 : .16; vec2 a = abs(f); float star = h > .5 ? smoothstep(.02, -.01, pow(a.x, .55) + pow(a.y, .55) - pow(size, .55)) : smoothstep(.065, .045, length(f)) * step(.22, h);
  vec3 gold = vec3(.60, .34, .10) * (.35 + .9 * max(dot(n, normalize(KEY)), 0.)) + room(reflect(vec3(0., 0., -1.), normalize(n + vec3((hash(i + 5.) - .5) * .5, (hash(i + 6.) - .5) * .5, 0.)))) * vec3(.5, .32, .12) * .35;
  return mix(c * (.45 + .9 * max(dot(n, normalize(KEY)), 0.)), gold, star);
}
float soft(float x) { return sqrt(x * x + .0012); }
float flapShape(vec2 q) { return max(dot(vec2(soft(q.x), q.y) - vec2(.815, 0.), normalize(vec2(LENGTH, .80))), abs(q.x) - .81); }
float sideShape(vec2 p) { return max(dot(vec2(-abs(p.x), p.y) - vec2(-.82, .535), normalize(vec2(.53, .79))), box(p, HALF, .012)); }
float baseShape(vec2 p) { return max(dot(vec2(soft(p.x), p.y) - vec2(0., .085), normalize(vec2(.585, .82))), box(p, HALF, .012)); }

/* ---------- wax. Units: the seal has radius 1 */
vec2 wobble(vec2 q) { return q + (vec2(noise(q * 5.3 + 2.), noise(q * 5.3 + 9.)) - .5) * .20; }
float waxEdge(vec2 q) { float a = atan(q.y, q.x); return length(q) - (.965 + .050 * sin(a * 3. + 1.1) + .038 * sin(a * 5. + .5) + .022 * sin(a * 9. + 2.4)); }
float emblem(vec2 q) {
  float d = min(min(seg(q, vec2(-.36, .20), vec2(-.19, -.27)), seg(q, vec2(-.19, -.27), vec2(0., .07))), min(seg(q, vec2(0., .07), vec2(.19, -.27)), seg(q, vec2(.19, -.27), vec2(.36, .20)))) - .034;
  vec2 s = abs(q - vec2(0., .33)); return min(d, (pow(s.x, .6) + pow(s.y, .6) - .27) * .35);
}
float relief(vec2 q) {
  float d = -waxEdge(q), r = length(q), k = 1. - clamp(d / .26, 0., 1.);
  float h = .20 * sqrt(max(0., 1. - k * k));
  h += .045 * exp(-pow((r - .755) / .055, 2.)); h -= .085 * smoothstep(.71, .665, r);
  h += .046 * smoothstep(.026, -.014, emblem(q)); h += .012 * smoothstep(.030, .0, abs(r - .575));
  return h + .012 * fbm(q * 4.2) + .0025 * noise(q * 40.);
}
/* Nearest shard, and how far the crack beside it is. */
vec2 shard(vec2 q) { vec2 w = wobble(q); float a = 9., b = 9.; int id = 0; for (int i = 0; i < ${SHARDS}; i++) { float d = distance(w, uSeed[i]); if (d < a) { b = a; a = d; id = i; } else if (d < b) b = d; } return vec2(float(id), b - a); }
vec4 wax(vec2 q, float px, float tilt, float gap) {
  float d = waxEdge(q); if (d > px) return vec4(0.);
  float e = .026, h = relief(q); vec2 g = vec2(relief(q + vec2(e, 0.)) - h, relief(q + vec2(0., e)) - h) / e;
  float reach = smoothstep(0., -.18, distance(q, uHit) - uCrack), line = 0., raw = 0.;
  if (reach > 0. && gap < .30) { float w = mix(.020, .034, uBroken); line = smoothstep(w, w * .3, gap) * reach; raw = smoothstep(w * 3.2, w, gap) * reach; }
  vec3 n = normalize(vec3(-g * 1.15 + uAim * .10 + vec2(tilt, 0.), 1.));
  float dif = max(dot(n, normalize(KEY)), 0.), thin = smoothstep(.16, .0, -d);
  vec3 c = vec3(.080, .0052, .0075) * (.16 + 1.45 * dif) * (1. + .7 * smoothstep(.02, -.01, emblem(q))); c += vec3(.16, .014, .010) * thin * (.25 + .6 * dif);
  c += vec3(.070, .012, .005) * pow(max(dot(n, normalize(vec3(.75, -.2, .6))), 0.), 2.) * .8;
  vec3 r = reflect(vec3(0., 0., -1.), n); float f = .035 + .5 * pow(1. - n.z, 4.);
  c += room(r) * f * .55 + vec3(.9, .95, 1.) * pow(max(dot(r, normalize(KEY)), 0.), 26.) * .11;
  c = mix(c, vec3(.27, .045, .035) * (.35 + .8 * dif), raw * .55); c = mix(c, vec3(.012, .001, .001), line * .92);
  return vec4(c, smoothstep(px, -px, d));
}
vec4 waxKind(vec2 q, float px, int kind) {
  if (waxEdge(q) > px) return vec4(0.); vec2 s = shard(q); int id = int(s.x);
  if (uBroken > .5 && int(uKind[id].x) != kind) return vec4(0.);
  return wax(q, px, uBroken > .5 ? (hash(vec2(s.x, 4.)) - .5) * .22 : 0., s.y);
}
void put(inout vec4 b, vec3 c, float a) { float o = a + b.a * (1. - a); b = vec4((c * a + b.rgb * b.a * (1. - a)) / max(o, 1e-4), o); }
void shade(inout vec4 b, float a) { put(b, vec3(.012, .006, .003), a); }

/* Follows the bent flap from its fold and finds the part nearest the eye. */
bool flapAt(vec2 p, out vec2 q, out float lean, out float height, out bool face) {
  float y = FOLD, z = .012, best = -1.; bool found = false; float last = y * EYE / (EYE - z) + .006; const float N = 40.;
  for (float i = 1.; i <= N; i++) {
    float s = i / N * 1.3, a = uFlap + uCurl * (s - .35) * (uFlap > .001 ? 1. : 0.), ds = 1.3 / N * LENGTH;
    y -= cos(a) * ds; z += sin(a) * ds; float k = EYE / (EYE - z), now = y * k;
    if ((p.y - last) * (p.y - now) <= 0. && z > best) {
      float t = abs(now - last) < 1e-5 ? .5 : (p.y - last) / (now - last); vec2 c = vec2(p.x / k, (s - 1.3 / N * (1. - t)) * LENGTH);
      bool out_ = now < last; float d = flapShape(c); bool held = out_ && uBroken > .5 && waxKind((vec2(c.x, FOLD - c.y) - SEAL) / WAX, .02, 1).a > .4;
      if (d < .004 || held) { best = z; found = true; q = c; lean = a; height = z; face = out_; }
    }
    last = now;
  }
  return found;
}

void main() {
  vec2 p = vec2((gl_FragCoord.x / uSize.x - .5) * 2.1, gl_FragCoord.y / uSize.y * 2.15 - .95);
  float px = 2.1 / uSize.x, body = box(p, HALF, .014); vec4 b = vec4(0.);
  float worn = 1. - .26 * exp(-max(0., -body) * 26.);
  vec2 q; float lean = 0., height = 0.; bool face = true, flap = flapAt(p, q, lean, height, face);
  bool behind = uFlap > 1.5708;
  if (uPass == 0) {
    float drop = box(p - vec2(.022, -.050), HALF, .05); shade(b, .62 * exp(-max(drop, 0.) * 17.) * step(0., body + px));
    if (flap && behind) {
      float d = flapShape(q); vec2 slope = vec2(0., sin(lean) * .55); vec3 c = face ? paper(q, slope, 3.) : lining(q, slope);
      float border = smoothstep(-.030, -.034, d); if (!face) c = mix(paper(q, slope, 5.), c, border);
      put(b, c * (1. - .35 * smoothstep(.06, 0., q.y)), smoothstep(px, -px, d));
    }
    if (body < px) { vec3 c = lining(p + 4., vec2(0.)); float hollow = exp(-max(0., FOLD - p.y) * 7.); c *= .75 - .35 * hollow; put(b, c, smoothstep(px, -px, body)); }
  } else {
    float side = sideShape(p), base = baseShape(p);
    if (side < px) {
      vec3 c = paper(p, vec2(sign(p.x) * .07, .02), 1.); float lip = smoothstep(.010, .0, -side) * step(p.y, .46); c *= 1. - .62 * exp(-max(base, 0.) * 34.) * step(0., base); c += c * lip * .45;
      put(b, c * worn, smoothstep(px, -px, side));
    }
    if (base < px) {
      vec3 c = paper(p, vec2(0., .05 + .05 * smoothstep(-.10, .0, base)), 2.); float lip = smoothstep(.007, .001, -base) * step(-.488, p.y); c += c * lip * .55; c *= 1. - .25 * smoothstep(-.44, -.497, p.y);
      put(b, c * worn, smoothstep(px, -px, base));
    }
    vec2 w = (p - SEAL) / WAX; float wpx = px / WAX;
    if (!behind) { // the flap's own shadow softens as it lifts
      float lift = sin(uFlap), reach = flapShape(vec2(p.x - .012 - lift * .05, FOLD - p.y - .016 - lift * .16) / vec2(1., max(.25, cos(uFlap)))); if (b.a > .01) shade(b, .60 * exp(-max(reach, 0.) * mix(46., 9., lift)) * b.a * (1. - lift * .55));
    }
    if (uBroken > .5) { vec4 c = waxKind(w, wpx, 0); put(b, c.rgb, c.a); }
    if (flap && !behind) {
      float d = flapShape(q); vec2 slope = vec2(0., -.05 - sin(lean) * .75); vec3 c = paper(q, slope, 3.); float lip = smoothstep(.008, .001, -d) * step(.02, q.y); c += c * lip * .5; c *= 1. - .20 * smoothstep(.05, 0., q.y); c *= 1. - .10 * smoothstep(.0035, .0, abs(d + .030));
      put(b, c, smoothstep(px, -px, d));
      vec2 s = (vec2(q.x, FOLD - q.y) - SEAL) / WAX; if (uBroken > .5) { vec4 v = waxKind(s, wpx, 1); put(b, v.rgb, v.a); }
    }
    if (uBroken < .5) {
      float sh = waxEdge(w - vec2(.09, -.13)); shade(b, .62 * exp(-max(sh, 0.) * 6.5) * b.a); vec4 c = waxKind(w, wpx, 0); put(b, c.rgb, c.a);
    } else {
      for (int i = 0; i < ${SHARDS}; i++) {
        if (int(uKind[i].x) != 2 || uPose[i].w <= 0.) continue; float flip = cos(uKind[i].y); flip = abs(flip) < .12 ? .12 : flip;
        vec2 l = turn(p - uPose[i].xy, -uPose[i].z) / WAX; if (dot(l, l) > 1.6) continue; l.x /= flip; l += uSeed[i];
        if (waxEdge(l) > wpx) continue; vec2 s = shard(l); if (int(s.x) != i) continue; vec4 c = wax(l, wpx, sin(uKind[i].y) * .9, s.y); if (flip < 0.) c.rgb = vec3(.17, .016, .014) * (.4 + .6 * abs(flip)); put(b, c.rgb, c.a * uPose[i].w);
      }
      for (int i = 0; i < ${CHIPS}; i++) { vec4 k = uChip[i]; if (k.z <= 0.) continue; vec2 l = turn(p - k.xy, k.w); float d = max(abs(l.x) * .9 + l.y * .5, -l.y) - k.z; if (d < px) put(b, vec3(.26, .022, .018) * (.6 + .8 * step(0., l.x - l.y)), smoothstep(px, -px, d)); }
    }
  }
  vec3 c = 1. - exp(-b.rgb * 1.55); c = pow(max(c, 0.), vec3(1. / 2.2)); c += (hash(gl_FragCoord.xy) - .5) / 255.;
  vec2 rim = smoothstep(vec2(.5), vec2(.47), abs(gl_FragCoord.xy / uSize - .5)); float a = b.a * rim.x * rim.y;
  outColor = vec4(clamp(c, 0., 1.) * a, a);
}`;

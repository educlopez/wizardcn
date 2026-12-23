/* A barn owl built feather by feather: a wing skeleton, layered plumage and one light. */
import { FEATHER_FS, FEATHER_VS, SOLID_FS, SOLID_VS } from "./owl-shader";

type V3 = [number, number, number];
type Feather = {
  base: V3;
  along: V3;
  normal: V3;
  length: number;
  width: number;
  bend: number;
  kind: 0 | 1 | 2 | 3;
  seed: number;
  tone: number;
};
type Solid = { centre: V3; axes: [V3, V3, V3]; kind: number };
type Pose = {
  lift: number;
  fold: number;
  stroke: number;
  speed: number;
  pitch: number;
  yaw: number;
  roll: number;
  bob: number;
  nod: number;
  turn: number;
  grip: number;
};

const FLOATS = 15;
const LIMIT = 1500;
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const random = (n: number) => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};
const unit = (v: V3): V3 => {
  const l = Math.hypot(...v) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
/** Turns about x, then y, then z. */
function rotator(x: number, y: number, z: number) {
  const [cx, sx, cy, sy, cz, sz] = [Math.cos(x), Math.sin(x), Math.cos(y), Math.sin(y), Math.cos(z), Math.sin(z)];
  return ([a, b, c]: V3): V3 => {
    const b1 = b * cx - c * sx;
    const c1 = b * sx + c * cx;
    const a2 = a * cy + c1 * sy;
    return [a2 * cz - b1 * sz, a2 * sz + b1 * cz, c1 * cy - a * sy];
  };
}

const HEAD: V3 = [0, 0.43, 0.1];
const NECK: V3 = [0, 0.27, 0.04];
/** Outline of one half of the heart-shaped face, seen from the front. */
const HEART: [number, number][] = [
  [0, 0.565], [0.05, 0.62], [0.12, 0.655], [0.19, 0.63], [0.235, 0.565], [0.248, 0.48],
  [0.228, 0.395], [0.185, 0.315], [0.125, 0.245], [0.06, 0.195], [0, 0.178], [0, 0.26], [0, 0.35], [0, 0.44], [0, 0.51],
];
const OUTER = 11;
const heart = (t: number, count = HEART.length): [number, number] => {
  const f = t * (count === HEART.length ? count : count - 1);
  const i = Math.floor(f) % HEART.length;
  const a = HEART[i];
  const b = HEART[(i + 1) % HEART.length];
  return [mix(a[0], b[0], f - Math.floor(f)), mix(a[1], b[1], f - Math.floor(f))];
};
const insideFace = (x: number, y: number) => {
  const h = Math.abs(x);
  let inside = false;
  for (let i = 0, j = HEART.length - 1; i < HEART.length; j = i++) {
    const [ax, ay] = HEART[i];
    const [bx, by] = HEART[j];
    if (ay > y !== by > y && h < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
  }
  return inside;
};

/** Plumage laid over an egg shape, each feather pointing down the slope. */
function plumage(centre: V3, radius: V3, count: number, length: number, tone: (n: V3) => number, skip: (p: V3, n: V3) => boolean) {
  const feathers: Feather[] = [];
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const ring = Math.sqrt(1 - y * y);
    const turn = i * 2.399963;
    const n: V3 = [Math.cos(turn) * ring, y, Math.sin(turn) * ring];
    const base: V3 = [centre[0] + n[0] * radius[0], centre[1] + n[1] * radius[1], centre[2] + n[2] * radius[2]];
    if (n[2] < -0.35 || skip(base, n)) continue;
    const normal = unit([n[0] / radius[0], n[1] / radius[1], n[2] / radius[2]]);
    const slope: V3 = [normal[0] * normal[1], normal[1] * normal[1] - 1, normal[2] * normal[1]];
    const along = unit(add(add(slope, normal, 0.16), [(random(i) - 0.5) * 0.35, -0.12, 0]));
    feathers.push({
      base, along, normal, length: length * (0.85 + random(i + 3) * 0.35), width: length * 0.36,
      bend: -0.14, kind: 1, seed: random(i + 9), tone: clamp(tone(n) + (random(i + 5) - 0.5) * 0.25),
    });
  }
  return feathers;
}

const BODY = plumage([0, -0.09, 0], [0.285, 0.46, 0.25], 640, 0.125,
  (n) => smooth(0.50, 0.95, Math.abs(n[0])) * 0.95 + smooth(0.55, 1, n[1]) * 0.35, () => false);
const CROWN = plumage(HEAD, [0.285, 0.265, 0.25], 420, 0.085,
  (n) => 0.72 + n[1] * 0.25, ([x, y], n) => n[2] > 0.25 && insideFace(x * 0.96, y));
const FACE: Feather[] = [-1, 1].flatMap((side) => {
  const eye: V3 = [side * 0.102, 0.452, 0.338];
  const rows: Feather[] = [];
  for (const [count, from, reach, depth] of [[74, 0.03, 1, 0], [52, 0.022, 0.62, 0.008], [30, 0.018, 0.34, 0.014]] as const)
    for (let i = 0; i < count; i++) {
      const [hx, hy] = heart((i + random(i + count) * 0.6) / count);
      const far: V3 = [side * hx, hy, 0.350 - Math.abs(hx) * 0.32];
      const d: V3 = [far[0] - eye[0], far[1] - eye[1], far[2] - eye[2] + 0.018];
      const l = Math.hypot(...d);
      const along = unit(d);
      rows.push({
        base: add(add(eye, along, from), [0, 0, depth]), along,
        normal: unit([-along[0] * 0.38, -along[1] * 0.38, 1]), length: Math.max(0.02, (l - from) * reach),
        width: 0.0125 + 0.008 * reach, bend: 0.04, kind: 2, seed: random(i * 3 + count), tone: clamp(l * 2.6),
      });
    }
  for (let i = 0; i < 46; i++) {
    const [hx, hy] = heart(i / 45, OUTER);
    const p: V3 = [side * hx, hy, 0.352 - Math.abs(hx) * 0.34];
    const along = unit([p[0] - eye[0] * 0.7, p[1] - 0.43, -0.10]);
    rows.push({ base: add(p, along, -0.012), along, normal: [0, 0, 1], length: 0.05, width: 0.017, bend: -0.1, kind: 3, seed: random(i + 70), tone: 1 });
  }
  return rows;
});

/** Feathers of one wing for a pose, from shoulder to fingertip. */
function wing(side: number, pose: Pose): Feather[] {
  const { lift, fold, stroke, speed } = pose;
  const feathers: Feather[] = [];
  const heading = (angle: number, back = 0): V3 =>
    unit([side * Math.cos(angle), Math.sin(angle), stroke * Math.max(0, Math.cos(angle)) + back]);
  const a1 = lift - 0.28 - fold * 0.45;
  const a2 = lift + 0.24 + fold * 0.5;
  const a3 = lift - 0.02 - fold * 0.85;
  const shoulder: V3 = [side * 0.17, 0.13, 0.0];
  const elbow = add(shoulder, heading(a1), 0.27);
  const wrist = add(elbow, heading(a2), 0.40);
  const finger = add(wrist, heading(a3), 0.23);
  const drag = -0.10 - speed * 0.16;
  const feather = (base: V3, angle: number, length: number, width: number, layer: number, seed: number, tone: number, bend = 0.10 + speed * 0.20) => {
    const along = heading(angle, drag);
    feathers.push({ base: add(base, [0, 0, layer]), along, normal: [side * 0.05, 0.10, 1], length, width, bend: -bend, kind: 0, seed, tone });
  };
  const on = (a: V3, b: V3, t: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
  for (let i = 0; i < 5; i++) feather(on(shoulder, elbow, i / 5), a1 - 1.62 + i * 0.03, 0.36 + i * 0.012, 0.052, -0.012 - i * 0.004, i + 1, 0.1);
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    feather(on(elbow, wrist, t), a2 - mix(1.80, 1.52, t) + fold * 0.2, mix(0.41, 0.47, t), 0.050, -0.034 - i * 0.004, i + 11, 0.05);
  }
  for (let i = 0; i < 10; i++) {
    const t = i / 9;
    const open = mix(1.38, 0.05, Math.pow(t, 0.82)) + fold * 0.25 * (1 - t);
    feather(on(wrist, finger, t), a3 - open, mix(0.50, 0.66, Math.sin(Math.min(1, t * 1.2) * 1.57)) * (t > 0.85 ? 0.93 : 1), 0.043, -0.080 - i * 0.004, i + 31, 0);
  }
  // Coverts: three rows that shorten towards the leading edge.
  for (const [count, length, width, layer, rise, tone] of [[27, 0.205, 0.036, 0.004, 0, 0.22], [31, 0.135, 0.030, 0.018, 0.012, 0.50], [36, 0.085, 0.024, 0.032, 0.026, 0.92]] as const)
    for (let i = 0; i < count; i++) {
      const t = (i / (count - 1)) * 3;
      const base = t < 1 ? on(shoulder, elbow, t) : t < 2 ? on(elbow, wrist, t - 1) : on(wrist, finger, t - 2);
      const angle = t < 1 ? mix(a1 - 1.6, a2 - 1.78, t) : t < 2 ? mix(a2 - 1.78, a3 - 1.3, t - 1) : mix(a3 - 1.3, a3 - 0.35, t - 2);
      feather(add(base, [0, rise, 0]), angle + (random(i + count) - 0.5) * 0.14, length * (0.9 + random(i) * 0.2), width, layer + (i % 2) * 0.003 - i * 0.0008, i + count, clamp(tone + (random(i * 2 + count) - 0.5) * 0.3), 0.12);
    }
  return feathers;
}

function build(pose: Pose) {
  const body = rotator(pose.pitch, pose.yaw, pose.roll);
  const head = rotator(pose.nod - pose.pitch * 0.85, pose.turn - pose.yaw * 0.5, -pose.roll * 0.9);
  const move: V3 = [0, pose.bob, 0];
  const place = (p: V3) => add(body(p), move);
  const placeHead = (p: V3) => place(add(NECK, head(add(p, NECK, -1))));
  const feathers: Feather[] = [];
  const push = (list: Feather[], point: (p: V3) => V3, turn: (v: V3) => V3) => {
    for (const f of list) feathers.push({ ...f, base: point(f.base), along: turn(f.along), normal: turn(f.normal) });
  };
  push(BODY, place, body);
  const onHead = (v: V3) => body(head(v));
  push(CROWN, placeHead, onHead);
  push(FACE, placeHead, onHead);
  push([...wing(-1, pose), ...wing(1, pose)], place, body);
  const spread = 0.10 + Math.max(0, pose.speed) * 0.05 + pose.grip * 0.05;
  push(Array.from({ length: 10 }, (_, i): Feather => {
    const t = i - 4.5;
    return { base: [t * 0.018, -0.44, -0.10 - Math.abs(t) * 0.006], along: unit([t * spread, -1, -0.12]), normal: [0, 0.1, 1], length: 0.34 - Math.abs(t) * 0.008, width: 0.045, bend: -0.12, kind: 0, seed: i + 60, tone: 0.15 };
  }), place, body);

  const solids: Solid[] = [];
  const egg = (centre: V3, r: V3, kind: number, point = place, turn = body) =>
    solids.push({ centre: point(centre), axes: [turn([r[0], 0, 0]), turn([0, r[1], 0]), turn([0, 0, r[2]])], kind });
  egg([0, -0.09, 0], [0.275, 0.45, 0.24], 0);
  egg(HEAD, [0.272, 0.252, 0.228], 0, placeHead, onHead);
  for (const s of [-1, 1]) egg([s * 0.102, 0.452, 0.338], [0.041, 0.044, 0.034], 1, placeHead, onHead);
  egg([0, 0.388, 0.372], [0.021, 0.075, 0.030], 2, placeHead, onHead);
  egg([0, 0.332, 0.378], [0.014, 0.036, 0.024], 2, placeHead, onHead);
  /** A tapered limb between two points. */
  const limb = (a: V3, b: V3, r: number, kind: number) => {
    const d = add(b, a, -1);
    const y = unit(d);
    const x = unit([y[1], -y[0], 0.0001]);
    const z: V3 = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
    const h = Math.hypot(...d) / 2;
    solids.push({ centre: add(a, d, 0.5), axes: [[x[0] * r, x[1] * r, x[2] * r], [y[0] * h, y[1] * h, y[2] * h], [z[0] * r, z[1] * r, z[2] * r]], kind });
  };
  for (const s of [-1, 1]) {
    const reach = mix(0.17, 0, pose.grip);
    const foot = place([s * 0.105, -0.735 + reach, 0.10 - reach * 0.6]);
    limb(place([s * 0.115, -0.36, 0.04]), add(foot, [0, 0.05, -0.01]), 0.062, 3);
    for (const toe of [-1, 0, 1]) {
      const curl = mix(0.035, 0.075, pose.grip);
      const knuckle = add(foot, [toe * 0.042, 0.012, 0.045]);
      const end = add(foot, [toe * 0.056, -curl, 0.058]);
      limb(add(foot, [toe * 0.012, 0.03, 0]), knuckle, 0.018, 4);
      limb(add(knuckle, [0, 0.008, 0]), end, 0.0155, 4);
      limb(add(end, [0, 0.012, 0]), add(end, [toe * 0.003, -0.045, -0.006]), 0.0085, 5);
    }
  }
  return { feathers, solids };
}

/** Pose for a moment of the journey: glide, brake, let go, leave. */
function choreography(p: number, seconds: number): Pose {
  const beats = (q: number) => smooth(0.22, 0.34, q) * (q - 0.28) * seconds * 3.1 + Math.max(0, q - 0.63) * seconds * 0.9;
  const effort = mix(0.10, 0.54, smooth(0.22, 0.38, p));
  const phase = beats(p) * Math.PI * 2;
  const wave = Math.sin(phase);
  const rate = Math.cos(phase) * smooth(0.2, 0.34, p);
  const leave = smooth(0.64, 0.86, p);
  const brake = smooth(0.2, 0.42, p) * (1 - leave);
  return {
    lift: mix(0.16, 0.24, brake) + wave * effort,
    fold: 0.06 + Math.max(0, rate) * 0.42 * effort + leave * 0.06,
    stroke: mix(0.06, 0.20, brake) - rate * 0.30 * effort,
    speed: -rate * effort * 1.5,
    pitch: mix(0.42, -0.05, smooth(0.12, 0.42, p)) + leave * 0.30,
    yaw: mix(0.42, 0, smooth(0.05, 0.4, p)) + leave * 0.62,
    roll: mix(-0.14, 0, smooth(0.05, 0.4, p)) - leave * 0.16,
    bob: -wave * 0.045 * effort,
    nod: smooth(0.44, 0.54, p) * (1 - smooth(0.62, 0.70, p)) * 0.30,
    turn: leave * 0.12,
    grip: 1 - smooth(0.61, 0.67, p),
  };
}

function createRenderer() {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, depth: true, powerPreference: "low-power", preserveDrawingBuffer: true });
  if (!gl) return null;
  const compile = (vertex: string, fragment: string) => {
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
  };
  const feather = compile(FEATHER_VS, FEATHER_FS);
  const solid = compile(SOLID_VS, SOLID_FS);
  if (!feather || !solid) return null;
  const mesh = (points: number[], index: number[], size: number) => {
    const array = gl.createVertexArray();
    gl.bindVertexArray(array);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, size, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(index), gl.STATIC_DRAW);
    return { array, count: index.length };
  };
  const sheet = (rows: number, columns: number, point: (a: number, b: number) => number[]) => {
    const points: number[] = [];
    const index: number[] = [];
    for (let i = 0; i <= rows; i++)
      for (let j = 0; j <= columns; j++) {
        points.push(...point(i / rows, j / columns));
        if (i === rows || j === columns) continue;
        const a = i * (columns + 1) + j;
        index.push(a, a + 1, a + columns + 1, a + 1, a + columns + 2, a + columns + 1);
      }
    return [points, index] as const;
  };
  const vane = mesh(...sheet(12, 4, (a, b) => [a < 0.7 ? a : 1 - Math.pow((1 - a) / 0.3, 1.7) * 0.3, b * 2 - 1]), 2);
  const data = new Float32Array(LIMIT * FLOATS);
  const instances = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, instances);
  gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
  let offset = 0;
  for (const [slot, size] of [[1, 3], [2, 3], [3, 3], [4, 4], [5, 2]]) {
    gl.enableVertexAttribArray(slot);
    gl.vertexAttribPointer(slot, size, gl.FLOAT, false, FLOATS * 4, offset * 4);
    gl.vertexAttribDivisor(slot, 1);
    offset += size;
  }
  const ball = mesh(...sheet(18, 26, (a, b) => {
    const [v, h] = [a * Math.PI, b * Math.PI * 2];
    return [Math.sin(v) * Math.cos(h), Math.cos(v), Math.sin(v) * Math.sin(h)];
  }), 3);
  const u = { centre: gl.getUniformLocation(solid, "uCentre"), axes: gl.getUniformLocation(solid, "uAxes"), kind: gl.getUniformLocation(solid, "uKind") };
  gl.enable(gl.DEPTH_TEST);

  return (target: CanvasRenderingContext2D, pose: Pose) => {
    if (gl.isContextLost()) return false;
    const { width, height } = target.canvas;
    const [w, h] = [Math.round(width * 1.4), Math.round(height * 1.4)];
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const { feathers, solids } = build(pose);
    const count = Math.min(LIMIT, feathers.length);
    for (let i = 0; i < count; i++) {
      const f = feathers[i];
      data.set([...f.base, ...f.along, ...f.normal, f.length, f.width, f.bend, f.kind, f.seed, f.tone], i * FLOATS);
    }
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(feather);
    gl.bindVertexArray(vane.array);
    gl.bindBuffer(gl.ARRAY_BUFFER, instances);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, count * FLOATS);
    gl.drawElementsInstanced(gl.TRIANGLES, vane.count, gl.UNSIGNED_SHORT, 0, count);
    gl.useProgram(solid);
    gl.bindVertexArray(ball.array);
    for (const s of solids) {
      gl.uniform3fv(u.centre, s.centre);
      gl.uniformMatrix3fv(u.axes, false, s.axes.flat());
      gl.uniform1i(u.kind, s.kind);
      gl.drawElements(gl.TRIANGLES, ball.count, gl.UNSIGNED_SHORT, 0);
    }
    target.clearRect(0, 0, width, height);
    target.imageSmoothingQuality = "high";
    target.drawImage(canvas, 0, 0, width, height);
    return true;
  };
}
let renderer: ReturnType<typeof createRenderer> | undefined;

/** Draws the owl for as long as the flight animation of its parent runs. */
export function mountOwl(canvas: HTMLCanvasElement, flight: HTMLElement): (() => void) | null {
  renderer ??= createRenderer();
  const target = canvas.getContext("2d");
  if (!renderer || !target) return null;
  const draw = renderer;
  const journey = flight.getAnimations()[0];
  const length = Number(journey?.effect?.getComputedTiming().duration) || 2160;
  const ratio = Math.min(2, devicePixelRatio || 1);
  canvas.width = Math.round(canvas.offsetWidth * ratio);
  canvas.height = Math.round(canvas.offsetHeight * ratio);
  let frame = 0;
  const paint = () => {
    const p = clamp(Number(journey?.currentTime ?? length) / length);
    if (canvas.width) draw(target, choreography(p, length / 1000));
    return p;
  };
  const tick = () => {
    frame = paint() < 1 ? requestAnimationFrame(tick) : 0;
  };
  paint();
  if (journey) frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}

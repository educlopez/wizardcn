/* Seven small animals, sculpted in one fragment shader and lit by the same room as the owl. */
import { VERTEX, fragment } from "./familiar-shader";
import type { FamiliarKind, FamiliarMood, FamiliarState } from "./spellwork-familiar";

export type FamiliarLook = {
  state: FamiliarState;
  mood: FamiliarMood;
  followPointer: boolean;
};
export type LivingFamiliar = {
  update: (look: FamiliarLook) => void;
  dispose: () => void;
};
type Pose = {
  yaw: number; pitch: number; roll: number; lift: number;
  lookX: number; lookY: number; lid: number; cheek: number;
  squash: number; breath: number; tongue: number;
};

const NAMES = ["uSize", "uHead", "uEyes", "uRest", "uTongue"] as const;

function createRenderer() {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", {
    alpha: true, antialias: false, depth: false,
    powerPreference: "low-power", preserveDrawingBuffer: true,
  });
  if (!gl) return null;
  const programs = new Map<FamiliarKind, { program: WebGLProgram; at: Record<string, WebGLUniformLocation | null> } | null>();
  const compile = (kind: FamiliarKind) => {
    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, fragment(kind)],
    ] as const) {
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
  return (kind: FamiliarKind, target: CanvasRenderingContext2D, pose: Pose, glass: boolean) => {
    if (gl.isContextLost()) return false;
    if (!programs.has(kind)) programs.set(kind, compile(kind));
    const entry = programs.get(kind);
    if (!entry) return false;
    const out = target.canvas.width;
    const side = Math.min(560, Math.round(out * 1.35));
    if (Math.min(canvas.width, canvas.height) < side) canvas.width = canvas.height = side;
    const { program, at } = entry;
    gl.viewport(0, 0, side, side);
    gl.useProgram(program);
    gl.uniform2f(at.uSize, side, side);
    gl.uniform4f(at.uHead, pose.yaw, pose.pitch, pose.roll, pose.lift);
    gl.uniform4f(at.uEyes, pose.lookX, pose.lookY, pose.lid, pose.cheek);
    gl.uniform3f(at.uRest, pose.squash, pose.breath, glass ? 1 : 0);
    gl.uniform1f(at.uTongue, pose.tongue);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    target.clearRect(0, 0, out, out);
    target.imageSmoothingQuality = "high";
    target.drawImage(canvas, 0, canvas.height - side, side, side, 0, 0, out, out);
    return true;
  };
}
let renderer: ReturnType<typeof createRenderer> | undefined;

const wave = (t: number, seconds: number) => Math.sin((t / seconds) * Math.PI * 2);
const bump = (t: number, at: number, length: number) => {
  const x = (t - at) / length;
  return x <= 0 || x >= 1 ? 0 : Math.sin(x * Math.PI);
};

/** What each state looks like in the body. */
function perform(state: FamiliarState, t: number, since: number): Partial<Pose> {
  switch (state) {
    case "thinking":
      return { yaw: -0.22 + wave(t, 5) * 0.07, pitch: -0.16, roll: 0.17 + wave(t, 6) * 0.04, lookX: -0.7, lookY: 0.75 };
    case "working":
      return { pitch: 0.17 + wave(t, 0.62) * 0.035, yaw: wave(t, 2.1) * 0.1, lookX: wave(t, 2.1) * 0.85, lookY: -0.55, lid: 0.16, squash: 0.012 + wave(t, 0.62) * 0.012 };
    case "waiting":
      return { roll: wave(t, 4.4) * 0.15, yaw: wave(t, 8.8) * 0.18, lookY: 0.1, lid: 0.12 };
    case "blocked":
      return { yaw: wave(since, 0.34) * 0.3 * Math.max(0, 1 - since / 1.1), pitch: 0.15, lid: 0.36, lookY: -0.25, squash: 0.03 };
    case "done": {
      const hop = Math.abs(Math.sin(Math.min(since, 1.05) / 0.35 * Math.PI)) * Math.max(0, 1 - since / 1.15);
      return { lift: hop * 0.12, squash: -hop * 0.07 + bump(since, 1, 0.3) * 0.07, cheek: 0.62, pitch: -0.08, roll: wave(t, 3) * 0.05 };
    }
    default:
      return { yaw: wave(t, 9) * 0.05, roll: wave(t, 7) * 0.025 };
  }
}

/** Small signs in brass and wax beside the head, for the states a pose cannot say alone. */
function sign(g: CanvasRenderingContext2D, state: FamiliarState, t: number, since: number) {
  const s = g.canvas.width;
  const metal = (x: number, y: number, r: number, wax = false) => {
    const fill = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
    const tones = wax ? ["#f2a49f", "#a8242e", "#5a0d14"] : ["#fff6dc", "#e0ac64", "#8a5d2c"];
    tones.forEach((tone, i) => fill.addColorStop(i / 2, tone));
    g.fillStyle = fill;
  };
  const star = (x: number, y: number, r: number) => {
    metal(x, y, r);
    g.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
      const l = i % 2 ? r * 0.28 : r;
      g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    }
    g.fill();
  };
  g.save();
  if (state === "thinking")
    for (let i = 0; i < 3; i++) {
      const up = Math.max(0, wave(t - i * 0.22, 1.5));
      const [x, y, r] = [s * (0.78 + i * 0.062), s * (0.16 - i * 0.042 - up * 0.018), s * (0.017 + i * 0.006)];
      g.globalAlpha = 0.55 + up * 0.45;
      metal(x, y, r);
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
    }
  if (state === "working")
    for (let i = 0; i < 5; i++) {
      const a = t * 2.6 - i * 0.24;
      // Sparks pass behind the head, so the far half is left out.
      if (Math.sin(a) < -0.05) continue;
      g.globalAlpha = (1 - i / 6) * Math.min(1, Math.sin(a) * 4 + 0.2);
      star(s * (0.5 + Math.cos(a) * 0.45), s * (0.44 + Math.sin(a) * 0.1), s * (0.036 - i * 0.005));
    }
  if (state === "blocked") {
    const pop = Math.min(1, since / 0.22);
    const [x, y, r] = [s * 0.84, s * 0.17, s * 0.075 * (pop < 1 ? pop * 1.15 : 1)];
    metal(x, y, r, true);
    g.beginPath();
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      const l = r * (1 + Math.sin(a * 5 + 1) * 0.055 + Math.sin(a * 3) * 0.04);
      g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    }
    g.fill();
    g.fillStyle = "#ffe9c9";
    g.beginPath();
    g.roundRect(x - r * 0.12, y - r * 0.52, r * 0.24, r * 0.6, r * 0.12);
    g.roundRect(x - r * 0.13, y + r * 0.24, r * 0.26, r * 0.26, r * 0.13);
    g.fill();
  }
  if (state === "done")
    for (let i = 0; i < 5; i++) {
      const life = Math.min(1, Math.max(0, (since - i * 0.05) / 1.1));
      if (life >= 1 && i) continue;
      const a = -2.5 + i * 0.47;
      const far = 0.36 + 0.13 * (1 - (1 - life) ** 3);
      g.globalAlpha = i ? 1 - life : 1;
      if (i) star(s * (0.5 + Math.cos(a) * far), s * (0.42 + Math.sin(a) * far), s * 0.036);
      else star(s * 0.84, s * 0.16, s * 0.06 * Math.min(1, life * 5));
    }
  g.restore();
}

export function mountFamiliar(
  canvas: HTMLCanvasElement,
  { kind, glass, still, look }: { kind: FamiliarKind; glass: boolean; still: boolean; look: FamiliarLook },
): LivingFamiliar | null {
  renderer ??= createRenderer();
  const g = canvas.getContext("2d");
  if (!renderer || !g) return null;
  const draw = renderer;
  const side = Math.round(canvas.offsetWidth * Math.min(2, devicePixelRatio || 1)) || 1;
  canvas.width = canvas.height = side;
  const pose: Pose = { yaw: 0, pitch: 0, roll: 0, lift: 0, lookX: 0, lookY: 0, lid: 0, cheek: 0, squash: 0, breath: 0, tongue: 0 };
  // Two of a kind on one page should not blink together.
  let t = Math.random() * 20;
  let since = 9, last = 0, frame = 0, blink = t + 1.5, flick = t + 2.5, pointer: [number, number] | null = null;
  let current = look;

  const compose = (dt: number) => {
    const act = perform(current.state, t, since);
    const goal: Pose = { yaw: 0, pitch: 0, roll: 0, lift: 0, lookX: 0, lookY: 0, lid: 0, cheek: 0, squash: 0, breath: 0, tongue: 0, ...act };
    if (current.mood === "happy") goal.cheek = Math.max(goal.cheek, 0.5);
    if (pointer && current.followPointer && !["working", "thinking"].includes(current.state)) {
      goal.yaw += pointer[0] * 0.5;
      goal.pitch += -pointer[1] * 0.3;
      goal.lookX = pointer[0];
      goal.lookY = pointer[1];
    }
    const ease = dt ? 1 - Math.exp(-dt * 9) : 1;
    for (const key of Object.keys(goal) as (keyof Pose)[]) {
      // Hops and shakes keep their own timing. Everything else settles.
      const direct = key === "lift" || key === "squash" || (key === "yaw" && current.state === "blocked");
      pose[key] += (goal[key] - pose[key]) * (direct ? Math.max(ease, 0.6) : ease);
    }
    if (t > blink + 0.2) blink = t + 1.8 + Math.random() * 3.8;
    if (t > flick + 0.55) flick = t + 2.6 + Math.random() * 3;
  };
  const paint = () => {
    const shut = bump(t, blink, 0.2);
    const ok = draw(kind, g, {
      ...pose,
      lid: Math.max(pose.lid, shut),
      breath: still ? 0 : wave(t, 3.4),
      tongue: bump(t, flick, 0.55) * (0.75 + 0.25 * wave(t, 0.09)),
    }, glass);
    if (ok) sign(g, current.state, t, since);
    return ok;
  };
  compose(0);
  if (!paint()) return null;
  if (still)
    return {
      update(next) { current = next; since = 9; compose(0); paint(); },
      dispose() {},
    };
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (last && now - last < 1000 / 40) return;
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
    last = now;
    t += dt;
    since += dt;
    compose(dt || 0.016);
    paint();
  };
  const follow = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const box = canvas.getBoundingClientRect();
    const x = (event.clientX - box.x - box.width / 2) / 420;
    const y = (box.y + box.height * 0.42 - event.clientY) / 340;
    const far = Math.max(1, Math.hypot(x, y));
    pointer = [x / far, y / far];
  };
  const leave = () => { pointer = null; };
  addEventListener("pointermove", follow, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
  frame = requestAnimationFrame(tick);
  return {
    update(next) {
      if (next.state !== current.state) since = 0;
      current = next;
    },
    dispose() {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", follow);
      document.documentElement.removeEventListener("pointerleave", leave);
    },
  };
}

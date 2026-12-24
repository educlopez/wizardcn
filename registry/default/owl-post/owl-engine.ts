/* The owl familiar on the wing. It shares its sculpture with the familiars, so there is one owl. */
import { VERTEX, fragment } from "../spellwork-familiar/familiar-shader";

const NAMES = ["uSize", "uHead", "uEyes", "uRest", "uTongue", "uWing", "uTrunk"] as const;
type Name = (typeof NAMES)[number];
type Pose = Partial<Record<Name, number[]>>;

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Pose for a moment of the journey: glide, brake, let go, leave. */
function choreography(p: number, seconds: number): Pose {
  const beats = (q: number) => smooth(0.2, 0.32, q) * (q - 0.26) * seconds * 2.7 + Math.max(0, q - 0.63) * seconds * 0.8;
  const effort = mix(0.12, 0.62, smooth(0.2, 0.36, p));
  const phase = beats(p) * Math.PI * 2;
  const wave = Math.sin(phase);
  const rate = Math.cos(phase) * smooth(0.18, 0.32, p);
  const leave = smooth(0.64, 0.84, p);
  const settle = smooth(0.06, 0.4, p);
  const nod = smooth(0.44, 0.54, p) * (1 - smooth(0.62, 0.7, p));
  const blink = Math.max(0, 1 - Math.abs(p - 0.4) / 0.022) + Math.max(0, 1 - Math.abs(p - 0.69) / 0.022);
  const yaw = mix(0.5, 0, settle) + leave * 0.75;
  const roll = mix(0.16, 0, settle) - leave * 0.2;
  return {
    uTrunk: [mix(0.42, -0.04, settle) + leave * 0.34, yaw * 0.75, roll, smooth(0.61, 0.67, p)],
    // The wrist trails the shoulder: it bends on the way up and straightens on the way down.
    uWing: [0.16 + wave * effort * 0.85, -0.1 - Math.max(0, rate) * effort * 0.95 + Math.max(0, -rate) * 0.12, mix(-0.12, 0.1, settle) - rate * effort * 0.25, rate * effort * 0.55],
    uHead: [yaw + leave * 0.1, nod * 0.34 - leave * 0.06, roll * 0.5 + Math.sin(phase * 0.5) * 0.03, -wave * effort * 0.05],
    uEyes: [mix(0.5, 0, settle) + leave * 0.4, -nod * 0.8, clamp(blink) * 0.95, smooth(0.66, 0.74, p) * 0.5],
  };
}

function createRenderer() {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, depth: false, powerPreference: "high-performance", preserveDrawingBuffer: true });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment("owl", true)]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const at = Object.fromEntries(NAMES.map((name) => [name, gl.getUniformLocation(program, name)]));
  return (target: CanvasRenderingContext2D, pose: Pose, detail: number) => {
    if (gl.isContextLost()) return;
    const { width, height } = target.canvas;
    const scale = Math.min(1, Math.sqrt((420000 * detail) / Math.max(1, width * height)));
    const [w, h] = [Math.round(width * scale), Math.round(height * scale)];
    if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
    gl.viewport(0, 0, w, h);
    gl.uniform2f(at.uSize, w, h);
    gl.uniform3f(at.uRest, 0, 0, 0);
    gl.uniform1f(at.uTongue, 0);
    for (const name of ["uHead", "uEyes", "uWing", "uTrunk"] as const) gl.uniform4fv(at[name], pose[name] ?? [0, 0, 0, 0]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    target.clearRect(0, 0, width, height);
    target.imageSmoothingQuality = "high";
    target.drawImage(canvas, 0, 0, width, height);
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
  let frame = 0, last = 0, detail = 1;
  const tick = (now: number) => {
    // A slow machine gets a softer owl instead of a jerky one.
    if (last && now - last > 24 && detail > 0.35) detail *= 0.85;
    last = now;
    const p = clamp(Number(journey?.currentTime ?? length) / length);
    if (canvas.width) draw(target, choreography(p, length / 1000), detail);
    frame = p < 1 ? requestAnimationFrame(tick) : 0;
  };
  tick(0);
  return () => cancelAnimationFrame(frame);
}

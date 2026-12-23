/* Real-time potion: refracting glass, simulated surface waves, fixed time step. */
import { BUBBLES, FRAGMENT, GRID, VERTEX } from "./potion-shader";

type Rgb = readonly [number, number, number];
type Bubble = { x: number; y: number; z: number; r: number; wobble: number };
type Frame = {
  width: number;
  height: number;
  time: number;
  level: number;
  glow: number;
  tilt: readonly [number, number];
  deep: Rgb;
  light: Rgb;
  waves: Float32Array;
  bubbles: Float32Array;
};

const EMPTY = -0.8;
const FULL = 0.86;
const STEP = 1 / 120;
const SHARPNESS = 1.5;

/** One WebGL context draws every flask on the page. */
function createRenderer() {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    depth: false,
    powerPreference: "low-power",
    preserveDrawingBuffer: true,
  });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindVertexArray(gl.createVertexArray());
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R16F, GRID, GRID);
  for (const [key, value] of [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
  ])
    gl.texParameteri(gl.TEXTURE_2D, key, value);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    size: at("uSize"),
    time: at("uTime"),
    level: at("uLevel"),
    glow: at("uGlow"),
    tilt: at("uTilt"),
    deep: at("uDeep"),
    light: at("uLight"),
    bubbles: at("uBubbles"),
  };

  return (target: CanvasRenderingContext2D, frame: Frame) => {
    if (gl.isContextLost()) return false;
    const { width, height } = frame;
    const w = Math.round(width * SHARPNESS);
    const h = Math.round(height * SHARPNESS);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    gl.texSubImage2D(
      gl.TEXTURE_2D, 0, 0, 0, GRID, GRID, gl.RED, gl.FLOAT, frame.waves,
    );
    gl.uniform2f(u.size, w, h);
    gl.uniform1f(u.time, frame.time);
    gl.uniform1f(u.level, frame.level);
    gl.uniform1f(u.glow, frame.glow);
    gl.uniform2f(u.tilt, frame.tilt[0], frame.tilt[1]);
    gl.uniform3fv(u.deep, frame.deep);
    gl.uniform3fv(u.light, frame.light);
    gl.uniform4fv(u.bubbles, frame.bubbles);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    target.clearRect(0, 0, width, height);
    target.imageSmoothingQuality = "high";
    target.drawImage(canvas, 0, 0, w, h, 0, 0, width, height);
    return true;
  };
}
let renderer: ReturnType<typeof createRenderer> | undefined;

export type PotionLiquid = {
  pour: (fraction: number) => void;
  dispose: () => void;
};

export function mountPotion(
  canvas: HTMLCanvasElement,
  options: { fraction: number; deep: Rgb; light: Rgb; onReady: () => void },
): PotionLiquid | null {
  renderer ??= createRenderer();
  const target = canvas.getContext("2d");
  if (!renderer || !target) return null;
  const draw = renderer;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const heights = new Float32Array(GRID * GRID);
  const speeds = new Float32Array(GRID * GRID);
  const bubbles: Bubble[] = [];
  const packed = new Float32Array(BUBBLES * 4);
  const height = (fraction: number) => EMPTY + (FULL - EMPTY) * fraction;
  let goal = height(options.fraction);
  let level = goal;
  let rate = 0;
  const tilt: [number, number] = [0, 0];
  const swing: [number, number] = [0, 0];
  let time = 3;
  let glow = 0;
  let owed = 0;
  let fizz = 0;
  let last = 0;
  let frame = 0;
  let visible = false;
  let ready = false;
  let pointerX: number | null = null;

  const inFlask = (i: number, j: number) => {
    const x = (i / (GRID - 1)) * 2 - 1;
    const z = (j / (GRID - 1)) * 2 - 1;
    return x * x + z * z <= 1.02;
  };
  const cells = Array.from({ length: GRID * GRID }, (_, k) =>
    inFlask(k % GRID, Math.floor(k / GRID)),
  );

  // Cells outside the glass copy the closest one inside, so sampling at the
  // rim never reads a stale height.
  const rim = cells.flatMap((inside, k) => {
    if (inside) return [];
    const x = (k % GRID) - (GRID - 1) / 2;
    const z = Math.floor(k / GRID) - (GRID - 1) / 2;
    const pull = (GRID / 2 - 1) / Math.hypot(x, z);
    const i = Math.round(x * pull + (GRID - 1) / 2);
    const j = Math.round(z * pull + (GRID - 1) / 2);
    return [[k, j * GRID + i] as const];
  });

  /** Presses the surface down at a point, in flask units. */
  function dent(x: number, z: number, amount: number, radius = 0.2) {
    for (let k = 0; k < heights.length; k++) {
      const dx = ((k % GRID) / (GRID - 1)) * 2 - 1 - x;
      const dz = (Math.floor(k / GRID) / (GRID - 1)) * 2 - 1 - z;
      heights[k] -= amount * Math.exp(-(dx * dx + dz * dz) / (radius * radius));
    }
  }

  function step() {
    rate += ((goal - level) * 46 - rate * 9.5) * STEP;
    level += rate * STEP;
    for (const axis of [0, 1] as const) {
      swing[axis] += (-tilt[axis] * 88 - swing[axis] * 2.3) * STEP;
      tilt[axis] = Math.max(-0.42, Math.min(0.42, tilt[axis] + swing[axis] * STEP));
    }
    let sum = 0;
    let count = 0;
    for (let k = 0; k < heights.length; k++) {
      if (!cells[k]) continue;
      const i = k % GRID;
      const h = heights[k];
      // A wall sends the wave back, so a missing neighbour mirrors this cell.
      const near = (n: number, inside: boolean) =>
        inside && cells[n] ? heights[n] : h;
      const pull =
        near(k - 1, i > 0) + near(k + 1, i < GRID - 1) +
        near(k - GRID, k >= GRID) + near(k + GRID, k < GRID * (GRID - 1)) - 4 * h;
      speeds[k] = (speeds[k] + pull * 620 * STEP) * (1 - 2.1 * STEP);
    }
    for (let k = 0; k < heights.length; k++) {
      if (!cells[k]) continue;
      heights[k] += speeds[k] * STEP;
      sum += heights[k];
      count++;
    }
    // Waves move the potion around; they never add any.
    for (let k = 0; k < heights.length; k++) heights[k] -= sum / count;
    for (const [k, source] of rim) heights[k] = heights[source];
    for (let n = bubbles.length - 1; n >= 0; n--) {
      const b = bubbles[n];
      b.y += (0.5 + b.r * 9) * STEP;
      b.wobble += STEP * 9;
      b.x += Math.sin(b.wobble) * 0.09 * STEP;
      if (b.y > level - b.r) {
        dent(b.x, b.z, -b.r * 0.5, 0.12);
        bubbles.splice(n, 1);
      }
    }
    if (fizz > 0) {
      fizz -= STEP;
      if (bubbles.length < BUBBLES && Math.random() < STEP * 16) {
        const turn = Math.random() * 6.28;
        const out = Math.random() * 0.4;
        bubbles.push({ x: Math.cos(turn) * out, y: -0.74, z: Math.sin(turn) * out, r: 0.022 + Math.random() * 0.045, wobble: turn });
      }
    }
  }

  const restless = () => {
    let peak = 0;
    for (const h of heights) peak = Math.max(peak, Math.abs(h));
    return (
      peak + Math.abs(tilt[0]) + Math.abs(tilt[1]) +
      (Math.abs(swing[0]) + Math.abs(swing[1])) * 0.1 +
      Math.abs(goal - level) + Math.abs(rate) * 0.2 + bubbles.length * 0.05
    );
  };

  function paint() {
    if (!canvas.width || !canvas.height) return;
    // A shallow potion has less room to lean before it leaves the curve.
    const room = Math.max(0.2, Math.min(1, (level + 0.85) / 0.95));
    packed.fill(0);
    bubbles.forEach(({ x, y, z, r }, i) => packed.set([x, y, z, r], i * 4));
    const drawn = draw(target!, {
      width: canvas.width, height: canvas.height, time, level, glow,
      tilt: [tilt[0] * room, tilt[1] * room],
      deep: options.deep, light: options.light, waves: heights, bubbles: packed,
    });
    if (drawn && !ready) {
      ready = true;
      options.onReady();
    }
  }

  function tick(now: number) {
    frame = 0;
    if (!visible) return;
    const delta = last ? Math.min(0.05, (now - last) / 1000) : STEP;
    last = now;
    owed += delta;
    while (owed >= STEP) {
      step();
      owed -= STEP;
    }
    const energy = Math.min(1, restless() * 4);
    glow += (energy - glow) * Math.min(1, delta * 3);
    time += delta * (0.12 + glow * 1.1);
    paint();
    // Still potion costs nothing: the loop stops until something moves it.
    if (energy > 0.012 || glow > 0.02 || fizz > 0) frame = requestAnimationFrame(tick);
    else last = 0;
  }
  function wake() {
    if (!frame && visible && !calm.matches) {
      last = 0;
      frame = requestAnimationFrame(tick);
    }
  }

  function resize() {
    const box = canvas.getBoundingClientRect();
    const ratio = Math.min(2, devicePixelRatio || 1);
    // offsetWidth ignores transforms, such as a turning page.
    const w = Math.round((canvas.offsetWidth || box.width) * ratio);
    const h = Math.round((canvas.offsetHeight || box.height) * ratio);
    if (!w || !h) return;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    if (visible) paint();
  }
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const views = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      resize();
      wake();
    }
  });
  views.observe(canvas);

  /** Passing a pointer over the flask nudges it. */
  function nudge(event: PointerEvent) {
    const box = canvas.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width - 0.5) * 3;
    if (pointerX !== null && !calm.matches) {
      const push = Math.max(-0.25, Math.min(0.25, x - pointerX));
      swing[0] -= push * 2.6;
      dent(Math.max(-0.8, Math.min(0.8, x)), 0.2, Math.abs(push) * 0.12);
      wake();
    }
    pointerX = x;
  }
  const leave = () => {
    pointerX = null;
  };
  canvas.addEventListener("pointermove", nudge);
  canvas.addEventListener("pointerleave", leave);

  return {
    pour(fraction) {
      const next = height(fraction);
      const change = next - goal;
      if (!change) return;
      goal = next;
      if (calm.matches) {
        level = next;
        if (visible) paint();
        return;
      }
      const force = Math.max(-0.5, Math.min(0.5, change));
      swing[0] += force * 5.5;
      swing[1] += force * 2.4;
      dent(0.15, -0.1, force * 0.22, 0.3);
      if (change > 0) fizz = Math.min(1.1, fizz + 0.35 + change);
      wake();
    },
    dispose() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      canvas.removeEventListener("pointermove", nudge);
      canvas.removeEventListener("pointerleave", leave);
    },
  };
}

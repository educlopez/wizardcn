/* Real-time envelope: lit paper, a bending flap and wax that cracks where it is pressed. */
import { CHIPS, FRAGMENT, SHARDS, VERTEX } from "./letter-shader";

type Shard = {
  x: number;
  y: number;
  kind: 0 | 1 | 2; // 0 stays on the pocket, 1 lifts with the flap, 2 falls
  px: number;
  py: number;
  turn: number;
  alpha: number;
  vx: number;
  vy: number;
  spin: number;
  flip: number;
  tumble: number;
};
type Chip = { x: number; y: number; vx: number; vy: number; r: number; turn: number; spin: number };
type Scene = {
  flap: number;
  curl: number;
  crack: number;
  broken: boolean;
  hit: readonly [number, number];
  aim: readonly [number, number];
  shards: Shard[];
  chips: Chip[];
};

const SEAL_Y = 0.035;
const WAX = 0.158;
const OPEN = 2.55;
const STEP = 1 / 120;
const PIXELS = 1_300_000;

/** One WebGL context draws every letter on the page. */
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
  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    size: at("uSize"),
    pass: at("uPass"),
    flap: at("uFlap"),
    curl: at("uCurl"),
    crack: at("uCrack"),
    broken: at("uBroken"),
    hit: at("uHit"),
    aim: at("uAim"),
    seed: at("uSeed"),
    pose: at("uPose"),
    kind: at("uKind"),
    chip: at("uChip"),
  };
  return (targets: readonly CanvasRenderingContext2D[], scene: Scene) => {
    if (gl.isContextLost()) return false;
    const { width, height } = targets[0].canvas;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.uniform2f(u.size, width, height);
    gl.uniform1f(u.flap, scene.flap);
    gl.uniform1f(u.curl, scene.curl);
    gl.uniform1f(u.crack, scene.crack);
    gl.uniform1f(u.broken, scene.broken ? 1 : 0);
    gl.uniform2f(u.hit, scene.hit[0], scene.hit[1]);
    gl.uniform2f(u.aim, scene.aim[0], scene.aim[1]);
    gl.uniform2fv(u.seed, scene.shards.flatMap(({ x, y }) => [x, y]));
    gl.uniform4fv(u.pose, scene.shards.flatMap((s) => [s.px, s.py, s.turn, s.alpha]));
    gl.uniform2fv(u.kind, scene.shards.flatMap((s) => [s.kind, s.flip]));
    const chips = new Float32Array(CHIPS * 4);
    scene.chips.forEach((c, i) => chips.set([c.x, c.y, c.r, c.turn], i * 4));
    gl.uniform4fv(u.chip, chips);
    targets.forEach((target, pass) => {
      gl.uniform1i(u.pass, pass);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      target.clearRect(0, 0, width, height);
      target.drawImage(canvas, 0, 0);
    });
    return true;
  };
}
let renderer: ReturnType<typeof createRenderer> | undefined;

/** Small pieces around the point that was pressed, larger ones further out. */
function shatter(hit: readonly [number, number]): Shard[] {
  return Array.from({ length: SHARDS }, (_, i) => {
    const inner = i < 5;
    const count = inner ? 5 : SHARDS - 5;
    const angle = ((inner ? i : i - 5) / count) * Math.PI * 2 + Math.random() * 0.5;
    const reach = inner ? 0.16 + Math.random() * 0.16 : 0.62 + Math.random() * 0.22;
    const from = inner ? hit : [hit[0] * 0.35, hit[1] * 0.35];
    const x = from[0] + Math.cos(angle) * reach;
    const y = from[1] + Math.sin(angle) * reach;
    // Beyond the slanted edge of the flap, the wax holds on to the pocket.
    const onFlap = Math.abs(x * WAX) * 0.71 + (0.497 - SEAL_Y - y * WAX) < 0.535;
    const falls = inner ? i !== 0 : i % 4 === 0;
    return {
      x, y, kind: falls ? 2 : onFlap ? 1 : 0,
      px: x * WAX, py: SEAL_Y + y * WAX, turn: 0, alpha: 1,
      vx: Math.cos(angle) * (0.18 + Math.random() * 0.4),
      vy: 0.35 + Math.random() * 0.75,
      spin: (Math.random() - 0.5) * 11,
      flip: 0,
      tumble: (Math.random() - 0.5) * 13,
    };
  });
}

export type LetterEngine = {
  open: (hit: readonly [number, number] | null) => void;
  close: () => void;
  dispose: () => void;
};

export function mountLetter(
  back: HTMLCanvasElement,
  front: HTMLCanvasElement,
  options: { open: boolean; onReady: () => void },
): LetterEngine | null {
  renderer ??= createRenderer();
  const contexts = [back.getContext("2d"), front.getContext("2d")];
  const [first, second] = contexts;
  if (!renderer || !first || !second) return null;
  const draw = renderer;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let shards = shatter([0, 0]);
  let chips: Chip[] = [];
  let hit: readonly [number, number] = [0, 0];
  let opened = options.open;
  let flap = opened ? OPEN : 0;
  let speed = 0;
  let clock = opened ? 9 : 0;
  let playing = false;
  let broken = opened;
  const aim: [number, number] = [0, 0];
  const goal: [number, number] = [0, 0];
  let frame = 0;
  let last = 0;
  let owed = 0;
  let ready = false;

  if (opened) for (const s of shards) s.alpha = s.kind === 2 ? 0 : 1;

  function step() {
    clock += STEP;
    if (!broken && clock > 0.15) {
      broken = true;
      chips = Array.from({ length: CHIPS }, () => {
        const angle = Math.random() * Math.PI * 2;
        return {
          x: hit[0] * WAX + Math.cos(angle) * 0.03,
          y: SEAL_Y + hit[1] * WAX + Math.sin(angle) * 0.03,
          vx: Math.cos(angle) * (0.4 + Math.random() * 0.8),
          vy: 0.4 + Math.sin(angle) * 0.6 + Math.random() * 0.6,
          r: 0.004 + Math.random() * 0.008,
          turn: angle,
          spin: (Math.random() - 0.5) * 20,
        };
      });
    }
    if (broken) {
      for (const s of shards) {
        if (s.kind !== 2 || s.alpha <= 0) continue;
        s.vy -= 4.6 * STEP;
        s.px += s.vx * STEP;
        s.py += s.vy * STEP;
        s.turn += s.spin * STEP;
        s.flip += s.tumble * STEP;
        if (s.py < -0.72) s.alpha -= STEP * 7;
      }
      for (const c of chips) {
        c.vy -= 4.6 * STEP;
        c.x += c.vx * STEP;
        c.y += c.vy * STEP;
        c.turn += c.spin * STEP;
        if (c.y < -0.9) c.r = 0;
      }
    }
    if (clock > 0.27) {
      // Stiff at first, while the last of the wax lets go.
      const pull = Math.min(1, (clock - 0.27) * 5);
      speed += ((OPEN - flap) * 44 * pull - speed * 8.2) * STEP;
      flap = Math.min(2.95, flap + speed * STEP);
    }
  }

  function paint() {
    if (!first || !second || !back.width) return;
    const drawn = draw([first, second], {
      flap,
      curl: flap > 0.001 ? 0.4 - Math.min(0.75, Math.max(-0.75, speed * 0.13)) : 0,
      crack: opened ? Math.min(2.6, clock * 24) : 0,
      broken, hit, aim, shards, chips,
    });
    if (drawn && !ready) {
      ready = true;
      options.onReady();
    }
  }

  function tick(now: number) {
    frame = 0;
    const delta = last ? Math.min(0.05, (now - last) / 1000) : STEP;
    last = now;
    if (playing) {
      owed += delta;
      while (owed >= STEP) {
        step();
        owed -= STEP;
      }
      if (clock > 1.2 && Math.abs(OPEN - flap) < 0.002 && Math.abs(speed) < 0.01) playing = false;
    }
    const ease = 1 - Math.exp(-delta * 9);
    aim[0] += (goal[0] - aim[0]) * ease;
    aim[1] += (goal[1] - aim[1]) * ease;
    paint();
    const moving = Math.abs(goal[0] - aim[0]) + Math.abs(goal[1] - aim[1]) > 0.004;
    if (playing || moving) frame = requestAnimationFrame(tick);
    else last = 0;
  }
  function wake() {
    if (!frame) {
      last = 0;
      frame = requestAnimationFrame(tick);
    }
  }

  function resize() {
    let ratio = Math.min(2, devicePixelRatio || 1) * 1.15;
    const area = back.offsetWidth * back.offsetHeight * ratio * ratio;
    if (area > PIXELS) ratio *= Math.sqrt(PIXELS / area);
    const w = Math.round(back.offsetWidth * ratio);
    const h = Math.round(back.offsetHeight * ratio);
    if (!w || !h) return;
    for (const canvas of [back, front]) {
      if (canvas.width === w && canvas.height === h) continue;
      canvas.width = w;
      canvas.height = h;
    }
    paint();
  }
  const sizes = new ResizeObserver(resize);
  sizes.observe(back);

  /** The light on the wax follows the pointer, as if the letter were tilted. */
  function look(event: PointerEvent) {
    if (event.pointerType !== "mouse" || calm.matches) return;
    const box = back.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = 0.5 - (event.clientY - box.top) / box.height;
    const near = Math.abs(x) < 1 && Math.abs(y) < 1;
    const next = near ? [x * 2.6, y * 2.6] : [0, 0];
    if (next[0] === goal[0] && next[1] === goal[1]) return;
    goal[0] = next[0];
    goal[1] = next[1];
    if (!opened || playing) wake();
  }
  window.addEventListener("pointermove", look, { passive: true });

  return {
    open(point) {
      if (opened) return;
      opened = true;
      hit = point ?? [0, 0];
      shards = shatter(hit);
      clock = 0;
      speed = 0;
      if (!point || calm.matches) {
        flap = OPEN;
        broken = true;
        clock = 9;
        for (const s of shards) if (s.kind === 2) s.alpha = 0;
        paint();
        return;
      }
      playing = true;
      wake();
    },
    close() {
      if (!opened) return;
      opened = false;
      playing = false;
      broken = false;
      flap = speed = clock = 0;
      chips = [];
      paint();
    },
    dispose() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      window.removeEventListener("pointermove", look);
    },
  };
}

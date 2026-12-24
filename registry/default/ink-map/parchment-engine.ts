/* A sheet of old paper, folded in eight, that opens flat flat. */

const VERTEX = `#version 300 es
precision highp float;
layout(location=0) in vec2 aAt; // within one panel
uniform vec2 uPanel, uFold;     // column and row; angle of the pleats and of the lower half
uniform float uLift;            // above 0, draws the shadow at that spread
out vec2 vMap; out vec3 vWorld; out vec2 vClip;
void main() {
  float w = .4, side = mod(uPanel.x, 2.), across = side > .5 ? 1. - aAt.x : aAt.x;
  float x = ((uPanel.x + aAt.x) - 2.) * w * cos(uFold.x), z = -across * w * sin(uFold.x);
  float down = aAt.y * .5, y = .5 - down;
  if (uPanel.y > .5) { y = -down * cos(uFold.y); z += down * sin(uFold.y) + .012 * uFold.y / 3.1416; }
  y -= .25 * uFold.y / 3.1416;
  vMap = vec2((uPanel.x + aAt.x) / 4., (uPanel.y + aAt.y) / 2.);
  vWorld = vec3(x, y, z);
  float height = z + w * sin(uFold.x);
  if (uLift > 0.) { x += .010 + height * .20 * uLift; y -= .014 + height * .27 * uLift; z = -.5; }
  float eye = 4., k = uLift > 0. ? 1. : eye / (eye - z);
  gl_Position = vec4(x * k / .8, y * k * 2., -z * .2, 1.);
  vClip = gl_Position.xy;
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 vMap; in vec3 vWorld; in vec2 vClip; uniform float uLift; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float cloud(vec2 p) { float v = 0., a = .5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 7.1; a *= .5; } return v; }
float rumple(vec2 p) { return cloud(p * 5.) * .7 + abs(cloud(p * 3.1 + 9.) - .5) * .9; }
void main() {
  vec2 p = vec2(vMap.x * 1.6, vMap.y), edge = min(vMap, 1. - vMap) * vec2(1.6, 1.);
  float rim = min(edge.x, edge.y), torn = rim - .004 - .007 * cloud(p * 26.) * noise(p * 5.), px = fwidth(rim) + 1e-5;
  float cover = smoothstep(-px, px, torn);
  if (uLift > 0.) {
    vec2 out2 = smoothstep(vec2(1.), vec2(.93), abs(vClip));
    float a = smoothstep(-.004, .05, rim) * .062 * out2.x * out2.y;
    o = vec4(vec3(.17, .085, .03) * a, a); return;
  }
  if (cover < .01) discard;
  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld))); if (n.z < 0.) n = -n;
  float e = .004, h = rumple(p);
  n = normalize(n + vec3(h - rumple(p + vec2(e, 0.)), rumple(p + vec2(0., e)) - h, 0.) * 1.5);
  vec2 cell = vec2(vMap.x * 4., vMap.y * 2.), near = abs(cell - round(cell)) * vec2(.4, .5);
  if (round(cell.x) < .5 || round(cell.x) > 3.5) near.x = 1.;
  if (round(cell.y) < .5 || round(cell.y) > 1.5) near.y = 1.;
  // The sheet keeps a memory of its folds: each panel still leans a little.
  vec2 lean = vec2(mod(floor(cell.x), 2.) * 2. - 1., mod(floor(cell.y), 2.) * 2. - 1.);
  vec2 bend = exp(-near * 16.);
  n = normalize(n + vec3(lean.x * (.045 + .13 * bend.x), lean.y * (.030 + .10 * bend.y), 0.));
  vec3 key = normalize(vec3(-.55, .56, .82));
  float light = max(0., dot(n, key)) / key.z;
  float stain = cloud(p * 2.3 + 3.), fibre = noise(vec2(p.x * 520., p.y * 90.)) * .5 + noise(vec2(p.x * 80., p.y * 610.)) * .5;
  vec3 c = mix(vec3(.930, .815, .600), vec3(.805, .630, .395), smoothstep(.38, .78, stain) * .62);
  c = mix(c, vec3(.52, .32, .155), exp(-max(rim, 0.) * 15.) * (.42 + .4 * stain));
  c = mix(c, vec3(.36, .20, .09), exp(-max(torn, 0.) * 130.) * .55);
  float ring = length((p - vec2(1.425, .865)) * vec2(1., 1.04)); // someone set a cup down
  c *= 1. - .13 * smoothstep(.006, .0, abs(ring - .072 - .003 * noise(p * 30.))) * smoothstep(.25, .6, noise(p * 9.));
  c *= .955 + .09 * fibre;
  float crease = max(exp(-near.x * 900.), exp(-near.y * 900.)), worn = exp(-near.x * 150.) * exp(-near.y * 150.);
  c = mix(c, vec3(.97, .885, .70), crease * (.32 + .3 * noise(p * 60.)) + worn * .5);
  c *= 1. - .10 * max(exp(-near.x * 170.), exp(-near.y * 170.));
  if (!gl_FrontFacing) c *= vec3(.90, .87, .83);
  c *= mix(vec3(.60, .54, .50), vec3(1.02, 1.015, 1.), clamp(light, 0., 1.35));
  o = vec4(c * cover, cover);
}`;

function createRenderer() {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    depth: true,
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
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([0, 0, 0, 1, 1, 0, 1, 1]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const [panel, fold, lift] = [at("uPanel"), at("uFold"), at("uLift")];
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  return (target: CanvasRenderingContext2D, pleat: number, half: number) => {
    if (gl.isContextLost()) return false;
    // A tall sheet is the wide one with its axes swapped, so the light still comes from the left.
    const tall = target.canvas.height > target.canvas.width;
    const width = tall ? target.canvas.height : target.canvas.width;
    const height = tall ? target.canvas.width : target.canvas.height;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(fold, pleat, half);
    // Several faint copies at growing distance make a soft edge.
    for (const pass of [0.35, 0.55, 0.75, 0.95, 1.15, 1.35, 1.55, 0]) {
      gl.uniform1f(lift, pass);
      if (pass) gl.disable(gl.DEPTH_TEST);
      else gl.enable(gl.DEPTH_TEST);
      for (let row = 0; row < 2; row++)
        for (let column = 0; column < 4; column++) {
          gl.uniform2f(panel, column, row);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        }
    }
    target.setTransform(1, 0, 0, 1, 0, 0);
    target.clearRect(0, 0, target.canvas.width, target.canvas.height);
    if (tall) target.setTransform(0, 1, 1, 0, 0, 0);
    target.drawImage(canvas, 0, 0);
    return true;
  };
}
let renderer: ReturnType<typeof createRenderer> | undefined;

const ease = (t: number) => {
  const v = Math.min(1, Math.max(0, t));
  return v < 0.5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2;
};
const DURATION = 1500;
const SOAK = 1600;
/** Where the ink comes through first, as fractions of the sheet. */
const DROPS = [[0.5, 0.52], [0.21, 0.27], [0.8, 0.22], [0.74, 0.76], [0.16, 0.81]] as const;

export type ParchmentSheet = {
  open: () => void;
  /** Holds the sheet at a point between folded (0) and flat (1). */
  hold: (progress: number) => void;
  /** Lets the ink through, up to a point between 0 and 1. Without one it soaks by itself. */
  soak: (amount?: number) => void;
  dispose: () => void;
};

/** Draws the sheet once, folded or flat, and again only while it opens. */
export function mountParchment(
  canvas: HTMLCanvasElement,
  cover: HTMLCanvasElement,
  { flat, onFlat }: { flat: boolean; onFlat: () => void },
): ParchmentSheet | null {
  renderer ??= createRenderer();
  const target = canvas.getContext("2d");
  if (!renderer || !target) return null;
  const draw = renderer;
  let progress = flat ? 1 : 0;
  let frame = 0;
  let told = flat;
  const paint = () => {
    if (!canvas.width || !canvas.height) return;
    const swing = ease((progress - 0.38) / 0.62);
    draw(
      target,
      1.36 * (1 - ease(progress / 0.62)),
      Math.PI * (1 - swing),
    );
  };
  const size = () => {
    const ratio = Math.min(2, devicePixelRatio || 1);
    const width = Math.round(canvas.offsetWidth * ratio);
    const height = Math.round(canvas.offsetHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      paint();
    }
  };
  /* The ink is already on the sheet, under a copy of the paper. Opening holes in the copy
     costs far less than masking the drawing, which browsers redraw for every step. */
  const veil = cover.getContext("2d");
  let soaking = 0, amount = -1;
  const part = (next: number) => {
    if (!veil || next === amount) return;
    amount = next;
    const { width, height } = canvas;
    const covered = next > 0 && next < 1;
    if (cover.width !== (covered ? width : 1)) cover.width = covered ? width : 1;
    if (cover.height !== (covered ? height : 1)) cover.height = covered ? height : 1;
    if (!covered) return;
    veil.globalCompositeOperation = "copy";
    veil.drawImage(canvas, 0, 0);
    veil.globalCompositeOperation = "destination-out";
    for (const [u, v] of DROPS) {
      const x = u * width, y = v * height;
      const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
      const far = next * 0.74 * reach, near = Math.max(0, far - 0.09 * reach);
      if (far < 1) continue;
      const hole = veil.createRadialGradient(x, y, near, x, y, far);
      hole.addColorStop(0, "#000");
      hole.addColorStop(1, "#0000");
      veil.fillStyle = hole;
      veil.fillRect(x - far, y - far, far * 2, far * 2);
    }
  };
  const watcher = new ResizeObserver(size);
  watcher.observe(canvas);
  size();
  return {
    open() {
      if (frame || progress === 1) return;
      const start = performance.now();
      const tick = (now: number) => {
        progress = Math.min(1, Math.max(0, (now - start) / DURATION));
        paint();
        if (progress > 0.86 && !told) {
          told = true;
          onFlat();
        }
        frame = progress < 1 ? requestAnimationFrame(tick) : 0;
      };
      frame = requestAnimationFrame(tick);
    },
    hold(next) {
      cancelAnimationFrame(frame);
      frame = 0;
      if (next === progress) return;
      progress = next;
      paint();
    },
    soak(next) {
      cancelAnimationFrame(soaking);
      if (next !== undefined) return part(next);
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / SOAK));
        part(Math.max(0.001, 1 - (1 - t) ** 1.6));
        if (t < 1) soaking = requestAnimationFrame(tick);
      };
      tick(start);
    },
    dispose() {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(soaking);
      watcher.disconnect();
    },
  };
}

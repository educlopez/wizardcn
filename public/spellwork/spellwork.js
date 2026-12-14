const canvas = document.querySelector("#effects");
const ctx = canvas.getContext("2d");
const cast = document.querySelector("#cast");
const stage = document.querySelector("#cast-stage");
const wand = stage.querySelector(".wand");
const tip = wand.querySelector(".tip");
const leviosa = document.querySelector("#leviosa");
const feather = document.querySelector("#feather-stage");
const lumos = document.querySelector("#lumos");
const prism = document.querySelector("#prism-stage");
const sound = document.querySelector("#sound");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

const effects = [];
let frame = 0,
  width = 0,
  height = 0,
  audio,
  enabled = false,
  casts = 0;
const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => 1 - (1 - clamp(x)) ** 3;
const mix = (a, b, x) => a + (b - a) * x;
const tau = Math.PI * 2;

function fit() {
  width = innerWidth;
  height = innerHeight;
  const ratio = Math.min(2, devicePixelRatio || 1);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
}
function center(el) {
  const b = el.getBoundingClientRect();
  return {
    x: b.left + b.width / 2,
    y: b.top + b.height / 2,
    w: b.width,
    h: b.height,
  };
}
function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
function stroke(path, color, size, alpha) {
  if (alpha <= 0) return;
  ctx.globalAlpha = clamp(alpha);
  ctx.strokeStyle = color;
  ctx.lineWidth = size;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke(path);
}
function paint(path, color, alpha) {
  if (alpha <= 0) return;
  ctx.globalAlpha = clamp(alpha);
  ctx.fillStyle = color;
  ctx.fill(path);
}
function halo(x, y, r, color, alpha) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, Math.max(1, r));
  light.addColorStop(0, color);
  light.addColorStop(1, "transparent");
  const p = new Path2D();
  p.arc(x, y, r, 0, tau);
  paint(p, light, alpha);
}
function orbit(x, y, rx, ry, angle, t) {
  const p = new Path2D();
  p.ellipse(
    x,
    y,
    Math.max(1, rx),
    Math.max(1, ry),
    angle,
    -0.8,
    -0.8 + Math.max(0, t) * tau,
  );
  return p;
}
function diamond(x, y, r, lean) {
  const p = new Path2D();
  p.moveTo(x - r, y - lean);
  p.quadraticCurveTo(x, y, x + lean, y - r * 1.6);
  p.quadraticCurveTo(x, y, x + r, y + lean);
  p.quadraticCurveTo(x, y, x - lean, y + r * 1.6);
  p.quadraticCurveTo(x, y, x - r, y - lean);
  return p;
}
function ribbon(x, y, angle, length, bend, width) {
  const p = new Path2D(),
    cx = Math.cos(angle),
    sx = Math.sin(angle);
  const a = (u, v) => [x + cx * u - sx * v, y + sx * u + cx * v];
  p.moveTo(...a(0, 0));
  p.quadraticCurveTo(...a(length * 0.6, bend + width), ...a(length, 0));
  p.quadraticCurveTo(...a(length * 0.5, bend - width), ...a(0, 0));
  return p;
}

const stag = [
  "M-72 21Q-51-2-29 5Q-10 10 5 5Q22 0 29-19L40-36Q48-43 58-38L66-35L73-29L64-25L56-27L48-16Q48 6 36 18L25 29L22 48L35 65L27 67L14 52L11 29Q-12 37-30 27L-42 28L-48 53L-62 64L-70 64L-56 49L-54 25Q-65 33-78 32L-72 21",
  "M43-37Q32-50 30-58L20-75M31-57L15-64L7-78M34-52L38-67L35-82M38-67L49-79M54-40Q63-52 60-59L70-76M60-58L52-73M63-55L78-61L85-72",
  "M47-38L35-39L31-42L38-34L44-32M52-39L59-46L60-41",
  "M30 21L39 35L41 49L53 64M-48 27L-42 40L-37 47L-43 61M-68 25Q-48 12-29 15Q-2 23 13 14Q33 5 39-12",
  "M50-31l2-1M-29 19q30 10 52-7m-74 17 2 11M36 17q8-11 9-23",
].map((d) => new Path2D(d));

function patronus(o, ms) {
  const z = Math.min(2.05, o.w / 310, o.h / 190);
  const x = o.x + o.w * (0.14 - ease(clamp((ms - 300) / 650)) * 0.11),
    y = o.y - o.h * 0.05;
  const start = center(tip),
    charge = clamp(ms / 220);
  if (ms < 300) {
    halo(start.x, start.y, 28 * charge + 2, "#f8cbff", charge * 0.75);
    paint(diamond(start.x, start.y, 8 * charge + 4, 0.4), "#fff0c9", charge);
    for (let i = 0; i < 5; i++) {
      const angle = (i * tau) / 5 + charge * 1.9;
      const xx = start.x + Math.cos(angle) * (33 - charge * 24) * z,
        yy = start.y + Math.sin(angle) * (30 - charge * 21) * z;
      stroke(
        ribbon(xx, yy, angle, 19 * z, 4 * z, 1 * z),
        "#e4beff",
        1,
        charge * 0.8,
      );
    }
    return;
  }
  const ignition = clamp((ms - 300) / 260);
  const travel = ease(ignition);
  const tail = clamp((ms - 370) / 510);
  const ux = mix(start.x, x, travel);
  const uy = mix(start.y, y, travel);
  const trail = new Path2D();
  trail.moveTo(start.x, start.y);
  trail.bezierCurveTo(
    start.x - 12 * z,
    start.y - 20 * z,
    ux + 42 * z,
    uy - 29 * z,
    ux,
    uy,
  );
  stroke(trail, "#9d81ff", 18 * z, (1 - tail) * 0.19);
  stroke(trail, "#b8b2ff", 6 * z, (1 - tail) * 0.49);
  stroke(trail, "#f5edff", 1.5 * z, (1 - tail) * 0.92);
  paint(diamond(ux, uy, (1 - tail) * 10 * z + 1, 1), "#fff0dd", 1 - tail);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(z, z);
  const hit = clamp((ms - 300) / 250),
    fade = 1 - clamp((ms - 870) / 550),
    opacity = fade * ease(hit);
  halo(0, 0, 110, "#a384ff", 0.58 * opacity);
  halo(16, -12, 56, "#cfe8ff", 0.35 * opacity);
  for (let i = 0; i < 13; i++) {
    const a = (i / 13) * tau + 0.3,
      distance = 15 + hit * 88;
    paint(
      ribbon(
        Math.cos(a) * distance,
        Math.sin(a) * distance * 0.72,
        a,
        25 + hit * 27,
        17,
        3.8,
      ),
      i % 3 === 0 ? "#ffe1bb" : "#bfd8ff",
      fade * (1 - hit) * 0.82,
    );
  }
  for (let i = 0; i < 3; i++) {
    const u = clamp((ms - 286 - i * 86) / 535),
      end = ease(u);
    stroke(
      orbit(
        0,
        0,
        15 + end * 129,
        6 + end * 47,
        -0.25 + i * 0.28,
        Math.min(1, u * 2),
      ),
      i === 1 ? "#ffbbdc" : "#b9d8ff",
      1.3,
      fade * (1 - u) * 0.87,
    );
  }
  // Drawn cels: ghost outline, then two passes of silver line. Reveal with a soft-edged sweep.
  const build = ease((ms - 330) / 375);
  ctx.save();
  ctx.beginPath();
  ctx.rect(-95, -90, 185 * build, 178);
  ctx.clip();
  ctx.translate(-18 * (1 - build), 5 * (1 - build));
  ctx.globalCompositeOperation = "lighter";
  for (const path of stag) {
    stroke(path, "#9170ff", 7, opacity * 0.16);
    stroke(path, "#a7c7ff", 3.9, opacity * 0.45);
    stroke(path, "#edfeff", 1.35, opacity);
  }
  ctx.restore();
  const rnd = random(742);
  for (let i = 0; i < 44; i++) {
    const a = rnd() * tau,
      p = 20 + rnd() * 108,
      speed = 0.55 + rnd() * 0.8,
      size = 0.65 + rnd() * 3;
    const d = p * ease(((ms - 325) * speed) / 650),
      px = Math.cos(a) * d,
      py = Math.sin(a) * d * 0.78 + hit * hit * 18;
    paint(
      diamond(px, py, size * fade, 1),
      i % 4 ? "#c8dfff" : "#ffd197",
      opacity * (1 - rnd() * 0.68),
    );
  }
  ctx.restore();
}
function lift(o, ms, up) {
  const p = clamp(ms / 630),
    f = (1 - p) ** 0.7;
  const x = o.x,
    y = o.y + (up ? 1 : -1) * o.h * (0.3 - p * 0.54),
    r = Math.min(o.w * 0.3, 87);
  for (let i = 0; i < 3; i++) {
    const t = ease(clamp(p * 1.4 - i * 0.19));
    stroke(
      orbit(x, y + i * 7, r * t, (9 + i * 3) * t, -0.08 - i * 0.18, p * 1.5),
      i % 2 ? "#ffd19d" : "#dfbaff",
      1.4,
      f,
    );
  }
  const rng = random(803);
  for (let i = 0; i < 22; i++) {
    const a = rng() * tau,
      d = r * (0.3 + ease(p) * rng()),
      r2 = 1 + rng() * 2.9;
    paint(
      diamond(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.24, r2, 1),
      "#ffda9d",
      f * 0.8,
    );
  }
}
function light(o, ms, level, strength) {
  const p = clamp(ms / 405),
    f = (1 - p) * strength,
    r = 13 + ease(p) * (24 + level * 35),
    x = o.x,
    y = o.y;
  halo(x, y, r, "#ffc5a0", f * 0.68);
  stroke(orbit(x, y, r, r * 0.44, -0.38, 1), "#ffe6ad", 1.1, f * 0.75);
  for (let i = 0; i < 8; i++) {
    const a = (i * tau) / 8 + p * 0.3;
    paint(
      ribbon(
        x + Math.cos(a) * r * 0.5,
        y + Math.sin(a) * r * 0.5,
        a,
        r * 0.31,
        0.8,
        1.9,
      ),
      "#ffe8ac",
      f,
    );
  }
}
const duration = { patronus: 1420, lift: 630, light: 405 };
function loop(now) {
  frame = 0;
  ctx.clearRect(0, 0, width, height);
  for (let i = effects.length - 1; i >= 0; i--) {
    const e = effects[i],
      ms = now - e.start;
    if (ms > duration[e.kind]) {
      effects.splice(i, 1);
      continue;
    }
    const o = center(e.target);
    if (o.y + o.h / 2 < 0 || o.y - o.h / 2 > height) continue;
    if (e.kind === "patronus") patronus(o, ms);
    else if (e.kind === "lift") lift(o, ms, e.value);
    else light(o, ms, e.value, e.strength);
  }
  ctx.globalAlpha = 1;
  if (effects.length) frame = requestAnimationFrame(loop);
}
function play(kind, target, value, strength = 1) {
  if (!ctx || calm.matches) return;
  if (kind !== "light") {
    const previous = effects.findIndex((effect) => effect.kind === kind);
    if (previous >= 0) effects.splice(previous, 1);
  }
  if (effects.length >= 7) effects.shift();
  effects.push({ kind, target, value, strength, start: performance.now() });
  if (!frame) frame = requestAnimationFrame(loop);
}
function clear() {
  effects.length = 0;
  cancelAnimationFrame(frame);
  frame = 0;
  ctx?.clearRect(0, 0, width, height);
}
function chime(notes) {
  if (!enabled || !audio || audio.state !== "running") return;
  const time = audio.currentTime;
  for (const [frequency, offset, duration, gain, end] of notes) {
    const osc = audio.createOscillator(),
      amp = audio.createGain();
    osc.type = end ? "triangle" : "sine";
    osc.frequency.value = frequency;
    if (end)
      osc.frequency.exponentialRampToValueAtTime(
        end,
        time + offset + duration * 0.8,
      );
    amp.gain.setValueAtTime(0.0001, time + offset);
    amp.gain.exponentialRampToValueAtTime(gain, time + offset + 0.028);
    amp.gain.exponentialRampToValueAtTime(0.0001, time + offset + duration);
    osc.connect(amp);
    amp.connect(audio.destination);
    osc.start(time + offset);
    osc.stop(time + offset + duration + 0.01);
  }
}
sound.addEventListener("click", async () => {
  if (enabled) {
    enabled = false;
    void audio?.suspend().catch(() => {});
  } else {
    try {
      audio ??= new AudioContext();
      await audio.resume();
      enabled = audio.state === "running";
    } catch {
      enabled = false;
    }
  }
  sound.setAttribute("aria-pressed", String(enabled));
  sound.querySelector("span").textContent = enabled
    ? "Sound: on"
    : "Sound: off";
});
cast.addEventListener("click", () => {
  casts++;
  document.querySelector("#cast-result").textContent = `Spells cast: ${casts}`;
  if (!calm.matches) {
    wand.classList.remove("casting-now");
    void wand.getBoundingClientRect();
    wand.classList.add("casting-now");
  }
  play("patronus", stage);
  chime([
    [255, 0, 0.32, 0.045, 520],
    [440, 0.29, 0.46, 0.046],
    [660, 0.34, 0.62, 0.042],
    [989, 0.41, 0.76, 0.028],
    [1318, 0.54, 0.65, 0.017],
  ]);
});
function setFeather(animate = false) {
  const up = leviosa.checked;
  feather.dataset.up = String(up);
  document.querySelector("#feather-result").textContent = up
    ? "Quill suspended"
    : "Quill at rest";
  if (!animate) return;
  play("lift", feather, up);
  chime(
    up
      ? [
          [330, 0, 0.26, 0.045, 440],
          [660, 0.08, 0.42, 0.025],
        ]
      : [[520, 0, 0.29, 0.039, 220]],
  );
}
let lastPulse = 0;
function setLight(animate = false) {
  const level = Number(lumos.value) / 100;
  const prior = Number(prism.style.getPropertyValue("--level") || level);
  prism.style.setProperty("--level", String(level));
  lumos.style.setProperty("--fill", `${lumos.value}%`);
  document.querySelector("#light-result").value = `${lumos.value}%`;
  const change = Math.abs(level - prior);
  if (animate && change > 0 && performance.now() - lastPulse > 65) {
    lastPulse = performance.now();
    play("light", prism, level, Math.min(0.9, 0.35 + change * 3));
  }
}
leviosa.addEventListener("change", () => setFeather(true));
lumos.addEventListener("input", () => setLight(true));
addEventListener("pageshow", () => {
  setFeather();
  setLight();
});
addEventListener("resize", fit);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) clear();
});
calm.addEventListener("change", () => {
  if (calm.matches) {
    clear();
    wand.classList.remove("casting-now");
  }
});
fit();
setFeather();
setLight();

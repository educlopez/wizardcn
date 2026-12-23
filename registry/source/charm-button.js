const motion = matchMedia("(prefers-reduced-motion: reduce)");
const forced = matchMedia("(forced-colors: active)");
const clamp = (n) => Math.min(1, Math.max(0, n));
const out = (n) => 1 - (1 - clamp(n)) ** 3;
const lerp = (a, b, t) => a + (b - a) * t;

function seeded(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function star(g, x, y, r) {
  g.beginPath();
  g.moveTo(x, y - r * 1.65);
  g.quadraticCurveTo(x, y, x + r, y);
  g.quadraticCurveTo(x, y, x, y + r * 1.65);
  g.quadraticCurveTo(x, y, x - r, y);
  g.quadraticCurveTo(x, y, x, y - r * 1.65);
  g.fill();
}

function point(t, w, h, pad) {
  let d = (((t % 1) + 1) % 1) * (w + h) * 2;
  if (d < w) return [pad + d, pad];
  d -= w;
  if (d < h) return [pad + w, pad + d];
  d -= h;
  if (d < w) return [pad + w - d, pad + h];
  return [pad, pad + h - (d - w)];
}

function trace(g, direction, t, w, h, pad, origin, color, glow) {
  const end = origin + direction * out(t) * 0.67;
  const length = (1 - clamp((t - 0.3) / 0.7)) * 0.27;
  if (length <= 0) return;
  g.beginPath();
  for (let i = 0; i < 36; i++) {
    const n = i / 35;
    const [x, y] = point(end - direction * length * (1 - n), w, h, pad);
    const jump = Math.sin(n * 20 + t * 4) * Math.sin(n * Math.PI) * 2.8;
    (i === 0 ? g.moveTo : g.lineTo).call(g, x, y + jump);
  }
  g.lineJoin = "round";
  g.lineCap = "round";
  g.globalAlpha = (1 - t) * 0.77;
  g.lineWidth = 7;
  g.strokeStyle = glow;
  g.stroke();
  g.globalAlpha = 1 - t * 0.5;
  g.lineWidth = 1.5;
  g.strokeStyle = color;
  g.stroke();
  const [x, y] = point(end, w, h, pad);
  g.fillStyle = color;
  star(g, x, y, 4 * (1 - t) + 0.3);
}

export function mountCharm(root, { onImpact } = {}) {
  const button = root.querySelector("button, a.charm-button");
  const face = button?.querySelector(".charm-face");
  if (!button || !face) return () => {};
  const fx = document.createElement("canvas");
  fx.className = "charm-fx";
  fx.setAttribute("aria-hidden", "true");
  fx.hidden = true;
  root.append(fx);
  const g = fx.getContext("2d");
  let frame = 0,
    plate,
    glyph,
    activations = 0;
  let animationStart = 0;
  const quiet = root.dataset.intensity === "quiet";

  function clear() {
    cancelAnimationFrame(frame);
    frame = 0;
    fx.hidden = true;
    plate?.cancel();
    glyph?.cancel();
  }

  function burst(now, x) {
    clear();
    const { width: w, height: h } = button.getBoundingClientRect();
    const pad = quiet ? 20 : 35,
      dpr = Math.min(devicePixelRatio || 1, 2);
    const fw = w + pad * 2,
      fh = h + pad * 2;
    const styles = getComputedStyle(root);
    const light = styles.getPropertyValue("--charm-light").trim() || "#e6f4ff";
    const glow = styles.getPropertyValue("--charm-fire").trim() || "#65b7e0";
    const gold = styles.getPropertyValue("--charm-gold").trim() || "#ffcc9e";
    const seed = seeded(821 + activations * 37);
    const corners = [
      [pad, pad],
      [pad + w, pad],
      [pad + w, pad + h],
      [pad, pad + h],
    ];
    const count = quiet ? 12 : 29;
    const shards = Array.from({ length: count }, (_, i) => {
      const c = i % 4,
        [sx, sy] = corners[c],
        xx = c === 0 || c === 3 ? -1 : 1,
        yy = c < 2 ? -1 : 1;
      return [
        sx,
        sy,
        xx * (3 + seed() * 22),
        yy * (6 + seed() * 25),
        1 + seed() * 3.5,
        seed() * 0.23,
      ];
    });
    const origin = (clamp(x) * w) / (2 * (w + h));
    const duration = quiet ? 395 : 575;
    if (g) {
      fx.width = Math.ceil(fw * dpr);
      fx.height = Math.ceil(fh * dpr);
      Object.assign(fx.style, {
        width: fw + "px",
        height: fh + "px",
        left: -pad + "px",
        top: -pad + "px",
      });
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      fx.hidden = false;
    }
    const spring = "cubic-bezier(.2,.72,.24,1)";
    plate = face.animate(
      [
        { transform: "translateY(3px)", offset: 0, easing: spring },
        {
          transform: "translateY(-1.5px)",
          filter: "brightness(1.4)",
          offset: 0.3,
        },
        {
          transform: "translateY(.6px)",
          filter: "brightness(1.05)",
          offset: 0.62,
        },
        { transform: "none", filter: "none", offset: 1 },
      ],
      { duration: quiet ? 245 : 330 },
    );
    const sigil = face.querySelector(".charm-sigil");
    glyph = sigil?.animate(
      [
        { transform: "scale(.74) rotate(-17deg)" },
        { transform: "scale(1.25) rotate(23deg)", offset: 0.32 },
        { transform: "none" },
      ],
      { duration: 320, easing: spring },
    );
    if (!g) return;
    animationStart = now;
    function draw(time) {
      if (
        !root.isConnected ||
        document.hidden ||
        time - animationStart >= duration
      ) {
        clear();
        return;
      }
      const t = clamp((time - animationStart) / duration),
        wave = clamp(t / 0.77);
      g.clearRect(0, 0, fw, fh);
      trace(g, 1, wave, w, h, pad, origin, light, glow);
      trace(g, -1, wave, w, h, pad, origin, light, glow);
      const pulse = out(t / 0.31);
      g.globalAlpha = (1 - pulse) * 0.76;
      g.fillStyle = gold;
      star(g, pad + x * w, pad, 8 + 8 * pulse);
      for (const [sx, sy, vx, vy, r, delay] of shards) {
        const u = (t - delay) / (1 - delay);
        if (u <= 0) continue;
        const spread = out(u),
          fade = (1 - u) ** 1.35;
        const x = sx + vx * spread,
          y = sy + vy * spread + u * u * 7;
        g.globalAlpha = fade;
        g.fillStyle = r > 2.9 ? light : gold;
        if (r > 2.6) {
          const trail = 5 + 9 * (1 - spread);
          g.beginPath();
          g.moveTo(x, y);
          g.quadraticCurveTo(
            x - vx * 0.19,
            y - vy * 0.13,
            x - Math.sign(vx) * trail,
            y - Math.sign(vy) * trail,
          );
          g.lineTo(x + 0.7, y + 1.6);
          g.closePath();
          g.fill();
        }
        star(g, x, y, r * 0.54 + 0.35);
      }
      g.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
  }

  function activate(event) {
    if (button.disabled || event.defaultPrevented) return;
    if (!motion.matches && !forced.matches) {
      activations++;
      const rect = button.getBoundingClientRect();
      burst(
        performance.now(),
        event.detail && rect.width
          ? clamp((event.clientX - rect.left) / rect.width)
          : 0.5,
      );
    }
    onImpact?.(quiet);
  }

  // The room stays still while the pointer walks past, so reflections slide.
  function reflect(event) {
    if (event.pointerType === "touch" || motion.matches) return;
    const rect = button.getBoundingClientRect();
    const turn = (n) => (clamp(n) * 2 - 1).toFixed(3);
    root.style.setProperty(
      "--charm-x",
      turn((event.clientX - rect.left) / rect.width),
    );
    root.style.setProperty(
      "--charm-y",
      turn((event.clientY - rect.top) / rect.height),
    );
  }
  function settle() {
    root.style.removeProperty("--charm-x");
    root.style.removeProperty("--charm-y");
  }

  const media = () => {
    if (motion.matches || forced.matches) clear();
  };
  const visibility = () => {
    if (document.hidden) clear();
  };
  button.addEventListener("click", activate);
  button.addEventListener("pointermove", reflect);
  button.addEventListener("pointerleave", settle);
  motion.addEventListener("change", media);
  forced.addEventListener("change", media);
  document.addEventListener("visibilitychange", visibility);
  return () => {
    clear();
    fx.remove();
    settle();
    button.removeEventListener("click", activate);
    button.removeEventListener("pointermove", reflect);
    button.removeEventListener("pointerleave", settle);
    motion.removeEventListener("change", media);
    forced.removeEventListener("change", media);
    document.removeEventListener("visibilitychange", visibility);
  };
}

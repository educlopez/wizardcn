import { mountCharm } from "./charm-button.js";

const sound = document.querySelector("#sound");
let audio,
  noise,
  enabled = false,
  switching = false;

function foley(quiet) {
  if (!enabled || audio?.state !== "running") return;
  const now = audio.currentTime,
    volume = quiet ? 0.38 : 1;
  const noiseSource = audio.createBufferSource(),
    filter = audio.createBiquadFilter(),
    amp = audio.createGain();
  noiseSource.buffer = noise;
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1100, now);
  filter.frequency.exponentialRampToValueAtTime(3450, now + 0.07);
  amp.gain.setValueAtTime(0.001, now);
  amp.gain.exponentialRampToValueAtTime(0.19 * volume, now + 0.018);
  amp.gain.exponentialRampToValueAtTime(0.001, now + 0.115);
  noiseSource.connect(filter).connect(amp).connect(audio.destination);
  noiseSource.start(now);
  noiseSource.stop(now + 0.12);
  for (const [hz, peak, offset, end] of [
    [225, 0.08, 0.019, 0.19],
    [894, 0.026, 0.067, 0.37],
    [1344, 0.017, 0.089, 0.42],
    [1948, 0.009, 0.11, 0.48],
  ]) {
    const osc = audio.createOscillator(),
      gain = audio.createGain(),
      t = now + offset;
    osc.frequency.setValueAtTime(hz, t);
    osc.frequency.exponentialRampToValueAtTime(hz * 0.93, t + end);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak * volume, t + 0.016);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + end);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + end + 0.01);
  }
}

if (window.AudioContext) sound.disabled = false;
sound.addEventListener("click", async () => {
  if (switching) return;
  switching = true;
  try {
    if (enabled) await audio.suspend();
    else {
      audio ??= new AudioContext();
      if (!noise) {
        noise = audio.createBuffer(
          1,
          Math.ceil(audio.sampleRate * 0.13),
          audio.sampleRate,
        );
        const samples = noise.getChannelData(0);
        let seed = 21;
        for (let i = 0; i < samples.length; i++) {
          seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
          samples[i] = seed / 2147483648 - 1;
        }
      }
      await audio.resume();
    }
    enabled = audio.state === "running";
  } catch {
    enabled = false;
  } finally {
    switching = false;
    sound.setAttribute("aria-pressed", String(enabled));
    sound.textContent = enabled ? "Sound: on" : "Sound: off";
  }
});
for (const root of document.querySelectorAll("[data-charm]"))
  mountCharm(root, { onImpact: foley });

const reveal = document.querySelector("#reveal");
const sample = document.querySelector("#sample");
reveal.addEventListener("click", () => {
  const next = reveal.getAttribute("aria-expanded") === "false";
  reveal.setAttribute("aria-expanded", String(next));
  sample.querySelector("[data-revealed]").hidden = !next;
  sample.querySelector("[data-rest]").hidden = next;
  sample.toggleAttribute("data-open", next);
});
const form = document.querySelector("#bench-form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  document.querySelector("#saved").value =
    `Saved in this demo: ${data.get("reference")}`;
});
let seals = 0;
document.querySelector("#impress").addEventListener("click", () => {
  document.querySelector("#imprint").value = `Impressions: ${++seals}`;
});

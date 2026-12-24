import type { FamiliarKind } from "@/registry/default/spellwork-familiar/spellwork-familiar";

/** Everything is synthesized on the spot, so there is nothing to download. */
export type Sound =
	| "press" | "latch" | "stamp" | "nib" | "glass" | "page" | "paper"
	| "wand" | "pour" | "thunder" | "whoosh" | "chime" | FamiliarKind;

type Shape = { at?: number; length: number; gain: number; attack?: number };
let audio: AudioContext | undefined, out: GainNode, hiss: AudioBuffer;

function ready() {
	// Browsers only let a page speak once someone has touched it.
	if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return null;
	if (!audio) {
		if (!window.AudioContext) return null;
		audio = new AudioContext();
		out = audio.createGain();
		out.gain.value = 0.5;
		out.connect(audio.createDynamicsCompressor()).connect(audio.destination);
		hiss = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate);
		const data = hiss.getChannelData(0);
		for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
	}
	if (audio.state === "suspended") void audio.resume().catch(() => undefined);
	return audio;
}

function envelope(context: AudioContext, { at = 0, length, gain, attack = 0.004 }: Shape) {
	const start = context.currentTime + 0.005 + at, level = context.createGain();
	level.gain.setValueAtTime(0.0001, start);
	level.gain.exponentialRampToValueAtTime(gain, start + Math.min(attack, length * 0.8));
	level.gain.exponentialRampToValueAtTime(0.0001, start + length);
	level.connect(out);
	return { start, level, stop: start + length + 0.02 };
}

/** A note that may slide from one pitch to another. */
function tone(context: AudioContext, from: number, to: number, shape: Shape, type: OscillatorType = "sine", lowpass?: number) {
	const { start, level, stop } = envelope(context, shape), voice = context.createOscillator();
	voice.type = type;
	voice.frequency.setValueAtTime(from, start);
	voice.frequency.exponentialRampToValueAtTime(to, start + shape.length);
	if (lowpass) {
		const filter = context.createBiquadFilter();
		filter.type = "lowpass";
		filter.frequency.value = lowpass;
		voice.connect(filter).connect(level);
	} else voice.connect(level);
	voice.start(start);
	voice.stop(stop);
	voice.onended = () => level.disconnect();
}

/** Filtered noise: paper, wax, wind. */
function rub(context: AudioContext, from: number, to: number, shape: Shape, q = 0.8, type: BiquadFilterType = "bandpass") {
	const { start, level, stop } = envelope(context, shape), source = context.createBufferSource(), filter = context.createBiquadFilter();
	source.buffer = hiss;
	filter.type = type;
	filter.Q.value = q;
	filter.frequency.setValueAtTime(from, start);
	filter.frequency.exponentialRampToValueAtTime(to, start + shape.length);
	source.connect(filter).connect(level);
	source.start(start, Math.random() * 0.9);
	source.stop(stop);
	source.onended = () => level.disconnect();
}

const near = (value: number, spread = 0.06) => value * (1 + (Math.random() - 0.5) * 2 * spread);
const recipes: Record<Sound, (c: AudioContext, amount: number) => void> = {
	press(c) {
		rub(c, 2600, 900, { length: 0.035, gain: 0.25 });
		tone(c, near(1180, 0.03), 1120, { length: 0.17, gain: 0.07 });
		tone(c, near(2790, 0.03), 2700, { length: 0.09, gain: 0.03 });
		tone(c, 190, 120, { length: 0.07, gain: 0.18 });
	},
	latch(c) {
		rub(c, near(3400), 1800, { length: 0.022, gain: 0.45 }, 1.6);
		rub(c, near(2300), 1300, { at: 0.045, length: 0.028, gain: 0.5 }, 1.6);
	},
	stamp(c) {
		tone(c, 170, 70, { length: 0.12, gain: 0.5 });
		rub(c, 900, 380, { at: 0.015, length: 0.13, gain: 0.3, attack: 0.03 }, 0.7);
	},
	nib(c) {
		rub(c, near(3900, 0.25), near(3000, 0.25), { length: near(0.055, 0.3), gain: near(0.17, 0.3), attack: 0.015 }, 1.8);
	},
	glass(c, amount) {
		const pitch = 640 * 2 ** (amount * 1.2);
		tone(c, pitch, pitch, { length: 0.16, gain: 0.17 });
		tone(c, pitch * 2.76, pitch * 2.76, { length: 0.07, gain: 0.05 });
	},
	page(c) {
		rub(c, 1300, 3100, { length: 0.34, gain: 0.3, attack: 0.16 }, 0.6);
		rub(c, 2600, 1100, { at: 0.3, length: 0.26, gain: 0.34, attack: 0.05 }, 0.6);
	},
	paper(c) {
		rub(c, near(1900), 2900, { length: 0.13, gain: 0.2, attack: 0.05 }, 0.7);
		rub(c, 3000, 1700, { at: 0.09, length: 0.1, gain: 0.13, attack: 0.02 }, 0.7);
	},
	wand(c) {
		rub(c, 900, 5200, { length: 0.42, gain: 0.12, attack: 0.3 }, 1.2);
		[1174.7, 1568, 2093, 2637].forEach((pitch, i) => {
			tone(c, pitch, pitch, { at: 0.2 + i * 0.055, length: 0.9 - i * 0.1, gain: 0.05 });
		});
	},
	pour(c, amount) {
		const pitch = near(300 + amount * 420, 0.18);
		tone(c, pitch, pitch * 1.75, { length: 0.085, gain: 0.3, attack: 0.012 });
	},
	thunder(c, amount) {
		rub(c, 420, 60, { at: 0.35, length: 2.8, gain: 0.35 + amount * 0.5, attack: 0.09 }, 0.4, "lowpass");
		rub(c, 160, 50, { at: 0.75, length: 3, gain: 0.4, attack: 0.5 }, 0.4, "lowpass");
	},
	whoosh(c) {
		rub(c, 160, 1500, { length: 1.5, gain: 0.55, attack: 0.95 }, 0.9);
	},
	chime(c) {
		tone(c, 880, 880, { length: 0.5, gain: 0.07 });
		tone(c, 1318.5, 1318.5, { at: 0.09, length: 0.7, gain: 0.06 });
	},
	owl(c) {
		tone(c, 372, 350, { length: 0.2, gain: 0.26, attack: 0.05 });
		tone(c, 388, 318, { at: 0.29, length: 0.48, gain: 0.3, attack: 0.09 });
	},
	frog(c) {
		for (const at of [0, 0.21]) for (let i = 0; i < 6; i++)
			tone(c, 215 + i * 9, 165, { at: at + i * 0.021, length: 0.03, gain: 0.2 }, "square", 900);
	},
	cat(c) {
		tone(c, 520, 860, { length: 0.2, gain: 0.13, attack: 0.07 }, "sawtooth", 1500);
		tone(c, 850, 500, { at: 0.17, length: 0.34, gain: 0.13, attack: 0.03 }, "sawtooth", 1300);
	},
	eagle(c) {
		tone(c, 2100, 2650, { length: 0.1, gain: 0.07, attack: 0.03 }, "triangle");
		tone(c, 2650, 1500, { at: 0.09, length: 0.5, gain: 0.09, attack: 0.02 }, "triangle");
	},
	serpent(c) {
		rub(c, 5200, 7200, { length: 0.75, gain: 0.16, attack: 0.22 }, 0.8, "highpass");
	},
	lion(c) {
		tone(c, 92, 138, { length: 0.35, gain: 0.4, attack: 0.16 }, "sawtooth", 420);
		tone(c, 134, 62, { at: 0.28, length: 0.6, gain: 0.4, attack: 0.05 }, "sawtooth", 380);
		rub(c, 380, 190, { at: 0.05, length: 0.8, gain: 0.25, attack: 0.25 }, 0.6);
	},
	badger(c) {
		for (const at of [0, 0.13, 0.27]) {
			tone(c, 160, 104, { at, length: 0.09, gain: 0.3, attack: 0.02 }, "sawtooth", 560);
			rub(c, 700, 420, { at, length: 0.08, gain: 0.14, attack: 0.02 });
		}
	},
};

export function sing(sound: Sound, amount = 0.5) {
	const context = ready();
	if (context) recipes[sound](context, amount);
}

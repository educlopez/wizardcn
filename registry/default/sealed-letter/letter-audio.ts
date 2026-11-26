type Texture = {
  duration: number;
  from: number;
  to: number;
  q: number;
  volume: number;
  shape: number[];
  offset: number;
};

export function createLetterAudio() {
  const Audio =
    window.AudioContext ??
    (window as Window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Audio) return null;

  const audio = new Audio();
  const master = audio.createGain();
  master.gain.value = 0.69;
  master.connect(audio.createDynamicsCompressor()).connect(audio.destination);

  const noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
  const samples = noise.getChannelData(0);
  let seed = 21;
  for (let i = 0; i < samples.length; i++) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    samples[i] = seed / 2147483648 - 1;
  }

  const sources = new Set<AudioBufferSourceNode>();
  let generation = 0;

  function texture(
    time: number,
    { duration, from, to, q, volume, shape, offset }: Texture,
  ) {
    const source = audio.createBufferSource();
    source.buffer = noise;
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    filter.type = "bandpass";
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, time);
    filter.frequency.exponentialRampToValueAtTime(to, time + duration);
    gain.gain.setValueCurveAtTime(
      Float32Array.from(shape, (level) => level * volume),
      time,
      duration,
    );
    source.connect(filter).connect(gain).connect(master);
    sources.add(source);
    source.onended = () => {
      sources.delete(source);
      source.disconnect();
      filter.disconnect();
      gain.disconnect();
    };
    source.start(time, offset);
    source.stop(time + duration + 0.006);
  }

  function stop() {
    generation++;
    for (const source of sources) source.stop();
    sources.clear();
  }

  async function play(quick: boolean) {
    stop();
    const request = generation;
    try {
      await audio.resume();
    } catch {
      return;
    }
    if (generation !== request || audio.state !== "running") return;

    const t = audio.currentTime + 0.012;
    const fracture = [0, 1, 0.43, 0.64, 0.26, 0.18, 0.05, 0];
    texture(t, {
      duration: 0.046,
      from: 860,
      to: 490,
      q: 0.63,
      volume: 0.46,
      shape: fracture,
      offset: 0.043,
    });
    texture(t + 0.008, {
      duration: 0.025,
      from: 2700,
      to: 1650,
      q: 0.86,
      volume: 0.29,
      shape: fracture,
      offset: 0.19,
    });
    texture(t + 0.031, {
      duration: 0.036,
      from: 1440,
      to: 810,
      q: 0.68,
      volume: 0.32,
      shape: fracture,
      offset: 0.51,
    });
    texture(t + 0.059, {
      duration: 0.026,
      from: 2300,
      to: 1170,
      q: 0.78,
      volume: 0.15,
      shape: fracture,
      offset: 0.36,
    });
    texture(t + 0.086, {
      duration: 0.029,
      from: 1710,
      to: 975,
      q: 0.72,
      volume: 0.09,
      shape: fracture,
      offset: 0.77,
    });

    texture(t + (quick ? 0.07 : 0.121), {
      duration: quick ? 0.16 : 0.29,
      from: 1720,
      to: 2360,
      q: 0.59,
      volume: 0.37,
      offset: 0.07,
      shape: [0, 0.21, 0.67, 0.47, 1, 0.61, 0.77, 0.3, 0.12, 0],
    });
    texture(t + (quick ? 0.15 : 0.264), {
      duration: quick ? 0.24 : 0.44,
      from: 2200,
      to: 1540,
      q: 0.59,
      volume: 0.47,
      offset: 0.42,
      shape: [
        0, 0.19, 0.63, 0.49, 0.94, 0.72, 1, 0.51, 0.67, 0.3, 0.41, 0.11, 0,
      ],
    });
    texture(t + (quick ? 0.345 : 0.651), {
      duration: 0.16,
      from: 3050,
      to: 1290,
      q: 0.68,
      volume: 0.27,
      offset: 0.71,
      shape: [0, 0.62, 0.9, 0.45, 0.6, 0.23, 0.08, 0],
    });
  }

  return {
    unlock() {
      void audio.resume().catch(() => {});
    },
    play,
    stop,
    dispose() {
      stop();
      void audio.close().catch(() => {});
    },
  };
}

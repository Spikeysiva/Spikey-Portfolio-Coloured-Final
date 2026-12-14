// Tactile studio Web Audio synthesizer — warm mechanical clicks, soft marimba hovers, and analog chords

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;
let soundEnabled = true;
let lastHoverTime = 0;

try {
  const stored = window.localStorage.getItem("spikey_sound_enabled");
  if (stored === "false") soundEnabled = false;
} catch {
  // Ignore storage restrictions
}

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.06);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.008));
  }
  noiseBuffer = buffer;
  return buffer;
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
  try {
    window.localStorage.setItem("spikey_sound_enabled", String(enabled));
  } catch {
    // Ignore storage restrictions
  }
}

// Warm tactile mechanical pop (soft low-mid body + micro filtered snap)
export function playClick(): void {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // 1. Warm tactile thump body
  const osc = ctx.createOscillator();
  const bodyGain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(290, now);
  osc.frequency.exponentialRampToValueAtTime(115, now + 0.042);

  bodyGain.gain.setValueAtTime(0.0001, now);
  bodyGain.gain.linearRampToValueAtTime(0.06, now + 0.003);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.046);

  osc.connect(bodyGain);
  bodyGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.05);

  // 2. Crisp micro keycap transient
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(2100, now);
  filter.Q.setValueAtTime(1.8, now);

  const snapGain = ctx.createGain();
  snapGain.gain.setValueAtTime(0.032, now);
  snapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);

  noise.connect(filter);
  filter.connect(snapGain);
  snapGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.02);
}

// Soft organic marimba pluck on hover
export function playHover(): void {
  if (!soundEnabled) return;
  const perfNow = performance.now();
  if (perfNow - lastHoverTime < 75) return;
  lastHoverTime = perfNow;

  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(587.33, now); // D5 warm wood-marimba note
  osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.028);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.014, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.04);
}

// Paper/card flip whoosh + warm bell accent
export function playFlip(): void {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Soft air-brush swoosh
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(900, now);
  filter.frequency.exponentialRampToValueAtTime(2400, now + 0.055);
  filter.Q.setValueAtTime(1.2, now);

  const whooshGain = ctx.createGain();
  whooshGain.gain.setValueAtTime(0.0001, now);
  whooshGain.gain.linearRampToValueAtTime(0.026, now + 0.015);
  whooshGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

  noise.connect(filter);
  filter.connect(whooshGain);
  whooshGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.065);

  // Subtle warm harmonic tail
  const osc = ctx.createOscillator();
  const toneGain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(392, now);
  osc.frequency.exponentialRampToValueAtTime(587.33, now + 0.09);

  toneGain.gain.setValueAtTime(0.0001, now);
  toneGain.gain.linearRampToValueAtTime(0.024, now + 0.012);
  toneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

  osc.connect(toneGain);
  toneGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

// Warm analog studio chord for atmosphere / theme switches
export function playToneSwitch(): void {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [440, 554.37, 659.25]; // Warm A-major triad

  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    const start = now + idx * 0.036;

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, start);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1600, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.024, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.19);
  });
}

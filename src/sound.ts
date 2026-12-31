import barks from "./audio/dogs.mp3?inline";

// Filtered surf with a slow, overlapping swell and occasional bird calls.
let ctx: AudioContext, vol: GainNode, sea: GainNode;
let enabled = false;
// An iPhone can stop the sound for good when he leaves the page, and still take
// every request to go on without an answer. Until the clock is seen to move
// again after that, it counts as lost, and his next touch starts a new one.
let lost = false,
  stoppedAt = 0,
  birds = 0;
function init() {
  ctx = new AudioContext();
  lost = false;
  nextGrunt = nextNote = lastCue = nextBark = 0;
  growling = undefined;
  if (!pack) unpack();
  const mine = ctx;
  // A phone call or Siri stops it too, and the page stays in view.
  ctx.onstatechange = () => {
    if (ctx === mine && (mine.state as string) === "interrupted") loses();
  };
  vol = ctx.createGain();
  vol.gain.value = 0;
  vol.connect(ctx.destination);
  sea = ctx.createGain();
  sea.gain.value = 0.15;
  sea.connect(vol);
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 6, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  for (let i = 0; i < 2; i++) {
    const src = ctx.createBufferSource(),
      lp = ctx.createBiquadFilter(),
      gain = ctx.createGain();
    src.buffer = buffer;
    src.loop = true;
    src.playbackRate.value = 1 + i * 0.15;
    lp.frequency.value = 420 + i * 750;
    src.connect(lp);
    lp.connect(gain);
    gain.connect(sea);
    gain.gain.value = 0.39;
    const swell = ctx.createOscillator(),
      amt = ctx.createGain();
    swell.frequency.value = 0.127 + i * 0.06;
    amt.gain.value = 0.274;
    swell.connect(amt);
    amt.connect(gain.gain);
    swell.start();
    src.start();
  }
  birds ||= window.setInterval(() => {
    if (!enabled || document.hidden) return;
    for (let i = 0; i < 3; i++) {
      const o = ctx.createOscillator(),
        g = ctx.createGain(),
        t = ctx.currentTime + 0.19 * i;
      o.frequency.setValueAtTime(1920 + i * 150, t);
      o.frequency.exponentialRampToValueAtTime(3050, t + 0.085);
      g.gain.setValueAtTime(0.00001, t);
      g.gain.linearRampToValueAtTime(0.012, t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.00001, t + 0.135);
      o.connect(g);
      g.connect(vol);
      o.start(t);
      o.stop(t + 0.16);
    }
  }, 12700);
}
function loses() {
  lost = true;
  stoppedAt = ctx.currentTime;
}
/** The page is out of sight, or back in it. */
export function away(hidden: boolean) {
  if (!ctx) return;
  if (hidden) {
    loses();
    ctx.suspend().catch(() => {});
    return;
  }
  // It may have gone on for a moment out of sight. Count from here.
  if (lost) stoppedAt = ctx.currentTime;
  if (enabled) ctx.resume().catch(() => {});
}
/** Everything again from the start, in the middle of his touch. */
function renew() {
  const old = ctx;
  init();
  old.close().catch(() => {});
  vol.gain.setTargetAtTime(0.8, ctx.currentTime, 0.18);
}
export function toggle() {
  if (!ctx) init();
  enabled = !enabled;
  if (enabled && !sounding() && lost) renew();
  ctx.resume().catch(() => {});
  vol.gain.setTargetAtTime(enabled ? 0.8 : 0, ctx.currentTime, 0.18);
  return enabled;
}
/** Where to plug in more sounds, or nothing while the sound is off. */
export const mixer = () => (sounding() ? { ctx, out: vol } : undefined);
/** Asked for, and really playing. A phone can refuse the first request. */
export const sounding = () => {
  if (!enabled || ctx.state !== "running") return false;
  // The clock moves, so it really came back.
  if (lost && ctx.currentTime > stoppedAt + 0.05) lost = false;
  return !lost;
};
/** Ask again. Only a touch the phone accepts will be answered. */
export function wake() {
  if (!enabled || sounding()) return;
  if (lost) renew();
  ctx.resume().catch(() => {});
}
/** Sleeps with the page and wakes with it. */
export function rest(asleep: boolean) {
  if (!ctx) return;
  if (asleep) ctx.suspend();
  else ctx.resume();
}
/** No sea at all, from this moment, so that it can come in from nothing. */
export function stillSea() {
  if (!ctx) return;
  sea.gain.cancelScheduledValues(ctx.currentTime);
  sea.gain.setValueAtTime(0, ctx.currentTime);
}
export function seaLevel(level: number) {
  if (ctx && enabled) sea.gain.setTargetAtTime(level, ctx.currentTime, 0.3);
}
export function distanceToSea(x: number) {
  if (ctx && enabled)
    sea.gain.setTargetAtTime(
      0.045 + 0.15 * Math.exp(-0.16 * Math.max(x, 0)),
      ctx.currentTime,
      0.16,
    );
}

// The farm dogs: real barks, two from each dog and one from the last, half a
// second apart in one file (licenses/Dog-barks.txt). Played slower than they were
// recorded, so that they come from bigger dogs.
let pack: AudioBuffer | undefined,
  growl: AudioBuffer | undefined,
  growling: GainNode | undefined,
  heldAt = 0,
  nextBark = 0;
const dogs = [
  { barks: [0, 1], pitch: 0.8 },
  { barks: [2, 3], pitch: 0.86 },
  { barks: [4, 5], pitch: 0.92 },
  { barks: [6], pitch: 0.76 },
];
function unpack() {
  fetch(barks)
    .then((file) => file.arrayBuffer())
    .then((bytes) => ctx.decodeAudioData(bytes))
    .then((sound) => {
      pack = sound;
      // Now, and not as they reach him, where the work would hold up a frame.
      growl = throats();
    })
    .catch(() => {});
}
function one(dog: number, wait: number, level: number) {
  const { barks, pitch } = dogs[dog % dogs.length],
    voice = ctx.createBufferSource(),
    gain = ctx.createGain(),
    rate = pitch * (0.96 + Math.random() * 0.08);
  voice.buffer = pack!;
  voice.playbackRate.value = rate;
  gain.gain.value = level;
  voice.connect(gain);
  gain.connect(vol);
  const which = barks[Math.floor(Math.random() * barks.length)];
  voice.start(ctx.currentTime + wait, which * 0.5 + 0.02, 0.44);
}
/** All four at once, one over another, as they come at him. */
export function bark() {
  if (!enabled || !pack) return;
  for (let dog = 0; dog < 4; dog++)
    for (let i = 0; i < 3; i++)
      one(dog, 0.13 * dog + i * (0.4 + 0.05 * dog), 0.32 + 0.05 * i);
  nextBark = ctx.currentTime + 1.7;
}
/** Two of them growling: scraps of the rougher barks, half as fast, in a rattle
 * that swells and sinks with each breath. */
function throats() {
  const rate = ctx.sampleRate,
    sound = ctx.createBuffer(1, rate * 5.2, rate),
    out = sound.getChannelData(0),
    from = pack!.getChannelData(0),
    slow = (0.5 * pack!.sampleRate) / rate;
  for (const [pulses, breath, rough] of [
    [34, 2.6, 6],
    [46, 1.73, 2],
  ])
    for (let at = 0; at < 5.1; at += (0.75 + 0.5 * Math.random()) / pulses) {
      const start = Math.floor(at * rate),
        // The loud middle of the bark, never the same scrap twice running.
        scrap = (rough * 0.5 + 0.09 + 0.09 * Math.random()) * pack!.sampleRate,
        push =
          (0.25 + 0.75 * Math.sin((Math.PI * at) / breath) ** 2) *
          (0.7 + 0.3 * Math.random());
      for (let i = 0; i < rate * 0.05 && start + i < out.length; i++)
        out[start + i] +=
          push *
          Math.min(1, i / (rate * 0.002)) *
          Math.exp(-i / (rate * 0.012)) *
          (from[Math.floor(scrap + i * slow)] ?? 0);
    }
  return sound;
}
/** While they have him, they growl, and one or another barks. */
export function dogsHold(on: boolean) {
  // Also with the sound off, or he would hear them when he turned it on again.
  if (!on) {
    growling?.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
    growling = undefined;
    return;
  }
  if (!enabled || !growl) return;
  const now = ctx.currentTime;
  if (!growling) {
    heldAt = now;
    nextBark = Math.max(nextBark, now + 0.5);
    const voice = ctx.createBufferSource();
    growling = ctx.createGain();
    growling.gain.value = 0;
    growling.gain.setTargetAtTime(0.42, now + 0.5, 0.4);
    voice.buffer = growl!;
    voice.loop = true;
    voice.connect(growling);
    growling.connect(vol);
    voice.start();
    // Nobody is held for long. If he puts the phone down, they go quiet.
    voice.stop(now + 60);
  }
  if (now < nextBark || now > heldAt + 60) return;
  const dog = Math.floor(Math.random() * 4);
  one(dog, 0, 0.5);
  if (Math.random() < 0.6) one(dog, 0.42, 0.44);
  // Fewer as he stands there reading.
  nextBark = now + 0.9 + Math.random() * 1.2 + Math.min(3, (now - heldAt) / 6);
}

// The pigs, heard before they are seen. Nearer means louder and more of them.
let nextGrunt = 0;
export function pigsNearby(distance: number) {
  if (!enabled || ctx.currentTime < nextGrunt || distance > 30) return;
  const near = Math.exp(-distance / 9),
    t = ctx.currentTime + 0.01;
  nextGrunt = t + 0.12 + Math.random() * (0.35 + 1.6 * (1 - near));
  const o = ctx.createOscillator(),
    low = ctx.createBiquadFilter(),
    gain = ctx.createGain(),
    pitch = 62 + Math.random() * 55,
    long = 0.09 + Math.random() * 0.14;
  o.type = "sawtooth";
  o.frequency.setValueAtTime(pitch * 1.3, t);
  o.frequency.exponentialRampToValueAtTime(pitch, t + long);
  low.type = "lowpass";
  low.frequency.value = 300 + 500 * near;
  gain.gain.setValueAtTime(0.00001, t);
  gain.gain.linearRampToValueAtTime(0.012 + 0.05 * near, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.00001, t + long);
  o.connect(low);
  low.connect(gain);
  gain.connect(vol);
  o.start(t);
  o.stop(t + long + 0.02);
}

// Athena shows herself: a rising run of soft bell tones that rings out.
export function divine() {
  if (!enabled) return;
  const now = ctx.currentTime;
  [0, 4, 7, 12, 16].forEach((semitone, i) => {
    const t = now + 0.11 * i,
      pitch = 523.25 * 2 ** (semitone / 12);
    for (const [ratio, level] of [
      [1, 0.05],
      [2.01, 0.018],
      [3.99, 0.006],
    ]) {
      const bell = ctx.createOscillator(),
        gain = ctx.createGain();
      bell.type = "sine";
      bell.frequency.value = pitch * ratio;
      gain.gain.setValueAtTime(0.00001, t);
      gain.gain.linearRampToValueAtTime(level, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.00001, t + 1.9);
      bell.connect(gain);
      gain.connect(vol);
      bell.start(t);
      bell.stop(t + 2);
    }
  });
}

// A plucked string phrase follows the feast, independent of the action clock.
let nextNote = 0,
  beat = 0;
const melody = [0, 7, 12, 14, 15, 14, 12, 7, 5, 7, 10, 7, 5, 3, 2, 0];
export function lyre(playing: boolean, level = 1) {
  if (!playing || !enabled) {
    beat = 0;
    nextNote = 0;
    return;
  }
  const now = ctx.currentTime;
  if (now < nextNote) return;
  const pitch = 196 * 2 ** (melody[beat] / 12);
  nextNote = now + (beat % 4 === 3 ? 0.78 : 0.37);
  beat = (beat + 1) % melody.length;
  for (const harmonic of [1, 2, 3]) {
    const string = ctx.createOscillator(),
      envelope = ctx.createGain();
    string.frequency.value = pitch * harmonic;
    envelope.gain.setValueAtTime(0.00001, now);
    envelope.gain.linearRampToValueAtTime(
      (0.058 * level) / (harmonic * harmonic),
      now + 0.012,
    );
    envelope.gain.exponentialRampToValueAtTime(0.00001, now + 1.6 / harmonic);
    string.connect(envelope);
    envelope.connect(vol);
    string.start(now);
    string.stop(now + 1.7 / harmonic);
  }
}

// Brief inharmonic ringing when Eurycleia tips the bronze basin.
export function bronze() {
  if (!enabled) return;
  const now = ctx.currentTime;
  for (const [frequency, volume, decay] of [
    [398, 0.105, 1.17],
    [679, 0.055, 0.71],
    [1129, 0.028, 0.37],
    [1851, 0.015, 0.24],
  ]) {
    const ring = ctx.createOscillator(),
      amp = ctx.createGain();
    ring.frequency.value = frequency;
    amp.gain.setValueAtTime(0, now);
    amp.gain.linearRampToValueAtTime(volume, now + 0.009);
    amp.gain.exponentialRampToValueAtTime(0.00001, now + decay);
    ring.connect(amp);
    amp.connect(vol);
    ring.start(now);
    ring.stop(now + decay);
  }
}

export function thunder() {
  if (!enabled) return;
  const noise = ctx.createBuffer(
    1,
    Math.round(ctx.sampleRate * 2.25),
    ctx.sampleRate,
  );
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource(),
    low = ctx.createBiquadFilter(),
    gain = ctx.createGain(),
    t = ctx.currentTime;
  src.buffer = noise;
  low.type = "lowpass";
  low.frequency.setValueAtTime(540, t);
  low.frequency.exponentialRampToValueAtTime(114, t + 0.64);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(0.45, t + 0.046);
  gain.gain.linearRampToValueAtTime(0.16, t + 0.26);
  gain.gain.linearRampToValueAtTime(0.39, t + 0.5);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
  src.connect(low);
  low.connect(gain);
  gain.connect(vol);
  src.start();
}

// Interface cues. Short and quiet, made from the same plucked-string idea as the
// feast lyre, so a tap, a spoken line and a thought each sound like themselves.
const scale = [0, 2, 4, 7, 9, 12]; // pentatonic, in semitones above 330 Hz
let lastCue = 0;
function pluck(semitone: number, level: number, start = 0) {
  const t = ctx.currentTime + start,
    pitch = 330 * 2 ** (semitone / 12);
  for (const [harmonic, share] of [
    [1, 1],
    [2, 0.28],
  ]) {
    const string = ctx.createOscillator(),
      amp = ctx.createGain();
    string.type = harmonic === 1 ? "triangle" : "sine";
    string.frequency.value = pitch * harmonic;
    amp.gain.setValueAtTime(0.00001, t);
    amp.gain.linearRampToValueAtTime(level * share, t + 0.006);
    amp.gain.exponentialRampToValueAtTime(0.00001, t + 0.42 / harmonic);
    string.connect(amp);
    amp.connect(vol);
    string.start(t);
    string.stop(t + 0.45);
  }
}

// Any button: one soft note. Rapid taps are thinned so they never pile up.
export function tap() {
  if (!enabled || ctx.currentTime - lastCue < 0.05) return;
  lastCue = ctx.currentTime;
  pluck(scale[2], 0.035);
}

// The two answers use different notes of the same scale, so choosing plays a phrase.
export function choose(second: boolean) {
  if (!enabled) return;
  lastCue = ctx.currentTime;
  pluck(scale[second ? 4 : 3], 0.045);
}

// A spoken line: a low wooden tap, pitched by who is speaking. Athena is brighter.
export function speech(speaker: string) {
  if (!enabled) return;
  let seed = 0;
  for (const letter of speaker) seed = (seed * 31 + letter.charCodeAt(0)) % 97;
  const base = speaker.startsWith("Athena") ? 330 : 118 + (seed % 7) * 12,
    t = ctx.currentTime + 0.08,
    knock = ctx.createOscillator(),
    amp = ctx.createGain();
  knock.type = "sine";
  knock.frequency.setValueAtTime(base * 1.5, t);
  knock.frequency.exponentialRampToValueAtTime(base, t + 0.05);
  amp.gain.setValueAtTime(0.00001, t);
  amp.gain.linearRampToValueAtTime(0.07, t + 0.004);
  amp.gain.exponentialRampToValueAtTime(0.00001, t + 0.16);
  knock.connect(amp);
  amp.connect(vol);
  knock.start(t);
  knock.stop(t + 0.18);
}

// An inner thought: a quiet breath, like air across a reed, softer than speech.
export function thought() {
  if (!enabled) return;
  const length = Math.round(ctx.sampleRate * 0.9),
    noise = ctx.createBuffer(1, length, ctx.sampleRate),
    samples = noise.getChannelData(0);
  for (let i = 0; i < length; i++) samples[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource(),
    band = ctx.createBiquadFilter(),
    amp = ctx.createGain(),
    t = ctx.currentTime + 0.1;
  src.buffer = noise;
  band.type = "bandpass";
  band.frequency.setValueAtTime(700, t);
  band.frequency.linearRampToValueAtTime(980, t + 0.55);
  band.Q.value = 2.2;
  amp.gain.setValueAtTime(0.00001, t);
  amp.gain.linearRampToValueAtTime(0.09, t + 0.28);
  amp.gain.exponentialRampToValueAtTime(0.00001, t + 0.85);
  src.connect(band);
  band.connect(amp);
  amp.connect(vol);
  src.start(t);
}

// A warning: a little owl, twice, over the sound of the sea. It is Athena's bird,
// and it calls by day. Nothing else in the game sounds like it.
export function owl() {
  if (!enabled) return;
  for (const [wait, level] of [
    [0.05, 0.11],
    [0.8, 0.085],
  ]) {
    const t = ctx.currentTime + wait,
      long = 0.5;
    for (const [ratio, share] of [
      [1, 1],
      [2, 0.16],
      [3, 0.05],
    ]) {
      const voice = ctx.createOscillator(),
        amp = ctx.createGain();
      // Nearly level, then up at the end, as if it asked something.
      voice.frequency.setValueAtTime(930 * ratio, t);
      voice.frequency.linearRampToValueAtTime(1010 * ratio, t + long * 0.7);
      voice.frequency.exponentialRampToValueAtTime(1330 * ratio, t + long);
      amp.gain.setValueAtTime(0.00001, t);
      amp.gain.linearRampToValueAtTime(level * share * 0.7, t + 0.07);
      amp.gain.linearRampToValueAtTime(level * share, t + long * 0.75);
      amp.gain.exponentialRampToValueAtTime(0.00001, t + long + 0.09);
      voice.connect(amp);
      amp.connect(vol);
      voice.start(t);
      voice.stop(t + long + 0.12);
    }
  }
}

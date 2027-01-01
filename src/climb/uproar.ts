import { mixer } from "../sound";
import first from "../audio/laugh1.mp3?inline";
import second from "../audio/laugh2.mp3?inline";

// The men in the hall, as he hears them: their laughter, two recordings at once
// (licenses/Laughter.txt), and their murmur, which is the same laughter slowed and
// muffled. A blow is made here.
let of: BaseAudioContext | undefined,
  clips: AudioBuffer[] = [],
  hum: GainNode | undefined;
/** Gets the recordings ready. A new sound after he left the page needs them again. */
function desk() {
  const mix = mixer();
  if (!mix) return undefined;
  if (of !== mix.ctx) {
    const { ctx } = mix;
    of = ctx;
    clips = [];
    hum = undefined;
    Promise.all(
      [first, second].map((clip) =>
        fetch(clip)
          .then((file) => file.arrayBuffer())
          .then((bytes) => ctx.decodeAudioData(bytes)),
      ),
    )
      .then((sounds) => void (of === ctx && (clips = sounds)))
      .catch(() => {});
  }
  return mix;
}
/** Call this on the way in, so that the first laugh isn't late. */
export const nearby = () => void desk();

export function laugh(level: number, wait = 0) {
  const mix = desk();
  if (!mix) return;
  clips.forEach((clip, i) => {
    const voice = mix.ctx.createBufferSource(),
      gain = mix.ctx.createGain(),
      t = mix.ctx.currentTime + wait + i * 0.13;
    voice.buffer = clip;
    voice.playbackRate.value = i ? 0.9 : 0.96;
    gain.gain.setValueAtTime(level, t);
    gain.gain.setTargetAtTime(0, t + 2.2, 0.6);
    voice.connect(gain).connect(mix.out);
    voice.start(t);
    voice.stop(t + 4.6);
    laughing.push(gain);
  });
}
let laughing: GainNode[] = [];
/** All of them, at once. */
export function silence() {
  const mix = mixer();
  for (const gain of laughing) {
    gain.gain.cancelScheduledValues(0);
    if (mix) gain.gain.setTargetAtTime(0, mix.ctx.currentTime, 0.05);
  }
  laughing = [];
  murmur(0, 0.03);
}
/** How loud they are between laughs. Nothing at all ends it. */
export function murmur(level: number, quick = 0.12) {
  const mix = level || hum ? desk() : undefined;
  if (!mix || !clips.length) return;
  if (!hum) {
    const low = mix.ctx.createBiquadFilter();
    hum = mix.ctx.createGain();
    hum.gain.value = 0;
    low.frequency.value = 620;
    hum.connect(low).connect(mix.out);
    clips.forEach((clip, i) => {
      const voice = mix.ctx.createBufferSource(),
        gain = mix.ctx.createGain();
      voice.buffer = clip;
      voice.loop = true;
      voice.playbackRate.value = i ? 0.71 : 0.62;
      gain.gain.value = 0.8;
      voice.connect(gain).connect(hum!);
      voice.start();
    });
  }
  hum.gain.setTargetAtTime(level, mix.ctx.currentTime, quick);
}
/** Wood or a fist on a body, and then the floor. */
export function thud(force: number, wait = 0) {
  const mix = mixer();
  if (!mix) return;
  const { ctx, out } = mix,
    t = ctx.currentTime + wait,
    low = ctx.createOscillator(),
    body = ctx.createGain(),
    slap = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter(),
    skin = ctx.createGain(),
    noise = ctx.createBuffer(1, ctx.sampleRate * 0.14, ctx.sampleRate),
    data = noise.getChannelData(0);
  low.frequency.setValueAtTime(150 - force * 45, t);
  low.frequency.exponentialRampToValueAtTime(38, t + 0.16);
  body.gain.setValueAtTime(0.00001, 0);
  body.gain.setValueAtTime(0.9 * (0.35 + force * 0.65), t);
  body.gain.exponentialRampToValueAtTime(0.001, t + 0.2 + force * 0.16);
  for (let i = 0; i < data.length; i++)
    data[i] = (Math.random() * 2 - 1) * Math.exp((-i / data.length) * 7);
  slap.buffer = noise;
  filter.type = "bandpass";
  filter.frequency.value = 900 + force * 500;
  filter.Q.value = 0.6;
  skin.gain.value = 0.35 + force * 0.75;
  low.connect(body).connect(out);
  slap.connect(filter).connect(skin).connect(out);
  low.start(t);
  low.stop(t + 0.5);
  slap.start(t);
}

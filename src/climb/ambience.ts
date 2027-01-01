import { lyre, mixer, seaLevel } from "../sound";
import { clamp, sin } from "../world/art";
import { flagged, headland, home, overlook, pool, shore } from "./land";
import type { Spot } from "./land";

// What he hears depends on where he stands. Everything is made here from noise
// and a few tones, like the game's own surf, so there is nothing to download.

export type Heard = {
  him: Spot & { y: number };
  t: number;
  /** How far he moved this frame. */
  gone: number;
  still: number;
  indoors: boolean;
  hearth: Spot;
  /** The singer has stopped. */
  hushed?: boolean;
  goats: { x: number; z: number; startled: boolean }[];
};
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);

/** The sea's loudest, on the sand. */
export const SURF = 0.34;
/** How loud each lasting sound is where he stands, from 0 to 1. */
export function levels({ him, still, indoors, hearth, hushed }: Heard) {
  const inland = Math.max(0, shore(him.x, him.z)),
    edge = Math.exp(-inland / 7),
    high = clamp((him.y - 2) / 11),
    fire = Math.exp(-far(him, hearth) / 5),
    // Walls and roofs keep the wind off him in the town and in his own house.
    sheltered = him.z < -62 ? 0.25 : 1,
    lookout = far(him, overlook) < 3.4 && still > 0.8;
  return {
    // The hill shuts the surf out, but under the headland it breaks close by.
    sea:
      far(him, headland) < 3
        ? 0.55
        : // Up the hill it is gone, not just faint.
          clamp(
            1.04 * Math.exp(-0.1 * inland - 0.09 * Math.max(0, him.y)) - 0.04,
          ),
    // Gusts sound like surf from far off, so away from the edge the wind is
    // hardly there. Otherwise he seems to hear the sea wherever he goes.
    wind: indoors
      ? 0
      : high * (0.05 + 0.95 * edge) * (1 - 0.8 * fire) * sheltered,
    spring: indoors ? 0.25 : Math.exp(-far(him, pool) / 4.5),
    fire,
    // The wind brings the suitors' music down from the house.
    lyre: Math.max(
      lookout ? clamp((still - 0.8) / 3) : 0,
      // Up in the town it is never far off, and loud at the stable doors.
      him.z < -62 && !hushed ? clamp(1 - far(him, home) / 38) * 0.9 : 0,
    ),
  };
}

type Desk = { ctx: AudioContext; out: AudioNode };
let hill: GainNode | undefined;
/** The hill's own sounds, a little louder than the game's. */
function open(): Desk | undefined {
  const mix = mixer();
  if (!mix) return undefined;
  // A new sound after he left the page needs a new one of these.
  if (hill?.context !== mix.ctx) {
    hill = mix.ctx.createGain();
    hill.gain.value = 1.7;
    hill.connect(mix.out);
  }
  return { ctx: mix.ctx, out: hill! };
}
let noise: AudioBuffer | undefined;
function hiss({ ctx }: Desk) {
  if (!noise) {
    noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  const src = ctx.createBufferSource();
  src.buffer = noise;
  src.loop = true;
  return src;
}
/** One short burst of filtered noise: a footfall, a spark, a wingbeat. */
function burst(
  desk: Desk,
  type: BiquadFilterType,
  pitch: number,
  level: number,
  long: number,
  pan = 0,
  wait = 0,
) {
  const { ctx, out } = desk,
    t = ctx.currentTime + 0.01 + wait,
    src = hiss(desk),
    filter = ctx.createBiquadFilter(),
    gain = ctx.createGain(),
    place = ctx.createStereoPanner();
  filter.type = type;
  filter.frequency.value = pitch;
  gain.gain.setValueAtTime(0.00001, t);
  gain.gain.linearRampToValueAtTime(level, t + Math.min(0.012, long / 4));
  gain.gain.exponentialRampToValueAtTime(0.00001, t + long);
  place.pan.value = clamp(pan, -0.8, 0.8);
  src.connect(filter).connect(gain).connect(place).connect(out);
  src.start(t, Math.random() * 3);
  src.stop(t + long + 0.02);
}
/** A beaten bronze goat bell. Each goat has its own. */
function clank(
  { ctx, out }: Desk,
  pitch: number,
  level: number,
  pan: number,
  wait = 0,
) {
  const t = ctx.currentTime + 0.01 + wait,
    place = ctx.createStereoPanner();
  place.pan.value = clamp(pan, -0.8, 0.8);
  place.connect(out);
  for (const [ratio, share, long] of [
    [1, 1, 0.55],
    [1.52, 0.6, 0.34],
    [2.76, 0.35, 0.16],
    [4.1, 0.16, 0.07],
  ]) {
    const tone = ctx.createOscillator(),
      gain = ctx.createGain();
    tone.frequency.value = pitch * ratio;
    gain.gain.setValueAtTime(0.00001, t);
    gain.gain.linearRampToValueAtTime(level * share, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.00001, t + long);
    tone.connect(gain).connect(place);
    tone.start(t);
    tone.stop(t + long + 0.02);
  }
}

/** A flock going up. */
export function flutter(distance: number, across: number) {
  const desk = open();
  if (!desk || distance > 9) return;
  for (let i = 0; i < 16; i++)
    burst(
      desk,
      "bandpass",
      900 + 500 * Math.random(),
      0.05 * (1 - i / 18),
      0.05,
      across / 8 + i * 0.03,
      i * 0.055 + Math.random() * 0.02,
    );
}
/** Water poured into a bowl. */
export function pour() {
  const desk = open();
  if (!desk) return;
  const { ctx, out } = desk;
  burst(desk, "bandpass", 1500, 0.035, 1.1);
  for (let i = 0; i < 13; i++) {
    const t = ctx.currentTime + 0.05 + i * 0.075 + Math.random() * 0.03,
      drop = ctx.createOscillator(),
      gain = ctx.createGain(),
      // The note climbs as the bowl fills.
      pitch = 380 + i * 34 + Math.random() * 90;
    drop.frequency.setValueAtTime(pitch, t);
    drop.frequency.exponentialRampToValueAtTime(pitch * 1.7, t + 0.05);
    gain.gain.setValueAtTime(0.00001, t);
    gain.gain.linearRampToValueAtTime(0.03, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.00001, t + 0.07);
    drop.connect(gain).connect(out);
    drop.start(t);
    drop.stop(t + 0.09);
  }
}

export function ambience() {
  let wind: GainNode | undefined,
    whistle: BiquadFilterNode,
    spring: GainNode,
    fire: GainNode,
    walked = 0,
    foot = 1,
    spark = 0;
  const bells: number[] = [];
  function lasting(desk: Desk) {
    const layer = (type: BiquadFilterType, pitch: number, q: number) => {
      const filter = desk.ctx.createBiquadFilter(),
        gain = desk.ctx.createGain(),
        src = hiss(desk);
      filter.type = type;
      filter.frequency.value = pitch;
      filter.Q.value = q;
      gain.gain.value = 0;
      src.connect(filter).connect(gain).connect(desk.out);
      src.start(0, Math.random() * 3);
      return { filter, gain };
    };
    const air = layer("bandpass", 480, 1.1);
    wind = air.gain;
    whistle = air.filter;
    spring = layer("bandpass", 1900, 0.7).gain;
    fire = layer("lowpass", 230, 0.4).gain;
  }
  return (heard: Heard) => {
    const desk = open();
    if (!desk) return;
    if (wind?.context !== desk.ctx) {
      lasting(desk);
      bells.length = spark = 0;
    }
    const { him, t, gone, goats, hearth } = heard,
      now = desk.ctx.currentTime,
      at = levels(heard),
      ease = (gain: GainNode, to: number) =>
        gain.gain.setTargetAtTime(to, now, 0.35);
    // Gusts, never two the same length.
    const gust = 0.55 + 0.3 * sin(t * 0.41) + 0.15 * sin(t * 1.13 + 2);
    ease(wind!, 0.3 * at.wind * gust);
    whistle.frequency.setTargetAtTime(380 + 330 * gust, now, 0.5);
    ease(spring, 0.075 * at.spring * (0.9 + 0.1 * sin(t * 7)));
    ease(fire, 0.16 * at.fire);
    seaLevel(SURF * at.sea);
    lyre(at.lyre > 0, 0.22 * at.lyre);
    if (at.fire > 0.12 && now > spark) {
      spark = now + 0.05 + Math.random() ** 2 * 0.7;
      burst(
        desk,
        "highpass",
        1700 + 2200 * Math.random(),
        0.11 * at.fire * (0.3 + Math.random()),
        0.018 + 0.03 * Math.random(),
        (hearth.x - him.x) / 8,
      );
    }
    goats.forEach((g, i) => {
      bells[i] ??= now + Math.random() * 2;
      if (now < bells[i]) return;
      bells[i] = now + (g.startled ? 0.16 : 0.9 + 3.2 * Math.random());
      const d = far(g, him);
      if (d > 26) return;
      const level = 0.05 * Math.exp(-d / 7.5),
        pitch = [610, 742, 548, 830, 676][i % 5],
        side = (g.x - him.x) / 8;
      clank(desk, pitch, level, side);
      if (Math.random() < 0.5)
        clank(desk, pitch * 1.01, level * 0.6, side, 0.13);
    });
    // Sand hisses, earth thuds, stone clicks.
    walked += gone;
    if (walked > 0.86) {
      walked = 0;
      foot = -foot;
      const loud = 0.8 + 0.4 * Math.random();
      if (him.y < 0.7 && shore(him.x, him.z) < 8)
        burst(desk, "bandpass", 1300, 0.03 * loud, 0.13, foot * 0.1);
      else if (heard.indoors || flagged(him.x, him.z)) {
        burst(desk, "lowpass", 420, 0.13 * loud, 0.07, foot * 0.1);
        burst(desk, "bandpass", 2300, 0.035 * loud, 0.03, foot * 0.1);
      } else burst(desk, "lowpass", 300, 0.16 * loud, 0.09, foot * 0.1);
    }
  };
}

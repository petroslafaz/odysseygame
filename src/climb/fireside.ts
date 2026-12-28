import { human } from "../people/actors";
import { bake, ball, box, cyl, group, scene, sin, cos } from "../world/art";
import { pot } from "../world/scenery";
import { doorAt, old } from "./court";
import { dressed, step, walker } from "./farmday";
import { flame } from "./lantern";
import { ground, movable, type Spot } from "./land";

// The hall once the men have gone home (issue #136): a fire in a bronze pan, as
// the maids carry in for light (Od. 18), a seat each for Penelope and her guest
// (Od. 19), and Melantho with the cups. Where each stands is invented. By day
// none of it is there, and by night none of the people of court.ts are.
export const fireAt = old(33.4, -56.9),
  hisSeat = old(35.15, -58.4),
  herSeat = old(31.65, -58.4),
  /** Where he waits for her. */
  waitsAt = old(33.2, -54.6);
const stairAt = old(28.9, -60),
  cupsAt = old(34.3, -60.35),
  behindCups = old(34.3, -61.05);

export type Evening = {
  dusk: boolean;
  speaker: string;
  /** She has started down to the fire. */
  comes: boolean;
  /** Melantho has gone, with what she heard or because she was sent. */
  gone: boolean;
  weeps: boolean;
};

export function fireside() {
  const set = group(scene),
    high = ground(fireAt.x, fireAt.z);
  const wood = "#693428",
    gold = "#ffba43",
    fleece = "#ffedbc";
  // The fire.
  cyl(set, wood, fireAt.x, high + 0.16, fireAt.z, 0.5, 0.6, 0.32, 14);
  cyl(set, gold, fireAt.x, high + 0.36, fireAt.z, 0.72, 0.5, 0.14, 14);
  for (let i = 0; i < 4; i++)
    box(set, wood, fireAt.x, high + 0.46, fireAt.z, 0.9, 0.12, 0.13, i * 0.8);
  // A chair with a back and a fleece for her, and a stool with one for him.
  for (const [seat, back] of [
    [herSeat, true],
    [hisSeat, false],
  ] as const) {
    const y = ground(seat.x, seat.z);
    box(set, wood, seat.x, y + 0.4, seat.z, 0.8, 0.1, 0.78);
    for (const x of [-0.33, 0.33])
      for (const z of [-0.3, 0.3])
        box(set, wood, seat.x + x, y + 0.18, seat.z + z, 0.09, 0.36, 0.09);
    for (let i = 0; i < 9; i++)
      ball(
        set,
        fleece,
        seat.x + 0.26 * ((i % 3) - 1),
        y + 0.46,
        seat.z + 0.26 * (Math.floor(i / 3) - 1),
        0.19,
        0.08,
        0.19,
      );
    if (!back) continue;
    box(set, wood, seat.x - 0.42, y + 0.85, seat.z, 0.1, 0.95, 0.78);
    box(set, gold, seat.x - 0.42, y + 1.34, seat.z, 0.13, 0.1, 0.86);
  }
  // The cups the men have left, on a low table by the wall.
  const low = ground(cupsAt.x, cupsAt.z);
  box(set, wood, cupsAt.x, low + 0.55, cupsAt.z, 1.5, 0.1, 0.6);
  for (const x of [-0.6, 0.6])
    box(set, wood, cupsAt.x + x, low + 0.26, cupsAt.z, 0.1, 0.52, 0.45);
  for (let i = 0; i < 5; i++)
    cyl(
      set,
      gold,
      cupsAt.x - 0.52 + i * 0.26,
      low + 0.7,
      cupsAt.z + 0.12 * (i % 2 ? 1 : -1),
      0.1,
      0.06,
      0.18,
      8,
    );
  bake(set, undefined, false);
  const flames = Array.from({ length: 6 }, (_, i) => {
    const one = group(
      scene,
      fireAt.x + 0.26 * sin(i * 1.9),
      high + 0.5,
      fireAt.z + 0.26 * cos(i * 1.9),
    );
    ball(one, "#fb6025", 0, 0.2, 0, 0.19, 0.36, 0.19, i, true);
    ball(one, "#ffdf68", 0, 0.12, 0.06, 0.14, 0.24, 0.16, i, true);
    bake(one, undefined, false);
    return one;
  });
  const glow = flame("#ff8838", 11, 1.3);
  glow.position.set(fireAt.x, high + 1.5, fireAt.z);
  // He goes round them once they are there, and through the place by day.
  const blocks = [
    [fireAt, 0.8],
    [herSeat, 0.5],
    [cupsAt, 0.8],
  ].map(([at, r]) => {
    const { x, z } = at as Spot,
      put = movable(x, z, -0.25);
    return (there: boolean) => put(x, z, there ? (r as number) : -0.25);
  });

  const queen = human("queen"),
    melantho = human("maid");
  // The same dress as when she poured the wine.
  dressed(melantho, "#ba5727", "#97295e");
  const pitcher = group(melantho.root, 0.24, 0.95, 0.42);
  pot(pitcher, 0, 0, 0, 0.42);
  bake(pitcher, undefined, false);
  for (const who of [queen, melantho])
    who.root.traverse((part) => (part.castShadow = false));
  const stand = (who: typeof queen, at: Spot) =>
    who.root.position.set(at.x, ground(at.x, at.z), at.z);
  stand(queen, stairAt);
  stand(melantho, behindCups);
  queen.root.rotation.y = 0.9;
  const comesDown = walker(queen),
    goesOut = walker(melantho);
  const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
  const besideHerSeat = { x: herSeat.x, z: herSeat.z + 0.95 };
  let there = false,
    out = false,
    sits = false,
    since = 0;

  return {
    queen: queen.root.position,
    queenHead: queen.head,
    melantho: melantho.root.position,
    /** She has sat down by the fire. */
    seated: () => sits,
    /** Melantho is in the hall. */
    listens: () => there && !out,
    /** The page has opened on an evening that had got this far. */
    already(w: Evening) {
      if (w.comes) {
        stand(queen, herSeat);
        sits = true;
      }
      out = w.gone;
    },
    update(t: number, dt: number, him: Spot, w: Evening) {
      if (there !== w.dusk) {
        there = w.dusk;
        for (const block of blocks) block(there);
      }
      set.visible = queen.root.visible = there;
      melantho.root.visible = there && !out;
      for (const one of flames) one.visible = there;
      glow.intensity = there ? 11 + 1.3 * sin(t * 11) + 0.7 * sin(t * 17) : 0;
      if (!there) return;
      flames.forEach((one, i) => {
        one.scale.y = 1.1 + 0.35 * sin(i + t * 8);
        one.rotation.z = 0.22 * cos(t * 6 + i * 2);
      });

      // ── Penelope waits by the stair until she has heard enough.
      if (w.comes && !sits) {
        const gone = comesDown(besideHerSeat, dt, him, 1.7);
        queen.pose(t, gone, dt, w.speaker === "Penelope");
        if (far(queen.root.position, besideHerSeat) < 0.12) sits = true;
      } else if (sits) {
        step(queen, herSeat, dt, him, 1.5);
        queen.pose(t, 0, dt, w.speaker === "Penelope", false, true);
        queen.root.position.y = ground(herSeat.x, herSeat.z) + 0.34;
        if (w.weeps) {
          queen.head.rotation.x = 0.5 + 0.03 * sin(t * 5);
          queen.arm.rotation.x = -1.9;
        }
      } else queen.pose(t, 0, dt, w.speaker === "Penelope");

      // ── Melantho clears the cups, and stops when there is something to hear.
      if (out) return;
      if (w.gone) {
        const gone = goesOut(doorAt, dt, doorAt, 2.6);
        melantho.pose(t, gone, dt);
        if (far(melantho.root.position, doorAt) < 0.4) out = true;
        return;
      }
      since = sits && far(him, hisSeat) < 0.6 ? since + dt : 0;
      const listens = since > 1.5;
      step(melantho, behindCups, dt, listens || w.speaker ? him : cupsAt);
      melantho.pose(t, 0, dt, w.speaker === "Melantho");
      if (!listens) melantho.arm.rotation.x = -0.9 + 0.25 * sin(t * 2.4);
    },
  };
}

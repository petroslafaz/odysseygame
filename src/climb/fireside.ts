import { human } from "../people/actors";
import { bake, ball, box, cyl, group, scene, sin, cos } from "../world/art";
import { pot } from "../world/scenery";
import { doorAt, old } from "./court";
import { dressed, step, walker } from "./farmday";
import { flame } from "./lantern";
import { ground, movable, solid, type Spot } from "./land";
import { downAt, onStair, stairLong } from "./upstairs";

// The hall once the men have gone home (issue #136): a fire in a bronze pan, as
// the maids carry in for light (Od. 18), a seat each for Penelope and her guest
// (Od. 19), Melantho with the cups, and Eurycleia with the basin she washes his
// feet in (issue #138). Where each stands is invented. By day
// only her chair is there, and by night none of the people of court.ts are.
export const fireAt = old(33.4, -56.9),
  hisSeat = old(35.15, -58.4),
  herSeat = old(31.65, -58.4),
  /** Where he waits for her. */
  waitsAt = old(33.2, -54.6);
const cupsAt = old(34.3, -60.35),
  behindCups = old(34.3, -61.05);
const from = (at: Spot, x: number, z: number) => ({ x: at.x + x, z: at.z + z });
/** With his back to the fire. */
export const darkness = from(hisSeat, 1.8, 1.1);
// Where the nurse kneels and her basin stands, in the light and once he has turned.
// She is nearer to us than he is, so that neither of them hides the other.
const washing = [
  { nurse: from(hisSeat, 0.2, 1.8), basin: from(hisSeat, -0.72, 0.95) },
  { nurse: from(hisSeat, 1.55, 1.6), basin: from(hisSeat, 0.42, 1.3) },
];

export type Evening = {
  dusk: boolean;
  speaker: string;
  /** She has started down to the fire. */
  comes: boolean;
  /** Melantho has gone, with what she heard or because she was sent. */
  gone: boolean;
  weeps: boolean;
  /** Eurycleia has been called, and has not gone for more water yet. */
  called: boolean;
  /** She is washing his feet. */
  washes: boolean;
  /** He has turned from the fire. */
  turned: boolean;
  spilled: boolean;
  /** His hand is over her mouth. */
  held: boolean;
  /** She tells Penelope. */
  tells: boolean;
  /** By day she comes down to the men once, and goes back up. */
  visits: "" | "down" | "up";
};

export function fireside() {
  const all = group(scene),
    set = all,
    high = ground(fireAt.x, fireAt.z);
  const wood = "#693428",
    gold = "#ffba43",
    fleece = "#ffedbc";
  // The fire.
  cyl(set, wood, fireAt.x, high + 0.16, fireAt.z, 0.5, 0.6, 0.32, 14);
  cyl(set, gold, fireAt.x, high + 0.36, fireAt.z, 0.72, 0.5, 0.14, 14);
  for (let i = 0; i < 4; i++)
    box(set, wood, fireAt.x, high + 0.46, fireAt.z, 0.9, 0.12, 0.13, i * 0.8);
  // A chair with a back and a fleece for her, and a stool with one for him. Hers
  // stands there all day, at the foot of her stair.
  const hers = group(scene);
  solid(herSeat.x, herSeat.z, 0.5);
  for (const [seat, back] of [
    [herSeat, true],
    [hisSeat, false],
  ] as const) {
    const y = ground(seat.x, seat.z),
      set = back ? hers : all;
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
  bake(hers, undefined, false);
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
    [cupsAt, 0.8],
  ].map(([at, r]) => {
    const { x, z } = at as Spot,
      put = movable(x, z, -0.25);
    return (there: boolean) => put(x, z, there ? (r as number) : -0.25);
  });

  // The basin, and the water once it is on the floor.
  const basin = group(scene);
  cyl(basin, "#be682c", 0, 0.12, 0, 0.36, 0.22, 0.24, 14);
  cyl(basin, gold, 0, 0.24, 0, 0.38, 0.38, 0.05, 14);
  cyl(basin, "#87e4ee", 0, 0.27, 0, 0.33, 0.33, 0.012, 14);
  bake(basin, undefined, false);
  const puddle = group(scene);
  for (let i = 0; i < 9; i++)
    ball(
      puddle,
      "#61b6c9",
      0.42 * sin(i * 2.4) * (i / 9),
      0.01,
      0.42 * cos(i * 2.4) * (i / 9),
      0.34,
      0.02,
      0.26,
    );
  bake(puddle, undefined, false);

  const queen = human("queen"),
    melantho = human("maid"),
    nurse = human("nurse");
  // The same dress as when she poured the wine.
  dressed(melantho, "#ba5727", "#97295e");
  // Green, or she is lost against his blue cloak.
  dressed(nurse, "#477d86", "#8fae4a");
  dressed(nurse, "#234658", "#4c6b2c");
  const pitcher = group(melantho.root, 0.24, 0.95, 0.42);
  pot(pitcher, 0, 0, 0, 0.42);
  bake(pitcher, undefined, false);
  for (const who of [queen, melantho, nurse])
    who.root.traverse((part) => (part.castShadow = false));
  const stand = (who: typeof queen, at: Spot) =>
    who.root.position.set(at.x, ground(at.x, at.z), at.z);
  stand(melantho, behindCups);
  stand(nurse, doorAt);
  const comesDown = walker(queen),
    goesOut = walker(melantho),
    fetches = walker(nurse);
  const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
  const besideHerSeat = { x: herSeat.x, z: herSeat.z + 0.95 };
  let there = false,
    out = false,
    sits = false,
    since = 0,
    /** How far down the stair she is. */
    down = 0,
    /** She has come with the basin, and knelt. */
    kneels = false,
    tipped = 0;

  return {
    queen: queen.root.position,
    queenHead: queen.head,
    queenHere: () => queen.root.visible,
    melantho: melantho.root.position,
    nurse: nurse.root.position,
    /** Eurycleia is there with the water. */
    kneeling: () => kneels,
    /** She is in the hall. */
    nurseHere: () => nurse.root.visible,
    /** She is with him at once, for a page that opens as she washes his feet. */
    kneel() {
      if (!kneels) stand(nurse, washing[0].nurse);
      kneels = true;
    },
    /** She has sat down by the fire. */
    seated: () => sits,
    /** Melantho is in the hall. */
    listens: () => there && !out,
    /** The page has opened on an evening that had got this far. */
    already(w: Evening) {
      if (w.comes) {
        down = stairLong;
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
      set.visible = there;
      // ── On the stair, by day for the men and at dusk for him.
      const downward = w.visits === "down" || (there && w.comes),
        was = down;
      down = Math.max(0, Math.min(stairLong, down + (downward ? 1 : -1) * dt * (there ? 2.2 : 1.9)));
      queen.root.visible = there ? down > 0 || sits : down > 0.05;
      if (queen.root.visible && !sits && (down < stairLong || !there)) {
        const at = onStair(down);
        queen.root.position.set(at.x, at.y, at.z);
        const turn = !downward
            ? at.turn + Math.PI
            : down < stairLong
              ? at.turn
              : // To all of them, not to him.
                0.5,
          a = turn - queen.root.rotation.y;
        queen.root.rotation.y += Math.atan2(sin(a), cos(a)) * (1 - Math.exp(-dt * 7));
        queen.pose(t, Math.abs(down - was), dt, w.speaker === "Penelope");
      }
      melantho.root.visible = there && !out;
      const away = far(nurse.root.position, doorAt) < 0.4;
      nurse.root.visible = there && (w.called || !away);
      basin.visible = there && (w.called || w.spilled);
      puddle.visible = there && w.spilled;
      for (const one of flames) one.visible = there;
      glow.intensity = there ? 11 + 1.3 * sin(t * 11) + 0.7 * sin(t * 17) : 0;
      if (!there) return;
      flames.forEach((one, i) => {
        one.scale.y = 1.1 + 0.35 * sin(i + t * 8);
        one.rotation.z = 0.22 * cos(t * 6 + i * 2);
      });

      // ── Penelope stays in her room until she has heard enough.
      if (w.comes && !sits && down >= stairLong) {
        const gone = comesDown(besideHerSeat, dt, him, 1.7);
        queen.pose(t, gone, dt, w.speaker === "Penelope");
        if (far(queen.root.position, besideHerSeat) < 0.12) sits = true;
      } else if (sits) {
        // While the nurse is at his feet she looks into the fire, unless she speaks.
        const minds = !w.washes || w.tells || w.speaker === "Penelope";
        step(queen, herSeat, dt, minds ? him : fireAt, 1.5);
        queen.pose(t, 0, dt, w.speaker === "Penelope", false, true);
        queen.root.position.y = ground(herSeat.x, herSeat.z) + 0.34;
        if (w.weeps) {
          queen.head.rotation.x = 0.5 + 0.03 * sin(t * 5);
          queen.arm.rotation.x = -1.9;
        }
      }

      // ── Eurycleia comes with the basin, kneels, and goes for more water.
      const place = washing[w.turned ? 1 : 0],
        talks = w.speaker === "Eurycleia";
      if (w.called && !kneels) {
        nurse.pose(t, fetches(place.nurse, dt, him, 2.4), dt);
        nurse.arm.rotation.x = -1.1;
        const a = nurse.root.rotation.y,
          p = nurse.root.position;
        basin.position.set(p.x + 0.5 * sin(a), p.y + 0.85, p.z + 0.5 * cos(a));
        if (far(p, place.nurse) < 0.12) kneels = true;
      } else if (w.called) {
        const gone = step(nurse, place.nurse, dt, w.tells ? herSeat : him, 1.6);
        nurse.pose(t, gone, dt, talks, false, !w.tells);
        if (!w.tells) {
          nurse.head.rotation.x = w.held || talks ? -0.16 : 0.44;
          if (!talks) nurse.arm.rotation.x = -1.1 + 0.12 * sin(t * 2.2);
        }
        const close = 1 - Math.exp(-dt * 7),
          floor = ground(place.basin.x, place.basin.z);
        basin.position.x += (place.basin.x - basin.position.x) * close;
        basin.position.z += (place.basin.z - basin.position.z) * close;
        basin.position.y += (floor + 0.02 - basin.position.y) * close;
      } else if (nurse.root.visible)
        nurse.pose(t, fetches(doorAt, dt, doorAt, 2), dt);
      tipped = w.spilled ? Math.min(1, tipped + dt * 2.2) : 0;
      basin.rotation.z = -1.75 * tipped;
      if (w.spilled) {
        const { x, z } = place.basin,
          floor = ground(x, z);
        basin.position.set(x, floor + 0.02 + 0.3 * sin(tipped * 1.9), z);
        puddle.position.set(x, floor + 0.02, z);
        puddle.scale.setScalar(0.2 + 1.1 * tipped);
      }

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

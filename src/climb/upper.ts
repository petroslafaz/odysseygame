import * as T from "three";
import { human } from "../people/actors";
import { dog } from "../people/hounds";
import {
  bake,
  ball,
  box,
  cos,
  cyl,
  group,
  land,
  randomSequence,
  scene,
  sin,
  stick,
} from "../world/art";
import { rocks, top } from "../world/island";
import { goat } from "../world/square";
import { silverOlive } from "./silver";
import { pot } from "../world/scenery";
import {
  argosAt,
  courtGate,
  ground,
  grows,
  home,
  lanewayHouses,
  solid,
  townGate,
  townLane,
  townSquare,
  wall,
  type Spot,
} from "./land";
import { bush } from "./wayside";
import { dry, house } from "./town";

// The town above the wall and the way up to the palace (issue #71): a lane
// with a small square on it, a weaver and a baker at their work, a boy with
// two goats, and the stable doors by the court gate where an old hound lies.
// All of it is invented but the dog (Od. 17). Nothing here says what the town
// has heard. The people do.
// Its own dice, so that drawing the town changes nothing drawn after it.
const luck = randomSequence(1771),
  choose = <A>(from: A[]) => from[Math.floor(luck(0, from.length))];
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
const wood = "#8a4f2e",
  dark = "#6b3a24";

/** Where a point in a house's own frame is, out in the world. */
const placed = (
  h: { x: number; z: number; turn: number; size: number },
  a: number,
  b: number,
) => ({
  x: h.x + (a * cos(h.turn) + b * sin(h.turn)) * h.size,
  z: h.z + (-a * sin(h.turn) + b * cos(h.turn)) * h.size,
});
const turnTo = (from: number, to: number, k: number) => {
  const a = to - from;
  return from + Math.atan2(sin(a), cos(a)) * Math.min(1, k);
};
const towards = (a: Spot, b: Spot) => Math.atan2(b.x - a.x, b.z - a.z);

/** Where the two at their work stand, and the boy and his goats. */
export const weaverAt = { x: 0, z: 0 },
  bakerAt = { x: townSquare.x + 2.9, z: townSquare.z - 1.2 },
  boyAt = { x: 31.8, z: -69.4 };

export function upperTown() {
  // ───────── The town's houses, and one door that can be shut
  const built = lanewayHouses.map((h, n) => house(h, n + 3));
  const weaverHouse = 2,
    wh = lanewayHouses[weaverHouse],
    { door } = built[weaverHouse];
  // The shutter is its own piece, so that it can swing.
  const hinge = placed(wh, door - 0.55, 1.3),
    shutter = group(scene, hinge.x, ground(wh.x, wh.z) + 0.72 * wh.size, hinge.z);
  shutter.scale.setScalar(wh.size);
  box(shutter, "#82442a", 0.55, 0, 0, 1.1, 1.5, 0.09);
  for (let i = 0; i < 4; i++) box(shutter, "#9b522a", 0.15 + i * 0.28, 0, 0.06, 0.1, 1.46, 0.04);
  bake(shutter, undefined, false);
  // The weaver sits at her loom beside that door, in the lane's light.
  const loomAt = placed(wh, door > 0 ? -1.15 : 1.15, 2.6);
  Object.assign(weaverAt, loomAt);
  const loom = group(land, loomAt.x, ground(loomAt.x, loomAt.z), loomAt.z, wh.turn);
  loom.scale.setScalar(wh.size);
  for (const s of [-1, 1]) stick(loom, wood, [s * 0.62, 0, 0], [s * 0.6, 1.7, 0], 0.07, 0.06);
  stick(loom, dark, [-0.65, 1.62, 0], [0.65, 1.62, 0], 0.07);
  for (let i = 0; i < 11; i++) {
    const x = -0.5 + i * 0.1;
    stick(loom, "#f6ead0", [x, 1.58, 0], [x, 0.62 + 0.06 * (i % 3), 0], 0.012);
    ball(loom, choose(rocks), x, 0.58 + 0.06 * (i % 3), 0, 0.045, 0.06, 0.045);
  }
  // What she has woven so far, a band of it, and the stool she sits on.
  box(loom, "#b5472d", 0, 0.98, 0, 1.0, 0.34, 0.03);
  box(loom, "#e9c46a", 0, 0.82, 0, 1.0, 0.07, 0.03);
  cyl(loom, wood, 0, 0.2, 0.9, 0.2, 0.22, 0.4, 8);
  bake(loom, undefined, false);
  solid(loomAt.x, loomAt.z, 0.9);

  // ───────── The square: an old olive, and the baker's oven
  const sq = townSquare;
  silverOlive(sq.x - 1.6, ground(sq.x - 1.6, sq.z - 3.9), sq.z - 3.9, 1.35);
  grows(sq.x - 1.6, sq.z - 3.9, 1.9, 0.45);
  const oven = group(land, bakerAt.x + 1.2, ground(bakerAt.x + 1.2, bakerAt.z - 0.8), bakerAt.z - 0.8, 2.6);
  ball(oven, "#e8c78b", 0, 0.5, 0, 0.78, 0.62, 0.78);
  ball(oven, "#d6b072", 0.04, 0.38, 0.12, 0.62, 0.5, 0.6);
  box(oven, "#2a1a18", 0, 0.38, 0.74, 0.48, 0.38, 0.12);
  for (let i = 0; i < 7; i++)
    ball(oven, choose(rocks), 0.92 * cos(i * 0.9 + 1) , 0.08, 0.9 * sin(i * 0.9 + 1), 0.22, 0.14, 0.2, i);
  for (let i = 0; i < 6; i++)
    stick(oven, dark, [-1.5 + 0.1 * i, 0.15 + 0.1 * (i % 2), 0.2 + 0.05 * i], [-0.8 + 0.1 * i, 0.14, -0.35 + 0.18 * (i % 3)], 0.08, 0.07);
  bake(oven);
  solid(bakerAt.x + 1.2, bakerAt.z - 0.8, 0.95);
  // Her board, with loaves on it, and a cloth to put over them.
  const board = group(scene, bakerAt.x - 0.8, ground(bakerAt.x - 0.8, bakerAt.z + 0.2), bakerAt.z + 0.2, 0.4);
  box(board, wood, 0, 0.62, 0, 1.25, 0.07, 0.62);
  for (const s of [-1, 1]) box(board, dark, s * 0.5, 0.3, 0, 0.08, 0.62, 0.5);
  const loaves = [-0.4, -0.05, 0.3].map((x, i) => {
    const l = group(board, x, 0.72, i % 2 ? 0.08 : -0.06);
    ball(l, i % 2 ? "#c98a3a" : "#d99a48", 0, 0.05, 0, 0.17, 0.09, 0.13, i);
    return l;
  });
  const cloth = group(board, 0, 0.7, 0);
  box(cloth, "#efe3c8", 0, 0.08, 0, 1.05, 0.14, 0.52);
  bake(board, undefined, false);
  cloth.visible = false;
  solid(bakerAt.x - 0.8, bakerAt.z + 0.2, 0.7);

  // ───────── A few more living things: plants against the walls and a tree or two
  for (const [dx, dz, s] of [
    [-5.4, -3.8, 0.8],
    [3.8, 3.3, 0.7],
    [-1.6, 5.2, 0.6],
    [6.8, -3.9, 0.75],
  ])
    bush(sq.x + dx, ground(sq.x + dx, sq.z + dz), sq.z + dz, s, dx);
  silverOlive(38.8, ground(38.8, -73.6), -73.6, 1.05);
  grows(38.8, -73.6, 1.5, 0.4);
  silverOlive(27.4, ground(27.4, -84.6), -84.6, 1.2);
  grows(27.4, -84.6, 1.6, 0.4);
  for (const [x, z, s] of [
    [35.2, -66.2, 0.6],
    [41, -68, 0.6],
    [31.4, -86.4, 0.7],
    [23.2, -83, 0.7],
    [36.4, -85.2, 0.6],
  ])
    bush(x, ground(x, z), z, s, x);
  // The wall goes on north of the gate, so that the town has an edge.
  dry({ x: townGate.x + 0.2, z: townGate.z - 10 }, { x: 43.9, z: -88 }, 1.3, luck);

  // ───────── The stable and the heap in front of its doors
  const stable = { x: 20.9, z: -76.4, turn: 0, size: 1.22 },
    stableHouse = house(stable, 4);
  const g = stableHouse.g;
  // Wide doors, one ajar, in place of the house's small one.
  box(g, "#2a1b19", 0.0, 0.86, 1.25, 1.9, 1.72, 0.1);
  box(g, "#8a4f2e", -0.98, 0.86, 1.33, 0.08, 1.72, 0.07);
  box(g, "#8a4f2e", 0.98, 0.86, 1.33, 0.08, 1.72, 0.07);
  const leaf = group(g, 0.95, 0.86, 1.3);
  leaf.rotation.y = -1.15;
  box(leaf, "#8d5330", -0.45, 0, 0, 0.9, 1.7, 0.07);
  for (let i = 0; i < 4; i++) box(leaf, "#a35d2f", -0.2 - i * 0.2, 0, 0.05, 0.07, 1.66, 0.04);
  for (let i = 0; i < 5; i++)
    ball(g, i % 2 ? "#d9b95a" : "#c4a04a", -2.2 + i * 0.15, 0.1 + 0.05 * (i % 3), 0.9 + 0.1 * (i % 2), 0.32, 0.18, 0.28, i);
  // The heap, laid by whoever mucks out the stalls, with straw in it.
  const heap = placed(stable, 0.9, 2.55);
  Object.assign(heap, { x: argosAt.x, z: argosAt.z });
  const hy = ground(heap.x, heap.z),
    mound = group(land, heap.x, hy, heap.z);
  for (let i = 0; i < 9; i++) {
    const a = i * 0.7,
      r = i ? 0.55 + 0.25 * (i % 3) : 0;
    ball(mound, i % 3 ? "#6f5133" : "#7e6039", r * cos(a), 0.1 + 0.06 * (i % 3), r * sin(a), 0.7 - i * 0.03, 0.26, 0.6 - i * 0.02, i);
  }
  for (let i = 0; i < 9; i++)
    stick(mound, "#d9b95a", [0.8 * cos(i * 0.9), 0.2, 0.7 * sin(i * 0.9)], [0.8 * cos(i * 0.9) + 0.3, 0.32 + 0.05 * (i % 3), 0.7 * sin(i * 0.9) + 0.2], 0.03, 0.02);
  bake(mound);

  // ───────── The palace: what is walled off, and the gate
  // The court and the house stand behind their wall. Nobody walks in there yet.
  wall(home.x - 11.8, home.z - 9.5, home.x + 11.3, home.z + 6.0);
  const gx = courtGate.x,
    gz = courtGate.z,
    gy = ground(gx, gz + 0.5);
  for (const s of [-1, 1]) {
    // A leaf of the great gate, swung back against the wall.
    const leafGroup = group(land, gx + s * 1.5, gy, gz + 0.35, s * 0.18);
    box(leafGroup, "#5d3320", s * -0.55, 1.22, 0, 1.3, 2.4, 0.16);
    for (let i = 0; i < 4; i++) box(leafGroup, "#c9a24a", s * -0.55, 0.5 + i * 0.55, 0.1, 1.24, 0.07, 0.05);
    bake(leafGroup);
  }
  // Two jars of oil by the gate, and a lamp bracket with nothing lit in it.
  pot(land, gx - 2.6, gy - 0.1, gz + 1.4, 1);
  pot(land, gx + 2.8, gy - 0.1, gz + 1.2, 0.9);

  // ───────── The boy and his goats, on a patch of grass above the lane
  const boy = human("hand"),
    boyHere = { ...boyAt };
  boy.root.scale.multiplyScalar(0.7);
  boy.root.traverse((part) => (part.castShadow = false));
  const flock = [1, 2].map((kind, i) => {
    const before = scene.children.length,
      pose = goat(kind),
      parts = scene.children.slice(before),
      holder = group(scene);
    holder.add(...parts);
    return {
      at: { x: boyAt.x + 1.5 + i * 1.3, z: boyAt.z + 0.8 - i * 1.1 },
      turn: i * 2.1 + 0.5,
      pose,
      parts,
      holder,
    };
  });

  // ───────── The two at their work
  const weaver = human("weaver"),
    baker = human("baker");
  for (const who of [weaver, baker]) who.root.traverse((part) => (part.castShadow = false));
  const bread = group(baker.root, -0.28, 1.2, 0.62);
  ball(bread, "#d99a48", 0, 0, 0, 0.17, 0.09, 0.13);
  bake(bread, undefined, false);
  // Where each stands, and the door that opens or shuts.
  const weaverSeat = { x: loomAt.x, z: loomAt.z },
    sit = placed(wh, door > 0 ? -1.15 : 1.15, 3.3);
  Object.assign(weaverSeat, sit);
  let shut = 0,
    offered = 0,
    covered = 0;

  // ───────── Argos
  const argos = dog(0),
    a = argos.parts;
  a.root.scale.setScalar(1);
  a.shadow.visible = true;
  const dogY = hy + 0.46;
  a.root.position.set(argosAt.x, dogY, argosAt.z);
  a.root.rotation.y = 2.5;
  let lift = 0,
    wag = -9,
    dead = 0,
    deadAt = 0;

  return {
    weaver: weaver.root.position,
    baker: baker.root.position,
    boy: boy.root.position,
    argos: a.root.position,
    /** How the lane's people stand, for the check. */
    shutAt: () => shut,
    breadAt: () => offered,
    update(
      t: number,
      dt: number,
      him: Spot,
      speaking: string,
      /** What the goatherd made of him at the spring, and the farmhand's word. */
      bore: string,
      word: string,
      /** Whether he walks as a beggar. */
      beggar: boolean,
      cue: string,
    ) {
      // ── The weaver: at her loom. She shuts the door on a man she does not like the look of.
      const near = far(him, weaverAt) < 7,
        cold = bore === "answered" || bore === "marked" || word === "spread";
      shut += (Number(near && cold) - shut) * Math.min(1, dt * 2.2);
      shutter.position.y = ground(wh.x, wh.z) + 0.72 * wh.size;
      shutter.rotation.y = wh.turn + (-1.45 + 1.45 * shut);
      const seated = far(him, weaverSeat) > 2.2 || !cold;
      weaver.root.position.set(weaverSeat.x, ground(weaverSeat.x, weaverSeat.z) + 0.1, weaverSeat.z);
      weaver.root.rotation.y = turnTo(
        weaver.root.rotation.y,
        near && !cold ? towards(weaverSeat, him) : wh.turn + Math.PI + 0.3,
        dt * 3,
      );
      weaver.pose(t, 0, dt, speaking === "Weaver");
      // Her hands go to the threads and back.
      weaver.root.rotation.x = seated ? 0.1 + 0.03 * sin(t * 2.3) : 0;
      weaver.arm.rotation.x -= 0.5 + 0.35 * sin(t * 2.6);
      weaver.right.rotation.x -= 0.5 + 0.35 * sin(t * 2.6 + 2);
      weaver.root.visible = !(shut > 0.9 && cold);

      // ── The baker: bread for a man who has taken things quietly, a cloth over
      // the loaves for a man who answered back, a bow too low for a lord.
      const closeBy = far(him, bakerAt) < 6.4,
        kind = closeBy && (bore === "endured" || bore === "") && beggar,
        afraid = closeBy && bore === "marked";
      offered += (Number(kind || afraid) - offered) * Math.min(1, dt * 5);
      covered += (Number(closeBy && bore === "answered") - covered) * Math.min(1, dt * 4);
      baker.root.position.set(bakerAt.x, ground(bakerAt.x, bakerAt.z), bakerAt.z);
      baker.root.rotation.y = turnTo(
        baker.root.rotation.y,
        closeBy && !(covered > 0.5) ? towards(bakerAt, him) : towards(bakerAt, { x: bakerAt.x + 1.2, z: bakerAt.z - 0.8 }),
        dt * 3,
      );
      baker.pose(t, 0, dt, speaking === "Baker");
      baker.root.rotation.x = closeBy ? 0 : 0.1 + 0.07 * sin(t * 1.7);
      baker.right.rotation.x -= 1.1 * offered;
      baker.arm.rotation.x -= 1.1 * offered;
      baker.root.rotation.x += 0.16 * Number(afraid);
      bread.visible = offered > 0.4;
      cloth.visible = covered > 0.5;
      for (const l of loaves) l.visible = covered < 0.5;

      // ── The boy keeps an eye on the goats, and on a stranger
      const gazing = far(him, boyHere) < 6;
      boy.root.position.set(boyHere.x, ground(boyHere.x, boyHere.z), boyHere.z);
      boy.root.rotation.y = turnTo(
        boy.root.rotation.y,
        gazing ? towards(boyHere, him) : 2.2 + 0.7 * sin(t * 0.2),
        dt * 3,
      );
      boy.pose(t + 3, 0, dt, speaking === "Goat boy", beggar && gazing && far(him, boyHere) > 1.4);
      flock.forEach((g, i) => {
        const want = {
          x: boyAt.x + 1.6 + i * 1.3 + 0.6 * sin(t * 0.13 + i * 3),
          z: boyAt.z + 0.7 - i * 1.1 + 0.5 * cos(t * 0.11 + i),
        };
        const before = { ...g.at },
          k = Math.min(1, dt * 0.7);
        g.at.x += (want.x - g.at.x) * k;
        g.at.z += (want.z - g.at.z) * k;
        const m = far(before, g.at) / Math.max(dt, 1e-3) > 0.3;
        g.pose(t, g.at.x, g.at.z, m, true);
        g.parts[0].rotation.y = m
          ? Math.atan2(g.at.x - before.x, g.at.z - before.z)
          : g.turn + 0.3 * sin(t * 0.4 + i);
        g.holder.position.y = ground(g.at.x, g.at.z) - top;
      });

      // ── Argos. He lies with his head on his paws until a step he knows comes
      // near. Then he lifts it, and the ears, and wags once. Then he is gone.
      const raised = cue === "lift" || cue === "wag" || cue === "dies";
      lift += (Number(raised && cue !== "dies") - lift) * Math.min(1, dt * 1.6);
      if (cue === "wag" && wag < -5) wag = t;
      if (cue === "dies" && !dead) {
        dead = 1;
        deadAt = t;
      }
      const breath = dead ? 0 : 0.012 * sin(t * 1.6);
      a.trunk.position.y = -0.52 + breath;
      a.head.rotation.x = 0.62 - 0.95 * lift - 0.3 * Math.min(1, dead * (t - deadAt) * 0.7);
      a.head.rotation.z = 0;
      a.ears.forEach((e) => (e.rotation.x = 0.7 - 1.0 * lift));
      const wagging = t - wag,
        swing = wagging >= 0 && wagging < 1.3 ? sin(wagging * 12) * (1 - wagging / 1.3) * 1.1 : 0;
      a.tail.rotation.y = swing;
      a.tail.rotation.x = -0.3;
      a.legs.forEach((leg, j) => (leg.rotation.x = j < 2 ? 1.25 : -1.15));
      a.shadow.position.set(argosAt.x, hy + 0.58, argosAt.z);
    },
  };
}

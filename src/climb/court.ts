import * as T from "three";
import { human } from "../people/actors";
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
import { pot } from "../world/scenery";
import { goat } from "../world/square";
import { top } from "../world/island";
import { flame } from "./lantern";
import { ground, home, solid, wall, type Spot } from "./land";
import type { Facts } from "./journey";

// The court and the great hall (issue #77). Homer gives the house courts, a
// stout wall and double gates, a hall where the suitors feast, a bard singing
// to them and a herald (Od. 17). He puts in the court the altar of Zeus
// (Od. 22), the suitors at stones on ox hides (Od. 1) and throwing the discus
// (Od. 17), beasts for the table and women at the mill (Od. 20), and a
// storeroom where the bow lies (Od. 21). Where each of them stands is invented,
// as is the plan: a wide court, a kitchen on the west and the wine on the east,
// a hall open to the court, and a servants' way round its west side. The old
// game put the prince on the west, by the door, and Antinous and the jars on
// the east. This keeps that.
//
// Everything below is in the court's own frame: x to the east, z towards the
// gate, from the middle of the house. See `at()` for the way out into the world.
const at = (x: number, z: number): Spot => ({ x: home.x + x, z: home.z + z });
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
const luck = randomSequence(1777),
  pick = <A>(from: A[]) => from[Math.floor(luck(0, from.length))];

export const medonAt = at(-3, -6.4),
  servantAt = at(-9.2, -5.6),
  jarsAt = at(8.2, -4.6),
  // Where Melanthius takes the wine, once he has it.
  tableAt = at(5, -7),
  princeAt = at(-5.1, -10.2),
  chiefAt = at(5.1, -13),
  singerAt = at(2, -16),
  maidAt = at(-1.6, -17),
  hearthAt = at(0, -13),
  stairs = at(0, -17.6);

/** What there is to come upon in the court. Each is seen once, by going near. */
export const sights = [
  { scene: "altar", seen: "saw_altar", at: at(2.6, -1.6), reach: 2.6 },
  { scene: "draughts", seen: "saw_game", at: at(6.6, 2.4), reach: 2.8 },
  { scene: "discus", seen: "saw_discus", at: at(-4.4, 1.8), reach: 2.8 },
  { scene: "beasts", seen: "saw_beasts", at: at(-8.6, 3.8), reach: 2.6 },
  { scene: "quern", seen: "saw_quern", at: at(-8.3, -1.8), reach: 2.6 },
  { scene: "window", seen: "saw_window", at: at(4.2, -4.4), reach: 2 },
  { scene: "store", seen: "saw_store", at: at(9.3, -5.8), reach: 2 },
  { scene: "passage", seen: "by_passage", at: at(-7.45, -11.4), reach: 1.4 },
] as const;
const stoneColours = ["#e3ac77", "#f1be83", "#eec391", "#efbe92", "#fbd097"];

/** In the yard, between the gate and the hall, or in the servants' way. */
export const inCourt = (p: Spot) => {
  const x = p.x - home.x,
    z = p.z - home.z;
  return (
    (Math.abs(x) < 10 && z > -8.1 && z < 6.2) ||
    (x > -8 && x < -6.9 && z > -18 && z <= -8.1)
  );
};
/** Under the hall's roof, or on its porch. */
export const inHall = (p: Spot) =>
  Math.abs(p.x - home.x) < 6.4 && p.z < home.z - 8.2 && p.z > home.z - 18;
/** Far enough in to be among the tables. */
export const deepInHall = (p: Spot) => inHall(p) && p.z < home.z - 10.8;

export type Who = {
  facts: Facts;
  /** Who is speaking, if anyone. */
  speaker: string;
  /** What the world is asked to do on the line he is at: stool. */
  cue: string;
  carrying: boolean;
};

export function court() {
  const g = group(land, home.x, home.y, home.z);
  const wood = "#693428",
    plaster = "#ffe9c6",
    red = "#b5472d",
    cream = "#fff3dc",
    gold = "#ffba43",
    teal = "#2f7f8a";

  // ───────── Where he cannot walk
  const rect = (x0: number, z0: number, x1: number, z1: number) =>
    wall(home.x + x0, home.z + z0, home.x + x1, home.z + z1);
  // The wings, the hall's own walls, and the wall of the court either side of
  // the gate. The west wall of the hall has the servants' door in it.
  rect(-10.9, -18.6, -8, -7);
  rect(8, -18.6, 10.9, -7);
  rect(-6.9, -18.6, -6.4, -16.6);
  rect(-6.9, -15, -6.4, -8);
  rect(6.4, -18.6, 6.9, -8);
  rect(-8.1, -18.6, 8.1, -18);
  rect(6.9, -8.6, 8.1, -8);
  rect(-10.95, -7.1, -10, 6.7);
  rect(10, -7.1, 10.95, 6.7);
  rect(-10.95, 6.1, -1.5, 6.7);
  rect(1.5, 6.1, 10.95, 6.7);

  // ───────── The court
  // A worn way from the gate to the porch, and stones laid where the house was proud.
  for (let i = 0; i < 60; i++) {
    const row = Math.floor(i / 5),
      x = (i % 5) * 0.62 - 1.25 + luck(-0.15, 0.15),
      z = 5.8 - row * 1.15 + luck(-0.2, 0.2);
    ball(g, pick(stoneColours), x, 0.03, z, 0.44, 0.05, 0.34, luck(0, 3));
  }
  for (let i = 0; i < 40; i++)
    ball(
      g,
      pick(stoneColours),
      luck(-9, 9),
      0.02,
      luck(-7, 5.5),
      luck(0.3, 0.5),
      0.04,
      luck(0.24, 0.4),
      luck(0, 3),
    );
  // The porch is a step up.
  box(g, "#dd9756", 0, 0.1, -7.45, 13.8, 0.2, 0.8);
  box(g, "#f1be83", 0, 0.19, -7.45, 13.4, 0.03, 0.6);

  // ───────── The altar of Zeus of the Court, with the ash still on it
  box(g, "#efbe92", 2.6, 0.35, -1.6, 1.3, 0.7, 1);
  box(g, "#fbd097", 2.6, 0.76, -1.6, 1.55, 0.14, 1.2);
  ball(g, "#6d625c", 2.6, 0.86, -1.6, 0.45, 0.09, 0.35);
  solid(home.x + 2.6, home.z - 1.6, 0.8);

  // ───────── The kitchen, on the west
  box(g, wood, -9.45, 2.4, -6.85, 1.9, 0.16, 0.2);
  // A chimney, and the pile of wood the cook keeps by the door.
  box(g, "#e8c697", -9.45, 4.1, -13, 0.9, 1.6, 0.9);
  box(g, red, -9.45, 5, -13, 1.1, 0.18, 1.1);
  for (let i = 0; i < 14; i++)
    stick(
      g,
      i % 3 ? "#7a4a2a" : "#946037",
      [-10, 0.12 + 0.17 * Math.floor(i / 4), -4.2 + 0.3 * (i % 4)],
      [-9.1, 0.12 + 0.17 * Math.floor(i / 4), -4.2 + 0.3 * (i % 4)],
      0.09,
      0.08,
    );
  solid(home.x - 9.5, home.z - 3.7, 0.6);
  // The mill: two stones, one on the other, and the meal under them.
  for (const [x, z] of [
    [-8.6, -1.2],
    [-8.6, -2.8],
  ]) {
    cyl(g, "#cdbb9c", x, 0.18, z, 0.55, 0.62, 0.34, 12);
    cyl(g, "#a8977c", x, 0.44, z, 0.42, 0.46, 0.18, 12);
    ball(g, "#f6e7bf", x + 0.55, 0.06, z + 0.2, 0.25, 0.08, 0.3);
    solid(home.x + x, home.z + z, 0.6);
  }

  // ───────── The game of stones, on the hides of his own oxen
  for (const [x, z, a] of [
    [5.8, 2.3, 0.3],
    [7.6, 2.5, -0.4],
  ]) {
    box(g, "#a9744a", x, 0.03, z, 1.2, 0.05, 1.3, a);
    box(g, "#e8d2a8", x, 0.04, z, 0.6, 0.05, 0.5, a);
  }
  box(g, wood, 6.7, 0.22, 2.4, 0.6, 0.1, 0.6);
  for (let i = 0; i < 8; i++)
    ball(
      g,
      i % 2 ? "#3a2b2b" : "#f6e7bf",
      6.5 + (i % 3) * 0.18,
      0.3,
      2.2 + Math.floor(i / 3) * 0.18,
      0.05,
      0.04,
      0.05,
    );
  solid(home.x + 6.7, home.z + 2.4, 0.45);

  // ───────── The beasts for tonight, tied to a post
  cyl(g, wood, -9.4, 0.5, 4.2, 0.1, 0.14, 1, 7);
  box(g, "#cfab45", -8.9, 0.06, 4.9, 1.1, 0.1, 0.8, 0.4);
  solid(home.x - 9.4, home.z + 4.2, 0.3);

  // ───────── The wine, on the east
  for (const [x, z, s] of [
    [7.6, -6.4, 1.15],
    [8.5, -6.6, 1],
    [9.3, -3.4, 1.2],
    [9.5, -2.3, 0.9],
    [9.4, -1.3, 1.05],
  ] as const) {
    pot(g, x, 0, z, s);
    solid(home.x + x, home.z + z, 0.4 * s);
  }

  // ───────── The great hall, open to the court
  const floor = "#d9b68a";
  box(g, floor, 0, 0.05, -13, 13, 0.1, 10);
  // Its walls: the court side is open, and has columns.
  for (const [z, d] of [
    [-17.3, 1.4],
    [-11.5, 7],
  ]) {
    box(g, plaster, -6.65, 1.9, z, 0.5, 3.8, d);
    box(g, "#d9a566", -6.38, 0.45, z, 0.06, 0.9, d);
  }
  box(g, wood, -6.65, 2.5, -15.8, 0.6, 0.18, 1.9);
  box(g, plaster, 6.65, 1.9, -13, 0.5, 3.8, 10);
  box(g, "#d9a566", 6.38, 0.45, -13, 0.06, 0.9, 10);
  box(g, plaster, 0, 1.9, -18.3, 13.8, 3.8, 0.6);
  box(g, "#d9a566", 0, 0.45, -17.98, 12.8, 0.9, 0.06);
  // The doorway to the rooms behind, and the dark of the stair.
  box(g, "#2a1b19", 0, 1.1, -17.95, 1.5, 2.2, 0.1);
  box(g, wood, 0, 2.3, -17.9, 1.9, 0.16, 0.2);
  const columns = [-6.3, -3.8, -1.3, 1.3, 3.8, 6.3];
  for (const x of columns) {
    cyl(g, "#c23b2a", x, 1.6, -8.1, 0.26, 0.2, 2.9, 10);
    cyl(g, plaster, x, 0.2, -8.1, 0.3, 0.32, 0.16, 10);
    solid(home.x + x, home.z - 8.1, 0.3);
  }
  // Two long tables, and a bench on the wall side of each.
  for (const s of [-1, 1]) {
    const table = group(g, s * 4.3, 0, -13);
    box(table, "#b76831", 0, 0.9, 0, 0.85, 0.09, 6.6);
    for (const z of [-3, 0, 3]) {
      box(table, wood, -0.28, 0.45, z, 0.09, 0.9, 0.14);
      box(table, wood, 0.28, 0.45, z, 0.09, 0.9, 0.14);
    }
    box(table, cream, 0, 0.96, 0, 0.82, 0.02, 6.5);
    box(table, wood, s * 0.8, 0.5, 0, 0.42, 0.09, 6.6);
    for (let i = 0; i < 8; i++) {
      const z = -2.9 + i * 0.83;
      cyl(table, gold, -s * 0.1, 1.0, z, 0.18, 0.17, 0.04, 10);
      ball(table, "#c98a3a", s * 0.12, 1.04, z + 0.12, 0.1, 0.05, 0.08);
      cyl(table, "#7f3421", s * 0.05, 1.06, z - 0.2, 0.06, 0.05, 0.1);
    }
    for (let i = 0; i < 7; i++) {
      solid(home.x + s * 4.3, home.z - 16 + i, 0.65);
      solid(home.x + s * 5.1, home.z - 16 + i, 0.4);
    }
  }
  // The hearth, a ring of stones, and logs that burn all day.
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * 6.283;
    ball(g, pick(stoneColours), 0.9 * sin(a), 0.14, -13 + 0.9 * cos(a), 0.24, 0.16, 0.24, i);
  }
  ball(g, "#2a1b19", 0, 0.1, -13, 0.7, 0.08, 0.7);
  for (let i = 0; i < 4; i++)
    stick(g, "#6b3a24", [-0.4, 0.16, -13 + 0.18 * i - 0.25], [0.4, 0.2, -13 - 0.14 * i + 0.2], 0.1, 0.09);
  solid(hearthAt.x, hearthAt.z, 1.05);
  const blaze = group(scene, home.x, home.y + 0.35, home.z - 13);
  const flames = [0, 1, 2].map((i) => {
    const f = new T.Mesh(
      new T.ConeGeometry(0.26 - 0.05 * i, 0.7 + 0.12 * i, 6),
      new T.MeshBasicMaterial({ color: ["#ff8b36", "#ffb84a", "#ffe08a"][i] }),
    );
    f.position.set(0.13 * (i - 1), 0.2, 0.06 * i);
    blaze.add(f);
    return f;
  });
  const glow = flame("#ff8b36", 11, 1.5);
  glow.position.set(hearthAt.x, home.y + 1.1, hearthAt.z);
  // Phemius's stool, and the bard's place.
  box(g, wood, 2, 0.32, -16, 0.5, 0.06, 0.4);
  for (const x of [-1, 1])
    for (const z of [-1, 1])
      box(g, wood, 2 + x * 0.2, 0.15, -16 + z * 0.14, 0.05, 0.3, 0.05);
  // The roof is its own thing, because it goes when he is under it.
  const roofMaterial = new T.MeshStandardMaterial({
    vertexColors: true,
    flatShading: true,
    roughness: 1,
    side: T.DoubleSide,
    transparent: true,
  });
  const roof = group(scene, home.x, home.y, home.z);
  box(roof, teal, 0, 3.42, -8.1, 13.4, 0.18, 0.3);
  for (const x of columns)
    cyl(roof, "#2b2a3d", x, 3.2, -8.1, 0.38, 0.3, 0.24, 10);
  box(roof, red, 0, 3.78, -13.1, 14, 0.3, 11);
  box(roof, cream, 0, 4.0, -13.1, 14.4, 0.2, 11.4);
  box(roof, "#d9a566", 0, 4.14, -13.1, 13.6, 0.08, 10.6);
  bake(roof, roofMaterial, false);
  let see = 1;

  // ───────── The people
  const mk = (role: Parameters<typeof human>[0], p: Spot, turn: number, down = false) => {
    const who = human(role);
    who.root.traverse((part) => (part.castShadow = false));
    who.root.position.set(p.x, ground(p.x, p.z) + (down ? 0.34 : 0), p.z);
    who.root.rotation.y = turn;
    return who;
  };
  const toward = (a: Spot, b: Spot) => Math.atan2(b.x - a.x, b.z - a.z);
  const turned = (from: number, to: number, k: number) => {
    const d = Math.atan2(sin(to - from), cos(to - from));
    return from + d * Math.min(1, k);
  };
  const medon = mk("medon", medonAt, 0),
    servant = mk("servant", servantAt, 0.4),
    melanthius = mk("goatherd", jarsAt, -0.5),
    prince = mk("son", princeAt, Math.PI / 2, true),
    chief = mk("antinous", chiefAt, -Math.PI / 2, true),
    singer = mk("bard", singerAt, 0.2),
    maid = mk("maid", maidAt, 0.3);
  // The rest of the table: men eating and talking, none of them named.
  const seats: { who: ReturnType<typeof human>; at: Spot; face: number; talks: number }[] = [];
  for (const s of [-1, 1])
    for (let i = 0; i < 7; i++) {
      const p = at(s * 5.1, -16 + i);
      if (far(p, s < 0 ? princeAt : chiefAt) < 0.9) continue;
      // Not every seat is taken, or the benches would look set for a play.
      if ((i + (s > 0 ? 1 : 0)) % 3 === 2) continue;
      seats.push({
        who: mk("guest", p, s < 0 ? Math.PI / 2 : -Math.PI / 2, true),
        at: p,
        face: s < 0 ? Math.PI / 2 : -Math.PI / 2,
        talks: luck(0, 6),
      });
    }
  // Out in the court: two at stones, one at the discus and one to mark it, two
  // women at the mill, and the goats that will be eaten.
  const players = [
    mk("guest", at(5.8, 2.3), Math.PI / 2, true),
    mk("guest", at(7.6, 2.5), -Math.PI / 2, true),
  ];
  const thrower = mk("guest", at(-3.6, 1.6), -Math.PI / 2),
    marker = mk("guest", at(-7.2, 1.4), Math.PI / 2);
  solid(home.x - 3.6, home.z + 1.6, 0.4);
  solid(home.x - 7.2, home.z + 1.4, 0.4);
  const millers = [
    mk("maid", at(-9.45, -1.2), Math.PI / 2, true),
    mk("maid", at(-9.45, -2.8), Math.PI / 2, true),
  ];
  const disc = group(scene);
  cyl(disc, "#8d8f96", 0, 0, 0, 0.2, 0.2, 0.06, 12);
  bake(disc, undefined, false);
  const goats = [
    { x: -8.6, z: 3.6, turn: 2.4, kind: 0 },
    { x: -8.4, z: 4.9, turn: 1.2, kind: 1 },
  ].map(({ x, z, turn, kind }) => {
    const before = scene.children.length,
      pose = goat(kind),
      parts = scene.children.slice(before),
      holder = group(scene);
    holder.add(...parts);
    const p = at(x, z);
    solid(p.x, p.z, 0.45);
    return { pose, parts, holder, turn, at: p };
  });
  // Seen only when he is near enough for them to be anything.
  const everyone = [
    medon,
    servant,
    melanthius,
    prince,
    chief,
    singer,
    maid,
    ...seats.map((s) => s.who),
    ...players,
    thrower,
    marker,
    ...millers,
  ].map((who) => who.root);
  // The jug the servant carries, and then he does.
  const jug = group(scene);
  pot(jug, 0, 0, 0, 0.75);
  bake(jug, undefined, false);
  // The stool that Antinous throws.
  const stool = group(scene);
  box(stool, wood, 0, 0.4, 0, 0.5, 0.07, 0.4);
  for (const x of [-1, 1]) for (const z of [-1, 1]) box(stool, wood, x * 0.2, 0.18, z * 0.14, 0.05, 0.36, 0.05);
  bake(stool, undefined, false);
  stool.visible = false;
  let thrownAt = -1;
  let wine = 0;

  return {
    medon: medon.root.position,
    servant: servant.root.position,
    melanthius: melanthius.root.position,
    prince: prince.root.position,
    chief: chief.root.position,
    maid: maid.root.position,
    /** For the checks. */
    roofSeen: () => see,
    jugAt: () => ({ x: jug.position.x, z: jug.position.z, shown: jug.visible }),
    update(t: number, dt: number, him: Spot, w: Who) {
      const f = w.facts,
        quiet = f.bore === "answered" || f.bore === "marked" || f.word === "spread";
      // ── The roof goes soft when he is under it.
      const under =
        Math.abs(him.x - home.x) < 7 &&
        him.z < home.z - 7 &&
        him.z > home.z - 18.6;
      see += ((under ? 0.0 : 1) - see) * Math.min(1, dt * 3.2);
      roof.visible = see > 0.03;
      roofMaterial.opacity = see;
      // ── The fire
      glow.intensity = 9 * (0.85 + 0.15 * sin(t * 9.3) * sin(t * 5.1));
      flames.forEach((m, i) => {
        m.scale.y = 1 + 0.25 * sin(t * (7 + i * 2.3) + i);
        m.scale.x = m.scale.z = 1 + 0.12 * sin(t * (9 + i) + 2 * i);
      });

      const near = far(him, at(0, -6)) < 34;
      for (const root of everyone) root.visible = near;
      disc.visible = blaze.visible = near;
      for (const goatling of goats) goatling.holder.visible = near;

      // ── The court at its pleasures, none of it his.
      players.forEach((who, i) => {
        who.pose(t + i * 3, 0, dt, false, false, true);
        who.head.rotation.x = 0.45;
        const moves = sin(t * 0.7 + i * Math.PI);
        who.arm.rotation.x = -0.9 - Math.max(0, moves) * 0.7;
      });
      // Wind up, let go, and watch it land.
      const turnOf = (t % 4.5) / 4.5,
        flight = Math.min(1, Math.max(0, (turnOf - 0.3) / 0.35));
      thrower.pose(t, 0, dt);
      thrower.arm.rotation.x =
        turnOf < 0.3 ? turnOf * 4 : turnOf < 0.45 ? -2 : 0;
      marker.pose(t + 2, 0, dt, false, flight === 1);
      const from = at(-4, 1.6),
        land_ = at(-6.6, 0.4);
      disc.position.set(
        from.x + (land_.x - from.x) * flight,
        home.y + (flight < 1 ? 1.1 - flight + 1.4 * sin(flight * Math.PI) : 0.08),
        from.z + (land_.z - from.z) * flight,
      );
      disc.rotation.set(0.2, t * 9 * Number(flight > 0 && flight < 1), 0);
      millers.forEach((who, i) => {
        who.pose(t + i, 0, dt, w.speaker === "Grinding woman" && i === 0, false, true);
        who.arm.rotation.x = -1 + 0.3 * sin(t * 3 + i * 2);
        who.right.rotation.x = -1 + 0.3 * cos(t * 3 + i * 2);
      });
      goats.forEach((one, i) => {
        one.pose(t + i * 4, one.at.x, one.at.z, false, true);
        one.parts[0].rotation.y = one.turn + 0.3 * sin(t * 0.4 + i);
        one.holder.position.y = ground(one.at.x, one.at.z) - top;
      });

      // ── Medon turns to a stranger.
      const mDist = far(him, medonAt);

      medon.root.rotation.y = turned(medon.root.rotation.y, mDist < 6 ? toward(medonAt, him) : 0.3 * sin(t * 0.2), dt * 3);
      medon.pose(t, 0, dt, w.speaker === "Medon");

      // ── The servant holds the jug until someone takes it.
      servant.root.visible = f.jug === "";
      servant.root.rotation.y = turned(
        servant.root.rotation.y,
        far(him, servantAt) < 5 ? toward(servantAt, him) : 0.4,
        dt * 3,
      );
      servant.pose(t, 0, dt, w.speaker === "Servant");
      servant.root.rotation.x = 0.06 + 0.04 * sin(t * 1.4);
      if (f.jug === "" || w.carrying) {
        // In her hands, or in his.
        if (f.jug === "") {
          jug.position.set(servantAt.x + 0.22, ground(servantAt.x, servantAt.z) + 0.95, servantAt.z + 0.35);
        } else {
          jug.position.set(him.x + 0.18, ground(him.x, him.z) + 0.85, him.z + 0.22);
        }
        jug.visible = true;
      } else jug.visible = false;

      // ── Melanthius at the jars. Wine takes him to the table, and he forgets.
      const cup = f.jug === "given",
        going = cup && wine < 0.98;
      wine = Math.min(1, Math.max(0, wine + (cup ? dt / 2.4 : 0)));
      const hereMel = { x: jarsAt.x + (tableAt.x - jarsAt.x) * wine, z: jarsAt.z + (tableAt.z - jarsAt.z) * wine };
      melanthius.root.position.set(hereMel.x, ground(hereMel.x, hereMel.z), hereMel.z);
      const watching = far(him, hereMel) < 7 && !cup;
      melanthius.root.rotation.y = turned(
        melanthius.root.rotation.y,
        going ? toward(hereMel, tableAt) : cup ? -0.9 : watching ? toward(hereMel, him) : -0.5,
        dt * 3,
      );
      melanthius.pose(t, going ? dt * 1.7 : 0, dt, w.speaker === "Melanthius");
      // A man he has kicked is watched. A man he has not is looked through.
      if (quiet && watching) melanthius.head.rotation.x += 0.1;

      // ── The bard sings, and the arm goes on until a stool is thrown.
      singer.root.rotation.y = 0.15 * sin(t * 0.3);
      singer.pose(t, 0, dt, !f.struck);
      if (!f.struck) singer.arm.rotation.x = -1.23 + 0.21 * sin(7 * t);

      // ── The maid by the stair waits and watches.
      maid.root.rotation.y = turned(
        maid.root.rotation.y,
        far(him, maidAt) < 5 ? toward(maidAt, him) : 0.3,
        dt * 3,
      );
      maid.pose(t, 0, dt, w.speaker === "Maid");

      // ── The tables. A man who has been talked about is looked at.
      const inside = inHall(him);
      for (const s of seats) {
        const turn = inside && quiet && far(him, s.at) < 7 ? toward(s.at, him) : s.face;
        s.who.root.rotation.y = turned(s.who.root.rotation.y, turn, dt * 2);
        const talk = sin(t * 0.55 + s.talks * 2.1) > 0.55;
        s.who.pose(t + s.talks, 0, dt, talk, false, true);
      }
      // Telemachus keeps his eyes on his cup, and does not let anyone see why.
      prince.root.rotation.y = turned(prince.root.rotation.y, Math.PI / 2, dt * 2);
      prince.pose(t, 0, dt, w.speaker === "Telemachus", false, true);
      prince.head.rotation.x = 0.42;
      if (f.struck) {
        prince.head.rotation.x = 0.6;
        prince.arm.rotation.x = -0.9;
      }
      // Antinous is at his ease until a beggar comes near.
      const closeIn = far(him, chiefAt) < 3.2;
      chief.root.rotation.y = turned(
        chief.root.rotation.y,
        closeIn || w.cue === "stool" || f.struck ? toward(chiefAt, him) : -Math.PI / 2,
        dt * 3,
      );
      chief.pose(t, 0, dt, w.speaker === "Antinous", false, true);
      // ── The stool
      if (w.cue === "stool" && thrownAt < 0) thrownAt = t;
      if (thrownAt >= 0) {
        const u = Math.min(1, (t - thrownAt) / 0.55),
          to = { x: him.x - 0.3, z: him.z - 0.2 };
        stool.visible = true;
        stool.position.set(
          chiefAt.x + (to.x - chiefAt.x) * u,
          ground(chiefAt.x, chiefAt.z) + 1.3 + (0.1 - 1.3) * u + 0.8 * sin(u * Math.PI),
          chiefAt.z + (to.z - chiefAt.z) * u,
        );
        stool.rotation.set(u * 5, u * 3, u * 4);
        if (u >= 1) {
          stool.position.y = ground(to.x, to.z);
          stool.rotation.set(0.5, 0.8, 0.3);
        }
      }
    },
  };
}

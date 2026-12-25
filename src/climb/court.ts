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
import { flame } from "./lantern";
import { ground, home, solid, wall, type Spot } from "./land";
import type { Facts } from "./journey";

// The court and the great hall (issue #77). Homer gives the house courts, a
// stout wall and double gates, a hall where the suitors feast, a bard singing
// to them and a herald (Od. 17). The plan of it is invented: a court you walk
// across, a kitchen on the west side and the wine jars on the east, and a hall
// open to the court, with two long tables, the hearth between, and the way up
// to the rooms behind. The old game put the prince on the west, by the door,
// and Antinous and the jars on the east. This keeps that.
//
// Everything below is in the court's own frame: x to the east, z towards the
// gate, from the middle of the house. See `at()` for the way out into the world.
const at = (x: number, z: number): Spot => ({ x: home.x + x, z: home.z + z });
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
const luck = randomSequence(1777),
  pick = <A>(from: A[]) => from[Math.floor(luck(0, from.length))];

export const medonAt = at(-3, 0.6),
  servantAt = at(-7.4, 1.5),
  jarsAt = at(7.4, 1.9),
  // Where Melanthius takes the wine, once he has it.
  tableAt = at(4.4, -0.2),
  princeAt = at(-3.7, -2.8),
  chiefAt = at(3.7, -4.7),
  singerAt = at(1.5, -7.1),
  maidAt = at(-1.4, -7.7),
  hearthAt = at(0, -5),
  stairs = at(0, -8.3);
const stoneColours = ["#e3ac77", "#f1be83", "#eec391", "#efbe92", "#fbd097"];

/** In the yard, between the gate and the hall. */
export const inCourt = (p: Spot) =>
  p.x > home.x - 10.4 &&
  p.x < home.x + 10.4 &&
  p.z > home.z - 1.2 &&
  p.z < home.z + 6.4;
/** Under the hall's roof, or on its porch. */
export const inHall = (p: Spot) =>
  Math.abs(p.x - home.x) < 4.3 && p.z < home.z - 1.2 && p.z > home.z - 8.7;
/** Far enough in to be among the tables. */
export const deepInHall = (p: Spot) => inHall(p) && p.z < home.z - 3.4;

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
  // The wings, the hall's own walls, and the wall of the court either side of the gate.
  rect(-10.9, -9.2, -5.2, -0.6);
  rect(5.2, -9.2, 10.9, -0.6);
  rect(-4.9, -9.2, -4.3, -1.4);
  rect(4.3, -9.2, 4.9, -1.4);
  rect(-4.9, -9.2, 4.9, -8.6);
  rect(-10.95, -0.7, -10, 6.7);
  rect(10, -0.7, 10.95, 6.7);
  rect(-10.95, 6.1, -1.5, 6.7);
  rect(1.5, 6.1, 10.95, 6.7);
  // Between a wing and the hall the gap is shut.
  rect(-5.3, -1.4, -4.8, -0.6);
  rect(4.8, -1.4, 5.3, -0.6);

  // ───────── The court
  // A worn way from the gate to the porch, and stones laid where the house was proud.
  for (let i = 0; i < 26; i++) {
    const row = Math.floor(i / 5),
      x = (i % 5) * 0.62 - 1.25 + luck(-0.15, 0.15),
      z = 5.8 - row * 1.15 + luck(-0.2, 0.2);
    ball(
      g,
      pick(stoneColours),
      x,
      0.03,
      z,
      0.44,
      0.05,
      0.34,
      luck(0, 3),
    );
  }
  for (let i = 0; i < 18; i++)
    ball(
      g,
      pick(stoneColours),
      luck(-8.5, 8.5),
      0.02,
      luck(0, 5.5),
      luck(0.3, 0.5),
      0.04,
      luck(0.24, 0.4),
      luck(0, 3),
    );
  // The porch is a step up.
  box(g, "#dd9756", 0, 0.1, -1.0, 9.4, 0.2, 0.8);
  box(g, "#f1be83", 0, 0.19, -1.0, 9.0, 0.03, 0.6);

  // ───────── The kitchen, on the west
  box(g, "#2a1b19", -8.2, 1.15, -0.48, 1.3, 2.2, 0.08);
  box(g, wood, -8.2, 2.3, -0.4, 1.7, 0.16, 0.2);
  // A chimney, and the pile of wood the cook keeps by the door.
  box(g, "#e8c697", -8.8, 4.1, -5, 0.9, 1.6, 0.9);
  box(g, red, -8.8, 5, -5, 1.1, 0.18, 1.1);
  for (let i = 0; i < 14; i++)
    stick(
      g,
      i % 3 ? "#7a4a2a" : "#946037",
      [-10.1 + (i % 4) * 0.01, 0.12 + 0.17 * Math.floor(i / 4), 0.1 + 0.3 * (i % 4)],
      [-9.2, 0.12 + 0.17 * Math.floor(i / 4), 0.1 + 0.3 * (i % 4)],
      0.09,
      0.08,
    );
  solid(home.x - 9.6, home.z + 0.6, 0.6);
  // A bench, and a trough, and the bucket at it.
  box(g, wood, -6.1, 0.3, 2.9, 1.5, 0.09, 0.4);
  for (const s of [-1, 1]) box(g, "#4b2d3b", -6.1 + s * 0.6, 0.15, 2.9, 0.09, 0.3, 0.32);
  solid(home.x - 6.1, home.z + 2.9, 0.7);

  // ───────── The wine, on the east
  for (const [x, z, s] of [
    [6.3, 0.9, 1.15],
    [7.2, 0.6, 1],
    [8.3, 0.9, 1.2],
    [9.2, 0.55, 0.9],
    [9.4, 1.7, 1.05],
  ] as const) {
    pot(g, x, 0, z, s);
    solid(home.x + x, home.z + z, 0.4 * s);
  }
  box(g, "#2a1b19", 8.4, 1.15, -0.48, 1.9, 2.2, 0.08);

  // ───────── A small tree in the corner, for shade, out of the way of the door
  cyl(g, wood, -9, 0.9, 4.6, 0.14, 0.22, 1.8);
  for (const [x, y, z, w] of [
    [-9, 2.2, 4.6, 1.3],
    [-8.3, 1.9, 4.9, 0.9],
    [-9.7, 1.95, 4.4, 1],
  ])
    ball(g, "#7c9a5a", x, y, z, w, w * 0.55, w);
  solid(home.x - 9, home.z + 4.6, 0.35);

  // ───────── The great hall, open to the court
  const floor = "#d9b68a";
  box(g, floor, 0, 0.05, -5.3, 8.6, 0.1, 7.6);
  // Its walls: the court side is open, and has columns.
  for (const s of [-1, 1]) {
    box(g, plaster, s * 4.6, 1.9, -5.1, 0.6, 3.8, 7.9);
    box(g, "#d9a566", s * 4.34, 0.45, -5.1, 0.06, 0.9, 7.8);
  }
  box(g, plaster, 0, 1.9, -8.9, 9.8, 3.8, 0.6);
  box(g, "#d9a566", 0, 0.45, -8.58, 8.6, 0.9, 0.06);
  // The doorway to the rooms behind, and the dark of the stair.
  box(g, "#2a1b19", 0, 1.1, -8.55, 1.5, 2.2, 0.1);
  box(g, wood, 0, 2.3, -8.5, 1.9, 0.16, 0.2);
  for (const x of [-3.1, -1.05, 1.05, 3.1]) {
    cyl(g, "#c23b2a", x, 1.6, -1.55, 0.26, 0.2, 2.9, 10);
    cyl(g, plaster, x, 0.2, -1.55, 0.3, 0.32, 0.16, 10);
    solid(home.x + x, home.z - 1.55, 0.3);
  }
  // Two long tables, and a bench on the wall side of each.
  for (const s of [-1, 1]) {
    const table = group(g, s * 2.95, 0, -5.2);
    box(table, "#b76831", 0, 0.9, 0, 0.85, 0.09, 5);
    for (const z of [-2.2, 0, 2.2]) {
      box(table, wood, -0.28, 0.45, z, 0.09, 0.9, 0.14);
      box(table, wood, 0.28, 0.45, z, 0.09, 0.9, 0.14);
    }
    box(table, cream, 0, 0.96, 0, 0.82, 0.02, 4.9);
    box(table, wood, s * 0.8, 0.5, 0, 0.42, 0.09, 5);
    for (let i = 0; i < 6; i++) {
      const z = -2.1 + i * 0.84;
      cyl(table, gold, -s * 0.1, 1.0, z, 0.18, 0.17, 0.04, 10);
      ball(table, "#c98a3a", s * 0.12, 1.04, z + 0.12, 0.1, 0.05, 0.08);
      cyl(table, "#7f3421", s * 0.05, 1.06, z - 0.2, 0.06, 0.05, 0.1);
    }
    for (let i = 0; i < 5; i++) solid(home.x + s * 2.95, home.z - 7.2 + i * 1.1, 0.7);
    for (let i = 0; i < 5; i++) solid(home.x + s * 3.75, home.z - 7.2 + i * 1.1, 0.4);
  }
  // The hearth, a ring of stones, and logs that burn all day.
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * 6.283;
    ball(g, pick(stoneColours), 0.65 * sin(a), 0.14, -5 + 0.65 * cos(a), 0.2, 0.15, 0.2, i);
  }
  ball(g, "#2a1b19", 0, 0.1, -5, 0.5, 0.08, 0.5);
  for (let i = 0; i < 4; i++)
    stick(g, "#6b3a24", [-0.3, 0.16, -5 + 0.15 * i - 0.2], [0.3, 0.2, -5 - 0.12 * i + 0.15], 0.09, 0.08);
  solid(hearthAt.x, hearthAt.z, 0.8);
  const blaze = group(scene, home.x, home.y + 0.35, home.z - 5);
  const flames = [0, 1, 2].map((i) => {
    const f = new T.Mesh(
      new T.ConeGeometry(0.2 - 0.04 * i, 0.55 + 0.1 * i, 6),
      new T.MeshBasicMaterial({ color: ["#ff8b36", "#ffb84a", "#ffe08a"][i] }),
    );
    f.position.set(0.1 * (i - 1), 0.2, 0.05 * i);
    blaze.add(f);
    return f;
  });
  const glow = flame("#ff8b36", 9, 1.5);
  glow.position.set(hearthAt.x, home.y + 1.1, hearthAt.z);
  // Phemius's stool, and the bard's place.
  box(g, wood, 1.5, 0.32, -7.1, 0.5, 0.06, 0.4);
  for (const x of [-1, 1]) for (const z of [-1, 1]) box(g, wood, 1.5 + x * 0.2, 0.15, -7.1 + z * 0.14, 0.05, 0.3, 0.05);
  // The roof is its own thing, because it goes when he is under it.
  const roofMaterial = new T.MeshStandardMaterial({
    vertexColors: true,
    flatShading: true,
    roughness: 1,
    side: T.DoubleSide,
    transparent: true,
  });
  const roof = group(scene, home.x, home.y, home.z);
  box(roof, teal, 0, 3.42, -1.55, 8.8, 0.18, 0.3);
  for (const x of [-3.1, -1.05, 1.05, 3.1])
    cyl(roof, "#2b2a3d", x, 3.2, -1.55, 0.38, 0.3, 0.24, 10);
  box(roof, red, 0, 3.78, -5.1, 10, 0.3, 8.8);
  box(roof, cream, 0, 4.0, -5.1, 10.4, 0.2, 9.2);
  box(roof, "#d9a566", 0, 4.14, -5.1, 9.6, 0.08, 8.4);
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
    for (let i = 0; i < 5; i++) {
      const p = at(s * 3.75, -7.2 + i * 1.1);
      if (far(p, s < 0 ? princeAt : chiefAt) < 0.7) continue;
      // Not every seat is taken, or the benches would look set for a play.
      if ((i + (s > 0 ? 1 : 0)) % 3 === 2) continue;
      seats.push({
        who: mk("guest", p, s < 0 ? Math.PI / 2 : -Math.PI / 2, true),
        at: p,
        face: s < 0 ? Math.PI / 2 : -Math.PI / 2,
        talks: luck(0, 6),
      });
    }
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
      const under = inHall(him) || (Math.abs(him.x - home.x) < 5 && him.z < home.z - 0.2 && him.z > home.z - 9);
      see += ((under ? 0.0 : 1) - see) * Math.min(1, dt * 3.2);
      roof.visible = see > 0.03;
      roofMaterial.opacity = see;
      // ── The fire
      glow.intensity = 9 * (0.85 + 0.15 * sin(t * 9.3) * sin(t * 5.1));
      flames.forEach((m, i) => {
        m.scale.y = 1 + 0.25 * sin(t * (7 + i * 2.3) + i);
        m.scale.x = m.scale.z = 1 + 0.12 * sin(t * (9 + i) + 2 * i);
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

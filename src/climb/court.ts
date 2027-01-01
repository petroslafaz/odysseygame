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
import { build } from "../story/court";
import { cup as goldCup } from "../story/gifts";
import { flame } from "./lantern";
import { laugh, silence, thud } from "./uproar";
import { dressed, walker } from "./farmday";
import { ground, home, movable, solid, wall, type Spot } from "./land";
import type { Facts } from "./journey";

// The court and the great hall (issue #77): the older game's own set
// (story/court.ts), moved up the hill, with its two ways in, its long tables,
// and the prince, the singer, Antinous and the jars where they were. Homer
// gives the house courts, a hall where the suitors feast, a bard singing to
// them and a herald (Od. 17). He also puts in the court the altar of Zeus
// (Od. 22), the suitors at stones on ox hides (Od. 1) and throwing the discus
// (Od. 17), beasts for the table and women at the mill (Od. 20), and a
// storeroom where the bow lies (Od. 21). Where each stands is invented.
//
// Everything below is in the court's own frame: x to the east, z towards the
// gate, from the middle of the house. See `at()` for the way out into the world.
const at = (x: number, z: number): Spot => ({ x: home.x + x, z: home.z + z });
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
const luck = randomSequence(1777),
  pick = <A>(from: A[]) => from[Math.floor(luck(0, from.length))];

/** The older set's own places, moved up here. */
export const old = (x: number, z: number) => at(x - 33.5, z + 47.9);
/** Where the old set's own (0, 0, 0) is now. */
const shift = { x: home.x - 33.5, y: home.y - top + 0.03, z: home.z + 47.9 };

export const medonAt = old(29.2, -50.1),
  servantAt = old(26.9, -47.4),
  jarsAt = old(39.4, -49.3),
  // Where Melanthius takes the wine, once he has it.
  tableAt = old(38.6, -55),
  princeAt = old(27.75, -56.7),
  chiefAt = old(38.8, -59.3),
  singerAt = old(33, -59.84),
  maidAt = old(29.4, -59.6),
  // The servants' door (issue #81): the way through it, and where Eumaeus waits
  // beside it for a man he knows.
  doorAt = old(26.45, -51.9),
  besideDoor = old(27.55, -50.8);
// Melantho with the wine, and where she bends to Melanthius's ear.
const pourerAt = old(36.7, -56.6),
  whisperAt = old(37.5, -55.4),
  // The two who speak when he comes in by the front. One mocks, one doesn't.
  mockerAt = old(38.8, -57.64),
  kinderAt = old(27.75, -58.77);

/** What there is to come upon. Each is seen once, by going near. */
export const sights = [
  { scene: "altar", seen: "saw_altar", at: at(3.4, 1.6), reach: 2.4 },
  { scene: "draughts", seen: "saw_game", at: at(6.6, 4), reach: 2.6 },
  { scene: "discus", seen: "saw_discus", at: at(-3.6, 3.2), reach: 2.6 },
  { scene: "beasts", seen: "saw_beasts", at: at(-8, 4.6), reach: 2.4 },
  { scene: "quern", seen: "saw_quern", at: at(-2.7, 0), reach: 2.2 },
  { scene: "window", seen: "saw_window", at: old(30.9, -59.4), reach: 1.6 },
  { scene: "store", seen: "saw_store", at: at(6.2, -13.8), reach: 2 },
  { scene: "passage", seen: "by_passage", at: at(-7, -3.9), reach: 1.3 },
] as const;
/** From the jars to the table by the ash threshold, not through the wall. */
const wineRoad = [jarsAt, old(34.2, -50.6), old(33.4, -53.4), tableAt];
const wineLength = wineRoad.slice(1).reduce((n, p, i) => n + far(wineRoad[i], p), 0);
/** Where he is, `k` of the way along it, and which way he is heading. */
const wineAt = (k: number) => {
  let left = k * wineLength,
    i = 0;
  while (i < wineRoad.length - 2 && left > far(wineRoad[i], wineRoad[i + 1]))
    left -= far(wineRoad[i], wineRoad[++i]);
  const a = wineRoad[i],
    b = wineRoad[i + 1],
    u = Math.min(1, left / far(a, b));
  return { x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u, next: b };
};

const stoneColours = ["#e3ac77", "#f1be83", "#eec391", "#efbe92", "#fbd097"];

/** In the yard, between the gate and the threshold. */
export const inCourt = (p: Spot) => {
  const x = p.x - home.x,
    z = p.z - home.z;
  return Math.abs(x) < 10 && z > -4.1 && z < 6.2;
};
/** Past the threshold, or the servants' door. */
export const inHall = (p: Spot) =>
  Math.abs(p.x - home.x) < 10 && p.z < home.z - 4.4 && p.z > home.z - 15;
/** Far enough in to be among the tables. */
export const deepInHall = (p: Spot) => inHall(p) && p.z < home.z - 7;

export type Who = {
  facts: Facts;
  /** Who is speaking, if anyone. */
  speaker: string;
  /** What the court last did: the stool. */
  cue: string;
  carrying: boolean;
  /** The queen’s maid is on her way to him. */
  maidComes: boolean;
  /** They are all out in the court, round him and Irus. fight.ts has them. */
  fighting: boolean;
  /** Penelope is there, and they get to their feet. */
  rise: boolean;
};
/** Antinous has set a man on him. climb.ink asks the same. */
export const shadowed = (f: Facts) => f.stood === "answered" || f.irus === "hard";
/** How long the stool is in the air. */
export const FLIGHT = 0.7;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
/** A man laughing with his feet on the ground: he leans back, and it shakes him.
 * Call it after his pose. */
export function laughs(man: ReturnType<typeof human>, much: number, t: number) {
  if (much <= 0) return;
  man.head.parent!.rotation.x -= much * (0.26 + (calm ? 0 : 0.06 * Math.sin(t * 15)));
  man.head.rotation.x -= much * 0.24;
}

const ease = (a: number, b: number, k: number, dt: number) =>
  a + (b - a) * (1 - Math.exp(-dt * k));
/** Whom Eumaeus waits for at the servants' door. climb.ink asks the same. */
export const trusted = (f: Facts) => f.ended === "household";

/** Whether the house has heard of him before he comes. climb.ink asks the same. */
export const talkedOf = (f: Facts) =>
  f.bore === "answered" ||
  f.word === "spread" ||
  ["friend", "followed"].includes(f.let_in) ||
  !f.gifts_hidden;

export function court() {
  // The old set draws itself round (33, -53). Take what it adds, and move it.
  const before = scene.children.length,
    lamps = build(false, true),
    moved = new T.Group();
  moved.add(...scene.children.slice(before));
  moved.position.set(shift.x, shift.y, shift.z);
  scene.add(moved);
  const g = group(land, home.x, home.y, home.z);
  const wood = "#693428",
    gold = "#ffba43",
    cream = "#ffe4ac";

  // ───────── Where he cannot walk: the walls, columns, tables, pots and trees
  const rect = (x0: number, z0: number, x1: number, z1: number) => {
    const a = old(x0, z0),
      b = old(x1, z1);
    wall(a.x, a.z, b.x, b.z);
  };
  const round = (x: number, z: number, r: number) => {
    const p = old(x, z);
    solid(p.x, p.z, r);
  };
  rect(23, -63.6, 43.9, -62.6);
  rect(23, -63, 23.6, -41);
  rect(43.2, -63, 43.9, -41);
  // The front, with the way in under the gate.
  rect(23, -42, 31.9, -41.2);
  rect(35.1, -42, 43.9, -41.2);
  // The wall between court and hall: the servants' door and the ash threshold.
  rect(23.4, -52.3, 25.2, -51.7);
  rect(27.7, -52.3, 31.6, -51.7);
  rect(35.24, -52.3, 43.2, -51.7);
  for (const x of [23, 32.95, 38, 43]) round(x, -61.7, 0.4);
  // Penelope’s stair, which upstairs.ts builds.
  rect(26.5, -62.6, 31.5, -61.3);
  for (const x of [25.2, 27.8, 31.6, 35.24, 40.94]) round(x, -52, 0.35);
  for (const s of [-1, 1])
    for (let z = -60.4; z <= -55.4; z += 1) round(33.35 + s * 7.13, z, 0.85);
  for (const x of [24.6, 42.16])
    for (const z of [-46, -54, -61]) round(x, z, 0.35);
  for (const [x, z, k] of [
    [26.2, -46.9, 1.44],
    [40.3, -50, 1.27],
    [39.7, -50.1, 1],
    [38, -47.3, 1.16],
    [39, -47.36, 0.91],
  ])
    round(x, z, 0.4 * k);
  // The lamps of the old set, and the light of whichever is near.
  const lights = (
    [
      [30.32, -52.78],
      [36.54, -52.78],
      [30.08, -60.61],
      [35.92, -60.61],
    ] as const
  ).map(([x, z]) => {
    const p = old(x, z),
      glow = flame("#ff9238", 7, 1.5);
    glow.position.set(p.x, home.y + 1.8, p.z);
    solid(p.x, p.z, 0.3);
    return glow;
  });

  // ───────── The altar of Zeus of the Court, with the ash still on it
  box(g, "#efbe92", 3.4, 0.35, 1.6, 1.3, 0.7, 1);
  box(g, "#fbd097", 3.4, 0.76, 1.6, 1.55, 0.14, 1.2);
  box(g, "#e3ac77", 3.4, 0.08, 1.6, 2, 0.16, 1.6);
  ball(g, "#6d625c", 3.4, 0.86, 1.6, 0.45, 0.09, 0.35);
  for (const [x, z, h, c] of [
    [3.25, 1.6, 0.5, "#ff751b"],
    [3.55, 1.5, 0.36, "#ffbf32"],
    [3.45, 1.75, 0.3, "#ff751b"],
  ] as const)
    cyl(g, c, x, 0.86 + h / 2, z, 0.01, 0.16, h, 6);
  solid(home.x + 3.4, home.z + 1.6, 0.8);
  // The mill: two stones, one on the other, and the meal under them.
  cyl(g, "#cdbb9c", -3.6, 0.22, 0.6, 0.55, 0.64, 0.44, 12);
  cyl(g, "#8d8f96", -3.6, 0.55, 0.6, 0.42, 0.46, 0.22, 12);
  cyl(g, wood, -3.6, 0.82, 0.6, 0.05, 0.05, 0.34, 6);
  ball(g, "#fff3cf", -2.95, 0.1, 0.8, 0.32, 0.16, 0.34);
  solid(home.x - 3.6, home.z + 0.6, 0.6);
  // The game of stones, on the hides of his own oxen.
  for (const [x, a] of [
    [5.3, 0.3],
    [8.1, -0.4],
  ]) {
    box(g, "#a9744a", x, 0.04, 4.2, 1.1, 0.05, 1.2, a);
    box(g, "#e8d2a8", x, 0.05, 4.2, 0.55, 0.05, 0.45, a);
  }
  box(g, wood, 6.7, 0.22, 4.2, 0.9, 0.1, 0.6);
  for (let i = 0; i < 8; i++)
    ball(
      g,
      i % 2 ? "#3a2b2b" : "#f6e7bf",
      6.52 + (i % 3) * 0.18,
      0.3,
      4 + Math.floor(i / 3) * 0.18,
      0.05,
      0.04,
      0.05,
    );
  // The men sit far enough apart to lean over the board together.
  for (const x of [5.3, 6.7, 8.1]) solid(home.x + x, home.z + 4.2, 0.45);
  // The beasts for tonight, tied to a post.
  cyl(g, wood, -8.8, 0.5, 5.2, 0.1, 0.14, 1, 7);
  box(g, "#cfab45", -8.2, 0.06, 5.4, 1.1, 0.1, 0.8, 0.4);
  solid(home.x - 8.8, home.z + 5.2, 0.3);
  // The storeroom door, shut, in the back wall.
  box(g, "#ffe4ac", 6.2, 1.45, -14.62, 2, 2.9, 0.14);
  box(g, "#5d3320", 6.2, 1.3, -14.52, 1.6, 2.6, 0.14);
  for (const y of [0.55, 1.95]) box(g, gold, 6.2, y, -14.43, 1.6, 0.1, 0.05);
  ball(g, gold, 5.8, 1.25, -14.42, 0.12, 0.12, 0.08);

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
    maid = mk("maid", maidAt, 0.3),
    pourer = mk("maid", pourerAt, 0.6),
    cook = mk("servant", doorAt, 0),
    mocker = mk("guest", mockerAt, -Math.PI / 2, true),
    kinder = mk("guest", kinderAt, Math.PI / 2, true);
  // So that the two maids, and the two men, are not twins.
  dressed(pourer, "#ba5727", "#97295e");
  dressed(kinder, "#97589c", "#4286ae");
  // She stands in the way of anyone but a friend's guest.
  const inTheWay = movable(doorAt.x, doorAt.z, 0.75);
  let kept = true;
  const maidGoes = walker(maid);
  // The rest of the table: men eating and talking, none of them named.
  const seats: { who: ReturnType<typeof human>; at: Spot; face: number; talks: number }[] = [];
  for (const bench of [27.75, 24.67, 38.8, 41.9])
    for (let i = 0; i < 5; i++) {
      const p = old(bench, -59.9 + i * 1.13);
      if ([princeAt, chiefAt, mockerAt, kinderAt, tableAt].some((q) => far(p, q) < 0.9))
        continue;
      // Not every seat is taken, or the benches would look set for a play.
      if ((i + Math.round(bench)) % 3 === 0) continue;
      const face = bench < 26 || (bench > 30 && bench < 40) ? 1 : -1;
      seats.push({
        who: mk("guest", p, (face * Math.PI) / 2, true),
        at: p,
        face: (face * Math.PI) / 2,
        talks: luck(0, 6),
      });
    }
  // Two who stand about with their cups, and won't stand near him (issue #181). The
  // first is the one Antinous sets on him.
  const standers = [
    { home: old(31.9, -55.4), other: old(30, -57.6), body: "#8f9a3c" },
    { home: old(35, -56.6), other: old(32.3, -54), body: "#b5673a" },
  ].map(({ home, other, body }) => {
    const who = mk("guest", home, 0);
    dressed(who, "#4286ae", body);
    return { who, home, other, spot: home, goes: walker(who) };
  });
  const shadow = standers[0].who;
  /** Where he sits by the door at night, to keep an eye on the beggar. */
  const byDoor = old(34.2, -52.9),
    slipsOut = walker(shadow);
  // Phemius's lyre, as he held it in the old game.
  const harp = group(singer.root, 0, 1.04, 0.57, -0.04);
  ball(harp, gold, 0, 0, 0, 0.45, 0.19, 0.12);
  for (const s of [-1, 1])
    stick(harp, wood, [s * 0.28, 0, 0], [s * 0.47, 0.85, 0], 0.061);
  stick(harp, gold, [-0.49, 0.78, 0], [0.49, 0.78, 0], 0.051);
  for (let j = -3; j <= 3; j++)
    stick(harp, cream, [j * 0.084, 0.057, 0], [j * 0.084, 0.78, 0], 0.012);
  bake(harp, undefined, false);
  // Out in the court: two at stones, one at the discus and one to mark it, the
  // last woman at the mill, and a goat that will be eaten. No more than that, so
  // that the way in to the hall is plain.
  const players = [
    mk("guest", at(5.3, 4.2), Math.PI / 2, true),
    mk("guest", at(8.1, 4.2), -Math.PI / 2, true),
  ];
  const thrower = mk("guest", at(-3.2, 3.6), -Math.PI / 2),
    marker = mk("guest", at(-6.6, 3.2), Math.PI / 2);
  solid(home.x - 3.2, home.z + 3.6, 0.4);
  solid(home.x - 6.6, home.z + 3.2, 0.4);
  const miller = mk("maid", at(-4.4, 0.6), Math.PI / 2, true);
  const disc = group(scene);
  cyl(disc, "#8d8f96", 0, 0, 0, 0.2, 0.2, 0.06, 12);
  bake(disc, undefined, false);
  const goats = [
    { x: -8, z: 4.4, turn: 2.4, kind: 0 },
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
  const figures = [
    medon,
    servant,
    melanthius,
    prince,
    chief,
    singer,
    maid,
    pourer,
    cook,
    mocker,
    kinder,
    ...seats.map((s) => s.who),
    ...standers.map((s) => s.who),
    ...players,
    thrower,
    marker,
    miller,
  ],
    everyone = figures.map((who) => who.root);
  // The jug the servant carries, and then he does.
  const jug = group(scene);
  pot(jug, 0, 0, 0, 0.75);
  bake(jug, undefined, false);
  // The wine Melantho goes round with.
  const pitcher = group(pourer.root, 0.24, 0.95, 0.42);
  pot(pitcher, 0, 0, 0, 0.42);
  bake(pitcher, undefined, false);
  // The stool that Antinous throws.
  const stool = group(scene);
  box(stool, gold, 0, 0.4, 0, 0.56, 0.12, 0.46);
  for (const x of [-1, 1]) for (const z of [-1, 1]) box(stool, wood, x * 0.2, 0.18, z * 0.14, 0.05, 0.36, 0.05);
  bake(stool, undefined, false);
  stool.visible = false;
  // Large enough to be seen on its way.
  stool.scale.setScalar(1.5);
  // His own gold, in Antinous's hand, if he left it on the beach (issue #28).
  const drinks = group(chief.arm, -0.137, -0.5, 0.27);
  goldCup(drinks, 0, 0, 0, 1.5);
  bake(drinks, undefined, false);
  const spare = new T.Vector3();
  let thrownAt = -1,
    landed = false,
    /** Where it comes down, and how hard they are laughing. */
    lands = { x: 0, z: 0 },
    laughing = 0,
    /** How far they have got to their feet. */
    up = 0,
    lent = false;
  let wine = 0,
    begun = false,
    satDown = false,
    heardIt = false;
  /** A man at the tables: in his seat, or on his feet beside it. */
  function seated(who: ReturnType<typeof human>, spot: Spot, t: number, dt: number, talks: boolean) {
    // Away from the table, which has a bench on either side.
    const side = Math.sign(spot.x - home.x),
      into = Math.abs(spot.x - home.x) > 7 ? side : -side;
    who.root.position.set(
      spot.x + 0.5 * up * into,
      ground(spot.x, spot.z) + 0.34 * (1 - up),
      spot.z,
    );
    who.pose(t, 0, dt, talks && !laughing, false, up < 0.5);
  }

  return {
    medon: medon.root.position,
    servant: servant.root.position,
    melanthius: melanthius.root.position,
    prince: prince.root.position,
    chief: chief.root.position,
    /** They sit and lean, so their names go by the head. */
    princeHead: prince.head,
    chiefHead: chief.head,
    mockerHead: mocker.head,
    kinderHead: kinder.head,
    millerHead: miller.head,
    singer: singer.root.position,
    maid: maid.root.position,
    pourer: pourer.root.position,
    cook: cook.root.position,
    mocker: mocker.root.position,
    kinder: kinder.root.position,
    miller: miller.root.position,
    /** When the stool reaches him, on the game's own clock. */
    hitAt: () => (thrownAt < 0 ? Infinity : thrownAt + FLIGHT),
    /** Those who go out to see the fight. They are put back once it is over. */
    crowd: (son: boolean) => [
      { man: chief },
      ...(son ? [{ man: prince, son: true }] : [{ man: seats[4].who }]),
      { man: medon },
      { man: mocker },
      { man: standers[0].who },
      { man: standers[1].who },
      { man: seats[0].who },
      { man: seats[1].who },
      { man: seats[2].who },
    ],
    /** The man at the door gets up and goes, with what he has heard. */
    tells: () => void (heardIt = true),
    /** Who has the servants' door. A friend's guest finds the way clear. */
    keepDoor(against: boolean) {
      if (against === kept) return;
      kept = against;
      inTheWay(doorAt.x, doorAt.z, against ? 0.75 : -0.25);
    },
    /** Melanthius is at the table, not at the jars or on his way in. */
    settled: () => wine >= 0.98,
    /** Neither at the jars nor at the table yet. */
    crossing: () => wine > 0 && wine < 0.98,
    /** For the checks: where each head is, so that no two melt into one. */
    heads: () =>
      figures
        .filter((who) => who.root.visible)
        .map((who) => ({
          who: who.root.name,
          at: who.head.getWorldPosition(new T.Vector3()).toArray(),
        })),
    /** For the checks. */
    jugAt: () => ({ x: jug.position.x, z: jug.position.z, shown: jug.visible }),
    update(t: number, dt: number, him: Spot, w: Who) {
      const f = w.facts,
        quiet = talkedOf(f);
      // ── The lamps flicker.
      lamps(t, spare.set(him.x - shift.x, top, him.z - shift.z));
      lights.forEach((glow, i) => {
        glow.intensity = 7 * (0.85 + 0.15 * sin(t * 9.3 + i) * sin(t * 5.1));
      });

      // At dusk the men have gone home, and fireside.ts has whoever is left.
      const near = far(him, at(0, -6)) < 34 && !f.dusk && !w.fighting;
      for (const root of everyone) root.visible = near;
      // While they are out in the court, fight.ts moves them.
      if (w.fighting) {
        lent = true;
        medon.root.visible = jug.visible = stool.visible = disc.visible = drinks.visible = false;
        for (const goatling of goats) goatling.holder.visible = false;
        return;
      }
      if (lent) {
        lent = false;
        for (const who of figures) who.root.rotation.x = 0;
        medon.root.position.set(medonAt.x, ground(medonAt.x, medonAt.z), medonAt.z);
        for (const s of standers) s.who.root.position.set(s.home.x, ground(s.home.x, s.home.z), s.home.z);
      }
      // One of them may stay the night by the door, if Antinous has told him to.
      if (f.dusk && shadowed(f)) {
        const p = shadow.root.position;
        if (!satDown) {
          satDown = true;
          p.set(byDoor.x, ground(byDoor.x, byDoor.z), byDoor.z);
        }
        shadow.root.visible = far(p, old(33.4, -47)) > 0.5;
        if (heardIt) shadow.pose(t, slipsOut(old(33.4, -47), dt, at(0, 8), 2.6), dt);
        else {
          shadow.root.rotation.y = turned(shadow.root.rotation.y, toward(byDoor, him), dt * 2);
          shadow.pose(t, 0, dt, false, false, true);
          p.y = ground(byDoor.x, byDoor.z);
        }
      }
      up = ease(up, Number(w.rise), 5, dt);
      if (!w.rise && up < 0.01) up = 0;
      // His place is empty while he is still at sea.
      prince.root.visible = near && !f.away;
      disc.visible = near;
      moved.visible = far(him, at(0, -4)) < 75;
      for (const goatling of goats) goatling.holder.visible = near;

      // ── The court at its pleasures, none of it his.
      players.forEach((who, i) => {
        who.pose(t + i * 3, 0, dt, false, false, true);
        who.head.rotation.x = 0.3;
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
      const from = at(-3.6, 3.6),
        land_ = at(-6, 2);
      disc.position.set(
        from.x + (land_.x - from.x) * flight,
        home.y + (flight < 1 ? 1.1 - flight + 1.4 * sin(flight * Math.PI) : 0.08),
        from.z + (land_.z - from.z) * flight,
      );
      disc.rotation.set(0.2, t * 9 * Number(flight > 0 && flight < 1), 0);
      miller.pose(t, 0, dt, w.speaker === "Grinding woman", false, true);
      miller.arm.rotation.x = -1 + 0.3 * sin(t * 3);
      miller.right.rotation.x = -1 + 0.3 * cos(t * 3);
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
      servant.root.visible = f.jug === "" && !f.dusk;
      servant.root.rotation.y = turned(
        servant.root.rotation.y,
        far(him, servantAt) < 5 ? toward(servantAt, him) : 0.4,
        dt * 3,
      );
      servant.pose(t, 0, dt, w.speaker === "Servant");
      servant.root.rotation.x = 0.06 + 0.04 * sin(t * 1.4);
      if (!f.dusk && (f.jug === "" || w.carrying)) {
        // In her hands, or in his.
        if (f.jug === "") {
          jug.position.set(servantAt.x + 0.22, ground(servantAt.x, servantAt.z) + 0.95, servantAt.z + 0.35);
        } else {
          jug.position.set(him.x + 0.18, ground(him.x, him.z) + 0.85, him.z + 0.22);
        }
        jug.visible = true;
      } else jug.visible = false;

      // ── Melanthius at the jars. Wine takes him to the table, and he forgets.
      const cup = f.jug === "given" || f.fed,
        going = cup && wine < 0.98;
      // Whoever opens the page after the bread finds him at the table.
      if (!begun && f.fed) wine = 1;
      begun = true;
      wine = Math.min(1, wine + (cup ? (dt * 2.4) / wineLength : 0));
      const hereMel = wineAt(wine);
      melanthius.root.position.set(hereMel.x, ground(hereMel.x, hereMel.z), hereMel.z);
      const watching = far(him, hereMel) < 7 && !cup;
      melanthius.root.rotation.y = turned(
        melanthius.root.rotation.y,
        going ? toward(hereMel, hereMel.next) : cup ? -0.9 : watching ? toward(hereMel, him) : -0.5,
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
      // After the stool she comes to him.
      let steps = 0;
      const maidIs = maid.root.position;
      if (w.maidComes && far(him, maidIs) > 1.5)
        steps = maidGoes({ x: him.x, z: him.z }, dt, him, 2.6);
      else
        maid.root.rotation.y = turned(
          maid.root.rotation.y,
          far(him, maidIs) < 5 || f.struck ? toward(maidIs, him) : 0.3,
          dt * 3,
        );
      maid.pose(t, steps, dt, w.speaker === "Maid");

      // ── Melantho pours, and whatever she hears goes to Melanthius.
      const she = pourer.root.position,
        // Now and then she leans over to him, for whoever cares to look. She stays
        // there while Antinous has the stranger before him, or she would hide him.
        leans =
          wine >= 0.98 &&
          (f.struck || far(him, chiefAt) < 5.5 || sin(t * 0.45) > -0.2),
        spot = leans ? whisperAt : pourerAt,
        away = far(she, spot),
        gone = away < 0.05 ? 0 : Math.min(away, dt * 1.5);
      if (gone) {
        she.x += ((spot.x - she.x) / away) * gone;
        she.z += ((spot.z - she.z) / away) * gone;
      }
      pourer.root.rotation.y = turned(
        pourer.root.rotation.y,
        gone ? toward(she, spot) : leans ? toward(she, tableAt) : 0.9,
        dt * 4,
      );
      pourer.pose(t, gone, dt, false);
      pourer.root.rotation.x = leans && !gone ? 0.16 : 0;

      // ── At the servants' door, a cook with her back to the heat, or nobody.
      cook.root.visible = near && kept;
      cook.root.rotation.y = turned(
        cook.root.rotation.y,
        far(him, doorAt) < 5 ? toward(doorAt, him) : 0,
        dt * 3,
      );
      cook.pose(t, 0, dt, w.speaker === "Kitchen servant");

      // ── The tables. A man who has been talked about is looked at.
      const inside = inHall(him);
      // Whoever comes in by the front is looked at by all of them, until he begs.
      // By the servants' door, no one turns round before that.
      const foot = old(31.5, -60.5);
      const stared = f.in_hall && f.came === "front" && !f.fed,
        slipped = f.came === "door" && !f.fed;
      const looks = (from: Spot, face: number) =>
        stared || (inside && quiet && !slipped && far(him, from) < 7) ? toward(from, him) : face;
      for (const [who, spot, face, name] of [
        [mocker, mockerAt, -Math.PI / 2, "Eurymachus"],
        [kinder, kinderAt, Math.PI / 2, "Amphinomus"],
      ] as const) {
        who.root.rotation.y = turned(who.root.rotation.y, w.rise ? toward(spot, foot) : looks(spot, face), dt * (w.rise ? 5 : 2));
        seated(who, spot, t + spot.x, dt, w.speaker === name);
        if (who === mocker) laughs(who, laughing, t);
      }
      for (const s of seats) {
        const turn = w.rise ? toward(s.at, foot) : laughing ? toward(s.at, him) : looks(s.at, s.face);
        s.who.root.rotation.y = turned(s.who.root.rotation.y, turn, dt * (w.rise || laughing ? 5 : 2));
        const talk = !stared && sin(t * 0.55 + s.talks * 2.1) > 0.55;
        seated(s.who, s.at, t + s.talks, dt, talk && !w.rise);
        laughs(s.who, laughing, t + s.talks);
      }
      // ── Nobody stands near a beggar. They walk off as he comes, until the stool.
      standers.forEach((s, i) => {
        const p = s.who.root.position,
          beat = f.struck && !f.queen_heard && !f.word_sent;
        if (f.dusk) return;
        const sticks = i === 0 && f.struck && shadowed(f) && (f.in_court || f.in_hall);
        if (!beat && !sticks && !w.rise && far(him, s.spot) < 2.7) {
          const next = s.spot === s.home ? s.other : s.home;
          if (far(him, next) > far(him, s.spot)) s.spot = next;
        }
        const behind = sticks && far(p, him) > 2.5,
          moved = w.rise || beat
            ? 0
            : sticks
              ? behind ? s.goes({ x: him.x, z: him.z }, dt, him, 2.5) : 0
              : s.goes(s.spot, dt, him, 2.1);
        if (!moved) s.who.root.rotation.y = turned(s.who.root.rotation.y, toward(p, w.rise ? foot : him), dt * 5);
        s.who.pose(t + i * 2, moved, dt);
        laughs(s.who, laughing, t + i);
      });
      // Telemachus keeps his eyes on his cup, and does not let anyone see why.
      prince.root.rotation.y = turned(prince.root.rotation.y, w.rise ? toward(princeAt, foot) : Math.PI / 2, dt * 2);
      seated(prince, princeAt, t, dt, w.speaker === "Telemachus");
      prince.head.rotation.x = 0.42;
      if (f.struck && !w.rise) {
        prince.head.rotation.x = 0.6;
        prince.arm.rotation.x = -0.9;
      }
      // Antinous is at his ease until a beggar comes near.
      const closeIn = far(him, chiefAt) < 4.4;
      chief.root.rotation.y = turned(
        chief.root.rotation.y,
        w.rise
          ? toward(chiefAt, foot)
          : closeIn || w.cue === "stool" || f.struck
            ? toward(chiefAt, him)
            : -Math.PI / 2,
        dt * 3,
      );
      seated(chief, chiefAt, t, dt, w.speaker === "Antinous");
      laughs(chief, laughing * 0.8, t);
      // He holds the cup up, and only puts it down to throw the stool.
      drinks.visible = !f.gifts_hidden && !f.struck && w.cue !== "stool";
      if (drinks.visible) {
        chief.arm.rotation.x = -1.05 - 0.2 * Math.max(0, sin(t * 0.7));
        drinks.rotation.x = -chief.arm.rotation.x;
      }
      // ── The stool
      if (w.cue === "stool" && thrownAt < 0) {
        thrownAt = t;
        lands = { x: him.x - 0.3, z: him.z + 0.5 };
      }
      if (w.cue === "stool" && !landed && t >= thrownAt + FLIGHT) {
        landed = true;
        thud(0.7);
        laugh(0.9, 0.15);
      }
      // They laugh at him until he answers, or until they have had enough of it.
      if (w.cue === "hush" && laughing) silence();
      const since = t - thrownAt - FLIGHT;
      laughing =
        w.cue === "stool" && landed
          ? Math.min(1, since * 4) * Math.max(0, Math.min(1, 1.6 - since / 5))
          : w.cue === "hush" || laughing < 0.02
            ? 0
            : ease(laughing, 0, 2, dt);
      // The one blow throws out his arm.
      if (thrownAt >= 0 && t - thrownAt < 0.5) chief.arm.rotation.x = -2.2;
      if (f.dusk) stool.visible = false;
      else if (thrownAt >= 0) {
        const u = Math.min(1, (t - thrownAt) / FLIGHT),
          to = lands;
        stool.visible = true;
        stool.position.set(
          chiefAt.x + (to.x - chiefAt.x) * u,
          ground(chiefAt.x, chiefAt.z) + 1.3 + (0.1 - 1.3) * u + 1.3 * sin(u * Math.PI),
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

import * as T from "three";
import { human } from "../people/actors";
import {
  ball,
  box,
  cos,
  cyl,
  faces,
  group,
  land,
  randomSequence,
  scene,
  sin,
  stick,
  tau,
} from "../world/art";
import { rocks, top } from "../world/island";
import { goat } from "../world/square";
import { silverOlive } from "./silver";
import { pot } from "../world/scenery";
import { ridgeSpars, thatch } from "../world/thatch";
import {
  clear,
  ground,
  grows,
  solid,
  townGate,
  townHouses,
  townRoad,
  townSpring,
  wall,
  type Spot,
} from "./land";
import { joins } from "./crowd";
import { bush } from "./wayside";
import { step } from "./farmday";

// The road up to the town (issue #66): a spring on the way, a goatherd who
// is on his way to the hall, and the wall with its gate. The people at the
// gate know only what has reached them. Nothing here says so.
// Its own dice, so that drawing the town changes nothing drawn after it.
const luck = randomSequence(1717),
  choose = <A>(from: A[]) => from[Math.floor(luck(0, from.length))];
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
const wood = "#8a4f2e",
  dark = "#6b3a24",
  cream = ["#ffe9c6", "#fff0d4", "#f7dfb8", "#ffe3b8"],
  reed = ["#c99a4a", "#b88a3c", "#d6a95a"];

/** A house like the fisherman's at the bay: plaster gone to the stones at the
 * corners, a roof of tied reeds, a rough door. No two quite alike. */
export function house(
  h: { x: number; z: number; turn: number; size: number },
  n: number,
) {
  const y = ground(h.x, h.z),
    g = group(land, h.x, y, h.z, h.turn);
  g.scale.setScalar(h.size);
  const tone = ["#ffe4ae", "#f6d9a0", "#fbe0b0"][n % 3];
  box(g, tone, 0, 0.86, 0, 3.5, 1.76, 2.4);
  for (const s of [-1, 1]) {
    faces(g, tone, [
      [1.75 * s, 1.72, -1.2],
      [1.75 * s, 1.72, 1.2],
      [1.75 * s, 2.56, 0],
    ]);
    for (let i = 0; i < 4; i++)
      box(
        g,
        choose(rocks),
        s * 1.71,
        0.21 + 0.41 * i,
        1.14,
        luck(0.26, 0.4),
        0.38,
        0.28,
        luck(-0.05, 0.05),
      );
    const roof = group(g, 0, 2.6, 0);
    roof.scale.setScalar(0.57);
    roof.rotation.x = s * 0.499;
    thatch(roof, "c", s);
  }
  const ridge = group(g, 0, 0.22, 0);
  ridge.scale.setScalar(0.57);
  ridgeSpars(ridge, "c");
  for (let i = 0; i < 8; i++)
    box(
      g,
      choose(rocks),
      i * 0.45 - 1.55,
      0.14,
      1.21,
      0.43,
      luck(0.24, 0.42),
      0.2,
    );
  // The door is on the side that faces the road, off to one side.
  const d = n % 2 ? 0.55 : -0.55;
  box(g, "#82442a", d, 0.72, 1.23, 1.06, 1.44, 0.12);
  box(g, "#381f1e", d, 0.68, 1.3, 0.84, 1.32, 0.04);
  for (let i = 0; i < 5; i++)
    box(g, "#9b522a", d - 0.34 + i * 0.12, 0.68, 1.34, 0.11, 1.3, 0.05);
  box(g, "#42292a", -d * 1.5, 1.05, 1.22, 0.55, 0.55, 0.1);
  pot(g, d > 0 ? 1.45 : -1.45, 0, 1.7, 0.8);
  // He walks round it.
  const c = Math.cos(h.turn),
    sn = Math.sin(h.turn),
    w = 3.5 * h.size,
    dd = 2.4 * h.size;
  const corners = [
    [-w / 2, -dd / 2],
    [w / 2, -dd / 2],
    [-w / 2, dd / 2],
    [w / 2, dd / 2],
  ].map(([a, b]) => [h.x + a * c + b * sn, h.z - a * sn + b * c]);
  const xs = corners.map(([a]) => a),
    zs = corners.map(([, b]) => b);
  wall(Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs));
  return { g, door: d };
}

/** Stones laid by hand along a line, no two alike. */
export function dry(
  from: Spot,
  to: Spot,
  high: number,
  rand: ReturnType<typeof randomSequence>,
  blocking = true,
) {
  const long = far(from, to),
    n = Math.ceil(long / 0.55);
  for (let i = 0; i <= n; i++) {
    const u = i / n,
      x = from.x + (to.x - from.x) * u + rand(-0.06, 0.06),
      z = from.z + (to.z - from.z) * u + rand(-0.06, 0.06),
      y = ground(x, z),
      a = Math.atan2(to.x - from.x, to.z - from.z);
    for (let k = 0; k < Math.round(high / 0.4); k++)
      box(
        land,
        choose(rocks),
        x + (k % 2) * 0.12,
        y + 0.18 + k * 0.38,
        z,
        0.62 + rand(0, 0.16),
        0.36 + rand(0, 0.08),
        0.5,
        a + rand(-0.2, 0.2),
      );
    if (blocking && i % 2 === 0) solid(x, z, 0.4);
  }
}

export function townside() {
  const rand = luck;

  // ───────── The spring: a basin cut in the hill, a trough below it
  const sy = townSpring.y,
    sx = townSpring.x,
    sz = townSpring.z,
    basin = group(land, sx, sy, sz, -0.3);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * tau;
    box(
      basin,
      choose(rocks),
      1.05 * cos(a),
      0.2,
      0.9 * sin(a) - 0.2,
      0.5,
      0.4,
      0.4,
      a,
    );
  }
  cyl(basin, "#16707f", 0, 0.28, -0.2, 0.92, 0.92, 0.04, 14);
  cyl(basin, "#2fb9bd", 0.04, 0.31, -0.18, 0.62, 0.62, 0.02, 12);
  // The rock it comes out of, and the trough that carries the water down.
  for (let i = 0; i < 7; i++)
    box(
      basin,
      choose(rocks),
      -1.1 + i * 0.38,
      0.55 + 0.25 * sin(i * 1.7),
      -1.5 + 0.1 * sin(i),
      0.62,
      0.9 + 0.3 * sin(i * 2.4),
      0.7,
      i,
    );
  stick(basin, "#2fb9bd", [0.1, 0.9, -1.3], [0.1, 0.4, -0.6], 0.07, 0.05);
  for (let i = 0; i < 4; i++) {
    box(basin, choose(rocks), 2.3, 0.14, 0.5 + i * 0.58, 0.5, 0.28, 0.6);
    box(basin, choose(rocks), 3.1, 0.14, 0.5 + i * 0.58, 0.5, 0.28, 0.6);
  }
  box(basin, "#16707f", 2.7, 0.2, 1.3, 0.55, 0.05, 2.3);
  for (const p of [-1.3, 0.2, 1.4])
    box(basin, choose(rocks), 2.7, 0.14, 1.3 + p * 1.2, 0.5, 0.28, 0.6);
  solid(sx, sz - 0.2, 1.2);
  solid(sx + 2.7 * Math.cos(0.3), sz + 1.4, 0.9);
  // An olive over it, a second on the bank, and bushes where the water spills.
  silverOlive(sx + 2.6, ground(sx + 2.6, sz - 2.6), sz - 2.6, 1.3);
  grows(sx + 2.6, sz - 2.6, 1.7, 0.4);
  silverOlive(sx + 5.4, ground(sx + 5.4, sz - 5), sz - 5, 1.1);
  grows(sx + 5.4, sz - 5, 1.5, 0.4);
  for (const [dx, dz, s] of [
    [3.8, 0.6, 0.55],
    [-1.8, -2.4, 0.6],
    [4.4, 2.8, 0.5],
  ])
    bush(sx + dx, ground(sx + dx, sz + dz), sz + dz, s, dx);
  // Where the goats have worn the ground to the water.
  for (let i = 0; i < 6; i++)
    ball(
      land,
      choose(rocks),
      sx - 2.2 + rand(-0.8, 0.8),
      sy + 0.05,
      sz + 1.6 + rand(-0.8, 0.8),
      0.18,
      0.1,
      0.16,
      i,
    );

  // ───────── The goatherd, and the goats he waters
  const herder = human("goatherd"),
    here = { x: sx - 2.5, z: sz + 0.9 },
    me = herder.root.position;
  me.set(here.x, ground(here.x, here.z), here.z);
  herder.root.rotation.y = Math.PI * 0.5;
  herder.root.traverse((part) => (part.castShadow = false));
  const flock = [0, 1, 2, 0].map((kind, i) => {
    const before = scene.children.length,
      pose = goat(kind),
      parts = scene.children.slice(before),
      holder = group(scene);
    holder.add(...parts);
    const at = {
      x: sx - 0.8 + 0.9 * i + rand(-0.5, 0.5),
      z: sz + 2.3 + rand(-0.6, 0.9),
    };
    joins(at, 0.35, () => state !== "gone" || far(at, townGate) > 1.8);
    return { at, turn: i * 1.9 + 0.4, pose, parts, holder };
  });

  // ───────── The wall, and the gate in it
  const gx = townGate.x,
    gz = townGate.z,
    gap = 1.55;
  dry({ x: gx, z: gz + gap }, { x: gx + 0.4, z: gz + 8 }, 1.3, rand);
  dry({ x: gx, z: gz - gap }, { x: gx + 0.2, z: gz - 10 }, 1.3, rand, false);
  const post = (s: number) => {
    const x = gx,
      z = gz + s * (gap + 0.1),
      y = ground(x, gz + s * (gap + 0.4)) - 0.2;
    box(land, "#fff0d4", x, y + 1.3, z, 0.8, 2.9, 0.8);
    for (let k = 0; k < 4; k++)
      box(
        land,
        choose(rocks),
        x + 0.02,
        y + 0.2 + k * 0.7,
        z,
        0.9,
        0.5,
        0.88,
        k,
      );
    solid(x, z, 0.6);
  };
  post(-1);
  post(1);
  box(land, wood, gx, ground(gx, gz) + 2.85, gz, 0.5, 0.3, gap * 2 + 1.6);
  box(land, dark, gx, ground(gx, gz) + 3.1, gz, 0.4, 0.14, gap * 2 + 2);

  // ───────── A few houses along the road, doors toward it
  townHouses.forEach((h, n) => house(h, n));

  for (const [dx, dz, s] of [
    [6.2, 4.4, 0.5],
    [2.6, 3.6, 0.5],
  ])
    bush(gx + dx, ground(gx + dx, gz + dz), gz + dz, s, dz);

  // ───────── The people at the gate. They know what has reached them.
  const woman = human("maid"),
    child = human("hand"),
    keeper = human("servant"),
    womanAt = { x: gx + 2.7, z: gz - 3.6 },
    keeperAt = { x: gx - 1.6, z: gz + 1.5 };
  child.root.scale.multiplyScalar(0.62);
  for (const who of [woman, child, keeper])
    who.root.traverse((part) => (part.castShadow = false));
  keeper.root.position.set(
    keeperAt.x,
    ground(keeperAt.x, keeperAt.z),
    keeperAt.z,
  );
  keeper.root.rotation.y = 1.6;
  const her = { ...womanAt },
    kid = { x: womanAt.x + 0.9, z: womanAt.z + 0.5 },
    keep = { ...keeperAt };
  const turnTo = (from: number, to: number, k: number) => {
    const a = to - from;
    return from + Math.atan2(sin(a), cos(a)) * Math.min(1, k);
  };

  // ───────── What happens as he comes
  let state: "waiting" | "leading" | "gone" = "waiting",
    runs = false,
    kickedAt = -9,
    along = 0;
  const length = townRoad.getLength();
  let goal = 0;
  // Where on the road he is, so that the goatherd goes up it from there.
  for (let s = 0, best = Infinity; s < length; s += 0.5) {
    const p = townRoad.getPointAt(s / length),
      d = far(p, here);
    if (d < best) [best, goal] = [d, s];
  }
  along = goal;

  return {
    herder: me,
    keeper: keeper.root.position,
    near: (him: Spot) => state === "waiting" && far(him, me) < 3.3,
    /** He has seen a face he knows, from as far off as anyone can. Nobody goes by
     * him unseen. */
    knows: (him: Spot) =>
      state === "waiting" && (far(him, me) < 6 || him.z < me.z),
    /** He leaves his goats where they are, and runs to tell them in the town. */
    runs: () => {
      state = "leading";
      runs = true;
    },
    /** The page was opened after he had gone. */
    left: () => {
      state = "gone";
      runs = true;
      me.y = -50;
    },
    gone: () => state === "gone",
    /** The scene is over: he drives them on up the road. */
    leads: () => (state = state === "waiting" ? "leading" : state),
    kick: (t: number) => (kickedAt = t),
    /** For the check: where he and the gate keeper stand. */
    at: () => ({
      herder: { x: me.x, z: me.z },
      keeper: { ...keep },
      state,
    }),
    update(
      t: number,
      dt: number,
      him: Spot,
      speaking: string,
      /** What came of the spring: endured, answered or knew. */
      bore: string,
      talking: boolean,
    ) {
      // The goatherd, first.
      const kicked = t - kickedAt;
      let moved = 0;
      if (state === "waiting") {
        const near = far(him, me) < 7;
        herder.root.rotation.y = turnTo(
          herder.root.rotation.y,
          near
            ? Math.atan2(him.x - me.x, him.z - me.z)
            : 1.2 + 0.3 * sin(t * 0.3),
          dt * 5,
        );
      } else if (state === "leading") {
        along = Math.min(length, along + dt * (runs ? 5.4 : 1.9));
        const p = townRoad.getPointAt(along / length),
          before = { x: me.x, z: me.z },
          q = townRoad.getPointAt(Math.min(1, (along + 1) / length));
        me.set(p.x, ground(p.x, p.z), p.z);
        moved = far(before, p);
        herder.root.rotation.y = turnTo(
          herder.root.rotation.y,
          Math.atan2(q.x - p.x, q.z - p.z),
          dt * 8,
        );
        // When he runs, caught.ts has him from here on, beside the suitors.
        if (along >= length - (runs ? 6.4 : 0.3)) {
          state = "gone";
          me.y = -50;
        }
      }
      herder.root.visible = state !== "gone";
      // A kick is a lean back and a swing of the whole body.
      const kick =
        kicked >= 0 && kicked < 0.7 ? Math.sin((kicked / 0.7) * Math.PI) : 0;
      herder.root.rotation.x = -0.35 * kick;
      herder.pose(t, moved, dt, speaking === "Melanthius");
      herder.root.rotation.x = -0.35 * kick;
      // The goats keep to him, a little behind.
      flock.forEach((g, i) => {
        const lead = state !== "waiting" && !runs,
          p = lead
            ? townRoad.getPointAt(
                Math.max(0, Math.min(1, (along - 1.4 - i * 0.9) / length)),
              )
            : undefined,
          want = p
            ? { x: p.x + 0.5 * sin(i * 2.3), z: p.z + 0.4 * cos(i * 1.9) }
            : {
                x: sx - 0.8 + 0.9 * i + 0.4 * sin(t * 0.2 + i),
                z: sz + 2.3 + 0.3 * cos(t * 0.17 + i),
              };
        const before = { ...g.at },
          k = Math.min(1, dt * (lead ? 3.2 : 0.8));
        g.at.x += (want.x - g.at.x) * k;
        g.at.z += (want.z - g.at.z) * k;
        const m = far(before, g.at) / Math.max(dt, 1e-3) > 0.4;
        const alive = state !== "gone" || far(g.at, townGate) > 1.8;
        g.pose(t, g.at.x, g.at.z, m, alive);
        g.parts[0].rotation.y = m
          ? Math.atan2(g.at.x - before.x, g.at.z - before.z)
          : g.turn + 0.3 * sin(t * 0.4 + i);
        g.holder.position.y = ground(g.at.x, g.at.z) - top;
      });

      // The people at the gate. Where they stand depends on what was said at
      // the spring, and on nothing else.
      const close = far(him, her) < 9;
      let shy = 0;
      if (bore === "answered" || bore === "knew") shy = close ? 1 : 0;
      const drawn = { x: womanAt.x + 0.6 * shy, z: womanAt.z - 1.6 * shy };
      her.x += (drawn.x - her.x) * Math.min(1, dt * 3);
      her.z += (drawn.z - her.z) * Math.min(1, dt * 3);
      kid.x += (her.x + 0.5 - kid.x) * Math.min(1, dt * 3);
      kid.z += (her.z + 0.4 - kid.z) * Math.min(1, dt * 3);
      woman.root.position.set(her.x, ground(her.x, her.z), her.z);
      child.root.position.set(kid.x, ground(kid.x, kid.z), kid.z);
      // Away from an old man who answers back. Towards a stranger otherwise.
      woman.root.rotation.y = turnTo(
        woman.root.rotation.y,
        shy > 0.2
          ? Math.atan2(her.x - him.x, her.z - him.z)
          : close
            ? Math.atan2(him.x - her.x, him.z - her.z)
            : 2.2,
        dt * 4,
      );
      child.root.rotation.y = turnTo(
        child.root.rotation.y,
        shy > 0.2
          ? woman.root.rotation.y
          : Math.atan2(him.x - kid.x, him.z - kid.z),
        dt * 4,
      );
      woman.pose(t, 0, dt, false);
      child.pose(t + 2, 0, dt, false);
      // The man at the gate gets out of the way of men with spears. Otherwise he
      // nods, and stays where he is.
      const flees = bore === "knew",
        hurry = { x: gx - 9, z: gz - 6 };
      const kp = keeper.root.position;
      let run = 0;
      if (flees && far(kp, hurry) > 0.5) run = step(keeper, hurry, dt, him, 3.6);
      else if (!flees && far(kp, keeperAt) < 0.1)
        keeper.root.rotation.y = turnTo(
          keeper.root.rotation.y,
          far(him, keeperAt) < 8
            ? Math.atan2(him.x - keeperAt.x, him.z - keeperAt.z)
            : 1.6,
          dt * 4,
        );
      keep.x = kp.x;
      keep.z = kp.z;
      keeper.pose(t, run, dt, speaking === "Gatekeeper" && talking);
      if (far(kp, hurry) < 0.6) keeper.root.visible = false;
    },
  };
}

/** Is there room at this spot? For the check. */
export const roomAt = (x: number, z: number) => clear(x, z);

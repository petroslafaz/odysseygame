import * as T from "three";
import {
  ball,
  box,
  choose,
  cos,
  cyl,
  faces,
  group,
  land,
  plants,
  randomSequence,
  shade,
  sin,
  stick,
} from "../world/art";
import { rocks } from "../world/island";
import { olive } from "../world/olive";
import { cypress, pot, tuft } from "../world/scenery";
import { ridgeSpars, thatch } from "../world/thatch";
import {
  cave,
  cliff,
  ground,
  grows,
  hutAt,
  road,
  sand,
  shore,
  solid,
} from "./land";
import { bush } from "./wayside";

// The first place he sees is a small one: rock, steps, boat and water close
// on every side, and somebody's roof at the top of the steps.
const wood = "#7c4526",
  vine = ["#839e3b", "#9fb74a", "#6c8a33", "#b3c456"];

export function cove() {
  const rand = randomSequence(1396);
  edge(rand);
  boulders(rand);
  hut(rand);
  // Green over the rock, framing him on the side where the cliff comes round.
  for (const [x, z, k] of [
    [7.7, 1.9, 1.02],
    [8.9, -8.3, 0.85],
    [10.4, -3.1, 1.1],
  ]) {
    olive(x, ground(x, z) - 0.05, z, k);
    grows(x, z, k, 0.5);
  }
  for (const [x, z, h] of [
    [9.4, -11.6, 4.8],
    [10.2, -11.2, 3.6],
    [-6.6, -8.4, 4.4],
    [-7.3, -9.2, 5.4],
  ])
    cypress(x, z, h, ground(x, z) - 0.05);
  for (const [x, z, s] of [
    [6.3, 4.9, 0.75],
    [5.2, 5.9, 0.6],
    [7.2, 3.9, 0.7],
    [6.6, -0.9, 0.42],
    [1.3, -5.9, 0.42],
    [0.9, -7.2, 0.5],
    [0.7, -9.4, 0.7],
    [3.2, -9.6, 0.5],
    [-5.4, -5.3, 0.6],
    [4.4, 0.2, 0.36],
  ])
    bush(x, Math.max(0, ground(x, z)) - 0.05, z, s, x * 3);
  // Stray grass at the foot of the rock, thick in places and then none.
  for (let i = 0; i < 420; i++) {
    const p = cliff.getPointAt(rand(0.12, 0.93)),
      x = p.x + rand(-1.9, 0.2),
      z = p.z + rand(0, 1.9);
    if (!sand(x, z) || shore(x, z) < 1.2 || sin(x * 1.7 + z) < 0.1) continue;
    if (Math.hypot(x - cave.x, z - cave.z) < 3.2) continue;
    if (onSteps(x, z, 2.1)) continue;
    tuft(x, 0.02, z, rand(0.11, 0.34));
  }
  for (let i = 0; i < 240; i++) {
    const x = rand(-7, 7),
      z = rand(-5, 6),
      w = rand(0.03, 0.12);
    if (!sand(x, z) || shore(x, z) < 0.3 || onSteps(x, z, 1.8)) continue;
    ball(
      land,
      choose(["#ce9964", "#ffe6b6", "#e0a976", "#ffefbd"]),
      x,
      0.03,
      z,
      w,
      w * 0.2,
      w * 0.6,
      i,
      true,
    );
  }
}
const treads = road.getSpacedPoints(120).filter((p) => p.y < 2.5);
const onSteps = (x: number, z: number, near: number) =>
  treads.some((p) => Math.hypot(p.x - x, p.z - z) < near);

type Rand = ReturnType<typeof randomSequence>;

/** The rock the sand ends at: three courses of it, low ones in front. */
function edge(rand: Rand) {
  const long = cliff.getLength();
  for (let s = 0; s < long; s += rand(0.66, 0.92)) {
    const p = cliff.getPointAt(s / long),
      t = cliff.getTangentAt(s / long),
      // Away from the sand.
      out = { x: t.z, z: -t.x };
    if (onSteps(p.x, p.z, 2.2)) continue;
    if (Math.abs(p.x - cave.x) < 3.3 && p.z < -3) continue;
    if (shore(p.x, p.z) < -0.6) continue;
    const high = Math.max(
      0.7,
      ground(p.x + out.x * 1.5, p.z + out.z * 1.5) + rand(-0.12, 0.3),
    );
    for (let k = 0; k < 3; k++) {
      const h = high * [rand(0.25, 0.5), rand(0.66, 0.92), 1.04][k],
        off = 0.42 * k - 0.32,
        slip = rand(-0.25, 0.25);
      ball(
        land,
        choose(rocks),
        p.x + out.x * off + t.x * slip,
        h * 0.47 - 0.08,
        p.z + out.z * off + t.z * slip,
        rand(0.6, 0.98),
        h * 0.6,
        rand(0.62, 1.05),
        rand(0, 3),
      ).rotation.z = rand(-0.18, 0.18);
    }
    shade(p.x - out.x * 0.75, 0.02, p.z - out.z * 0.75, 1.5, 1.2, 0.21);
    solid(p.x, p.z, 0.72);
  }
}

/** Loose rock in the shallows and at both ends of the sand. */
function boulders(rand: Rand) {
  for (const [x, z, w] of [
    [-3.6, 5.6, 0.72],
    [-6.9, 0.4, 0.8],
    [-7.8, -2.2, 1.15],
    [-8.6, 1.2, 0.7],
    [-6.6, 6.4, 1.2],
    [3.9, 6.2, 0.85],
    [6.6, 6.6, 1.3],
    [0.6, 7.6, 0.55],
    [-9.2, -4.6, 1.5],
  ])
    for (let i = 0; i < 6; i++) {
      const a = x + (i ? rand(-w, w) : 0),
        b = z + (i ? rand(-w, w) : 0),
        s = i ? rand(0.11, w * 0.6) : w;
      ball(
        land,
        choose(rocks),
        a,
        -0.06,
        b,
        s,
        s * rand(0.6, 1.2),
        s * 0.88,
        rand(0, 3),
      );
      shade(a, 0, b, s * 1.44, s * 1.33);
      if (s > 0.32) solid(a, b, s * 0.72);
    }
}

// A fisherman's hut, shut up for the day, with a vine over its door. Invented:
// Homer leaves the harbour empty. The two ways part in front of it.
function hut(rand: Rand) {
  const { x, z } = hutAt,
    y = ground(x, z),
    g = group(land, x, y, z, -0.1);
  shade(x, y + 0.02, z + 0.2, 3.3, 2.4, 0.5);
  box(g, "#ffe4ae", 0, 0.86, 0, 3.5, 1.76, 2.4);
  for (const s of [-1, 1]) {
    faces(g, "#ffde9e", [
      [1.75 * s, 1.72, -1.2],
      [1.75 * s, 1.72, 1.2],
      [1.75 * s, 2.56, 0],
    ]);
    // Stones at the corners and along the foot, where the plaster has gone.
    for (let i = 0; i < 4; i++)
      box(
        g,
        choose(rocks),
        s * 1.71,
        0.21 + 0.41 * i,
        1.14,
        rand(0.26, 0.4),
        0.38,
        0.28,
        rand(-0.05, 0.05),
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
      rand(0.24, 0.42),
      0.2,
    );
  box(g, "#82442a", -0.55, 0.72, 1.23, 1.06, 1.44, 0.12);
  box(g, "#381f1e", -0.55, 0.68, 1.3, 0.84, 1.32, 0.04);
  for (let i = 0; i < 5; i++)
    box(g, "#9b522a", -0.89 + i * 0.12, 0.68, 1.34, 0.11, 1.3, 0.05);
  box(g, "#f5ce95", -0.55, 0.06, 1.5, 1.24, 0.14, 0.5);
  box(g, "#42292a", 0.85, 1.05, 1.22, 0.6, 0.6, 0.1);
  box(g, "#367573", 0.42, 1.05, 1.28, 0.27, 0.64, 0.07);
  box(g, "#367573", 1.28, 1.05, 1.28, 0.27, 0.64, 0.07);
  // Two posts, a few rafters, and the vine that has had its way with them.
  for (const px of [-1.75, 0.62]) {
    stick(g, wood, [px, 0, 2.62], [px, 1.86, 2.58], 0.09, 0.075);
    box(g, "#8c512c", px, 1.8, 1.95, 0.13, 0.12, 1.6);
  }
  for (let i = 0; i < 5; i++)
    box(g, "#804223", -0.57, 1.88, 1.4 + i * 0.3, 2.9, 0.09, 0.11);
  for (let i = 0; i < 58; i++) {
    const vx = -0.57 + rand(-1.6, 1.6),
      vz = rand(1.35, 2.95),
      hang = vz > 2.6 && rand() < 0.4 ? rand(0.1, 0.5) : 0;
    ball(
      plants,
      choose(vine),
      x + vx * cos(0.1) - vz * sin(0.1),
      y + rand(1.86, 2.08) - hang,
      z + vz * cos(0.1) + vx * sin(0.1),
      0.29,
      0.16,
      0.23,
      i,
      true,
    );
    if (i % 5 === 0) ball(g, "#583462", vx, 1.68 - hang, vz, 0.075, 0.17, 0.09);
  }
  // What he left outside: jars, a bench, floats, and his net up to dry.
  pot(g, -1.4, 0, 1.75, 0.85);
  pot(g, -1.95, 0, 2.05, 0.55);
  pot(g, 1.75, 0, 1.75, 0.95);
  box(g, "#9b5a30", 0.75, 0.42, 1.62, 1.05, 0.09, 0.36);
  for (const s of [-1, 1])
    box(g, "#7c4526", 0.75 + s * 0.4, 0.2, 1.62, 0.1, 0.4, 0.3);
  ball(g, "#e8a54a", 0.55, 0.53, 1.6, 0.14, 0.09, 0.11);
  const post = 2.75;
  stick(g, wood, [post, 0, 0.8], [post + 0.05, 1.7, 0.8], 0.07, 0.05);
  stick(g, "#e2b76c", [1.72, 1.5, 1.12], [post + 0.05, 1.6, 0.8], 0.02);
  for (let i = 0; i <= 7; i++) {
    const u = i / 7,
      nx = 1.8 + u * 0.9,
      top = 1.5 + 0.1 * u - 0.12 * sin(u * Math.PI);
    stick(
      g,
      "#c9a26a",
      [nx, top, 1.1 - u * 0.3],
      [nx + 0.05, 0.4 + 0.2 * sin(i * 1.4) ** 2, 1.16 - u * 0.3],
      0.014,
      0.014,
      3,
    );
    if (i < 6)
      stick(
        g,
        "#c9a26a",
        [1.8, 1.4 - i * 0.16, 1.12],
        [2.72, 1.5 - i * 0.17, 0.82],
        0.012,
        0.012,
        3,
      );
  }
  for (const [fx, fz] of [
    [2.1, 1.25],
    [2.4, 1.4],
    [2.3, 1.05],
  ])
    cyl(g, "#c8662f", fx, 0.09, fz, 0.13, 0.13, 0.12, 8);
  for (const [sx, sz, r] of [
    [-0.9, 0, 1.5],
    [0.9, 0, 1.5],
    [-1.6, 1.9, 0.55],
    [0.62, 2.6, 0.2],
    [0.8, 1.6, 0.5],
    [2.3, 1, 0.65],
  ])
    solid(x + sx, z + sz, r);
}

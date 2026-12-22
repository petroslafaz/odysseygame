import * as T from "three";
import {
  ball,
  box,
  choose,
  cos,
  group,
  land,
  plants,
  randomSequence,
  scene,
  sin,
  stick,
  tau,
} from "../world/art";
import { rocks } from "../world/island";
import { smokePoint } from "../world/scenery";
import { herd, type Pig } from "./herd";
import {
  backGap,
  farm,
  gate,
  ground,
  herdAt,
  solid,
  sties,
  terraces,
  wall,
  type Spot,
} from "./land";

const thorn = ["#4f5d2c", "#66702f", "#3f4d2a", "#7a7a3a"],
  oak = ["#4a2f22", "#5b3a27", "#3c2720"],
  reed = ["#c79a4c", "#b5873f", "#d8b063"];

/** A run of rough stones from one spot to another. */
function stones(
  a: Spot,
  b: Spot,
  high: number,
  thick: number,
  rand: ReturnType<typeof randomSequence>,
  /** Where along it the stones have come down, 0 whole to 1 gone. */
  fallen = (_: number) => 0,
) {
  const long = Math.hypot(b.x - a.x, b.z - a.z),
    turn = Math.atan2(b.x - a.x, b.z - a.z),
    n = Math.max(1, Math.round(long / 0.52));
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n,
      x = a.x + (b.x - a.x) * u,
      z = a.z + (b.z - a.z) * u,
      left = high * (1 - fallen(u));
    if (left < 0.12) {
      if (rand() < 0.6) {
        const s = rand(0.12, 0.3),
          fx = x + rand(-0.9, 0.9),
          fz = z + rand(-0.2, 1.3);
        ball(land, choose(rocks), fx, ground(fx, fz), fz, s, s * 0.7, s, i);
      }
      continue;
    }
    const y = ground(x, z),
      rows = Math.max(1, Math.round(left / 0.36));
    for (let j = 0; j < rows; j++)
      box(
        land,
        choose(rocks),
        x + rand(-0.04, 0.04),
        y - 0.08 + (j + 0.5) * (left / rows),
        z + rand(-0.04, 0.04),
        thick * rand(0.86, 1.08),
        (left / rows) * 1.02,
        0.62,
        turn + rand(-0.09, 0.09),
      );
  }
}

/** Homer's yard (Od. 14): a high wall topped with thorn, stakes of split oak
 *  outside it, twelve sties within, and the boars left to sleep outside. */
export function homestead() {
  const rand = randomSequence(1412);
  const x0 = farm.x - farm.w + 0.2,
    x1 = farm.x + farm.w - 0.2,
    z0 = farm.z - farm.d + 0.2,
    z1 = farm.z + farm.d - 0.2;
  const runs: [Spot, Spot][] = [
    [
      { x: x0, z: z1 },
      { x: gate.x - gate.r, z: z1 },
    ],
    [
      { x: gate.x + gate.r, z: z1 },
      { x: x1, z: z1 },
    ],
    [
      { x: x1, z: z1 },
      { x: x1, z: z0 },
    ],
    [
      { x: x0, z: z0 },
      { x: x0, z: backGap.z - backGap.r },
    ],
    [
      { x: x0, z: backGap.z + backGap.r },
      { x: x0, z: z1 },
    ],
  ];
  for (const [a, b] of runs) {
    stones(a, b, 1.35, 0.7, rand);
    wall(
      Math.min(a.x, b.x) - 0.45,
      Math.min(a.z, b.z) - 0.45,
      Math.max(a.x, b.x) + 0.45,
      Math.max(a.z, b.z) + 0.45,
    );
    const long = Math.hypot(b.x - a.x, b.z - a.z),
      across = a.z === b.z;
    for (let i = 0; i < long * 2.6; i++) {
      const u = rand(),
        x = a.x + (b.x - a.x) * u,
        z = a.z + (b.z - a.z) * u;
      ball(
        plants,
        choose(thorn),
        x + rand(-0.2, 0.2),
        ground(x, z) + 1.38 + rand(0, 0.16),
        z + rand(-0.2, 0.2),
        rand(0.22, 0.42),
        rand(0.16, 0.28),
        rand(0.22, 0.4),
        i,
        true,
      );
    }
    // Split oak, close together, along the front and the west side.
    if (a.x === x1) continue;
    for (let i = 0; i < long / 0.42; i++) {
      const u = (i + 0.5) / (long / 0.42),
        x = a.x + (b.x - a.x) * u - (across ? 0 : 0.62),
        z = a.z + (b.z - a.z) * u + (across ? 0.62 : 0),
        y = ground(x, z),
        h = rand(0.75, 1.15);
      stick(
        land,
        choose(oak),
        [x, y - 0.1, z],
        [x + rand(-0.06, 0.06), y + h, z + rand(-0.06, 0.06)],
        0.1,
        0.05,
        5,
      );
    }
  }
  for (const s of [-1, 1]) {
    const x = gate.x + s * gate.r,
      y = ground(x, z1);
    box(land, "#6d4129", x, y + 1.05, z1, 0.3, 2.2, 0.34);
    ball(land, "#f1dfbd", x, y + 2.3, z1, 0.26, 0.2, 0.22, s);
    for (const t of [-1, 1])
      stick(
        land,
        "#fff3d6",
        [x + t * 0.1, y + 2.24, z1 + 0.14],
        [x + t * 0.26, y + 2.42, z1 + 0.3],
        0.045,
        0.012,
        5,
      );
  }

  const sows: Pig[] = [];
  for (const { x, z, w, d, side } of sties) {
    const back = x - side * (w / 2),
      front = x + side * (w / 2);
    stones(
      { x: back, z: z - d / 2 },
      { x: front, z: z - d / 2 },
      0.62,
      0.34,
      rand,
    );
    stones(
      { x: back, z: z + d / 2 },
      { x: front, z: z + d / 2 },
      0.62,
      0.34,
      rand,
    );
    // The front is low enough to look over.
    stones(
      { x: front, z: z - d / 2 },
      { x: front, z: z + d / 2 },
      0.46,
      0.34,
      rand,
    );
    wall(x - w / 2 - 0.3, z - d / 2 - 0.3, x + w / 2 + 0.3, z + d / 2 + 0.3);
    // A reed lean-to over the back, where they lie down.
    const roof = group(land, back + side * 0.55, ground(x, z) + 1.16, z);
    roof.rotation.z = side * -0.3;
    for (let i = 0; i < 7; i++)
      box(
        roof,
        choose(reed),
        0,
        rand(-0.02, 0.03),
        (i - 3) * (d / 7),
        1.5,
        0.13,
        d / 7 + 0.03,
        rand(-0.03, 0.03),
      );
    for (const s of [-1, 1])
      stick(
        land,
        "#6d4129",
        [back + side * 1.1, ground(x, z), z + s * (d / 2 - 0.12)],
        [back + side * 1.1, ground(x, z) + 1, z + s * (d / 2 - 0.12)],
        0.07,
      );
    for (let i = 0; i < 9; i++)
      sows.push({
        x: x + side * (-0.95 + (i % 3) * 0.95) + rand(-0.12, 0.12),
        z: z + (Math.floor(i / 3) - 1) * (d / 3.6) + rand(-0.1, 0.1),
        size: rand(0.66, 0.86),
        shy: false,
      });
  }
  // The youngest get under the walls and have the run of the yard.
  const young: Pig[] = Array.from({ length: 9 }, () => ({
    x: gate.x + rand(-1.7, 1.7),
    z: rand(-46, -35.5),
    size: rand(0.36, 0.46),
    shy: true,
  }));
  const boars: Pig[] = [];
  for (let i = 0; i < 46; i++) {
    const a = rand(0, tau),
      far = Math.sqrt(rand());
    boars.push({
      x: herdAt.x + far * herdAt.w * cos(a),
      z: herdAt.z + far * herdAt.d * sin(a),
      size: rand(0.72, 1.02),
      shy: true,
    });
  }
  const herds = [
    herd(sows, "#fc9a7c"),
    herd(young, "#ffb294"),
    herd(boars.slice(0, 26), "#a9694f", "#4d2f2c"),
    herd(boars.slice(26), "#e58d6c", "#7a4536"),
  ];

  const smoke = rising();
  return (t: number, dt: number, him: Spot) => {
    for (const update of herds) update(t, dt, him);
    smoke(t);
  };
}

// Eumaeus's fire. It shows where he lives from a long way down the hill.
function rising() {
  const material = new T.MeshBasicMaterial({
    color: "#fff3df",
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
  });
  const geometry = new T.IcosahedronGeometry(1),
    base = { x: 13.5 + smokePoint.x, z: -45.5 + smokePoint.z };
  const puffs = Array.from({ length: 11 }, () => {
    const m = new T.Mesh(geometry, material);
    scene.add(m);
    return m;
  });
  return (t: number) =>
    puffs.forEach((m, i) => {
      const u = (t * 0.045 + i / puffs.length) % 1;
      m.position.set(
        base.x + u * 3.4 + 0.3 * sin(t * 0.7 + i * 2),
        farm.y + 2.6 + u * 11,
        base.z + 0.2 * cos(t * 0.5 + i),
      );
      m.scale.setScalar(
        sin(Math.min(1, u * 1.12) * Math.PI) * (0.35 + u * 0.95),
      );
    });
}

/** Terraces cut for vines, and nobody has mended them in twenty years. */
export function neglected() {
  const rand = randomSequence(20);
  for (const { x0, x1, z, gap } of terraces) {
    const a = { x: x0, z },
      b = { x: x1, z: z + 0.5 };
    const hole = (u: number) =>
      Math.max(0, 1.15 - Math.abs(u - gap) * 7) + 0.22 * sin(u * 23) ** 2;
    stones(a, b, 0.95, 0.55, rand, hole);
    const long = x1 - x0,
      edge = 1.15 / 7;
    // He can step through where it has come down.
    wall(x0 - 0.3, z - 0.4, x0 + long * (gap - edge), z + 0.8);
    wall(x0 + long * (gap + edge), z - 0.4, x1 + 0.3, z + 0.8);
    // Dead vines, some still on their stakes.
    for (let i = 0; i < long / 1.15; i++) {
      const x = x0 + 0.6 + i * 1.15,
        vz = z - 1.5 + rand(-0.15, 0.15),
        y = ground(x, vz),
        lean = rand() < 0.35 ? rand(0.5, 1) : rand(-0.12, 0.12);
      if (rand() < 0.18) continue;
      stick(
        land,
        "#8a6a4c",
        [x, y - 0.05, vz],
        [x + lean, y + 1.15 - Math.abs(lean) * 0.6, vz],
        0.055,
        0.04,
        5,
      );
      for (let k = 0; k < 3; k++)
        stick(
          land,
          "#5c4233",
          [x + rand(-0.1, 0.1), y + k * 0.3, vz + 0.06],
          [x + lean * 0.7 + rand(-0.45, 0.45), y + 0.35 + k * 0.28, vz + 0.1],
          0.045,
          0.02,
          4,
        );
    }
  }
}

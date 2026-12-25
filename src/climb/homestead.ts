import * as T from "three";
import {
  ball,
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
import { dusk } from "../lighting";
import { limestone, silverOlive } from "./silver";
import { smokePoint } from "../world/scenery";
import { herd, type Pig } from "./herd";
import {
  farm,
  gate,
  ground,
  herdAt,
  shadeTree,
  solid,
  sties,
  terraces,
  wall,
  walls,
  type Spot,
} from "./land";

const hedge = ["#5f7a35", "#7d9440", "#4c6530", "#94a550"],
  reed = ["#c79a4c", "#b5873f", "#d8b063", "#e2c07a"];

/** Fieldstones laid by hand along a line: no two the same, never level. */
function stones(
  line: T.Curve<T.Vector3>,
  high: number,
  thick: number,
  rand: Rand,
  /** Where along it the stones have come down, 0 whole to 1 gone. */
  fallen = (_: number) => 0,
) {
  const long = line.getLength();
  for (let s = 0; s < long;) {
    const w = rand(0.36, 0.66),
      u = Math.min(1, (s + w / 2) / long),
      p = line.getPointAt(u),
      t = line.getTangentAt(u),
      turn = Math.atan2(-t.z, t.x),
      left = high * (1 - fallen(u)) * (0.9 + 0.13 * sin(s * 1.3));
    s += w * 0.86;
    if (left < 0.15) {
      if (rand() < 0.55) {
        const r = rand(0.12, 0.28),
          x = p.x + rand(-0.8, 0.8),
          z = p.z + rand(-0.2, 1.2);
        ball(land, choose(limestone), x, ground(x, z), z, r, r * 0.7, r, s);
      }
      continue;
    }
    for (let y = 0; y < left;) {
      const h = rand(0.24, 0.4);
      ball(
        land,
        choose(limestone),
        p.x + rand(-0.07, 0.07),
        ground(p.x, p.z) + y + h * 0.36,
        p.z + rand(-0.07, 0.07),
        w * 0.64,
        h * 0.66,
        thick * rand(0.5, 0.64),
        turn + rand(-0.25, 0.25),
      );
      y += h * 0.82;
    }
  }
}
type Rand = ReturnType<typeof randomSequence>;
const line = (a: Spot, b: Spot) =>
  new T.LineCurve3(new T.Vector3(a.x, 0, a.z), new T.Vector3(b.x, 0, b.z));
const ring = (x: number, z: number, r: number, wobble: number) =>
  new T.CatmullRomCurve3(
    Array.from({ length: 9 }, (_, i) => {
      const a = (i / 9) * tau,
        far = r * (1 + 0.09 * sin(i * 2.4 + wobble));
      return new T.Vector3(x + far * cos(a), 0, z + far * sin(a));
    }),
    true,
  );

/** Eumaeus's yard (Od. 14): a wall he built himself, topped with wild pear.
 *  Homer counts twelve sties and hundreds of pigs. This is the homely corner. */
export function homestead() {
  const rand = randomSequence(1412);
  for (const w of walls) {
    stones(w, 1.02, 0.62, rand);
    const long = w.getLength();
    for (let s = 0.2; s < long; s += 0.45) {
      const p = w.getPointAt(s / long);
      solid(p.x, p.z, 0.36);
    }
    // Wild pear has seeded along the top, thick in places, and it's in flower.
    for (let s = 0; s < long; s += 0.24) {
      if (sin(s * 0.8 + long) + 0.6 * sin(s * 2.1) < -0.1) continue;
      const p = w.getPointAt(s / long),
        x = p.x + rand(-0.2, 0.2),
        z = p.z + rand(-0.2, 0.2),
        y = ground(p.x, p.z) + rand(0.95, 1.3),
        r = rand(0.2, 0.4);
      ball(plants, choose(hedge), x, y, z, r, r * 0.75, r, s, true);
      if (rand() < 0.5)
        ball(
          plants,
          "#fff6e6",
          x + rand(-0.2, 0.2),
          y + r * 0.6,
          z + rand(0, 0.25),
          0.075,
          0.06,
          0.075,
          s,
        );
    }
  }
  // The gate: two crooked posts and a boar's skull he is proud of.
  for (const s of [-1, 1]) {
    const x = gate.x + s * (gate.r - 0.05),
      y = ground(x, gate.z);
    stick(
      land,
      "#7a4a2c",
      [x, y - 0.1, gate.z],
      [x + s * 0.12, y + 1.75 + s * 0.12, gate.z + 0.05],
      0.15,
      0.11,
    );
  }
  const skull = { x: gate.x + 1.65, y: farm.y + 1.95, z: gate.z + 0.08 };
  ball(land, "#f1dfbd", skull.x, skull.y, skull.z, 0.2, 0.17, 0.24);
  for (const t of [-1, 1])
    stick(
      land,
      "#fff3d6",
      [skull.x + t * 0.08, skull.y - 0.04, skull.z + 0.18],
      [skull.x + t * 0.2, skull.y + 0.12, skull.z + 0.3],
      0.04,
      0.012,
      5,
    );

  const sows: Pig[] = [],
    young: Pig[] = [];
  sties.forEach(({ x, z, r, sows: n }, k) => {
    stones(ring(x, z, r, k), 0.42, 0.4, rand);
    solid(x, z, r + 0.2);
    const y = ground(x, z);
    // A reed roof on three sticks, propped where the sun is worst.
    if (k % 2 === 0) {
      const a = 3.6 + k * 0.7,
        hx = x + r * 0.5 * cos(a),
        hz = z + r * 0.5 * sin(a);
      const roof = group(land, hx, y + 1.15, hz, k * 1.3);
      roof.rotation.z = 0.12;
      for (let i = 0; i < 9; i++) {
        const b = (i / 9) * tau;
        stick(
          roof,
          choose(reed),
          [0, 0.34, 0],
          [0.88 * cos(b), rand(-0.16, -0.06), 0.88 * sin(b)],
          0.13,
          0.3,
          5,
        );
      }
      for (const b of [0.4, 2.5, 4.6])
        stick(
          land,
          "#7a4a2c",
          [hx + 0.6 * cos(b), y, hz + 0.6 * sin(b)],
          [hx + 0.5 * cos(b), y + 1.15, hz + 0.5 * sin(b)],
          0.055,
        );
    }
    for (let i = 0; i < n; i++) {
      const a = (i / n) * tau + k,
        far = n > 1 ? r * 0.42 : 0;
      sows.push({
        x: x + far * cos(a),
        z: z + 0.15 + far * sin(a),
        size: rand(0.68, 0.84),
        shy: false,
      });
    }
  });
  // One sow has the shade, with her litter round her.
  solid(shadeTree.x, shadeTree.z, 0.65);
  silverOlive(shadeTree.x, farm.y - 0.05, shadeTree.z, 1.4);
  const mother = { x: shadeTree.x - 1.5, z: shadeTree.z + 1.3 };
  sows.push({ ...mother, size: 0.9, shy: true });
  for (let i = 0; i < 5; i++)
    young.push({
      x: mother.x + 0.95 * cos(i * 1.3 + 0.4),
      z: mother.z + 0.8 * sin(i * 1.3 + 0.4),
      size: rand(0.34, 0.42),
      shy: true,
    });

  // Out on the slope: a few here, a few there, room between them.
  const boars: Pig[] = [];
  for (let i = 0; i < 400 && boars.length < 11; i++) {
    const a = rand(0, tau),
      far = Math.sqrt(rand()),
      x = herdAt.x + far * herdAt.w * cos(a),
      z = herdAt.z + far * herdAt.d * sin(a);
    if (boars.some((b) => Math.hypot(b.x - x, b.z - z) < 1.7)) continue;
    boars.push({ x, z, size: rand(0.7, 1), shy: true });
  }
  // Homer's hundreds give way to a few: pigs that stand and root, not a crowd.
  const herds = [
    herd(
      sows.filter((_, i) => i % 3 === 0 || i === sows.length - 1),
      "#fc9a7c",
    ),
    herd(young.slice(0, 3), "#ffb294"),
    herd(boars.slice(0, 2), "#a9694f", "#4d2f2c"),
    herd(boars.slice(5, 6), "#fc9a7c", "#8b4c3c"),
  ];

  const smoke = rising();
  return (t: number, dt: number, him: Spot) => {
    for (const update of herds) update(t, dt, him);
    smoke(t);
  };
}

/** A handful of loose drifts, each of one kind and each somewhere he would
 * look. Everywhere else is grass, so that these are noticed. */
export function flowers(free: (x: number, z: number) => boolean) {
  const rand = randomSequence(58),
    red = "#e23a26",
    white = "#fff6e2";
  for (const [cx, cz, kind, n] of [
    [22.6, -8.6, red, 9],
    [31.4, -14.8, white, 7],
    [6, -23.6, red, 8],
    [-3.2, -13.2, white, 8],
    [-7, -28.6, red, 7],
    [25.4, -37.4, red, 6],
  ] as [number, number, string, number][])
    for (let j = 0; j < n; j++) {
      const a = rand(0, tau),
        far = 1.3 * rand() ** 1.4,
        x = cx + far * cos(a),
        z = cz + far * sin(a);
      if (!free(x, z)) continue;
      const y = ground(x, z),
        h = rand(0.2, 0.42),
        size = rand(0.075, 0.115);
      stick(plants, "#7d9440", [x, y, z], [x, y + h, z], 0.018, 0.012, 3);
      ball(plants, kind, x, y + h, z, size, size * 0.8, size, j);
    }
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
  return (t: number) => {
    material.opacity = 0.34 * (1 - 0.65 * dusk.value);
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
  };
}

/** Terraces cut for vines, and nobody has mended them in twenty years. */
export function neglected() {
  const rand = randomSequence(20);
  for (const { x0, x1, z, gap } of terraces) {
    const hole = (u: number) =>
      Math.max(0, 1.15 - Math.abs(u - gap) * 7) + 0.22 * sin(u * 23) ** 2;
    stones(line({ x: x0, z }, { x: x1, z: z + 0.5 }), 0.8, 0.6, rand, hole);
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

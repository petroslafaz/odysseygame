import * as T from "three";
import {
  bake,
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
  scene,
  sin,
  stick,
  tau,
} from "../world/art";
import { human } from "../people/actors";
import { rocks, top } from "../world/island";
import { pot } from "../world/scenery";
import { goat } from "../world/square";
import { clear, farm, ground, herdAt, pool, solid, type Spot } from "./land";

// Every stretch of the way has something somebody made, or somebody alive.
// That is what the smaller island does well.
const greens = ["#7f9a3a", "#96ad45", "#6b8834", "#abbd52"],
  wood = "#8a4f2e",
  dark = "#6b3a24";

/** A round, leafy bush, in flower now and then. */
export function bush(x: number, y: number, z: number, size: number, turn = 0) {
  const tint = Math.floor(Math.abs(sin(x * 12.9 + z * 78.2)) * 4);
  for (let i = 0; i < 4; i++) {
    const a = turn + i * 1.7,
      off = i ? size * 0.55 : 0,
      s = size * (i ? 0.62 : 0.85);
    ball(
      plants,
      greens[(tint + i) % 4],
      x + off * cos(a),
      y + s * 0.55,
      z + off * sin(a),
      s,
      s * 0.82,
      s,
      a,
      i > 1,
    );
  }
}
function blossoms(
  x: number,
  y: number,
  z: number,
  wide: number,
  colour: string[],
  n = 7,
) {
  for (let i = 0; i < n; i++) {
    const a = i * 2.4,
      r = wide * Math.sqrt((i + 0.5) / n);
    ball(
      plants,
      colour[i % colour.length],
      x + r * cos(a),
      y + 0.05 * (i % 3),
      z + r * sin(a),
      0.1,
      0.085,
      0.1,
      i,
      true,
    );
  }
}

// A wayfarer's well at the foot of the road, with roses along its wall.
function well(x: number, z: number) {
  const y = ground(x, z),
    g = group(land, x, y, z, -0.12);
  for (let k = 0; k < 2; k++)
    for (let i = 0; i < 11; i++) {
      const a = ((i + k * 0.5) / 11) * tau;
      box(
        g,
        choose(rocks),
        0.78 * sin(a),
        0.17 + k * 0.33,
        0.78 * cos(a),
        0.46,
        0.32,
        0.34,
        a,
      );
    }
  cyl(g, "#16707f", 0, 0.5, 0, 0.62, 0.62, 0.05, 14);
  cyl(g, "#2fb9bd", 0.05, 0.53, 0.06, 0.4, 0.4, 0.02, 12);
  for (const s of [-1, 1])
    stick(g, wood, [s * 0.86, 0, 0], [s * 0.8, 1.72, 0], 0.11, 0.09);
  stick(g, wood, [-1.12, 1.62, 0], [1.12, 1.76, 0], 0.11, 0.1);
  cyl(g, "#e2b76c", 0, 1.69, 0, 0.17, 0.17, 0.4).rotation.z = Math.PI / 2;
  stick(g, "#e2b76c", [0, 1.55, 0], [0, 1.05, 0], 0.025);
  cyl(g, dark, 0, 0.9, 0, 0.19, 0.14, 0.28);
  // The wall behind it, low enough to sit on.
  for (let i = -4; i <= 4; i++)
    for (let k = 0; k < 2; k++)
      box(
        g,
        choose(rocks),
        i * 0.5 + (k % 2) * 0.2,
        0.17 + k * 0.32,
        -1.55 + 0.05 * i * i * 0.4,
        0.5,
        0.33,
        0.42,
        i * 0.05,
      );
  // Roses, thick at one end and gone at the other.
  for (const [dx, dy, size, n] of [
    [-1.75, 0.2, 0.42, 3],
    [-1.25, 0.42, 0.38, 4],
    [-0.7, 0.35, 0.3, 2],
    [0.55, 0.38, 0.27, 1],
    [1.5, 0.15, 0.4, 3],
  ]) {
    bush(x + dx, y + dy, z - 1.85, size, dx * 7);
    for (let k = 0; k < n; k++)
      ball(
        plants,
        k % 2 ? "#ef7f97" : "#d8416d",
        x + dx + 0.34 * sin(k * 2.3 + dx * 5),
        y + dy + size * (0.75 + 0.35 * cos(k * 1.9 + dx)),
        z - 1.6,
        0.1,
        0.09,
        0.1,
        k,
        true,
      );
  }
  pot(g, 1.35, 0, 0.35, 0.72);
  pot(g, 1.62, 0, -0.3, 0.52);
  solid(x, z, 1.05);
  solid(x - 1.3, z - 1.6, 0.6);
  solid(x + 1.3, z - 1.6, 0.6);
}

// The Nymphs' altar by the spring, where everyone who passes leaves something
// (Od. 17), and the water coming down off Raven's Rock.
function springSide() {
  const y = pool.y,
    a = { x: pool.x - 3.1, z: pool.z - 1.5 };
  const g = group(land, a.x, y, a.z, 0.3);
  box(g, "#f3e2cd", 0, 0.42, 0, 0.92, 0.84, 0.62);
  box(g, "#fff1dc", 0, 0.88, 0, 1.14, 0.14, 0.8);
  box(g, "#2f8c91", 0, 0.7, 0.32, 0.92, 0.1, 0.02);
  cyl(g, "#c8662f", 0.22, 1.02, 0, 0.2, 0.09, 0.15);
  ball(g, "#7a2c56", 0.22, 1.08, 0, 0.14, 0.04, 0.14);
  for (const [x, z, c] of [
    [-0.28, 0.1, "#e8a93a"],
    [-0.14, 0.2, "#d8542f"],
    [-0.32, -0.12, "#b9c24e"],
  ] as const)
    ball(g, c, x, 1.02, z, 0.1);
  solid(a.x, a.z, 0.7);
  blossoms(a.x - 0.1, y + 0.12, a.z + 0.75, 0.3, ["#fff6e2"], 4);
  pot(land, a.x - 0.95, y, a.z + 0.25, 0.62);
  for (const [x, z, s] of [
    [-4.4, -3.2, 0.7],
    [-1.4, -4.6, 0.6],
    [3.9, -2.6, 0.55],
    [4.6, 0.4, 0.5],
    [-3.6, 2.1, 0.6],
    [3.2, 2.9, 0.65],
  ])
    bush(pool.x + x, y, pool.z + z, s, x);
  for (let i = 0; i < 16; i++) {
    // Rushes.
    const b = 0.2 + i * 0.13,
      x = pool.x + (pool.r + 0.75) * cos(b),
      z = pool.z + (pool.r + 0.75) * sin(b);
    stick(
      plants,
      i % 3 ? "#8aa33c" : "#a9b84c",
      [x, y, z],
      [x + 0.1 * sin(i * 4), y + 0.65 + 0.3 * sin(i * 2) ** 2, z],
      0.035,
      0.01,
      4,
    );
  }
  const fall = new T.Mesh(
    new T.PlaneGeometry(0.3, 1.75),
    new T.MeshBasicMaterial({
      color: "#8ff0ea",
      transparent: true,
      opacity: 0.85,
      side: T.DoubleSide,
    }),
  );
  fall.position.set(pool.x + 1.85, y + 0.8, pool.z - 1.3);
  fall.rotation.set(-0.2, -0.2, 0);
  scene.add(fall);
  for (const [x, h, z, w] of [
    [2.35, 0.8, -1.9, 0.6],
    [1.35, 0.75, -2.15, 0.62],
    [1.9, 1.5, -2.3, 1],
  ])
    ball(land, choose(rocks), pool.x + x, y + h * 0.6, pool.z + z, w, h, w, x);
  const splash = Array.from({ length: 5 }, () => {
    const m = new T.Mesh(
      new T.OctahedronGeometry(0.09),
      new T.MeshBasicMaterial({ color: "#e9fffb" }),
    );
    scene.add(m);
    return m;
  });
  return (t: number) => {
    fall.scale.x = 1 + 0.16 * sin(t * 9);
    splash.forEach((m, i) => {
      const u = (t * 1.4 + i / 5) % 1;
      m.position.set(
        pool.x + 1.8 + 0.4 * cos(i * 2.6) * u,
        y + 0.45 * sin(u * Math.PI) - 0.05,
        pool.z - 1.15 + 0.4 * sin(i * 2.6) * u,
      );
      m.scale.setScalar(1 - u * 0.8);
    });
  };
}

// The herdsman's camp: shade, a blanket, his dinner.
function camp() {
  const x = herdAt.x - 5.6,
    z = herdAt.z + 0.5,
    y = ground(x, z),
    g = group(land, x, y, z, 0.25);
  const posts: [number, number, number][] = [
    [-0.95, 1.5, -0.7],
    [0.95, 1.62, -0.62],
    [-1.02, 1.12, 0.75],
    [1, 1.2, 0.8],
  ];
  for (const [px, h, pz] of posts)
    stick(g, wood, [px, -0.2, pz], [px * 0.96, h, pz * 0.96], 0.06, 0.045);
  for (let i = 0; i < 6; i++) {
    const u = i / 6,
      v = (i + 1) / 6,
      at = (k: number, back: boolean): [number, number, number] => [
        -1.05 + 2.1 * k,
        (back ? 1.52 : 1.13) + 0.1 * k - 0.16 * sin(k * Math.PI),
        back ? -0.78 : 0.86,
      ];
    faces(g, i % 2 ? "#fff0cf" : "#c2452f", [
      at(u, true),
      at(u, false),
      at(v, false),
      at(u, true),
      at(v, false),
      at(v, true),
    ]);
  }
  box(g, "#2f8c91", 0.1, 0.05, 0.1, 1.35, 0.05, 0.85, 0.12);
  box(g, "#f2b84b", 0.1, 0.075, 0.1, 0.16, 0.02, 0.85, 0.12);
  cyl(g, "#b9793a", -0.75, 0.16, 0.25, 0.25, 0.19, 0.28);
  ball(g, "#e8a54a", -0.78, 0.33, 0.22, 0.15, 0.09, 0.11);
  ball(g, "#d98d38", -0.66, 0.32, 0.32, 0.12, 0.08, 0.1);
  pot(g, 0.85, 0, 0.45, 0.42);
  solid(x, z, 1.05);
}

/** Pots, wood, baskets and a line of washing: a farm somebody lives on. */
function household() {
  const y = farm.y;
  // Firewood stacked against the west end of the hut.
  for (let k = 0; k < 4; k++)
    for (let i = 0; i < 6 - k; i++)
      stick(
        land,
        i % 2 ? wood : "#a2653c",
        [13.75 + 0.02 * i, y + 0.14 + k * 0.23, -54.6 + i * 0.26 + k * 0.13],
        [14.65, y + 0.14 + k * 0.23, -54.6 + i * 0.26 + k * 0.13],
        0.13,
      );
  // Washing between two poles: a cloak, a tunic, a blanket.
  const ax = 24.4,
    az = -47.4,
    g = group(land, ax - 0.4, y, az - 0.2, -0.24);
  for (const s of [-1, 1])
    stick(g, wood, [s * 1.5, 0, 0], [s * 1.56, 1.85, 0], 0.07, 0.05);
  stick(g, "#e2b76c", [-1.55, 1.78, 0], [1.55, 1.78, 0], 0.02);
  for (const [x, w, h, c, trim] of [
    [-0.9, 0.7, 0.95, "#de7a3a", "#fff0cf"],
    [0, 0.62, 0.7, "#fff4de", "#2f8c91"],
    [0.86, 0.75, 1.05, "#2f8c91", "#f2b84b"],
  ] as const) {
    box(g, c, x, 1.76 - h / 2, 0, w, h, 0.045);
    box(g, trim, x, 1.8 - h, 0.012, w + 0.01, 0.1, 0.05);
  }
  solid(ax - 0.4, az - 0.2, 0.5);
  // By the gate: jars, and a basket of acorns he gathered this morning.
  pot(land, 21.8, y, -39.7, 0.95);
  pot(land, 22.5, y, -39.9, 0.6);
  solid(22.1, -39.8, 0.6);
  for (const [bx, bz, c] of [
    [17.2, -39.6, "#8a5a2c"],
    [21.6, -50.1, "#8a5a2c"],
  ] as const) {
    cyl(land, "#c98f45", bx, y + 0.22, bz, 0.36, 0.27, 0.42, 12);
    cyl(land, "#a86d31", bx, y + 0.4, bz, 0.38, 0.37, 0.07, 12);
    for (let i = 0; i < 9; i++)
      ball(
        land,
        c,
        bx + 0.2 * cos(i * 2.4) * Math.sqrt(i / 9),
        y + 0.45,
        bz + 0.2 * sin(i * 2.4) * Math.sqrt(i / 9),
        0.075,
      );
    solid(bx, bz, 0.3);
  }
  // Herbs under the hut's south wall and beside the way in.
  for (const [x, z] of [
    [14.4, -51.4],
    [15.1, -50.9],
    [18.1, -39.1],
    [27.6, -42.6],
    [12.6, -47],
    [27.9, -50.6],
  ]) {
    bush(x, y, z, 0.42, x);
    if (x < 15) blossoms(x, y + 0.62, z + 0.12, 0.25, ["#fff6e2"], 3);
  }
}

// Goats on the goat path. They get out of his way, uphill.
function goats() {
  const each = [
    [1.3, -20],
    [2.3, -21.6],
    [-4.4, -24],
    [-6.2, -22.8],
    [-6.4, -20.6],
  ].map(([x, z], i) => {
    const before = scene.children.length,
      pose = goat(i % 3),
      parts = scene.children.slice(before),
      holder = group(scene);
    holder.add(...parts);
    return { x, z, dx: 0, dz: 0, hop: 0, turn: i * 1.9, pose, parts, holder };
  });
  return (t: number, dt: number, him: Spot) =>
    each.forEach((g, i) => {
      const ax = g.x + g.dx - him.x,
        az = g.z + g.dz - him.z,
        d = Math.hypot(ax, az) || 1,
        away = d < 3 && Math.hypot(g.dx, g.dz) < 6;
      if (away) {
        const dx = g.dx + (ax / d) * dt * 4.4,
          dz = g.dz + ((az - 0.8) / d) * dt * 4.4;
        // Sure-footed, but never off the edge or into a tree.
        if (clear(g.x + dx, g.z + dz)) [g.dx, g.dz] = [dx, dz];
        g.turn = Math.atan2(ax, az - 0.8);
      } else if (d > 9) {
        g.dx *= 1 - dt * 0.3;
        g.dz *= 1 - dt * 0.3;
      } else g.turn += dt * 0.25 * sin(t * 0.4 + i * 2);
      g.hop += (Number(away) - g.hop) * Math.min(1, dt * 7);
      const x = g.x + g.dx,
        z = g.z + g.dz;
      g.pose(t, x, z, away, d < 30);
      g.parts[0].rotation.y = g.turn;
      g.holder.position.y =
        ground(x, z) - top + g.hop * 0.42 * Math.abs(sin(t * 8.5 + i));
    });
}

// Small birds feeding on the ground. They go up together, and come back.
function birds() {
  const rand = randomSequence(303),
    flocks = [
      { x: 20.2, z: -9.8 },
      { x: 8.4, z: -24.6 },
      { x: 30.5, z: -22.8 },
      { x: -0.6, z: -35.4 },
    ].map((at) => ({
      ...at,
      up: 0,
      flying: false,
      birds: Array.from({ length: 6 }, () => {
        const root = group(scene),
          body = group(root);
        ball(body, "#7a5a44", 0, 0.12, 0, 0.08, 0.08, 0.14);
        ball(body, "#f3dfc0", 0, 0.1, 0.05, 0.065, 0.06, 0.09);
        ball(body, "#5b4335", 0, 0.2, 0.12, 0.06);
        bake(body, undefined, false);
        const wings = [-1, 1].map((s) => {
          const w = group(root, 0, 0.14, 0);
          faces(w, "#5b4335", [
            [0, 0, -0.07],
            [0, 0, 0.09],
            [s * 0.3, 0, -0.06],
          ]);
          bake(w, undefined, false);
          return { w, s };
        });
        return {
          root,
          wings,
          x: rand(-1.2, 1.2),
          z: rand(-0.8, 0.8),
          a: rand(-0.8, 0.8),
          k: rand(0.8, 1.2),
        };
      }),
    }));
  return (t: number, dt: number, him: Spot) => {
    for (const f of flocks) {
      const d = Math.hypot(f.x - him.x, f.z - him.z);
      if (d < 3.3) f.flying = true;
      if (d > 14) f.flying = false;
      f.up += ((f.flying ? 1 : 0) - f.up) * Math.min(1, dt * 0.75);
      f.birds.forEach((b, i) => {
        const u = f.up,
          x = f.x + b.x + u * (9 * b.k + 2 * sin(t + i)),
          z = f.z + b.z - u * (5 + 3 * b.a);
        b.root.visible = u < 0.97 && d < 26;
        b.root.position.set(x, ground(f.x + b.x, f.z + b.z) + u * 9 * b.k, z);
        b.root.rotation.y = u > 0.02 ? 2 + b.a : i * 2 + 0.6 * sin(t * 0.7 + i);
        b.root.rotation.x =
          u > 0.02 ? 0 : 0.5 * Math.max(0, sin(t * 5 + i * 3));
        for (const { w, s } of b.wings)
          w.rotation.z = u > 0.02 ? s * sin(t * 24 + i) * 0.9 : s * -1.1;
      });
    }
  };
}

// Two people with their own day to get on with. Both are invented. They look up
// at him, and go back to it. Neither has a word to say.
function neighbours() {
  const woman = human("maid"),
    boy = human("goatherd");
  const spot = { x: 21.1, z: -4.2 },
    rock = { x: -4.7, z: -20.9 };
  boy.root.scale.multiplyScalar(0.78);
  woman.root.position.set(spot.x, ground(spot.x, spot.z), spot.z);
  boy.root.position.set(rock.x, ground(rock.x, rock.z), rock.z);
  solid(spot.x, spot.z, 0.45);
  solid(rock.x, rock.z, 0.4);
  return (t: number, dt: number, him: Spot) => {
    for (const [who, own, i] of [
      [woman, -1.9, 0],
      [boy, 0.5 + 0.7 * sin(t * 0.23), 1],
    ] as const) {
      const p = who.root.position,
        near = Math.hypot(him.x - p.x, him.z - p.z) < 4.6,
        a =
          (near ? Math.atan2(him.x - p.x, him.z - p.z) : own) -
          who.root.rotation.y;
      who.root.rotation.y += Math.atan2(sin(a), cos(a)) * Math.min(1, dt * 2.6);
      // She leans to the rope, hand over hand.
      who.root.rotation.x = i || near ? 0 : 0.09 + 0.09 * sin(t * 2.2);
      who.pose(t + i * 3, 0, dt);
    }
  };
}

export function waysides() {
  well(19.9, -4.9);
  camp();
  household();
  const live = [springSide(), goats(), birds(), neighbours()];
  return (t: number, dt: number, him: Spot) => {
    for (const update of live) update(t, dt, him);
  };
}

import * as T from "three";
import { clamp, sin } from "../world/art";
import { carve, seaAround } from "../world/hill";
import { rocks } from "../world/island";
import { limestone } from "./silver";

// The slope between the bay and Eumaeus's farm, with two ways up it.
export type Spot = { x: number; z: number };
export const start = { x: 0.9, z: 2.7 },
  olivePlace = { x: -5.8, z: -2.3 },
  /** All of it is on a phone’s screen when the mist lifts. */
  chestAt = { x: -0.9, z: -0.7 },
  cave = { x: -2.4, z: -7.1 },
  /** Where he can set the gifts down, and the stone that shuts them in. */
  niche = { x: -2.4, z: -7.7 },
  cork = { open: { x: 0.95, z: -4.75 }, shut: { x: -2.25, z: -4.75 } },
  shepherdAt = { x: 3.9, z: 2.6 },
  /** The fisherman's hut, where the two ways part. */
  hutAt = { x: 5.4, z: -9.3 },
  pool = { x: 39, z: -23.4, y: 6.4, r: 2.3 },
  headland = { x: -10.4, z: -19.6 },
  ledge = { x: 9.2, z: -51.6 },
  farm = { x: 20, z: -45.75, y: 13, w: 9.5, d: 15.2 },
  gate = { x: 19.5, z: -38.2, r: 1.6 },
  // The goat path comes in where the wall has a gap.
  backGap = { x: 10.8, z: -49 },
  herdAt = { x: 18.4, z: -16, w: 4.6, d: 2.6 },
  townward = { x: 44.4, z: -8.2 },
  /** The spring by the road up to town, where the goatherd waters his goats (Od. 17). */
  townSpring = { x: 64.2, z: -30.4, y: 9.4 },
  /** The gap in the town wall, on the east side of the houses under the palace. */
  townGate = { x: 43.2, z: -65, y: 19.4 },
  /** The small square halfway up the town, where the lane turns. */
  townSquare = { x: 28.6, z: -75.2, y: 21.4 },
  /** The old hound lies on the heap outside the stable doors, beside the court gate. */
  argosAt = { x: 20.2, z: -73.2 },
  /** Where the lane meets the court's gate, and the walk ends. */
  courtGate = { x: 6.5, z: -71.8 },
  /** Where the goat path opens, and what he sees from there. */
  overlook = { x: -5.6, z: -31 },
  home = { x: 6.5, z: -78, y: 24.5 },
  shipAt = { x: -19.4, z: -23 };

/** Round pens, no two alike, tucked in wherever there was room. */
export const sties = [
  { x: 13.9, z: -44.4, r: 1.45, sows: 3 },
  { x: 15.7, z: -41, r: 1.05, sows: 1 },
  { x: 23.9, z: -41.8, r: 1.35, sows: 2 },
  { x: 26.6, z: -45.3, r: 1.6, sows: 3 },
  { x: 12.7, z: -55.6, r: 1.1, sows: 2 },
];
/** The big tree in the yard, and the shade under it. */
export const shadeTree = { x: 25.7, z: -49.2 };
export const terraces = [
  { x0: 10.2, x1: 14.6, z: -10.2, gap: 0.62 },
  { x0: 4.8, x1: 12.4, z: -13.8, gap: 0.3 },
  { x0: 5.6, x1: 11.8, z: -17.2, gap: 0.7 },
];

// Eumaeus built his wall as he found the stones, from the gate round to the
// gap where the goat path comes in, and on to the gate again.
const wallOf = (corners: [number, number][]) =>
  new T.CatmullRomCurve3(corners.map(([x, z]) => new T.Vector3(x, 0, z)));
export const walls = [
  wallOf([
    [21.1, -38.2],
    [24.6, -38.9],
    [28, -41.8],
    [29, -46.6],
    [28.8, -52],
    [29.2, -57.4],
    [25, -60.6],
    [18, -61],
    [12.6, -59.4],
    [10.9, -55.4],
    [10.6, -50.7],
  ]),
  wallOf([
    [10.9, -47.4],
    [11.4, -43.6],
    [13, -40],
    [15.4, -38.4],
    [17.9, -38.2],
  ]),
];
const outline = walls.flatMap((c) => c.getSpacedPoints(24));
function inside(shape: T.Vector3[], x: number, z: number) {
  let within = false;
  for (let i = 0, j = shape.length - 1; i < shape.length; j = i++) {
    const a = shape[i],
      b = shape[j];
    if (
      a.z > z !== b.z > z &&
      x < ((b.x - a.x) * (z - a.z)) / (b.z - a.z) + a.x
    )
      within = !within;
  }
  return within;
}
export const inYard = (x: number, z: number) => inside(outline, x, z);

const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const curve = (corners: [number, number, number][]) =>
  new T.CatmullRomCurve3(
    corners.map(([x, y, z]) => new T.Vector3(x, y, z)),
    false,
    "centripetal",
  );
// Between one bend and the next it climbs by a flight of steps, with level
// ground at either end to stand and look from.
const GRADE = 0.36;
const flighted = (corners: [number, number, number][]) => {
  const plan = curve(corners),
    last = corners.length - 1,
    fine = 12;
  return curve(
    Array.from({ length: last * fine + 1 }, (_, i) => {
      const k = Math.min(last - 1, Math.floor(i / fine)),
        u = i / fine - k,
        p = plan.getPoint(i / (last * fine)),
        [a, b] = [corners[k], corners[k + 1]],
        up = b[1] - a[1],
        long = Math.hypot(b[0] - a[0], b[2] - a[2]),
        part = up > 0.9 ? clamp(up / GRADE / long, 0.3, 1) : 1;
      return [p.x, mix(a[1], b[1], clamp((u - 0.5) / part + 0.5)), p.z];
    }),
  );
};
/** Steps up from the sand, then the easy road. It winds, and the yard dogs see whoever comes up it. */
const winding: [number, number, number][] = [
  [1, 0.05, 0.6],
  [6.7, 2.55, -5.1],
  [10.6, 2.6, -6.2],
  [15, 2.65, -6.6],
  [24, 4, -11],
  [28.4, 6, -18.4],
  [25, 7.9, -24.2],
  [17, 9.6, -22.8],
  [9.6, 11.2, -21.4],
  [7.4, 12.4, -26],
  [12.4, 13, -28],
  [17.4, 13, -30.6],
  [20.2, 13, -34.4],
  [19.5, 13, -38.6],
  [18, 13, -43.4],
  [18.6, 13, -48.6],
];
const toTown: [number, number, number][] = [
  [31, 3.8, -8.8],
  [39, 3.5, -8],
  [50, 3.3, -8.4],
];
/** On from where the low track ends: broad, and climbing round the island's
 * east flank to the wall of the town. */
export const townRoad = curve([
  [50, 3.3, -8.4],
  [57, 4, -12],
  [61.5, 6, -19],
  [62, 8.2, -26],
  [60.6, 9.6, -30.4],
  [60, 10.8, -34],
  [58, 13, -40],
  [54.5, 14.2, -46],
  [51.5, 15.4, -52],
  [49, 16.6, -57],
  [47.2, 17.8, -61.5],
  [45.2, 18.9, -64.2],
  [43, 19.4, -65],
]);
/** The houses beside the road, set back from it with their doors toward it. */
export const townHouses = (
  [
    [0.58, -1, 5.6, 0.95],
    [0.7, 1, 5.4, 0.85],
    [0.83, -1, 5.8, 1],
  ] as const
).map(([u, side, dist, size]) => {
  const p = townRoad.getPointAt(u),
    q = townRoad.getPointAt(Math.min(1, u + 0.01)),
    l = Math.hypot(q.x - p.x, q.z - p.z),
    nx = ((q.z - p.z) / l) * side,
    nz = (-(q.x - p.x) / l) * side;
  return {
    x: p.x + nx * dist,
    z: p.z + nz * dist,
    y: p.y,
    turn: Math.atan2(-nx, -nz),
    size,
  };
});
/** On from the wall: along the foot of the town, through its small square, and
 * up the steeper lane under the palace walls to the court gate. Steps where it
 * climbs, level where he can stop. */
export const townLane = flighted([
  [43.2, 19.4, -65],
  [39.6, 19.5, -66.2],
  [36.2, 20.3, -69],
  [32.6, 21.1, -72.6],
  [townSquare.x, townSquare.y, townSquare.z],
  [24.6, 22.0, -73.6],
  [20.8, 22.9, -71.4],
  [17, 23.7, -69.6],
  [13, 24.1, -69],
  [9.4, 24.3, -69.4],
  [7, 24.4, -70.2],
]);
/** The houses of the town, set back from the lane with their doors toward it.
 * Few, and each its own size and way round. A last one is old and empty. */
export const lanewayHouses = (
  [
    [0.1, -1, 4.6, 0.92],
    [0.2, 1, 4.8, 0.84],
    [0.31, -1, 5.2, 1.0],
    [0.4, 1, 6.2, 0.8],
    [0.49, -1, 6.6, 0.9],
    [0.7, 1, 4.7, 0.96],
    [0.8, 1, 6.0, 0.78],
  ] as const
).map(([u, side, dist, size]) => {
  const p = townLane.getPointAt(u),
    q = townLane.getPointAt(Math.min(1, u + 0.01)),
    l = Math.hypot(q.x - p.x, q.z - p.z),
    nx = ((q.z - p.z) / l) * side,
    nz = (-(q.x - p.x) / l) * side;
  return {
    x: p.x + nx * dist,
    z: p.z + nz * dist,
    y: p.y + (side > 0 ? 0.4 : -0.5),
    turn: Math.atan2(-nx, -nz),
    size,
  };
});
export const road = flighted(winding);
/** Eumaeus's man takes the day's boar down it and off to town. */
export const droving = curve([...winding.slice(4, 15).reverse(), ...toTown]);
/** Steeper and shorter. It comes out on a ledge over the yard. */
export const goatPath = curve([
  [6.3, 2.5, -5.3],
  [3.1, 2.6, -6.3],
  [2, 2.8, -8.6],
  [1.8, 3.2, -11.6],
  [-3.4, 5.4, -17],
  [-1.4, 7.8, -23.4],
  [-4.4, 10.6, -31],
  [-2.6, 13.2, -39.6],
  [3, 15, -47],
  [9.2, 15.6, -51.6],
  [11.6, 13.9, -49],
  [15.4, 13, -48.4],
]);
/** Or he comes down the goat path, past the top of the steps, where the man on
 * the beach sees him go by, and on to town (issue #165). */
export const passingBy = curve([
  [-0.8, 4.4, -14.4],
  [1.8, 3.2, -11.6],
  [2, 2.8, -8.6],
  [3.1, 2.6, -6.3],
  [6.3, 2.5, -5.3],
  ...winding.slice(2, 5),
  ...toTown,
]);
const along = (x: number, z: number) => {
  let best = 0,
    near = Infinity;
  for (let i = 0; i <= 200; i++) {
    const p = passingBy.getPointAt(i / 200),
      d = Math.hypot(p.x - x, p.z - z);
    if (d < near) [near, best] = [d, i / 200];
  }
  return best * passingBy.getLength();
};
/** How far along it he calls down to the beach, and where he rests after that. */
export const callsAt = along(4, -5.9),
  restsAt = along(18.6, -8);
/** Side tracks, worn by pigs and by whoever keeps a lookout. */
export const tracks = [
  curve([[24, 4, -11], ...toTown]),
  curve([
    [28.4, 6, -18.4],
    [33.5, 6.2, -20.6],
    [35.8, 6.4, -24.6],
    [39, 6.4, -26.6],
  ]),
  curve([
    [-3.4, 5.4, -17],
    [-7, 6, -19],
    [-10.6, 6.2, -19.6],
  ]),
];
const allWays = [road, goatPath, ...tracks, townRoad, townLane];
const isTown = (c: unknown) => c === townRoad || c === townLane;
const ways = allWays.map((c) => ({
  town: isTown(c),
  // The roads are broad, the others narrow.
  narrow: c === road || c === townRoad || c === townLane ? 0 : 0.65,
  marks: c.getSpacedPoints(Math.round(c.getLength() * 1.6)),
}));
// The marks in short runs, each with a circle round it, so that whole runs too
// far off to matter are passed over. This is asked a great many times.
const runs = ways.flatMap(({ marks, narrow }, way) =>
  Array.from({ length: Math.ceil(marks.length / 8) }, (_, i) => {
    const part = marks.slice(i * 8, i * 8 + 8),
      { x, z } = part[part.length >> 1];
    return {
      part,
      narrow,
      town: isTown(allWays[way]),
      x,
      z,
      r: Math.max(...part.map((p) => Math.hypot(p.x - x, p.z - z))),
    };
  }),
);
/** The land and the trees from the beach to the farm were settled before the
 * road to town was built. While they are laid out, the world is asked as it
 * was, so that none of them moves. */
let legacy = false;
export const legacyWorld = (on: boolean) => (legacy = on);
function nearestIn(x: number, z: number, withTown: boolean) {
  let distance = Infinity,
    y = 0;
  for (const run of runs) {
    if (run.town && !withTown) continue;
    const spare = distance - run.narrow + run.r,
      a = run.x - x,
      b = run.z - z;
    if (spare < 0 || a * a + b * b > spare * spare) continue;
    for (const p of run.part) {
      const u = p.x - x,
        v = p.z - z,
        d = Math.sqrt(u * u + v * v) + run.narrow;
      if (d < distance) {
        distance = d;
        y = p.y;
      }
    }
  }
  return { distance, y };
}
export const nearest = (x: number, z: number) => nearestIn(x, z, !legacy);
/** Is there a stone step underfoot? */
export function flagged(x: number, z: number) {
  const { marks } = ways[0];
  return marks.some(
    (p, i) =>
      i > 0 &&
      Math.hypot(p.x - x, p.z - z) < 1.3 &&
      Math.abs(p.y - marks[i - 1].y) > 0.13 * p.distanceTo(marks[i - 1]),
  );
}
/** The height of the ways round about, for the banks between them. */
function between(x: number, z: number, closest: number, withTown: boolean) {
  let sum = 0,
    weight = 0;
  for (const { marks, narrow, town } of ways)
    for (const p of marks) {
      if (town && !withTown) continue;
      const d = Math.hypot(p.x - x, p.z - z) + narrow - closest;
      if (d > 3) continue;
      const w = Math.exp(-3 * d);
      sum += w * p.y;
      weight += w;
    }
  return sum / weight;
}

// Distance inland. The sea's shader repeats it.
const bump = (u: number) => Math.exp(-u * u);
export const shore = (x: number, z: number) =>
  Math.min(
    x +
      9.4 -
      4.9 * bump((z - 3) / 6) +
      4.4 * bump((z + 19.6) / 4.6) +
      0.7 * sin(0.7 * z),
    5.7 + 0.12 * x - z + 0.8 * sin(0.45 * x),
  );
const COAST = `min(p.x+9.4-4.9*exp(-pow(abs(p.y-3.)/6.,2.))+4.4*exp(-pow(abs(p.y+19.6)/4.6,2.))+.7*sin(.7*p.y),
  5.7+.12*p.x-p.y+.8*sin(.45*p.x))`;

// The sand is a pocket in the coast. Rock closes it off from the cave round to
// the water on the other side, and only the steps go up through it.
export const cliff = new T.CatmullRomCurve3(
  [
    [-10.5, -4.4],
    [-7.4, -4.9],
    [-5, -5.6],
    [-2.4, -5.9],
    [0.4, -5.4],
    [3.9, -2.3],
    [6.3, -0.3],
    [7, 2.2],
    [6, 4.6],
    [5.4, 7.6],
  ].map(([x, z]) => new T.Vector3(x, 0, z)),
);
const rim = cliff.getSpacedPoints(90);
const cove = [
  ...rim,
  ...[
    [5.4, 30],
    [-40, 30],
    [-40, -4.4],
  ].map(([x, z]) => new T.Vector3(x, 0, z)),
];
/** Is this the sand of the bay, or the water off it? */
export const sand = (x: number, z: number) => inside(cove, x, z);
const beyondSand = (x: number, z: number) =>
  sand(x, z) ? 0 : Math.min(...rim.map((p) => Math.hypot(p.x - x, p.z - z)));

const slope: [number, number][] = [
  [6, 0.2],
  [-5, 1.6],
  [-12, 4],
  [-20, 6.6],
  [-30, 10],
  [-40, 13],
  [-52, 15.4],
  [-62, 17],
  [-72, 22.6],
  [-104, 27],
];
function climb(z: number) {
  if (z > slope[0][0]) return slope[0][1];
  for (let i = 1; i < slope.length; i++) {
    const [a, u] = slope[i - 1],
      [b, v] = slope[i];
    if (z >= b) return mix(u, v, (a - z) / (a - b));
  }
  return 27;
}
const pads: {
  x: number;
  z: number;
  y: number;
  w: number;
  d: number;
  soft: number;
  town?: boolean;
}[] = [
  { x: cave.x, z: cave.z + 0.3, y: 0.04, w: 2.9, d: 2.6, soft: 0.8 },
  { ...hutAt, y: 2.55, w: 2.2, d: 2, soft: 1.6 },
  { ...farm, soft: 2.2 },
  // The well, and the slope where the herd roots.
  { x: 20, z: -4.6, y: 2.4, w: 2.4, d: 1.5, soft: 2 },
  { ...herdAt, y: 5.5, w: herdAt.w + 0.8, soft: 2.4 },
  // The court and the hall: flat from the gate to the back wall.
  { ...home, z: home.z - 7, w: 11.5, d: 14.5, soft: 3.5 },
  { ...overlook, y: 10.9, w: 1.2, d: 1.2, soft: 1.4 },
  { x: pool.x, z: pool.z - 0.8, y: pool.y, w: 4.8, d: 3.8, soft: 2.4 },
  { ...headland, y: 6.2, w: 1.8, d: 1.8, soft: 1.8 },
  { ...ledge, y: 15.6, w: 0.9, d: 0.9, soft: 1.2 },
  { ...townSpring, w: 2.8, d: 2.4, soft: 2.4, town: true },
  { ...townGate, w: 2.4, d: 2.4, soft: 2.4, town: true },
  { ...townSquare, w: 3.4, d: 3.0, soft: 2.4, town: true },
  ...lanewayHouses.map((h) => ({
    x: h.x,
    z: h.z,
    y: h.y,
    w: 2.6 * h.size,
    d: 2.2 * h.size,
    soft: 2.6,
    town: true,
  })),
  ...townHouses.map((h) => ({
    x: h.x,
    z: h.z,
    y: h.y,
    w: 2.6 * h.size,
    d: 2.2 * h.size,
    soft: 2.6,
    town: true,
  })),
];
function rise(x: number, z: number, withTown = true) {
  let h =
    climb(z) + 0.8 * sin(x * 0.17 + z * 0.11) + 0.5 * sin(x * 0.37 - z * 0.23);
  h *= smooth(0.7, 5.5, shore(x, z));
  // Few steps and tall ones: wide meadows with a clear cliff between them.
  const step = 3,
    level = Math.floor(h / step);
  h = (level + smooth(0.76, 0.96, h / step - level)) * step;
  // The land stands a man and a half above the sea, all along this side.
  h = Math.max(h, 2.5 * smooth(0.2, 1.5, shore(x, z)));
  h = mix(0.03, h, smooth(0, 0.9, beyondSand(x, z)));
  for (const p of pads) {
    if (p.town && !withTown) continue;
    const away = Math.hypot(
      Math.max(0, Math.abs(x - p.x) - p.w),
      Math.max(0, Math.abs(z - p.z) - p.d),
    );
    h = mix(p.y, h, smooth(0.2, p.soft, away));
  }
  const { y, distance: d } = nearestIn(x, z, withTown);
  return mix(
    d > 1.4 && d < 5.5
      ? mix(y, between(x, z, d, withTown), smooth(1.4, 2, d))
      : y,
    h,
    // The steps and the cave stand clear of the rock beside them.
    (x < 8 && z > -4.4) || (x < 1.4 && z > -10)
      ? smooth(1.25, 1.75, d)
      : smooth(1.5, 5, d),
  );
}

// Heights are read many times a frame, so they are worked out once on a grid.
const pitch = 0.4,
  west = -18,
  north = -104,
  cols = 210,
  rows = 286;
const grid = new Float32Array(cols * rows);
for (let j = 0; j < rows; j++)
  for (let i = 0; i < cols; i++)
    grid[j * cols + i] = rise(west + i * pitch, north + j * pitch);
// What the old stretches looked like, where the new road has changed them.
const patch = new Map<number, number>();
{
  const marks = ways.filter((w) => w.town).flatMap((w) => w.marks),
    reach = Math.ceil(10 / pitch),
    seen = new Set<number>();
  for (const m of marks) {
    const ci = Math.round((m.x - west) / pitch),
      cj = Math.round((m.z - north) / pitch);
    for (let j = cj - reach; j <= cj + reach; j++)
      for (let i = ci - reach; i <= ci + reach; i++)
        if (i >= 0 && i < cols && j >= 0 && j < rows)
          if (Math.hypot(i - ci, j - cj) * pitch <= 10) seen.add(j * cols + i);
  }
  for (const k of seen) {
    const x = west + (k % cols) * pitch,
      z = north + Math.floor(k / cols) * pitch;
    patch.set(k, rise(x, z, false));
  }
}
function at(i: number) {
  return {
    x: west + (i % cols) * pitch,
    z: north + Math.floor(i / cols) * pitch,
  };
}
export function ground(x: number, z: number) {
  const u = clamp((x - west) / pitch, 0, cols - 1.001),
    v = clamp((z - north) / pitch, 0, rows - 1.001),
    i = Math.floor(u),
    j = Math.floor(v),
    k = j * cols + i;
  const cell = (n: number) => (legacy ? (patch.get(n) ?? grid[n]) : grid[n]);
  return mix(
    mix(cell(k), cell(k + 1), u - i),
    mix(cell(k + cols), cell(k + cols + 1), u - i),
    v - j,
  );
}

export function hillside() {
  seaAround(COAST, -30);
  carve({
    x: west,
    z: north,
    wide: 84,
    deep: 114,
    // Earth lies under the stone steps, never through them.
    ground: (x, z) => ground(x, z) - (flagged(x, z) ? 0.22 : 0),
    fromPath: (x, z) => nearest(x, z).distance,
    tones: {
      path: "#ffdfa6",
      dry: "#cfab45",
      green: "#a3a43f",
      rock: [...limestone, ...rocks],
    },
    calm: true,
    hole: (x, z) => Math.hypot(x - pool.x, z - pool.z) < pool.r + 0.3,
  });
}

// ───────── Where he can walk

type Block = [number, number, number];
const blocks: Block[] = [],
  sheds: [number, number, number, number][] = [];
// Sorted into squares of ground, so that only what is close by is asked.
let squares = new Map<number, Block[]>();
const square = (x: number, z: number) =>
  Math.floor(x / 2) * 1000 + Math.floor(z / 2);
function sort(block: Block) {
  const [x, z, r] = block,
    far = r + 0.25;
  for (let i = Math.floor((x - far) / 2); i <= (x + far) / 2; i++)
    for (let j = Math.floor((z - far) / 2); j <= (z + far) / 2; j++) {
      const list = squares.get(i * 1000 + j);
      if (list) list.push(block);
      else squares.set(i * 1000 + j, [block]);
    }
}
function put(block: Block) {
  blocks.push(block);
  sort(block);
}
/** Something he has to walk round. */
export const solid = (x: number, z: number, r: number) => put([x, z, r]);
/** What grows, and how wide it is where he would brush against it. */
export const growing: Block[] = [];
/** A tree or a bush. He walks round all of it, not only the trunk, but it
 * never closes a path that it leans over. */
export function grows(x: number, z: number, r: number, trunk = 0) {
  growing.push([x, z, r]);
  const room = Math.max(trunk, Math.min(r, nearest(x, z).distance - 1.5));
  if (room > 0.15) solid(x, z, room);
}
/** Take away whatever was put down where the road to town now runs. */
export function clearRoadside(radius: number) {
  const marks = ways.filter((w) => w.town).flatMap((w) => w.marks);
  const onRoad = (x: number, z: number) =>
    marks.some((m) => Math.hypot(m.x - x, m.z - z) < radius) ||
    townHouses.some((h) => Math.hypot(h.x - x, h.z - z) < 4.2) ||
    lanewayHouses.some((h) => Math.hypot(h.x - x, h.z - z) < 4.6) ||
    inTown(x, z);
  for (const list of [blocks, growing])
    for (let i = list.length - 1; i >= 0; i--)
      if (onRoad(list[i][0], list[i][1])) list.splice(i, 1);
  squares = new Map();
  blocks.forEach(sort);
  links = undefined;
  return onRoad;
}
/** The ground the town stands on. Whatever was planted there before the town
 * was built is taken away, and the town plants its own. */
export const inTown = (x: number, z: number) =>
  x > 20 && x < 42.4 && z < -65.2 && z > -92;
/** Something he has to walk round until it is moved. */
export function movable(x: number, z: number, r: number) {
  const block: Block = [x, z, r];
  put(block);
  return (...to: [number, number, number]) => {
    block.splice(0, 3, ...to);
    squares = new Map();
    blocks.forEach(sort);
    links = undefined;
  };
}
/** A building or a pen, from one corner to the other. */
export const wall = (x0: number, z0: number, x1: number, z1: number) => {
  sheds.push([x0, z0, x1, z1]);
};
export function clear(x: number, z: number) {
  return (
    shore(x, z) > 0.9 &&
    x > west + 2 &&
    x < 66 &&
    // The house goes further back than the rest of the island does.
    z > (Math.abs(x - home.x) < 12 ? -99 : -93) &&
    !squares
      .get(square(x, z))
      ?.some(([a, b, r]) => (x - a) ** 2 + (z - b) ** 2 < (r + 0.25) ** 2) &&
    !sheds.some(([a, b, c, d]) => x > a && x < c && z > b && z < d)
  );
}
/** The nearest open ground, for a journey kept from before a tree grew. */
export function free(p: Spot): Spot {
  for (let r = 0; r < 6; r += 0.2)
    for (let a = 0; a < (r ? 16 : 1); a++) {
      const x = p.x + r * Math.cos((a * Math.PI) / 8),
        z = p.z + r * Math.sin((a * Math.PI) / 8);
      if (clear(x, z) && Math.abs(ground(x, z) - ground(p.x, p.z)) < 1)
        return { x, z };
    }
  return p;
}
/** Steeper than this is a scramble he won't make. Worn ways are kinder. */
const trodden = Uint8Array.from(grid, (_, i) => {
  const { x, z } = at(i);
  return Number(nearest(x, z).distance < 2.1);
});
// Beaten ground. A walker keeps to it unless leaving it saves a good deal.
const worn = Uint8Array.from(grid, (_, i) => {
  const { x, z } = at(i);
  return Number(nearest(x, z).distance < 1.3);
});
const ROUGH = 1.6;
const isWorn = (x: number, z: number) =>
  !!worn[
    clamp(Math.round((z - north) / pitch), 0, rows - 1) * cols +
      clamp(Math.round((x - west) / pitch), 0, cols - 1)
  ];
/** How long a straight line feels, in squares of the grid. */
function toil(a: Spot, b: Spot) {
  const far = Math.hypot(b.x - a.x, b.z - a.z),
    n = Math.ceil(far / 0.3) || 1;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n;
    sum += isWorn(mix(a.x, b.x, u), mix(a.z, b.z, u)) ? 1 : ROUGH;
  }
  return ((sum / n) * far) / pitch;
}
const beaten = ways.map(({ narrow }, i) => {
  const c = allWays[i];
  return {
    half: narrow ? 0.95 : 1.35,
    marks: c.getSpacedPoints(Math.round(c.getLength() * 3)),
  };
});
/** If he is on a path and means to go along it, the next bit of that path. */
export function onward(p: Spot, x: number, z: number): Spot | undefined {
  const long = Math.hypot(x, z) || 1;
  let best = 0.6,
    ahead: Spot | undefined;
  for (const { half, marks } of beaten) {
    let k = -1,
      near = half;
    marks.forEach((m, i) => {
      const d = Math.hypot(m.x - p.x, m.z - p.z);
      if (d < near) [near, k] = [d, i];
    });
    if (k < 0) continue;
    for (const way of [5, -5]) {
      const to = marks[k + way];
      if (!to) continue;
      const u = to.x - marks[k].x,
        v = to.z - marks[k].z,
        along = (u * x + v * z) / (Math.hypot(u, v) * long);
      if (along > best) [best, ahead] = [along, to];
    }
  }
  return ahead;
}
const steepest = (x: number, z: number) =>
  trodden[
    clamp(Math.round((z - north) / pitch), 0, rows - 1) * cols +
      clamp(Math.round((x - west) / pitch), 0, cols - 1)
  ]
    ? 0.85
    : 0.42;
export function pass(a: Spot, b: Spot) {
  const far = Math.hypot(b.x - a.x, b.z - a.z),
    n = Math.ceil(far / 0.2) || 1;
  let y = ground(a.x, a.z);
  for (let i = 1; i <= n; i++) {
    const x = mix(a.x, b.x, i / n),
      z = mix(a.z, b.z, i / n),
      next = ground(x, z);
    if (!clear(x, z) || Math.abs(next - y) > (steepest(x, z) * far) / n + 0.002)
      return false;
    y = next;
  }
  return true;
}

let links: Int32Array | undefined;
const around = [1, -1, cols, -cols, cols + 1, cols - 1, 1 - cols, -1 - cols];
function chart() {
  // Eight neighbours for each square, -1 where he can't step.
  const open = Uint8Array.from(grid, (_, i) => {
    const { x, z } = at(i);
    return Number(clear(x, z));
  });
  const out = new Int32Array(grid.length * 8).fill(-1);
  for (let i = 0; i < grid.length; i++) {
    if (!open[i]) continue;
    around.forEach((d, k) => {
      const j = i + d;
      if (
        open[j] &&
        Math.abs((j % cols) - (i % cols)) < 2 &&
        pass(at(i), at(j))
      )
        out[i * 8 + k] = j;
    });
  }
  return out;
}
/** Work out where he can walk. It takes a while, so do it before he is up. */
export const survey = () => void (links ??= chart());
/** A walkable way to the place, or to the nearest place to it he can reach. */
export function route(from: Spot, to: Spot): Spot[] {
  // Straight there, unless both ends are on a path and the line leaves it.
  if (
    pass(from, to) &&
    (!isWorn(from.x, from.z) ||
      !isWorn(to.x, to.z) ||
      toil(from, to) < (Math.hypot(to.x - from.x, to.z - from.z) / pitch) * 1.1)
  )
    return [to];
  survey();
  const near = Math.round((from.x - west) / pitch),
    deep = Math.round((from.z - north) / pitch);
  let start = -1,
    best = Infinity;
  for (let j = deep - 2; j <= deep + 2; j++)
    for (let i = near - 2; i <= near + 2; i++) {
      const k = j * cols + i,
        s = at(k),
        d = Math.hypot(s.x - from.x, s.z - from.z);
      if (d < best && clear(s.x, s.z) && pass(from, s)) [best, start] = [d, k];
    }
  if (start < 0) return [];
  const cost = new Float32Array(grid.length).fill(Infinity),
    came = new Int32Array(grid.length).fill(-1);
  // Buckets by distance walked are enough: every step is one of two lengths.
  const queue: number[][] = [[start]];
  cost[start] = 0;
  const aim = ground(to.x, to.z);
  let end = start,
    gap = Infinity;
  // Once he is beside the place, anything nearer to it is found a few steps on.
  // Searching the rest of the island would hold up the picture.
  for (
    let b = 0;
    b < queue.length && !(gap < pitch && b > cost[end] * 2 + 12);
    b++
  )
    for (const i of queue[b] ?? []) {
      if (Math.floor(cost[i] * 2) < b) continue;
      const s = at(i),
        // The top of a rock is not near its foot.
        d =
          Math.hypot(s.x - to.x, s.z - to.z) +
          Math.max(0, Math.abs(grid[i] - aim) - 0.6);
      if (d < gap - 0.01) [gap, end] = [d, i];
      for (let k = 0; k < 8; k++) {
        const j = links![i * 8 + k];
        if (j < 0) continue;
        const c = cost[i] + (k < 4 ? 1 : 1.414) * (worn[j] ? 1 : ROUGH);
        if (c < cost[j] - 0.001) {
          cost[j] = c;
          came[j] = i;
          (queue[Math.floor(c * 2)] ??= []).push(j);
        }
      }
    }
  const path: Spot[] = [];
  for (let i = end; i !== start;) {
    path.unshift(at(i));
    // Cut corners wherever the straight line is walkable and no harder going.
    let j = came[i];
    while (
      j !== start &&
      pass(at(i), at(came[j])) &&
      toil(at(i), at(came[j])) < cost[i] - cost[came[j]] + 0.4
    )
      j = came[j];
    i = j;
  }
  path.unshift(at(start));
  if (path.length > 1 && pass(from, path[1])) path.shift();
  if (gap < 1 && pass(path[path.length - 1], to)) path.push(to);
  return path;
}

/** The same way with its bends rounded, wherever there is room to. */
export function rounded(from: Spot, way: Spot[]) {
  const out: Spot[] = [];
  way.forEach((bend, i) => {
    const a = i ? way[i - 1] : from,
      b = way[i + 1];
    if (!b) return out.push(bend);
    const before = Math.hypot(bend.x - a.x, bend.z - a.z),
      after = Math.hypot(b.x - bend.x, b.z - bend.z),
      cut = Math.min(0.9, before / 2, after / 2);
    const curve = [0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => {
      const p = ((1 - t) * (1 - t) * cut) / (before || 1),
        q = (t * t * cut) / (after || 1);
      return {
        x: bend.x + (a.x - bend.x) * p + (b.x - bend.x) * q,
        z: bend.z + (a.z - bend.z) * p + (b.z - bend.z) * q,
      };
    });
    const room = curve.every((s, k) => !k || pass(curve[k - 1], s));
    out.push(...(room ? curve : [bend]));
  });
  return out;
}

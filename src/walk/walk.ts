import * as T from "three";
import { scene, land, plants, box, ball, cyl, stick, faces, group, bake, randomSequence } from "../world/art";
import { human, pigs } from "../people/actors";
import { cow } from "../world/yard";
import { goat } from "../world/square";
import { pot, cypress } from "../world/scenery";
import { rocks } from "../world/island";
import { silverOlive, limestone } from "../climb/silver";
import { bush } from "../climb/wayside";
const luck = randomSequence(77), pick = <A>(a: A[]) => a[Math.floor(luck(0, a.length))];
const earth = ["#e3ac77", "#f1be83", "#eec391", "#efbe92", "#fbd097"];
const W = "#8a4f2e";
// ── a level: a flat top, flagged, with a wall of laid stones towards us
function level(x0: number, x1: number, z0: number, z1: number, y: number, low: number, floor = earth, stone = rocks) {
  box(land, floor[0], (x0 + x1) / 2, (y + low) / 2 - 0.06, (z0 + z1) / 2, x1 - x0, y - low, z1 - z0);
  for (let z = z1; z < z0 - 0.1; ) { const d = Math.min(z0 - z, luck(1, 1.6));
    for (let x = x0; x < x1 - 0.1; ) { const w = Math.min(x1 - x, luck(0.9, 2.3));
      box(land, pick(floor), x + w / 2, y - 0.02 + luck(0, 0.035), z + d / 2, w - 0.05, 0.1, d - 0.05); x += w; }
    z += d; }
  face(x0, x1, z0, low, y, stone);
}
/** The wall of stones below an edge. */
function face(x0: number, x1: number, z: number, low: number, y: number, stone = rocks) {
  for (let h = low; h < y - 0.05; ) { const t = Math.min(y - h, luck(0.5, 0.8));
    for (let x = x0; x < x1 - 0.05; ) { const w = Math.min(x1 - x, luck(0.7, 1.7));
      box(land, pick(stone), x + w / 2, h + t / 2, z + 0.05, w - 0.05, t - 0.05, 0.35 + luck(0, 0.16)); x += w; }
    h += t; }
}
/** Raw rock: big blocky lumps, for what nobody built. */
function crag(x: number, y: number, z: number, w: number, h: number, d: number) {
  box(land, pick(limestone), x, y + h / 2, z, w, h, d, luck(-0.12, 0.12));
  for (let i = 0; i < 5; i++) box(land, pick(limestone), x + luck(-w / 2, w / 2), y + luck(0.2, h * 0.9), z + d / 2 * luck(0.6, 1), luck(0.8, 1.7), luck(0.7, 1.6), luck(0.6, 1.1), luck(-0.3, 0.3));
}
/** A stair going up to the north. */
function stair(x: number, w: number, z0: number, y0: number, z1: number, y1: number, worn: string[], sway = 0) {
  const n = Math.round((y1 - y0) / 0.32);
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, d = (z0 - z1) / n, y = y0 + (y1 - y0) * (i + 1) / n;
    box(land, worn[i % worn.length], x + sway * Math.sin(u * 5) , (y + y0 - 0.4) / 2, z0 - (i + 0.5) * d, w + luck(-0.12, 0.12), y - y0 + 0.4, d + 0.06); }
}
const settle = (n: number, y: number, x: number, z: number, turn = 0, make: () => void) => {
  const before = scene.children.length; make();
  const parts = scene.children.slice(before), h = group(scene); h.add(...parts);
  h.updateWorldMatrix(true, true);
  const b = new T.Box3().setFromObject(h), c = b.getCenter(new T.Vector3()), o = group(scene, x, y, z, turn);
  h.position.set(-c.x, -b.min.y, -c.z); o.add(h); void n;
};
const who = (role: any, x: number, y: number, z: number, turn = 0) => { const p = human(role); p.root.position.set(x, y + 0.05, z); p.root.rotation.y = turn; p.pose(x + z, 0, 0.1); return p; };

/** A small old house: laid stone, flat earth roof on poles. `gap` leaves an opening in the front: where, how wide, how high. */
function house(x0: number, x1: number, back: number, front: number, y: number, h: number, windows: [number, number][] = [], gap?: { x: number; w: number; low: number; high: number }) {
  const w = x1 - x0, mid = (x0 + x1) / 2, clay = ["#f3dcb8", "#f7e3c2", "#eed2ab", "#e8c9a4"];
  if (!gap) { box(land, clay[2], mid, y + h / 2, (back + front) / 2, w, h, front - back); face(x0, x1, front, y, y + h, clay); }
  else { const a = gap.x - gap.w / 2, b = gap.x + gap.w / 2, d = front - 1.5;
    box(land, clay[2], mid, y + h / 2, (back + d) / 2, w, h, d - back); box(land, "#ffb648", gap.x, y + h / 2, d + 0.03, gap.w + 0.6, h, 0.04);
    for (const [p, q] of [[x0, a], [b, x1]]) { box(land, clay[2], (p + q) / 2, y + h / 2, (d + front) / 2, q - p - 0.02, h, front - d); face(p, q, front, y, y + h, clay); }
    box(land, clay[2], gap.x, y + gap.low / 2, front - 0.2, gap.w, gap.low, 0.4); face(a, b, front, y, y + gap.low, clay);
    box(land, clay[2], gap.x, y + (gap.high + h) / 2, front - 0.2, gap.w, h - gap.high, 0.4); face(a, b, front, y + gap.high, y + h, clay);
    box(land, W, gap.x, y + gap.low, front + 0.22, gap.w + 0.4, 0.12, 0.4); box(land, W, gap.x, y + gap.high, front + 0.18, gap.w + 0.4, 0.14, 0.3); }
  for (const [x, up] of windows) { box(land, "#3b2020", x, y + up, front + 0.2, 0.5, 0.62, 0.16); box(land, W, x, y + up + 0.36, front + 0.24, 0.72, 0.1, 0.2); }
  box(land, "#d9b483", mid, y + h + 0.1, (back + front) / 2, w + 0.3, 0.24, front - back + 0.35); box(land, "#e6c592", mid, y + h + 0.2, (back + front) / 2, w - 0.35, 0.12, front - back - 0.3);
  // reeds on the roof, laid by hand
  for (let z = back + 0.1; z < front - 0.05; z += 0.42) for (let x = x0 + 0.1; x < x1 - 0.2; ) { const l = Math.min(x1 - 0.1 - x, luck(0.7, 1.5)); box(land, pick(["#d2a86c", "#dcb67c", "#c99d62", "#e2c08a"]), x + l / 2, y + h + 0.24 + luck(0, 0.05), z + 0.2, l - 0.04, 0.1, 0.4, luck(-0.03, 0.03)); x += l; }
  for (let x = x0 + 0.4; x < x1; x += luck(0.75, 1.1)) stick(land, W, [x, y + h - 0.14, front], [x + luck(-0.04, 0.04), y + h - 0.16, front + luck(0.38, 0.52)], 0.075);
}
const L0 = 0, L1 = 3.2, L2 = 9.2, L3 = 10.2;
// The upper yards lie this much further up the hill than they are drawn below.
const up = 5.2, Z = (z: number) => (z < -23.3 ? z - up : z), kept = new Set<T.Object3D>();
const stays = (make: () => void) => { const a = land.children.length, b = plants.children.length; make(); land.children.slice(a).forEach((o) => kept.add(o)); plants.children.slice(b).forEach((o) => kept.add(o)); };
// the hill itself
box(land, "#cfb06a", 0, -3, -24, 60, 5.8, 110);
for (const [x, z, y, w, h, d] of [[-14.5, -13, 0, 9, 4.6, 9], [14.5, -14, 0, 9, 4.2, 9], [-17, -29.5, 0, 8, 11, 24], [17, -30, 0, 9, 10.6, 24], [-17, -44, 0, 9, 12.5, 16], [17, -44, 0, 9, 12.2, 16]] as const) {
  box(land, "#cdb878", x, y + h / 2, z, w, h, d); box(land, "#d9bf7c", x, y + h, z, w - 0.6, 0.3, d - 0.6);
  for (let i = 0; i < 6; i++) crag(x + luck(-w / 2, w / 2), y, z + d / 2 - 0.4, luck(1.6, 2.8), h * luck(0.55, 1), 1.4);
}
// ── 1 · The lower yard: beasts and herdsmen, inside the gate
level(-9.5, 9.5, 1, -13, L0 + 0.05, -1);
house(-9.4, -0.35, 1.5, 5.6, -0.1, 4.3, [[-6.8, 2.9], [-4.1, 1.5], [-2, 3]]); house(2.35, 9.3, 1.5, 4.5, -0.1, 3.8, [[3.9, 2.6], [5.2, 1.2], [7.4, 2.5]]);
for (const x of [-0.25, 2.25]) box(land, "#fff0d4", x, 1.3, 1.5, 0.35, 2.7, 0.7);
box(land, "#b3402a", 1, 2.8, 1.5, 3.1, 0.34, 0.8);
for (const [a, b] of [[-9.5, -2.1], [4.1, 9.5]]) face(a, b, 1.2, 0, 1);
const pen = (x: number, z: number, w: number, d: number) => { for (let i = 0; i <= 8; i++) for (const s of [0, 1]) { stick(land, W, [x + w * i / 8, 0, z + d * s], [x + w * i / 8 + luck(-.05,.05), 0.85, z + d * s], 0.07); if (i < 8) stick(land, "#9b522a", [x + w * i / 8, 0.62, z + d * s], [x + w * (i + 1) / 8, 0.62, z + d * s], 0.05); } };
pen(-8.8, -7.6, 4.6, 3.6);
let herd: ((t: number) => void)[] = [];
settle(0, L0 + 0.1, -6.5, -5.8, 0, () => { herd = pigs() as any; for (const p of herd) p(1); });
settle(0, L0 + 0.1, 6, -4.6, -0.5, () => cow());
crag(-8, 0, -11.2, 3.4, 2.6, 2);
level(-0.35, 2.35, 5.4, 1.2, 0.02, -1);
for (let z = 5.6; z < 21; z += luck(0.75, 1)) for (let x = -0.9 + luck(-0.3, 0.3) + 0.3 * Math.sin(z); x < 2.5; ) { const w = luck(0.7, 1.3); box(land, pick(limestone), x + w / 2, -0.02 + luck(0, 0.03), z, w - 0.12, 0.12, luck(0.6, 0.8), luck(-0.12, 0.12)); x += w; }
for (const [x, z, k] of [[-3.6, 6.8, .7], [-2.6, 13.4, .6], [4.6, 13, .8], [3.9, 6, .5], [-5, 16, .9]]) bush(x, -0.1, z, k);
for (const [x, z] of [[-5.6, 9.8], [6.4, 8.4]]) silverOlive(x, -0.1, z, 1.1);
// ── the one stair up
stair(1, 3.2, -9, 0, -13, L1, limestone);
// ── 2 · The spring
level(-0.6 - 9, -0.6, -11.2, -22, L1, 0, limestone); level(2.6, 9.6, -11.2, -22, L1, 0, limestone); level(-0.6, 2.6, -13, -22, L1, 0, limestone);
// rock face behind it, with the vault
for (let i = 0; i < 4; i++) crag(-2 + i * 1.33, L1, -22.6 - luck(0, .5), 1.7, 4.1 + luck(-0.7, 0.5), 1.6);
{ const g = group(land, 0.1, L1, -21.4);
  // corbelled: each course comes further in
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) box(g, pick(rocks), s * (1.75 - i * 0.17 + (i > 3 ? -(i - 3) * 0.12 : 0)), 0.24 + i * 0.47, 0, 0.95, 0.44, 1.5);
  box(g, "#f0e1d0", 0, 3.0, 0, 2.6, 0.5, 1.6);
  box(g, "#2b2233", 0, 1.3, -0.35, 2.3, 2.9, 0.5);
  box(g, "#4fa6a8", 0, 0.25, 0.35, 2.1, 0.12, 1.0); box(g, "#8fd6cf", -0.3, 0.33, 0.5, 0.9, 0.03, 0.4);
  for (const s of [-1, 1]) box(g, "#e8d6c6", s * 1.15, 0.22, 0.75, 0.3, 0.5, 1.5);
  box(g, "#f0e1d0", 0, 0.22, 1.5, 2.7, 0.5, 0.35); box(g, "#62b7b4", 0, 0.36, 0.95, 2.05, 0.06, 0.9); }
for (const [x, z] of [[-2.2, -19.6], [-2.8, -19.1], [2.3, -19.5]]) pot(land, x, L1, z, 0.85);
silverOlive(-7.4, L1, -15.6, 1.25); bush(7.9, L1, -20.2, 0.9); bush(8.6, L1, -13, 0.7);
box(land, "#f0e1d0", 5.6, L1 + 0.3, -14.2, 2.4, 0.3, 0.7); box(land, "#dbc5b5", 5.6, L1 + 0.1, -14.2, 1.9, 0.3, 0.5);
// ── the two stairs: narrow and cut in the rock; broad, and in sight of the hall
stays(() => {
  stair(-4.2, 1.7, -21.4, L1, -31.8, L2, limestone, 0.25);
  for (const [x, z, h, w] of [[-6.1, -23.6, 1.3, 1.5], [-6.1, -27.4, 5, 1.5]]) crag(x, L1, z, w, h, 3.6);
  for (const [z, h] of [[-24.8, 5], [-26.8, 5.6], [-28.4, 5.9]]) for (let i = 0; i < 4; i++) crag(-2 + i * 1.35, L1, z - luck(0, 0.4), 1.8, h + luck(-0.5, 0.1), 2);
  for (const [x, z, y] of [[-1.9, -25.6, 7.9], [1.6, -27.4, 8.6], [0.4, -24.3, 7.8]]) bush(x, y, z, 0.6);
  level(6.9, 9.6, -21.8, -31, 6.1, L1); level(-9.6, -6.6, -21.8, -31, 5.6, L1);
  silverOlive(8.3, 6.1, -26, 1.1); silverOlive(-8.5, 5.6, -24.4, 0.9); bush(8.2, 6.1, -23, 0.6);
  for (const [x, w, h] of [[-8.4, 2.2, 2.6], [-7.4, 1, 2.9]]) crag(x, 5.6, -28.2, w, h, 2.4);
  box(land, limestone[0], -7.65, 6.9, -29.6, 3.5, 2.7, 2.8);
  house(-9.4, -5.95, -31, -28.1, 8.2, 2.9, [[-8.7, 1.8]], { x: -6.95, w: 1.6, low: 0.75, high: 2.45 });
  for (const x of [-5.36, -3.5]) { box(land, "#f3dcb8", x, L2 + 1.05, -31.95, 0.36, 2.3, 0.5); }
  box(land, W, -4.43, L2 + 2.28, -31.95, 2.5, 0.2, 0.62); box(land, "#d9b483", -4.43, L2 + 2.45, -31.95, 2.7, 0.16, 0.8);
  cypress(-5.62, -31.35, 4.4, L2);
  for (const x of [-6.72, -5.38]) box(land, W, x, 6.75, -25.3, 0.2, 2.3, 0.3);
  box(land, W, -6.05, 7.95, -25.3, 1.7, 0.2, 0.36);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) box(land, ["#fff3da", "#dfc49b", "#f2dbb4"][(i * 2 + j) % 3], (i % 2 ? [-6.45, -5.83] : [-6.27, -5.65])[j], 5.82 + i * 0.43, -25.32, (i % 2 ? [0.4, 0.76] : [0.76, 0.4])[j], 0.37, 0.24, luck(-0.05, 0.05));
  box(land, "#6b4630", -6.05, 6.75, -25.44, 1.2, 2.2, 0.1);
  stair(4.6, 3.6, -21.4, L1, -31.8, L2, ["#ffe6bf", "#fff0d4", "#f6d3af"]);
  for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) box(land, "#fff0d4", 4.6 + s * 2.05, (L1 + 0.9 + (L2 - L1) * (i + 1) / 4) / 2, -22.7 - i * 2.6, 0.55, L1 + 0.9 + (L2 - L1) * (i + 1) / 4, 2.6);
    cyl(land, "#b3402a", 4.6 + s * 2.05, L2 + 1.7, -31.4, 0.3, 0.24, 1.9); cyl(land, "#b3402a", 4.6 + s * 2.05, L1 + 1.4, -21.2, 0.3, 0.24, 2.8); }
});
// ── 3 · Two yards at the top, with a wall between
level(-9.6, -5.2, -25.6, -38, L2, 0); level(-5.2, -3.2, -26.6, -38, L2, 3); level(-3.2, 2.6, -23.6, -38, L2, 3); level(2.6, 6.6, -26.6, -38, L2, 3); level(6.6, 10.2, -25.6, -38, L2, 0);
face(-1.7, -1.1, -24, L2, L2 + 2.1); for (let z = -24; z > -36.5; z -= 1.1) { if (z < -26 && z > -28) continue; box(land, pick(["#ffe9c6", "#fff0d4", "#f7dfb8"]), -1.4, L2 + 1, z - 0.55, 0.6, 2.1 + luck(-.05,.05), 1.1); box(land, "#b3402a", -1.4, L2 + 2.12, z - 0.55, 0.8, 0.16, 1.12); }
for (const z of [-26.35, -28.25]) { box(land, "#fff0d4", -1.4, L2 + 1.3, z, 0.9, 2.6, 0.42); box(land, "#1d6467", -1.4, L2 + 2.66, z, 1.1, 0.2, 0.62); }
box(land, "#ffe6bf", -1.4, L2 + 0.05, -27.3, 2.6, 0.08, 1.5);
// servants: mill, jars, oven
cyl(land, "#cdb5a9", -5.4, L2 + 0.3, -30.4, 0.8, 0.9, 0.6); cyl(land, "#e8d6c6", -5.4, L2 + 0.75, -30.4, 0.5, 0.55, 0.32); stick(land, W, [-5.4, L2 + 0.95, -30.4], [-4.5, L2 + 1.05, -30], 0.05);
for (let i = 0; i < 5; i++) pot(land, -8.9 + (i % 2) * 0.7, L2, -33 + i * 0.75, 1.05);
ball(land, "#f0cfa2", -3.2, L2 + 0.5, -34.6, 1.1, 1.0, 1.1); box(land, "#3b2020", -3.2, L2 + 0.45, -33.6, 0.7, 0.7, 0.2);
// the court: altar, hides, rosette
cyl(land, "#7f2331", 4.6, L2 + 0.045, -31.6, 2.7, 2.7, 0.06, 28); cyl(land, "#f0b04a", 4.6, L2 + 0.05, -31.6, 2.5, 2.5, 0.07, 28); cyl(land, "#1d6467", 4.6, L2 + 0.055, -31.6, 2.35, 2.35, 0.08, 28); cyl(land, "#f0b04a", 4.6, L2 + 0.06, -31.6, 0.6, 0.6, 0.09, 12);
for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; box(land, "#f0b04a", 4.6 + 1.3 * Math.sin(a), L2 + 0.1, -31.6 + 1.3 * Math.cos(a), 0.22, 0.03, 1.1, a); }
box(land, "#fff0d4", 8.6, L2 + 0.45, -31, 1.5, 0.9, 1); cyl(land, "#6b3a24", 8.6, L2 + 0.98, -31, 0.4, 0.3, 0.16); ball(land, "#ff9a2e", 8.6, L2 + 1.2, -31, 0.22, 0.34, 0.22);
// ── 4 · The hall
stair(4.6, 4.2, -36.4, L2, -38, L3, ["#b3402a", "#c9512f"]); stair(-6, 1.5, -36.8, L2, -38, L3, limestone);
level(-9.6, 10.2, -38, -52, L3, L2 - 1, ["#e9b98a", "#f0c79b", "#e6b083"]);
box(land, "#7f2331", 4.6, L3 + 0.05, -45, 3.4, 0.08, 13);
// a table for the men in the hall
box(land, "#8a4f2e", 7.1, L3 + 0.72, -41.3, 2, 0.12, 0.8); for (const x of [6.3, 7.9]) for (const z of [-41.6, -41]) stick(land, W, [x, L3, z], [x, L3 + 0.7, z], 0.06);
for (const [x, z] of [[6.5, -41.4], [7.7, -41.2]]) { cyl(land, "#f0b04a", x, L3 + 0.86, z, 0.1, 0.07, 0.18); } ball(land, "#c98a4b", 7.1, L3 + 0.86, -41.35, 0.26, 0.13, 0.2);
for (const x of [0.2, 9]) for (const z of [-39, -44.5]) { cyl(land, "#a8322a", x, L3 + 1.9, z, 0.42, 0.33, 3.8); box(land, "#fff0d4", x, L3 + 3.95, z, 1.2, 0.36, 1.2); cyl(land, "#1d6467", x, L3 + 0.2, z, 0.5, 0.55, 0.4); }
for (let i = 0; i < 11; i++) { const x = -8.7 + i * 1.8; box(land, i % 2 ? "#1d6467" : "#7f2331", x, L3 + 1.7, -52, 1.78, 3.2, 0.5); box(land, "#f0cfa2", x, L3 + 1.8, -51.72, 0.62, 0.62, 0.06).rotation.z = Math.PI / 4; }
box(land, "#fff0d4", 0.3, L3 + 3.4, -52, 19.9, 0.35, 0.7); box(land, "#fff0d4", 0.3, L3 + 0.15, -52, 19.9, 0.4, 0.7);
for (const [a, b] of [[-9.6, -7], [-5, 1.9], [7.3, 10.2]]) { box(land, "#fff0d4", (a + b) / 2, L3 + 0.6, -38.3, b - a, 1.2, 0.5); box(land, "#1d6467", (a + b) / 2, L3 + 1.25, -38.3, b - a, 0.16, 0.62); }
for (const [x, y, z, k] of [[-13, 4.7, -12, 1.2], [13.4, 4.3, -13, 1.3], [-15, 11.1, -22, 1.3], [15.4, 10.7, -23, 1.2], [-14.6, 11.1, -31, 1.1], [15, 12.3, -40, 1.3], [-14.6, 12.6, -41, 1.3], [-13, 0, -3, 1.2], [13, 0, -1, 1.3]]) silverOlive(x, y, z, k);
for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, z = -luck(0, 46), y = z > -9 ? 0 : z > -17.5 ? 4.5 : z > -36 ? 11 : 12.5; bush(s * luck(11.6, 15.5), y, z, luck(0.5, 1)); }
for (const o of [...land.children, ...plants.children]) if (!kept.has(o)) o.position.z = Z(o.position.z);
bake(land); bake(plants);

// ── Where he can walk. The height of the ground, or nothing where there is none.
type Spot = { x: number; z: number };
const mix = (a: number, b: number, u: number) => a + (b - a) * u,
  between = (v: number, a: number, b: number) => v >= a && v <= b;
function height(x: number, z: number): number | undefined {
  if (z > 0.6) return z < 5.8 ? (between(x, 0, 2) ? 0 : undefined) : z < 10.4 && between(x, -1, 2.9) ? 0 : undefined;
  if (z > -3 && !between(x, -0.6, 2.6)) return;
  if (x < -5.7 && z < -28 && z > -33.3) return;
  if (between(x, -0.5, 2.5) && between(z, -13, -9)) return mix(0, L1, (-9 - z) / 4);
  if (between(z, -31.8, -21.4)) { const u = (-21.4 - z) / 10.4, y = mix(L1, L2, u);
    if (Math.abs(x + 4.2 - 0.25 * Math.sin(u * 5)) < 0.72) return y;
    if (Math.abs(x - 4.6) < 1.65) return y; }
  if (z < -21.4) { if (z > -28.8) return; z += up; }
  if (between(x, 2.7, 6.5) && between(z, -38, -36.4)) return mix(L2, L3, (-36.4 - z) / 1.6);
  if (between(x, -6.65, -5.35) && between(z, -38, -36.8)) return mix(L2, L3, (-36.8 - z) / 1.2);
  if (between(x, -9.2, 9.2) && between(z, -10.8, 0.6)) return 0;
  if (between(x, -9.3, 9.3) && between(z, -21.4, -11.5)) return L1;
  if (between(x, -9.3, 9.9) && between(z, -37.8, -26.6)) return L2;
  if (between(x, -2.8, 2.2) && between(z, -26.6, -23.9)) return L2;
  if (between(x, -9.3, 9.9) && between(z, -51.5, -38)) return z > -38.7 && !(between(x, -6.8, -5.2) || between(x, 2.2, 7)) ? undefined : L3;
}
// What stands in the way: rounds, and squares.
const rounds: [number, number, number][] = [[6, -4.6, 1.1], [-2.2, -19.6, .45], [-2.8, -19.1, .45], [2.3, -19.5, .45], [-7.4, -15.6, .55], [5.6, -14.2, .9], [7.9, -20.2, .7], [8.6, -13, .6],
  [-5.4, -30.4, 1], [-3.2, -34.6, 1.2], [8.6, -31, .95], [9.4, -29.2, .5], [7.2, -29.4, .5], [.2, -39, .6], [9, -39, .6], [.2, -44.5, .6], [9, -44.5, .6], [2.55, -26.2, .3], [6.65, -26.2, .3], [2.55, -21.2, .3], [6.65, -21.2, .3], ...[0,1,2,3,4].map((i): [number, number, number] => [-8.9 + (i % 2) * .7, -33 + i * .75, .5])];
const squares: [number, number, number, number][] = [[-9, -4, -7.8, -3.8], [-9.6, -6.1, -12.4, -10.1], [-1.8, 2, -21.6, -19.5], [-1.8, -1, -36.6, -28.1], [-1.8, -1, -26.5, -23.4], [6.1, 8.1, -41.7, -40.9]];
for (const r of rounds) r[1] = Z(r[1]);
for (const q of squares) if (q[3] < -23) { q[2] -= up; q[3] -= up; }
rounds.push([-5.36, -31.95, .2], [-3.5, -31.95, .2]);
const folk: { x: number; z: number; r: number }[] = [];
/** `crowd`: people are in the way too. From a place too near one of them he can still step back. */
function stands(x: number, z: number, crowd: boolean | Spot = true) {
  const y = height(x, z);
  if (y === undefined) return;
  if (rounds.some(([a, b, r]) => Math.hypot(x - a, z - b) < r + 0.18)) return;
  if (squares.some(([a, b, c, d]) => x > a - 0.15 && x < b + 0.15 && z > c - 0.15 && z < d + 0.15)) return;
  if (crowd && folk.some((f) => { const d = Math.hypot(x - f.x, z - f.z); return d < f.r && (crowd === true || d < Math.hypot(crowd.x - f.x, crowd.z - f.z)); })) return;
  return y;
}
function pass(a: Spot, b: Spot, crowd = true) {
  const long = Math.hypot(b.x - a.x, b.z - a.z), n = Math.max(1, Math.ceil(long / 0.12));
  let y = height(a.x, a.z) ?? 0;
  for (let i = 1; i <= n; i++) { const h = stands(mix(a.x, b.x, i / n), mix(a.z, b.z, i / n), crowd && a);
    if (h === undefined || Math.abs(h - y) > 0.2) return false; y = h; }
  return true;
}
/** The way there, over a grid, with the needless corners taken out. */
const grid = 0.4, across = 50, deep = 173, spot = (k: number): Spot => ({ x: -9.6 + (k % across) * grid, z: 10.4 - Math.floor(k / across) * grid });
const links = new Map<number, number[]>();
for (let k = 0; k < across * deep; k++) { const p = spot(k); if (stands(p.x, p.z, false) === undefined) continue; const to: number[] = [];
  for (const [i, j] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]) { const x = k % across + i, n = k + i + j * across; if (x < 0 || x >= across || n < 0 || n >= across * deep) continue; if (pass(p, spot(n), false)) to.push(n); }
  links.set(k, to); }
function route(from: Spot, to: Spot, round = false): Spot[] {
  if (pass(from, to)) return [to];
  const near = (p: Spot, leads: boolean) => { let best = -1, d = 9e9; for (const k of links.keys()) { const q = spot(k), l = Math.hypot(q.x - p.x, q.z - p.z); if (l < d && (!leads || pass(p, q, false))) { d = l; best = k; } } return best; };
  const a = near(from, true), b = near(to, false); if (a < 0 || b < 0) return [];
  const cost = new Map([[a, 0]]), came = new Map<number, number>(), open = new Set([a]), goal = spot(b);
  while (open.size) { let k = -1, least = 9e9; for (const n of open) { const p = spot(n), f = cost.get(n)! + Math.hypot(p.x - goal.x, p.z - goal.z); if (f < least) { least = f; k = n; } }
    if (k === b) break; open.delete(k); const p = spot(k);
    for (const n of links.get(k)!) { const q = spot(n); if (round && n !== b && folk.some((f) => Math.hypot(q.x - f.x, q.z - f.z) < f.r + 0.15)) continue; const c = cost.get(k)! + Math.hypot(p.x - q.x, p.z - q.z); if (c < (cost.get(n) ?? 9e9)) { cost.set(n, c); came.set(n, k); open.add(n); } } }
  if (!came.has(b)) return [];
  const all = [spot(b)]; for (let k = b; came.has(k); ) { k = came.get(k)!; all.unshift(spot(k)); }
  const way: Spot[] = []; let at = from; while (all.length) { let i = all.length - 1; while (i > 0 && !pass(at, all[i])) i--; at = all[i]; way.push(at); all.splice(0, i + 1); }
  return way;
}
// ── People. They are at work, and say nothing.
type Person = ReturnType<typeof human>;
const stop = (role: any, x: number, z: number, turn: number, size = 0.62) => { z = Z(z); const p = human(role), y = height(x, z)!; p.root.position.set(x, y + 0.05, z); p.root.rotation.y = turn; const spot = { x, z, r: size }; folk.push(spot); return { p, turn, spot, looks: false }; };
const him = human("beggar");
const hides = group(scene, 1.5, L2 + 0.06, -41.35, 0.3); for (const [x, z, a, b, c] of [[0, 0, 1.05, 0.7, "#a9683c"], [0.35, -0.1, 0.8, 0.6, "#c58a55"], [-0.45, 0.1, 0.6, 0.55, "#e6cfa6"]] as const) ball(hides, c, x, 0.04, z, a, 0.1, b); bake(hides, undefined, false);
const queen = human("queen"); queen.root.position.set(-6.95, 7.5, -28.7);
const still = [stop("nurse", -7.9, -28.6, 1.2), stop("maid", -6.7, -30.2, 1.6), stop("shepherd", 4.1, -5.4, 0.9), stop("antinous", 5.5, -42, 0), stop("guest", 7.2, -42.6, -0.4)];
for (const s of still) s.looks = s.p.root.name === "guest" || s.p.root.name === "antinous";
// The household at work. Each goes round a few places, rests at each, and begins again.
type Load = "none" | "head" | "hip" | "set" | "tray";
type Halt = { x: number; z: number; rest: number; face: number; here?: Load; then?: Load; via?: Spot[] };
function worker(role: any, pace: number, halts: Halt[], first = 0, opts: { looks?: boolean; load?: "jar" | "tray" } = {}) {
  const p = human(role), at = halts.map((h) => ({ x: h.x, z: Z(h.z) })), ways = at.map((a, i) => { let from = a; return [...(halts[i].via ?? []), at[(i + 1) % at.length]].flatMap((b) => { const way = route(from, b); from = b; return way; }); });
  const load = group(p.root);
  if (opts.load === "jar") pot(load, 0, 0, 0, 0.62);
  if (opts.load === "tray") { box(load, W, 0, 0, 0, 1, 0.07, 0.6); for (const [x, z] of [[-0.27, 0.05], [0.05, -0.1], [0.3, 0.08]]) ball(load, "#d99a55", x, 0.13, z, 0.19, 0.13, 0.16); }
  if (opts.load) bake(load, undefined, false);
  const w = { p, role, pace, halts, ways, load, looks: !!opts.looks, halt: first, leg: -1, path: undefined as Spot[] | undefined, rest: halts[first].rest, on: { ...at[first] }, off: 0, blocked: 0, head: halts[first].face, holds: "none" as Load, r: 0.5, x: at[first].x, z: at[first].z };
  const before = halts[(first + halts.length - 1) % halts.length]; w.holds = halts[first].here ?? before.then ?? "none";
  p.root.position.set(w.x, height(w.x, w.z)! + 0.05, w.z); p.root.rotation.y = w.head; folk.push(w); return w;
}
type Worker = ReturnType<typeof worker>;
// Up the middle of the narrow stair, which bends.
const narrow: Spot[] = [{ x: -4.2, z: -21 }, { x: -3.96, z: -24 }, { x: -4.05, z: -26.6 }, { x: -4.34, z: -29.2 }, { x: -4.44, z: -32.2 }], down = [...narrow].reverse();
const N = Math.PI, fill = (x: number): Halt => ({ x, z: -19.15, rest: 7, face: N, here: "set", then: "head", via: narrow }), pour = (x: number, z: number): Halt => ({ x, z, rest: 4, face: -N / 2, then: "hip", via: down });
const maids = [worker("maid", 1.55, [fill(1.35), pour(-7.3, -32.3)], 0, { load: "jar" }), worker("maid", 1.55, [fill(-0.75), pour(-7.3, -31.4)], 1, { load: "jar" })];
const workers: Worker[] = [...maids,
  // Eumaeus: his pigs, then up the narrow stair and through the wall to the court
  worker("farmer", 1.5, [{ x: -3.5, z: -5.9, rest: 26, face: -N / 2, via: [{ x: -1.6, z: -15 }, { x: -4.4, z: -17.2 }, ...narrow, { x: -2.4, z: -32.5 }] }, { x: 0.6, z: -29, rest: 9, face: N / 2, via: [{ x: -2.4, z: -32.5 }, ...down, { x: -4.4, z: -17.2 }, { x: -1.6, z: -15 }] }]),
  // Melanthius: his goats in the court, and the beasts below, by the broad stair
  worker("goatherd", 1.7, [{ x: 7.9, z: -28, rest: 24, face: 0.1 }, { x: 7.4, z: -8.2, rest: 16, face: -0.6 }], 0, { looks: true }),
  // Bread from the oven, in at the servants' door of the hall
  worker("servant", 1.6, [{ x: -3.2, z: -32.9, rest: 6, face: N, then: "tray", via: [{ x: -6, z: -41.4 }, { x: -6, z: -44.2 }] }, { x: 7, z: -40.3, rest: 5, face: N, then: "none", via: [{ x: -6, z: -44.2 }, { x: -6, z: -41.4 }] }], 0, { load: "tray" })];
const lies: Record<Load, [number, number, number, number]> = { none: [0, 0, 0, 0], head: [0, 2.02, 0.05, 0], hip: [-0.62, 0.86, 0.12, 0.35], set: [0, 0.52, 0.95, 0], tray: [0, 1.12, 0.78, 0] };
let drawn = -99, arrived = 0;
/** Puts someone somewhere, at one of their halts. */
function put(w: Worker, halt: number, rest = w.halts[halt].rest, at?: Spot) { const h = w.halts[halt], q = at ?? { x: h.x, z: Z(h.z) }; const before = w.halts[(halt + w.halts.length - 1) % w.halts.length];
  Object.assign(w, { halt, leg: -1, path: undefined, rest, off: 0, blocked: 0, head: h.face, holds: h.here ?? before.then ?? "none", x: q.x, z: q.z }); w.on.x = q.x; w.on.z = q.z; }
function walkVia(w: Worker, halt: number, path: Spot[], holds: Load = "none") { let from: Spot = w.on; w.path = path.flatMap((b) => { const way = route(from, b); from = b; return way; }); w.halt = (halt + w.halts.length - 1) % w.halts.length; w.leg = 0; w.holds = holds; }
// Two of the suitors, and his son.
const ages = 1e9;
const rude = worker("guest", 1.7, [{ x: 5.3, z: -29.3, rest: ages, face: -1.7 }, { x: 5.9, z: -39.6, rest: ages, face: -0.4 }]),
  crony = worker("guest", 1.7, [{ x: 4.3, z: -31.2, rest: ages, face: -0.9 }, { x: 3.2, z: -40.6, rest: ages, face: 0.4 }]),
  son = worker("son", 1.5, [{ x: 3.2, z: -29.3, rest: ages, face: 1.55 }, { x: 3.75, z: -29.3, rest: ages, face: 1.55 }]);
const men = [rude, crony, son]; workers.push(...men);
{ const sword = group(son.p.root, -0.42, 0.86, 0.05); stick(sword, "#5b2d1c", [0, 0.1, 0.12], [-0.08, -0.62, -0.2], 0.06); stick(sword, "#f0b04a", [0, 0.1, 0.12], [0.02, 0.3, 0.2], 0.045); bake(sword, undefined, false); }
const stain = group(son.p.root); for (let i = 0; i < 9; i++) { const a = -1.2 + (i % 5) * 0.6, h = 1.36 - i * 0.075, r = 0.4 + (1.36 - h) * 0.12; ball(stain, i % 2 ? "#a3164a" : "#8a1240", Math.sin(a) * r, h, Math.cos(a) * r * 0.86, 0.15, 0.19, 0.12, a); } bake(stain, undefined, false);
const pool = group(scene, 0, 0, 0); for (const [x, z, r] of [[0, 0, 0.36], [0.3, 0.16, 0.22], [-0.24, 0.24, 0.16]]) ball(pool, "#8a1240", x, 0, z, r, 0.025, r * 0.8); bake(pool, undefined, false); pool.visible = false;
const cup = group(rude.p.right, 0.14, -0.5, 0.3); cyl(cup, "#f0b04a", 0, 0.08, 0, 0.13, 0.08, 0.2); bake(cup, undefined, false);
const pour_ = group(scene); for (let i = 0; i < 6; i++) ball(pour_, "#7a1537", 0, 0, i / 6, 0.07 - i * 0.005, 0.07, 0.12); bake(pour_, undefined, false); pour_.visible = false;
function work(w: Worker, dt: number) { let went = 0; const h = w.halts[w.halt];
  if (w.leg < 0) { w.rest -= dt; w.off *= 1 - Math.min(1, dt * 4);
    const look = w.looks && Math.hypot(pos.x - w.x, pos.z - w.z) < 6.5 && Math.abs(height(pos.x, pos.z)! - height(w.x, w.z)!) < 1.5;
    w.head = toward(w.head, look ? Math.atan2(pos.x - w.x, pos.z - w.z) : h.face, dt * 4);
    // The maids don't leave the water together, and the first of them is still there when he comes up to it.
    const maid = w.role === "maid" && w.halt === 0, stay = maid && (t - drawn < 14 || (arrived < 3 && w === maids[0] && pos.z > -21.4));
    if (w.rest <= 0 && !stay) { if (maid) drawn = t; w.leg = 0; w.holds = h.then ?? "none"; } }
  else { const way = w.path ?? w.ways[w.halt], to = way[w.leg], dx = to.x - w.on.x, dz = to.z - w.on.z, l = Math.hypot(dx, dz), k = Math.min(l, w.pace * dt);
    const near = Math.hypot(w.x + dx / (l || 1) * k - pos.x, w.z + dz / (l || 1) * k - pos.z), was = Math.hypot(w.x - pos.x, w.z - pos.z);
    // They wait for him to move, and after a moment go round him.
    // Of two of them, the later in the list lets the other by.
    const by = workers.some((v) => { if (v === w || workers.indexOf(v) > workers.indexOf(w)) return false; const gap = Math.hypot(v.x - w.x, v.z - w.z); return gap < 0.95 && Math.hypot(w.x + dx / (l || 1) * k - v.x, w.z + dz / (l || 1) * k - v.z) < gap; });
    if (((near < 0.9 && near < was) || by) && w.blocked < 2) w.blocked += dt; else { if (near > 1.4 && !by) w.blocked = 0; w.on.x += dx / (l || 1) * k; w.on.z += dz / (l || 1) * k; went = k;
      if (l > 0.05) w.head = toward(w.head, Math.atan2(dx, dz), dt * 6);
      if (l < 0.05 && ++w.leg >= way.length) { w.leg = -1; w.path = undefined; w.halt = (w.halt + 1) % w.halts.length; w.rest = w.halts[w.halt].rest; w.holds = w.halts[w.halt].here ?? w.holds; } }
    // Each keeps to the right, so that two can pass on a stair.
    const side = w.blocked >= 2 ? 0.6 : 0.36; w.off += ((ok(w, side) ? side : ok(w, 0.18) ? 0.18 : 0) - w.off) * Math.min(1, dt * 4); }
  w.x = w.on.x - Math.cos(w.head) * w.off; w.z = w.on.z + Math.sin(w.head) * w.off;
  w.p.root.position.set(w.x, (height(w.x, w.z) ?? height(w.on.x, w.on.z)!) + 0.05, w.z); w.p.root.rotation.y = w.head; w.p.pose(t + w.pace * 9, went, dt);
  const [x, y, z, tilt] = lies[w.holds]; w.load.visible = w.holds !== "none"; w.load.position.set(x, y, z); w.load.rotation.z = tilt;
  if (w.holds === "head") { w.p.right.rotation.set(-2.75, 0, -0.25); }
  if (w.holds === "tray" || w.holds === "set") { w.p.arm.rotation.x = w.p.right.rotation.x = -0.75; } }
function ok(w: Worker, by: number) { const x = w.on.x - Math.cos(w.head) * by, z = w.on.z + Math.sin(w.head) * by, a = stands(x, z, false), b = height(w.on.x, w.on.z)!; return a !== undefined && Math.abs(a - b) < 0.4; }
settle(0, L2 + 0.05, 9.4, Z(-29.2), 0.5, () => goat(1)); settle(0, L2 + 0.05, 7.2, Z(-29.4), -0.6, () => goat(0));
settle(0, L0 + 0.1, 6, -4.6, -0.5, () => cow());
scene.traverse((o: any) => { if (o.isMesh && o.material.transparent) o.visible = false; });
// ── Light, as in the game. What stands still is shaded once.
const sun = new T.DirectionalLight(0xffd9a0, 2.4); sun.position.set(-26, 44, 22); sun.target.position.set(0, 4, -26);
Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 38, bottom: -38, far: 150 }); sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.04; sun.castShadow = true;
scene.add(sun, sun.target, new T.HemisphereLight(0xfff1f4, 0xf6c4a4, 1.7)); scene.background = new T.Color("#cdb878");
const blob = (who: Person) => { const m = new T.Mesh(new T.CircleGeometry(0.5, 18), new T.MeshBasicMaterial({ color: "#4a2a2a", transparent: true, opacity: 0.26, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.07; who.root.add(m); who.root.traverse((o) => (o.castShadow = false)); };
[him, ...workers.map((w) => w.p)].forEach(blob); queen.root.traverse((o) => (o.castShadow = false));
const gl = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance" }); gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap; gl.shadowMap.autoUpdate = false; gl.shadowMap.needsUpdate = true;
const page = gl.domElement; document.getElementById("view")!.append(page);
const cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 160), off = new T.Vector3(0, 28, 31).multiplyScalar(1.6), look = new T.Vector3(), goal = new T.Vector3(), slant = 28 / Math.hypot(28, 31);
function fit() { const w = innerWidth, h = innerHeight, a = w / h, high = Math.max(16.95, 10.3 / a) / 0.93; gl.setPixelRatio(Math.min(2, devicePixelRatio)); gl.setSize(w, h); Object.assign(cam, { top: high / 2, bottom: -high / 2, right: high * a / 2, left: -high * a / 2 }); cam.updateProjectionMatrix(); }
addEventListener("resize", fit); fit();
// ── Steering: hold or drag to lead him, or tap where he should go.
const pos = { x: 1, z: 8.8 }; let turn = Math.PI, way: Spot[] = [], thumb: { x: number; y: number; since: number; moved: boolean } | undefined, side = 1, t = 0, y = 0, led = false;
const keys = new Set<string>(), arrows: Record<string, number[]> = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
addEventListener("keydown", (e) => { if (asleep && (arrows[e.key] || e.key === " " || e.key === "Enter")) { document.body.classList.remove("asleep"); wake(); } if (arrows[e.key]) { keys.add(e.key); e.preventDefault(); } }); addEventListener("keyup", (e) => keys.delete(e.key)); addEventListener("blur", () => keys.clear());
const leads = () => !!thumb && (thumb.moved || performance.now() - thumb.since > 220);
let began = 0;
page.onpointerdown = (e) => { if (asleep) { document.body.classList.remove("asleep"); wake(); return; } began = e.timeStamp; page.setPointerCapture(e.pointerId); thumb = { x: e.clientX, y: e.clientY, since: performance.now(), moved: false }; };
page.onpointermove = (e) => { if (!thumb) return; thumb.moved ||= Math.hypot(e.clientX - thumb.x, e.clientY - thumb.y) > 12; if (thumb.moved) Object.assign(thumb, { x: e.clientX, y: e.clientY }); };
page.onpointerup = (e) => { if (thumb && !thumb.moved && e.timeStamp - began < 260) tap(thumb.x, thumb.y); else way = []; thumb = undefined; };
page.onpointercancel = () => { thumb = undefined; };
const ray = new T.Raycaster();
function tap(x: number, yy: number) { tries = 0; ray.setFromCamera(new T.Vector2(x / innerWidth * 2 - 1, 1 - yy / innerHeight * 2), cam); const p = ray.ray.origin.clone(), d = ray.ray.direction.clone().multiplyScalar(0.1);
  for (let i = 0; i < 1600; i++) { p.add(d); const h = height(p.x, p.z); if (p.y <= (h ?? -0.1)) break; } way = route(pos, { x: p.x, z: p.z }); }
const pace = 3.63;
function stride(x: number, z: number, size: number) { const angle = Math.atan2(x, z);
  for (const by of [0, .25, .5, .8, 1.1, 1.4, -.25, -.5, -.8, -1.1, -1.4]) { const lean = by * side, go = size * Math.cos(lean * .8), next = { x: pos.x + Math.sin(angle + lean) * go, z: pos.z + Math.cos(angle + lean) * go };
    if (!pass(pos, next)) continue; Object.assign(pos, next); turn = angle + lean; if (by < 0) side = -side; return go; }
  return 0; }
let was = { to: {} as Spot, left: 9e9, since: 0 }, tries = 0;
const toward = (from: number, to: number, k: number) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * Math.min(1, k);
const feet = new T.Vector3();
function step(dt: number) { let x = 0, z = 0; for (const k of keys) { x += arrows[k][0]; z += arrows[k][1]; }
  if (leads()) { way = []; feet.set(pos.x, y + .3, pos.z).project(cam); x = thumb!.x - (feet.x + 1) / 2 * innerWidth; z = (thumb!.y - (1 - feet.y) / 2 * innerHeight) / slant; if (Math.hypot(x, z) < 16) return 0; }
  if (x || z) { way = []; return stride(x, z, pace * dt); }
  if (!way.length) return 0; const to = way[0], left = Math.hypot(to.x - pos.x, to.z - pos.z); if (left < .06) { way.shift(); return step(dt); }
  const last = way[way.length - 1], gone = stride(to.x - pos.x, to.z - pos.z, Math.min(left, pace * dt)), now = Math.hypot(to.x - pos.x, to.z - pos.z);
  // Somebody in the way: he looks for a way round, waits a little, and stops if he is as good as there.
  if (to !== was.to || now < was.left - 0.02) was = { to, left: now, since: t };
  else if (t - was.since > 0.35) { if (Math.hypot(last.x - pos.x, last.z - pos.z) < 1.3 || ++tries > 16) { way = []; tries = 0; } else { const other = route(pos, last, true); if (other.length) way = other; was = { to: way[0], left: 9e9, since: t }; } }
  return gone; }
// ── Words: a thought, or somebody speaking. They come and go, and never stop him.
const saying = document.getElementById("say")!, lines: { who: string; text: string }[] = []; let shown = 0;
const say = (who: string, ...texts: string[]) => { for (const text of texts) lines.push({ who, text }); };
function speak(dt: number) { shown -= dt; if (shown < 0.45) saying.classList.remove("on"); if (shown > 0 || !lines.length) return; const l = lines.shift()!;
  saying.textContent = ""; if (l.who) { const b = document.createElement("b"); b.textContent = l.who; saying.append(b, " "); } saying.append(l.text); saying.className = l.who ? "on" : "on thought"; shown = 1.8 + l.text.split(" ").length * 0.26; }
// ── The morning of the bow. He wakes in the porch, and things happen one after another. Nothing waits for an answer.
let taunted = false, asleep = false, dawn = -1, moved = false, flash = 0, wine = -1, tale = "", told = false, seenBy = false, window_ = 0, wall = false, inside = false;
const bed = { x: 1.5, z: -41.4 }, swineherd = workers[2], girl = workers[1];
const quarrel = () => dawn >= 0 && tale === "" && rude.leg < 0;
function thunder() { flash = 1; try { const a = new AudioContext(), n = a.sampleRate * 4, b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); let low = 0;
    for (let i = 0; i < n; i++) { const u = i / a.sampleRate; low += (Math.random() * 2 - 1 - low) * 0.035; d[i] = low * 3 * Math.min(1, u * 9) * Math.exp(-u * 1.1) * (0.65 + 0.35 * Math.sin(u * 9 + 2 * Math.sin(u * 5))); }
    const s = a.createBufferSource(), g = a.createGain(); s.buffer = b; g.gain.value = 0.7; s.connect(g).connect(a.destination); s.start(); s.onended = () => void a.close(); } catch { /* no sound here */ } }
function wake() { if (!asleep) return; asleep = false; dawn = 0; thunder(); document.body.classList.add("led"); say("", "Today I take back my house.\nBut I can’t do it alone."); }
function goIn(how: string) { tale = how; rude.rest = crony.rest = 0; }
function morning(dt: number) { if (dawn < 0) return; const was = dawn; dawn += dt; const at = (s: number) => was < s && dawn >= s;
  const far = (w: Spot) => Math.hypot(pos.x - w.x, pos.z - w.z), mid = { x: (rude.x + son.x) / 2, z: rude.z };
  if (at(8) && !taunted) taunted = true, say("Suitor", "Nobody has worse luck with guests than you, Telemachus.");
  if (at(12.5)) walkVia(girl, 0, [{ x: 4.6, z: -42.6 }, { x: 0.8, z: -40.2 }, { x: -0.4, z: -32.5 }, { x: -2.4, z: -32.5 }, ...down, { x: -0.75, z: -19.15 }], "hip");
  if (quarrel()) {
    // He steps between them, or stands close by, or is somewhere else.
    if (dawn > 6 && far(mid) < 1.25) { if (!taunted) taunted = true, say("Suitor", "Your guests get worse every day, Telemachus."); say("Odysseus", "Throw it at me, sir. I’m used to it."); say("Suitor", "I’m sure you are, old man."); if (wine < 0) wine = 0; seenBy = Math.hypot(swineherd.x - mid.x, swineherd.z - mid.z) < 6; goIn("stood"); rude.rest = crony.rest = shown > 1 ? 7 : 5.5; }
    else { if (at(14)) wine = 0; if (at(16)) son.rest = 0; if (at(18.5)) { son.rest = 0; } if (dawn > 25) goIn(pos.z < -31.5 && pos.z > -43 && pos.x > -1.2 ? "held" : "away"); } }
  if (wine >= 0) { wine += dt; if (wine > 0.9 && !pool.visible) { const on = tale === "stood" ? pos : son; pool.visible = true; pool.position.set(on.x + 0.35, L2 + 0.09, on.z + 0.35); if (on === son) stain.visible = true; } }
  if (tale && !told && rude.halt === 1 && rude.leg < 0 && far(son) < 2.4) { told = true;
    if (tale === "stood") { say("Telemachus", "That was mine to bear."); say("Odysseus", "I know. I’ve let you bear it long enough."); }
    if (tale === "held") { say("Telemachus", "I could have killed him."); say("Odysseus", "I know. I watched you choose not to."); }
    if (tale === "away") { say("Telemachus", "I did as you told me. I said nothing."); say("Odysseus", "That’s harder than fighting."); } }
  const under = pos.z < -24.4 && pos.z > -30.5 && pos.x < -3;
  if (under && !window_ && dawn > 5) { window_ = dawn; say("", "Twenty years, and she’s looking at me. She sees a beggar."); }
  if (!wall && Math.hypot(pos.x + 5, pos.z + 25) < 1.7) { wall = true; say("", "The door to our room, walled up. She has been keeping them out."); }
  if (!inside && pos.z < -44.6) { inside = true; say("", "I know every stone in this house. I don’t know the men who stand on them."); } }
/** How the men and his son hold themselves, over what `work` has done. */
function gestures() { const close = Math.hypot(rude.x - pos.x, rude.z - pos.z);
  if (dawn < 0 || wine < 0) { pour_.visible = false; } else { const u = wine; if (u < 1.6) rude.p.right.rotation.x = -1.35 * Math.sin(Math.min(1, u / 1.6) * Math.PI);
    pour_.visible = u > 0.45 && u < 1.05; const aim = tale === "stood" ? pos : son; pour_.position.set(rude.x, rude.p.root.position.y + 1.35, rude.z); pour_.rotation.y = Math.atan2(aim.x - rude.x, aim.z - rude.z); pour_.translateZ(0.7); pour_.scale.z = Math.max(0.3, Math.hypot(aim.x - rude.x, aim.z - rude.z) - 1.1); pour_.position.y -= (u - 0.45) * 0.5; }
  if (rude.leg < 0 && tale === "stood") for (const w of [rude, crony]) w.head = Math.atan2(pos.x - w.x, pos.z - w.z);
  if (son.leg < 0 && dawn >= 0) { const looks = (dawn > 17 && dawn < 18.6 && !tale) || tale === "stood" || (tale && close > 0); if (looks) son.head = toward(son.head, Math.atan2(pos.x - son.x, pos.z - son.z), 0.09);
    if (dawn > 16 && dawn < 19 && !tale) son.p.right.rotation.set(-0.35, 0, -0.75); } }
const names: [string, (p: Spot) => boolean][] = [["The narrow stair", (p) => p.x < -2.9 && between(p.z, -31.6, -21.6)], ["The hall", (p) => p.z < -43.2], ["The servants’ yard", (p) => p.z < -31 && p.x < -1.4], ["Above the spring", (p) => p.z < -28.8 && p.z > -31.6 && p.x > -2.9 && p.x < 2.4], ["The court", (p) => p.z < -28.8 && (p.x < 4.6 || p.z < -31)], ["The narrow stair", (p) => p.z < -21.6 && p.x < 0], ["The broad stair", (p) => p.z < -21.6], ["The spring", (p) => p.z < -11.4], ["Inside the gate", (p) => p.z < 1], ["The gate", () => true]];
const place = document.getElementById("place")!;
function live(dt: number) { t += dt; const gone = asleep ? 0 : step(dt); if (gone) moved = true; if (!asleep) morning(dt); speak(dt); flash = Math.max(0, flash - dt * 1.1); sun.intensity = 2.4 + 2.6 * flash * flash; if (gone && !led) { led = true; document.body.classList.add("led"); }
  y += (height(pos.x, pos.z)! - y) * (1 - Math.exp(-dt * 16));
  him.root.position.set(pos.x, y + 0.05, pos.z); him.root.rotation.y = toward(him.root.rotation.y, turn, dt * 10); him.pose(t, gone, dt, false, false, asleep);
  if (pos.z < -13.2) arrived += dt; for (const w of workers) work(w, dt); gestures();
  for (const s of still) { const near = s.looks && Math.hypot(pos.x - s.spot.x, pos.z - s.spot.z) < 6.5 && Math.abs(y - s.p.root.position.y) < 1.5; s.p.root.rotation.y = toward(s.p.root.rotation.y, near ? Math.atan2(pos.x - s.spot.x, pos.z - s.spot.z) : s.turn, dt * 2.5); s.p.pose(t + s.spot.x, 0, dt); }
  for (const p of herd) p(t);
  // Penelope stands at her window for a while, and goes from it again.
  const she = (t + 4) % 26, there = Math.min(1, Math.max(0, she / 1.6), Math.max(0, (15 - she) / 1.6)), sx = -6.95 - 1.35 * (1 - there);
  if (dawn >= 0 || asleep) { // This morning she stands there while they have her son between them, and looks down if he comes under her window.
    const on = !asleep && dawn > 4.5 && (window_ ? dawn < window_ + 6 : !(tale && rude.leg < 0 && dawn > 40)), aim = on ? -6.95 : -8.3, qx = queen.root.position.x, nx = qx + Math.sign(aim - qx) * Math.min(Math.abs(aim - qx), dt * 1.1);
    queen.pose(t, Math.abs(nx - qx), dt); queen.root.position.x = nx; queen.root.visible = nx > -8.25; queen.root.rotation.y = toward(queen.root.rotation.y, nx !== aim ? (on ? 1.3 : -1.3) : window_ ? 0.45 : 1.0, dt * 4); }
  else { queen.pose(t, Math.abs(sx - queen.root.position.x), dt); queen.root.position.x = sx; queen.root.visible = there > 0; queen.root.rotation.y = there === 1 ? 0.25 : she < 5 ? 1.2 : -1.2; }
  const here = names.find(([, is]) => is(pos))![0]; if (place.textContent !== here) place.textContent = here; }
let back = 0, over = 0, broad = 0; const sight = new T.Vector3();
/** At the spring the view draws back until both stairs are in it. */
function follow(dt: number) { const by = pos.z < -13.5 && pos.z > -21.4 ? 1 : 0; back += (by - back) * (dt < 0 ? 1 : 1 - Math.exp(-dt * 1.6)); const ledge = pos.z < -28.8 && pos.z > -31.4 && between(pos.x, -2.9, 2.3) ? 1 : 0; over += (ledge - over) * (dt < 0 ? 1 : 1 - Math.exp(-dt * 1.6)); cam.zoom = 1 / (1 + .16 * over + .24 * back); cam.updateProjectionMatrix(); goal.set(mix(pos.x + .3, .2 - 1.2 * back, .8 * Math.max(back, over)), y + .9, pos.z - 1.9 + 4.6 * over - 3 * back); const k = Math.max(0, cam.right / cam.zoom - 1.6); goal.x = Math.max(-9.9 + Math.min(k, 9.9), Math.min(10.4 - Math.min(k, 10.4), goal.x)); const wide = (asleep || dawn >= 0) && !moved && dawn > 4 && dawn < 24; broad += ((wide ? 1 : 0) - broad) * (dt < 0 ? 1 : 1 - Math.exp(-dt * (moved ? 2.6 : 1.3)));
  if (broad > 0.001) { cam.zoom /= 1 + 0.42 * broad; cam.updateProjectionMatrix(); goal.lerp(sight.set(-0.6, L2 + 0.9, -36.2), broad); }
  look.lerp(goal, dt < 0 ? 1 : 1 - Math.exp(-dt * 3.4)); cam.position.copy(look).add(off); cam.lookAt(look); cam.updateMatrixWorld(); }
function from(where: Spot, face: number) { Object.assign(pos, where); y = height(where.x, where.z)!; turn = him.root.rotation.y = face; way = []; live(0.001); follow(-1); }
/** Everybody back to where a visit begins. */
function begin(how: "gate" | "morning") { lines.length = 0; shown = 0; saying.className = ""; dawn = -1; tale = ""; told = seenBy = moved = wall = inside = false; window_ = 0; wine = -1; broad = 0; stain.visible = pool.visible = taunted = false; arrived = 0; drawn = -99; tries = 0;
  const day = how === "morning"; asleep = day; document.body.classList.toggle("asleep", day); hides.visible = day; led = false; document.body.classList.remove("led");
  put(maids[0], 0); put(girl, 1, day ? ages : undefined, day ? { x: 5, z: -46 } : undefined); if (day) girl.holds = "hip"; put(swineherd, day ? 1 : 0, day ? 34 : undefined); put(workers[3], 0); put(workers[4], 0);
  put(rude, day ? 0 : 1); put(crony, day ? 0 : 1); put(son, 0); queen.root.position.x = -8.3;
  son.p.root.visible = day; if (!day) { son.on.x = son.x = 60; son.halts[0].x = 60; } else son.halts[0].x = 3.2;
  if (day) from(bed, 0.4); else from({ x: 1, z: 8.8 }, Math.PI); }
document.getElementById("gate")!.onclick = () => begin("gate");
document.getElementById("morning")!.onclick = () => begin("morning");
begin("morning");

let clock = performance.now(); const test = location.hash === "#check";
if (!test) gl.setAnimationLoop(() => { const now = performance.now(), dt = Math.min(.05, (now - clock) / 1000); clock = now; live(dt); follow(dt); gl.render(scene, cam); });
document.body.classList.add("ready");
Object.assign(window, { walk: { pos, at: () => [pos.x, y, pos.z], to: (x: number, z: number) => (tries = 0, way = route(pos, { x, z })).length, busy: () => way.length, run: (s: number) => { for (let i = 0; i < s * 30; i++) { live(1 / 30); follow(1 / 30); } }, draw: () => { follow(0); gl.render(scene, cam); return gl.info.render.triangles; }, from, workers, wake: () => { document.body.classList.remove("asleep"); wake(); }, begin, facts: () => ({ tale, told, seenBy, wall, window: !!window_, inside, dawn, said: saying.textContent, stain: stain.visible }), sees: (x: number, y: number, z: number) => { const v = new T.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }, page: names, name: () => place.textContent } });

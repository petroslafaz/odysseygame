import * as T from "three";
import { thatch, ridgeSpars } from "../world/thatch";
import { dog } from "../people/hounds";
import { scene, land, plants, box, ball, cyl, stick, faces, group, bake, randomSequence } from "../world/art";
import { human, pigs } from "../people/actors";
import { cow } from "../world/yard";
import { goat } from "../world/square";
import { pot, cypress, tuft } from "../world/scenery";
import { rocks } from "../world/island";
import { silverOlive, limestone } from "../climb/silver";
import { bush } from "../climb/wayside";
const luck = randomSequence(77), pick = <A>(a: A[]) => a[Math.floor(luck(0, a.length))];
const earth = ["#e3ac77", "#f1be83", "#eec391", "#efbe92", "#fbd097"];
const W = "#8a4f2e";
// ── a level: a flat top, flagged, with a wall of laid stones towards us
const soil = ["#cfaa4e", "#d4b157", "#c7a247", "#d9b65c"];
function level(x0: number, x1: number, z0: number, z1: number, y: number, low: number, floor = earth, stone = rocks, beaten = false) {
  box(land, floor[0], (x0 + x1) / 2, (y + low) / 2 - 0.06, (z0 + z1) / 2, x1 - x0, y - low, z1 - z0);
  if (beaten) { box(land, "#cfaa4e", (x0 + x1) / 2, y - 0.03, (z0 + z1) / 2, x1 - x0, 0.1, z0 - z1);
    for (let i = 0; i < (x1 - x0) * (z0 - z1) * 0.28; i++) { const k = luck(0.3, 0.9); cyl(land, pick(soil), luck(x0 + k, Math.max(x0 + k, x1 - k)), y + 0.012 + (i % 7) * 0.0012, luck(z1 + k, Math.max(z1 + k, z0 - k)), k, k, 0.02, 7); }
    for (let i = 0; i < (x1 - x0) * (z0 - z1) * 0.11; i++) { const x = luck(x0 + 0.3, x1 - 0.3), z = luck(z1 + 0.3, z0 - 0.5); tuft(x, y + 0.02, z, luck(0.12, 0.3)); if (i % 4 === 0) ball(land, pick(capstone), x + 0.4, y + 0.05, z + 0.2, 0.14, 0.08, 0.11, x); } }
  else for (let z = z1; z < z0 - 0.1; ) { const d = Math.min(z0 - z, luck(1, 1.6));
    for (let x = x0; x < x1 - 0.1; ) { const w = Math.min(x1 - x, luck(0.9, 2.3));
      box(land, pick(floor), x + w / 2, y - 0.02 + luck(0, 0.035), z + d / 2, w - 0.05, 0.1, d - 0.05); x += w; }
    z += d; }
  face(x0, x1, z0, low, y, stone);
}
// Stone that stands is darker and browner than ground that lies flat, so that a wall reads as a wall.
const drystone = ["#cfa58a", "#bd9179", "#dcb699", "#c49a86", "#b58a70", "#e2c0a2"], capstone = ["#f6e6d4", "#efdac6", "#fdf0de"], greens = ["#8f9a4e", "#a9ab5c", "#7c8a43"];
/** The wall of stones below an edge. */
function face(x0: number, x1: number, z: number, low: number, y: number, stone = drystone) {
  if (stone.length === 4 && stone[0] === "#f3dcb8") { box(land, "#c9a07c", (x0 + x1) / 2, low + 0.22, z + 0.06, x1 - x0, 0.44, 0.2); box(land, stone[1], (x0 + x1) / 2, (low + y) / 2 + 0.2, z + 0.03, x1 - x0, y - low - 0.4, 0.12);
    for (let i = 0; i < (x1 - x0) * (y - low) * 0.5; i++) box(land, pick(stone), luck(x0 + 0.25, Math.max(x0 + 0.25, x1 - 0.25)), luck(low + 0.6, Math.max(low + 0.6, y - 0.15)), z + 0.09, luck(0.25, 0.5), 0.14, 0.04);
    for (let x = x0 + 0.2; x < x1 - 0.2; x += luck(0.4, 0.7)) ball(land, pick(drystone), x, low + 0.16, z + 0.16, 0.24, 0.19, 0.16, x); return; }
  if (stone === rocks || stone === limestone) stone = drystone;
  box(land, "#6f4a3c", (x0 + x1) / 2, (low + y) / 2 - 0.04, z - 0.06, x1 - x0, y - low - 0.04, 0.2);
  for (let h = low, row = 0; h < y - 0.2; row++) { const t = Math.min(y - 0.12 - h, luck(0.38, 0.56));
    for (let x = x0 - (row % 2) * 0.3; x < x1 - 0.12; ) { const w = Math.max(0.24, Math.min(x1 - x, luck(0.55, 1.15)));
      ball(land, pick(stone), x + w / 2, h + t / 2, z + 0.12 + luck(-0.05, 0.09), w * 0.56, t * 0.64, 0.3, luck(-0.2, 0.2)); x += w; }
    h += t * 0.93; }
  // the coping: big pale stones that stand a little proud of the edge
  for (let x = x0; x < x1 - 0.1; ) { const w = Math.min(x1 - x, luck(0.7, 1.2)); box(land, pick(capstone), x + w / 2, y - 0.05, z + 0.14, w - 0.07, 0.22, 0.62, luck(-0.04, 0.04)); x += w; }
  for (let x = x0 + luck(0.2, 1); x < x1 - 0.2; x += luck(0.9, 2.2)) { tuft(x, low, z + 0.5, luck(0.18, 0.34)); if (luck() < 0.35) ball(plants, pick(greens), x, low + 0.12, z + 0.42, 0.26, 0.19, 0.2, x, true); }
}
/** Raw rock: boulders heaped on a core, for what nobody built. */
const stonework = ["#d9bfae", "#c9ab9a", "#e6d0c0", "#bd9d8e", "#d3b6a2"];
function crag(x: number, y: number, z: number, w: number, h: number, d: number) {
  box(land, "#b8988a", x, y + h * 0.42, z, w * 0.78, h * 0.84, d * 0.7, luck(-0.12, 0.12));
  const n = Math.round(w * h * 1.1) + 3;
  for (let i = 0; i < n; i++) { const k = luck(0.36, 0.72); ball(land, pick(stonework), x + luck(-w / 2, w / 2) * 0.9, y + (i + 0.5) / n * (h - k * 0.3), z + d * 0.32 + luck(-0.2, 0.25), k * 1.05, k * 0.82, k * 0.8, luck(0, 3), i % 3 === 0); }
  for (let i = 0; i < 3; i++) { const k = luck(0.4, 0.66); ball(land, pick(stonework), x + luck(-w / 2, w / 2) * 0.7, y + h - 0.1, z + luck(-d / 3, d / 3), k * 1.2, k * 0.6, k, i, true); }
  if (luck() < 0.7) ball(plants, pick(greens), x + luck(-w / 3, w / 3), y + h + 0.1, z + d * 0.3, luck(0.3, 0.5), 0.3, 0.4, x, true);
  if (luck() < 0.5) tuft(x + luck(-w / 2, w / 2), y + luck(0.3, h * 0.8), z + d / 2, 0.24);
}
/** A stair going up to the north. */
/** Rock that stands on its own foot: the biggest at the bottom, each above it smaller and further in. */
function outcrop(x: number, y: number, z: number, w: number, h: number) {
  let up = y;
  for (let tier = 0, wide = w; up < y + h - 0.2; tier++, wide *= 0.74) { if (tier > 3) break; const tall = Math.min(y + h - up, wide * 0.55);
    for (let i = 0; i < 3; i++) ball(land, pick(stonework), x + (i - 1) * wide * 0.3 + luck(-0.08, 0.08), up + tall * 0.4, z - tier * 0.14 + luck(-0.08, 0.1), wide * luck(0.3, 0.4), tall * luck(0.62, 0.74), wide * luck(0.26, 0.34), luck(0, 3), tier > 0 && i === 1);
    up += tall * 0.8; }
  ball(plants, pick(greens), x + luck(-w / 4, w / 4), up + 0.05, z - 0.2, 0.32, 0.22, 0.3, x, true); tuft(x + w * 0.4, y + 0.02, z + 0.3, 0.3);
}
function stair(x: number, w: number, z0: number, y0: number, z1: number, y1: number, worn: string[], sway = 0) {
  const n = Math.round((y1 - y0) / 0.32), d = (z0 - z1) / n;
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, y = y0 + (y1 - y0) * (i + 1) / n, at = x + sway * Math.sin(u * 5), front = z0 - i * d, tread = worn[i % worn.length];
    box(land, "#" + new T.Color(tread).multiplyScalar(0.72).getHexString(), at, (y + y0 - 0.5) / 2, front - d / 2, w - 0.02, y - y0 + 0.5, d);
    box(land, tread, at, y - 0.04, front - d / 2, w, 0.13, d);
    box(land, "#" + new T.Color(tread).multiplyScalar(1.2).getHexString(), at, y + 0.005, front - 0.06, w, 0.07, 0.13); // a pale lip, so each step still reads
    for (const side of [-1, 1]) if (i % 2 === 0) { const sx = at + side * (w / 2 + 0.2), zz = front - d, yy = y0 + (y1 - y0) * Math.min(n, i + 2) / n;
      ball(land, pick(drystone), sx, yy - 0.34, zz, 0.3, 0.34, d * 1.25, luck(-0.2, 0.2)); ball(land, pick(capstone), sx + luck(-0.04, 0.04), yy + 0.08, zz, 0.27, 0.22, d * 1.15, luck(-0.3, 0.3));
      if (luck() < 0.3) tuft(sx + side * 0.2, yy + 0.1, zz, 0.2); }
  }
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
/** A pitched roof of tied reeds, the farm hut’s own, cut to the size of the house. */
function reedroof(x0: number, x1: number, back: number, front: number, y: number) {
  const mid = (x0 + x1) / 2, half = (front - back) / 2, deep = (half + 0.35) / 3.3, squat = deep * 0.95, ridge = y + 1.56 * squat;
  const top = group(land, mid, ridge, (back + front) / 2); top.scale.set((x1 - x0 + 0.5) / 7.5, squat, deep);
  for (const side of [-1, 1]) { const slope = group(top); slope.rotation.x = side * 0.499; thatch(slope, "c", side); }
  ridgeSpars(group(top, 0, -4.2, 0), "c");
  // A dark bundle lashed along the ridge, so the two slopes read apart from above.
  stick(land, "#9a6f3a", [x0 - 0.25, ridge + 0.16, (back + front) / 2], [x1 + 0.25, ridge + 0.16, (back + front) / 2], 0.13, 0.13, 8);
  for (let x = x0 + 0.15; x < x1; x += 0.6) box(land, "#5e361b", x, ridge + 0.18, (back + front) / 2, 0.08, 0.28, 0.32);
  for (const x of [x0 + 0.1, x1 - 0.1]) for (const d of [-1, 1]) stick(land, "#6a3b1f", [x, ridge - 0.15, (back + front) / 2 - d * 0.45], [x, ridge + 0.75, (back + front) / 2 + d * 0.2], 0.05);
  for (const x of [x0, x1]) faces(land, "#eccfa8", [[x, y, back], [x, y, front], [x, ridge - 0.05, (back + front) / 2]]);
}
/** A plank door in a wooden frame, a step before it and jars beside it. */
function door(x: number, y: number, z: number) {
  box(land, "#76381f", x, y + 0.98, z + 0.14, 1.25, 1.96, 0.1); box(land, "#3b2020", x, y + 0.9, z + 0.2, 0.96, 1.8, 0.05);
  for (let i = 0; i < 4; i++) box(land, i % 2 ? "#9b522a" : "#8a4724", x - 0.36 + i * 0.24, y + 0.9, z + 0.24, 0.22, 1.76, 0.05);
  box(land, "#6b3420", x, y + 2.02, z + 0.22, 1.55, 0.2, 0.22); box(land, "#f6e6d4", x, y + 0.1, z + 0.4, 1.45, 0.2, 0.6);
  pot(land, x + 0.95, y, z + 0.55, 0.62); pot(land, x - 0.9, y, z + 0.45, 0.45);
}
/** A vine on two poles, with grapes. */
function vine(x: number, y: number, z: number, w: number) {
  for (const s of [-1, 1]) stick(land, "#6a3b1f", [x + s * w / 2, y, z], [x + s * w / 2 + luck(-0.08, 0.08), y + 2.25, z], 0.07);
  stick(land, "#6a3b1f", [x - w / 2 - 0.2, y + 2.2, z], [x + w / 2 + 0.2, y + 2.28, z], 0.06);
  for (let i = 0; i < w * 9; i++) ball(plants, pick(["#8f9a4e", "#a9ab5c", "#7c8a43", "#b9bd66"]), x + luck(-w / 2 - 0.3, w / 2 + 0.3), y + 2.28 + luck(-0.16, 0.24), z + luck(-0.3, 0.35), luck(0.2, 0.36), luck(0.14, 0.24), luck(0.2, 0.3), i, true);
  for (let i = 0; i < w * 2; i++) { const gx = x + luck(-w / 2, w / 2), gz = z + luck(0.1, 0.36); for (let j = 0; j < 5; j++) ball(plants, "#6e3b6c", gx + (j % 2 - 0.5) * 0.1, y + 2.06 - j * 0.055, gz, 0.07); }
}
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
  box(land, "#a9765c", mid, y + h - 0.1, front + 0.14, w - 0.06, 0.2, 0.1);
  reedroof(x0, x1, back, front, y + h);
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
level(-9.5, 9.5, 1, -13, L0 + 0.05, -1, earth, rocks, true);
house(-9.4, -0.35, 1.5, 5.6, -0.1, 3.4, [[-6.8, 2.3], [-4.1, 1.3], [-2, 2.4]]); house(2.35, 9.3, 1.5, 4.5, -0.1, 3.1, [[3.9, 2.1], [5.2, 1.1], [7.4, 2.1]]);
for (const x of [-0.25, 2.25]) box(land, "#fff0d4", x, 1.3, 1.5, 0.35, 2.7, 0.7);
door(-5.4, -0.1, 5.6); door(6.4, -0.1, 4.5); vine(-2.2, -0.05, 6.1, 2.4); vine(3.9, -0.05, 4.95, 1.6);
box(land, "#b3402a", 1, 2.8, 1.5, 3.1, 0.34, 0.8);
for (const [a, b] of [[-9.5, -2.1], [4.1, 9.5]]) face(a, b, 1.2, 0, 1);
const pen = (x: number, z: number, w: number, d: number) => { for (let i = 0; i <= 8; i++) for (const s of [0, 1]) { stick(land, W, [x + w * i / 8, 0, z + d * s], [x + w * i / 8 + luck(-.05,.05), 0.85, z + d * s], 0.07); if (i < 8) stick(land, "#9b522a", [x + w * i / 8, 0.62, z + d * s], [x + w * (i + 1) / 8, 0.62, z + d * s], 0.05); } };
pen(-8.8, -7.6, 4.6, 3.6);
let herd: ((t: number) => void)[] = [];
settle(0, L0 + 0.1, -6.5, -5.8, 0, () => { herd = pigs() as any; for (const p of herd) p(1); });
crag(-8, 0, -11.2, 3.4, 2.6, 2);
level(-0.35, 2.35, 5.4, 1.2, 0.02, -1);
for (let z = 5.6; z < 21; z += luck(0.75, 1)) for (let x = -0.9 + luck(-0.3, 0.3) + 0.3 * Math.sin(z); x < 2.5; ) { const w = luck(0.7, 1.3); box(land, pick(limestone), x + w / 2, -0.02 + luck(0, 0.03), z, w - 0.12, 0.12, luck(0.6, 0.8), luck(-0.12, 0.12)); x += w; }
for (const [x, z, k] of [[-3.6, 6.8, .7], [-2.6, 13.4, .6], [4.6, 13, .8], [3.9, 6, .5], [-5, 16, .9]]) bush(x, -0.1, z, k);
for (const [x, z] of [[-5.6, 9.8], [6.4, 8.4]]) silverOlive(x, -0.1, z, 1.1);
// ── the one stair up
stair(1, 3.2, -9, 0, -13, L1, limestone);
// ── 2 · The spring
level(-0.6 - 9, -0.6, -11.2, -22, L1, 0, earth, rocks, true); level(2.6, 9.6, -11.2, -22, L1, 0, earth, rocks, true); level(-0.6, 2.6, -13, -22, L1, 0, earth, rocks, true);
// rock face behind it, with the vault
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
  level(-2.7, 2.7, -21.9, -26, L1 + 3.4, L1, earth, rocks, true);
  // Living rock shows through the walls: beside the water, and in two shoulders on the ledges.
  for (const [x, y, z, w, h] of [[-2.2, L1, -21.25, 1.9, 2.7], [2.25, L1, -21.25, 1.6, 1.9], [-0.4, L1 + 3.2, -22.5, 2.6, 1.6], [1.5, L1 + 3.4, -25.4, 2, 1.8], [-1.5, L1 + 5.4, -27.2, 1.9, 1.2]]) outcrop(x, y, z, w, h);
  level(-2.7, 2.7, -26, -30.8, L1 + 5.4, L1 + 3.4, earth, rocks, true);
  for (const [x, z, y] of [[-1.7, -24.4, L1 + 3.4], [1.8, -24.9, L1 + 3.4], [0.3, -29, L1 + 5.4]]) bush(x, y, z, 0.6);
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
level(-9.6, -5.2, -25.6, -38, L2, 0, earth, rocks, true); level(-5.2, -3.2, -26.6, -38, L2, 3, earth, rocks, true); level(-3.2, 2.6, -23.6, -38, L2, 3); level(2.6, 6.6, -26.6, -38, L2, 3); level(6.6, 10.2, -25.6, -38, L2, 0);
face(-1.7, -1.1, -24, L2, L2 + 2.1); for (let z = -24; z > -36.5; z -= 1.1) { if (z < -26 && z > -28) continue; box(land, pick(["#ffe9c6", "#fff0d4", "#f7dfb8"]), -1.4, L2 + 1, z - 0.55, 0.6, 2.1 + luck(-.05,.05), 1.1); box(land, "#b3402a", -1.4, L2 + 2.12, z - 0.55, 0.8, 0.16, 1.12); }
for (const z of [-26.35, -28.25]) { box(land, "#fff0d4", -1.4, L2 + 1.3, z, 0.9, 2.6, 0.42); box(land, "#1d6467", -1.4, L2 + 2.66, z, 1.1, 0.2, 0.62); }
box(land, "#ffe6bf", -1.4, L2 + 0.05, -27.3, 2.6, 0.08, 1.5);
// servants: mill, jars, oven
cyl(land, "#cdb5a9", -5.4, L2 + 0.3, -30.4, 0.8, 0.9, 0.6); cyl(land, "#e8d6c6", -5.4, L2 + 0.75, -30.4, 0.5, 0.55, 0.32); stick(land, W, [-5.4, L2 + 0.95, -30.4], [-4.5, L2 + 1.05, -30], 0.05);
for (let i = 0; i < 5; i++) pot(land, -8.9 + (i % 2) * 0.7, L2, -33 + i * 0.75, 1.05);
// the storeroom, where the weapons are: a barred door
house(-9.5, -7, -38.2, -36.5, L2, 2.5);
box(land, W, -8.25, L2 + 0.98, -36.24, 1.5, 1.96, 0.2); box(land, "#a8322a", -8.25, L2 + 0.92, -36.14, 1.14, 1.8, 0.2);
for (const y of [0.45, 1.4]) box(land, "#6b3a24", -8.25, L2 + y, -36.02, 1.2, 0.14, 0.1); ball(land, "#f0b04a", -7.9, L2 + 0.95, -36, 0.1, 0.13, 0.08);
ball(land, "#f0cfa2", -3.2, L2 + 0.5, -34.6, 1.1, 1.0, 1.1); box(land, "#3b2020", -3.2, L2 + 0.45, -33.6, 0.7, 0.7, 0.2);
// the court: altar, hides, rosette
cyl(land, "#7f2331", 4.6, L2 + 0.045, -31.6, 2.7, 2.7, 0.06, 28); cyl(land, "#f0b04a", 4.6, L2 + 0.05, -31.6, 2.5, 2.5, 0.07, 28); cyl(land, "#1d6467", 4.6, L2 + 0.055, -31.6, 2.35, 2.35, 0.08, 28); cyl(land, "#f0b04a", 4.6, L2 + 0.06, -31.6, 0.6, 0.6, 0.09, 12);
for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; box(land, "#f0b04a", 4.6 + 1.3 * Math.sin(a), L2 + 0.1, -31.6 + 1.3 * Math.cos(a), 0.22, 0.03, 1.1, a); }
box(land, "#fff0d4", 8.6, L2 + 0.45, -31, 1.5, 0.9, 1); cyl(land, "#6b3a24", 8.6, L2 + 0.98, -31, 0.4, 0.3, 0.16); ball(land, "#ff9a2e", 8.6, L2 + 1.2, -31, 0.22, 0.34, 0.22);
// The trodden way: pale sand where feet have gone for years, from the gate to the water and on to both stairs.
function trodden(y: number, ...through: [number, number][]) {
  for (let i = 1; i < through.length; i++) { const [ax, az] = through[i - 1], [bx, bz] = through[i], long = Math.hypot(bx - ax, bz - az);
    for (let u = 0; u < long; u += 0.34) { const x = mix_(ax, bx, u / long) + luck(-0.22, 0.22), z = mix_(az, bz, u / long) + luck(-0.2, 0.2), k = luck(0.5, 0.82);
      cyl(land, pick(["#f4dc9c", "#f7e2a8", "#efd692"]), x, y + 0.03 + luck(0, 0.01), z, k, k, 0.02, 8);
      if (luck() < 0.2) ball(land, pick(capstone), x + luck(-1, 1), y + 0.05, z + luck(-0.3, 0.3), 0.09, 0.05, 0.08, u); } }
}
function mix_(a: number, b: number, u: number) { return a + (b - a) * u; }
stays(() => { trodden(L0 + 0.05, [1, 0.6], [1.2, -4], [0.8, -8.6]); trodden(L1, [1, -13.4], [0.4, -17], [0.3, -19]); trodden(L1, [0.4, -17], [-2.6, -18.6], [-4.2, -21]); trodden(L1, [0.4, -17], [3, -18.6], [4.6, -21]); });
// Pots and green things against the walls, where nobody walks.
stays(() => { for (const [x, z, k] of [[-9, 0.2, .8], [-8.4, 0.3, .6], [8.6, 0.2, .75], [-9, -12.5, .9], [8.8, -12.4, .7]]) pot(land, x, L0 + 0.05, z, k);
  for (const [x, z, k] of [[-9.2, -2.5, .6], [9.2, -2.2, .7], [-9.3, -9.5, .5], [9.3, -8.5, .6]]) bush(x, L0, z, k); });
// The court is dressed as the game’s hall is: bordered cloth, fire in bronze bowls, green things in tubs.
function brazier(x: number, y: number, z: number) { for (const a of [0, 2.1, 4.2]) stick(land, "#5b2d1c", [x + 0.3 * Math.sin(a), y, z + 0.3 * Math.cos(a)], [x, y + 0.85, z], 0.045);
  cyl(land, "#8a5a2c", x, y + 0.95, z, 0.34, 0.2, 0.24, 10); for (const [dx, h, c] of [[-0.11, 0.34, "#ff8a22"], [0.09, 0.46, "#ffb12e"], [0, 0.26, "#ffe58a"]] as const) cyl(land, c, x + dx, y + 1.06 + h / 2, z, 0.01, 0.13, h, 6); }
function tub(x: number, y: number, z: number) { cyl(land, "#b4552f", x, y + 0.24, z, 0.36, 0.26, 0.48, 10); for (let i = 0; i < 6; i++) ball(plants, i % 3 ? pick(greens) : "#c4465a", x + luck(-0.24, 0.24), y + 0.56 + luck(0, 0.2), z + luck(-0.18, 0.18), 0.2, 0.17, 0.2, i, true); }
for (const x of [2.2, 7]) brazier(x, L2, -36.5);
for (const [x, z] of [[-0.4, -37.6], [0.6, -37.6], [8.4, -37.6], [9.3, -37.6], [9.4, -25.9], [8.2, -25.8]]) tub(x, L2, z);
cyl(land, "#fbe2b4", 4.6, L2 + 0.035, -31.6, 3.05, 3.05, 0.05, 28); cyl(land, "#1d6467", 4.6, L2 + 0.03, -31.6, 3.3, 3.3, 0.04, 28);
for (const s of [-1, 1]) { box(land, "#f0b04a", 4.6 + s * 1.82, L3 + 0.09, -45, 0.14, 0.06, 13); for (let z = -38.8; z > -51.3; z -= 0.62) box(land, "#ffd98a", 4.6 + s * 1.5, L3 + 0.11, z, 0.24, 0.03, 0.24, Math.PI / 4); }
cyl(land, "#f0b04a", 4.6, L3 + 0.11, -43, 1.3, 1.3, 0.04, 24); cyl(land, "#1d6467", 4.6, L3 + 0.13, -43, 1.14, 1.14, 0.04, 24); for (let i = 0; i < 12; i++) box(land, "#f0b04a", 4.6 + 0.6 * Math.sin(i * Math.PI / 6), L3 + 0.16, -43 + 0.6 * Math.cos(i * Math.PI / 6), 0.14, 0.02, 0.8, i * Math.PI / 6);
for (const x of [2.2, 7]) brazier(x, L3, -39.2);
// Nothing on a farm has a straight edge: grass leans over the way, and a few flowers hold on by the walls.
function verge(y: number, ...through: [number, number][]) {
  for (let i = 1; i < through.length; i++) { const [ax, az] = through[i - 1], [bx, bz] = through[i], long = Math.hypot(bx - ax, bz - az), px = -(bz - az) / long, pz = (bx - ax) / long;
    for (let u = 0.2; u < long; u += luck(0.3, 0.6)) { const side = luck() < 0.5 ? -1 : 1, off = luck(0.75, 1.15), x = mix_(ax, bx, u / long) + px * side * off, z = mix_(az, bz, u / long) + pz * side * off;
      tuft(x, y + 0.02, z, luck(0.22, 0.42)); if (luck() < 0.3) ball(land, pick(capstone), x + luck(-0.2, 0.2), y + 0.05, z, luck(0.08, 0.18), 0.07, 0.11, u);
      ball(land, pick(["#d9b861", "#e3c46e", "#cdac55"]), x - px * side * 0.35, y + 0.022, z - pz * side * 0.35, luck(0.22, 0.4), 0.015, luck(0.2, 0.34), u); } }
}
/** A patch of grass that has taken hold where few feet go. */
function patch(x: number, y: number, z: number, w: number) {
  for (let i = 0; i < 6; i++) ball(land, pick(["#a8a046", "#97973f", "#b5a94b", "#bda443"]), x + luck(-w, w) * 0.7, y + 0.008 + i * 0.003, z + luck(-w, w) * 0.4, w * luck(0.45, 0.75), 0.012, w * luck(0.3, 0.5), luck(0, 3));
  for (let i = 0; i < w * 9; i++) tuft(x + luck(-w, w), y + 0.02, z + luck(-w, w) * 0.6, luck(0.2, 0.42));
  if (w > 0.8) for (let i = 0; i < 3; i++) ball(land, pick(capstone), x + luck(-w, w), y + 0.08, z + luck(-w, w) * 0.5, luck(0.12, 0.26), 0.13, 0.17, i);
}
function drift(x: number, y: number, z: number, wide: number, colour: string) { for (let i = 0; i < wide * 16; i++) { const fx = x + luck(-wide, wide), fz = z + luck(-wide, wide) * 0.45, h = luck(0.14, 0.34); stick(plants, "#78922d", [fx, y, fz], [fx + luck(-0.05, 0.05), y + h, fz], 0.016); ball(plants, colour, fx, y + h, fz, 0.075, 0.065, 0.075, i, true); } }
stays(() => { verge(L0 + 0.05, [1, 0.6], [1.2, -4], [0.8, -8.6]); verge(L1, [1, -13.4], [0.4, -17], [-2.6, -18.6], [-4.2, -20.8]); verge(L1, [0.4, -17], [3, -18.6], [4.6, -20.8]);
  for (const [x, z, w, c] of [[-3.2, -11.9, 0.7, "#fff6e2"], [6.8, -12, 0.8, "#c4465a"], [-7.6, -19.6, 0.8, "#f2c23e"]] as const) drift(x, L1, z, w, c);
  for (const [x, z, w, c] of [[-6.8, -0.3, 0.8, "#c4465a"], [7.4, -9.8, 0.9, "#fff6e2"]] as const) drift(x, L0 + 0.05, z, w, c);
  for (const [x, z, w] of [[-7, -0.9, 1.4], [-3.4, -0.4, 0.8], [6.6, -0.6, 1.1], [-8.2, -5, 1], [8.2, -3.6, 1.2], [7.6, -9.6, 1.3], [-7.6, -9.8, 1.1], [3.6, -5.4, 0.7], [-3.4, -7.2, 0.6], [5, -11, 0.8]] as const) patch(x, L0 + 0.05, z, w);
  for (const [x, z, w] of [[-3.4, -12.2, 1], [6.6, -12.4, 1.1], [-7.8, -19.2, 1.2], [7.6, -19.4, 1], [-7.6, -13, 0.9], [3.4, -14, 0.6], [-1.8, -15.6, 0.6], [7.8, -15, 0.8]] as const) patch(x, L1, z, w);
  silverOlive(-8.6, L0, -1.6, 1.15); silverOlive(8.5, L0, -10.4, 1.05); silverOlive(8.2, L1, -18.4, 1.1);
  vine(-6.6, L1, -21.1, 2.6);
  for (let k = 0; k < 4; k++) for (let i = 0; i < 7 - k; i++) stick(land, i % 2 ? "#8a4f2e" : "#a2653c", [8.5, L0 + 0.18 + k * 0.23, -6.6 - i * 0.26 - k * 0.13], [9.4, L0 + 0.18 + k * 0.23, -6.6 - i * 0.26 - k * 0.13], 0.13); });
vine(-7.4, L2, -37.3, 2.2);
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
const rounds: [number, number, number][] = [[-2.2, -21.25, .75], [2.25, -21.25, .65], [-8.6, -1.6, .55], [8.5, -10.4, .55], [8.2, -18.4, .55], [8.9, -7.5, .8], [-2.2, -19.6, .45], [-2.8, -19.1, .45], [2.3, -19.5, .45], [-7.4, -15.6, .55], [5.6, -14.2, .9], [7.9, -20.2, .7], [8.6, -13, .6],
  [-5.4, -30.4, 1], [-3.2, -34.6, 1.2], [8.6, -31, .95], [9.4, -29.2, .5], [7.2, -29.4, .5], [.2, -39, .6], [9, -39, .6], [.2, -44.5, .6], [9, -44.5, .6], [2.55, -26.2, .3], [6.65, -26.2, .3], [2.55, -21.2, .3], [6.65, -21.2, .3], ...[0,1,2,3,4].map((i): [number, number, number] => [-8.9 + (i % 2) * .7, -33 + i * .75, .5])];
const squares: [number, number, number, number][] = [[-9, -4, -7.8, -3.8], [-9.6, -6.1, -12.4, -10.1], [-1.8, 2, -21.6, -19.5], [-1.8, -1, -36.6, -28.1], [-1.8, -1, -26.5, -23.4], [6.1, 8.1, -41.7, -40.9], [-9.7, -6.95, -38.5, -36.1]];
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
const still = [stop("maid", -6.7, -30.2, 1.6), stop("antinous", 5.5, -42, 0), stop("guest", 7.2, -42.6, -0.4)];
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
  const w = { p, role, pace, halts, ways, load, looks: !!opts.looks, halt: first, leg: -1, path: undefined as Spot[] | undefined, rest: halts[first].rest, on: { ...at[first] }, off: 0, blocked: 0, head: halts[first].face, holds: "none" as Load, hold: 0, r: 0.5, x: at[first].x, z: at[first].z };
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
  Object.assign(w, { halt, leg: -1, path: undefined, rest, hold: 0, off: 0, blocked: 0, head: h.face, holds: h.here ?? before.then ?? "none", x: q.x, z: q.z }); w.on.x = q.x; w.on.z = q.z; }
function walkVia(w: Worker, halt: number, path: Spot[], holds: Load = "none") { let from: Spot = w.on; w.path = path.flatMap((b) => { const way = route(from, b); from = b; return way; }); w.halt = (halt + w.halts.length - 1) % w.halts.length; w.leg = 0; w.holds = holds; }
// Two of the suitors, and his son.
const ages = 1e9;
const rude = worker("guest", 1.7, [{ x: 5.9, z: -29.7, rest: ages, face: -1.6 }, { x: 4.6, z: -43.6, rest: ages, face: 0.3 }]),
  crony = worker("guest", 1.7, [{ x: 5.5, z: -32.2, rest: ages, face: -0.9 }, { x: 3.3, z: -44.2, rest: ages, face: 0.6 }]),
  son = worker("son", 1.5, [{ x: 2.7, z: -29.7, rest: ages, face: 1.55 }, { x: 3.3, z: -29.7, rest: ages, face: 1.55 }]);
const men = [rude, crony, son]; workers.push(...men);
// The nurse, with the key on her belt, and Philoetius, who brings a heifer up to the water.
const nurse = worker("nurse", 1.3, [{ x: -7.6, z: -28.7, rest: ages, face: 1.2 }, { x: -6.75, z: -35, rest: ages, face: -2.2 }]),
  cowman = worker("shepherd", 1.5, [{ x: 4.1, z: -5.4, rest: 14, face: 0.9 }, { x: 6.9, z: -17, rest: ages, face: -1.9 }]);
workers.push(nurse, cowman);
{ const key = group(nurse.p.root, 0.34, 0.8, 0.36); stick(key, "#f0b04a", [0, 0, 0], [0.02, -0.34, 0.03], 0.045); box(key, "#f0b04a", 0.07, -0.31, 0.03, 0.14, 0.05, 0.05); cyl(key, "#f0b04a", 0, 0.05, 0, 0.09, 0.09, 0.05).rotation.x = Math.PI / 2; bake(key, undefined, false); }
const heifer = cow(), beast = { x: 5.9, z: -4.6, r: 0.95 }; folk.push(beast); heifer.root.traverse((o) => (o.castShadow = false)); let trod = 0, grazes = false;
{ const m = new T.Mesh(new T.CircleGeometry(1, 20), new T.MeshBasicMaterial({ color: "#4a2a2a", transparent: true, opacity: 0.2, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.scale.set(0.7, 1.2, 1); m.position.y = 0.07; m.name = "shade"; heifer.root.add(m); }
/** She follows him, and stands when he does. */
function plod(dt: number) { const dx = cowman.x - beast.x, dz = cowman.z - beast.z, l = Math.hypot(dx, dz); let k = 0;
  if (cowman.halt === 1 && cowman.leg < 0 && l < 2.4) grazes = true; // at the spring she stays where she is
  if (l > 2.1 && !grazes) { k = Math.min(l - 2.1, 1.7 * dt); const x = beast.x + dx / l * k, z = beast.z + dz / l * k; if (Math.hypot(pos.x - x, pos.z - z) > 1.05 || Math.hypot(pos.x - beast.x, pos.z - beast.z) < Math.hypot(pos.x - x, pos.z - z)) { beast.x = x; beast.z = z; heifer.root.rotation.y = toward(heifer.root.rotation.y, Math.atan2(dx, dz), dt * 3); } else k = 0; }
  trod += k * 3.4; const h = height(beast.x, beast.z); heifer.root.position.set(beast.x, h === undefined ? heifer.root.position.y : mix(heifer.root.position.y, h + 0.04, Math.min(1, dt * 9)), beast.z);
  heifer.legs.forEach((leg: T.Object3D, i: number) => (leg.rotation.x = k ? 0.32 * Math.sin(trod + (i % 3 ? Math.PI : 0)) : leg.rotation.x * 0.8)); heifer.head.rotation.x = 0.1 + 0.07 * Math.sin(t * 0.9); heifer.tail.rotation.z = 0.25 * Math.sin(t * 1.7); }
const seat = { x: 1.4, z: -47.1 }; { const g = group(scene, seat.x, L3 + 0.05, seat.z); box(g, W, 0, 0.36, 0, 0.72, 0.1, 0.56); for (const x of [-0.27, 0.27]) for (const z of [-0.2, 0.2]) stick(g, "#5b2d1c", [x, 0.34, z], [x * 1.2, 0, z * 1.2], 0.05); bake(g, undefined, false); }
{ const sword = group(son.p.root, -0.42, 0.86, 0.05); stick(sword, "#5b2d1c", [0, 0.1, 0.12], [-0.08, -0.62, -0.2], 0.06); stick(sword, "#f0b04a", [0, 0.1, 0.12], [0.02, 0.3, 0.2], 0.045); bake(sword, undefined, false); }
/** Gives someone's clothes other colours, so that they can be told apart at a glance. */
function dress(p: Person, swaps: [string, string][]) { p.root.traverse((o: any) => { const a = o.isMesh && o.geometry.attributes.color; if (!a) return;
  for (const [from, to] of swaps) { const c = new T.Color(from), d = new T.Color(to); for (let i = 0; i < a.count; i++) if (Math.abs(a.getX(i) - c.r) + Math.abs(a.getY(i) - c.g) + Math.abs(a.getZ(i) - c.b) < 0.01) a.setXYZ(i, d.r, d.g, d.b); } a.needsUpdate = true; }); }
const red: [string, string][] = [["#97589c", "#b8231c"], ["#794080", "#6e0d10"], ["#751630", "#b8231c"], ["#7d1230", "#6e0d10"]];
for (const p of [rude.p, crony.p, ...still.map((q) => q.p)]) dress(p, red);
dress(son.p, [["#ffebba", "#ffffff"], ["#3d4781", "#1180e0"], ["#304079", "#1180e0"]]);
const stain = group(son.p.root); for (let i = 0; i < 9; i++) { const a = -1.2 + (i % 5) * 0.6, h = 1.36 - i * 0.075, r = 0.4 + (1.36 - h) * 0.12; ball(stain, i % 2 ? "#a3164a" : "#8a1240", Math.sin(a) * r, h, Math.cos(a) * r * 0.86, 0.15, 0.19, 0.12, a); } bake(stain, undefined, false);
const pool = group(scene, 0, 0, 0); for (const [x, z, r] of [[0, 0, 0.36], [0.3, 0.16, 0.22], [-0.24, 0.24, 0.16]]) ball(pool, "#8a1240", x, 0, z, r, 0.025, r * 0.8); bake(pool, undefined, false); pool.visible = false;
const cup = group(rude.p.right, 0.14, -0.5, 0.3); cyl(cup, "#f0b04a", 0, 0.08, 0, 0.13, 0.08, 0.2); bake(cup, undefined, false);
const pour_ = group(scene); for (let i = 0; i < 6; i++) ball(pour_, "#7a1537", 0, 0, i / 6, 0.07 - i * 0.005, 0.07, 0.12); bake(pour_, undefined, false); pour_.visible = false;
function work(w: Worker, dt: number) { let went = 0; const h = w.halts[w.halt];
  if (w.hold > 0) { w.hold -= dt; w.head = toward(w.head, Math.atan2(pos.x - w.x, pos.z - w.z), dt * 5); }
  else if (w.leg < 0) { w.rest -= dt; w.off *= 1 - Math.min(1, dt * 4);
    const look = w.looks && Math.hypot(pos.x - w.x, pos.z - w.z) < 6.5 && Math.abs(height(pos.x, pos.z)! - height(w.x, w.z)!) < 1.5;
    w.head = toward(w.head, look ? Math.atan2(pos.x - w.x, pos.z - w.z) : h.face, dt * 4);
    // The maids don't leave the water together, and the first of them is still there when he comes up to it.
    const maid = w.role === "maid" && w.halt === 0, stay = w.role === "maid" && quiet ? w.halt === 1 : maid && (t - drawn < 14 || (arrived < 3 && w === maids[0] && pos.z > -21.4));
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
scene.traverse((o: any) => { if (o.isMesh && o.material.transparent && o.name !== "shade") o.visible = false; });
// ── Light, as in the game. What stands still is shaded once.
const sun = new T.DirectionalLight(0xffc77e, 3.05); sun.position.set(-26, 44, 22); sun.target.position.set(0, 4, -26);
Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 38, bottom: -38, far: 150 }); sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.04; sun.castShadow = true;
scene.add(sun, sun.target, new T.HemisphereLight(0xf3e4f6, 0xd99a78, 1.3)); scene.background = new T.Color("#cdb878");
{ const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d")!, fade = g.createRadialGradient(32, 32, 0, 32, 32, 32); fade.addColorStop(0, "#ffffffcc"); fade.addColorStop(1, "#ffffff00"); g.fillStyle = fade; g.fillRect(0, 0, 64, 64);
  const map = new T.CanvasTexture(c); for (const [x, y, z, k] of [[2.2, L2 + 1.3, Z(-36.5), 2.6], [7, L2 + 1.3, Z(-36.5), 2.6], [2.2, L3 + 1.3, Z(-39.2), 2.6], [7, L3 + 1.3, Z(-39.2), 2.6], [8.6, L2 + 1.3, Z(-31), 2.4], [-3.2, L2 + 0.7, Z(-33.4), 2]]) { const m = new T.Sprite(new T.SpriteMaterial({ map, color: "#ff9a35", transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0.55 })); m.position.set(x, y, z); m.scale.set(k, k, 1); scene.add(m); } }
const fire = (x: number, y: number, z: number) => { for (let i = 0; i < 9; i++) ball(land, pick(capstone), x + 0.4 * Math.cos(i * 0.7), y + 0.08, z + 0.4 * Math.sin(i * 0.7), 0.14, 0.1, 0.14, i);
  for (const [dx, h, c] of [[-0.11, 0.3, "#ff8a22"], [0.1, 0.42, "#ffb12e"], [0, 0.24, "#ffe58a"]] as const) cyl(land, c, x + dx, y + 0.1 + h / 2, z, 0.01, 0.12, h, 6); };
// Smoke rises from the fire by the pigs and from the bread oven in the servants’ yard.
const hearths = [{ x: -5.6, y: L0, z: -1.6 }], oven = { x: -3.2, y: L2 + 0.8, z: Z(-34.6) };
const embers = group(scene); for (const h of hearths) fire(h.x, h.y + 0.05, h.z); { const inside = land.children.filter((o) => (o as T.Mesh).userData.c); embers.add(...inside); bake(embers, undefined, false); }
rounds.push(...hearths.map((h): [number, number, number] => [h.x, h.z, 0.55]));
const smoke = [...hearths, oven].flatMap((h, n) => Array.from({ length: 8 }, (_, i) => { const m = new T.Mesh(new T.IcosahedronGeometry(1), new T.MeshBasicMaterial({ color: "#fff3df", transparent: true, opacity: 0.2, depthWrite: false })); m.name = "shade"; scene.add(m); return { m, h, u: i / 8 + n * 0.06 }; }));
const specks = Array.from({ length: 44 }, (_, i) => { const m = new T.Mesh(new T.OctahedronGeometry(0.035), new T.MeshBasicMaterial({ color: "#fff3b0", transparent: true, opacity: 0.8, depthWrite: false, blending: T.AdditiveBlending })); m.name = "shade"; scene.add(m);
  return { m, x: luck(-9, 9), y: i < 22 ? luck(0.5, 2.6) : L1 + luck(0.5, 2.6), z: i < 22 ? luck(-12, 0) : luck(-21, -12), p: luck(0, 7) }; });
const doves = [[-2.6, L0, -8.2], [-1.9, L0, -8.9], [-3.3, L0, -9.1], [3.6, L1, -15.2], [4.2, L1, -16], [3, L1, -16.3]].map(([x, y, z], i) => { const g = group(scene), body = group(g);
  ball(body, i % 3 ? "#f4eee4" : "#b9b3bd", 0, 0.17, 0, 0.13, 0.12, 0.2); ball(body, "#f4eee4", 0, 0.29, 0.15, 0.08); stick(body, "#e59a3a", [0, 0.28, 0.21], [0, 0.26, 0.3], 0.028, 0.008); ball(body, "#d9d3cb", 0, 0.17, -0.2, 0.08, 0.04, 0.13); bake(body, undefined, false);
  const wings = [-1, 1].map((s) => { const w = group(g, s * 0.09, 0.2, 0); faces(w, "#e9e3da", [[0, 0, -0.14], [0, 0, 0.1], [s * 0.34, 0.02, -0.06]]); bake(w, undefined, false); return w; });
  g.position.set(x, y + 0.06, z); g.rotation.y = i * 2.1; return { g, wings, x, y: y + 0.06, z, away: 0, i }; });
const dogs = [dog(0), dog(2)], kennel = [{ x: 3.4, z: -1.6 }, { x: -7.2, z: -2.8 }];
dogs.forEach((d, i) => { d.parts.shadow.visible = false; d.parts.root.position.set(kennel[i].x, L0 + 0.06, kennel[i].z); d.parts.root.rotation.y = i ? 1.2 : -0.8; });
function animals(dt: number) {
  for (const s of smoke) { const u = (t * 0.07 + s.u) % 1; s.m.position.set(s.h.x + u * 1.4 + 0.2 * Math.sin(t + u * 6), s.h.y + 0.6 + u * 4.2, s.h.z); s.m.scale.setScalar(Math.sin(Math.min(1, u * 1.1) * Math.PI) * (0.14 + u * 0.42)); }
  for (const p of specks) p.m.position.set(p.x + 0.6 * Math.sin(t * 0.21 + p.p), p.y + 0.35 * Math.sin(t * 0.4 + p.p * 2), p.z + 0.5 * Math.cos(t * 0.17 + p.p));
  for (const b of doves) { // they peck, and fly off when he walks into them, and come back once he has gone
    if (!b.away && Math.hypot(pos.x - b.x, pos.z - b.z) < 1.9 && Math.abs(y - b.y) < 1) b.away = 0.001;
    if (b.away) { b.away += dt; if (b.away > 14 && Math.hypot(pos.x - b.x, pos.z - b.z) > 4) b.away = 0; }
    const u = Math.min(1, b.away / 2.2), flying = b.away > 0 && b.away < 2.2;
    b.g.position.set(b.x + u * (b.i % 2 ? 5 : -5), b.y + u * 5.5, b.z - u * 3); b.g.visible = b.away < 2.2; if (flying) b.g.rotation.y = b.i % 2 ? 2.1 : -2.1;
    b.g.rotation.x = !b.away && Math.sin(t * 2.3 + b.i * 1.7) > 0.6 ? 0.55 : 0; b.wings.forEach((w, k) => (w.rotation.z = flying ? (k ? 1 : -1) * Math.sin(t * 28 + b.i) : 0)); }
  dogs.forEach((d, i) => { // one trots after him inside the gate; the other only lifts its head
    const p = d.parts, at = p.root.position, far = Math.hypot(pos.x - at.x, pos.z - at.z), here = y < 1, home = kennel[i];
    const to = !i && here && far < 6 && pos.z < 0.4 && pos.z > -9 ? { x: pos.x, z: pos.z } : home, gap_ = Math.hypot(to.x - at.x, to.z - at.z), go = gap_ > (to === home ? 0.1 : 1.6) ? Math.min(gap_, 2.4 * dt) : 0;
    if (go) { at.x += (to.x - at.x) / gap_ * go; at.z += (to.z - at.z) / gap_ * go; p.root.rotation.y = toward(p.root.rotation.y, Math.atan2(to.x - at.x, to.z - at.z), dt * 7); }
    else if (here && far < 5) p.root.rotation.y = toward(p.root.rotation.y, Math.atan2(pos.x - at.x, pos.z - at.z), dt * 3);
    const step_ = go ? Math.sin(15 * t + i) : 0; p.legs.forEach((leg, j) => (leg.rotation.x = step_ * (j === 0 || j === 3 ? 0.7 : -0.7)));
    p.tail.rotation.y = Math.sin(t * (here && far < 4 ? 15 : 3) + i) * (here && far < 4 ? 0.8 : 0.2); p.head.rotation.x = 0.08 * Math.sin(2 * t + i); p.ears.forEach((e) => (e.rotation.x = step_ * 0.4)); }); }
const blob = (who: Person) => { const m = new T.Mesh(new T.CircleGeometry(0.5, 18), new T.MeshBasicMaterial({ color: "#4a2a2a", transparent: true, opacity: 0.26, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.07; who.root.add(m); who.root.traverse((o) => (o.castShadow = false)); };
[him, ...workers.map((w) => w.p)].forEach(blob); queen.root.traverse((o) => (o.castShadow = false));
const gl = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance" }); gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap; gl.shadowMap.autoUpdate = false; gl.shadowMap.needsUpdate = true;
const page = gl.domElement; document.getElementById("view")!.append(page);
const cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 160), off = new T.Vector3(0, 28, 31).multiplyScalar(1.6), look = new T.Vector3(), goal = new T.Vector3(), slant = 28 / Math.hypot(28, 31);
function fit() { const w = innerWidth, h = innerHeight, a = w / h, high = Math.max(16.95, 10.3 / a) / 1.16; gl.setPixelRatio(Math.min(2, devicePixelRatio)); gl.setSize(w, h); Object.assign(cam, { top: high / 2, bottom: -high / 2, right: high * a / 2, left: -high * a / 2 }); cam.updateProjectionMatrix(); }
addEventListener("resize", fit); fit();
// ── Steering: hold or drag to lead him, or tap where he should go.
const pos = { x: 1, z: 8.8 }; let turn = Math.PI, way: Spot[] = [], thumb: { x: number; y: number; since: number; moved: boolean } | undefined, side = 1, t = 0, y = 0, led = false;
const keys = new Set<string>(), arrows: Record<string, number[]> = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
addEventListener("keydown", (e) => { if (!intro.hidden) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); tell(); } return; } if (asleep && (arrows[e.key] || e.key === " " || e.key === "Enter")) { document.body.classList.remove("asleep"); wake(); } if (arrows[e.key]) { keys.add(e.key); e.preventDefault(); } }); addEventListener("keyup", (e) => keys.delete(e.key)); addEventListener("blur", () => keys.clear());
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
const bubble = document.body.appendChild(document.createElement("div")); bubble.id = "bubble";
let line = { who: "", text: "" };
function speak(dt: number) { shown -= dt; if (shown < 0.45) { saying.classList.remove("on"); bubble.classList.remove("on"); } if (shown > 0 || !lines.length) return; line = lines.shift()!;
  const at = line.who ? bubble : saying; saying.classList.remove("on"); bubble.classList.remove("on"); at.textContent = "";
  if (line.who) { const b = document.createElement("b"); b.textContent = line.who; at.append(b); } at.append(line.text); at.className = "on"; shown = 2.2 + line.text.split(" ").length * 0.3; }
// ── The morning of the bow. He wakes in the porch, and things happen one after another. Nothing waits for an answer.
let taunted = false, asleep = false, dawn = -1, moved = false, flash = 0, wine = -1, tale = "", told = false, window_ = 0, wall = false, inside = false;
let caught = false, came = 0;
const bed = { x: 1.5, z: -41.4 }, swineherd = workers[2], girl = workers[1];
let close = 0; const hush = () => { lines.length = 0; shown = Math.min(shown, 0.3); };
const quarrel = () => dawn >= 0 && tale === "" && rude.leg < 0;
function thunder() { flash = 1; try { const a = new AudioContext(), n = a.sampleRate * 4, b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); let low = 0;
    for (let i = 0; i < n; i++) { const u = i / a.sampleRate; low += (Math.random() * 2 - 1 - low) * 0.035; d[i] = low * 3 * Math.min(1, u * 9) * Math.exp(-u * 1.1) * (0.65 + 0.35 * Math.sin(u * 9 + 2 * Math.sin(u * 5))); }
    const s = a.createBufferSource(), g = a.createGain(); s.buffer = b; g.gain.value = 0.7; s.connect(g).connect(a.destination); s.start(); s.onended = () => void a.close(); } catch { /* no sound here */ } }
function wake() { if (!asleep) return; asleep = false; dawn = 0; thunder(); document.body.classList.add("led"); say("", "Today I take back my house.\nBut I can’t do it alone."); }
function goIn(how: string) { tale = how; rude.rest = crony.rest = 0; }
function morning(dt: number) { if (dawn < 0) return; const was = dawn; dawn += dt; const at = (s: number) => was < s && dawn >= s;
  // Between them is anywhere from his son to the man with the cup, or right beside his son.
  const far = (w: Spot) => Math.hypot(pos.x - w.x, pos.z - w.z), along = (pos.x - son.x) / (rude.x - son.x); close = far(son) < 1.55 ? close + dt : 0;
  const between_ = (along > 0.1 && along < 0.92 && Math.abs(pos.z - mix(son.z, rude.z, along)) < 1.05) || close > 0.5;
  if (at(8) && !taunted) taunted = true, far(son) < 11 && Math.abs(y - L2) < 1.5 && say("Suitor", "Nobody has worse luck with guests than you, Telemachus.");
  if (at(12.5)) walkVia(girl, 0, [{ x: 4.6, z: -42.6 }, { x: 0.8, z: -40.2 }, { x: -0.4, z: -32.5 }, { x: -2.4, z: -32.5 }, ...down, { x: -0.75, z: -19.15 }], "hip");
  if (quarrel()) {
    // He steps between them, or stands close by, or is somewhere else.
    if (dawn > 6 && between_) { hush();
      if (!taunted) say("Suitor", "Your guests get worse every day, Telemachus."); taunted = true;
      // Before the wine is thrown, as it flies, or after it.
      caught = wine < 0.9;
      if (wine < 0) { wine = 0; say("Odysseus", "Throw it at me, sir. I’m used to it."); say("Suitor", "I’m sure you are, old man."); }
      else if (caught) { say("Odysseus", "Better me than him, sir."); say("Suitor", "I’m sure you’re used to it, old man."); }
      else { say("Odysseus", "You’ve had your joke, sir. Go in and drink the rest."); say("Suitor", "Listen to him! The beggar gives orders."); }
      goIn("stood"); rude.rest = crony.rest = caught ? 5.5 : 7; }
    else { if (at(14)) wine = 0; if (at(16)) son.rest = 0; if (at(18.5)) { son.rest = 0; } if (dawn > 25) goIn(pos.z < -31.5 && pos.z > -43 && pos.x > -1.2 ? "held" : "away"); } }
  if (wine >= 0) { wine += dt; if (wine > 0.9 && !pool.visible) { const on = caught ? pos : son; pool.visible = true; pool.position.set(on.x + 0.35, L2 + 0.09, on.z + 0.35); if (on === son) stain.visible = true; } }
  if (tale && !told && ended < 0 && rude.halt === 1 && rude.z < -39.5 && far(son) < 2.4) { told = true;
    if (tale === "stood") { say("Telemachus", "That was mine to bear."); say("Odysseus", "I know. I’ve let you bear it long enough."); }
    if (tale === "held") { say("Telemachus", "I could have killed him."); say("Odysseus", "I know. I watched you choose not to."); }
    if (tale === "away") { say("Telemachus", "I did as you told me. I said nothing."); say("Odysseus", "That’s harder than fighting."); } }
  const under = pos.z < -24.4 && pos.z > -30.5 && pos.x < -3;
  if (under && !window_ && dawn > 5) { window_ = dawn; lines.length = 0; say("", "Twenty years, and she’s looking at me. She sees a beggar."); }
  if (!wall && Math.hypot(pos.x + 5, pos.z + 25) < 1.7) { wall = true; lines.length = 0; say("", "The door to our room, walled up. She has been keeping them out."); }
  if (!inside && pos.z < -44.6) { inside = true; say("", "I know every stone in this house. I don’t know the men who stand on them."); } }
// ── Who answers him. Each says something once, by what he has done and what they saw of it.
// The scar is shown by washing: he stands at the water, and whoever is with him sees it.
const met = new Set<string>(), known = new Set<string>(), noted = new Set<string>();
let key = false, watched = false, quiet = false, wash = 0, tears = 0, stare = -1, ended = -1, still_ = 0, stood_ = 0, asked = 0;
const goats = workers[3], beside = { x: -1, z: -16.9 }, across_ = { x: 1.9, z: -17.5 };
const think = (what: string, text: string) => { if (noted.has(what)) return; noted.add(what); say("", text); };
const gap = (w: Spot) => Math.hypot(pos.x - w.x, pos.z - w.z);
const by = (w: Worker, r: number) => gap(w) < r && Math.abs(y + 0.05 - w.p.root.position.y) < 1.3;
const level_ = (z: number) => z < -11.5 && z > -21.4;
function household(dt: number) { if (asleep || ended >= 0) return; const free = !lines.length && shown < 0.5;
  // Eurycleia knows him. Her key matters once he takes an interest in the door it opens.
  if (free && !met.has("nurse") && by(nurse, 2.1)) { met.add("nurse"); nurse.hold = 7;
    if (wall) say("Eurycleia", "She had your door walled up, child. She sleeps behind it alone.");
    else if (tale === "stood") say("Eurycleia", "The girls say a beggar stood up for the boy. Be careful, child.");
    else if (quarrel()) say("Eurycleia", "They have your boy in the court again, child.");
    say("Eurycleia", "There are fifty women in this house. Not all of them are yours."); }
  const door = Math.hypot(pos.x + 8.2, pos.z + 40.6) < 1.5;
  if (door && !key && nurse.leg < 0 && nurse.halt === 0) { nurse.hold = 0; walkVia(nurse, 1, [{ x: -6.75, z: -40.2 }]); }
  if (door && !key && free && nurse.halt === 1 && nurse.leg < 0) { key = true; met.add("nurse"); say("Eurycleia", "Your weapons are in there. Nobody has asked me for the key."); say("Odysseus", "Today somebody will. Keep it on you."); }
  if (!door && nurse.halt === 1 && nurse.leg < 0 && gap(nurse) > 4) walkVia(nurse, 0, [{ x: -7.6, z: -33.9 }]);
  // Once the men have gone in, Eumaeus comes over to him.
  if (tale && !met.has("Eumaeus") && (told || rude.halt === 1 && dawn > 30) && free) { came += dt;
    if (came > 1 && gap(swineherd) > 1.7 && gap(swineherd) < 16 && Math.abs(y - L2) < 1.2) { came = -1.5; walkVia(swineherd, 1, [{ x: pos.x - 1.2, z: pos.z - 0.2 }]); } }
  if (known.size && tears <= 0 && !lines.length && shown < 0.5) think("hall", "The feast is soon. My place is the stool in the hall.");
  // Eumaeus saw the court from the ledge. He asks him down to the water, and goes there himself.
  if (free && by(swineherd, 2) && !known.has("Eumaeus")) {
    if (quarrel()) { if (!met.has("early")) { met.add("early"); swineherd.hold = 4; say("Eumaeus", "They’re at the boy again, and he’s all alone."); } }
    else if (!met.has("Eumaeus")) { met.add("Eumaeus"); swineherd.hold = 6.5; asked = t;
      say("Eumaeus", tale === "stood" ? "I saw you stand by the boy. Nobody asked you to." : tale === "held" ? "The boy looked at you before he stepped back. Why you?" : tale === "away" ? "They threw wine at the boy, and nobody stood by him." : "You slept badly, friend. So did I.");
      say("Eumaeus", "Come down to the water and wash."); } }
  if (asked && swineherd.hold <= 0 && t - asked > 6) { asked = 0; walkVia(swineherd, 0, [beside]); think("follow", "Eumaeus is going down to the spring. I’ll follow him."); }
  const waits = met.has("Eumaeus") && Math.hypot(swineherd.x - beside.x, swineherd.z - beside.z) < 0.8 && swineherd.leg < 0;
  if (waits) { swineherd.head = toward(swineherd.head, Math.atan2(pos.x - swineherd.x, pos.z - swineherd.z), dt * 4); if (swineherd.rest < 1e6) swineherd.rest = 2e6; if (known.has("Eumaeus") && tears <= 0) { swineherd.rest = 26; walkVia(swineherd, 0, [{ x: -3.5, z: -5.9 }]); } }
  // Philoetius doesn’t know him, and talks of his master.
  const cows = cowman.halt === 1 && cowman.leg < 0;
  if (free && by(cowman, 2.3) && !met.has("Philoetius") && !quarrel()) { met.add("Philoetius"); cowman.hold = 5; stood_ = 0; say("Philoetius", "My master could be in rags like yours, father, if he’s alive."); }
  if (met.has("Philoetius") && !known.has("Philoetius") && by(cowman, 2.8)) { stood_ += dt; if (stood_ > 5 && free && !noted.has("fight")) { noted.add("fight"); say("Philoetius", "If he came home today, I’d fight beside him."); } }
  // The girls at the water
  if (free && !quiet && !met.has("maid")) for (const m of maids) if (m.halt === 0 && m.leg < 0 && by(m, 1.8)) { met.add("maid"); say("Maid", "The queen hasn’t slept. She stands at that window."); break; }
  // At the water, with somebody who has spoken to him
  const at = level_(pos.z) && Math.abs(pos.x - 0.3) < 1.5 && pos.z < -18.2, near: [string, Worker][] = [];
  if (waits && !known.has("Eumaeus")) near.push(["Eumaeus", swineherd]);
  if (met.has("Philoetius") && !known.has("Philoetius") && level_(cowman.z) && Math.hypot(cowman.x - across_.x, cowman.z - across_.z) < 6) near.push(["Philoetius", cowman]);
  quiet = at && near.length > 0;
  if (at && !near.length && !known.size) think("water", "The water covers every word. Two men could talk here.");
  if (quiet && cows && near.some(([n]) => n === "Philoetius") && Math.hypot(cowman.x - across_.x, cowman.z - across_.z) > 0.6) walkVia(cowman, 1, [across_]);
  if (noted.has("gone") && goats.leg < 0) { goats.rest = 60; noted.delete("gone"); } // he has seen nothing, and stays below for a while
  const seen = (quiet || tears > 0) && !noted.has("gone") && (goats.x > 2.6 && goats.z > -31.4 && goats.z < -13);
  // Melanthius comes by on the broad stair. He stops, turns, and comes closer.
  if (level_(pos.z) && near.length && !noted.has("sent")) { noted.add("sent"); if (goats.leg < 0) goats.rest = Math.min(goats.rest, 0.5); }
  if (seen && stare < 0 && !watched) { stare = 0; goats.hold = 2.4; wash = Math.min(wash, 0.4); if (!tears) { if (quiet) think("scar", "If I wash here, they’ll see the scar."); think("goats", "Melanthius. He can’t hear us over the water. But he can see."); } }
  if (stare >= 0) { stare += dt;
    if (stare > 2.4 && stare - dt <= 2.4) walkVia(goats, 1, [{ x: 4.3, z: -18.6 }]);
    if (stare > 2.4 && goats.leg < 0) { goats.rest = ages; goats.head = toward(goats.head, Math.atan2(pos.x - goats.x, pos.z - goats.z), dt * 5); }
    still_ = quiet || tears > 0 ? 0 : still_ + dt;
    if (still_ > 4 && stare > 5) { stare = -1; still_ = 0; noted.add("gone"); walkVia(goats, 1, [{ x: 7.4, z: -8.2 }]); } }
  if (!quiet) wash = Math.max(0, wash - dt * 3);
  else if (maids.some((m) => Math.hypot(m.x - 0.3, m.z + 19.2) < 2.4)) { think("girls", "Not in front of the girls."); }
  else { think("scar", "If I wash here, they’ll see the scar."); if (!lines.length && shown < 1.2) wash += dt; }
  if (wash > 3.4) { wash = 0; tears = 9; hush(); for (const [n] of near) known.add(n);
    for (const [n] of near) say(n, n === "Eumaeus" ? "My king. You ate at my fire, and you never said." : "It’s you. You’re here, and they made you beg.");
    say("Odysseus", near.length > 1 ? "Not a word. Wait for my sign." : near[0][0] === "Eumaeus" ? "I had to know who was still mine." : "Quietly. Dry your eyes, and wait for my sign."); }
  if (tears > 0) { tears -= dt; if (!watched && seen) { watched = true; if (stare < 0) { stare = 0; goats.hold = 2.4; } say("", known.has("Philoetius") ? "Melanthius saw a grown man cry over a beggar." : "Melanthius saw Eumaeus bow to a beggar."); } }
  // The stool in the hall. Sitting down ends the morning.
  if (dawn >= 0 && gap(seat) < 2.2) think("stool", "When I sit down, the morning is over.");
  if (dawn >= 0 && gap(seat) < 0.75 && !way.length && !thumb && !keys.size && noted.has("stool") && !lines.length && shown < 2.6) sit(); }
/** He sits, and everybody takes the place that the morning gave them. */
function sit() { ended = 0; if (quarrel()) goIn("away"); Object.assign(pos, seat); turn = 0.75;
  const come = (w: Worker, start: Spot, to: Spot, face: number) => { if (Math.hypot(w.x - to.x, w.z - to.z) > 15) { w.on.x = w.x = start.x; w.on.z = w.z = start.z; } w.hold = 0; walkVia(w, 1, [to]); end.set(w, face); };
  end.clear(); come(son, son.on, { x: 2.9, z: -47.9 }, tale === "held" || tale === "stood" ? -1.1 : 1.6);
  if (known.has("Eumaeus")) come(swineherd, { x: -4.4, z: -32.4 }, { x: 2.9, z: -44.6 }, -2.6); else if (tale === "stood") come(swineherd, { x: -4.4, z: -32.4 }, { x: 3.3, z: -41 }, -2.8);
  if (known.has("Philoetius")) come(cowman, { x: 4.6, z: -31.2 }, { x: 6.2, z: -44.5 }, -2.2);
  if (watched) come(goats, { x: 4.6, z: -31.2 }, { x: 4.6, z: -44.2 }, -2.3);
  if (key) come(nurse, nurse.on, { x: -7.3, z: -40.3 }, 0.4); }
const end = new Map<Worker, number>();
function ending(dt: number) { if (ended < 0) return; const was = ended; ended += dt;
  for (const [w, face] of end) if (w.leg < 0) { w.rest = ages; w.head = toward(w.head, face, dt * 4); }
  if (was < 8 && ended >= 8) { const both = known.size === 2, one = [...known][0];
    say("", both ? "Two men by the door are mine, and they know it." : one ? `${one} is by the door. He knows me.` : tale === "stood" ? "Eumaeus has come to the door. Nobody told him to." : "Nobody in this hall knows me but my son.");
    if (one && !both && one !== "Eumaeus" && tale === "stood") say("", "Eumaeus has come too. Nobody told him to.");
    if (watched) say("", "Melanthius hasn’t taken his eyes off me."); if (key) say("", "And Eurycleia has the key. That door stays shut."); } }
/** How the men and his son hold themselves, over what `work` has done. */
function gestures() { const near_ = Math.hypot(rude.x - pos.x, rude.z - pos.z);
  if (dawn < 0 || wine < 0) { pour_.visible = false; } else { const u = wine; if (u < 1.6) rude.p.right.rotation.x = -1.35 * Math.sin(Math.min(1, u / 1.6) * Math.PI);
    pour_.visible = u > 0.45 && u < 1.05; const aim = caught ? pos : son; pour_.position.set(rude.x, rude.p.root.position.y + 1.35, rude.z); pour_.rotation.y = Math.atan2(aim.x - rude.x, aim.z - rude.z); pour_.translateZ(0.7); pour_.scale.z = Math.max(0.3, Math.hypot(aim.x - rude.x, aim.z - rude.z) - 1.1); pour_.position.y -= (u - 0.45) * 0.5; }
  if (rude.leg < 0 && tale === "stood") for (const w of [rude, crony]) w.head = Math.atan2(pos.x - w.x, pos.z - w.z);
  if (son.leg < 0 && dawn >= 0) { const looks = (dawn > 17 && dawn < 18.6 && !tale) || tale === "stood" || (tale && near_ > 0); if (looks && ended < 0) son.head = toward(son.head, Math.atan2(pos.x - son.x, pos.z - son.z), 0.09);
    if (dawn > 16 && dawn < 19 && !tale) son.p.right.rotation.set(-0.35, 0, -0.75); }
  if (tears > 0 && known.has("Philoetius")) { cowman.p.arm.rotation.x = cowman.p.right.rotation.x = -2.1; cowman.p.root.rotation.x = 0.22; } else cowman.p.root.rotation.x = 0;
  swineherd.p.root.rotation.x = tears > 0 && known.has("Eumaeus") ? 0.5 * Math.min(1, (9 - tears) * 1.5, tears) : 0;
  him.root.rotation.x = 0.42 * Math.min(1, Math.max(0, (wash - 1) / 1.4)); }
const names: [string, (p: Spot) => boolean][] = [["The narrow stair", (p) => p.x < -2.9 && between(p.z, -31.6, -21.6)], ["The hall", (p) => p.z < -43.2], ["The servants’ yard", (p) => p.z < -31 && p.x < -1.4], ["Above the spring", (p) => p.z < -28.8 && p.z > -31.6 && p.x > -2.9 && p.x < 2.4], ["The court", (p) => p.z < -28.8 && (p.x < 4.6 || p.z < -31)], ["The narrow stair", (p) => p.z < -21.6 && p.x < 0], ["The broad stair", (p) => p.z < -21.6], ["The spring", (p) => p.z < -11.4], ["Inside the gate", (p) => p.z < 1], ["The gate", () => true]];
const place = document.getElementById("place")!;
function live(dt: number) { t += dt; const gone = asleep || ended >= 0 ? 0 : step(dt); if (gone) moved = true; if (!asleep) morning(dt); speak(dt); flash = Math.max(0, flash - dt * 1.1); sun.intensity = 3.05 + 2.6 * flash * flash; if (gone && !led) { led = true; document.body.classList.add("led"); }
  y += (height(pos.x, pos.z)! - y) * (1 - Math.exp(-dt * 16));
  him.root.position.set(pos.x, y + 0.05, pos.z); him.root.rotation.y = toward(him.root.rotation.y, turn, dt * 10); him.pose(t, gone, dt, false, false, asleep);
  if (pos.z < -13.2) arrived += dt; household(dt); ending(dt); for (const w of workers) work(w, dt); plod(dt); gestures();
  for (const s of still) { const near = s.looks && Math.hypot(pos.x - s.spot.x, pos.z - s.spot.z) < 6.5 && Math.abs(y - s.p.root.position.y) < 1.5; s.p.root.rotation.y = toward(s.p.root.rotation.y, near ? Math.atan2(pos.x - s.spot.x, pos.z - s.spot.z) : s.turn, dt * 2.5); s.p.pose(t + s.spot.x, 0, dt); }
  for (const p of herd) p(t);
  animals(dt);
  // Penelope stands at her window for a while, and goes from it again.
  const she = (t + 4) % 26, there = Math.min(1, Math.max(0, she / 1.6), Math.max(0, (15 - she) / 1.6)), sx = -6.95 - 1.35 * (1 - there);
  if (dawn >= 0 || asleep) { // This morning she stands there while they have her son between them, and looks down if he comes under her window.
    const on = !asleep && dawn > 1.2 && (window_ ? dawn < window_ + 6 : !(tale && rude.leg < 0 && dawn > 40)), aim = on ? -6.95 : -8.3, qx = queen.root.position.x, nx = qx + Math.sign(aim - qx) * Math.min(Math.abs(aim - qx), dt * 1.1);
    queen.pose(t, Math.abs(nx - qx), dt); queen.root.position.x = nx; queen.root.visible = nx > -8.25; queen.root.rotation.y = toward(queen.root.rotation.y, nx !== aim ? (on ? 1.3 : -1.3) : window_ ? 0.45 : 1.0, dt * 4); }
  else { queen.pose(t, Math.abs(sx - queen.root.position.x), dt); queen.root.position.x = sx; queen.root.visible = there > 0; queen.root.rotation.y = there === 1 ? 0.25 : she < 5 ? 1.2 : -1.2; }
  const here = ended > 14 ? "The morning ends here" : names.find(([, is]) => is(pos))![0]; if (place.textContent !== here) place.textContent = here; }
const plates = [[son, "Telemachus", "your son"], [rude, "Suitor", ""], [crony, "Suitor", ""], [swineherd, "Eumaeus", "swineherd"], [nurse, "Eurycleia", "your nurse"], [cowman, "Philoetius", "cowherd"], [goats, "Melanthius", "goatherd"], [maids[0], "Maid", ""], [maids[1], "Maid", ""], [{ p: queen }, "Penelope", "your wife"]].map(([w, name, role]: any) => {
  const el = document.body.appendChild(document.createElement("div")); el.className = "plate"; el.textContent = name; if (role) el.appendChild(document.createElement("small")).textContent = role; return { p: w.p as Person, name: name as string, el }; });
const speaker = (): Person | undefined => line.who === "Odysseus" ? him : line.who === "Maid" ? [...maids].sort((a, b) => gap(a) - gap(b))[0].p : plates.find((q) => q.name === line.who)?.p;
const head = new T.Vector3();
function over_(p: Person, up: number) { head.copy(p.root.position); head.y += up; head.project(cam); return [(head.x + 1) / 2 * innerWidth, (1 - head.y) / 2 * innerHeight]; }
function labels() { const taken: number[][] = [], talking = bubble.classList.contains("on") ? speaker() : undefined;
  if (talking) { const [x, yy] = over_(talking, 2.7), w = bubble.offsetWidth, h = bubble.offsetHeight, bx = Math.max(8, Math.min(innerWidth - w - 8, x - w / 2)), by_ = Math.max(64, Math.min(innerHeight - h - 130, yy - h));
    bubble.style.transform = `translate(${bx}px,${by_}px)`; taken.push([bx, by_, w, h]); }
  for (const q of plates) { const [x, yy] = over_(q.p, 2.45), quarrelling = dawn >= 0 && dawn < 24 && (q.name === "Telemachus" || q.name === "Suitor"), from_ = q.p.root.position;
    let on = !asleep && ended < 0 && q.p !== talking && q.p.root.visible && x > 20 && x < innerWidth - 20 && yy > 60 && yy < innerHeight - 140 && (quarrelling || (Math.hypot(from_.x - pos.x, from_.z - pos.z) < 7 && Math.abs(from_.y - y) < 3.5));
    if (on) { const w = q.el.offsetWidth, h = q.el.offsetHeight, l = x - w / 2; let top = yy - h; for (let i = 0; i < 4; i++) for (const [a, b, c, d] of taken) if (l < a + c && a < l + w && top < b + d && b < top + h) top = b - h - 1; on = top > 56; if (on) { q.el.style.transform = `translate(${l}px,${top}px)`; taken.push([l, top, w, h]); } }
    q.el.classList.toggle("on", on); } }
let back = 0, over = 0, broad = 0; const sight = new T.Vector3();
/** At the spring the view draws back until both stairs are in it. */
function follow(dt: number) { const by = pos.z < -13.5 && pos.z > -21.4 ? 1 : 0; back += (by - back) * (dt < 0 ? 1 : 1 - Math.exp(-dt * 1.6)); const ledge = pos.z < -28.8 && pos.z > -31.4 && between(pos.x, -2.9, 2.3) ? 1 : 0; over += (ledge - over) * (dt < 0 ? 1 : 1 - Math.exp(-dt * 1.6)); cam.zoom = 1 / (1 + .16 * over + .24 * back); cam.updateProjectionMatrix(); goal.set(mix(pos.x + .3, .2 - 1.2 * back, .8 * Math.max(back, over)), y + .9, pos.z - 1.9 + 4.6 * over - 3 * back); const k = Math.max(0, cam.right / cam.zoom - 1.6); goal.x = Math.max(-9.9 + Math.min(k, 9.9), Math.min(10.4 - Math.min(k, 10.4), goal.x)); const wide = asleep || (dawn >= 0 && dawn < (moved ? 2.5 : 24)) || ended > 1; broad += ((wide ? 1 : 0) - broad) * (dt < 0 ? 1 : 1 - Math.exp(-dt * (moved && ended < 0 ? 1.5 : 1.3)));
  if (broad > 0.001) { cam.zoom /= 1 + 0.42 * broad; cam.updateProjectionMatrix(); goal.lerp(ended >= 0 ? sight.set(-0.8, L3, -43.5) : sight.set(-0.6, L2 + 0.9, -36.2), broad); }
  look.lerp(goal, dt < 0 ? 1 : 1 - Math.exp(-dt * 3.4)); cam.position.copy(look).add(off); cam.lookAt(look); cam.updateMatrixWorld(); labels(); }
function from(where: Spot, face: number) { Object.assign(pos, where); y = height(where.x, where.z)!; turn = him.root.rotation.y = face; way = []; live(0.001); follow(-1); }
/** Everybody back to where a visit begins. */
// Three lines before he wakes, so that someone new knows where they start. As in the game’s intro, each comes as one, moves on by itself and can be tapped on.
const home = ["After twenty years, Odysseus is home, dressed as a beggar.", "Men feast in his house and court his wife, Penelope."];
// The gate is only the way up: nothing happens there that his son or nurse would know of.
const stories = { morning: [...home, "Only his son and his old nurse know him. He slept by the door."], gate: [...home, "His house is at the top of the hill."] };
let story = stories.morning;
const intro = document.getElementById("intro")!; let next = 0, timer = 0;
function ended_intro() { clearTimeout(timer); intro.hidden = true; document.body.classList.remove("telling"); }
function tell() { clearTimeout(timer); if (next >= story.length) return ended_intro(); intro.appendChild(document.createElement("p")).textContent = story[next++]; timer = setTimeout(tell, next < story.length ? 2600 : 4500) as unknown as number; }
function open_intro(how: "gate" | "morning") { ended_intro(); intro.textContent = ""; next = 0; story = stories[how]; if ((location.hash === "#check" && !location.search.includes("intro"))) return; intro.hidden = false; document.body.classList.add("telling"); tell(); }
intro.onclick = tell;
function begin(how: "gate" | "morning") { open_intro(how); lines.length = 0; shown = 0; saying.className = bubble.className = ""; line = { who: "", text: "" }; saying.textContent = bubble.textContent = ""; dawn = -1; tale = ""; told = moved = wall = inside = false; window_ = 0; wine = -1; broad = how === "morning" ? 1 : 0; stain.visible = pool.visible = taunted = caught = false; came = 0; met.clear(); known.clear(); noted.clear(); end.clear(); key = watched = quiet = grazes = false; wash = tears = still_ = stood_ = asked = close = 0; stare = ended = -1; arrived = 0; drawn = -99; tries = 0;
  const day = how === "morning"; asleep = day; document.body.classList.toggle("asleep", day); hides.visible = day; led = false; document.body.classList.remove("led");
  put(maids[0], 0); put(girl, 1, day ? ages : undefined, day ? { x: 5, z: -46 } : undefined); if (day) girl.holds = "hip"; put(swineherd, day ? 1 : 0, day ? 34 : undefined); put(workers[3], 0); put(workers[4], 0);
  put(rude, day ? 0 : 1); put(crony, day ? 0 : 1); put(son, 0); put(nurse, 0); put(cowman, 0); Object.assign(beast, { x: 5.9, z: -4.6 }); heifer.root.rotation.y = -0.5; heifer.root.position.y = 0; queen.root.position.x = -8.3;
  son.p.root.visible = day; if (!day) { son.on.x = son.x = 60; son.halts[0].x = 60; } else son.halts[0].x = 2.7;
  if (day) from(bed, 0.4); else from({ x: 1, z: 8.8 }, Math.PI); }
document.getElementById("gate")!.onclick = () => begin("gate");
document.getElementById("morning")!.onclick = () => begin("morning");
begin("morning");

let clock = performance.now(); const test = location.hash === "#check";
if (!test) gl.setAnimationLoop(() => { const now = performance.now(), dt = Math.min(.05, (now - clock) / 1000); clock = now; live(dt); follow(dt); gl.render(scene, cam); });
document.body.classList.add("ready");
Object.assign(window, { walk: { pos, at: () => [pos.x, y, pos.z], folk: { nurse, swineherd, cowman, goats, son, beast }, to: (x: number, z: number) => (tries = 0, way = route(pos, { x, z })).length, busy: () => way.length, run: (s: number) => { for (let i = 0; i < s * 30; i++) { live(1 / 30); follow(1 / 30); } }, draw: () => { follow(0); gl.render(scene, cam); return gl.info.render.triangles; }, from, workers, wake: () => { document.body.classList.remove("asleep"); wake(); }, begin, facts: () => ({ tale, told, caught, met: [...met], known: [...known], key, watched, seated: ended >= 0, washing: wash, wall, window: !!window_, inside, dawn, said: (line.who ? line.who + " " : "") + line.text, stain: stain.visible }), sees: (x: number, y: number, z: number) => { const v = new T.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }, page: names, name: () => place.textContent } });

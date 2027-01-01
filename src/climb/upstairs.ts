import * as T from "three";
import { bake, box, clamp, group, scene, sin } from "../world/art";
import { home } from "./land";
import { old } from "./court";

// Penelope's rooms (issue #183): the upper floor of a house beside the hall, with a
// wide window behind a wooden screen, lit from within, and a stair down to her
// chair. Homer has her hear the stool from her room (Od. 17) and come down the
// stair to the men (Od. 18). The screen and where it all stands are invented.

/** Her door, the top and the foot of the stair, and where she stops to speak. */
const TOP = 3.3,
  door = [27.3, TOP, -62.2],
  steps = [28.2, TOP, -61.95],
  foot = [31.75, 0, -61.9],
  stands = [31.5, 0, -60.5];
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const points = [door, steps, foot, stands],
  lengths = points
    .slice(1)
    .map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1], p[2] - points[i][2])),
  whole = lengths.reduce((a, b) => a + b);
/** Where she is, this far down from her door. */
export function onStair(gone: number) {
  let left = clamp(gone / whole) * whole,
    i = 0;
  while (i < lengths.length - 1 && left > lengths[i]) left -= lengths[i++];
  const [a, b] = [points[i], points[i + 1]],
    u = left / lengths[i],
    at = old(mix(a[0], b[0], u), mix(a[2], b[2], u));
  return { ...at, y: home.y + mix(a[1], b[1], u), turn: Math.atan2(b[0] - a[0], b[2] - a[2]) };
}
export const stairLong = whole;
export const downAt = old(stands[0], stands[2]);
const middle = old(26.2, -63);
/** Her window, where her words come from. */
export const windowAt = new T.Vector3(middle.x, home.y + 6, middle.z);

export function upstairs() {
  // In the old set's own numbers, like court.ts.
  const o = old(0, 0),
    g = group(scene, o.x, home.y + 0.03, o.z);
  const plaster = "#ffe9c6",
    clay = "#b5472d",
    pale = "#fff3dc",
    wood = "#693428",
    dark = "#4b2d3b";
  const left = 22.4,
    right = 31.2,
    front = -63.5,
    high = 9.3,
    wide = right - left,
    x = (left + right) / 2;
  box(g, plaster, x, high / 2, front - 2.2, wide, high, 4.4);
  box(g, clay, x, high - 0.3, front - 2.2, wide + 0.08, 0.24, 4.48);
  box(g, pale, x, high + 0.13, front - 2.2, wide + 0.5, 0.26, 4.9);
  box(g, "#d9a566", x, high + 0.28, front - 2.2, wide - 0.3, 0.08, 4.1);
  // The window: a frame, and a screen of thin slats.
  const w0 = 23.5,
    w1 = 28.9,
    y0 = 5.85,
    y1 = 8.3,
    wx = (w0 + w1) / 2,
    wy = (y0 + y1) / 2;
  for (const y of [y0 - 0.1, y1 + 0.1]) box(g, wood, wx, y, front + 0.14, w1 - w0 + 0.5, 0.22, 0.3);
  for (const at of [w0 - 0.12, w1 + 0.12]) box(g, wood, at, wy, front + 0.14, 0.22, y1 - y0, 0.3);
  for (let i = 1; i < 10; i++)
    box(g, wood, w0 + ((w1 - w0) * i) / 10, wy, front + 0.14, 0.05, y1 - y0, 0.05);
  for (let i = 1; i < 4; i++)
    box(g, wood, wx, y0 + ((y1 - y0) * i) / 4, front + 0.14, w1 - w0, 0.05, 0.05);
  // Her door, and the stair down along the wall.
  box(g, wood, 27.35, TOP + 1, -62.62, 1.5, 2.1, 0.12);
  box(g, dark, 27.35, TOP + 0.95, -62.56, 1.16, 1.9, 0.08);
  const deep = 1.3,
    z = -61.95,
    n = 11,
    run = (foot[0] - 0.15 - steps[0]) / n;
  box(g, "#f1be83", (26.5 + steps[0]) / 2, TOP / 2, z, steps[0] - 26.5, TOP, deep);
  box(g, pale, (26.5 + steps[0]) / 2, TOP - 0.03, z, steps[0] - 26.5 + 0.1, 0.1, deep + 0.1);
  for (let i = 0; i < n; i++) {
    const h = TOP * (1 - (i + 1) / (n + 1)),
      at = steps[0] + run * (i + 0.5);
    box(g, i % 2 ? "#eec391" : "#f1be83", at, h / 2, z, run, h, deep);
    box(g, pale, at, h - 0.03, z, run + 0.04, 0.08, deep + 0.1);
  }
  bake(g, undefined, false);

  // The lamp behind the screen, and her shape before it.
  const glow = new T.Mesh(
    new T.PlaneGeometry(w1 - w0, y1 - y0),
    new T.MeshBasicMaterial({ color: "#ffd27a" }),
  );
  glow.position.set(wx, wy, front + 0.03);
  g.add(glow);
  const shape = group(g, wx, y0, front + 0.06),
    ink = new T.MeshBasicMaterial({ color: "#4a1a33", transparent: true, opacity: 0 });
  // Head, shoulders and a long dress, cut out like a shadow.
  const outline = new T.Shape();
  outline.moveTo(-0.58, 0);
  outline.quadraticCurveTo(-0.34, 0.6, -0.42, 1.15);
  outline.quadraticCurveTo(-0.44, 1.48, -0.1, 1.54);
  outline.lineTo(0.1, 1.54);
  outline.quadraticCurveTo(0.44, 1.48, 0.42, 1.15);
  outline.quadraticCurveTo(0.34, 0.6, 0.58, 0);
  const head = new T.CircleGeometry(0.27, 24).translate(0, 1.8, 0);
  for (const part of [new T.ShapeGeometry(outline), head]) {
    const cut = new T.Mesh(part, ink);
    cut.userData.c = "#ffffff";
    shape.add(cut);
  }
  bake(shape, ink, false);
  let here = 0;
  return {
    update(t: number, dt: number, near: boolean, listens: boolean) {
      g.visible = near;
      here += (Number(listens) - here) * (1 - Math.exp(-dt * 2.2));
      shape.visible = here > 0.01;
      ink.opacity = here;
      shape.position.x = wx + 1.1 * (1 - here) + 0.05 * sin(t * 0.9);
      (glow.material as T.MeshBasicMaterial).color
        .set("#ffd27a")
        .multiplyScalar(0.94 + 0.04 * sin(t * 7) + 0.02 * sin(t * 13));
    },
  };
}

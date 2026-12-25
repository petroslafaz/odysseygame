import * as T from "three";
import {
  ball,
  box,
  choose,
  cyl,
  group,
  land,
  randomSequence,
  scene,
  sin,
} from "../world/art";
import { rocks } from "../world/island";
import { cypress } from "../world/scenery";
import { ground, home } from "./land";
import { bush } from "./wayside";

// His own house, high on the ridge, seen only from far off on this climb. The
// site is invented. Homer gives it courts, a stout wall and double gates, and
// says you would know it among many (Od. 17).
export function palaceAbove() {
  const rand = randomSequence(1700),
    y = home.y,
    g = group(land, home.x, y, home.z);
  const block = (
    x: number,
    z: number,
    w: number,
    d: number,
    h: number,
    up = 0,
  ) => {
    box(g, "#ffe9c6", x, up + h / 2, z, w, h, d);
    box(g, "#b5472d", x, up + h - 0.32, z, w + 0.06, 0.22, d + 0.06);
    box(g, "#fff3dc", x, up + h + 0.12, z, w + 0.5, 0.26, d + 0.5);
    box(g, "#d9a566", x, up + h + 0.27, z, w - 0.3, 0.08, d - 0.3);
  };
  // The great hall, the upper rooms behind, a wing on each side.
  block(0, -3, 8.4, 6, 4.2);
  block(-0.6, -5.2, 6.2, 3.6, 2.8, 4.2);
  block(-7, -1.4, 4.4, 8.6, 3);
  block(7, -1.8, 4.4, 7.8, 3.3);
  block(7.4, -4.2, 3, 3.2, 1.9, 3.3);
  const column = (x: number, z: number, h: number, up = 0) => {
    cyl(g, "#c23b2a", x, up + h / 2, z, 0.3, 0.22, h, 10);
    cyl(g, "#2b2a3d", x, up + h - 0.1, z, 0.42, 0.34, 0.24, 10);
    cyl(g, "#ffe9c6", x, up + 0.08, z, 0.34, 0.36, 0.16, 10);
  };
  box(g, "#fff3dc", 0, 3.62, 1.2, 8, 0.34, 2.6);
  box(g, "#2f7f8a", 0, 3.38, 2.42, 8, 0.2, 0.12);
  for (const x of [-3, -1.05, 1.05, 3]) column(x, 2.1, 3.4);
  box(g, "#3a2020", 0, 1.35, 0.03, 1.9, 2.7, 0.1);
  for (const x of [-2.6, -0.6, 1.4])
    box(g, "#4b2d3b", x, 5.7, -3.36, 0.8, 1.1, 0.08);
  for (const x of [-8, -6.2, 6.2, 8])
    box(g, "#4b2d3b", x, 1.8, x < 0 ? 2.94 : 2.14, 0.6, 0.9, 0.08);
  // Court wall and its gate.
  for (let i = 0; i < 26; i++) {
    const x = -10.6 + i * 0.85;
    if (Math.abs(x) < 1.5) continue;
    for (let k = 0; k < 3; k++)
      box(
        g,
        choose(rocks),
        x + (k % 2) * 0.3,
        0.3 + k * 0.55,
        6.4,
        0.86,
        0.56,
        0.7,
        rand(-0.04, 0.04),
      );
  }
  for (const s of [-1, 1]) {
    box(g, "#fff3dc", s * 1.55, 1.3, 6.4, 0.7, 2.7, 0.9);
    for (let i = 0; i < 9; i++)
      box(g, choose(rocks), s * 10.4, 0.7, 6 - i * 0.85, 0.7, 1.6, 0.84);
  }
  box(g, "#b5472d", 0, 2.75, 6.4, 4, 0.36, 1);
  for (const [x, z, h] of [
    [-11.6, 4, 6],
    [-12.4, 1, 7.4],
    [-10.8, -5, 6.4],
    [11.8, 4.6, 6.6],
    [12.6, 1.4, 5.6],
    [11.4, -5.4, 7],
  ])
    cypress(home.x + x, home.z + z, h, ground(home.x + x, home.z + z) - 0.1);
  // The town under it: white walls stepping down the hill.
  for (let i = 0; i < 15; i++) {
    const x = home.x + 15 + (i % 5) * 4.1 + rand(-0.6, 0.6),
      z = home.z + 11 - Math.floor(i / 5) * 4.4 + rand(-0.6, 0.6),
      h = rand(1.9, 2.8),
      t = group(land, x, ground(x, z) - 0.3, z, rand(-0.16, 0.16));
    const plaster = ["#ffe4ae", "#f6d9a0", "#fbe0b0"][i % 3];
    box(t, plaster, 0, h / 2, 0, 2.7, h, 2.3);
    // Reed roofs, as on the fisherman's hut and the swineherd's.
    for (const s of [-1, 1]) {
      const slope = group(t, 0, h + 0.3, s * 0.62);
      slope.rotation.x = s * 0.5;
      box(slope, i % 2 ? "#c99a4a" : "#b88a3c", 0, 0, 0, 3.1, 0.2, 1.62);
    }
    box(t, "#8d6a3a", 0, h + 0.62, 0, 3.1, 0.14, 0.18);
    box(t, "#5b3524", -0.4, 0.75, 1.17, 0.6, 1.2, 0.05);
    box(t, "#42292a", 0.7, 1.25, 1.17, 0.4, 0.4, 0.05);
    if (i % 2) bush(x + 1.9, ground(x + 1.9, z + 0.8), z + 0.8, 0.7, i);
  }
  // A hundred men eating. The smoke never stops.
  const material = new T.MeshBasicMaterial({
      color: "#fff0df",
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    }),
    geometry = new T.IcosahedronGeometry(1);
  const puffs = Array.from({ length: 16 }, () => {
    const m = new T.Mesh(geometry, material);
    scene.add(m);
    return m;
  });
  return (t: number) =>
    puffs.forEach((m, i) => {
      const u = (t * 0.035 + i / 16) % 1,
        side = i % 2 ? 6.4 : 0.6;
      m.position.set(
        home.x + side + u * 6 + 0.4 * sin(t * 0.5 + i),
        y + 6 + u * 13,
        home.z - 4,
      );
      m.scale.setScalar(sin(Math.min(1, u * 1.1) * Math.PI) * (0.5 + u * 1.7));
    });
}

import {
  PI,
  group,
  scene,
  ball,
  box,
  cyl,
  stick,
  bake,
  cos,
  sin,
  shade,
  type Node,
} from "../world/art";
import * as T from "three";

const gold = "#ffd052",
  worn = "#e09a2c",
  hollow = "#9a5a1c",
  bronze = "#b8682f",
  dull = "#7d4426";

// Homer: bronze tripods and cauldrons, gold, and woven clothes (Od. 13). Money
// had not been struck yet.
function riches(chest: Node) {
  // Two folded cloaks, one of them hanging over the front.
  box(chest, "#7c3560", -0.3, 0.7, 0.05, 0.44, 0.1, 0.52);
  box(chest, "#a04c78", -0.3, 0.79, 0.05, 0.4, 0.08, 0.47);
  box(chest, "#a04c78", -0.3, 0.62, 0.39, 0.34, 0.34, 0.05);
  box(chest, "#ffe0a0", -0.3, 0.48, 0.393, 0.34, 0.05, 0.055);
  box(chest, "#f3e3c3", 0.24, 0.68, 0.06, 0.6, 0.06, 0.52);
  // A two-handled cup on the cloaks, a mixing bowl, and a wide shallow dish.
  cup(chest, -0.3, 0.83, 0.08, 1);
  cup(chest, 0.13, 0.71, 0.05, 1.45);
  cyl(chest, worn, 0.4, 0.75, 0.2, 0.17, 0.08, 0.08);
  cyl(chest, hollow, 0.4, 0.795, 0.2, 0.14, 0.14, 0.01);
}

export function cup(p: Node, x: number, y: number, z: number, k: number) {
  cyl(p, worn, x, y + 0.015 * k, z, 0.05 * k, 0.07 * k, 0.03 * k);
  cyl(p, gold, x, y + 0.1 * k, z, 0.13 * k, 0.05 * k, 0.14 * k);
  cyl(p, gold, x, y + 0.18 * k, z, 0.14 * k, 0.13 * k, 0.03 * k);
  cyl(p, hollow, x, y + 0.197 * k, z, 0.11 * k, 0.11 * k, 0.008);
  for (const s of [-1, 1]) {
    const out: [number, number, number] = [x + s * 0.21 * k, y + 0.16 * k, z];
    stick(p, worn, [x + s * 0.13 * k, y + 0.18 * k, z], out, 0.018 * k);
    stick(p, worn, out, [x + s * 0.09 * k, y + 0.07 * k, z], 0.018 * k);
  }
}

/** A bronze cauldron on three legs, with two ring handles. */
function tripod(p: Node, x: number, y: number, z: number) {
  const g = group(p, x, y, z, 0.3);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * 2 * PI;
    stick(
      g,
      dull,
      [0.33 * sin(a), 0, 0.33 * cos(a)],
      [0.24 * sin(a), 0.62, 0.24 * cos(a)],
      0.035,
    );
  }
  cyl(g, bronze, 0, 0.47, 0, 0.29, 0.15, 0.22, 11);
  cyl(g, "#d98a45", 0, 0.6, 0, 0.32, 0.3, 0.05, 11);
  cyl(g, "#4e2a1c", 0, 0.628, 0, 0.26, 0.26, 0.01, 11);
  for (const s of [-1, 1]) {
    stick(g, bronze, [s * 0.3, 0.6, -0.08], [s * 0.32, 0.78, 0], 0.022);
    stick(g, bronze, [s * 0.3, 0.6, 0.08], [s * 0.32, 0.78, 0], 0.022);
  }
  bake(g, undefined, false);
  return g;
}

export function offering() {
  const cave = group(scene, 3.45, 0, 4.18, -0.68);
  for (let i = 0; i < 9; i++) {
    const a = (i / 8) * Math.PI;
    ball(
      cave,
      i % 2 ? "#d79e78" : "#f0c899",
      1.1 * cos(a),
      1.28 * sin(a),
      0,
      0.48,
      0.44,
      0.42,
    );
  }
  ball(cave, "#573937", 0, 0.15, -0.13, 0.9, 1.09, 0.25);
  bake(cave, undefined, false);
  const stone = group(cave, 1.06, 0.54, 0.25);
  ball(stone, "#e3ac84", 0, 0, 0, 0.9, 0.78, 0.42);
  bake(stone, undefined, false);
  const chest = group(scene, 1.68, 0, 3.93, -0.4);
  box(chest, "#8f4326", 0, 0.34, 0, 1.15, 0.63, 0.74);
  box(chest, "#be6c31", 0, 0.72, -0.28, 1.14, 0.36, 0.17);
  for (const s of [-1, 1])
    box(chest, "#ffb643", s * 0.38, 0.35, 0, 0.094, 0.66, 0.78);
  riches(chest);
  ball(chest, "#128489", 0, 0.36, 0.39, 0.09);
  bake(chest, undefined, false);
  // The tripod stands beside the chest, or rides upside down on top of it.
  const standing = tripod(chest, 1.02, 0, 0.1),
    packed = tripod(chest, -0.04, 1.42, 0.02);
  packed.rotation.x = PI;
  packed.visible = false;
  const shadow = shade(1.68, 0, 3.93, 0.87, 0.53, 0.52);
  const glow = group(scene);
  const geo = new T.OctahedronGeometry(0.065),
    mat = new T.MeshBasicMaterial({ color: "#ffe691" });
  for (let i = 0; i < 36; i++) glow.add(new T.Mesh(geo, mat));
  let began = -10;
  return {
    spot: chest.position,
    /** In his arms, everything goes on top of the chest. */
    pack(held: boolean) {
      packed.visible = held;
      standing.visible = !held;
    },
    flash(t: number, p: T.Vector3) {
      began = t;
      glow.position.copy(p);
    },
    update(t: number, dt: number, hidden: boolean) {
      chest.visible = shadow.visible = !hidden;
      stone.position.x = hidden
        ? Math.max(0, stone.position.x - dt * 1.4)
        : 1.06;
      stone.rotation.z = -stone.position.x;
      const u = (t - began) / 1.25;
      glow.visible = u >= 0 && u < 1;
      if (glow.visible)
        glow.children.forEach((o, i) => {
          const a = i * 2.399 + u * 4,
            r = 0.36 + u * (0.6 + 0.31 * cos(i));
          o.position.set(r * sin(a), 0.3 + (i % 8) / 4 + u * 0.69, r * cos(a));
          o.scale.setScalar(Math.max(0, (1 - u) * 1.6));
        });
    },
  };
}

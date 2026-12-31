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
// had not been struck yet. Gold on yellow sand is lost, so it lies on purple.
/** The cloak that hangs over the front and lies on the sand, with a cup on it. */
function spread(g: Node) {
  box(g, "#7c3560", 0.02, 0.45, 0.4, 0.74, 0.56, 0.05);
  box(g, "#ffc848", 0.02, 0.24, 0.405, 0.74, 0.05, 0.055);
  box(g, "#7c3560", 0.02, 0.17, 0.42, 0.74, 0.1, 0.09);
  box(g, "#6b2a58", 0.05, 0.03, 0.66, 0.8, 0.05, 0.5, 0.1);
  box(g, "#ffc848", 0.08, 0.035, 0.86, 0.8, 0.05, 0.05, 0.1);
}
const lit = "#ffe27a",
  inside = "#e8a024",
  shine = new T.MeshStandardMaterial({
    vertexColors: true,
    flatShading: true,
    roughness: 0.45,
    metalness: 0.15,
    emissive: "#b06a00",
    emissiveIntensity: 0.38,
    side: T.DoubleSide,
  });
/** A few big pieces: a mixing bowl, a jug, a great dish against the lid, two cups. */
function hoard(g: Node) {
  const x = -0.2,
    k = 1.35;
  cyl(g, worn, x, 0.74 + 0.03 * k, 0, 0.07 * k, 0.12 * k, 0.06 * k, 10);
  cyl(g, gold, x, 0.74 + 0.17 * k, 0, 0.23 * k, 0.09 * k, 0.22 * k, 10);
  cyl(g, lit, x, 0.74 + 0.3 * k, 0, 0.25 * k, 0.23 * k, 0.05 * k, 10);
  cyl(g, inside, x, 0.74 + 0.327 * k, 0, 0.2 * k, 0.2 * k, 0.008, 10);
  for (const s of [-1, 1]) {
    const out: [number, number, number] = [
      x + s * 0.36 * k,
      0.74 + 0.27 * k,
      0,
    ];
    stick(g, gold, [x + s * 0.22 * k, 0.74 + 0.3 * k, 0], out, 0.028 * k);
    stick(g, gold, out, [x + s * 0.17 * k, 0.74 + 0.12 * k, 0], 0.028 * k);
  }
  cyl(g, gold, 0.27, 0.86, -0.06, 0.15, 0.1, 0.24, 9);
  cyl(g, worn, 0.27, 1.03, -0.06, 0.07, 0.15, 0.1, 9);
  cyl(g, lit, 0.27, 1.11, -0.06, 0.11, 0.07, 0.06, 9);
  stick(g, gold, [0.36, 1.09, -0.06], [0.48, 0.98, -0.06], 0.026);
  stick(g, gold, [0.48, 0.98, -0.06], [0.41, 0.84, -0.06], 0.026);
  const dish = group(g, 0.12, 1.12, -0.27);
  dish.rotation.x = PI / 2 - 0.35;
  cyl(dish, worn, 0, 0, 0, 0.35, 0.3, 0.05, 14);
  cyl(dish, lit, 0, 0.03, 0, 0.29, 0.33, 0.03, 14);
  cyl(dish, gold, 0, 0.05, 0, 0.12, 0.16, 0.03, 10);
  cup(g, 0.34, 0.74, 0.2, 1.05);
  cup(g, 0.2, 0.055, 0.68, 1.35);
}
/** Where the sun catches the metal: one place after another, never two at once. */
function glints(g: Node) {
  const page = document.createElement("canvas");
  page.width = page.height = 128;
  const ink = page.getContext("2d")!,
    soft = ink.createRadialGradient(64, 64, 0, 64, 64, 30);
  soft.addColorStop(0, "rgba(255,250,220,1)");
  soft.addColorStop(1, "rgba(255,225,130,0)");
  ink.fillStyle = soft;
  ink.fillRect(0, 0, 128, 128);
  ink.fillStyle = "#fffbe6";
  ink.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 ? 6 : 60;
    ink.lineTo(64 + r * sin((i * PI) / 4), 64 - r * cos((i * PI) / 4));
  }
  ink.fill();
  const map = new T.CanvasTexture(page);
  map.colorSpace = T.SRGBColorSpace;
  const stars = (
    [
      [-0.42, 1.2, 0.1, 0.75],
      [0.32, 1.4, -0.2, 0.6],
      [0.3, 0.32, 0.72, 0.5],
    ] as const
  ).map(([x, y, z, size]) => {
    const star = new T.Sprite(new T.SpriteMaterial({ map, transparent: true }));
    star.position.set(x, y, z);
    // Out in front of the metal, whichever piece it is on.
    star.material.depthTest = false;
    g.add(star);
    return { star, size };
  });
  return (t: number) =>
    stars.forEach(({ star, size }, i) => {
      const u = ((t + i * 1.6) % 4.8) / 1.5;
      star.visible = u < 1;
      star.scale.setScalar(0.001 + size * sin(Math.min(1, u) * PI));
      star.material.rotation = u * 0.5;
    });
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
  for (const s of [-1, 1])
    box(chest, "#ffb643", s * 0.38, 0.35, 0, 0.094, 0.66, 0.78);
  box(chest, "#6b2a58", 0, 0.68, 0.03, 1.02, 0.1, 0.62);
  bake(chest, undefined, false);
  // Thrown right back, or shut while he carries it.
  const lid = group(chest, 0, 0.7, -0.37);
  box(lid, "#8f4326", 0, 0.36, 0, 1.17, 0.74, 0.1);
  box(lid, "#be6c31", 0, 0.36, 0.055, 1, 0.58, 0.02);
  for (const s of [-1, 1])
    box(lid, "#ffb643", s * 0.38, 0.36, 0, 0.094, 0.76, 0.13);
  bake(lid, undefined, false);
  const laid = group(chest, 0, 0, 0),
    cloth = group(laid, 0, 0, 0),
    metal = group(laid, 0, 0, 0);
  spread(cloth);
  bake(cloth, undefined, false);
  hoard(metal);
  bake(metal, shine, false);
  const glint = glints(laid);
  // The tripod stands beside the chest, or rides upside down on top of it.
  const standing = tripod(chest, 1.02, 0, 0.1),
    packed = tripod(chest, -0.04, 1.54, 0.02);
  packed.rotation.x = PI;
  const pack = (held: boolean) => {
    packed.visible = held;
    standing.visible = laid.visible = !held;
    lid.rotation.x = held ? PI / 2 : -0.38;
  };
  pack(false);
  const shadow = shade(1.68, 0, 3.93, 0.87, 0.53, 0.52);
  const glow = group(scene);
  const geo = new T.OctahedronGeometry(0.065),
    mat = new T.MeshBasicMaterial({ color: "#ffe691" });
  for (let i = 0; i < 36; i++) glow.add(new T.Mesh(geo, mat));
  let began = -10;
  return {
    spot: chest.position,
    /** In his arms the chest is shut, with the tripod on top. */
    pack,
    flash(t: number, p: T.Vector3) {
      began = t;
      glow.position.copy(p);
    },
    update(t: number, dt: number, hidden: boolean) {
      chest.visible = shadow.visible = !hidden;
      glint(t);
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

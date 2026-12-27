import * as T from "three";
import { flame } from "./lantern";
import {
  bake,
  ball,
  box,
  choose,
  cos,
  cyl,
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
import { silverOlive } from "./silver";
import { cave, cork, movable, olivePlace, solid, start } from "./land";

// Homer's harbour (Od. 13): a long-leaved olive at its head, and near it a
// cool, dim cave of the Nymphs, with stone bowls and jars where bees store
// their honey, and tall stone looms where they weave cloth of sea-purple.
const shadowed = ["#b394a6", "#9a83a0", "#c2a3aa", "#8d7a9a"];

export function harbour() {
  const rand = randomSequence(1396);
  greatOlive();
  bedding();
  solid(olivePlace.x, olivePlace.z, 0.95);

  const at = (x: number, z: number) => [cave.x + x, cave.z + z] as const;
  // The sides and the back, pale outside and dim within.
  for (const [x, z, w, h, inside] of [
    [-2.4, 1.75, 1.05, 2.1, 0],
    [-3.0, -0.8, 1.2, 2.5, 1],
    [-2.1, -2.5, 1.25, 2.7, 1],
    [0, -3.1, 1.4, 2.9, 1],
    [2.1, -2.5, 1.25, 2.6, 1],
    [2.9, -0.8, 1.15, 2.4, 1],
    [2.35, 1.75, 1.0, 2.0, 0],
  ]) {
    const [px, pz] = at(x, z);
    ball(land, choose(rocks), px, h * 0.45, pz, w, h * 0.75, w * 0.95, x * 3);
    if (inside)
      ball(
        land,
        choose(shadowed),
        px - x * 0.2,
        h * 0.35,
        pz - (z - 0.4) * 0.2,
        w * 0.86,
        h * 0.66,
        w * 0.8,
        x * 5,
      );
    solid(px, pz, w * 0.86);
  }
  // Dim at the back, and sand again by the way in.
  const dim = document.createElement("canvas");
  dim.width = dim.height = 64;
  const pen = dim.getContext("2d")!,
    dusk = pen.createRadialGradient(32, 26, 0, 32, 32, 32);
  dusk.addColorStop(0, "#6b5670");
  dusk.addColorStop(0.6, "#8a7283e0");
  dusk.addColorStop(1, "#b08a7800");
  pen.fillStyle = dusk;
  pen.fillRect(0, 0, 64, 64);
  const floor = new T.Mesh(
    new T.CircleGeometry(3, 24),
    new T.MeshStandardMaterial({
      map: new T.CanvasTexture(dim),
      roughness: 1,
      transparent: true,
      depthWrite: false,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(cave.x, 0.09, cave.z - 0.4);
  floor.receiveShadow = true;
  scene.add(floor);

  // Two looms of stone, with the purple still on them.
  for (const [x, z, a] of [
    [-1.35, -1.55, 0.42],
    [1.25, -1.65, -0.36],
  ]) {
    const [px, pz] = at(x, z),
      loom = group(land, px, 0.06, pz, a);
    for (const s of [-1, 1])
      ball(loom, "#d9c6c4", s * 0.56, 0.72, 0, 0.13, 0.78, 0.13, s);
    box(loom, "#cdb7b8", 0, 1.42, 0, 1.42, 0.17, 0.2);
    for (let i = 0; i < 9; i++) {
      const long = 0.72 + 0.3 * sin(i * 1.9) ** 2;
      box(
        loom,
        i % 3 ? "#7a2c86" : "#9d46a0",
        (i - 4) * 0.108,
        1.36 - long / 2,
        0.03,
        0.1,
        long,
        0.045,
      );
    }
    solid(px, pz, 0.45);
  }
  // Honey jars along one side, a bowl of spring water on the other.
  for (const [x, z, s] of [
    [-2.0, 0.15, 0.36],
    [-1.75, -0.6, 0.27],
    [-1.45, 0.4, 0.21],
  ]) {
    const [px, pz] = at(x, z);
    ball(land, "#d8c2b6", px, 0.08 + s, pz, s, s * 1.15, s);
    cyl(land, "#c4a89e", px, 0.1 + s * 2.1, pz, s * 0.5, s * 0.36, s * 0.4);
    ball(land, "#f2a52b", px, 0.1 + s * 2.26, pz, s * 0.4, 0.05, s * 0.4);
    for (const e of [-1, 1])
      ball(land, "#c4a89e", px + e * s, 0.1 + s * 1.5, pz, 0.06, s * 0.4, 0.07);
  }
  solid(...at(-1.85, -0.1), 0.35);
  const [sx, sz] = at(1.75, 0.1);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * tau;
    ball(
      land,
      choose(["#d8c2b6", "#c9b1ad"]),
      sx + 0.6 * cos(a),
      0.1,
      sz + 0.6 * sin(a),
      0.2,
      rand(0.13, 0.2),
      0.19,
      a,
    );
  }
  const spring = new T.Mesh(
    new T.CircleGeometry(0.56, 14),
    new T.MeshBasicMaterial({ color: "#49d2cf" }),
  );
  spring.rotation.x = -Math.PI / 2;
  spring.position.set(sx, 0.16, sz);
  scene.add(spring);
  solid(sx, sz, 0.45);

  ball(land, choose(rocks), cave.x + 2.8, 2.2, cave.z - 0.5, 0.62, 0.5, 0.6);

  // The roof lifts away when he goes in, so we can see him.
  const over = group(scene);
  for (const [x, y, z, w, h, d] of [
    [-1.7, 2.35, 0.55, 1.5, 0.85, 1.25],
    [0.1, 2.75, 0.75, 1.5, 0.8, 1.15],
    [1.75, 2.35, 0.55, 1.4, 0.85, 1.25],
    [-1.5, 2.9, -1.2, 1.75, 0.95, 1.5],
    [0.9, 3.05, -1.3, 1.85, 1.05, 1.6],
    [-0.2, 3.1, -2.6, 1.7, 1, 1.2],
  ])
    ball(over, choose(rocks), cave.x + x, y, cave.z + z, w, h, d, x * 2 + z);
  // Ivy and a tuft or two over the way in.
  for (let i = 0; i < 26; i++) {
    const x = rand(-2.1, 2.1),
      drop = rand() < 0.5 ? rand(0, 0.75) : 0;
    ball(
      over,
      choose(["#5f7a35", "#7d9440", "#4c6530"]),
      cave.x + x,
      2.75 - 0.13 * x * x - drop,
      cave.z + 1.75 - 0.08 * x * x + rand(-0.1, 0.1),
      rand(0.14, 0.3),
      rand(0.12, 0.2),
      0.15,
      i,
      true,
    );
  }
  const cover = new T.MeshStandardMaterial({
    vertexColors: true,
    flatShading: true,
    roughness: 1,
    side: T.DoubleSide,
    transparent: true,
  });
  bake(over, cover).renderOrder = 2;

  // Homer gives it a second way in, for the gods. Only light uses it now.
  const canvas = document.createElement("canvas");
  canvas.width = 4;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!,
    fade = ctx.createLinearGradient(0, 0, 0, 64);
  fade.addColorStop(0, "#fff");
  fade.addColorStop(1, "#fff0");
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 4, 64);
  const beam = new T.Mesh(
    new T.CylinderGeometry(0.3, 0.95, 3.2, 14, 1, true),
    new T.MeshBasicMaterial({
      color: "#fff0b8",
      map: new T.CanvasTexture(canvas),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
    }),
  );
  beam.position.set(cave.x + 0.1, 1.65, cave.z - 0.9);
  scene.add(beam);
  const glimmer = flame("#bfe6ff", 6, 1.2);
  glimmer.position.set(cave.x + 0.3, 1.9, cave.z + 0.3);

  const bees = Array.from({ length: 9 }, (_, i) => {
    const bee = new T.Mesh(
      new T.OctahedronGeometry(0.05),
      new T.MeshBasicMaterial({ color: i % 3 ? "#ffbf2e" : "#5a3413" }),
    );
    bee.scale.z = 1.6;
    scene.add(bee);
    // In at the mouth, round the jars and out to the flowers again.
    return (t: number, within: boolean) => {
      // Behind the stone, nobody sees them.
      bee.visible = !within;
      const a = t * (0.5 + 0.05 * i) + i * 2.1,
        u = 0.5 + 0.5 * sin(a);
      bee.position.set(
        cave.x - 1.7 + u * 1.5 + 0.35 * sin(t * 3.1 + i * 5),
        0.95 + 0.35 * sin(t * 2.3 + i) + 0.3 * u,
        cave.z + 0.2 + u * 2.9 + 0.25 * cos(t * 3.7 + i),
      );
      bee.rotation.y = a * 3;
    };
  });

  const stone = group(scene, cork.open.x, 0.9, cork.open.z);
  ball(stone, "#e3b48f", 0, 0, 0, 1.3, 1.22, 0.8);
  bake(stone);
  const block = movable(cork.open.x, cork.open.z, 0.8);
  let shut = 0,
    sealed = false;
  return {
    /** Already shut, on coming back to a kept story. */
    seal(at = 0) {
      if (sealed) return;
      sealed = true;
      shut = at;
      block(cork.shut.x, cork.shut.z, 1.6);
    },
    update(t: number, dt: number, inside: boolean) {
      const to = inside ? 0 : 1;
      cover.opacity += (to - cover.opacity) * (1 - Math.exp(-dt * 6));
      cover.depthWrite = cover.opacity > 0.9;
      (beam.material as T.MeshBasicMaterial).opacity =
        (1 - cover.opacity) * (0.3 + 0.04 * sin(t * 1.1));
      glimmer.intensity = (1 - cover.opacity) * 9;
      for (const bee of bees) bee(t, shut > 0.6);
      if (sealed) shut = Math.min(1, shut + dt * 0.75);
      const e = shut * shut * (3 - 2 * shut);
      stone.position.x = cork.open.x + (cork.shut.x - cork.open.x) * e;
      stone.position.z = cork.open.z + (cork.shut.z - cork.open.z) * e;
      stone.children[0].rotation.z = -(cork.shut.x - cork.open.x) * e * 0.9;
      // It stands half sunk in the sand beside the way in, and comes up out of it
      // as it rolls, as wide and as high as the mouth it has to fill.
      stone.scale.set(1 + 0.58 * e, 1 + 0.5 * e, 1 + 0.2 * e);
      stone.position.y = 0.9 + 0.55 * e;
      spring.visible = shut < 0.9;
    },
  };
}

// It leans out over the water, older than his father.
function greatOlive() {
  const counts = [land, plants].map((l) => l.children.length);
  silverOlive(olivePlace.x, 0, olivePlace.z, 1.95);
  [land, plants].forEach((l, i) => {
    for (const part of l.children.slice(counts[i])) {
      part.rotation.order = "ZYX";
      part.rotation.z = 0.2;
    }
  });
  // Roots showing where the sand has blown away.
  for (let i = 0; i < 7; i++) {
    const a = 0.4 + i * 0.85;
    stick(
      land,
      i % 2 ? "#734732" : "#855035",
      [olivePlace.x + 0.5 * cos(a), 0.3, olivePlace.z + 0.5 * sin(a)],
      [olivePlace.x + 1.55 * cos(a), -0.05, olivePlace.z + 1.4 * sin(a)],
      0.2,
      0.06,
      5,
    );
  }
}

// The rug and the sheet the Phaeacians laid him down on, still asleep.
function bedding() {
  const g = group(land, start.x - 0.3, 0.05, start.z + 0.85, 0.35);
  box(g, "#7a2c56", 0, 0.03, 0, 2.1, 0.06, 1.05);
  for (const s of [-1, 1]) {
    box(g, "#f0b546", s * 0.9, 0.065, 0, 0.09, 0.02, 1.05);
    box(g, "#2b8a8a", s * 0.74, 0.065, 0, 0.07, 0.02, 1.05);
  }
  for (const [x, z, w, d, a] of [
    [0.25, 0.05, 0.75, 0.36, 0.3],
    [0.6, -0.22, 0.4, 0.26, 1],
    [-0.2, 0.22, 0.44, 0.22, -0.5],
  ])
    ball(g, "#fff4de", x, 0.09, z, w, 0.09, d, a);
  ball(g, "#fff9ea", -0.72, 0.12, 0, 0.26, 0.11, 0.36);
}

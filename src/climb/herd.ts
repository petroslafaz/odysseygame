import * as T from "three";
import {
  bake,
  ball,
  cyl,
  randomSequence,
  scene,
  shade,
  sin,
  tau,
} from "../world/art";
import { ground, type Spot } from "./land";

// Eumaeus's pigs, drawn together. Homer gives him six hundred sows and three
// hundred and sixty boars. There are enough here to fill the eye.
function body(hide: string, saddle?: string) {
  const g = new T.Group();
  ball(g, hide, 0, 0.494, 0, 0.384, 0.379, 0.62);
  for (const s of [-1, 1]) {
    for (const b of [-1, 1])
      cyl(g, hide, s * 0.186, 0.17, b * 0.31, 0.103, 0.078, 0.31, 6);
    ball(g, "#30202b", 0.137 * s, 0.46, 0.755, 0.034);
    cyl(g, "#c9564d", s * 0.2, 0.66, 0.5, 0.012, 0.119, 0.234, 4).rotation.z =
      -0.42 * s;
  }
  ball(g, hide, 0, 0.42, 0.51, 0.312, 0.29, 0.283);
  ball(g, "#ffac94", 0, 0.36, 0.81, 0.153, 0.106, 0.075);
  if (saddle) {
    // A boar: dark along the back, with tusks.
    ball(g, saddle, 0, 0.66, -0.04, 0.27, 0.25, 0.57);
    for (const s of [-1, 1])
      cyl(g, "#fff3d6", s * 0.15, 0.4, 0.8, 0.008, 0.035, 0.17, 5);
  }
  return bake(g);
}
export type Pig = {
  x: number;
  z: number;
  size: number;
  /** Pushed aside when he walks among them. */
  shy: boolean;
};
export function herd(pigs: Pig[], hide: string, saddle?: string) {
  const { geometry, material } = body(hide, saddle);
  const mesh = new T.InstancedMesh(geometry, material, pigs.length),
    patch = shade(0, -9, 0, 1, 1, 0.52),
    shadows = new T.InstancedMesh(patch.geometry, patch.material, pigs.length);
  scene.remove(patch);
  mesh.frustumCulled = shadows.frustumCulled = false;
  mesh.receiveShadow = true;
  scene.add(shadows, mesh);
  const rand = randomSequence(pigs.length * 7 + 3);
  const each = pigs.map((p) => ({
    ...p,
    pace: rand(0.16, 0.5),
    phase: rand(0, tau),
    roam: p.shy ? 0.55 : 0.12,
    dx: 0,
    dz: 0,
    turn: rand(0, tau),
  }));
  const at = new T.Object3D(),
    flat = new T.Object3D();
  flat.rotation.x = -Math.PI / 2;
  return (t: number, dt: number, him: Spot) => {
    // Pigs nobody can see are left where they stand.
    each.forEach((p, i) => {
      if (t > 0.2 && Math.abs(p.z - him.z) > 26) return;
      const a = t * p.pace + p.phase,
        away = { x: p.x + p.dx - him.x, z: p.z + p.dz - him.z },
        d = Math.hypot(away.x, away.z) || 1,
        scared = p.shy && d < 1.9;
      if (scared) {
        p.dx += (away.x / d) * dt * 3.4;
        p.dz += (away.z / d) * dt * 3.4;
        const to = Math.atan2(away.x, away.z) - p.turn;
        p.turn += Math.atan2(sin(to), Math.cos(to)) * Math.min(1, dt * 9);
      } else {
        p.dx *= 1 - Math.min(1, dt * 0.25);
        p.dz *= 1 - Math.min(1, dt * 0.25);
        p.turn += dt * p.pace * 0.5 * sin(a * 0.7);
      }
      const x = p.x + p.dx + p.roam * sin(a),
        z = p.z + p.dz + p.roam * Math.cos(a * 0.8),
        y = ground(x, z);
      at.position.set(x, y + (scared ? 0.07 * Math.abs(sin(t * 17)) : 0), z);
      // Snout down, rooting.
      at.rotation.set(scared ? 0 : 0.1 + 0.09 * sin(a * 6), p.turn, 0);
      at.scale.setScalar(p.size);
      at.updateMatrix();
      mesh.setMatrixAt(i, at.matrix);
      flat.position.set(x, y + 0.05, z);
      flat.scale.set(p.size * 0.6, p.size * 0.6, 1);
      flat.updateMatrix();
      shadows.setMatrixAt(i, flat.matrix);
    });
    mesh.instanceMatrix.needsUpdate = shadows.instanceMatrix.needsUpdate = true;
  };
}
/** One fat boar, on his own feet. */
export function boar() {
  const mesh = body("#b9785a", "#4d2f2c");
  const shadow = shade(0, 0, 0, 0.8, 0.8, 0.52);
  mesh.scale.setScalar(1.18);
  scene.add(mesh);
  return { mesh, shadow };
}

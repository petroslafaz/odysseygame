import * as T from "three";
import { scene, group, ball, bake, shade, stick, sin } from "../world/art";
import { top } from "../world/island";

/** Argos, lying on his heap with his head down. The old game's hound, now with a place to lie. */
export function oldHound(
  at = { x: 35.7, y: top, z: -45.9, turn: -1.14, scale: 1 },
) {
  const bed = group(scene, at.x, at.y + 0.19, at.z, at.turn);
  bed.scale.setScalar(at.scale);
  const body = group(bed),
    neck = group(bed, 0, 0.33, 0.46),
    head = group(neck, 0, 0.05, 0.34),
    tail = group(bed, 0.04, 0.13, -0.64);
  const coat = "#b7743f",
    dark = "#64382a",
    pale = "#f0d3a3";
  ball(body, coat, 0, 0.29, -0.06, 0.38, 0.35, 0.88);
  ball(body, "#895135", -0.022, 0.398, -0.11, 0.357, 0.26, 0.77);
  ball(body, pale, 0, 0.28, 0.48, 0.335, 0.311, 0.42);
  const eyes: T.Group[] = [],
    ears: T.Group[] = [];
  for (const d of [-1, 1]) {
    stick(
      body,
      coat,
      [d * 0.19, 0.22, 0.42],
      [d * 0.226, 0.1, 1.11],
      0.124,
      0.078,
    );
    ball(body, pale, d * 0.224, 0.084, 1.14, 0.097, 0.087, 0.164);
    ball(body, coat, d * 0.289, 0.166, -0.41, 0.186, 0.161, 0.35);
    ball(body, pale, d * 0.328, 0.1, -0.14, 0.122, 0.088, 0.173);
  }
  stick(neck, coat, [0, -0.03, 0], [0, 0.085, 0.315], 0.25, 0.278);
  // The neck pivots independently. The feet never move.
  neck.remove(head);
  bake(neck, undefined, false);
  neck.add(head);
  ball(head, coat, 0, 0.095, 0.03, 0.357, 0.345, 0.34);
  ball(head, pale, 0, 0.084, 0.304, 0.139, 0.277, 0.096);
  ball(head, pale, 0, -0.015, 0.39, 0.211, 0.16, 0.24);
  ball(head, "#30232a", 0, 0.046, 0.587, 0.128, 0.075, 0.081);
  for (let s of [-1, 1])
    ball(head, pale, s * 0.161, 0.238, 0.29, 0.102, 0.041, 0.051);
  bake(head, undefined, false);
  for (let s of [-1, 1]) {
    const eye = group(head, s * 0.168, 0.153, 0.316);
    ball(eye, "#221c27", 0, 0, 0, 0.06, 0.067, 0.046);
    ball(eye, "#fff4cf", -0.013, 0.028, 0.035, 0.017);
    bake(eye, undefined, false);
    eyes.push(eye);
    const ear = group(head, s * 0.282, 0.317, 0.004);
    ball(ear, dark, s * 0.068, -0.115, -0.052, 0.134, 0.258, 0.148).rotation.z =
      s * 0.36;
    bake(ear, undefined, false);
    ears.push(ear);
  }
  stick(tail, coat, [0, 0, 0], [0, 0.03, -0.54], 0.085, 0.068);
  stick(tail, pale, [0, 0.03, -0.54], [0.17, 0.06, -0.85], 0.074, 0.053);
  bake(tail, undefined, false);
  bake(body, undefined, false);
  shade(at.x, at.y + 0.16, at.z, 1.61 * at.scale, 0.76 * at.scale, 0.56);
  let raise = 0,
    alert = 0;
  return (t: number, dt: number, line: number, done: boolean) => {
    const awake = !done && line >= 0 && line < 5;
    const ease = 1 - Math.exp(-dt * 3.45);
    raise += (Number(awake) - raise) * ease;
    alert += (Number(awake && line < 2) - alert) * ease;
    neck.rotation.x = 0.32 - 1.29 * raise;
    head.rotation.x = 0.12 - 0.39 * neck.rotation.x;
    neck.position.y = 0.31 + 0.125 * raise;
    body.scale.y = 1 + (done || line === 5 ? 0 : 0.033 * sin(2.72 * t));
    for (const eye of eyes) eye.scale.y = 0.04 + 0.96 * raise;
    ears.forEach(
      (ear, i) => (ear.rotation.z = (i ? 1 : -1) * (0.22 + alert * 1.99)),
    );
    tail.rotation.y =
      !done && line >= 2 && line <= 4 ? 0.38 * sin(t * 6) * raise : 0;
  };
}

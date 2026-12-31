import { group, ball, stick, bake, shade, scene, sin, cos } from "../world/art";
import { top } from "../world/island";
import { dist } from "../world/navigation";
import type { Vector3 } from "three";
import type { Stage } from "../story/story";
const kennels = [
  [9.97, -5.5],
  [6.42, -3.07],
  [8.6, -6.16],
  [10.93, -4.72],
];
export function dog(i: number) {
  // Lean and long in the leg, with a small head, a long muzzle and ears that
  // stand up. Seen from above on a phone, that outline is all there is of them.
  const root = group(scene),
    trunk = group(root),
    head = group(trunk, 0, 1.08, 0.72),
    tail = group(trunk, 0, 0.98, -0.68);
  const chest = group(trunk),
    skull = group(head),
    legs: (typeof root)[] = [],
    ears: (typeof root)[] = [];
  const coat = ["#3d2a27", "#262027", "#55342a", "#4a4148"][i],
    back = ["#241a1e", "#17141b", "#35211f", "#2c272f"][i],
    tan = ["#a5673a", "#9c6240", "#b0754a", "#8d7a70"][i];
  ball(chest, coat, 0, 0.84, 0.24, 0.27, 0.35, 0.42);
  ball(chest, coat, 0, 0.9, -0.34, 0.2, 0.22, 0.44);
  ball(chest, back, 0, 1.03, -0.05, 0.19, 0.17, 0.62);
  ball(chest, tan, 0, 0.76, 0.55, 0.15, 0.2, 0.13);
  stick(chest, coat, [0, 0.92, 0.36], [0, 1.12, 0.76], 0.23, 0.17);
  // The hair up along the neck and shoulders.
  for (let k = 0; k < 6; k++)
    stick(
      chest,
      back,
      [0, 1.1 - k * 0.012, 0.52 - k * 0.15],
      [0, 1.29 - k * 0.025, 0.34 - k * 0.15],
      0.13,
      0.012,
      4,
    );
  ball(skull, coat, 0, 0.06, 0.05, 0.19, 0.17, 0.23);
  stick(skull, tan, [0, 0.03, 0.16], [0, -0.03, 0.56], 0.125, 0.075);
  stick(skull, back, [0, 0.11, 0.14], [0, 0.03, 0.58], 0.075, 0.05);
  ball(skull, "#120e14", 0, 0, 0.6, 0.065);
  for (const s of [-1, 1]) {
    ball(skull, "#ffc552", s * 0.125, 0.11, 0.2, 0.035);
    const ear = group(head, s * 0.115, 0.17, -0.03);
    stick(ear, back, [0, 0, 0], [s * 0.05, 0.3, -0.03], 0.095, 0.01, 4);
    bake(ear, undefined, false);
    ears.push(ear);
    for (const end of [-1, 1]) {
      const leg = group(root, s * 0.16, 0.76, end > 0 ? 0.34 : -0.52);
      stick(leg, coat, [0, 0.06, 0], [0, -0.38, 0], end > 0 ? 0.1 : 0.13, 0.06);
      stick(leg, tan, [0, -0.36, 0], [0, -0.7, 0], 0.058, 0.052);
      ball(leg, tan, 0, -0.71, 0.05, 0.075, 0.055, 0.12);
      bake(leg, undefined, false);
      legs.push(leg);
    }
  }
  stick(tail, back, [0, 0, 0], [0, 0.06, -0.6], 0.07, 0.025);
  for (const part of [tail, skull, chest]) bake(part, undefined, false);
  const shadow = shade(0, 0, 0, 0.82, 0.9, 0.51);
  const spot = root.position;
  root.scale.setScalar(0.96 + i * 0.04);
  const [homeX, homeZ] = kennels[i];
  // How far it has gone from standing about to holding someone, 0 to 1.
  let threat = 0;
  function reset() {
    threat = 0;
    spot.set(homeX, top, homeZ);
  }
  reset();
  function update(
    t: number,
    dt: number,
    stage: Stage,
    rush: boolean,
    hero: Vector3,
    son: Vector3,
    /** Where they back off to when a god comes, and where she stands. */
    refuge = { x: 6, z: -6.35 },
    god = { x: 3.86, z: -5.44 },
  ) {
    const welcome = stage === "welcome",
      fear = stage === "visit",
      // Two on each side of him, so that he doesn't hide them.
      angle = [-0.05, -0.95, 2.45, 3.3][i],
      // One after another they come at him, and fall back.
      lunge = 0.5 * Math.max(0, sin(2.3 * t + i * 2.2)) ** 6;
    let x = homeX,
      z = homeZ;
    if (rush) {
      x = hero.x + (2.3 - lunge) * cos(angle);
      z = hero.z + (2.2 - lunge) * sin(angle);
    } else if (welcome) {
      x = son.x + 1.9 * cos(i * 1.5 + 0.25);
      z = son.z + 1.75 * sin(i * 1.5 + 0.25);
    } else if (fear) {
      x = refuge.x + i * 1.3;
      z = refuge.z + (i % 2) * 0.27;
    }
    const distance = dist(spot, { x, z });
    const speed = Math.min(
      1,
      (dt * (rush ? 9 : 4.85)) / Math.max(distance, 0.001),
    );
    threat += (Number(rush) - threat) * (1 - Math.exp(-dt * 6));
    // Once they are round him they never turn their backs to fall back.
    const look =
      distance > (rush ? 0.8 : 0.25)
        ? { x, z }
        : welcome
          ? son
          : rush
            ? hero
            : fear
              ? god
              : { x: 5, z: -4 };
    root.rotation.y = Math.atan2(look.x - spot.x, look.z - spot.z);
    spot.x += (x - spot.x) * speed;
    spot.z += (z - spot.z) * speed;
    const moving = distance > 0.05,
      stride = moving ? sin(19 * t + i) : 0;
    trunk.position.y = fear
      ? -0.34
      : 0.1 * Math.abs(stride) + 0.014 * sin(4 * t + i) - 0.07 * threat;
    trunk.rotation.x = fear ? 0 : 0.1 * threat;
    // Held low and pushed forward. It jerks up with each bark.
    head.position.y = 1.08 - 0.13 * threat;
    head.position.z = 0.72 + 0.12 * threat;
    head.rotation.x = fear
      ? 0.53
      : 0.09 * sin(2 * t + i) * (1 - threat) +
        threat * (0.12 - 0.42 * Math.max(0, sin(8.5 * t + i * 1.9)) ** 4);
    head.rotation.z = welcome ? 0.19 * sin(6 * t + i) : 0;
    tail.rotation.y = sin(t * (welcome ? 19 : 4) + i) * (welcome ? 1.2 : 0.29);
    tail.rotation.x = fear ? -1 : 0;
    ears.forEach(
      (ear) =>
        (ear.rotation.x =
          stride * 0.12 - 0.75 * (fear || welcome ? 1 : threat)),
    );
    legs.forEach(
      (leg, j) =>
        (leg.rotation.x = fear
          ? 1
          : stride * (j === 0 || j === 3 ? 0.72 : -0.72)),
    );
    shadow.position.copy(spot);
    shadow.position.y += 0.03;
  }
  return {
    reset,
    update,
    /** For a hound that is not one of the four: Argos lies down in his own way. */
    parts: { root, trunk, head, tail, ears, legs, shadow },
  };
}
export const hounds = () => kennels.map((_, i) => dog(i));

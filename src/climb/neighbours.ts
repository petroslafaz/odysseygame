import { human } from "../people/actors";
import { bake, ball, clamp, cyl, group, scene, sin, cos } from "../world/art";
import { rocks } from "../world/island";
import { goatPath, ground, solid, type Spot } from "./land";

// A woman at the well and a boy with goats. Both are invented. They have their
// own day to get on with, and what they do when he comes by depends on the
// face he chose on the beach. A beggar is somebody to be kind to. A man who
// looks like a lord is one more of the men who are eating the island bare.
const turnTo = (from: number, to: number, k: number) => {
  const a = to - from;
  return from + Math.atan2(sin(a), cos(a)) * Math.min(1, k);
};
const facing = (a: Spot, b: Spot) => Math.atan2(b.x - a.x, b.z - a.z);
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);

export function neighbours() {
  // ───────── The woman
  const woman = human("maid"),
    wellSide = { x: 21.15, z: -4.2 },
    her = { ...wellSide };
  solid(wellSide.x, wellSide.z, 0.45);
  const bowl = group(woman.root, 0.12, 1.12, 0.72);
  cyl(bowl, "#c8662f", 0, 0, 0, 0.21, 0.1, 0.14);
  cyl(bowl, "#4fd0d2", 0, 0.065, 0, 0.17, 0.17, 0.02);
  bake(bowl, undefined, false);
  let offered = 0,
    bowed = 0;

  // ───────── The boy
  const boy = human("hand"),
    seat = { x: -4.7, z: -20.9 },
    his = { ...seat };
  boy.root.scale.multiplyScalar(0.72);
  const y = ground(seat.x - 0.8, seat.z - 0.3);
  const rock = group(scene);
  ball(rock, rocks[1], seat.x - 0.8, y + 0.12, seat.z - 0.3, 0.55, 0.42, 0.5);
  bake(rock);
  solid(seat.x - 0.8, seat.z - 0.3, 0.5);
  // The way he runs: onto the goat path, over the ledge and into the yard.
  const long = goatPath.getLength(),
    hiding = { x: 14.3, z: -49.6 };
  let from = 0;
  for (let s = 0, best = Infinity; s < long; s += 0.5) {
    const d = far(goatPath.getPointAt(s / long), seat);
    if (d < best) [best, from] = [d, s];
  }
  let ran = -1;

  for (const { root } of [woman, boy])
    root.traverse((part) => (part.castShadow = false));

  return {
    woman: woman.root.position,
    boy: boy.root.position,
    boySeen: () => boy.root.visible,
    /** By the next day he is back with what is left of his goats. */
    boyGone: () => (boy.root.visible = false),
    /** How far the boy has got, for the check. */
    boyAt: () => ({ ...his }),
    update(
      t: number,
      dt: number,
      him: Spot,
      disguised: boolean,
      /** The boy has shouted at a lord, and how long ago he did. */
      frightened: false | number,
      speaker: string,
    ) {
      const near = far(him, her) < 6.6,
        kind = near && disguised,
        wary = near && !disguised;
      offered += (Number(kind) - offered) * Math.min(1, dt * 5);
      bowed += (Number(wary) - bowed) * Math.min(1, dt * 4);
      // She draws back round the well from a lord.
      her.x = wellSide.x + 0.5 * bowed;
      her.z = wellSide.z + 0.75 * bowed;
      woman.root.position.set(her.x, ground(her.x, her.z), her.z);
      woman.root.rotation.y = turnTo(
        woman.root.rotation.y,
        near ? facing(her, him) : -1.9,
        dt * 3,
      );
      woman.pose(t, 0, dt, speaker === "Woman at the well" && !kind);
      // Otherwise she leans to the rope, hand over hand.
      woman.root.rotation.x = near ? 0 : 0.09 + 0.09 * sin(t * 2.2);
      woman.head.rotation.x += 0.5 * bowed;
      woman.root.rotation.x += 0.16 * bowed;
      woman.right.rotation.x -= 1.15 * offered;
      woman.arm.rotation.x -= 1.15 * offered;
      bowl.visible = offered > 0.4;

      let gone = 0;
      if (frightened !== false && frightened > 1.1) {
        if (ran < 0) ran = frightened > 60 ? Infinity : 0;
        const before = { ...his };
        ran += dt * 5.6;
        const s = from + ran;
        if (s < long - 1) {
          const p = goatPath.getPointAt(clamp(s / long));
          // He is quick to reach the path, then keeps to it.
          const k = Math.min(1, dt * 6),
            // Wide of the lord while he is still beside him.
            wide = 0.9 * Math.exp(-ran / 4);
          his.x += (p.x - wide - his.x) * k;
          his.z += (p.z - his.z) * k;
        } else {
          const left = far(his, hiding),
            k = left ? Math.min(1, (dt * 5) / left) : 0;
          if (ran === Infinity) Object.assign(his, hiding);
          his.x += (hiding.x - his.x) * k;
          his.z += (hiding.z - his.z) * k;
        }
        gone = far(before, his);
        boy.root.rotation.y = turnTo(
          boy.root.rotation.y,
          gone > 0.005 ? facing(before, his) : facing(his, him),
          dt * 9,
        );
      } else {
        const close = far(him, seat) < 5.4;
        // He backs off behind his rock.
        const back = close && !disguised ? 1 : 0;
        his.x += (seat.x - 0.5 * back - his.x) * Math.min(1, dt * 4);
        his.z += (seat.z + 0.7 * back - his.z) * Math.min(1, dt * 4);
        boy.root.rotation.y = turnTo(
          boy.root.rotation.y,
          close ? facing(his, him) : 0.5 + 0.7 * sin(t * 0.23),
          dt * 4,
        );
      }
      boy.root.position.set(his.x, ground(his.x, his.z), his.z);
      boy.pose(
        t + 3,
        gone,
        dt,
        speaker === "Goat boy" && !disguised,
        // A wave for the old man.
        disguised && far(him, seat) < 5.4 && far(him, seat) > 1,
      );
    },
  };
}

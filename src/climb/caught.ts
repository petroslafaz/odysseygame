import { Vector3 } from "three";
import { human } from "../people/actors";
import { bake, group, stick } from "../world/art";
import { dressed, walker } from "./farmday";
import { free, ground, townRoad, type Spot } from "./land";

// The men who come for Odysseus when he goes to town in his own face (issue #179).
// Melanthius has told them, so they stand across the road before the town gate. If
// he turns back they come down the road after him. Nobody is there otherwise.
// climb.ink has the words. All of it is invented.
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
const long = townRoad.getLength(),
  /** The middle of their line, this far down the road from the gate. */
  LINE = 6.4,
  /** How far behind him they come into being, off the page. */
  BEHIND = 21,
  PACE = 6;

export function hisEnemies() {
  // Where each stands: across the road, and how far ahead of the line.
  const men = (
    [
      ["antinous", 0, 0.5],
      ["goatherd", -1.35, 0.1],
      ["guest", 1.4, 0],
      ["guest", 2.7, -0.5],
      ["guest", -2.7, -0.6],
    ] as const
  ).map(([role, aside, ahead], i) => {
    const who = human(role);
    who.root.traverse((part) => (part.castShadow = false));
    who.root.visible = false;
    if (role === "guest") {
      if (i === 3) dressed(who, "#97589c", "#4286ae");
      // Taller than he is, so that it can be seen what they came for.
      const spear = group(who.root, 0.56, 0, 0.3);
      stick(spear, "#8a4f2e", [0, 0, 0], [0, 2.5, 0], 0.045);
      stick(spear, "#e8edf0", [0, 2.45, 0], [0, 2.95, 0], 0.11, 0.01);
      bake(spear, undefined, false);
    }
    return { who, aside, ahead, goes: walker(who) };
  });
  const [chief, goatherd] = men.map(({ who }) => who.root.position);
  let on = false,
    hunting = false;
  /** Lines them up at this point of the road, facing down it. */
  function lineUp(s: number) {
    const at = townRoad.getPointAt(s / long),
      up = townRoad.getPointAt(Math.min(1, (s + 1) / long)),
      d = far(at, up) || 1,
      x = (at.x - up.x) / d,
      z = (at.z - up.z) / d;
    for (const { who, aside, ahead } of men) {
      const p = free({
        x: at.x + x * ahead - z * aside,
        z: at.z + z * ahead + x * aside,
      });
      who.root.position.set(p.x, ground(p.x, p.z), p.z);
      who.root.rotation.y = Math.atan2(x, z);
    }
  }
  return {
    antinous: chief as Vector3,
    melanthius: goatherd as Vector3,
    here: () => on,
    hunting: () => hunting,
    /** He is close enough for them to speak. */
    meet: (him: Spot) => on && far(chief, him) < (hunting ? 3.2 : 5),
    /** He has turned back, so they come after him. */
    hunt(him: Spot) {
      if (hunting) return;
      hunting = on = true;
      let near = 0;
      for (let s = 0, best = Infinity; s < long; s += 0.5) {
        const d = far(townRoad.getPointAt(s / long), him);
        if (d < best) [best, near] = [d, s];
      }
      lineUp(Math.min(long - LINE, near + BEHIND));
    },
    update(
      t: number,
      dt: number,
      him: Spot,
      /** The goatherd has seen his face, and gone to tell them. */
      told: boolean,
      speaker: string,
      talking: boolean,
    ) {
      if (told && !on) {
        on = true;
        lineUp(long - LINE);
      }
      for (const { who, aside, ahead, goes } of men) {
        who.root.visible = on;
        if (!on) continue;
        const p = who.root.position,
          // Round the man they are after, not on top of him.
          run = hunting && !talking && far(chief, him) > 2.4,
          d = far(p, him) || 1,
          x = (p.x - him.x) / d,
          z = (p.z - him.z) / d,
          gone = goes(
            run
              ? {
                  x: him.x + x * (2.2 - ahead) - z * aside * 0.6,
                  z: him.z + z * (2.2 - ahead) + x * aside * 0.6,
                }
              : { x: p.x, z: p.z },
            dt,
            him,
            PACE,
          );
        who.pose(
          t + aside,
          gone,
          dt,
          speaker === (who.root.name === "antinous" ? "Antinous" : "") ||
            (who.root.name === "goatherd" && speaker === "Melanthius"),
        );
      }
    },
  };
}

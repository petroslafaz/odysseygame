import { Vector3 } from "three";
import { human } from "../../people/actors";
import { bake, ball, cyl, group, scene, stick } from "../../world/art";
import { dressed, step, walker } from "../farmday";
import { recall, type Facts, type SceneName } from "../journey";
import { free, ground, townGate, townRoad, townSquare, type Spot } from "../land";
import { bakerAt } from "../upper";
import type { Ossa } from "./ossa";

// The morning after the farm on trial (issue #171): what the town has made of
// whatever Ossa brought it. climb.ink says what that is, in town_has(). Here the
// suitors' men are at the gate, or gone north, or walking behind him.

type Stage = {
  facts: Facts;
  him: Vector3;
  ossa: Ossa;
  begin: (name: SceneName, who?: Vector3, then?: () => void) => void;
  end: (after: number) => void;
  ending: () => boolean;
};
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
const posts = [
    { x: townGate.x + 1.9, z: townGate.z + 2.2 },
    { x: townGate.x - 1.7, z: townGate.z - 2.3 },
  ],
  above = { x: 23.4, z: -73 };
/** Where the morning begins: on the road, with the gate in sight. */
export const morningAt = (() => {
  const long = townRoad.getLength();
  let at = 0;
  for (let s = 0, best = Infinity; s < long; s += 0.5) {
    const d = far(townRoad.getPointAt(s / long), townGate);
    if (d < best) [best, at] = [d, s];
  }
  const { x, z } = townRoad.getPointAt(Math.max(0, at - 10) / long);
  return { x, z };
})();

export function newTown(stage: Stage) {
  const { facts, him, begin, ossa } = stage,
    l = ossa.person.root.position,
    here = () => facts.slept && facts.set_out,
    stands = free({ x: townSquare.x + 0.4, z: townSquare.z + 1.7 });
  const men = posts.map((post) => {
    const man = human("servant"),
      at = free(post),
      cap = group(man.head);
    dressed(man, "#702c52", "#54413a");
    dressed(man, "#a53b51", "#8a6a48");
    ball(cap, "#c9913d", 0, 0.24, -0.03, 0.5, 0.36, 0.48);
    cyl(cap, "#8f5a26", 0, 0.2, 0, 0.5, 0.51, 0.08, 14);
    bake(cap, undefined, false);
    man.root.traverse((part) => (part.castShadow = false));
    man.root.position.set(at.x, ground(at.x, at.z), at.z);
    man.root.visible = false;
    const spear = group(scene);
    stick(spear, "#7a4a2a", [0, 0, 0], [0, 2.7, 0], 0.045, 0.04);
    cyl(spear, "#e0d9c4", 0, 2.85, 0, 0.005, 0.085, 0.42, 6);
    bake(spear, undefined, false);
    spear.visible = false;
    return { man, at, spear, goes: walker(man) };
  });
  let has = "",
    placed = false;
  /** What they make of him decides whether anyone walks behind him. */
  const followed = () => ["home", "caught", "known", "odd"].includes(has);

  return {
    here,
    spearman: men[0].man.root.position,
    happens() {
      if (facts.saw_hall) {
        if (!stage.ending()) stage.end(1.5);
      } else if (!facts.at_town) {
        if (far(him, townGate) < 4.6) begin("yard_gate");
      } else if (!facts.met_baker) {
        if (far(him, l) < 3.6 || far(him, bakerAt) < 3.6) begin("yard_square");
      }
      else if (far(him, above) < 3.2) begin("yard_above", undefined, () => stage.end(2.2));
    },
    update(t: number, dt: number, speaker: string) {
      if (!here()) return;
      has ||= recall(facts)("town_has");
      if (!placed) {
        placed = true;
        l.set(stands.x, ground(stands.x, stands.z), stands.z);
        ossa.person.root.visible = ossa.pack.visible = true;
      }
      const close = far(l, him) < 9;
      ossa.person.pose(t + 1.7, step(ossa.person, l, dt, close ? him : bakerAt), dt, speaker === "Ossa");
      ossa.person.root.rotation.z = 0;
      men.forEach(({ man, at, spear, goes }, i) => {
        const p = man.root.position,
          away = has === "landed",
          near = far(p, him) < 9;
        man.root.visible = !away;
        spear.visible = true;
        if (away) {
          // Left where they stood, against the wall.
          const x = townGate.x + 1.15,
            z = townGate.z + 2.7 + i * 0.6;
          spear.position.set(x, ground(x, z), z);
          spear.rotation.set(0, 0, 0.2 + i * 0.05);
          return;
        }
        const after = !i && facts.at_town && followed() && speaker !== "Spearman",
          gone =
            after && far(p, him) > 4.2
              ? goes(him, dt, him, far(p, him) > 7 ? 4 : 2.9)
              : step(man, p, dt, near ? him : { x: p.x + 6, z: p.z + 2 });
        man.pose(t + i * 2, gone, dt, speaker === "Spearman" && !i);
        // Doubled over, with laughing.
        man.root.rotation.x = has === "mocked" && near ? 0.34 + 0.05 * Math.sin(t * 9 + i) : 0;
        const a = man.root.rotation.y;
        spear.position.set(p.x + 0.5 * Math.cos(a) + 0.2 * Math.sin(a), p.y, p.z - 0.5 * Math.sin(a) + 0.2 * Math.cos(a));
        spear.rotation.set(0, 0, 0);
      });
    },
    state: () => ({ has, men: men.map(({ man: { root } }) => ({ x: root.position.x, z: root.position.z, visible: root.visible })) }),
  };
}

import { Vector3 } from "three";
import { human } from "../../people/actors";
import { bake, ball, cyl, group, scene, stick } from "../../world/art";
import { dressed, step, walker } from "../farmday";
import { looksOld, recall, type Facts, type SceneName } from "../journey";
import { free, ground, townGate, townRoad, townSquare, type Spot } from "../land";
import type { Shot } from "../camera";
import { bakerAt } from "../upper";
import type { Ossa } from "./ossa";

// The morning after the farm on trial (issue #171): what the town has made of
// whatever Ossa brought it. climb.ink says what that is, in town_has(). Here the
// suitors' men are at the gate, or gone north, or walking behind him, or looking
// for a lord.

type Stage = {
  facts: Facts;
  him: Vector3;
  ossa: Ossa;
  /** Telemachus, if he knows whom he is waiting for. */
  son: ReturnType<typeof human>;
  stop: () => void;
  playing: () => SceneName | undefined;
  begin: (name: SceneName, who?: Vector3, then?: () => void) => void;
};
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
const posts = [
    { x: townGate.x + 1.9, z: townGate.z + 2.2 },
    { x: townGate.x - 1.7, z: townGate.z - 2.3 },
  ],
  /** Out of the middle of the road, once he has let him by. */
  letsBy = { x: townGate.x + 0.7, z: townGate.z + 3.3 },
  above = { x: 23.4, z: -73 };
export function newTown(stage: Stage) {
  const { facts, him, begin, ossa } = stage,
    l = ossa.person.root.position,
    here = () =>
      facts.trial && facts.set_out && !!facts.story && looksOld(facts),
    /** She was off before it was light. By day she may still be at the farm. */
    herself = () =>
      facts.slept || facts.ossa_at === "town" || facts.ossa_at === "leaving",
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
  const aside = free(letsBy);
  let has = "",
    placed = false;
  /** What they make of him decides whether anyone walks behind him. The man who
   * saw the prince lose his temper has gone up to say so. */
  const followed = () =>
    facts.let_in !== "son" &&
    (["friend", "followed"].includes(facts.let_in) || has === "watched");
  const son = stage.son.root.position,
    waits = free({ x: townGate.x + 3.8, z: townGate.z + 0.4 }),
    asking = {
      yard_gate() {
        stage.stop();
        begin("yard_gate", men[0].man.root.position);
      },
    };
  let sonStands = false;

  return {
    here,
    asking,
    spearman: men[0].man.root.position,
    /** Whether something of hers has just begun. The rest of the town is as ever. */
    happens() {
      if (!here()) return false;
      if (!facts.at_town) {
        if (
          far(him, townGate) > 4.6 &&
          !(him.x < townGate.x + 1.2 && Math.abs(him.z - townGate.z) < 6)
        )
          return false;
        asking.yard_gate();
      } else if (
        !facts.met_baker &&
        ((herself() && far(him, l) < 3.6) || far(him, bakerAt) < 3.6)
      )
        begin("yard_square");
      else if (!facts.saw_hall && far(him, above) < 3.2) begin("yard_above");
      else return false;
      return true;
    },
    update(t: number, dt: number, speaker: string) {
      if (!here()) {
        // He has turned back, and she is where she was.
        if (placed) for (const { man, spear } of men) man.root.visible = spear.visible = false;
        placed = false;
        has = "";
        return;
      }
      has ||= recall(facts)("town_has");
      if (!placed && herself()) {
        placed = true;
        l.set(stands.x, ground(stands.x, stands.z), stands.z);
        ossa.person.root.visible = ossa.pack.visible = true;
      }
      const close = far(l, him) < 9;
      if (herself()) ossa.person.pose(t + 1.7, step(ossa.person, l, dt, close ? him : bakerAt), dt, speaker === "Ossa");
      ossa.person.root.rotation.z = 0;
      // He goes up ahead of his father, and is in the hall before him.
      stage.son.root.visible = facts.son === "known" && !facts.saw_hall;
      if (facts.son === "known" && !facts.saw_hall) {
        if (!sonStands) {
          sonStands = true;
          son.set(waits.x, ground(waits.x, waits.z), waits.z);
        }
        // He looks at his father only while he is standing up for him.
        const shouts = speaker === "Telemachus" || facts.let_in === "son";
        stage.son.pose(t, step(stage.son, son, dt, shouts ? him : { x: son.x + 5, z: son.z + 4 }), dt, speaker === "Telemachus");
      }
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
        // He walks behind him as far as the stable doors.
        if (!i && facts.in_court) p.set(at.x, ground(at.x, at.z), at.z);
        // Once he has let him by he gets out of the road, and may come after him.
        const by = !i && !!facts.let_in && speaker !== "Spearman" && !facts.in_court,
          behind = by && followed() && far(p, him) > 4.2,
          gone = behind
            ? goes(him, dt, him, far(p, him) > 7 ? 4 : 2.9)
            : by && far(p, at) < 1
              ? goes(aside, dt, him, 2.9)
              : step(man, p, dt, near ? him : { x: p.x + 6, z: p.z + 2 });
        man.pose(t + i * 2, gone, dt, speaker === "Spearman" && !i);
        const a = man.root.rotation.y;
        spear.position.set(p.x + 0.5 * Math.cos(a) + 0.2 * Math.sin(a), p.y, p.z - 0.5 * Math.sin(a) + 0.2 * Math.cos(a));
        spear.rotation.set(0, 0, 0);
      });
    },
    /** His son by the wall, while they talk at the gate. */
    shots(): Shot[] {
      if (!here() || facts.son !== "known" || stage.playing() !== "yard_gate") return [];
      return [{ at: { x: son.x, z: son.z }, share: 0.4 }];
    },
    state: () => ({ has, men: men.map(({ man: { root } }) => ({ x: root.position.x, z: root.position.z, visible: root.visible })) }),
  };
}

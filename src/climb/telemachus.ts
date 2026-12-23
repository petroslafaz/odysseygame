import * as T from "three";
import { human } from "../people/actors";
import { homecoming } from "../story/return";
import { clamp, scene, sin } from "../world/art";
import { across, besideFire, lay, step, walker, type Sent } from "./farmday";
import type { Facts, SceneName } from "./journey";
import { gate, ground, road, shipAt, type Spot } from "./land";

// Telemachus comes home (issue #60). His ship passes the suitors in the dark
// and puts him ashore in the bay. He walks up the same road his father did.
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
const ease = (u: number) => 1 - (1 - clamp(u)) ** 3;

/** Where Athena stands: inside the gate, for those who can see her. */
export const doorway = { x: 19.6, z: -43.6 };
const landing = { x: 0.1, z: 4.3 },
  /** Where he stops for the dogs and for Eumaeus. */
  met = { x: 18.3, z: -45.2 },
  /** Across the fire, or further off if he has reason to doubt his guest. */
  apart = { x: 22.6, z: -49.4 },
  /** Round the bend of the road, out of sight of the yard. */
  town = { x: 12.4, z: -28 };

/** The crossing. Two views: past the headland, and into the bay. */
function crossing() {
  const before = scene.children.length;
  homecoming();
  const [ship, shadow] = scene.children.slice(before);
  const [, sail, figure, arm] = ship.children;
  ship.visible = shadow.visible = false;
  // The men lying in wait have a lamp. He hasn't.
  const lamp = new T.PointLight("#ff9b46", 0, 7, 1.5);
  lamp.position.set(shipAt.x, 1.7, shipAt.z);
  scene.add(lamp);
  return {
    /** The middle of what there is to see. */
    view(leg: number): Spot {
      return leg === 0
        ? { x: -23, z: -24 }
        : { x: clamp(ship.position.x * 0.5, -5, 1), z: 1 };
    },
    update(t: number, leg: number, since: number, ashore: boolean) {
      ship.visible = shadow.visible = leg >= 0;
      lamp.intensity = leg === 0 ? 9 + 1.5 * sin(9 * t) : 0;
      if (leg < 0) return;
      const p = ship.position;
      if (leg === 0) {
        p.set(-27.6 + 0.6 * sin(since * 0.3), 0, -33 + since * 2.5);
        ship.rotation.y = -Math.PI / 2 - 0.05;
      } else if (!ashore) {
        const u = ease(since / 7);
        p.set(-15 + 13.4 * u, 0, 9.6 - 1.7 * u);
        ship.rotation.y = 0.1 + 0.12 * u;
      } else {
        // On to town without him.
        p.x += 0.045 * clamp(since / 2);
        p.z += 0.012;
      }
      p.y = 0.055 * sin(t * 2);
      ship.rotation.z = 0.025 * sin(t * 1.63);
      sail.rotation.y = 0.052 * sin(t * 1.42);
      figure.visible = arm.visible = leg === 1 && !ashore;
      arm.rotation.z = 0.46 * sin(t * 4.2);
      shadow.position.set(p.x, 0.03, p.z);
    },
    at: ship.position,
  };
}

export type Coming = {
  t: number;
  dt: number;
  him: Spot;
  facts: Facts;
  scene?: SceneName;
  speaker: string;
  /** Father and son have hold of each other. */
  hugging: boolean;
  /** Nobody is ashore yet, and the camera is on the water. */
  atSea: boolean;
  /** The two of them are sitting by the fire at dusk. */
  dusk: boolean;
};

export function telemachus() {
  const son = human("son"),
    p = son.root.position,
    goes = walker(son),
    long = road.getLength(),
    sea = crossing();
  son.root.traverse((part) => (part.castShadow = false));
  son.root.visible = false;
  let walked = 0,
    placed = false,
    touched = false;
  // The road past the gate belongs to the yard. He leaves it at the gate.
  let inside = long;
  for (let s = 0, best = Infinity; s < long; s += 0.5) {
    const d = far(road.getPointAt(s / long), gate);
    if (d < best) [best, inside] = [d, s];
  }
  const put = ({ x, z }: Spot) => p.set(x, ground(x, z), z);
  /** Is he close enough for the dogs to have heard him? */
  const near = () => walked > inside - 7;
  return {
    son,
    at: p,
    sea,
    near,
    /** He has reached the yard, and stands among the dogs. */
    here: () => far(p, met) < 0.3,
    /** Over the side and onto the sand. */
    lands() {
      touched = placed = true;
      walked = 0;
      put(landing);
      son.root.visible = true;
    },
    /** A good part of the way up, by the time his father wakes. */
    climbs() {
      touched = placed = true;
      walked = Math.max(walked, long * 0.4);
      put(road.getPointAt(walked / long));
    },
    sits() {
      placed = touched = true;
      put(across);
    },
    update(m: Coming) {
      const { t, dt, him, facts } = m,
        state = facts.son;
      if (m.atSea && !touched) return;
      if (!placed && state) {
        placed = true;
        if (state === "ashore") this.climbs();
        else put(across);
      }
      const away = state === "gone";
      son.root.visible =
        (touched || !!state) && !(away && (facts.early || far(p, town) < 0.4));
      if (!son.root.visible) {
        son.pose(t, 0, dt);
        return;
      }
      let gone = 0,
        sits = false;
      const greeting = m.scene === "footsteps" && this.here();
      if (m.hugging) {
        gone = step(
          son,
          // Side by side for whoever is looking, so that neither is hidden.
          { x: him.x + 0.82, z: him.z + 0.05 },
          dt,
          him,
        );
      } else if (m.dusk) {
        gone = goes(across, dt, him);
        sits = !gone;
      } else if (greeting) gone = step(son, p, dt, him);
      else if (state === "ashore" || !state) {
        if (walked < inside) {
          // A word on the road slows him, and no more than that.
          walked += dt * (m.scene === "passing" ? 1.1 : 3);
          const to = road.getPointAt(clamp(walked / long));
          gone = step(son, to, dt, him, 3.6);
        } else gone = goes(met, dt, him, 3);
      } else if (away) gone = goes(town, dt, him, 3.2);
      else if (state === "chosen") {
        // He gets to his feet when the stranger comes back changed.
        const close = far(p, him) < 6;
        gone = goes(across, dt, him);
        sits = !gone && !close;
      } else {
        const wary =
          (facts.suspicion > 0 || facts.word === "spread") && !facts.confided;
        gone = goes(wary ? apart : across, dt, him);
        sits = !gone && !wary && state !== "greeted";
      }
      son.pose(
        t,
        gone,
        dt,
        m.speaker === "Telemachus",
        false,
        sits,
        (m.hugging || greeting) && !gone,
      );
      lay(son, false);
    },
    /** Where the story has taken Eumaeus, if it has. */
    eumaeus(m: Coming): Sent | undefined {
      const state = m.facts.son;
      if (m.scene === "footsteps" && far(p, met) < 2.5)
        return {
          at: { x: p.x + 0.3, z: p.z - 0.85 },
          face: p,
          pace: 5.5,
          hugs: true,
        };
      if (state === "ashore") return { at: { x: 20.9, z: -51.2 }, face: p };
      if (state === "greeted") return { at: besideFire, face: p };
      if (m.dusk) return { at: besideFire, face: m.him, pace: 3.4 };
      if (state === "known")
        return m.facts.ended
          ? { at: besideFire, face: m.him }
          : { at: town, face: town, gone: true };
      if (state === "alone" || state === "chosen" || state === "gone") {
        if (m.facts.early) return undefined;
        return {
          at: town,
          face: town,
          pace: 3.3,
          leaves: true,
          gone: this.left,
        };
      }
      return undefined;
    },
    left: false,
  };
}

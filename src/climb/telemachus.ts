import * as T from "three";
import { flame } from "./lantern";
import { human } from "../people/actors";
import { homecoming } from "../story/return";
import { clamp, scene, sin } from "../world/art";
import { across, besideFire, lay, step, walker, type Sent } from "./farmday";
import type { Facts, SceneName } from "./journey";
import { gate, ground, road, shipAt, type Spot } from "./land";

// Telemachus comes home (issue #60). His ship passes the suitors in the dark
// and puts him ashore in the bay. He walks up the same road his father did.
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
/** Starts gently and ends gently. */
export const smooth = (u: number) => T.MathUtils.smootherstep(u, 0, 1);

/** Where Athena stands: inside the gate, for those who can see her. */
export const doorway = { x: 19.6, z: -43.6 };
const landing = { x: 0.1, z: 4.3 },
  /** Where he stops for the dogs and for Eumaeus. */
  met = { x: 18.3, z: -45.2 },
  /** Across the fire, or further off if he has reason to doubt his guest. */
  apart = { x: 22.6, z: -49.4 },
  /** Round the bend of the road, out of sight of the yard. */
  town = { x: 12.4, z: -28 };

/** The crossing: past the headland, down the coast and into the bay. */
function crossing() {
  const before = scene.children.length;
  homecoming();
  const [ship, shadow] = scene.children.slice(before);
  const [, sail, figure, arm] = ship.children;
  ship.visible = shadow.visible = false;
  // Forward of the sail, and as tall as he is ashore, so that he can be seen.
  figure.position.set(2.24, 0.5, 0.3);
  figure.scale.setScalar(1.3);
  arm.position.set(2.46, 1.84, 0.1);
  arm.scale.setScalar(1.3);
  // The men lying in wait have a lamp. He hasn't.
  const lamp = flame("#ff9b46", 7, 1.5);
  lamp.position.set(shipAt.x, 1.7, shipAt.z);
  const course = new T.CatmullRomCurve3(
      [
        [-27.4, -38],
        [-27.2, -24],
        [-25.5, -12],
        [-20, 0],
        [-13, 8],
        [-6.5, 9.2],
        [-1.6, 7.9],
      ].map(([x, z]) => new T.Vector3(x, 0, z)),
    ),
    long = course.getLength(),
    ahead = new T.Vector3(),
    bow = new T.Vector3(),
    p = ship.position;
  let gone = 0,
    away = 0;
  const left = () => long - gone,
    /** 0 out at sea, 1 at the sand. */
    close = () => smooth((13 - left()) / 11);
  return {
    /** The men lying in wait are somewhere else tonight (issue #171). */
    unwatched: false,
    /** Far enough in for the bay to be the place. */
    inBay: () => left() < 17,
    /** Near enough to wave to the beach. */
    hails: () => left() < 9.5,
    docked: () => left() < 0.3,
    /** The middle of what there is to see, and how wide a view it wants. */
    view(ashore: number, son: Spot) {
      const lurking = 0.5 * smooth((13 - far(p, shipAt)) / 6),
        mix = (a: number, b: number, k: number) => a + (b - a) * k,
        landed = smooth(ashore / 2.2);
      const see = (sea: number, hidden: number, bay: number, he: number) =>
        mix(mix(mix(sea, hidden, lurking), bay, close()), he, landed);
      return {
        x: see(p.x, shipAt.x, -0.8, son.x),
        z: see(p.z, shipAt.z, 1, son.z - 1.5),
        wide: see(13.5, 15, 10.8, 10.5),
      };
    },
    update(t: number, dt: number, sailing: boolean, ashore: boolean) {
      ship.visible = shadow.visible = sailing;
      lamp.intensity = sailing && !this.unwatched
        ? (9 + 1.5 * sin(9 * t)) * smooth((left() - 17) / 8)
        : 0;
      if (!sailing) return;
      if (!ashore) {
        // Quietly past the headland, then a good wind, then in to the sand.
        const pace = 2.6 + 3.2 * smooth((gone - 15) / 9);
        gone = Math.min(long, gone + dt * Math.min(pace, 0.12 + left() * 0.62));
        course.getPointAt(gone / long, p);
        course.getTangentAt(gone / long, ahead);
        ship.rotation.y = Math.atan2(-ahead.z, ahead.x);
      } else {
        // On to town without him.
        away = Math.min(2.7, away + dt * 1.2);
        p.x += away * dt;
        p.z += 0.27 * away * dt;
      }
      p.y = 0.055 * sin(t * 2);
      ship.rotation.z = 0.025 * sin(t * 1.63);
      sail.rotation.y = 0.052 * sin(t * 1.42);
      figure.visible = !ashore;
      arm.visible = !ashore && left() < 13;
      arm.rotation.z = 0.46 * sin(t * 4.2);
      shadow.position.set(p.x, 0.03, p.z);
      bow.set(2.2, 3.9, 0);
      ship.localToWorld(bow);
    },
    /** Over his head, where his words go. */
    bow,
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
        (touched || !!state) &&
        !facts.set_out &&
        !(away && (facts.early || far(p, town) < 0.4));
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

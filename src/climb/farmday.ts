import * as T from "three";
import { human } from "../people/actors";
import { bake, ball, cyl, group, scene, sin, cos, tau } from "../world/art";
import {
  farm,
  free,
  gate,
  ground,
  road,
  route,
  shadeTree,
  solid,
  sties,
  type Spot,
} from "./land";
import { yard } from "./scenery";
import { goingRound, past } from "./crowd";
import type { Facts, SceneName } from "./journey";

// The day at the farm (issue #59). Eumaeus goes round his work, and where he
// happens to be decides who can hear. The farmhand is invented: he sits by the
// near sties, and if he hears the name he sets off down the road with it.
export type Person = ReturnType<typeof human>;
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);

/** One step toward a place, or turn to face something once there. */
export function step(
  who: Person,
  to: Spot,
  dt: number,
  face: Spot,
  pace = 2.9,
  /** Where the whole walk ends. */
  aim = to,
) {
  const p = who.root.position,
    left = far(p, to);
  let gone = left > 0.06 ? Math.min(left, dt * pace) : 0;
  if (gone) {
    const next = past(
      p,
      {
        x: p.x + ((to.x - p.x) / left) * gone,
        z: p.z + ((to.z - p.z) / left) * gone,
      },
      aim,
    );
    if (!next) gone = 0;
    else {
      // He looks where he is going, and that may be round someone.
      if (goingRound(p))
        to = { x: 2 * next.x - p.x, z: 2 * next.z - p.z };
      p.x = next.x;
      p.z = next.z;
    }
  }
  const toward = gone ? to : face,
    a = Math.atan2(toward.x - p.x, toward.z - p.z) - who.root.rotation.y;
  who.root.rotation.y +=
    Math.atan2(Math.sin(a), Math.cos(a)) * (1 - Math.exp(-dt * 9));
  p.y = ground(p.x, p.z);
  return gone;
}
/** The same, going round whatever stands in the way. */
export function walker(who: Person) {
  let way: Spot[] = [],
    aim: Spot | undefined,
    strayed = false;
  return (to: Spot, dt: number, face: Spot, pace?: number) => {
    const p = who.root.position;
    if (!aim || far(aim, to) > 0.3) {
      aim = { ...to };
      way = far(p, to) > 0.3 ? route({ x: p.x, z: p.z }, to) : [];
    }
    while (way.length && far(p, way[0]) < 0.08) way.shift();
    const gone = step(who, way[0] ?? to, dt, face, pace, to);
    // Going round someone took him off the way that was looked over.
    if (goingRound(p)) strayed = true;
    else if (strayed) {
      strayed = false;
      aim = undefined;
    }
    return gone;
  };
}
/** The same figure in another colour of cloth, so that two men are not twins. */
export function dressed(who: Person, was: string, now: string) {
  const from = new T.Color(was),
    to = new T.Color(now);
  who.root.traverse((part) => {
    const c = part instanceof T.Mesh && part.geometry.attributes.color;
    if (!c) return;
    for (let i = 0; i < c.count; i++)
      if (Math.abs(c.getX(i) - from.r) + Math.abs(c.getZ(i) - from.b) < 0.01)
        c.setXYZ(i, to.r, to.g, to.b);
  });
}
/** Laid down on his back, or up again. Call it after his pose. */
export function lay(who: Person, down: boolean) {
  who.root.rotation.order = "YXZ";
  who.root.rotation.x = down ? -1.42 : 0;
  if (down) who.root.position.y += 0.34;
}

export const hearth = { x: yard.x + 6.17, z: yard.z - 6.94 },
  /** Where his master used to sit, and Eumaeus across from it. */
  seat = { x: 18.2, z: -51.3 };
export const across = { x: 21.2, z: -51.4 };
const sow = { x: shadeTree.x - 1.5, z: shadeTree.z + 1.3 },
  besideSow = { x: 23.3, z: -49.6 };
/** Outside in the wind, up against the pigs. */
export const outside = { x: 23.7, z: -44.9 };
/** Where he stands to talk to two people sitting down. */
export const besideFire = { x: 20.1, z: -48.6 };
const round: { at: Spot; face: Spot; stay: number }[] = [
  { at: { x: 16.5, z: -45.7 }, face: sties[0], stay: 22 },
  { at: { x: 20.9, z: -51.2 }, face: hearth, stay: 15 },
  { at: besideSow, face: sow, stay: 26 },
];
const FIRE = 1,
  TREE = 2;

export type Moment = {
  t: number;
  dt: number;
  him: Spot;
  facts: Facts;
  scene?: SceneName;
  /** Lines are still being tapped through. */
  talking: boolean;
  speaker: string;
  /** Odysseus is on his way to speak to him. */
  sought: boolean;
  /** Night, and everyone is lying down. */
  asleep: boolean;
  /** Somewhere the story has taken Eumaeus, away from his round. */
  sent?: Sent;
};
export type Sent = {
  at: Spot;
  face: Spot;
  pace?: number;
  hugs?: boolean;
  /** Out of the gate and away, and then he is gone. */
  leaves?: boolean;
  gone?: boolean;
};

export function farmday(eumaeus: Person) {
  const goes = walker(eumaeus);
  let stop = 0,
    arrived = 0,
    // He keeps his word and waits under the tree until they have talked.
    promised = false;

  // ───────── The farmhand
  const lad = human("hand"),
    bench = { x: 16.6, z: -42.9 },
    long = road.getLength();
  dressed(lad, "#ffc363", "#7fa06a");
  lad.root.scale.multiplyScalar(0.88);
  lad.root.traverse((part) => (part.castShadow = false));
  // He runs out of breath a little way down the road, and has a long drink.
  let near = 0;
  for (let s = 0, best = Infinity; s < long; s += 0.5) {
    const d = far(road.getPointAt(s / long), gate);
    if (d < best) [best, near] = [d, s];
  }
  const onRoad = (back: number) => {
    const { x, z } = road.getPointAt(Math.max(0, near - back) / long);
    return free({ x, z });
  };
  const rest = onRoad(13),
    away = onRoad(38),
    ladGoes = walker(lad);
  let placed = false;
  // The basket he is mending, for as long as anyone has known him.
  const basket = group(scene, bench.x + 0.75, farm.y, bench.z + 0.35);
  cyl(basket, "#b5873f", 0, 0.17, 0, 0.3, 0.21, 0.32, 9);
  cyl(basket, "#6b4425", 0, 0.32, 0, 0.25, 0.25, 0.03, 9);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * tau;
    ball(basket, "#e2c07a", 0.29 * cos(a), 0.36, 0.29 * sin(a), 0.05, 0.09);
  }
  bake(basket);
  solid(bench.x + 0.75, bench.z + 0.35, 0.35);

  const earshot = () =>
    lad.root.visible && far(lad.root.position, eumaeus.root.position) < 6;

  return {
    lad: lad.root.position,
    /** For the farm on trial, which moves him itself. */
    farmhandHimself: { person: lad, basket, rest, away },
    seen: () => lad.root.visible,
    earshot,
    /** He is by the fire, and has been for a breath or two. */
    atFire: (t: number) => stop === FIRE && !!arrived && t - arrived > 1.2,
    /** Down the road, on his way back from the palace. */
    returning() {
      const { x, z } = onRoad(9);
      eumaeus.root.position.set(x, ground(x, z), z);
    },
    /** He has come all the way to the fire. */
    back: () => far(eumaeus.root.position, besideFire) < 0.3,
    /** Says when he has walked out of the gate and away. */
    eumaeus(m: Moment) {
      const { t, dt, him, facts } = m,
        p = eumaeus.root.position;
      eumaeus.root.visible = !m.sent?.gone;
      if (m.sent) {
        const { at, face, pace, hugs } = m.sent;
        const gone = goes(at, dt, face, pace);
        eumaeus.pose(
          t,
          gone,
          dt,
          m.speaker === "Eumaeus",
          false,
          false,
          hugs && !gone,
        );
        lay(eumaeus, false);
        return !!m.sent.leaves && !gone;
      }
      let sits = false,
        lies = false,
        gone = 0;
      if (m.scene === "fire" || (m.scene === "night" && m.talking)) {
        gone = goes(across, dt, him);
        sits = !gone;
      } else if (m.scene === "night" || m.asleep) {
        // Homer: he won't sleep indoors, away from the pigs (Od. 14).
        gone = goes(outside, dt, { x: outside.x + 3, z: outside.z + 1 });
        lies = !gone;
      } else {
        if (facts.apart && facts.claim === "none" && !facts.slept) {
          if (!promised) {
            promised = true;
            stop = TREE;
            arrived = 0;
          }
        }
        const { at, face, stay } = round[stop],
          close = far(p, him),
          met = m.scene === "farmer" && m.talking;
        // He stops for a man who comes up to him.
        const waits = met || m.sought || (close < 1.9 && !!arrived);
        // He turns his back on a man he doubts, and looks up at one he likes.
        const wary = facts.suspicion > 0 && !met;
        const looks =
          met || (close < 4.5 && !wary)
            ? him
            : close < 4.5
              ? { x: 2 * p.x - him.x, z: 2 * p.z - him.z }
              : face;
        gone = waits ? step(eumaeus, p, dt, looks) : goes(at, dt, looks);
        if (!waits && !gone && !arrived) arrived = t;
        const keeps = promised && stop === TREE && !facts.tale;
        if (
          arrived &&
          !waits &&
          t - arrived > stay &&
          !(keeps && facts.claim === "none")
        ) {
          stop = (stop + 1) % round.length;
          arrived = 0;
        }
      }
      eumaeus.pose(t, gone, dt, m.speaker === "Eumaeus", false, sits);
      lay(eumaeus, lies);
      return false;
    },
    farmhand(m: Moment) {
      const { t, dt, him, facts } = m,
        p = lad.root.position,
        running = facts.word === "overheard",
        left = facts.word === "spread";
      const at = left ? away : running ? rest : bench;
      if (!placed) {
        // Where he would have got to, if the page was closed meanwhile.
        placed = true;
        p.set(at.x, ground(at.x, at.z), at.z);
        lad.root.visible = !left;
      }
      // The next day he is out with the herd before anyone comes.
      if (facts.son) lad.root.visible = false;
      if (left && (facts.slept || (far(p, him) > 20 && !m.talking)))
        lad.root.visible = false;
      const met = m.scene === "farmhand" && m.talking,
        close = far(p, him) < 4;
      const gone =
        met || (m.sought && far(p, him) < 4)
          ? step(lad, p, dt, him)
          : ladGoes(
              at,
              dt,
              close || running ? him : { x: bench.x + 1.4, z: bench.z + 0.6 },
              3.1,
            );
      const lies = m.asleep && !running && !gone;
      lad.pose(
        t + 1.7,
        gone,
        dt,
        m.speaker === "Farmhand",
        false,
        !gone && !met && !lies,
      );
      // His hands are never still.
      if (!gone && !met && !lies)
        lad.right.rotation.x -= 0.6 + 0.2 * sin(t * 5);
      lay(lad, lies);
    },
  };
}

import { scene } from "../world/art";
import { clear, type Spot } from "./land";

// People go round each other, as in the palace walk. Walls, trees and those who
// never move are on the chart in land.ts. These are the ones who come and go, so
// whoever takes a step asks about them then.
type Body = {
  at: Spot;
  /** How much room he takes up. Two men can stand 0.9 apart. */
  r: number;
  here: () => boolean;
  /** Whom he is going round, and by which side, so that he doesn't dither. */
  round?: Body;
  side: number;
};
const crowd: Body[] = [];
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);

export function joins(at: Spot, r = 0.45, here = () => true) {
  const body: Body = { at, r, here, side: 1 };
  crowd.push(body);
  return body;
}
/** Everyone who has been made, but for these. Figures are named for their role. */
export function gather(but: Spot[]) {
  for (const who of scene.children)
    if (who.name && who.name !== "sea" && !but.includes(who.position))
      joins(who.position, 0.45 * Math.min(1, who.scale.x), () => who.visible);
}
const bodyAt = (at: Spot) => crowd.find((one) => one.at === at);

/** Whoever is in the way of a step. He can always step away from someone. */
const inTheWay = (me: Body, to: Spot, aim?: Spot) =>
  crowd.find((one) => {
    if (one === me || !one.here()) return false;
    const room = me.r + one.r,
      gap = far(to, one.at);
    return (
      gap < room &&
      gap < far(me.at, one.at) &&
      // Someone sent to a place beside him, to kneel or to whisper, comes close.
      !(aim && far(aim, one.at) < room)
    );
  });
/** The step to take instead of `to`, if someone is there: past him by one side,
 * or by the other if there is no room. Undefined when he can only wait. */
export function past(
  at: Spot,
  to: Spot,
  aim?: Spot,
  room = (p: Spot) => clear(p.x, p.z),
): Spot | undefined {
  const me = bodyAt(at),
    before = me?.round,
    // He keeps round someone until his way lies clear of him, or he would
    // knock against him again at every other step.
    still =
      before?.here() &&
      far(at, before.at) < me!.r + before.r + 0.15 &&
      (to.x - at.x) * (before.at.x - at.x) + (to.z - at.z) * (before.at.z - at.z) > 0 &&
      !(aim && far(aim, before.at) < me!.r + before.r),
    who = me && (inTheWay(me, to, aim) ?? (still ? before : undefined));
  if (!me || !who) {
    if (me) me.round = undefined;
    return to;
  }
  const x = at.x - who.at.x,
    z = at.z - who.at.z,
    gap = Math.hypot(x, z) || 1,
    size = far(at, to);
  if (me.round !== who) {
    me.round = who;
    me.side = z * (to.x - at.x) - x * (to.z - at.z) < 0 ? -1 : 1;
  }
  for (const side of [me.side, -me.side]) {
    const next = {
      x: at.x + (side * z * size) / gap,
      z: at.z - (side * x * size) / gap,
    };
    if (!room(next) || inTheWay(me, next)) continue;
    me.side = side;
    return next;
  }
}
/** Whether he is on his way round someone. */
export const goingRound = (at: Spot) => !!bodyAt(at)?.round;
/** He is going round the very person who stands where he was headed. */
export function closeEnough(at: Spot, to: Spot) {
  const me = bodyAt(at),
    who = me?.round;
  return !!who && far(to, who.at) < me.r + who.r;
}
/** Someone is close enough to brush against. */
export const touching = (at: Spot) => {
  const me = bodyAt(at)!;
  return crowd.some(
    (one) => one !== me && one.here() && far(at, one.at) < me.r + one.r,
  );
};
/** Someone standing about is moved aside by whoever walks into him. */
export function givesWay(
  at: Spot,
  dt: number,
  room = (p: Spot) => clear(p.x, p.z),
) {
  const me = bodyAt(at)!;
  for (const one of crowd) {
    const gap = far(at, one.at),
      over = me.r + one.r - gap;
    if (one === me || over < 0.02 || !one.here()) continue;
    const step = Math.min(over, dt * 3) / (gap || 1),
      x = (at.x - one.at.x) * step,
      z = (at.z - one.at.z) * step;
    // Straight back, or to a side if something is behind him.
    for (const [a, b] of [
      [x, z],
      [z, -x],
      [-z, x],
    ])
      if (room({ x: at.x + a, z: at.z + b })) {
        at.x += a;
        at.z += b;
        break;
      }
  }
}

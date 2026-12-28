import type { Object3D, Vector3 } from "three";
import type { Spot } from "./land";

// A small gold diamond over whoever has something new to say (issue #120), as
// over the older game's next objective. Here it never says where to go: it says
// that someone there has not been heard, and it goes once they have been.

export type Speaker = {
  id: string;
  at: Vector3;
  /** The head itself, for someone who sits and leans well away from his feet. */
  head?: Object3D;
  /** Whether he is there, and has something that has not been heard. */
  news: () => boolean;
  /** Where to stand to hear it, if that is not simply beside him. */
  stand?: Spot;
  reach?: number;
};
export type Box = { left: number; top: number; right: number; bottom: number };
type Point = { x: number; y: number };

const MOST = 2,
  SEEN = 19,
  HALF = 11, // of its width on the page
  TALL = 24,
  EDGE = 20,
  GOING = 8,
  // How much nearer someone must be to take the diamond from another.
  KEEPS = 2.5,
  FADE = 0.35;
const meet = (a: Box, b: Box) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

export function diamonds(
  speakers: Speaker[],
  /** Where the foot of a name, or of a diamond, stands over him. */
  over: (who: Speaker) => Point,
) {
  const page = document.getElementById("plates")!,
    all = speakers.map((who) => {
      const node = document.createElement("i");
      node.append(document.createElement("b"));
      page.append(node);
      return {
        who,
        node,
        on: false,
        down: FADE,
        /** How far a name lifts it over his head. */
        lift: 0,
        at: { x: 0, y: 0 },
      };
    });
  type Mark = (typeof all)[number];
  const boxOf = ({ at }: Mark): Box => ({
    left: at.x - HALF,
    right: at.x + HALF,
    top: at.y - TALL,
    bottom: at.y,
  });
  return {
    update(now: {
      dt: number;
      him: Spot;
      /** Nothing holds him: no conversation, and nothing being told. */
      calm: boolean;
      floor: number;
      bubble: Box | undefined;
      /** The top of the name that is up over someone, if one is. */
      named: (at: Vector3) => number | undefined;
    }) {
      const wanted: { mark: Mark; rank: number }[] = [];
      for (const mark of all) {
        const { who } = mark,
          away = Math.hypot(who.at.x - now.him.x, who.at.z - now.him.z),
          has = now.calm && away < SEEN && who.news();
        mark.down = mark.on ? 0 : mark.down + now.dt;
        // One that is fading still goes with him.
        if (!has && mark.down > FADE) continue;
        const { x, y } = over(who),
          top = now.named(who.at),
          lift = top === undefined ? 0 : y - top + 2;
        mark.lift =
          mark.down > FADE
            ? lift
            : mark.lift + (lift - mark.lift) * (1 - Math.exp(-now.dt * 12));
        mark.at = { x, y: y - mark.lift };
        const edge = mark.on ? GOING : EDGE,
          box = boxOf(mark);
        if (
          has &&
          x > edge &&
          x < innerWidth - edge &&
          box.top > 66 &&
          y < now.floor &&
          !(now.bubble && meet(now.bubble, box))
        )
          wanted.push({ mark, rank: away - (mark.on ? KEEPS : 0) });
      }
      wanted.sort((a, b) => a.rank - b.rank);
      // Two that touch would not say whose they are, so the further one waits.
      const shown: Mark[] = [];
      for (const { mark } of wanted)
        if (
          shown.length < MOST &&
          !shown.some((other) => meet(boxOf(other), boxOf(mark)))
        )
          shown.push(mark);
      for (const mark of all) {
        const on = shown.includes(mark);
        if (mark.on !== on) mark.node.classList.toggle("on", (mark.on = on));
        if (on || mark.down < FADE)
          mark.node.style.transform = `translate(${mark.at.x.toFixed(1)}px, ${mark.at.y.toFixed(1)}px)`;
      }
    },
    /** Where they stand now. No other name goes over one. */
    boxes: () =>
      all.filter((m) => m.on).map((m) => ({ who: m.who.id, at: m.who.at, box: boxOf(m) })),
    /** Whose diamond a finger has come down on. */
    under: (x: number, y: number) =>
      all.find(
        (m) =>
          m.on && Math.hypot(m.at.x - x, m.at.y - TALL / 2 - y) < 26,
      )?.who,
    /** Whose body it has come down on, from the feet up, of those with a diamond. */
    touched: (x: number, y: number, feet: (at: Vector3) => Point) =>
      all.find((m) => {
        if (!m.on) return false;
        const foot = feet(m.who.at),
          up = { x: m.at.x - foot.x, y: m.at.y - foot.y },
          along =
            ((x - foot.x) * up.x + (y - foot.y) * up.y) /
            (up.x ** 2 + up.y ** 2 || 1),
          by = Math.min(1, Math.max(0, along));
        return Math.hypot(foot.x + up.x * by - x, foot.y + up.y * by - y) < 22;
      })?.who,
  };
}

import { Vector3, type Object3D } from "three";
import { clamp } from "../world/art";
import type { Spot } from "./land";
import type { Box } from "./marks";
import type { Place } from "./journey";

// Names over the people who matter (issue #89), on the older game's plates. He
// knows most of them and the player doesn't, so the page says who they are
// before he goes up to anyone. climb.ink has the words, and says only what he
// knows: a stranger stays "A shepherd" until she shows who she is.

export type Person = {
  id: string;
  at: Vector3;
  /** Whether he is there to be seen. */
  here: () => boolean;
  /** How far over his feet the name stands. */
  up?: number;
  /** The head itself, for someone who sits and leans well away from his feet. */
  head?: Object3D;
  /** Named as soon as he comes into view, not only from near by. */
  matters?: boolean;
  /** The one place where he is named on sight, if there is more than one near. */
  place?: Place;
  /** Whose words these are in climb.ink, where that is not the name. */
  says?: string;
};
export type Now = {
  dt: number;
  him: Spot;
  place: Place | "";
  /** What is being said: changes whenever it does. */
  line: string;
  speaker: string;
  /** A box is open, or something is going on that no name should cover. */
  quiet: boolean;
  hushed: boolean;
  /** Where the speech bubble is, if there is one. */
  bubble: Box | undefined;
  /** Where he stands himself. No name goes over him. */
  his: Box;
  /** The lowest a name may stand. */
  ceiling: number;
  floor: number;
  /** The diamonds, and whose they are. */
  marks: { at: Vector3; box: Box }[];
  /** Whose name stands already in what he can do there. */
  offered?: Vector3;
};

const LONG = 7, // how long a name stays, once it has come up
  NEAR = 4.2,
  AWAY = 7,
  SEEN = 19,
  MOST = 4,
  ABOVE = 0.4, // from a name's foot down to the top of the head
  OVER = 0.8, // and from its foot to the middle of the head

  // His whole head is on the page before he is named. A name that is up stays
  // until he is nearly off it, so that it doesn't blink at the edge.
  EDGE = 20,
  GOING = 8,
  // How far a plate may go over the edge of the page before it fades.
  SPILL = 5,
  FADE = 0.4,
  STILL = 15;
const spot = new Vector3();
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
const meet = (a: Box, b: Box) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

export function nameplates(
  people: Person[],
  /** "Name / who that is to him", or nothing. */
  ask: (id: string) => string,
  screen: (p: Vector3, up: number) => { x: number; y: number },
  /** The names he has been told once, kept with the journey. */
  told: string[],
) {
  const page = document.createElement("div");
  page.id = "plates";
  // The names are for the eye. The journal says them to a screen reader.
  page.ariaHidden = "true";
  document.body.querySelector("header")!.before(page);
  const plates = people.map((person) => {
    const node = document.createElement("div");
    node.append(document.createElement("b"), document.createElement("small"));
    page.append(node);
    return {
      person,
      node,
      name: "",
      role: "",
      wide: 0,
      tall: 0,
      on: false,
      /** How much longer he is named, and whether coming near names him again. */
      left: 0,
      greeted: false,
      close: false,
      /** Where it stands from his head. It keeps to that while it is up. */
      aside: 0,
      step: 0,
      /** Where its foot is on the page. */
      foot: 0,
      /** How fast he crosses the page, in pixels a second. */
      x: 0,
      drift: Infinity,
      /** How long it has been down. */
      down: 1,
      /** The top of his head on the page, and whether he is there at all. */
      seen: false,
      head: { x: 0, y: 0 },
    };
  });
  type Plate = (typeof plates)[number];
  let place: Place | "" = "",
    line: string | undefined;
  const write = (p: Plate) => {
    const [name = "", role = ""] = ask(p.person.id).split(" / "),
      first = role && !told.includes(name) ? role : "";
    if (name === p.name && first === p.role) return;
    // Someone who turns out to be somebody else is named again.
    if (p.name && name !== p.name) p.left = LONG;
    p.name = name;
    p.role = first;
    p.node.children[0].textContent = name;
    p.node.children[1].textContent = first;
    p.wide = p.node.offsetWidth;
    p.tall = p.node.offsetHeight;
  };
  const show = (p: Plate, on: boolean) => {
    if (p.on === on) return;
    p.on = on;
    p.node.classList.toggle("on", on);
    // Who he is was said while his name was up. Next time the name will do.
    if (!on && p.role && p.left <= 0 && !told.includes(p.name))
      told.push(p.name);
  };
  return {
    update(now: Now) {
      if (now.place !== place) {
        place = now.place;
        line = undefined;
        // Whoever walks beside him needs no name again at every turn.
        for (const p of plates) {
          p.greeted = p.close && told.includes(p.name);
          // The people of the place he has left make room for those of this one.
          if (p.person.place && p.person.place !== place) p.left = 0;
        }
      }
      if (now.line !== line) {
        line = now.line;
        for (const p of plates)
          if (!p.on || !ask(p.person.id).startsWith(p.name)) write(p);
      }
      for (const p of plates) p.seen = false;
      const heads: { p: Plate; x: number; y: number }[] = [];
      const wanted: { p: Plate; rank: number; x: number; y: number }[] = [];
      for (const p of plates) {
        p.down = p.on ? 0 : p.down + now.dt;
        const { at, here, up = 2.75 } = p.person,
          matters =
            p.person.matters && (p.person.place ?? place) === place,
          away = far(at, now.him);
        if (away > AWAY) p.close = false;
        if (!p.name || now.hushed || away > SEEN || !here()) {
          show(p, false);
          continue;
        }
        const over = p.person.head?.getWorldPosition(spot),
          { x, y } = over ? screen(over, OVER) : screen(at, up);
        p.head = over ? screen(over, OVER - ABOVE) : screen(at, up - ABOVE);
        p.seen = true;
        heads.push({ p, ...p.head });
        if (now.dt > 0) p.drift = Math.abs(x - p.x) / now.dt;
        p.x = x;
        const edge = p.on ? GOING : EDGE,
          inView =
            x > edge &&
            x < innerWidth - edge &&
            y > now.ceiling + 40 &&
            y < now.floor;
        if (!inView) {
          show(p, false);
          continue;
        }
        const said =
          !/^An? /.test(p.name) &&
          new RegExp(`\\b${p.name}\\b`).test(now.line) &&
          now.speaker !== p.name;
        if (!now.quiet) {
          if (matters && !p.greeted) {
            p.greeted = true;
            p.left = LONG;
          }
          if (!p.close && away < NEAR) {
            p.close = true;
            p.left = LONG;
          }
        }
        // His name is on his words already.
        const speaks = now.speaker === (p.person.says ?? p.name);
        if (p.person.at === now.offered) show(p, false);
        else if (!speaks && (said || (p.left > 0 && !now.quiet)))
          wanted.push({ p, rank: said ? -1 : away + (p.role ? 0 : SEEN), x, y });
        else show(p, false);
      }
      // Whoever is new to him first, then the nearest. A name that has no room steps up, or waits its turn.
      const taken: Box[] = now.bubble ? [now.his, now.bubble] : [now.his];
      wanted.sort((a, b) => a.rank - b.rank);
      let shown = 0;
      for (const { p, x, y } of wanted) {
        // It goes with him, and never slides along him to stay on the page. If
        // there is no more room there it fades, and comes up again in another.
        const half = p.wide / 2 + 6,
          kept = p.on || p.down < FADE,
          across = kept ? x + p.aside : clamp(x, half, innerWidth - half),
          // Beside the edge it waits for the page to be still, or it would
          // come and go at every step.
          fits = kept
            ? across > half - SPILL && across < innerWidth - half + SPILL
            : across === x || p.drift < STILL;
        let box: Box | undefined,
          clear: Box | undefined;
        for (
          let step = kept ? p.step : 0;
          step < (kept ? p.step + 1 : 3) && !box && fits && shown < MOST;
          step++
        ) {
          const bottom = y - step * (p.tall + 9),
            tried = {
              left: across - half,
              right: across + half,
              top: bottom - p.tall - 4,
              bottom,
            };
          // Nothing stands between the pointer and the head it points to.
          const under = {
            left: x - 6,
            right: x + 6,
            top: bottom,
            bottom: p.head.y + 8,
          };
          // Nor does anyone else, or the name would seem to be theirs.
          const mistaken =
            step > 0 &&
            heads.some(
              (one) =>
                one.p !== p &&
                Math.abs(one.x - x) < 24 &&
                one.y > tried.top &&
                one.y < under.bottom - 16,
            );
          if (
            tried.top > 66 &&
            !mistaken &&
            !taken.some((other) => meet(other, tried) || meet(other, under)) &&
            !now.marks.some(
              (mark) => mark.at !== p.person.at && meet(mark.box, tried),
            )
          ) {
            box = tried;
            clear = under;
            p.aside = across - x;
            p.step = step;
          }
        }
        if (!box || !clear) {
          show(p, false);
          continue;
        }
        shown++;
        p.foot = box.bottom;
        taken.push(box, clear);
        p.left -= now.dt;
        show(p, true);
        p.node.style.transform = `translate(${across.toFixed(1)}px, ${box.bottom.toFixed(1)}px)`;
        // The pointer stays over his head when the plate can't.
        p.node.style.setProperty(
          "--to",
          `${clamp(x - across, 14 - p.wide / 2, p.wide / 2 - 14).toFixed(1)}px`,
        );
      }
    },
    /** The faces of the others who are there, wherever they stand on the page. */
    faces: (but: Vector3): Box[] =>
      plates
        .filter((p) => p.seen && p.person.at !== but)
        .map(({ head: { x, y } }) => ({
          left: x - 11,
          right: x + 11,
          top: y,
          bottom: y + 24,
        })),
    /** The top of the name that is up over someone, if one is. */
    top(at: Vector3) {
      const p = plates.find((one) => one.on && one.person.at === at);
      return p && p.foot - p.tall;
    },
    /** For the checks. */
    shown: () =>
      plates
        .filter((p) => p.on)
        .map((p) => ({
          name: p.name,
          role: p.role,
          head: p.head,
          box: p.node.getBoundingClientRect().toJSON(),
        })),
  };
}

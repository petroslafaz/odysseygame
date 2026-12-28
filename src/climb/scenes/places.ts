import type { Vector3 } from "three";
import type { Shot } from "../camera";
import type { SceneName } from "../journey";
import type { Spot } from "../land";
import type { Speaker } from "../marks";
import type { Person } from "../names";

// The palace by day and by night is one house with a story in each
// (scenes/court.ts and scenes/penelope.ts). main.ts asks this
// list, and not each of them, so a new one is added in a single place (issue #127).

/** What a story in the house may answer for. What it leaves out is no. */
export type Place = {
  /** It is this one that goes on now, and not the ones before it. */
  now?: () => boolean;
  /** What happens here, in order. */
  happens: () => void;
  /** The scenes here that ask him something. */
  asking: Partial<Record<SceneName, () => void>>;
  /** What he can do here by the button. */
  goals: {
    at: Vector3;
    reach: number;
    label: string;
    open: () => boolean;
    begin: () => void;
  }[];
  /** A line is said. True if the house does something at this cue. The first place
   * that knows it takes it, so no two places should share a name for one. */
  cue: (name: string) => boolean;
  /** Where he sits, and whom he looks at. */
  seat?: () => { at: Spot; face: Spot } | undefined;
  /** The view stays on them between their words. */
  close?: () => boolean;
  /** He is being told something that nobody nearby may talk over. */
  heardOut: () => boolean;
  /** Nothing may be written over what is happening. */
  bare?: () => boolean;
  /** What must be seen. */
  shots?: () => Shot[];
  /** What this place is called, if he is in it. */
  place?: () => string | undefined;
  /** Who is here to be named, and who has something he hasn't heard. */
  people: Person[];
  unheard: Speaker[];
  /** Over whom passing words are written here, by the name climb.ink gives. */
  speaks: (who: string) => Vector3 | undefined;
};

/** All of them as one. The later ones go on from where the earlier ones end. */
export function inOrder<Each extends Place[]>(...places: Each) {
  const first = <A>(ask: (place: Place) => A | undefined) => {
    for (const place of places) {
      const answer = ask(place);
      if (answer) return answer;
    }
  };
  return {
    /** Goes on with the latest that has begun. False if it is still the first. */
    happens() {
      const now = [...places].reverse().find((place) => place.now?.());
      now?.happens();
      return !!now;
    },
    asking: Object.assign(
      {},
      ...places.map((place) => place.asking),
    ) as Together<Each[number]["asking"]>,
    goals: places.flatMap((place) => place.goals),
    cue: (name: string) => places.some((place) => place.cue(name)),
    seat: () => first((place) => place.seat?.()),
    close: () => places.some((place) => place.close?.()),
    heardOut: () => places.some((place) => place.heardOut()),
    bare: () => places.some((place) => place.bare?.()),
    shots: () => places.flatMap((place) => place.shots?.() ?? []),
    place: () => first((place) => place.place?.()),
    people: places.flatMap((place) => place.people),
    unheard: places.flatMap((place) => place.unheard),
    speaks: (who: string) => first((place) => place.speaks(who)),
  };
}
type Together<A> = (A extends unknown ? (a: A) => void : never) extends (
  a: infer B,
) => void
  ? B
  : never;

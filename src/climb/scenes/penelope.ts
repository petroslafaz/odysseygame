import { Vector3 } from "three";
import { fireAt, herSeat, hisSeat, type fireside } from "../fireside";
import type { Facts, SceneName } from "../journey";
import { ground, type Spot } from "../land";
import type { Speaker } from "../marks";
import type { Person } from "../names";

// The evening with Penelope (issue #136): what happens in the hall once the men
// have gone home. climb.ink has the words, ../fireside.ts the fire and the two
// women, and main.ts runs the scenes that begin here.

/** What this place needs from the game. */
type Stage = {
  facts: Facts;
  /** Where he stands. */
  him: Vector3;
  house: ReturnType<typeof fireside>;
  begin: (name: SceneName, who?: Vector3, then?: () => void) => void;
  /** The scene that is playing. */
  playing: () => SceneName | undefined;
  /** The last card, after this many seconds. */
  end: (after: number) => void;
  /** The last card is on its way. */
  ending: () => boolean;
};

const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
/** What the house does as a line is said: she comes down, Melantho goes, she weeps. */
const CUES = ["comes", "leaves", "weeps"];

export function penelopeStory(stage: Stage) {
  const { facts, him, house, begin, playing } = stage;
  const did = new Set<string>();
  /** Melantho has heard his name, or been sent out. */
  const wentOut = () =>
    did.has("leaves") ||
    (facts.met_queen && (facts.gave === "name" || facts.clasp === "told"));
  const evening = (speaker: string) => ({
    dusk: facts.dusk,
    speaker,
    comes: facts.queen_down || did.has("comes"),
    gone: wentOut(),
    weeps: did.has("weeps"),
  });
  /** He sits by her from her first word to the last card. */
  const sitting = () =>
    playing() === "queen" || (facts.met_queen && stage.ending());
  const asking = {
    queen: () => begin("queen", house.queen, () => stage.end(3)),
  };
  const waits = () => facts.dusk && facts.queen_down && !facts.met_queen;
  house.already(evening(""));

  return {
    asking,
    evening,
    /** A line is said. True if the house does something at this cue. */
    cue(name: string) {
      if (!CUES.includes(name)) return false;
      did.add(name);
      return true;
    },
    /** Where he sits, and whom he looks at. */
    seat: () => (sitting() ? { at: hisSeat, face: herSeat } : undefined),
    /** The view stays on the two of them between their words. */
    close: () => playing() === "queen",
    heardOut: () => playing() === "dusk" || playing() === "queen",
    /** What happens here, in order. He goes up to her himself. */
    happens() {
      if (playing()) return;
      if (!facts.queen_down) begin("dusk");
      else if (waits() && house.seated() && far(him, hisSeat) < 1.3)
        asking.queen();
    },
    goals: [
      {
        at: new Vector3(hisSeat.x, ground(hisSeat.x, hisSeat.z), hisSeat.z),
        reach: 1.2,
        label: "Sit with Penelope",
        open: () => waits() && house.seated() && !playing(),
        begin: asking.queen,
      },
    ],
    /** While she comes down, both she and he are to be seen. */
    shots: () =>
      facts.dusk && !facts.met_queen
        ? [{ at: { x: fireAt.x - 0.9, z: fireAt.z - 1.6 }, share: 0.6 }]
        : [],
    people: [
      {
        id: "penelope",
        at: house.queen,
        head: house.queenHead,
        here: () => facts.dusk && (facts.queen_down || did.has("comes")),
        matters: true,
      },
      {
        id: "melantho",
        at: house.melantho,
        here: () => house.listens(),
        matters: true,
      },
    ] as Person[],
    unheard: [
      {
        id: "penelope",
        at: house.queen,
        head: house.queenHead,
        news: () => waits() && house.seated(),
        stand: hisSeat,
        reach: 1.2,
      },
    ] as Speaker[],
    /** Over whom passing words are written here. */
    speaks: (who: string): Vector3 | undefined =>
      facts.dusk
        ? { Penelope: house.queen, Melantho: house.melantho }[who]
        : undefined,
  };
}

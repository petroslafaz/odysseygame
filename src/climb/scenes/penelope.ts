import { Vector3 } from "three";
import { darkness, fireAt, herSeat, hisSeat, type fireside } from "../fireside";
import type { Facts, SceneName } from "../journey";
import { ground, type Spot } from "../land";
import type { Speaker } from "../marks";
import type { Person } from "../names";

// The evening with Penelope (issue #136), and the nurse who washes his feet
// (issue #138): what happens in the hall once the men have gone home. climb.ink has the words, ../fireside.ts the fire and the three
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
  /** He goes to bed in the porch, after this many seconds. */
  sleeps: (after: number) => void;
  /** The night is almost over. */
  sleepy: () => boolean;
};

const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
/** What the house does as a line is said: she comes down, Melantho goes, she weeps.
 * Then he turns from the fire, the basin falls, he holds the nurse or she speaks,
 * and she goes for more water. */
const CUES = [
  "comes",
  "leaves",
  "weeps",
  "turns",
  "spills",
  "holds",
  "speaks",
  "fetches",
];

export function penelopeStory(stage: Stage) {
  const { facts, him, house, begin, playing } = stage;
  const did = new Set<string>();
  /** From when the men have gone home until it is almost morning. */
  const tonight = () => facts.dusk && !facts.first_light;
  /** Melantho has heard his name, or been sent out. */
  const wentOut = () =>
    did.has("leaves") ||
    (facts.met_queen && (facts.gave === "name" || facts.clasp === "told")) ||
    (facts.met_nurse && facts.nurse === "spoke");
  /** The nurse has been called, and is not done. */
  const called = () => facts.met_queen && !facts.met_nurse;
  const turned = () => facts.met_queen && facts.lit === "dark";
  const evening = (speaker: string) => ({
    dusk: tonight(),
    speaker,
    comes: facts.queen_down || did.has("comes"),
    gone: wentOut(),
    weeps: did.has("weeps") && playing() !== "nurse",
    called:
      called() ||
      (facts.met_nurse && playing() === "nurse" && !did.has("fetches")),
    washes: playing() === "nurse",
    turned: turned(),
    spilled: facts.met_nurse || did.has("spills"),
    held: did.has("holds"),
    tells: did.has("speaks"),
  });
  /** He sits by her from her first word until the nurse has gone. */
  const sitting = () =>
    playing() === "queen" ||
    playing() === "nurse" ||
    called() ||
    (facts.met_nurse && stage.sleepy());
  const asking = {
    queen: () => begin("queen", house.queen),
    nurse: () => {
      house.kneel();
      // The view stays on the two of them, with the nurse in between.
      begin("nurse", house.queen, () => stage.sleeps(3));
    },
  };
  const waits = () => tonight() && facts.queen_down && !facts.met_queen;
  house.already(evening(""));

  return {
    now: () => facts.dusk,
    asking,
    evening,
    /** A line is said. True if the house does something at this cue. */
    cue(name: string) {
      if (!CUES.includes(name)) return false;
      did.add(name);
      return true;
    },
    /** Where he sits, and whom he looks at. */
    seat: () =>
      sitting()
        ? { at: hisSeat, face: turned() ? darkness : herSeat }
        : undefined,
    /** The view stays on them between their words. */
    close: () => playing() === "queen" || playing() === "nurse" || called(),
    heardOut: () => playing() === "dusk" || sitting(),
    /** What happens here, in order. He goes up to her himself, and the nurse comes
     * to him. */
    happens() {
      if (playing()) return;
      if (!facts.queen_down) begin("dusk");
      else if (waits() && house.seated() && far(him, hisSeat) < 1.3)
        asking.queen();
      else if (called() && house.kneeling()) asking.nurse();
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
      tonight() && !facts.met_queen
        ? [{ at: { x: fireAt.x - 0.9, z: fireAt.z - 1.6 }, share: 0.6 }]
        : [],
    people: [
      {
        id: "penelope",
        at: house.queen,
        head: house.queenHead,
        here: () => tonight() && (facts.queen_down || did.has("comes")),
        matters: true,
      },
      {
        id: "melantho",
        at: house.melantho,
        here: () => house.listens(),
        matters: true,
      },
      {
        id: "nurse",
        at: house.nurse,
        here: () => house.nurseHere(),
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
      tonight()
        ? { Penelope: house.queen, Melantho: house.melantho }[who]
        : undefined,
  };
}

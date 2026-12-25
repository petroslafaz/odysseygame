import { FACTS, type Facts, type SceneName } from "./journey";

// A link can open the climb partway: the main address with ?from=ship. It is for playing one
// part again, and keeps its own save, so his real journey is left as it was.
type Moment = {
  facts: Partial<Facts>;
  lived: SceneName[];
  x: number;
  z: number;
};
const hill: Moment = {
    facts: {
      revealed: true,
      saw_cave: true,
      gifts_hidden: true,
      advised: true,
      disguised: true,
      climbed: true,
    },
    lived: ["shepherd", "cave", "gifts", "athena", "leave_beach"],
    x: 1,
    z: -3,
  },
  farm: Moment = {
    facts: { ...hill.facts, way: "road", met_dogs: true, welcomed: true },
    lived: [...hill.lived, "dogs", "gate"],
    x: 19,
    z: -44,
  },
  ship: Moment = {
    facts: { ...farm.facts, sat: true, heard: true, slept: true },
    lived: [...farm.lived, "farmhand", "fire", "night"],
    x: 18.2,
    z: -51.3,
  },
  reunion: Moment = {
    facts: { ...ship.facts, son: "alone" },
    lived: [...ship.lived, "voyage", "morning", "footsteps", "message"],
    x: 18.2,
    z: -51.3,
  },
  // The morning after the reunion, at the gate, with the road to town open.
  road: Moment = {
    facts: {
      ...reunion.facts,
      son: "known",
      confided: true,
      shown: true,
      aged: true,
      ended: "secret",
      set_out: true,
    },
    lived: [
      ...reunion.lived,
      "visit",
      "reveal",
      "embrace",
      "homeward",
      "setout",
    ],
    x: 19.9,
    z: -36.4,
  };
// The same morning, a few steps below the spring where Melanthius waits.
const spring: Moment = { ...road, x: 61.2, z: -21.5 };
const moments: Record<string, Moment> = {
  hill,
  farm,
  ship,
  reunion,
  road,
  spring,
};

/** Where this page keeps its save. A link's moment is put there once. */
export function saveSlot(usual: string) {
  const asked = new URLSearchParams(location.search),
    moment = moments[asked.get("from") ?? ""];
  if (!moment && !asked.has("again")) return usual;
  const slot = usual + ":again";
  if (moment)
    try {
      localStorage.setItem(
        slot,
        JSON.stringify({ ...moment, facts: { ...FACTS, ...moment.facts } }),
      );
      // The page reloads to go back to a moment. That must not begin this anew.
      asked.delete("from");
      asked.set("again", "");
      history.replaceState(null, "", "?" + asked);
    } catch {
      // Nothing can be kept, so the climb begins on the shore.
    }
  return slot;
}

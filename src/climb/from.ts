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
  // The mist has just lifted. The gold, Athena and the steps are all open to him.
  beach: Moment = {
    facts: { revealed: true },
    lived: ["shepherd"],
    x: 1.6,
    z: 1.8,
  },
  // On the road below the farm, a few steps from the gate and the dogs.
  dogs: Moment = {
    facts: { ...hill.facts, way: "road" },
    lived: hill.lived,
    x: 19.9,
    z: -34.5,
  },
  farm: Moment = {
    facts: { ...hill.facts, way: "road", met_dogs: true, welcomed: true },
    lived: [...hill.lived, "dogs", "gate"],
    x: 19,
    z: -44,
  },
  ship: Moment = {
    facts: {
      ...farm.facts,
      sat: true,
      met_farmhand: true,
      heard: true,
      slept: true,
    },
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
// The same place, but he left the farm alone, before his son knew him.
const alone: Moment = {
  ...spring,
  facts: {
    ...ship.facts,
    son: "gone",
    early: true,
    ended: "missed",
    set_out: true,
  },
  lived: [...ship.lived, "voyage", "east_road", "setout"],
};
// Below the bend where the road to town leaves the way to the farm. He has been
// no further than this, and can go either way (issue #92).
const fork: Moment = { ...hill, x: 38.5, z: -5.6 };
// At the foot of the hall, if he came straight here from the beach.
const straight: Moment = {
  facts: {
    ...hill.facts,
    saw_town: true,
    early: true,
    set_out: true,
    met_goatherd: true,
    bore: "endured",
    at_town: true,
    met_weaver: true,
    met_baker: true,
    met_lad: true,
    saw_hall: true,
    at_palace: true,
    in_court: true,
    away: true,
    son: "gone",
    ended: "missed",
    met_medon: true,
    met_jars: true,
    jug: "given",
  },
  lived: [
    ...hill.lived,
    "town_road",
    "go_alone",
    "melanthius",
    "town_edge",
    "weaver",
    "baker",
    "lad",
    "upper",
    "argos",
    "court",
    "jug",
    "medon",
    "jars",
  ],
  x: 6.5,
  z: -80.4,
};
// Through the gate, alone, for a man who never took the beggar's face. The
// goatherd looked him over at the spring and went ahead with the news.
const lord: Moment = {
  facts: {
    ...straight.facts,
    disguised: false,
    bore: "marked",
    in_court: false,
    away: false,
    son: "",
    ended: "",
    met_medon: false,
    met_jars: false,
    jug: "",
  },
  lived: straight.lived.slice(0, straight.lived.indexOf("court")),
  x: 6.5,
  z: -74.4,
};
// The same morning, just outside the town gate.
const entrance: Moment = { ...road, x: 43.2, z: -62 };
// The same morning, just inside the wall. He has borne the kick at the spring.
const town: Moment = {
  facts: {
    ...road.facts,
    met_goatherd: true,
    bore: "endured",
    at_town: true,
  },
  lived: [...road.lived, "melanthius", "town_edge"],
  x: 40.6,
  z: -65.9,
};
// Past the square and up the steep lane, a few paces below the stable doors.
const palace: Moment = {
  facts: {
    ...town.facts,
    met_weaver: true,
    met_baker: true,
    met_lad: true,
    saw_hall: true,
  },
  lived: [...town.lived, "weaver", "baker", "lad", "upper"],
  x: 26.4,
  z: -74.8,
};
// Through the gate, in the court, with the stable doors behind him.
const courtyard: Moment = {
  facts: { ...palace.facts, at_palace: true },
  lived: [...palace.lived, "argos"],
  x: 6.5,
  z: -74.4,
};
// The same, but Eumaeus and Telemachus both know him (issue #81).
const trusted: Moment = {
  ...courtyard,
  facts: {
    ...courtyard.facts,
    observed: true,
    weaving: true,
    claim: "known",
    ended: "household",
  },
  lived: [...courtyard.lived, "farmer", "prayer"],
};
// In the court after the wine and the herald, at the foot of the porch.
const hall: Moment = {
  facts: {
    ...courtyard.facts,
    in_court: true,
    met_medon: true,
    met_jars: true,
    jug: "given",
  },
  lived: [...courtyard.lived, "court", "jug", "medon", "jars"],
  x: 6.5,
  z: -80.4,
};
// That evening. The men have gone home, and Penelope is about to come down.
const dusk: Moment = {
  facts: {
    ...hall.facts,
    in_hall: true,
    met_prince: true,
    fed: true,
    struck: true,
    stood: "silent",
    word_sent: true,
    dusk: true,
  },
  lived: [...hall.lived, "hall", "prince", "bread", "footstool", "word"],
  x: 6.2,
  z: -85.3,
};
// She has called the old nurse. Melantho is still there, because he kept to his tale.
const nurse: Moment = {
  facts: {
    ...dusk.facts,
    queen_down: true,
    gave: "cretan",
    clasp: "kept",
    met_queen: true,
  },
  lived: [...dusk.lived, "dusk", "queen"],
  x: 8.15,
  z: -88.5,
};
// The same mornings, but he left the Phaeacians' gold on the beach (issue #28).
const left = (m: Moment): Moment => ({
  ...m,
  facts: { ...m.facts, gifts_hidden: false },
  lived: m.lived.filter((name) => name !== "gifts"),
});
// On the ledge over the farm on trial (issue #171). He hasn't been down there.
const newfarm: Moment = {
  facts: { ...hill.facts, trial: true, way: "goat", met_boy: true, saw_ship: true },
  lived: [...hill.lived, "goat_boy", "headland"],
  x: 9.2,
  z: -51.6,
};
// The morning after it, with the gate in sight. Ossa has sent the suitors' men north.
const newtown: Moment = {
  facts: {
    ...newfarm.facts,
    watched: true,
    met_dogs: true,
    welcomed: true,
    sat_on: "ground",
    met_farmhand: true,
    story: "landed",
    deal: true,
    ossa_at: "back",
    late: true,
    slept: true,
    son: "gone",
    north: true,
    set_out: true,
    met_goatherd: true,
    bore: "endured",
  },
  lived: [...newfarm.lived, "yard_ledge", "yard_down", "yard_sits", "yard_news", "yard_proof", "yard_night"],
  x: 48.8,
  z: -57.5,
};
// The night between them. Eumaeus knows him, and the suitors' men are in the north,
// so his son's ship comes in with nobody watching for it.
const newson: Moment = {
  facts: { ...newtown.facts, claim: "known", asked: true, slips: 2, slipped: "stool cup ", son: "", north: false, set_out: false, met_goatherd: false, bore: "" },
  lived: newtown.lived,
  x: 18.2,
  z: -50.7,
};
const moments: Record<string, Moment> = {
  newfarm,
  newson,
  newtown,
  beach,
  hill,
  fork,
  dogs,
  farm,
  ship,
  reunion,
  road,
  spring,
  alone,
  entrance,
  town,
  palace,
  courtyard,
  trusted,
  hall,
  straight,
  lord,
  dusk,
  nurse,
  gold: left(town),
  goldhall: left(hall),
};

/** The starts the pause menu offers, in the order of the journey. */
export const starts: { key: string; label: string }[] = [
  { key: "beach", label: "The shore, when the mist has lifted" },
  { key: "hill", label: "The shore, after the gifts" },
  { key: "fork", label: "The fork: farm or town" },
  { key: "dogs", label: "Below the farm gate" },
  { key: "farm", label: "The farm gate" },
  { key: "newfarm", label: "The new farm, on trial" },
  { key: "newson", label: "The new farm: your son’s ship" },
  { key: "newtown", label: "The town the morning after, on trial" },
  { key: "ship", label: "Telemachus’s ship" },
  { key: "reunion", label: "The reunion" },
  { key: "road", label: "The road to town" },
  { key: "spring", label: "The spring" },
  { key: "alone", label: "The spring, if you left alone" },
  { key: "entrance", label: "The town entrance" },
  { key: "town", label: "Inside the town wall" },
  { key: "palace", label: "Below the stable doors" },
  { key: "courtyard", label: "The court" },
  { key: "trusted", label: "The court, if Eumaeus knows you" },
  { key: "hall", label: "The foot of the hall" },
  { key: "straight", label: "The hall, if you went straight there" },
  { key: "lord", label: "The court, if you kept your own face" },
  { key: "dusk", label: "Penelope by the fire" },
  { key: "nurse", label: "The old nurse is called" },
  { key: "gold", label: "Inside the town wall, if you left the gold" },
  { key: "goldhall", label: "The foot of the hall, if you left the gold" },
].filter((s) => s.key in moments);

/** Opens the page at one of those starts. It has its own save, so the real journey stays. */
export function playFrom(key: string) {
  const asked = new URLSearchParams(location.search);
  asked.delete("again");
  asked.set("from", key);
  location.search = "?" + asked;
}

/** Where this page keeps its save. A link's moment is put there once. */
export function saveSlot(usual: string) {
  const asked = new URLSearchParams(location.search),
    shore = asked.get("from") === "shore",
    moment = moments[asked.get("from") ?? ""];
  if (!moment && !shore && !asked.has("again")) return usual;
  const slot = usual + ":again";
  if (moment || shore)
    try {
      // The shore is a new journey, with nothing kept.
      if (shore) localStorage.removeItem(slot);
      else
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

/** True when this page is playing a start, with a save apart from his journey. */
export const onCheckpoint = () =>
  new URLSearchParams(location.search).has("again");

/** Leaves the start and opens his real journey, exactly as he left it. */
export function backToJourney() {
  const asked = new URLSearchParams(location.search);
  asked.delete("again");
  asked.delete("from");
  location.href = location.pathname + (asked.size ? "?" + asked : "");
}

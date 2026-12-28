import { Story } from "inkjs";
import script from "../../narrative/climb.json" with { type: "json" };

// The words and what Odysseus has done live in narrative/climb.ink. This keeps
// the facts between scenes, so a save is a plain list of facts and never a
// place inside a script.
export const FACTS = {
  revealed: false,
  gifts_hidden: false,
  saw_cave: false,
  advised: false,
  disguised: false,
  climbed: false,
  way: "",
  saw_face: false,
  saw_ship: false,
  saw_town: false,
  met_herdsman: false,
  met_woman: false,
  met_boy: false,
  watched: false,
  met_dogs: false,
  called: false,
  welcomed: false,
  earshot: false,
  apart: false,
  tale: false,
  kept: 0,
  hushed: false,
  claim: "none",
  word: "quiet",
  suspicion: 0,
  observed: false,
  weaving: false,
  pressed: false,
  apologised: false,
  met_farmhand: false,
  heard: false,
  sat: false,
  staying: false,
  slept: false,
  son: "",
  passed: false,
  spoke_with_son: false,
  confided: false,
  shown: false,
  aged: false,
  early: false,
  turned_back: false,
  away: false,
  ended: "",
  set_out: false,
  met_goatherd: false,
  bore: "",
  at_town: false,
  met_weaver: false,
  met_baker: false,
  met_lad: false,
  saw_hall: false,
  at_palace: false,
  in_court: false,
  jug: "",
  met_medon: false,
  met_jars: false,
  vouched: false,
  in_hall: false,
  met_prince: false,
  fed: false,
  stood: "",
  struck: false,
  word_sent: false,
  saw_altar: false,
  saw_game: false,
  saw_discus: false,
  saw_beasts: false,
  saw_quern: false,
  saw_window: false,
  saw_store: false,
  by_passage: false,
  guarded: false,
  told: false,
  came: "front",
  saw_pourer: false,
  dusk: false,
  queen_down: false,
  gave: "",
  clasp: "",
  met_queen: false,
  lit: "",
  nurse: "",
  met_nurse: false,
  first_light: false,
  thundered: false,
  nurse_out: false,
  swept: false,
  saw_bow: false,
  pigs_in: false,
  son_back: false,
  met_cowherd: false,
  cowherd_knows: "",
  men_in: false,
  feast: false,
};
export type Facts = typeof FACTS;
/** Whether he wears the beggar's face now. A man who kept his own can be given
 * one later, and his son sees him without it. */
export const looksOld = (f: Facts) =>
  f.aged ? f.son !== "chosen" : f.disguised && !f.shown;
/** Melantho has carried his name to the suitors. climb.ink asks the same. */
export const nameOut = (f: Facts) =>
  f.gave === "name" ||
  (f.gave === "cretan" && f.clasp === "kept" && f.nurse === "spoke");
/** Penelope tells a Cretan she trusts what she means to do. climb.ink asks the same. */
export const knowsOfTheBow = (f: Facts) =>
  f.gave === "cretan" && f.clasp === "told";
export type SceneName =
  | "shepherd"
  | "gifts"
  | "cave"
  | "athena"
  | "call_back"
  | "gold_left"
  | "leave_beach"
  | "lost_in_mist"
  | "spring"
  | "headland"
  | "ledge"
  | "town_road"
  | "herdsman"
  | "well"
  | "goat_boy"
  | "dogs"
  | "gate"
  | "farmer"
  | "prayer"
  | "fire"
  | "farmhand"
  | "night"
  | "voyage"
  | "morning"
  | "passing"
  | "footsteps"
  | "message"
  | "visit"
  | "leaves"
  | "reveal"
  | "embrace"
  | "homeward"
  | "east_road"
  | "go_alone"
  | "setout"
  | "melanthius"
  | "town_edge"
  | "weaver"
  | "baker"
  | "lad"
  | "upper"
  | "argos"
  | "court"
  | "jug"
  | "medon"
  | "jars"
  | "hall"
  | "prince"
  | "bread"
  | "footstool"
  | "altar"
  | "draughts"
  | "discus"
  | "beasts"
  | "quern"
  | "window"
  | "store"
  | "passage"
  | "pourer"
  | "chair"
  | "word"
  | "dusk"
  | "queen"
  | "nurse"
  | "before_dawn"
  | "sweepers"
  | "broom"
  | "bowcase"
  | "pigs"
  | "son_walks_in"
  | "cowherd"
  | "men_return";
/** The scenes that ask him something. main.ts must be able to go on with each of
 * them when the page opens, and test:paths fails if one is missing here. */
export const ASKS = [
  "athena",
  "dogs",
  "farmer",
  "farmhand",
  "fire",
  "message",
  "visit",
  "melanthius",
  "jars",
  "footstool",
  "chair",
  "queen",
  "nurse",
  "cowherd",
] as const satisfies readonly SceneName[];
export type Asks = (typeof ASKS)[number];
export type Beat = {
  /** A line to tap through, a line that fades, or a thing he notices. */
  kind: "speech" | "aside" | "sight";
  who: string;
  words: string;
  reveals: boolean;
  /** What a choice will cost him. It stays until it can be read. */
  warns: boolean;
  /** Melanthius's boot lands on this line. */
  kicks: boolean;
  /** What the world does as this line is said: Argos lifts his head, wags, dies. */
  cue: string;
  /** Answers offered with this line. */
  answers: string[];
};

// Reading the script takes long enough to be felt, so it is read twice when the
// page opens and never again: once for questions, and once for scenes.
const asked = new Story(script),
  told = new Story(script);
const tell = (story: Story, facts: Facts) => {
  for (const [key, value] of Object.entries(facts))
    story.variablesState.$(key, value);
};
/** Asks climb.ink for a line of the journal, given what he has done. */
export function recall(facts: Facts) {
  const then = { ...facts };
  return (name: string, ...about: (string | number)[]) => {
    tell(asked, then);
    return String(asked.EvaluateFunction(name, about) ?? "");
  };
}
/** Journeys kept before the journal existed have only their facts. */
export const livedThrough = (f: Facts) =>
  (
    [
      ["shepherd", f.revealed],
      ["cave", f.saw_cave],
      ["gifts", f.gifts_hidden],
      ["athena", f.advised],
      ["leave_beach", f.climbed],
      ["well", f.met_woman],
      ["town_road", f.saw_town],
      ["herdsman", f.met_herdsman],
      ["spring", f.saw_face],
      ["goat_boy", f.met_boy],
      ["headland", f.saw_ship],
      ["ledge", f.watched],
      ["dogs", f.met_dogs],
      ["gate", f.welcomed],
    ] as [SceneName, boolean][]
  )
    .filter(([, done]) => done)
    .map(([name]) => name);

/** Runs one scene. Facts change as its lines are reached. A scene still
 * running when the next one begins is over. */
export function perform(name: SceneName, facts: Facts) {
  const story = told;
  story.ResetState();
  const vars = story.variablesState;
  tell(story, facts);
  vars.$("scene", name);
  story.ChoosePathString("play");
  const next = (): Beat | undefined => {
    let words = "";
    while (!words && story.canContinue) words = story.Continue()?.trim() ?? "";
    for (const key of Object.keys(facts) as (keyof Facts)[])
      Object.assign(facts, { [key]: vars.$(key) });
    if (!words) return undefined;
    const tags = story.currentTags ?? [],
      named = (tag: string) =>
        tags.find((t) => t.startsWith(tag + ":"))?.slice(tag.length + 1);
    const speaker = named("speaker"),
      aside = named("aside");
    if (!speaker && !aside && !tags.includes("sight"))
      throw Error(`climb.ink: nobody says "${words}"`);
    return {
      kind: speaker ? "speech" : aside ? "aside" : "sight",
      who: speaker ?? aside ?? "",
      words,
      reveals: tags.includes("reveal"),
      warns: tags.includes("warning"),
      kicks: tags.includes("kick"),
      cue: named("cue") ?? "",
      answers: story.canContinue
        ? []
        : story.currentChoices.map((choice) => choice.text),
    };
  };
  return { next, answer: (i: number) => story.ChooseChoiceIndex(i) };
}

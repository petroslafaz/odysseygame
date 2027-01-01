import { Story } from "inkjs";
import script from "../../narrative/climb.json" with { type: "json" };

// The words and what Odysseus has done live in narrative/climb.ink. This keeps
// the facts between scenes, so a save is a plain list of facts and never a
// place inside a script.
export const FACTS = {
  revealed: false,
  counted: false,
  gold_told: false,
  gifts_hidden: false,
  saw_cave: false,
  advised: false,
  hailed: "",
  disguised: false,
  climbed: false,
  athena_gone: false,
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
  caught: false,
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
  queen_heard: false,
  dared: false,
  irus: "",
  rebuked: false,
  saw_altar: false,
  saw_game: false,
  saw_discus: false,
  saw_beasts: false,
  saw_quern: false,
  saw_window: false,
  saw_store: false,
  by_passage: false,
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
  trial: false,
  noticed: 0,
  sat_on: "",
  story: "",
  ossa_at: "yard",
  wants_news: false,
  doubts: false,
  deal: false,
  asked: false,
  hoped: false,
  slip: "",
  slips: 0,
  slipped: "",
  north: false,
  let_in: "",
  late: false,
};
export type Facts = typeof FACTS;
/** Whether he wears the beggar's face now. A man who kept his own can be given
 * one later, and his son sees him without it. */
export const looksOld = (f: Facts) =>
  f.aged ? f.son !== "chosen" : f.disguised && !f.shown;
export type SceneName =
  | "treasure"
  | "shepherd"
  | "gifts"
  | "cave"
  | "gold"
  | "hail"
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
  | "caught"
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
  | "listens"
  | "word"
  | "irus"
  | "bout"
  | "measure"
  | "bout_soft"
  | "bout_won"
  | "bout_hard"
  | "rebuke"
  | "dusk"
  | "queen"
  | "nurse"
  | "yard_ledge"
  | "yard_dogs"
  | "yard_down"
  | "yard_through"
  | "yard_welcome"
  | "yard_sits"
  | "yard_call"
  | "yard_news"
  | "yard_back"
  | "yard_proof"
  | "yard_hope"
  | "yard_slip"
  | "yard_covers"
  | "yard_gives"
  | "yard_away"
  | "yard_joins"
  | "yard_name"
  | "yard_leaves"
  | "yard_catch"
  | "yard_late"
  | "yard_night"
  | "yard_meets"
  | "yard_blurts"
  | "yard_swallows"
  | "yard_rises"
  | "yard_sends"
  | "yard_road"
  | "yard_gate"
  | "yard_square"
  | "yard_above";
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
  "queen",
  "nurse",
  "yard_news",
  "yard_proof",
  "yard_hope",
  "yard_name",
  "yard_catch",
  "yard_meets",
  "yard_gate",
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
/** What climb.ink has a name for. A name that is missing there stops the game at
 * once, and test:words asks for every one. */
export const WRITTEN = {
  place: [
    "unknown",
    "sea",
    "bay",
    "cave",
    "hill",
    "headland",
    "pool",
    "farm",
    "farm_dawn",
    "road",
    "road_spring",
    "town_wall",
    "town",
    "below_palace",
    "stable_doors",
    "court",
    "hall",
    "hall_dusk",
  ],
  prompt: [
    "shepherd",
    "athena",
    "gifts",
    "herdsman",
    "eumaeus",
    "farmhand",
    "stop_farmhand",
    "fire",
    "join",
    "telemachus",
    "hound",
    "jug",
    "penelope",
    "goatskin",
    "stool",
    "stay_down",
    "take_cup",
    "give_cup",
    "ossa",
    "stop_ossa",
    "answer_ossa",
    "lie_down",
    "irus",
    "strike",
    "strike_longer",
  ],
  moment: [
    "mist",
    "hill",
    "gate",
    "evening",
    "morning",
    "alone",
    "road",
    "fork",
    "irus",
    "dusk",
  ],
} as const;
type Written = typeof WRITTEN;
export type Place = Written["place"][number];
export type Moment = Written["moment"][number];
const read = new Map<string, string>();
/** Words that depend on no fact, so each is read once however often it is shown. */
export function written<K extends keyof Written>(
  kind: K,
  id: Written[K][number],
): string {
  const key = `${kind} ${id}`;
  let words = read.get(key);
  if (words === undefined) {
    words = recall(FACTS)(kind, id);
    if (!words) throw Error(`climb.ink has no ${key}`);
    read.set(key, words);
  }
  return words;
}
export type Someone = {
  id: string;
  name: string;
  /** Who that is. */
  about: string;
  /** What he makes of Odysseus now, or nothing. */
  knows: string;
  /** Why there is no face to show yet. Empty once he has set eyes on them. */
  unseen: string;
  /** Whether he knows them from inside the house. */
  indoors: boolean;
};
/** Everyone he has met or heard of so far, from the entries in climb.ink. */
export function peopleHeKnows(facts: Facts): Someone[] {
  const ask = recall(facts),
    met: Someone[] = [];
  for (let i = 0, id; (id = ask("people", i)); i++) {
    const [name, about, knows] = ask("journal_person", id).split(" / ");
    if (name)
      met.push({
        id,
        name,
        about,
        knows,
        unseen: ask("not_seen", id),
        indoors: ask("indoors", id) === "true",
      });
  }
  return met;
}
/** Journeys kept before the journal existed have only their facts. */
export const livedThrough = (f: Facts) =>
  (
    [
      ["treasure", f.counted],
      ["shepherd", f.revealed],
      ["cave", f.saw_cave],
      ["gifts", f.gifts_hidden],
      ["athena", f.advised],
      ["leave_beach", f.climbed],
      ["well", f.met_woman],
      ["town_road", f.saw_town],
      ["hail", !!f.hailed],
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

// The story map (/story/): which scenes a journey comes to, and what is said there.
// Every word comes from climb.ink, run scene by scene as the game runs it. Where a
// scene stands, what it leads to and which choices it has are written here by hand,
// so tests/logic/map.test.mjs fails when a scene in climb.ink is missing.
import {
  FACTS,
  looksOld,
  peopleHeKnows,
  perform,
  recall,
  written,
  type Facts,
  type SceneName,
} from "../climb/journey.ts";

// ── Places: name, from climb.ink, colour, colour of its heading
export const ZONES: [name: string, ground: string, ink: string][] = [
  [written("place", "bay"), "#1f7188", "#fff7df"],
  [written("place", "hill"), "#d9b670", "#2c2431"],
  [written("place", "farm"), "#8b9a55", "#1d2413"],
  [written("place", "farm_dawn"), "#e59f78", "#2c2431"],
  [written("place", "road"), "#cfa765", "#2c2431"],
  [written("place", "town"), "#efe0bd", "#2c2431"],
  [written("place", "court"), "#b9634a", "#fff7df"],
  [written("place", "hall"), "#80506b", "#fff7df"],
  [written("place", "hall_dusk"), "#33406b", "#fff7df"],
];
const L = 26,
  R = 70,
  M = 48;
const STOP = ["stop", "pass"];
type Scene = [zone: number, row: number, x: number, choices?: string[]];
export const SCENES: Record<string, Scene> = {
  wake: [0, 0, M],
  mist: [0, 1, L, STOP],
  shepherd: [0, 1, R],
  gifts: [0, 2, L, ["hide", "leave"]],
  cave: [0, 2, R, STOP],
  athena: [0, 3, M, ["beggar", "own", "none"]],
  climb: [0, 4, M, ["goat", "road"]],
  goat_boy: [1, 0, L, STOP],
  well: [1, 0, R, STOP],
  headland: [1, 1, L, STOP],
  herdsman: [1, 1, R, STOP],
  ledge: [1, 2, L, STOP],
  spring: [1, 2, R, STOP],
  fork: [1, 3, R, ["farm", "town"]],
  dogs: [2, 0, M, ["crouch", "call"]],
  gate: [2, 1, M],
  prayer: [2, 2, L, STOP],
  farmer: [2, 2, R, ["silent", "crete", "lad", "alone", "scar"]],
  farmhand: [2, 3, L, ["let", "pay", "hear", "pass"]],
  fire: [2, 3, R, ["queen", "loyal", "both", "sorry", "sit", "pass"]],
  again: [2, 4, L, ["pass", "scar"]],
  evening: [2, 4, R, ["stay", "go"]],
  night: [2, 5, M],
  voyage: [3, 0, M],
  passing: [3, 1, L, STOP],
  footsteps: [3, 1, R, ["sit", "go"]],
  message: [3, 2, L, ["tell", "hush"]],
  visit: [3, 2, R, ["tell", "let"]],
  leaves: [3, 3, L],
  reveal: [3, 3, R],
  homeward: [3, 4, R],
  ended: [3, 5, M],
  setout: [4, 0, L],
  alone: [4, 0, R],
  melanthius: [4, 1, L, ["quiet", "answer"]],
  caught: [4, 1, R],
  edge: [5, 0, M],
  weaver: [5, 1, L, STOP],
  baker: [5, 1, R, STOP],
  lad: [5, 2, L, STOP],
  upper: [5, 2, R],
  argos: [5, 3, M],
  court: [6, 0, M],
  yard: [6, 1, L, STOP],
  jug: [6, 1, R, ["pass", "stop"]],
  medon: [6, 2, L],
  jars: [6, 2, R, ["vouch", "quiet"]],
  passage: [6, 3, M, ["front", "door"]],
  hall: [7, 0, M],
  prince: [7, 1, L, STOP],
  bread: [7, 1, R],
  pourer: [7, 2, L, STOP],
  footstool: [7, 2, R, ["quiet", "answer"]],
  listens: [7, 3, L],
  word: [7, 3, R],
  irus: [7, 4, M, ["light", "hard"]],
  rebuke: [7, 5, M],
  dusk: [8, 0, M],
  queen: [8, 1, M, ["clasp", "cretan", "name", "both"]],
  nurse: [8, 2, M, ["hold", "whisper", "speak", "caught", "shown"]],
  end: [8, 3, M],
};
const read = new Map<string, string>();
/** What climb.ink writes for the map alone. */
function mapped(name: string, ...about: string[]) {
  const key = [name, ...about].join(" ");
  let words = read.get(key);
  if (words === undefined)
    read.set(key, (words = recall(FACTS)(name, ...about)));
  return words;
}
export const title = (id: string) => mapped("scene_title", id);
/** What he did there, under the title. */
export const did = (id: string, choice = "") => mapped("did", id, choice);
export const unless = (id: string, choice: string) =>
  mapped("unless", id, choice);
export const silent = (id: string) => mapped("silent", id);
/** What he does there, where the game has no button for it. */
export const deed = (id: string, choice: string) => mapped("deed", id, choice);
export const LINES =
  `wake-mist wake-shepherd mist-shepherd shepherd-gifts shepherd-cave gifts-athena cave-athena athena-climb climb-goat_boy climb-well
goat_boy-headland headland-ledge ledge-dogs well-herdsman herdsman-spring spring-fork fork-dogs dogs-gate gate-prayer gate-farmer prayer-farmhand farmer-fire
farmhand-again fire-evening again-evening evening-night night-voyage voyage-passing voyage-footsteps passing-footsteps footsteps-message message-visit visit-leaves visit-reveal
reveal-homeward leaves-ended homeward-ended ended-setout setout-melanthius alone-melanthius melanthius-caught melanthius-edge edge-weaver edge-baker weaver-lad baker-upper lad-argos upper-argos
argos-court court-yard court-jug yard-medon jug-jars medon-passage jars-passage passage-hall hall-prince hall-bread prince-pourer bread-footstool pourer-footstool footstool-listens listens-word word-irus irus-rebuke rebuke-dusk dusk-queen queen-nurse nurse-end`
    .split(/\s+/)
    .map((e) => e.split("-"));
export const LANE = ["fork", "evening", "footsteps"]; // these can leave for town alone

export type Choices = Record<string, string>;
export const HOMER: Choices = {
  mist: "pass",
  gifts: "hide",
  athena: "beggar",
  climb: "goat",
  fork: "farm",
  dogs: "crouch",
  farmer: "crete",
  farmhand: "hear",
  fire: "queen",
  again: "pass",
  evening: "stay",
  passing: "pass",
  footsteps: "sit",
  message: "tell",
  visit: "tell",
  melanthius: "quiet",
  jug: "pass",
  jars: "vouch",
  passage: "front",
  footstool: "answer",
  irus: "light",
  queen: "clasp",
  nurse: "hold",
};
for (const [id, n] of Object.entries(SCENES))
  if (n[3]?.includes("stop") && !HOMER[id]) HOMER[id] = "stop";
export const JOURNEYS: [name: string, choices: Choices][] = [
  ["Closest to Homer", {}],
  [
    "Straight to town, as yourself",
    { gifts: "leave", athena: "own", climb: "road", fork: "town" },
  ],
  ["Eumaeus knows you", { farmer: "scar", passage: "door" }],
  [
    "A dangerous rumour",
    { farmer: "lad", farmhand: "let", melanthius: "answer" },
  ],
  [
    "Your son doesn’t trust you",
    { farmer: "silent", fire: "loyal", message: "hush" },
  ],
  ["Your son never knows you", { visit: "let" }],
  ["Home alone before he arrives", { gifts: "leave", evening: "go" }],
];

// ── Running the story
/** Something said, thought or answered. */
export type Line = {
  text: string;
  who?: string;
  pick?: boolean;
  big?: boolean;
};
/** The scenes he comes to, in order: what is said, what he really did there, and
 * the facts once it is over. */
export type Journey = Record<
  string,
  { lines: Line[]; did: string; name?: string; facts: Facts }
>;
type Changes = { words: string[]; gained: string[]; lost: string[] };
type Act = { lines: Line[]; picks: boolean[]; now: Facts };

/** Scenes played so far, for the test. */
export const performed = new Set<string>();
const played = new Map<string, Act>();
// Journeys share most of their scenes, so each is played once for the same facts.
function act(scene: string, facts: Facts, answers: RegExp[]) {
  const key = scene + JSON.stringify(facts) + answers.join();
  let was = played.get(key);
  if (!was) {
    const now = { ...facts },
      left = [...answers],
      lines: Line[] = [],
      picks: boolean[] = [];
    // A scene that climb.ink doesn't have says nothing.
    const told = perform(scene as SceneName, now);
    for (let beat; (beat = told.next());) {
      lines.push({ who: beat.who, text: beat.words });
      if (!beat.answers.length) continue;
      const want = left.shift(),
        found = want ? beat.answers.findIndex((a) => want.test(a)) : -1;
      const i = found < 0 ? beat.answers.length - 1 : found;
      picks.push(found >= 0);
      lines.push({ pick: true, text: beat.answers[i] });
      told.answer(i);
    }
    if (played.size > 6000) played.clear();
    played.set(key, (was = { lines, picks, now }));
  }
  performed.add(scene);
  Object.assign(facts, was.now);
  return was;
}
const ask = (facts: Facts, name: string, ...about: number[]) =>
  recall(facts)(name, ...about);
const FARMER: Record<string, [near: boolean, answer: RegExp]> = {
  silent: [true, /Say nothing/],
  crete: [true, /Crete/],
  lad: [true, /my name/],
  alone: [false, /my name/],
  scar: [false, /scar/],
};
const FIRE: Record<string, RegExp[]> = {
  queen: [/Penelope/, /Get up/],
  loyal: [/loyal/, /Get up/],
  both: [/Penelope/, /loyal/, /Get up/],
  sorry: [/loyal/, /sorry/, /Get up/],
  sit: [/Get up/],
};
const YARD = [
  "altar",
  "draughts",
  "discus",
  "beasts",
  "quern",
  "window",
  "store",
];

/** One journey: which scenes he comes to, what is said there, and what he really did. */
export function walk(ch: Choices): Journey {
  const f = { ...FACTS },
    at: Journey = {};
  const put = (id: string, did = ch[id], lines: Line[] = []) =>
    (at[id] = { lines, did, facts: { ...f } });
  const run = (id: string, scene: string, ...answers: RegExp[]) => {
    const { lines, picks } = act(scene, f, answers);
    if (!at[id]) put(id);
    at[id].lines = at[id].lines.concat(lines);
    at[id].facts = { ...f };
    return picks;
  };
  const maybe = (id: string, ...scenes: string[]) => {
    put(id);
    if (ch[id] !== "pass") for (const s of scenes) run(id, s);
  };

  put(
    "wake",
    undefined,
    [0, 1, 2].map((i) => ({ who: "", text: ask(f, "intro", i) })),
  );
  run("wake", "treasure");
  maybe("mist", "lost_in_mist");
  run("shepherd", "shepherd");
  put("gifts");
  run("gifts", "gold");
  if (ch.gifts === "hide") run("gifts", "gifts");
  maybe("cave", "cave");
  put("athena");
  if (ch.athena !== "none")
    run("athena", "athena", ch.athena === "own" ? /as I am/ : /old beggar/);
  // What he would leave undone comes to him at the foot of the steps.
  if (!f.advised) run("climb", "call_back");
  else if (!f.gifts_hidden) run("climb", "gold_left");
  run("climb", "leave_beach");
  let alone = false;
  if (ch.climb === "goat") {
    f.way = "goat";
    for (const s of ["goat_boy", "headland", "ledge"]) maybe(s, s);
  } else {
    f.way = "road";
    maybe("well", "well");
    // He calls out to whoever comes by, and says more if he is asked.
    put("herdsman");
    run("herdsman", "hail");
    maybe("herdsman", "herdsman");
    maybe("spring", "spring");
    run("fork", "town_road");
    alone = ch.fork === "town";
    if (alone) f.way = "";
  }
  if (!alone) {
    run("dogs", "dogs", ch.dogs === "call" ? /Call/ : /Crouch/);
    run("gate", "gate");
    maybe("prayer", "prayer");
    const [near, words] = FARMER[ch.farmer];
    f.earshot = near;
    if (!run("farmer", "farmer", words)[0]) {
      // Not offered to him now: he does the nearest thing the story allows.
      f.kept = 0;
      const other = ch.farmer === "scar" ? "alone" : "scar";
      put("farmer", other);
      run("farmer", "farmer", FARMER[other][1]);
    }
    f.earshot = false;
    const off = f.word === "overheard";
    put(
      "farmhand",
      off
        ? ch.farmhand === "pay" || ch.farmhand === "pass"
          ? ch.farmhand
          : "let"
        : ch.farmhand === "pass"
          ? "pass"
          : "hear",
    );
    if (at.farmhand.did !== "pass")
      run(
        "farmhand",
        "farmhand",
        at.farmhand.did === "pay" ? /silver/ : /Let him/,
      );
    put(
      "fire",
      f.claim === "known" && /loyal|sorry/.test(ch.fire)
        ? "sit"
        : f.claim === "known" && ch.fire === "both"
          ? "queen"
          : ch.fire,
    );
    if (ch.fire !== "pass") run("fire", "fire", ...FIRE[at.fire.did]);
    put(
      "again",
      ch.again === "scar" && ask(f, "can_prove") === "true" ? "scar" : "pass",
    );
    if (at.again.did === "scar") run("again", "farmer", /scar/);
    put("evening");
    if (ch.evening === "go") {
      run("evening", "east_road");
      alone = true;
    } else {
      run("evening", "fire", /Stay here/);
      f.staying = false;
      run("night", "night");
      run("voyage", "voyage");
      run("voyage", "morning");
      maybe("passing", "passing");
      run("footsteps", "footsteps");
      if (ch.footsteps === "go") {
        run("footsteps", "east_road");
        alone = true;
      } else {
        const told = run(
          "message",
          "message",
          ch.message === "tell" ? /Tell him|Warn him/ : /Say nothing/,
        );
        at.message.did = told[0] ? ch.message : "hush";
        run(
          "visit",
          "visit",
          ch.visit === "tell" ? /my own face|tell him/ : /Let him go/,
        );
        if (f.son === "chosen") {
          run("reveal", "reveal");
          run("reveal", "embrace");
          run("homeward", "homeward");
        } else {
          at.visit.did = "let";
          run("leaves", "leaves");
        }
        put("ended", undefined, card("ending_card", f));
        at.ended.name = at.ended.lines[0].text;
      }
    }
  }
  if (alone) run("alone", "go_alone");
  run(alone ? "alone" : "setout", "setout");
  run(
    "melanthius",
    "melanthius",
    ch.melanthius === "answer" ? /Answer/ : /Say nothing/,
  );
  if (!looksOld(f)) {
    // Melanthius knows him, and the journey ends before the gate.
    at.melanthius.did = "none";
    run("caught", "caught");
    at.caught.lines = at.caught.lines.concat(card("caught_card", f));
    at.caught.name = card("caught_card", f)[0].text;
    return at;
  }
  run("edge", "town_edge");
  maybe("weaver", "weaver");
  maybe("baker", "baker");
  maybe("lad", "lad");
  run("upper", "upper");
  run("argos", "argos");
  run("court", "court");
  maybe("yard", ...YARD);
  maybe("jug", "jug");
  run("medon", "medon");
  const stopped = run(
    "jars",
    "jars",
    ch.jars === "vouch" ? /Say that/ : /Say nothing/,
  );
  if (!stopped.length) at.jars.did = "none";
  const open = ask(f, "trusted") === "true";
  put("passage", ch.passage === "door" && open ? "door" : "front");
  run("passage", "passage");
  f.came = at.passage.did;
  run("hall", "hall");
  if (!f.away) maybe("prince", "prince");
  run("bread", "bread");
  maybe("pourer", "pourer");
  run(
    "footstool",
    "footstool",
    ch.footstool === "answer" ? /Answer/ : /Say nothing/,
  );
  run("listens", "listens");
  run("word", "word");
  for (const scene of ["irus", "bout", "measure"]) run("irus", scene);
  run("irus", ch.irus === "hard" ? "bout_hard" : "bout_won");
  run("rebuke", "rebuke");
  f.dusk = true;
  run("dusk", "dusk");
  run(
    "queen",
    "queen",
    /name|both/.test(ch.queen) ? /Odysseus/ : /Cretan/,
    /clasp|both/.test(ch.queen) ? /Describe/ : /too long/,
  );
  run(
    "nurse",
    "nurse",
    /caught|shown/.test(ch.nurse) ? /Stay in/ : /Turn away/,
    ch.nurse === "hold"
      ? /Cover/
      : /speak|shown/.test(ch.nurse)
        ? /Let her/
        : /Whisper/,
  );
  put("end", undefined, card("town_card", f));
  return at;
}
/** The buttons he presses there for this choice, in order. Getting up from the fire
 * ends every talk there, so it tells the choices apart from nothing. */
export const pressed = (at: Journey, id: string) =>
  at[id].lines
    .filter((l) => l.pick && !(id === "fire" && /Get up/.test(l.text)))
    .map((l) => l.text);
/** The buttons for this choice on this journey, if he can make it there. */
function buttons(id: string, option: string, journey: Choices) {
  const at = walk({ ...journey, [id]: option });
  return at[id]?.did === option ? pressed(at, id).join(" · ") : "";
}
/** The words of a choice: the game's own buttons on this journey. When this journey
 * doesn't have them, those of the nearest that does: one other choice changed, or
 * else a ready-made journey. */
export function choice(id: string, option: string, journey: Choices): string {
  const own = deed(id, option);
  if (own) return own;
  let words = buttons(id, option, journey);
  for (const k in SCENES)
    for (const other of SCENES[k][3] ?? [])
      if (!words && k !== id && other !== journey[k])
        words = buttons(id, option, { ...journey, [k]: other });
  for (const [, set] of JOURNEYS)
    words ||= buttons(id, option, { ...HOMER, ...set });
  if (!words && journey !== HOMER) return choice(id, option, HOMER);
  return words && words + mapped("manner", id, option);
}
/** What people make of Odysseus by the end of this scene, and whether that is
 * since the scene before it. */
export function known(journey: Journey, id: string) {
  const order = Object.keys(journey),
    before = journey[order[order.indexOf(id) - 1]],
    then = new Map(
      before && peopleHeKnows(before.facts).map((p) => [p.id, p.knows]),
    );
  return peopleHeKnows(journey[id].facts)
    .filter((p) => p.knows)
    .map((p) => ({ ...p, fresh: then.get(p.id) !== p.knows }));
}
const card = (name: string, f: Facts): Line[] =>
  ask(f, name)
    .split(" / ")
    .map((text, i) => ({ who: "", text, big: !i }));
export const same = (a: Line[], b: Line[]) =>
  a.map((l) => l.text).join("|") === b.map((l) => l.text).join("|");
/** Scenes on both journeys whose words differ, scenes gained, and scenes lost. */
export function compare(a: Journey, b: Journey, but: string): Changes {
  const out: Changes = { words: [], gained: [], lost: [] };
  for (const id in SCENES) {
    if (id === but) continue;
    if (a[id] && b[id]) {
      if (!same(a[id].lines, b[id].lines)) out.words.push(id);
    } else if (b[id]) out.gained.push(id);
    else if (a[id]) out.lost.push(id);
  }
  return out;
}

// The story map (/story/): which scenes a journey comes to, and what is said there.
// Every word comes from climb.ink, run scene by scene as the game runs it. The
// places, the order and the names of the choices are written here by hand, so
// tests/logic/map.test.mjs fails when a scene in climb.ink is missing.
import {
  FACTS,
  looksOld,
  nameOut,
  perform,
  recall,
  type Facts,
  type SceneName,
} from "../climb/journey.ts";

// ── Places: name, colour, colour of its heading
export const ZONES: [name: string, ground: string, ink: string][] = [
  ["The beach", "#1f7188", "#fff7df"],
  ["The hill", "#d9b670", "#2c2431"],
  ["Eumaeus’s farm", "#8b9a55", "#1d2413"],
  ["The farm at dawn", "#e59f78", "#2c2431"],
  ["The road to town", "#cfa765", "#2c2431"],
  ["The town", "#efe0bd", "#2c2431"],
  ["The palace court", "#b9634a", "#fff7df"],
  ["The hall", "#80506b", "#fff7df"],
  ["The hall at dusk", "#33406b", "#fff7df"],
  ["The court at first light", "#e8b48c", "#2c2431"],
];
const L = 26,
  R = 70,
  M = 48;
/** What he can do in a scene: [label on the map, what he does, why he can't]. */
type Options = Record<string, [label: string, does: string, unless?: string]>;
type Scene = [
  zone: number,
  row: number,
  x: number,
  title: string,
  options?: Options,
];
const stop = (label: string, past = "Walk past"): Options => ({
  stop: ["", label],
  pass: ["Not visited", past],
});
export const SCENES: Record<string, Scene> = {
  wake: [0, 0, M, "Wake on the shore"],
  mist: [
    0,
    1,
    L,
    "Lost in the mist",
    stop("Look for a way up first", "Go straight to the shepherd"),
  ],
  shepherd: [0, 1, R, "The shepherd is Athena"],
  gifts: [
    0,
    2,
    L,
    "The gold",
    {
      hide: ["Hidden in the cave", "Carry it to the cave"],
      leave: ["Left on the beach", "Leave it on the beach"],
    },
  ],
  cave: [0, 2, R, "The Nymphs’ cave", stop("Look round the cave")],
  athena: [
    0,
    3,
    M,
    "Athena’s advice",
    {
      beggar: ["An old beggar’s face", "Give me a face no one knows"],
      own: ["Your own face", "I’ll go as I am"],
      none: ["You don’t ask her", "Leave without talking to her"],
    },
  ],
  climb: [
    0,
    4,
    M,
    "Leave the beach",
    {
      goat: ["By the goat path", "Take the goat path"],
      road: ["By the road", "Take the road"],
    },
  ],
  goat_boy: [
    1,
    0,
    L,
    "Boy with goats",
    stop("Pass close to him", "Keep away from him"),
  ],
  well: [1, 0, R, "Woman at the well", stop("Stop at the well")],
  headland: [1, 1, L, "The headland", stop("Walk out and look at the sea")],
  spring: [1, 1, R, "Your face in the spring", stop("Look into the water")],
  ledge: [1, 2, L, "Ledge over the farm", stop("Stop and watch Eumaeus")],
  herdsman: [1, 2, R, "Man driving a boar", stop("Speak to him")],
  fork: [
    1,
    3,
    R,
    "Farm or town?",
    {
      farm: ["On to the farm", "Go up to Eumaeus’s farm"],
      town: ["Straight to town", "Go straight to town, alone"],
    },
  ],
  dogs: [
    2,
    0,
    M,
    "The dogs",
    {
      crouch: ["You crouch", "Crouch low"],
      call: ["You call for help", "Call for help"],
    },
  ],
  gate: [2, 1, M, "Eumaeus at the gate"],
  prayer: [2, 2, L, "Eumaeus prays", stop("Stand near while he prays")],
  farmer: [
    2,
    2,
    R,
    "“Who are you?”",
    {
      silent: ["You say nothing", "Say nothing"],
      crete: ["“I’m from Crete”", "Tell him I’m from Crete"],
      lad: [
        "Your name, overheard",
        "Tell him my name while the farmhand can hear",
      ],
      alone: [
        "Your name, alone",
        "Tell him my name, away from the farmhand",
        "In your own face, or once you have heard him pray, you show the scar instead.",
      ],
      scar: [
        "You show the scar",
        "Show him my scar, away from the farmhand",
        "He isn’t ready yet. First hear him pray, or go in your own face.",
      ],
    },
  ],
  farmhand: [
    2,
    3,
    L,
    "The farmhand",
    {
      let: [
        "",
        "Let him go to town",
        "He only runs to town if he has overheard your name.",
      ],
      pay: [
        "You pay for silence",
        "Give him my silver to keep quiet",
        "He only needs paying if he has overheard your name.",
      ],
      hear: [
        "He tells you the news",
        "Speak to him",
        "He has overheard your name, and he is off to town with it.",
      ],
      pass: ["Not visited", "Walk past"],
    },
  ],
  fire: [
    2,
    3,
    R,
    "By the fire",
    {
      queen: ["About Penelope", "Ask about Penelope"],
      loyal: [
        "Who is loyal?",
        "Ask who is loyal to her",
        "Once he knows you, there is no need to ask.",
      ],
      both: [
        "Penelope, then loyalty",
        "Ask about Penelope, then who is loyal",
        "Once he knows you, there is no need to ask.",
      ],
      sorry: [
        "You ask, then apologise",
        "Ask who is loyal, then say I’m sorry",
        "Once he knows you, there is no need to ask.",
      ],
      sit: ["You just sit", "Sit, and ask nothing"],
      pass: ["Not visited", "Walk past"],
    },
  ],
  again: [
    2,
    4,
    L,
    "Back to Eumaeus",
    {
      pass: ["You don’t go back", "Don’t talk to him again"],
      scar: [
        "You show the scar",
        "Go back, and show him my scar",
        "Not now. Either he knows already, or he isn’t ready to look.",
      ],
    },
  ],
  evening: [
    2,
    4,
    R,
    "Evening",
    {
      stay: ["You stay the night", "Stay here for the night"],
      go: ["You leave alone", "Take the road to town alone"],
    },
  ],
  night: [2, 5, M, "Night at the farm"],
  voyage: [3, 0, M, "Telemachus lands"],
  passing: [
    3,
    1,
    L,
    "Your son on the road",
    stop("Walk out and pass him", "Wait at the farm"),
  ],
  footsteps: [
    3,
    1,
    R,
    "Telemachus arrives",
    {
      sit: ["You sit with them", "Sit down with them"],
      go: ["You leave alone", "Take the road to town alone"],
    },
  ],
  message: [
    3,
    2,
    L,
    "Alone with your son",
    {
      tell: [
        "You tell what you know",
        "Tell him what I’ve learned",
        "You have learned nothing he needs. The farmhand and the fire have news.",
      ],
      hush: ["You say nothing", "Say nothing"],
    },
  ],
  visit: [
    3,
    2,
    R,
    "Athena comes back",
    {
      tell: [
        "You’ll tell him",
        "Tell him who I am",
        "He won’t stay. You gave them too many reasons to doubt you.",
      ],
      let: ["You let him go", "Let him go"],
    },
  ],
  leaves: [3, 3, L, "He leaves for town"],
  reveal: [3, 3, R, "Father and son"],
  homeward: [3, 4, R, "Eumaeus returns"],
  ended: [3, 5, M, "How the farm ends"],
  setout: [4, 0, L, "Down with Eumaeus"],
  alone: [4, 0, R, "Down alone"],
  melanthius: [
    4,
    1,
    M,
    "Melanthius’s kick",
    {
      quiet: [
        "You take it",
        "Say nothing",
        "He doesn’t kick a man who looks like a lord.",
      ],
      answer: [
        "You answer him",
        "Answer him, quietly",
        "He doesn’t kick a man who looks like a lord.",
      ],
    },
  ],
  edge: [5, 0, M, "The town gate"],
  weaver: [5, 1, L, "The weaver", stop("Go by her door")],
  baker: [5, 1, R, "The baker", stop("Go by her door")],
  lad: [5, 2, L, "Boy with two goats", stop("Go near him")],
  upper: [5, 2, R, "Your own walls"],
  argos: [5, 3, M, "Argos"],
  court: [6, 0, M, "Your own court"],
  yard: [
    6,
    1,
    L,
    "Look round the court",
    stop("Look at everything", "Go straight on"),
  ],
  jug: [
    6,
    1,
    R,
    "The jug of wine",
    {
      pass: ["Not carried", "Leave it"],
      stop: ["You carry it", "Carry it for the servant"],
    },
  ],
  medon: [6, 2, L, "Medon the herald"],
  jars: [
    6,
    2,
    R,
    "Melanthius again",
    {
      vouch: [
        "You name who brought you",
        "Say who brought me",
        "He doesn’t stop you this time.",
      ],
      quiet: [
        "You keep walking",
        "Say nothing, and keep walking",
        "He doesn’t stop you this time.",
      ],
    },
  ],
  passage: [
    6,
    3,
    M,
    "Which door?",
    {
      front: ["By the front", "Go in by the front"],
      door: [
        "By the servants’ door",
        "Go in by the servants’ door",
        "Only if Eumaeus and Telemachus both know you, and trust you.",
      ],
    },
  ],
  hall: [7, 0, M, "Into the hall"],
  prince: [
    7,
    1,
    L,
    "Telemachus in the hall",
    stop("Go near him", "Keep away from him"),
  ],
  bread: [7, 1, R, "Begging for bread"],
  pourer: [7, 2, L, "Maid with the wine", stop("Watch her")],
  footstool: [
    7,
    2,
    R,
    "Antinous’s stool",
    {
      quiet: ["You say nothing", "Say nothing"],
      answer: ["You answer him", "Answer him, quietly"],
    },
  ],
  chair: [
    7,
    3,
    L,
    "A chair from Antinous",
    {
      cretan: ["“I’m a Cretan”", "Say I’m a Cretan, on my way home"],
      refuse: ["You refuse your name", "Refuse to give my name"],
    },
  ],
  word: [
    7,
    3,
    R,
    "Word to Penelope",
    {
      maid: ["The maid by the stair", "Ask the maid by the stair"],
      wine: ["The wrong maid first", "Ask the maid with the wine first"],
    },
  ],
  dusk: [8, 0, M, "Penelope comes down"],
  queen: [
    8,
    1,
    M,
    "“Tell me who you are”",
    {
      clasp: [
        "A Cretan, and the clasp",
        "Say I’m a Cretan, and describe the clasp",
      ],
      cretan: [
        "A Cretan who forgets",
        "Say I’m a Cretan, and that it was too long ago",
      ],
      name: ["Your name", "Tell her I’m Odysseus, and that I don’t remember"],
      both: [
        "Your name, and the clasp",
        "Tell her I’m Odysseus, and describe the clasp",
      ],
    },
  ],
  nurse: [
    8,
    2,
    M,
    "The nurse finds the scar",
    {
      hold: [
        "A hand over her mouth",
        "Turn from the fire, and cover her mouth",
      ],
      whisper: ["A whisper", "Turn from the fire, and whisper to her"],
      speak: ["She tells Penelope", "Turn from the fire, and let her speak"],
      caught: [
        "A whisper, in the light",
        "Stay in the light, and whisper to her",
      ],
      shown: [
        "She tells her, in the light",
        "Stay in the light, and let her speak",
      ],
    },
  ],
  waking: [9, 0, M, "Thunder from a clear sky"],
  broom: [
    9,
    1,
    L,
    "The nurse with a broom",
    stop("Go to her, and ask about the key"),
  ],
  mill: [9, 1, R, "The last woman at the mill", stop("Pass near her")],
  pigs: [
    9,
    2,
    L,
    "Eumaeus and three pigs",
    {
      nothing: ["Nothing", "Say nothing about the king"],
      ask: ["Who is that man?", "Ask who the man with the heifer is"],
      scar: ["The scar", "Show him the scar"],
      pass: ["Not visited", "Walk past"],
    },
  ],
  cowherd: [
    9,
    2,
    R,
    "Philoetius, your cowherd",
    {
      swear: [
        "An oath, overheard",
        "Swear by the altar that his king will come home",
      ],
      gate: ["An oath at the gate", "Walk him to the gate, and swear it there"],
      scar: ["The scar", "Walk him to the gate, and show the scar"],
      nothing: ["Nothing", "Thank him, and say no more"],
      pass: ["Not visited", "Walk past"],
    },
  ],
  late: [9, 3, R, "Your son comes home"],
  door: [9, 3, L, "At the hall door"],
  men: [9, 4, M, "You sit down, and the men come in"],
  end: [9, 5, M, "What comes next"],
};
export const LINES =
  `wake-mist wake-shepherd mist-shepherd shepherd-gifts shepherd-cave gifts-athena cave-athena athena-climb climb-goat_boy climb-well
goat_boy-headland headland-ledge ledge-dogs well-spring spring-herdsman herdsman-fork fork-dogs dogs-gate gate-prayer gate-farmer prayer-farmhand farmer-fire
farmhand-again fire-evening again-evening evening-night night-voyage voyage-passing voyage-footsteps passing-footsteps footsteps-message message-visit visit-leaves visit-reveal
reveal-homeward leaves-ended homeward-ended ended-setout setout-melanthius alone-melanthius melanthius-edge edge-weaver edge-baker weaver-lad baker-upper lad-argos upper-argos
argos-court court-yard court-jug yard-medon jug-jars medon-passage jars-passage passage-hall hall-prince hall-bread prince-pourer bread-footstool pourer-chair footstool-word word-dusk dusk-queen queen-nurse nurse-waking waking-broom waking-mill broom-pigs mill-cowherd pigs-door cowherd-late cowherd-door late-door door-men men-end chair-end`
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
  chair: "cretan",
  word: "maid",
  queen: "clasp",
  nurse: "hold",
  pigs: "nothing",
  cowherd: "swear",
};
for (const [id, n] of Object.entries(SCENES))
  if (n[4]?.stop && !HOMER[id]) HOMER[id] = "stop";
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
/** The scenes he comes to: what is said, and what he really did there. */
export type Journey = Record<
  string,
  { lines: Line[]; did: string; name?: string }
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
// The wrong maid (#81) is only a choice while climb.ink has her.
if (!act("pourer_word", { ...FACTS }, []).lines.length) SCENES.word.length = 4;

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
    (at[id] = { lines, did });
  const run = (id: string, scene: string, ...answers: RegExp[]) => {
    const { lines, picks } = act(scene, f, answers);
    if (!at[id]) put(id);
    at[id].lines = at[id].lines.concat(lines);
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
  maybe("mist", "lost_in_mist");
  run("shepherd", "shepherd");
  put("gifts");
  if (ch.gifts === "hide") run("gifts", "gifts");
  maybe("cave", "cave");
  put("athena");
  if (ch.athena !== "none")
    run("athena", "athena", ch.athena === "own" ? /as I am/ : /no one knows/);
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
    for (const s of ["well", "spring", "herdsman"]) maybe(s, s);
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
  const kicked = run(
    "melanthius",
    "melanthius",
    ch.melanthius === "answer" ? /Answer/ : /Say nothing/,
  );
  if (!kicked.length) at.melanthius.did = "none";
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
  // Antinous throws the stool at a beggar, and gives a lord a chair and a guard.
  if (looksOld(f)) {
    run(
      "footstool",
      "footstool",
      ch.footstool === "answer" ? /Answer/ : /Say nothing/,
    );
    if (ch.word === "wine") run("word", "pourer_word");
    run("word", "word");
    at.word.did = ch.word;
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
    run("waking", "before_dawn");
    maybe("broom", "broom");
    maybe("mill", "last_bread");
    // By the altar Melanthius hears him, and everywhere if the men have his name.
    const watched = nameOut(f);
    put("pigs");
    if (ch.pigs !== "pass") {
      f.overhears = watched;
      const asks = ch.pigs === "ask",
        nothing = /Say nothing/;
      const [picked] = run(
        "pigs",
        "pigs",
        asks ? /Ask who/ : ch.pigs === "scar" ? /scar/ : nothing,
        nothing,
      );
      if (!picked) at.pigs.did = "none";
    }
    put("cowherd");
    if (ch.cowherd !== "pass") {
      f.overhears = true;
      const aside = /gate|scar/.test(ch.cowherd) && !watched;
      if (aside) {
        run("cowherd", "cowherd", /walk with me/);
        f.overhears = false;
      }
      const said = !aside && ch.cowherd !== "nothing" ? "swear" : ch.cowherd;
      run(
        "cowherd",
        "cowherd",
        { scar: /scar/, nothing: /Thank him/ }[said] ?? /Swear/,
      );
      at.cowherd.did = said;
    }
    if (f.away) run("late", "son_walks_in");
    run("door", "hall_door");
    run("men", "men_return");
  } else run("chair", "chair", ch.chair === "refuse" ? /Refuse/ : /Cretan/);
  put("end", undefined, card("town_card", f));
  return at;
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

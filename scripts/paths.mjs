// Walks whole journeys through narrative/climb.ink, from the shore to the
// nurse and the scar, and keeps every line with who said it and what was true then.
// Two things use it:
//  - tests/logic/paths.test.mjs checks on every change that what people call
//    him fits the face he wears, on every journey.
//  - `npm run paths` prints a few journeys that between them hold every line
//    there is, for a reader to judge (.claude/skills/read-paths).
// Usage: npm run paths [-- --list | --only <words in a journey's name>]
import { pathToFileURL } from "node:url";
import { FACTS, looksOld, perform, recall } from "../src/climb/journey.ts";

const FACES = {
  "own face, then back down to be hidden": /as I am/,
  "never asked Athena, then back down to be hidden": null,
  disguised: /old beggar/,
  "own face": /as I am/,
  "never asked Athena": null,
};
// What he does at Ossa's farm (issue #171): a scene and his answers, or the facts
// that src/climb/scenes/newfarm.ts sets by where he is. The last is what he tells his son.
const EVENING = [["yard_late"]],
  slip = (name, does) => [{ slip: name }, [does]];
const OSSA = {
  "is a Cretan to Ossa": [
    ["yard_down"], ["yard_welcome"], { sat_on: "ground" }, ["yard_sits"],
    ["yard_call"], ["yard_news", /Cretan|no friends/], ["yard_hope", /king is coming/],
    ["yard_back"], ...EVENING, /What would you do/,
  ],
  "is a Cretan to Ossa, shows Eumaeus the scar": [
    ["yard_down"], ["yard_welcome"], { sat_on: "ground" }, ["yard_sits"],
    ["yard_news", /Cretan|Say nothing/], ["yard_hope", /scar/],
    ...slip("stool", "yard_covers"), ["yard_back"], ...slip("cup", "yard_joins"),
    ...EVENING, /nobody/,
  ],
  "sends the suitors north, keeps the lie with Ossa": [
    ["yard_down"], ["yard_welcome"], { sat_on: "ground" }, ["yard_sits"],
    ["yard_news", /landed/], ["yard_hope", /Say nothing/], ["yard_back"],
    ["yard_proof", /made it up/], ...EVENING, /heard it too/,
  ],
  "sends the suitors north, shows Eumaeus the scar": [
    ["yard_down"], ["yard_welcome"], ["yard_call"], ["yard_news", /landed/],
    ["yard_back"], ["yard_proof", /sailor/], ["yard_hope", /scar/],
    ...slip("cup", "yard_covers"), ...EVENING, /Say nothing/,
  ],
  "sends the suitors north, tells his son it is a lie": [
    ["yard_down"], ["yard_welcome"], ["yard_news", /landed/], ["yard_back"],
    ["yard_proof", /made it up/], ["yard_hope", /scar/],
    ...slip("name", "yard_away"), ...slip("cup", "yard_away"), ...EVENING, /isn’t true/,
  ],
  "says nothing to Ossa": [
    ["yard_down"], ["yard_welcome"], ["yard_news", /Say nothing/],
    ["yard_hope", /Say nothing/], ["yard_back"], ...EVENING, /Say nothing/,
  ],
  "says nothing to Ossa, shows Eumaeus the scar": [
    ["yard_down"], ["yard_welcome"], ["yard_news", /Say nothing/],
    ["yard_hope", /scar/], ["yard_back"], ...slip("cup", "yard_joins"),
    ...EVENING, /What would you do/,
  ],
  "sits on the stool, and Ossa goes to tell": [
    ["yard_through"], ["yard_welcome"], { sat_on: "stool" }, ["yard_sits"],
    ["yard_news", /Say nothing|no friends/], ["yard_leaves"], ["yard_catch", /Let her go/],
    /nobody/,
  ],
  "sits on the stool, shows the scar, and Ossa goes to tell": [
    ["yard_through"], ["yard_welcome"], { sat_on: "stool" }, ["yard_sits"],
    ["yard_hope", /scar/], ...slip("cup", "yard_gives"), ["yard_leaves"],
    ["yard_catch", /Let her go/], /What would you do/,
  ],
  "has Ossa say that the king is home": [
    ["yard_through"], ["yard_welcome"], { sat_on: "stool" }, ["yard_sits"],
    ["yard_hope", /scar/], ...slip("cup", "yard_gives"), ["yard_leaves"],
    ["yard_catch", /king is home/], /Say nothing/,
  ],
  "talks Ossa out of it": [
    ["yard_through"], ["yard_welcome"], { sat_on: "stool" }, ["yard_sits"],
    ["yard_hope", /scar/], ...slip("cup", "yard_gives"), ["yard_leaves"],
    ["yard_catch", /sees his king/], ...EVENING, /nobody/,
  ],
};
// The farmhand's farm, which only a journey saved there before 2027 still has.
const FARM = {
  "says nothing": [["prayer"], ["farmer aside", /Say nothing/]],
  "tells a Cretan tale": [
    ["farmer aside", /Crete/],
    ["farmhand"],
    ["fire", /Penelope/, /Get up/],
  ],
  "shows Eumaeus the scar": [["prayer"], ["farmer", /scar/], ["farmhand"]],
  "names himself, pays the lad": [
    ["farmer aside", /my name|scar/],
    ["farmhand", /silver/],
  ],
  "names himself, lets the lad go": [
    ["farmer aside", /my name|scar/],
    ["farmhand", /Let him/],
  ],
  "asks who is loyal": [["fire", /loyal/, /Get up/]],
  "hears of Penelope, then asks who is loyal": [
    ["fire", /Penelope/, /loyal/, /Get up/],
  ],
  "asks too much": [
    ["farmer", /my name|scar/],
    ["fire", /loyal/, /Get up/],
  ],
};
// How he leaves the farm.
const LEAVES = [
  "goes alone before night",
  "goes alone before his son lands",
  "meets his son on the road and goes alone",
  "goes alone after his son comes",
  "goes alone after talking to his son",
  "lets his son go",
  "tells his son",
];
// Only at Ossa's farm: Eumaeus says it for him.
const TOLD = "is given away to his son by Eumaeus";

// Journeys have most of their scenes in common, so each scene is played once for
// the same facts and answers.
const played = new Map();
function act(scene, before, answers) {
  const key = [scene, JSON.stringify(before), ...answers].join("|");
  if (played.has(key)) return played.get(key);
  const facts = { ...before },
    lines = [],
    wanted = [...answers],
    told = perform(scene, facts);
  let lost = false;
  for (let beat; !lost && (beat = told.next());) {
    const line = {
      scene,
      who: beat.who || "(he thinks)",
      words: beat.words,
      facts: { ...facts },
      old: looksOld(facts),
    };
    lines.push(line);
    if (!beat.answers.length) continue;
    const answer = wanted.shift(),
      i = answer ? beat.answers.findIndex((a) => answer.test(a)) : 0;
    if (i < 0) lost = true;
    else {
      line.offered = beat.answers;
      line.chose = beat.answers[i];
      told.answer(i);
    }
  }
  const now = { lines, facts, lost };
  played.set(key, now);
  return now;
}

/** One journey, or undefined if one of its answers is never offered to him. */
export function walk({
  face,
  returns,
  gold,
  farm,
  leaves,
  kick,
  jug,
  door,
  name = /Cretan/,
  clasp = /Describe/,
  fire = /Turn away/,
  nurse = /Cover/,
  gate = /tells everyone|robbed me too/,
}) {
  const facts = { ...FACTS, trial: !(farm in FARM) },
    lines = [];
  let lost = false;
  const play = (scene, ...answers) => {
    const now = act(scene, facts, answers);
    lines.push(...now.lines);
    Object.assign(facts, now.facts);
    lost ||= now.lost;
  };
  play("treasure");
  play("shepherd");
  play("gold");
  if (gold === "hidden") play("gifts");
  if (FACES[face]) play("athena", FACES[face]);
  // What he would leave undone comes to him at the foot of the steps.
  if (!facts.advised) play("call_back");
  else if (!facts.gifts_hidden) play("gold_left");
  play("leave_beach");
  // He goes up in his own face, meets someone, and comes back down to be hidden.
  if (returns) {
    for (const scene of ["hail", "herdsman", "well", "goat_boy", "town_road"])
      play(scene);
    play("athena", /old beggar/);
  }
  if (!farm) {
    play("hail");
    play("herdsman");
    play("spring");
    play("town_road");
  } else if (farm in OSSA) {
    facts.way = "goat";
    for (const scene of ["well", "goat_boy", "headland", "yard_ledge", "yard_dogs"])
      play(scene);
    for (const step of OSSA[farm]) {
      if (step instanceof RegExp) continue;
      if (!Array.isArray(step)) Object.assign(facts, step);
      // She has nothing to ask a man who told her no story of a king.
      else if (step[0] !== "yard_proof" || facts.doubts) play(...step);
      if (lost) return;
    }
    const known = facts.claim === "known";
    if (leaves !== LEAVES[0]) {
      play("yard_night");
      if (leaves !== LEAVES[1]) {
        play("voyage");
        play("morning");
        if (leaves === LEAVES[2]) play("passing");
        else play("footsteps");
        if (LEAVES.indexOf(leaves) > 3 || leaves === TOLD) {
          // A lord is asked something else.
          play("yard_meets", facts.disguised ? OSSA[farm].at(-1) : /What would|nobody|Say/);
          if (known) play("yard_blurts");
          if (leaves === TOLD) {
            if (!known) return;
            play("yard_rises");
          } else {
            if (known) play("yard_swallows");
            play("yard_sends");
          }
        }
        if (LEAVES.indexOf(leaves) > 4)
          play("visit", leaves === LEAVES[5] ? /Let him go/ : /my own face|tell him/);
        if (facts.son === "chosen") for (const scene of ["reveal", "embrace"]) play(scene);
        else if (leaves === LEAVES[5]) play("leaves");
      }
    }
  } else {
    facts.way = "goat";
    for (const scene of ["well", "goat_boy", "headland", "ledge"]) play(scene);
    play("dogs");
    play("gate");
    for (const [scene, ...answers] of FARM[farm]) {
      facts.earshot = scene === "farmer aside";
      play(scene.split(" ")[0], ...answers);
      if (lost) return;
    }
    if (leaves !== LEAVES[0]) {
      play("fire", /Stay here/);
      facts.staying = false;
      play("night");
      if (leaves !== LEAVES[1]) {
        play("voyage");
        play("morning");
        if (leaves === LEAVES[2]) play("passing");
        else play("footsteps");
        if (LEAVES.indexOf(leaves) > 3) play("message");
        if (LEAVES.indexOf(leaves) > 4) {
          play(
            "visit",
            leaves === LEAVES[5] ? /Let him go/ : /my own face|tell him/,
          );
          // Or Athena says that his son won't stay, whatever he wanted.
          if (leaves === LEAVES[6] && facts.son !== "chosen") return;
          if (facts.son === "chosen")
            for (const scene of ["reveal", "embrace", "homeward"]) play(scene);
          else play("leaves");
        }
      }
    }
  }
  if (facts.ended || ["known", "gone"].includes(facts.son)) play("setout");
  else {
    if (farm) play("east_road");
    if (farm && !looksOld(facts) && !facts.hailed) play("hail");
    play("go_alone");
  }
  if (door === "servants’ door" && facts.ended !== "household") return;
  // In his own face he gets no further than this, whatever else he would have done.
  if (!looksOld(facts)) {
    if (kick === ANSWER || jug || door !== "front") return;
    play("melanthius");
    play("caught");
    return ended("caught_card");
  }
  play("melanthius", kick);
  // Ossa's town, if she has a story of him to tell there.
  const hers = facts.trial && facts.story;
  if (hers) play("yard_gate", gate);
  for (const scene of [
    ...(hers ? ["yard_square"] : ["town_edge", "baker"]),
    "weaver",
    "lad",
    hers ? "yard_above" : "upper",
    "argos",
    "court",
    "altar",
    "draughts",
    "discus",
    "beasts",
    "quern",
    "window",
    "store",
  ])
    play(scene);
  if (jug) play("jug");
  play("medon");
  play("jars", kick === BEAR ? /keep walking/ : /Eumaeus|alone/);
  play("passage");
  facts.came = door === "front" ? "front" : "door";
  play("hall");
  if (!facts.away) play("prince");
  play("bread");
  play("pourer");
  play("footstool", kick);
  play("listens");
  play("word");
  play("irus");
  play("bout");
  play("measure");
  // Whoever answers back hits hard, so that both are read.
  if (kick === ANSWER) play("bout_soft");
  play(kick === ANSWER ? "bout_hard" : "bout_won");
  play("rebuke");
  facts.dusk = true;
  play("dusk");
  play("queen", name, clasp);
  play("nurse", fire, nurse);
  if (lost) return;
  return ended("town_card");
  function ended(card) {
    for (const words of [card, "what_next"])
      lines.push({
        scene: "last card",
        who: "(card)",
        words: recall(facts)(words),
        facts,
        old: looksOld(facts),
      });
    return lines;
  }
}
const BEAR = /Say nothing/,
  ANSWER = /Answer/,
  // What he tells Penelope, and what he tells her about the clasp.
  TELLS = [
    { says: "tells her the clasp", name: /Cretan/, clasp: /Describe/ },
    { says: "gives her his name", name: /Odysseus/, clasp: /too long/ },
    { says: "keeps the clasp from her", name: /Cretan/, clasp: /too long/ },
    {
      says: "gives her his name and the clasp",
      name: /Odysseus/,
      clasp: /Describe/,
    },
    // Five, so that they don't keep step with the choices above.
    { says: "tells her the clasp", name: /Cretan/, clasp: /Describe/ },
  ];

// Where he sits as she washes his feet, and what he does when she knows him.
const SCAR = [
  { did: "whispers to the nurse", fire: /Turn away/, nurse: /Whisper/ },
  { did: "lets the nurse speak", fire: /Stay in/, nurse: /Let her/ },
  { did: "silences the nurse in the light", fire: /Stay in/, nurse: /Cover/ },
  { did: "silences the nurse", fire: /Turn away/, nurse: /Cover/ },
  {
    did: "lets the nurse speak in the dark",
    fire: /Turn away/,
    nurse: /Let her/,
  },
  {
    did: "whispers to the nurse in the light",
    fire: /Stay in/,
    nurse: /Whisper/,
  },
];

/** Every journey there is to walk, with a name that says what he did. */
export function journeys() {
  const all = [];
  let turn = 0;
  for (const face of Object.keys(FACES))
    for (const gold of ["hidden", "left on the beach"])
      for (const [farm, leaves] of [
        [undefined, "straight to town"],
        ...Object.keys(OSSA).flatMap((f) => [...LEAVES, TOLD].map((l) => [f, l])),
        ...Object.keys(FARM).flatMap((f) => LEAVES.map((l) => [f, l])),
      ])
        for (const kick of [BEAR, ANSWER])
          for (const jug of [true, false])
            for (const door of ["front", "servants’ door"]) {
              const tells = TELLS[turn % TELLS.length],
                scar = SCAR[Math.floor(turn++ / TELLS.length) % SCAR.length];
              const lines = walk({
                face,
                returns: face.includes("back down"),
                gold,
                farm,
                leaves,
                kick,
                jug,
                door,
                // What he says at the gate goes round with the rest.
                gate: turn % 2 ? /tells everyone|robbed me too/ : /only a beggar|no pirate/,
                ...tells,
                ...scar,
              });
              if (!lines) continue;
              // What he tells Penelope goes round with the rest, or there would
              // be four times as many journeys and no new lines in most of them.
              const name = [
                face,
                `gold ${gold}`,
                farm && `at the ${farm in FARM ? "farmhand’s farm" : "farm"} ${farm}`,
                leaves,
                kick === BEAR ? "keeps quiet" : "answers back",
                jug && "carries the jug",
                door === "front"
                  ? "comes in by the front"
                  : "comes in by the servants’ door",
                lines.some((l) => l.scene === "queen") && tells.says,
                lines.some((l) => l.scene === "nurse") && scar.did,
              ];
              all.push({ name: name.filter(Boolean).join(", "), lines });
            }
  return all;
}

/** A few journeys that between them hold every line, for each face he can wear,
 * with Eumaeus and alone. */
export function enough(all) {
  const has = all.map(
    ({ lines }) =>
      new Set(
        lines.map((l) =>
          [l.words, l.old, l.facts.disguised, l.facts.early].join("|"),
        ),
      ),
  );
  const left = new Set(has.flatMap((set) => [...set])),
    picked = [];
  while (left.size) {
    let best = 0,
      most = -1;
    has.forEach((set, i) => {
      let n = 0;
      for (const line of set) if (left.has(line)) n++;
      if (n > most) [best, most] = [i, n];
    });
    picked.push(all[best]);
    for (const line of has[best]) left.delete(line);
  }
  return picked;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const [flag, words] = process.argv.slice(2),
    all = journeys();
  const chosen =
    flag === "--only"
      ? all.filter(({ name }) => name.includes(words ?? "")).slice(0, 5)
      : enough(all);
  console.log(`${all.length} journeys. These ${chosen.length} were chosen.\n`);
  for (const [i, { name, lines }] of chosen.entries()) {
    console.log(`## ${i + 1}. ${name}`);
    if (flag === "--list") continue;
    let scene = "";
    for (const line of lines) {
      if (line.scene !== scene) console.log(`\n[${(scene = line.scene)}]`);
      console.log(`${line.who}: ${line.words}`);
      if (line.chose)
        console.log(
          `  > ${line.chose}   (offered: ${line.offered.join(" · ")})`,
        );
    }
    console.log("");
  }
}

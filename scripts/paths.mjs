// Walks whole journeys through narrative/climb.ink, from the shore to the
// morning of the bow, and keeps every line with who said it and what was true then.
// Two things use it:
//  - tests/logic/paths.test.mjs checks on every change that what people call
//    him fits the face he wears, on every journey.
//  - `npm run paths` prints a few journeys that between them hold every line
//    there is, for a reader to judge (.claude/skills/read-paths).
// Usage: npm run paths [-- --list | --only <words in a journey's name>]
import { pathToFileURL } from "node:url";
import { FACTS, looksOld, nameOut, perform, recall } from "../src/climb/journey.ts";

const FACES = {
  disguised: /no one knows/,
  "own face": /as I am/,
  "never asked Athena": null,
};
// What he does at the farm: a scene, and the answers he gives there in turn.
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
  morning = MORNING[1].morning,
}) {
  const facts = { ...FACTS },
    lines = [];
  let lost = false;
  const play = (scene, ...answers) => {
    const now = act(scene, facts, answers);
    lines.push(...now.lines);
    Object.assign(facts, now.facts);
    lost ||= now.lost;
  };
  play("shepherd");
  if (gold === "hidden") play("gifts");
  if (FACES[face]) play("athena", FACES[face]);
  // What he would leave undone comes to him at the foot of the steps.
  if (!facts.advised) play("call_back");
  else if (!facts.gifts_hidden) play("gold_left");
  play("leave_beach");
  if (!farm) {
    play("herdsman");
    play("spring");
    play("town_road");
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
  if (facts.ended) play("setout");
  else {
    if (farm) play("east_road");
    play("go_alone");
  }
  if (door === "servants’ door" && facts.ended !== "household") return;
  play("melanthius", kick);
  for (const scene of [
    "town_edge",
    "baker",
    "weaver",
    "lad",
    "upper",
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
  // Antinous throws the stool at a beggar, and gives a lord a chair and a guard.
  if (looksOld(facts)) {
    play("footstool", kick);
    play("word");
    facts.dusk = true;
    play("dusk");
    play("queen", name, clasp);
    play("nurse", fire, nurse);
    play("before_dawn");
    for (const [scene, ...answers] of morning) {
      // Melanthius hears him by the altar, and everywhere if the men have his name.
      const watched = nameOut(facts);
      if (watched && scene === "cowherd aside") continue;
      facts.overhears =
        watched || (scene.startsWith("cowherd") && !facts.cowherd_aside);
      // What isn't offered to a man who is watched, he leaves unsaid.
      play(
        scene.split(" ")[0],
        ...answers.map((a) => (watched && a === SCAR_NOW ? NOTHING : a)),
      );
    }
    if (facts.away) play("son_walks_in");
    play("hall_door");
    play("men_return");
  } else play("chair", kick === BEAR ? /Cretan/ : /Refuse/);
  if (lost) return;
  const ask = recall(facts);
  lines.push({
    scene: "last card",
    who: "(card)",
    words: ask("town_card"),
    facts,
    old: looksOld(facts),
  });
  return lines;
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

// Whom he goes to in the morning before he sits down, and what he says to them.
const SCAR_NOW = /scar/,
  NOTHING = /Say nothing|Thank him/,
  WALK = ["cowherd aside", /walk with me/];
const MORNING = [
  { goes: "goes straight in", morning: [] },
  {
    goes: "swears to Philoetius by the altar",
    morning: [["pigs", NOTHING], ["cowherd", /Swear/]],
  },
  {
    goes: "tells Eumaeus, and swears by the altar",
    morning: [["pigs", SCAR_NOW], ["cowherd", /Swear/]],
  },
  {
    goes: "asks for the key, and tells Philoetius at the gate",
    morning: [["broom"], WALK, ["cowherd", SCAR_NOW]],
  },
  {
    goes: "asks who Philoetius is, and tells him nothing",
    morning: [
      ["last_bread"],
      ["pigs", /Ask who/, NOTHING],
      ["cowherd", NOTHING],
    ],
  },
  {
    goes: "swears at the gate, and then tells Eumaeus",
    morning: [WALK, ["cowherd", /Swear/], ["pigs", SCAR_NOW], ["broom"]],
  },
  { goes: "tells Philoetius nothing", morning: [["cowherd", NOTHING]] },
];

/** Every journey there is to walk, with a name that says what he did. */
export function journeys() {
  const all = [];
  let turn = 0;
  for (const face of Object.keys(FACES))
    for (const gold of ["hidden", "left on the beach"])
      for (const [farm, leaves] of [
        [undefined, "straight to town"],
        ...Object.keys(FARM).flatMap((f) => LEAVES.map((l) => [f, l])),
      ])
        for (const kick of [BEAR, ANSWER])
          for (const jug of [true, false])
            for (const door of ["front", "servants’ door"]) {
              const tells = TELLS[turn % TELLS.length],
                scar = SCAR[Math.floor(turn / TELLS.length) % SCAR.length],
                // Seven of them, so that they keep step with neither.
                day = MORNING[turn++ % MORNING.length];
              const lines = walk({
                face,
                gold,
                farm,
                leaves,
                kick,
                jug,
                door,
                ...tells,
                ...scar,
                ...day,
              });
              if (!lines) continue;
              // What he tells Penelope goes round with the rest, or there would
              // be four times as many journeys and no new lines in most of them.
              const name = [
                face,
                `gold ${gold}`,
                farm && `at the farm ${farm}`,
                leaves,
                kick === BEAR ? "keeps quiet" : "answers back",
                jug && "carries the jug",
                door === "front"
                  ? "comes in by the front"
                  : "comes in by the servants’ door",
                lines.some((l) => l.scene === "queen") && tells.says,
                lines.some((l) => l.scene === "nurse") && scar.did,
                lines.some((l) => l.scene === "before_dawn") && day.goes,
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

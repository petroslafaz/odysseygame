// Does what people say fit what the player did? A player who came to the palace
// with his own face was called a beggar there. Nothing had walked that road.
// This walks them all (scripts/paths.mjs) and reads each line against the facts.
import assert from "node:assert/strict";
import { journeys } from "../../scripts/paths.mjs";
import { ASKS } from "../../src/climb/journey.ts";

const kicked = (l) => ["endured", "answered"].includes(l.facts.bore);
// Words that are only true of some journeys, and when they are true.
const FITS = [
  {
    what: "a word for an old beggar",
    words:
      /\bold (man|beggar)\b|\bgrandfather\b(?!’s)|\bbeggars?\b|\bwallet\b|\bglutton\b|\bscoundrel\b|crawled in|^Here, father/i,
    fits: (l) => l.old,
    // Said of someone else, or of what he will look like later.
    unless:
      /^An old man at the gate|I’ll come after you, as a beggar|I’ll need a beggar’s face|^Your clothes|^Eumaeus warned me/,
  },
  {
    what: "a word for a lord",
    words:
      /\bmy lord\b|\bfine traveller\b|\ba fine one\b|\bforeign lord\b|my own face, and/i,
    fits: (l) => !l.old,
  },
  {
    what: "the kick",
    words: /whose hip he kicked|beggar from the spring/,
    fits: kicked,
  },
  {
    what: "Eumaeus’s friend",
    words: /swineherd’s stray|swineherd brought you/,
    fits: (l) => !l.facts.early,
  },
  {
    what: "gold found on the beach",
    words: /foreign gold|gold cup in his hand|drank from a gold cup/i,
    fits: (l) => !l.facts.gifts_hidden,
  },
  {
    what: "his son at home",
    words: /Telemachus sits|Telemachus’s hand|across from my son/,
    fits: (l) => !l.facts.away,
  },
  {
    what: "a night at the farm",
    words: /I’ve slept|like a rock/,
    fits: (l) => l.facts.slept,
  },
  {
    what: "bread at the farm",
    words: /since Eumaeus’s gate/,
    fits: (l) => l.facts.welcomed && !l.facts.slept,
  },
  {
    what: "his son at sea",
    words: /They’ve sent a ship to kill him, and I can only wait/,
    fits: (l) => l.facts.away,
  },
  {
    what: "what Eumaeus told him by the fire",
    words: /Eumaeus told me about the shroud/,
    fits: (l) => l.facts.weaving,
  },
  {
    what: "Melantho still in the hall as the nurse knows him",
    words: /Melantho still has a cup|Melantho puts down the cup,/,
    fits: (l) => l.facts.gave === "cretan" && l.facts.clasp === "kept",
  },
  {
    what: "his name gone to the suitors",
    words: /called himself the king|Make way for the king|After you, my king/,
    fits: (l) =>
      l.facts.gave === "name" ||
      (l.facts.clasp === "kept" && l.facts.nurse === "spoke"),
  },
  {
    what: "his son coming home late",
    words: /salt on his cloak/,
    fits: (l) => l.facts.away,
  },
  {
    what: "what Melanthius heard",
    words: /What are you two swearing|Swearing by Zeus|you swear oaths/,
    fits: (l) => l.facts.overheard,
  },
  {
    what: "going in without a word to anyone",
    words: /Going in already|never spoke to him/,
    fits: (l) => !l.facts.met_cowherd,
  },
  {
    what: "a scar shown where Melanthius can hear",
    words: /Look at my leg/,
    // It stays true of the farm, where the farmhand is the one who hears.
    fits: (l) => !l.facts.first_light || !l.facts.overhears,
  },
  {
    what: "Eumaeus speaking to his king",
    words: /Tell me it’s the last one/,
    fits: (l) => l.facts.claim === "known" || l.facts.ended === "household",
  },
  {
    what: "Eumaeus’s first words to him",
    words: /I’m Eumaeus\. I keep/,
    fits: (l) => !l.facts.welcomed,
  },
  {
    what: "his son not knowing him",
    words: /I don’t know you, stranger/,
    fits: (l) => l.facts.aged || !(l.facts.spoke_with_son || l.facts.passed),
  },
  {
    what: "his son thinking better of him",
    words: /Perhaps I was wrong about you/,
    fits: (l) => l.facts.suspicion > 0 || l.facts.word === "spread",
  },
  {
    what: "his son asking for him to be brought",
    words: /Telemachus says I’m to take you/,
    fits: (l) => l.facts.ended !== "uneasy",
  },
];

const all = journeys(),
  wrong = new Map(),
  met = new Set();
for (const { name, lines } of all)
  for (const line of lines)
    for (const rule of FITS) {
      if (!rule.words.test(line.words) || rule.unless?.test(line.words))
        continue;
      met.add(rule);
      if (!rule.fits(line)) {
        const what = `${line.scene}: “${line.words}” is ${rule.what}`;
        wrong.set(what, wrong.get(what) ?? name);
      }
    }
assert.equal(
  wrong.size,
  0,
  [...wrong]
    .map(([what, name]) => `${what}\n   on the journey: ${name}`)
    .join("\n"),
);
// A rule whose words are gone from the story checks nothing.
for (const rule of FITS) assert.ok(met.has(rule), `no line has ${rule.what}`);
// A page closed after an answer goes on with that scene, if the game knows it asks.
const asks = new Set(
  all.flatMap(({ lines }) =>
    lines.filter((l) => l.offered).map((l) => l.scene),
  ),
);
assert.deepEqual([...asks].sort(), [...ASKS].sort(), "ASKS in journey.ts");
// All three faces reach the hall, by every way of leaving the farm.
for (const words of [
  "own face",
  "never asked",
  "disguised",
  "straight to town",
  "lets his son go",
  "tells his son",
  "servants’ door",
])
  assert.ok(
    all.some(({ name }) => name.includes(words)),
    words,
  );
console.log(`paths: ${all.length} whole journeys, and every line fits`);

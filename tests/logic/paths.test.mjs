// Does what people say fit what the player did? A player who came to the palace
// with his own face was called a beggar there. Nothing had walked that road.
// This walks them all (scripts/paths.mjs) and reads each line against the facts.
import assert from "node:assert/strict";
import { journeys } from "../../scripts/paths.mjs";
import { ASKS, FACTS, perform, recall } from "../../src/climb/journey.ts";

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
// The farm on trial (issue #171) is on none of those journeys. Every way through
// it, scene by scene, as src/climb/scenes/newfarm.ts puts them in order.
{
  const cards = new Set();
  let visits = 0;
  const ways = (scene, before, then) => {
    const from = (picks) => {
      const facts = { ...before },
        told = perform(scene, facts),
        left = [...picks];
      for (let beat; (beat = told.next()); ) {
        if (!beat.answers.length) continue;
        asks.add(scene);
        if (!left.length) {
          beat.answers.forEach((_, i) => from([...picks, i]));
          return;
        }
        told.answer(left.shift());
      }
      then(facts);
    };
    from([]);
  };
  const night = (facts) =>
    ways("yard_night", facts, (f) => {
      visits++;
      const card = recall(f)("trial_card");
      assert.match(card, /^[^/]+ \/ \S.+\.$/);
      if (f.claim !== "known") assert.doesNotMatch(card, /loves you|can’t act/);
      cards.add(card.split(" / ")[0]);
      // The next morning is in the town, and somebody there has something to say.
      let g = { ...f, set_out: true };
      for (const scene of ["yard_gate", "yard_square", "yard_above"]) {
        const told = perform(scene, g),
          lines = [];
        for (let beat; (beat = told.next()); ) lines.push(beat.words);
        assert.ok(lines.length, scene);
        // Only the men who went north leave the gate open, and only if she kept the lie.
        if (/no one holding them/.test(lines.join()))
          assert.ok(g.story === "landed" && g.word !== "spread");
        if (/cousin/.test(lines.join())) assert.equal(g.claim, "known");
      }
    });
  const goes = (f) => {
    ways("yard_leaves", f, (g) => {
      night(g);
      ways("yard_catch", g, (h) => 
        h.word === "quiet" && h.claim === "known" ? slips(h) : night(h),
      );
    });
  };
  const slips = (f) => {
    if (f.noticed >= 3) return goes(f);
    const list = ["stool", "cup", "name"].slice(f.sat_on === "stool" ? 1 : 0),
      slip = list[f.slips];
    if (!slip) return night(f);
    const now = { ...f, slip };
    if (slip === "name") return ways("yard_name", now, slips);
    for (const does of ["yard_covers", "yard_gives", "yard_away"])
      ways(does, now, (g) => {
        assert.equal(g.slips, f.slips + 1, does);
        assert.equal(g.noticed, f.noticed + (does === "yard_gives"), does);
        slips(g);
      });
  };
  for (const dogs of ["yard_down", "yard_through"])
    for (const sat_on of ["ground", "stool"])
      for (const talks of [true, false])
        ways(dogs, { ...FACTS, trial: true, disguised: true }, (a) =>
          ways("yard_sits", { ...a, sat_on }, (b) => {
            const eumaeus = (c) =>
              c.noticed >= 3
                ? goes(c)
                : ways("yard_hope", c, (d) =>
                    d.claim === "known" ? slips(d) : night(d),
                  );
            if (talks)
              ways("yard_news", b, (c) => {
                if (c.ossa_at !== "town") return eumaeus(c);
                ways("yard_back", c, (d) =>
                  d.doubts ? ways("yard_proof", d, eumaeus) : eumaeus(d),
                );
              });
            else eumaeus(b);
          }),
        );
  // However it goes, there is a reason to go back and do something else.
  assert.ok(cards.size >= 6, [...cards].join());
  console.log(`the farm on trial: ${visits} visits, ${cards.size} ways it can end`);
}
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

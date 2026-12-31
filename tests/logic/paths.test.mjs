// Does what people say fit what the player did? A player who came to the palace
// with his own face was called a beggar there. Nothing had walked that road.
// This walks them all (scripts/paths.mjs) and reads each line against the facts.
import assert from "node:assert/strict";
import { journeys } from "../../scripts/paths.mjs";
import { ASKS, FACTS, looksOld, perform, recall } from "../../src/climb/journey.ts";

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
      /^An old man at the gate|I’ll come after you, as a beggar|I’ll come as a beggar|I’ll need a beggar’s face|^Your clothes|^Eumaeus warned me/,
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
    what: "his son in the north",
    words: /My son (has gone north|is in the north)|Twenty ships, and my men/,
    fits: (l) => l.facts.north && l.facts.away,
  },
  {
    what: "his son at sea when he is in the north",
    words: /sent a ship to kill him|still at sea/,
    fits: (l) => !l.facts.north,
    unless: /suitors sent a ship out/,
  },
  {
    what: "the prince's hand on the spearman",
    words: /the prince lays hands on my men/,
    fits: (l) => l.facts.let_in === "son" && !l.facts.away,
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
// Those journeys go one way or another through Ossa's farm (issue #171). Every way through
// it, scene by scene, as src/climb/scenes/newfarm.ts puts them in order.
{
  let visits = 0;
  const ways = (scene, before, then) => {
    const from = (picks) => {
      const facts = { ...before },
        told = perform(scene, facts),
        left = [...picks],
        early = JSON.stringify([facts.let_in, facts.son]);
      for (let beat; (beat = told.next()); ) {
        if (!looksOld(facts))
          assert.doesNotMatch([beat.words, ...beat.answers].join(), /old man|grandfather|beggar/, scene);
        if (!beat.answers.length) continue;
        // Nothing that follows from his answer can have happened before it.
        if (scene === "yard_gate" && !left.length)
          assert.equal(JSON.stringify([facts.let_in, facts.son]), early, "the gate answers itself");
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
  /** The scenes that ask nothing, straight through. Gives what was said. */
  const plain = (scene, facts) => {
    const told = perform(scene, facts),
      lines = [];
    for (let beat; (beat = told.next()); ) lines.push(beat.words);
    assert.ok(lines.length, scene);
    if (!looksOld(facts)) assert.doesNotMatch(lines.join(), /old man|grandfather|beggar/, scene);
    return lines.join();
  };
  // Down to the town, with or without his son, and what he finds there.
  const down = new Map(),
    ways_in = new Set();
  const town = (f) => {
    // Many ways through the farm come to the same morning. Each is walked once.
    const key = ["story", "word", "claim", "deal", "hoped", "son", "north", "disguised"].map((k) => f[k]).join();
    if (down.has(key)) return;
    down.set(key, true);
    ways("yard_gate", { ...f, set_out: true }, (g) => {
      visits++;
      const has = recall(g)("town_has"),
        friends = g.claim === "known" || g.son === "known";
      assert.ok(["in", "friend", "son", "followed"].includes(g.let_in), has);
      ways_in.add(`${has} ${g.let_in}`);
      // Whoever knows him speaks up for him. Only with nobody is he walked behind.
      if (g.let_in === "followed") assert.ok(!friends, key);
      // He always comes into the town as a beggar, and they look for the lord.
      assert.ok(looksOld(g), key);
      assert.equal(has === "lord", !g.disguised, key);
      if (g.let_in === "friend") assert.ok(g.claim === "known" && g.son !== "known", key);
      if (g.let_in === "son") assert.equal(g.son, "known");
      const square = plain("yard_square", g);
      if (/cousin/.test(square)) assert.equal(g.claim, "known");
      const above = plain("yard_above", g);
      // Only the men who went north leave the road empty, and only if she kept the lie.
      if (/There ought to be men/.test(above)) assert.ok(g.story === "landed" && g.word !== "spread");
      // Nobody is looking for him in the north once he has been told.
      if (/in the north/.test(above)) assert.equal(g.son, "gone");
    });
  };
  const morning = new Map();
  const night = (facts) => {
    const f = { ...facts };
    plain("yard_night", f);
    const key = ["story", "word", "claim", "deal", "hoped", "disguised"].map((k) => f[k]).join();
    if (morning.has(key)) return;
    morning.set(key, true);
    for (const scene of ["voyage", "morning", "footsteps"]) plain(scene, f);
    assert.equal(f.son, "greeted");
    const told = (g) => {
      const words = plain("reveal", g) + plain("embrace", g);
      assert.equal(g.son, "known");
      assert.ok(!g.north && g.aged);
      if (/Look at his leg/.test(words)) assert.equal(g.claim, "known");
      town(g);
    };
    ways("yard_meets", f, (g) => {
      if (g.north) assert.ok(g.story === "landed" && g.word !== "spread");
      if (g.claim === "known") {
        const h = { ...g };
        plain("yard_rises", h);
        told(h);
      }
      const h = { ...g };
      plain("yard_sends", h);
      ways("visit", h, (i) => {
        if (i.son === "chosen") return told(i);
        plain("leaves", i);
        assert.equal(i.son, "gone");
        town(i);
      });
    });
  };
  const goes = (f) => {
    ways("yard_leaves", f, (g) => {
      night(g);
      // Eumaeus can still be told once she is on her way.
      if (g.claim !== "known") ways("yard_hope", { ...g }, night);
      ways("yard_catch", g, (h) => 
        h.word === "quiet" && h.claim === "known" ? slips(h) : night(h),
      );
    });
  };
  const slipped = new Set();
  const slips = (f) => {
    const been = JSON.stringify(f);
    if (slipped.has(been)) return;
    slipped.add(been);
    if (f.noticed >= 3) return goes(f);
    const list = ["stool", "cup", "name"]
      .slice(f.sat_on === "stool" ? 1 : 0)
      .filter((slip) => !f.slipped.includes(slip));
    // He can't get to bed past the last cup, whatever else he has done.
    if (!list.includes("cup")) night(f);
    // Which comes next depends on whether he sits down, walks off or stays put.
    for (const slip of list) {
      const now = { ...f, slip };
      if (slip === "name") {
        ways("yard_name", now, slips);
        ways("yard_away", now, (g) => {
          assert.equal(g.noticed, f.noticed + 1, "shouted after him");
          slips(g);
        });
        continue;
      }
      for (const does of ["yard_covers", "yard_gives", "yard_away"])
        ways(does, now, (g) => {
          assert.equal(g.slips, f.slips + 1, does);
          assert.ok(g.slipped.includes(slip), does);
          assert.equal(g.noticed, f.noticed + (does === "yard_gives"), does);
          slips(g);
        });
    }
  };
  for (const disguised of [true, false])
   for (const dogs of ["yard_down", "yard_through"])
    for (const sat_on of ["ground", "stool"])
      for (const talks of [true, false])
        ways(dogs, { ...FACTS, trial: true, disguised }, (a) =>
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
  for (const way of ["watched followed", "silent followed", "watched friend", "silent friend", "watched son", "lord in", "landed in", "cretan in"])
    assert.ok(ways_in.has(way), `${way}: ${[...ways_in].join(", ")}`);
  console.log(`Ossa’s farm: ${morning.size} mornings, ${visits} ways into town`);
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
  "given away to his son",
  "servants’ door",
])
  assert.ok(
    all.some(({ name }) => name.includes(words)),
    words,
  );
console.log(`paths: ${all.length} whole journeys, and every line fits`);

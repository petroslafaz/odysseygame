// Plays every route through narrative/climb.ink the way the 3D test does.
import assert from "node:assert/strict";
import { fork } from "node:child_process";
import { readFileSync } from "node:fs";
import {
  FACTS,
  livedThrough,
  looksOld,
  peopleHeKnows,
  perform,
  recall,
  WRITTEN,
  written,
} from "../../src/climb/journey.ts";

const taps = { most: 0, total: 0, routes: 0 };
for (const hide of [true, false])
  for (const face of ["disguise", "own", "unasked"])
    for (const way of ["road", "goat"])
      for (const look of [true, false])
        for (const call of [true, false]) {
          const facts = { ...FACTS };
          let boxes = 0;
          const said = [];
          const play = (name, pick = 0) => {
            const scene = perform(name, facts);
            for (let beat; (beat = scene.next());) {
              said.push(beat.words);
              // Her light and sound begin on this line, so she changes on it.
              if (beat.reveals) assert.ok(facts.revealed, "seen as she is");
              if (beat.kind === "speech" && name !== "herdsman") boxes++;
              if (beat.answers.length) scene.answer(pick);
            }
          };
          play("lost_in_mist");
          assert.equal(facts.revealed, false);
          assert.equal(recall(facts)("journal_book", 0), "");
          play("shepherd");
          assert.equal(facts.revealed, true);
          if (hide) {
            play("cave");
            play("gifts");
          }
          if (face !== "unasked") play("athena", face === "own" ? 1 : 0);
          play("leave_beach");
          assert.equal(facts.climbed, true);
          // The disguise is never given unasked.
          assert.equal(facts.disguised, face === "disguise");
          // Whichever way he leaves, he has been told where to go.
          assert.ok(said.some((s) => s.includes("Eumaeus")));
          if (!hide) {
            // Once Athena has gone, nobody can roll the stone for him.
            facts.athena_gone = true;
            play("gifts");
            assert.equal(facts.gifts_hidden, false);
          }
          facts.way = way;
          if (look)
            for (const s of way === "road"
              ? ["well", "hail", "herdsman", "town_road", "spring"]
              : ["goat_boy", "headland", "ledge"])
              play(s);
          // A save is only the facts.
          Object.assign(facts, JSON.parse(JSON.stringify(facts)));
          play("dogs", call ? 1 : 0);
          assert.equal(facts.called, call);
          play("gate");
          assert.equal(facts.welcomed, true);
          // The boy runs ahead only from a man who looks like a lord.
          assert.equal(
            said.some((s) => s.startsWith("The goat boy took you")),
            facts.met_boy && !facts.disguised,
          );
          // The last line he taps. After it, Eumaeus tells him to look round, and
          // he wonders whether to tell him.
          const last = said.at(-3);
          assert.match(said.at(-1), /Do I tell him/);
          if (!facts.disguised) assert.match(last, /by his name/);
          else assert.equal(/empty stool/.test(last), facts.watched);
          assert.ok(boxes <= 12, `${boxes} boxes to tap`);
          taps.most = Math.max(taps.most, boxes);
          taps.routes++;
          // The journal tells this journey back, and only this one.
          const ask = recall(facts);
          const past = livedThrough(facts).map((s) => ask("journal_line", s));
          assert.equal(
            past.some((s) => s.includes("she made you an old beggar")),
            facts.disguised,
          );
          assert.equal(
            past.some((s) => s.includes("left the bay")),
            !hide,
          );
          assert.equal(
            past.some((s) => s.includes("called for help")),
            call,
          );
          for (const i of [0, 1])
            assert.equal(ask("journal_book", i).split(" / ").length, 4);
          for (const [who, met] of [
            ["woman", facts.met_woman],
            ["goat_boy", facts.met_boy],
            ["herdsman", facts.met_herdsman],
          ])
            assert.equal(!!ask("journal_person", who), met);
        }
// The journal shows no face before he has seen it for himself.
{
  const seen = (facts, who) => recall({ ...FACTS, ...facts })("seen", who);
  const early = { revealed: true, advised: true, climbed: true };
  for (const who of ["penelope", "telemachus", "eumaeus", "suitors"])
    assert.equal(seen(early, who), "false", who);
  assert.equal(seen({ ...early, son: "ashore" }, "telemachus"), "false");
  assert.equal(seen({ ...early, passed: true }, "telemachus"), "true");
  assert.equal(seen({ ...early, welcomed: true }, "eumaeus"), "true");
  assert.equal(seen({ ...early, word_sent: true }, "penelope"), "false");
  assert.equal(seen({ ...early, queen_down: true }, "penelope"), "true");
}
// The intro says who he is and what is wrong at home, and keeps the shore secret.
{
  const ask = recall({ ...FACTS }),
    lines = [];
  for (let line; (line = ask("intro", lines.length));) lines.push(line);
  assert.equal(lines.length, 3);
  const all = lines.join(" ");
  assert.match(all, /Odysseus/);
  assert.match(all, /Penelope/);
  assert.match(all, /Telemachus/);
  assert.doesNotMatch(all, /Ithaca|Athena|\b[Yy]ou/);
}
console.log(`climb: ${taps.routes} routes, at most ${taps.most} boxes to tap`);

// One entry for each person (issue #153). What it says of him follows the facts, and
// nobody is in the journal before he has met them.
{
  const who = (id, facts) =>
    peopleHeKnows({ ...FACTS, ...facts }).find((p) => p.id === id);
  const farm = { revealed: true, climbed: true, welcomed: true },
    asBeggar = { ...farm, disguised: true, set_out: true, in_hall: true };
  for (const id of ["melanthius", "medon", "antinous", "melantho", "nurse"])
    assert.equal(who(id, farm), undefined, `${id} is not met at the farm`);
  for (const [id, facts, says] of [
    ["eumaeus", { climbed: true }, /^$/],
    ["eumaeus", farm, /stranger.*nearly called you/],
    ["eumaeus", { ...farm, disguised: true }, /^To him, you’re a stranger\.$/],
    ["eumaeus", { ...farm, tale: true }, /Cretan/],
    ["eumaeus", { ...farm, claim: "doubted" }, /didn’t believe/],
    ["eumaeus", { ...farm, tale: true, claim: "known" }, /knows his king/],
    ["eumaeus", { ...farm, aged: true, ended: "secret" }, /old beggar/],
    ["telemachus", farm, /^$/],
    ["telemachus", { ...farm, son: "alone" }, /a stranger/],
    ["telemachus", { ...farm, son: "known" }, /knows you now/],
    ["telemachus", { ...farm, son: "gone", early: true, away: true }, /^$/],
    [
      "telemachus",
      { ...farm, disguised: true, son: "gone", early: true, met_prince: true },
      /stranger/,
    ],
    ["penelope", asBeggar, /^$/],
    ["penelope", { ...asBeggar, word_sent: true }, /doesn’t know it’s you/],
    [
      "penelope",
      { ...asBeggar, met_queen: true, gave: "name", nurse: "spoke" },
      /and so did Eurycleia/,
    ],
    [
      "melanthius",
      { ...asBeggar, met_goatherd: true, bore: "answered" },
      /answered him back/,
    ],
    [
      "melanthius",
      { ...asBeggar, met_goatherd: true, bore: "endured", jug: "given" },
      /didn’t know you/,
    ],
    [
      "medon",
      { ...asBeggar, met_medon: true, gifts_hidden: true },
      /edge of the room/,
    ],
    ["medon", { ...asBeggar, met_medon: true }, /told a stranger was coming/],
    ["antinous", { ...asBeggar, struck: true, gifts_hidden: true }, /a beggar/],
    ["antinous", { ...farm, caught: true }, /you’re Odysseus/],
    ["melanthius", { ...farm, met_goatherd: true, bore: "knew" }, /knows your face/],
    ["melantho", { ...asBeggar, told: true }, /^$/],
    [
      "melantho",
      { ...asBeggar, queen_down: true, gave: "name" },
      /tell Penelope your name/,
    ],
    [
      "melantho",
      {
        ...asBeggar,
        queen_down: true,
        gave: "cretan",
        clasp: "kept",
        nurse: "spoke",
      },
      /Eurycleia say your name/,
    ],
    ["nurse", { ...asBeggar, met_queen: true }, /^$/],
    ["nurse", { ...asBeggar, met_queen: true, nurse: "hushed" }, /promised/],
  ])
    assert.match(
      who(id, facts)?.knows ?? "not there",
      says,
      `${id} ${JSON.stringify(facts)}`,
    );
  // The name over someone's head comes from the same entry.
  const named = (id, facts) => recall({ ...FACTS, ...facts })("name_of", id);
  assert.equal(named("telemachus"), "A young man");
  assert.equal(named("telemachus", { passed: true }), "Telemachus / Your son");
  assert.equal(named("melanthius"), "A goatherd");
  assert.equal(named("athena"), "Athena / Goddess, your friend");
  assert.equal(named("pourer", { told: true }), "Melantho / Pours the wine");
  assert.equal(named("pourer"), "A maid");
  // So do the words beside his name when he speaks, whoever speaks.
  const role = (who, facts) => recall({ ...FACTS, ...facts })("role_of", who);
  const ink = readFileSync("narrative/climb.ink", "utf8").split(
    "-> opening",
  )[1];
  const speakers = new Set(
    [...ink.matchAll(/# speaker:([^#\n]+)/g)].map(([, who]) => who.trim()),
  );
  assert.ok(speakers.size > 8);
  for (const who of speakers)
    assert.ok(
      who === "The farm" || recall({ ...FACTS })("speaking", who),
      `${who} speaks and has no entry in speaking()`,
    );
  assert.equal(role("Eumaeus"), "Your swineherd");
  assert.equal(role("Eurycleia"), "Your childhood nurse");
  assert.equal(role("Farmhand"), "");
  for (const facts of [
    {},
    { disguised: true },
    { disguised: true, shown: true },
    { aged: true },
    { aged: true, son: "chosen" },
    { disguised: true, shown: true, aged: true, son: "known" },
  ])
    assert.equal(
      role("Odysseus", facts),
      looksOld({ ...FACTS, ...facts })
        ? "A beggar on the road"
        : "You · King of Ithaca",
    );
}

// Places, prompts and moments are written once, in climb.ink (issue #155).
{
  for (const [kind, ids] of Object.entries(WRITTEN)) {
    const all = ids.map((id) => written(kind, id));
    assert.equal(
      new Set(all).size,
      ids.length,
      `each ${kind} has its own words`,
    );
  }
  assert.equal(written("prompt", "athena"), "Speak to Athena");
  assert.equal(written("prompt", "telemachus"), "Speak to Telemachus");
  const next = (facts) => recall({ ...FACTS, ...facts })("what_next");
  assert.match(next({}), /^Morning\. \/ The road to town is open\.$/);
  assert.match(
    next({ at_palace: true, met_nurse: true }),
    /^To be continued\. \/ The morning and the bow/,
  );
}

// Eumaeus asks once. Keeping the secret and coming back is not the same talk.
for (const disguised of [true, false])
  for (const [told, first] of [
    [{}, /So, who are you/],
    [{ tale: true }, /more to that story/],
    [{ claim: "doubted", suspicion: 1, observed: true }, /scar on his leg/],
  ]) {
    const facts = {
      ...FACTS,
      gifts_hidden: true,
      welcomed: true,
      disguised,
      ...told,
    };
    const visit = () => {
      const scene = perform("farmer", facts),
        opening = scene.next(),
        said = [];
      const { answers } = opening;
      scene.answer(answers.length - 1); // "Say nothing" or "Keep my secret"
      for (let beat; (beat = scene.next());) said.push(beat.words);
      return { words: opening.words, answers, said };
    };
    const visits = [visit(), visit(), visit()];
    assert.match(visits[0].words, first);
    assert.match(visits[0].said[0], /won’t ask again/);
    assert.equal(new Set(visits.map((v) => v.words)).size, 3);
    for (const later of visits.slice(1)) {
      assert.ok(!later.words.includes("?"), "he doesn’t ask again");
      assert.deepEqual(later.answers, visits[0].answers, "he can still tell");
      assert.deepEqual(later.said, []);
    }
  }
// Nor does he explain the lad twice.
{
  const facts = { ...FACTS, gifts_hidden: true, welcomed: true, earshot: true };
  const [one, two] = [0, 1].map(() => perform("farmer", facts).next().words);
  assert.match(one, /carries every story/);
  assert.notEqual(one, two);
}

// The day at the farm: every order he can do things in, from either face.
const key = (facts) => JSON.stringify(facts);
let days = 0;
// There are too many days for one process, so each face is walked by a few at
// once. Name a face, "beggar" or "own", to walk it alone. A second argument is
// the share of the nights that one of those processes takes.
const SHARES = 4;
const [face, share] = process.argv.slice(2);
assert.ok([undefined, "beggar", "own"].includes(face), "no such face");
for (const disguised of [true, false]) {
  if (!share || disguised !== (face === "beggar")) continue;
  const morning = {
    ...FACTS,
    gifts_hidden: true,
    revealed: true,
    advised: true,
    climbed: true,
    met_dogs: true,
    welcomed: true,
    disguised,
  };
  const seen = new Set([key(morning)]),
    waiting = [morning];
  const nights = new Map();
  const ends = { claim: new Set(), word: new Set() };
  /** Plays a scene with every possible set of answers. `heard`, if given,
   * gets the lines of each playing. */
  const every = (name, before, heard) => {
    const out = [];
    const go = (picks) => {
      const facts = { ...before },
        scene = perform(name, facts),
        lines = [];
      let i = 0;
      for (let beat; (beat = scene.next());) {
        lines.push(beat.words);
        if (!beat.answers.length) continue;
        assert.ok(beat.answers.length <= 4, "no long lists");
        if (i < picks.length) scene.answer(picks[i++]);
        else {
          beat.answers.forEach((_, k) => go([...picks, k]));
          return;
        }
      }
      out.push(facts);
      heard?.push(lines);
    };
    go([]);
    return out;
  };
  /** Who he can go to now, as the farm offers it. */
  const offered = (now) => {
    const say = recall(now)("to_say"),
      // The farmhand is in the yard unless he has gone down the road.
      ladHome = now.word === "quiet" || now.word === "stopped",
      tries = [["fire", now]];
    if (say === "anywhere" && ladHome)
      tries.push(["farmer", { ...now, earshot: true }]);
    if (say) tries.push(["farmer", { ...now, earshot: false }]);
    if (!now.observed) tries.push(["prayer", now]);
    if (now.word === "overheard" || (!now.heard && now.word !== "spread"))
      tries.push(["farmhand", now]);
    return tries;
  };
  while (waiting.length) {
    const now = waiting.pop();
    for (const [name, before] of offered(now)) {
      const heard = [];
      for (const [i, next] of every(name, before, heard).entries()) {
        // Going straight back to someone never brings the same question again.
        const asked = heard[i].filter((line) => line.includes("?"));
        if (asked.length && !next.staying)
          for (const [again, then] of offered(next)) {
            if (again !== name || then.earshot !== before.earshot) continue;
            const lines = [];
            every(again, then, lines);
            for (const line of lines.flat())
              assert.ok(!asked.includes(line), `${name} asks twice: ${line}`);
          }
        if (next.claim === "known" && before.claim !== "known") {
          assert.equal(before.earshot, false, "the scar is shown in private");
          assert.ok(!disguised || before.observed || before.weaving);
        }
        if (next.word === "overheard" && before.word !== "overheard")
          assert.ok(before.earshot, "only a lad in earshot can hear");
        assert.ok(next.suspicion >= 0);
        if (next.staying) {
          const [slept] = every("night", { ...next, staying: false });
          assert.ok(slept.slept);
          assert.notEqual(slept.word, "overheard", "by morning it has arrived");
          const ask = recall(slept);
          assert.equal(ask("journal_book", 1).split(" / ").length, 4);
          for (const scene of ["farmer", "prayer", "fire", "farmhand", "night"])
            assert.ok(ask("journal_line", scene));
          ends.claim.add(slept.claim);
          ends.word.add(slept.word);
          days++;
          nights.set(key({ ...slept, kept: 0, hushed: false }), slept);
          continue;
        }
        // These two only choose Eumaeus's words, so they open no new days.
        const settled = { ...next, earshot: false, kept: 0, hushed: false };
        if (seen.has(key(settled))) continue;
        seen.add(key(settled));
        waiting.push(settled);
      }
    }
  }
  // Telemachus, after every night there can be.
  const endings = new Set();
  const mine = [...nights.values()].filter((_, i) => i % SHARES === +share);
  for (const slept of mine) {
    const [landed] = every("voyage", slept);
    assert.equal(landed.son, "ashore");
    const [greeted] = every("footsteps", landed);
    for (const next of every("message", greeted)) {
      assert.equal(next.son, "alone");
      // Only something he has learnt is worth telling.
      assert.ok(!next.confided || next.heard || next.weaving);
      for (const after of every("visit", next)) {
        const doubted = next.suspicion >= 2 && !next.confided;
        if (doubted) assert.notEqual(after.son, "chosen");
        const last =
          after.son === "chosen"
            ? ["reveal", "embrace", "homeward"].reduce(
                (facts, scene) => every(scene, facts)[0],
                after,
              )
            : every("leaves", after)[0];
        const ask = recall(last);
        assert.equal(ask("ending_card").split(" / ").length, 2);
        for (const i of [2, 3])
          assert.equal(ask("journal_book", i).split(" / ").length, 4);
        // Whoever goes on to the palace goes there as a beggar.
        assert.ok(last.aged || last.disguised);
        // What the farm decided still tells.
        if (last.son === "known") {
          if (last.word === "spread") assert.equal(last.ended, "rumour");
          else if (last.suspicion && !last.confided)
            assert.equal(last.ended, "uneasy");
          else
            assert.equal(
              last.ended,
              last.claim === "known" ? "household" : "secret",
            );
        }
        endings.add(last.ended);
        // The next morning: the road to town, whatever the ending was.
        const [out] = every("setout", last);
        assert.equal(out.set_out, true);
        const boxes = new Set();
        for (const met of every("melanthius", out)) {
          assert.equal(met.met_goatherd, true);
          boxes.add(met.bore);
          const [there] = every("town_edge", met);
          assert.equal(there.at_town, true);
          // Up through the town: nobody stops him with a box. Only the hound's
          // end is told in order, and the words are thoughts and passing talk.
          let walked = there;
          for (const name of ["baker", "weaver", "lad", "upper", "argos"]) {
            const seen = [];
            const scene = perform(name, { ...walked });
            for (let beat; (beat = scene.next());)
              seen.push([beat.kind, beat.cue]);
            assert.ok(seen.length, name);
            assert.ok(
              seen.every(([kind]) => kind !== "speech"),
              `${name} opens no box`,
            );
            if (name === "argos")
              assert.deepEqual(seen.map(([, cue]) => cue).filter(Boolean), [
                "lift",
                "wag",
                "dies",
              ]);
            [walked] = every(name, walked);
          }
          assert.equal(walked.at_palace, true);
          assert.ok(walked.met_baker && walked.met_weaver && walked.met_lad);
          const here = recall(walked);
          for (const name of ["baker", "weaver", "lad", "upper", "argos"])
            assert.ok(here("journal_line", name), name);
          assert.equal(here("journal_place"), "The stable doors");
          assert.match(here("journal_book", 4), /Argos lifted his head/);
          // The court and the hall: a box opens only for the two real
          // conversations, Melanthius if he knows you and Antinous.
          let house = walked;
          const spoke = [];
          for (const name of [
            "court",
            "altar",
            "draughts",
            "discus",
            "beasts",
            "quern",
            "window",
            "store",
            "medon",
            "jars",
            "hall",
            "prince",
            "bread",
            "footstool",
            "listens",
            "word",
            "irus",
            "bout",
            "bout_won",
            "rebuke",
          ]) {
            const scene = perform(name, { ...house });
            for (let beat; (beat = scene.next());) {
              if (beat.kind === "speech") spoke.push(name);
              if (beat.answers.length) scene.answer(0);
            }
            [house] = every(name, house);
          }
          assert.deepEqual(
            [...new Set(spoke)],
            met.bore === "endured" && walked.word !== "spread"
              ? ["footstool", "bout"]
              : ["jars", "footstool", "bout"],
          );
          assert.ok(house.struck && house.word_sent && house.in_hall);
          assert.equal(recall(house)("journal_place"), "The hall");
          assert.match(recall(house)("journal_book", 4), /footstool/);
          const card = recall(house)("town_card").split(" / ");
          assert.equal(card.length, 2);
          assert.match(card[1], /dusk/);
          const say = recall(there);
          assert.ok(say("journal_line", "melanthius"));
          assert.equal(say("journal_book", 4).split(" / ").length, 4);
        }
        assert.deepEqual([...boxes].sort(), ["answered", "endured"]);
      }
    }
  }
  assert.deepEqual([...ends.claim].sort(), ["doubted", "known", "none"]);
  assert.deepEqual([...ends.word].sort(), ["quiet", "spread", "stopped"]);
  process.send({
    days,
    nights: mine.length,
    all: nights.size,
    endings: [...endings],
  });
}
if (!share)
  for (const walked of await Promise.all(
    (face ? [face] : ["beggar", "own"]).map((face) =>
      Promise.all(
        Array.from({ length: SHARES }, (_, i) => walk(face, String(i))),
      ),
    ),
  )) {
    const nights = walked.reduce((sum, part) => sum + part.nights, 0);
    assert.equal(nights, walked[0].all, "every night was followed");
    assert.deepEqual([...new Set(walked.flatMap((p) => p.endings))].sort(), [
      "household",
      "missed",
      "rumour",
      "secret",
      "uneasy",
    ]);
    days += walked[0].days;
  }
/** One process, and what it found. */
function walk(...args) {
  return new Promise((done, fail) => {
    let found;
    fork(process.argv[1], args, {
      stdio: ["ignore", "ignore", "inherit", "ipc"],
    })
      .on("message", (message) => (found = message))
      .on("exit", (code) =>
        code || !found ? fail(Error(args.join(" ") + " failed")) : done(found),
      );
  });
}
console.log(`farm: ${days} ways to reach the night`);

// ───────── The servants' door (issue #81)
// Only the household ending has a friend waiting there. Every other one is sent
// round to the front, and all of them can finish.
{
  const lines = (name, facts, pick = 0) => {
    const said = [],
      scene = perform(name, facts);
    for (let beat; (beat = scene.next());) {
      said.push(beat);
      if (beat.answers.length) scene.answer(pick);
    }
    return said;
  };
  const says = (said, words) => said.some((beat) => words.test(beat.words));
  for (const ended of ["secret", "household", "uneasy", "rumour", "missed"])
    for (const came of ["front", "door"]) {
      const friend = ended === "household";
      if (came === "door" && !friend) continue;
      const facts = {
        ...FACTS,
        gifts_hidden: true,
        revealed: true,
        climbed: true,
        aged: true,
        set_out: true,
        at_palace: true,
        bore: "endured",
        ended,
      };
      // Everyone hears which way in is his, and why he is going.
      const arrives = lines("court", facts);
      assert.equal(says(arrives, /at the servants’ door/), friend);
      assert.equal(says(arrives, /straight ahead/), !friend);
      assert.ok(says(arrives, /Which of them are still mine/));
      assert.ok(says(arrives, /still pray for their king/));
      // He is told how things are, and never what to do about it (issue #90).
      assert.ok(!says(arrives, /\b(beg|look for|mind|come in)\b/i));
      // The journal says what he is after, all the way through.
      const after = (words) =>
        assert.match(recall(facts)("journal_thought"), words);
      after(/^Who in this house is still mine/);
      const door = lines("passage", facts);
      assert.ok(door.every((beat) => beat.kind !== "speech"));
      assert.equal(facts.told, friend);
      assert.equal(says(door, /by the front/), !friend);
      facts.came = came;
      const seen = lines("hall", facts);
      // Each way in shows something that the other one doesn't.
      assert.equal(says(seen, /turned to look at me/), came === "front");
      assert.equal(
        seen.some((beat) => beat.who === "Amphinomus"),
        came === "front",
      );
      lines("bread", facts);
      after(/^Antinous/);
      lines("pourer", facts);
      const blow = lines("footstool", facts);
      assert.ok(!says(blow, /crept in/));
      // The stool has the hall to itself: the maids wait their turn.
      assert.ok(!says(blow, /maid/i));
      after(/sorry to see that/);
      // Nobody is asked for it. Penelope sends for him.
      const word = lines("word", facts);
      assert.ok(says(word, /still pray for our king/));
      assert.ok(says(word, /My queen wants to see you/));
      assert.ok(facts.word_sent);
      after(/at dusk/);
      const card = recall(facts)("town_card");
      assert.equal(card.split(" / ").length, 2);
    }
  console.log("court: two ways in, and either can be finished");
}

// ───────── The Phaeacians' gold (issue #28)
// Left on the beach, it is in the hall before him, and the house expects a
// stranger even if he bore the kick in silence. Hidden, nobody mentions it.
if (!share) {
  for (const gifts_hidden of [true, false])
    for (const bore of ["endured", "answered"]) {
      const facts = {
        ...FACTS,
        gifts_hidden,
        revealed: true,
        climbed: true,
        welcomed: true,
        disguised: true,
        son: "known",
        ended: "secret",
        met_goatherd: true,
        bore,
      };
      const lines = (name) => {
        const scene = perform(name, facts),
          said = [];
        for (let beat; (beat = scene.next());) {
          said.push(beat.words);
          if (beat.answers.length) scene.answer(0);
        }
        return said.join(" / ");
      };
      const left = !gifts_hidden,
        expected = left || bore === "answered";
      assert.equal(/foreign gold/i.test(lines("weaver")), left);
      assert.equal(/stranger was coming/.test(lines("medon")), expected);
      assert.equal(/Who let you through/.test(lines("jars")), expected);
      assert.equal(/gold cup in his hand is mine/.test(lines("bread")), left);
      assert.equal(/Foreign gold/.test(lines("footstool")), left);
      // It costs him, and he can still go on to the queen's word.
      lines("word");
      assert.ok(facts.struck && facts.word_sent);
      assert.match(recall(facts)("town_card"), /at dusk/);
    }
  console.log("gold: talked of only if he left it on the beach");
}

// ───────── Nobody speaks who isn't there
// A man who left the farm alone has no Eumaeus with him, from the gate to the
// queen's word. Everyone else has him, and hears him.
if (!share) {
  const road = "setout melanthius town_edge baker weaver lad upper argos".split(
      " ",
    ),
    house =
      "court altar draughts discus beasts quern window store passage jug medon jars hall prince bread pourer footstool listens word irus bout measure bout_soft bout_won rebuke".split(
        " ",
      );
  for (const early of [true, false])
    for (const word of ["quiet", "spread"])
      for (const pick of [0, 1]) {
        const facts = {
          ...FACTS,
          gifts_hidden: true,
          revealed: true,
          climbed: true,
          welcomed: true,
          disguised: true,
          word,
          early,
          son: early ? "gone" : "known",
          ended: early ? "missed" : "household",
        };
        const said = {};
        for (const name of [...road, ...house]) {
          const scene = perform(name, facts);
          said[name] = [];
          for (let beat; (beat = scene.next());) {
            said[name].push(beat);
            if (beat.answers.length) scene.answer(pick);
          }
          assert.ok(said[name].length, name);
          if (early)
            assert.ok(
              said[name].every((beat) => beat.who !== "Eumaeus"),
              `Eumaeus speaks in ${name}, and he isn't there`,
            );
        }
        assert.equal(
          said.setout.some((beat) => beat.who === "Eumaeus"),
          !early,
        );
        // At the spring nobody talks to him or about him either.
        const spring = said.melanthius;
        assert.equal(
          spring.some((beat) => /swineherd|sell him/.test(beat.words)),
          !early,
        );
        assert.equal(
          spring.some((beat) => beat.who === "Eumaeus"),
          !early,
        );
        // He is kicked all the same, and what he did is remembered.
        assert.equal(
          facts.bore,
          ["endured", "answered"][pick],
        );
      }
  console.log("road and court: nobody speaks who isn't there");
}

// Farm or town (issues #90 and #92). Athena says how things stand and gives no
// orders. Straight to town costs him his friend, his feet and his son, and
// leaves him a way to the end. He can turn round until he is in the court.
{
  const play = (names, facts, pick = 0) => {
    const said = [];
    for (const name of names.split(" ")) {
      const scene = perform(name, facts);
      for (let beat; (beat = scene.next());) {
        said.push(beat);
        if (beat.answers.length) scene.answer(pick);
      }
    }
    return said;
  };
  const has = (said, words) => said.some((beat) => words.test(beat.words));
  for (const face of [0, 1]) {
    const facts = { ...FACTS },
      beach = play("shepherd athena leave_beach", facts, face);
    assert.ok(
      !has(beach, /Go first|Tell no one|loves you/),
      "she gives orders",
    );
    const out = play("town_road go_alone", facts);
    assert.ok(has(beach, /Eumaeus/) && has(out, /That way is my house/));
    assert.ok(facts.early && facts.set_out && !facts.ended);
    assert.ok(
      out.every((beat) => beat.kind === "sight"),
      "nothing stops him",
    );
    // Back to the farm, and it goes on as if he had never left.
    const back = { ...facts, early: false, set_out: false, turned_back: true };
    assert.equal(recall(back)("journal_place"), "The hill");
    play("dogs gate", back);
    assert.equal(recall(back)("journal_place"), "Eumaeus’s farm");
    assert.equal(play("go_alone", back).length, 0, "it is said once");
    if (face) {
      // In his own face he is known at the spring, and it ends at the gate
      // (issue #179). Nothing is asked of him on the way.
      const end = play("melanthius caught", facts);
      assert.equal(facts.bore, "knew");
      assert.ok(facts.caught && !facts.at_town && !facts.in_hall);
      assert.ok(end.every((beat) => !beat.answers.length));
      assert.deepEqual(end.map((beat) => beat.cue).filter(Boolean), [
        "runs",
        "dark",
      ]);
      // The card says who gave him away, and what he can do about it.
      assert.match(recall(facts)("caught_card"), /Melanthius/);
      assert.match(recall(facts)("what_next"), /go back/);
      // Back at the fork, Athena still offers, and then he is a beggar to all.
      const again = { ...back, welcomed: false, hailed: "lord", met_boy: true };
      const hidden = play("athena", again, 0);
      assert.ok(has(hidden, /came back down/));
      assert.ok(again.disguised && !again.hailed && !again.met_boy);
      assert.ok(has(play("hail", again), /old man/));
      continue;
    }
    // Or on, to the end of what is built.
    const town = play(
      "melanthius town_edge weaver baker lad upper argos court medon hall bread footstool word",
      facts,
    );
    assert.ok(
      town.every((beat) => !["Eumaeus", "Telemachus"].includes(beat.who)),
    );
    assert.ok(!has(town, /Eumaeus/), "nobody he hasn't met is spoken of");
    assert.ok(facts.away && facts.heard && facts.ended === "missed");
    assert.ok(has(town, /and I go down/) && !has(town, /I don’t fall/));
    assert.ok(town.some((beat) => beat.cue === "stool"));
    assert.ok(facts.word_sent);
    assert.match(recall(facts)("town_card"), /[Yy]our son isn’t home/);
    assert.equal(recall(facts)("journal_book", 3), "", "that is still to come");
    // Whoever slept at the farm first keeps his feet, and his son is home.
    const rested = { ...FACTS, revealed: true, climbed: true, welcomed: true };
    Object.assign(rested, { disguised: true, slept: true, son: "ashore" });
    const later = play("go_alone court hall bread footstool", rested);
    assert.ok(has(later, /Telemachus sits/));
    assert.ok(has(later, /I don’t fall/));
    assert.ok(!has(later, /night’s sleep/));
    assert.equal(rested.away, false);
  }
  console.log("farm or town: either way can be walked, and town costs him");
}

// The stool, the fight and the queen on the stair (issues #181 to #183). Antinous has
// a man on him if he answered back or hit too hard, and that lasts into the night.
if (!share) {
  for (const answer of [0, 1])
    for (const hit of ["bout_won", "bout_hard"]) {
      const facts = {
        ...FACTS,
        gifts_hidden: true,
        disguised: true,
        slept: true,
        son: "known",
        in_hall: true,
        fed: true,
      };
      const said = {};
      for (const name of `footstool listens word irus bout measure bout_soft ${hit} rebuke dusk`.split(
        " ",
      )) {
        const scene = perform(name, facts);
        said[name] = [];
        for (let beat; (beat = scene.next());) {
          said[name].push(beat);
          if (beat.answers.length) scene.answer(answer);
        }
      }
      const at = (name, words) =>
          said[name].findIndex((beat) => words.test(beat.words)),
        watched = !answer || hit === "bout_hard";
      // The insult, then the blow, then what he says to it.
      assert.ok(at("footstool", /rags/) < at("footstool", /footstool flies/));
      assert.ok(said.footstool.findIndex((b) => b.answers.length) > 1);
      // She asks for him before he has asked for anything.
      assert.equal(said.listens.at(-1).who, "Penelope");
      // What a blow could cost is said before he strikes one.
      assert.ok(said.measure[0].warns);
      assert.equal(facts.irus, hit === "bout_hard" ? "hard" : "light");
      assert.ok(facts.queen_heard && facts.dared && facts.rebuked);
      assert.equal(said.rebuke.filter((b) => b.who).length, 1, "one line");
      assert.equal(at("dusk", /One of Antinous’s men/) >= 0, watched);
    }
  console.log("stool, fight and queen: who is watched afterwards, and why");
}

// Penelope by the fire (issue #136). She doubts his name whatever he knows, and
// Melantho carries it off. The clasp wins a stranger her trust, and her plan.
{
  for (const name of [0, 1])
    for (const clasp of [0, 1])
      for (const from of [{}, { away: true, gifts_hidden: false }]) {
        const facts = {
            ...FACTS,
            gifts_hidden: true,
            disguised: true,
            word_sent: true,
            dusk: true,
            ...from,
          },
          said = [],
          picks = [name, clasp];
        for (const part of ["dusk", "queen"]) {
          const scene = perform(part, facts);
          for (let beat; (beat = scene.next());) {
            said.push(beat);
            if (beat.answers.length) scene.answer(picks.shift());
          }
        }
        const has = (words) => said.some((beat) => words.test(beat.words)),
          cues = said.map((beat) => beat.cue).filter(Boolean),
          at = (words) => said.findIndex((beat) => words.test(beat.words));
        assert.ok(facts.met_queen);
        assert.equal(facts.gave, ["cretan", "name"][name]);
        assert.equal(facts.clasp, ["told", "kept"][clasp]);
        // What it would cost is seen before he is asked.
        assert.ok(said[at(/has stopped clearing/)].warns);
        assert.ok(at(/has stopped clearing/) < at(/who you are/));
        // Melantho goes with his name, or is sent out so that he can be trusted.
        assert.equal(cues.includes("leaves"), !!name || !clasp);
        assert.equal(cues.includes("weeps"), !clasp);
        assert.equal(has(/his bow/), !name && !clasp, "her plan");
        assert.equal(has(/They’ve sent a ship/), !!from.away);
        assert.equal(has(/gold cup/), !!from.away);
        assert.ok(has(/Eurycleia nursed me/));
        const ask = recall(facts);
        assert.equal(ask("journal_book", 5).split(" / ").length, 4);
        assert.ok(ask("journal_line", "queen"));
      }
  console.log("Penelope: four ways to answer her, and she knows him by none");
}

// The nurse and the scar (issue #138). She always knows him. Who else hears of it
// depends on what he does then, and on who was left in the hall by the talk before.
{
  const LIT = ["dark", "light"],
    DID = ["held", "hushed", "spoke"];
  for (const gave of ["cretan", "name"])
    for (const clasp of ["told", "kept"])
      for (const lit of LIT)
        for (const did of DID)
          for (const away of [true, false]) {
            const facts = {
                ...FACTS,
                gifts_hidden: true,
                disguised: true,
                word_sent: true,
                dusk: true,
                queen_down: true,
                met_queen: true,
                gave,
                clasp,
                away,
              },
              said = [],
              picks = [LIT.indexOf(lit), DID.indexOf(did)],
              scene = perform("nurse", facts);
            for (let beat; (beat = scene.next());) {
              said.push(beat);
              if (beat.answers.length) scene.answer(picks.shift());
            }
            const has = (words) => said.some((beat) => words.test(beat.words)),
              at = (words) => said.findIndex((beat) => words.test(beat.words)),
              cues = said.map((beat) => beat.cue).filter(Boolean),
              listening = gave === "cretan" && clasp === "kept";
            assert.ok(facts.met_nurse);
            assert.deepEqual([facts.lit, facts.nurse], [lit, did]);
            // He sees what it could cost before each choice.
            assert.ok(said[at(/^The scar/)].warns);
            assert.equal(has(/still has a cup/), listening);
            assert.equal(cues.includes("turns"), lit === "dark");
            assert.equal(cues.includes("leaves"), listening && did === "spoke");
            // Athena turns her mind away only from a man in the dark.
            assert.equal(
              has(/why are you crying/i),
              lit === "light" && did !== "spoke",
            );
            assert.equal(
              has(/There are signs/),
              did === "spoke",
              "she doubts it",
            );
            assert.equal(has(/When you want their names/), did === "hushed");
            assert.equal(cues.at(-1), "fetches");
            const ask = recall(facts),
              thinks = ask("journal_thought"),
              card = ask("town_card");
            assert.equal(card.split(" / ").length, 2);
            assert.equal(
              /suitors will have heard/.test(card),
              gave === "name" || (listening && did === "spoke"),
            );
            assert.equal(/still at sea/.test(card), away);
            assert.equal(ask("journal_book", 5).split(" / ").length, 4);
            assert.ok(ask("journal_line", "nurse"));
            // He has only told her himself if he gave his name.
            assert.equal(
              /Two of us/.test(thinks),
              did === "spoke" && gave === "name",
            );
          }
  console.log("the nurse: she knows him, and he decides who else does");
}

// A box of talk is three lines at most on a phone 390 wide, which is about 116
// letters. Petros found four too long.
{
  const ink = readFileSync(
    new URL("../../narrative/climb.ink", import.meta.url),
    "utf8",
  );
  const long = [...ink.matchAll(/^(?!\s*\/\/)\s*(.+?) *# speaker:/gm)]
    .map(([, words]) => words)
    .filter((words) => words.length > 116);
  assert.deepEqual(long, [], "too long for a box on a phone");
  console.log("no box of talk is longer than three lines on a phone");
}

// The beach, one thing at a time, and the man at the fork (issue #165).
{
  const play = (name, facts, pick = 0) => {
    const scene = perform(name, facts),
      said = [];
    for (let beat; (beat = scene.next());) {
      said.push(beat);
      if (beat.answers.length) scene.answer(pick);
    }
    return said;
  };
  for (const pick of [0, 1]) {
    const facts = { ...FACTS },
      early = [0, 1, 2].map((i) => recall(facts)("intro", i));
    // Nobody tells him that his son is in danger before he is on the hill.
    for (const name of ["shepherd", "gold", "athena", "leave_beach"])
      early.push(...play(name, facts, pick).map((beat) => beat.words));
    assert.doesNotMatch(
      early.join(" "),
      /dead\.? his son|son .*(dead|kill)|Sparta/,
    );
    const [called] = play("hail", facts);
    assert.equal(called.kind, "aside", "he walks on while the man calls");
    assert.match(called.words, pick ? /Another suitor/ : /old man/);
    assert.equal(facts.hailed, pick ? "lord" : "beggar");
    const asked = play("herdsman", facts).map((beat) => beat.words);
    assert.match(asked[1], pick ? /not one of them/ : /hungry man/);
    // He sees a stranger. Nobody knows that the king is home.
    assert.doesNotMatch([called.words, ...asked].join(" "), /my lord|king/i);
  }
  // The gold is his own worry, before he knows the land and after (issue #178).
  const facts = { ...FACTS },
    woke = play("treasure", facts);
  assert.ok(facts.counted && woke.every((beat) => beat.kind === "sight"));
  assert.match(play("shepherd", facts).at(-1).words, /Look again\.$/);
  const [gold] = play("gold", facts);
  assert.ok(gold.warns && gold.kind === "sight" && facts.gold_told);
  assert.doesNotMatch(
    play("athena", facts)
      .map((beat) => beat.words)
      .join(" "),
    /gold|cave|gifts/,
  );
}

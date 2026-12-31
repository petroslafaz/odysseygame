// What a save holds, and what becomes of an older one. No browser is needed.
import assert from "node:assert/strict";
import { FACTS } from "../../src/climb/journey.ts";
import { keepJourney, openJourney } from "../../src/climb/save.ts";

const OWN = "ithaca-climb@/",
  AGAIN = OWN + ":again";
let phone = {};
const storage = {
  getItem: (key) => phone[key] ?? null,
  setItem: (key, value) => void (phone[key] = String(value)),
  removeItem: (key) => void delete phone[key],
};
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  get: () => storage,
});
/** Opens the page on this save. */
const open = (save, slot = OWN) => {
  phone = save === undefined ? {} : { [slot]: JSON.stringify(save) };
  return openJourney(OWN, slot);
};
const checks = {
  "nothing kept is a new journey"() {
    const j = open();
    assert.equal(j.fresh, true);
    assert.equal(j.at, undefined);
    assert.deepEqual(j.facts, FACTS);
    assert.notEqual(
      j.facts,
      FACTS,
      "the list of facts itself is never changed",
    );
  },
  "a save that can't be read is a new journey"() {
    phone = { [OWN]: "{half" };
    const j = openJourney(OWN, OWN);
    assert.equal(j.fresh, true);
    assert.deepEqual(j.facts, FACTS);
  },
  "a phone that refuses is a new journey, and the walk goes on"() {
    const refuse = () => {
      throw Error("refused");
    };
    const was = { ...storage };
    Object.assign(storage, {
      getItem: refuse,
      setItem: refuse,
      removeItem: refuse,
    });
    try {
      const j = openJourney(OWN, OWN);
      assert.equal(j.fresh, true);
      const kept = keepJourney(
        OWN,
        j,
        () => ({}),
        () => ({}),
      );
      kept.save();
      kept.replace();
    } finally {
      Object.assign(storage, was);
    }
  },
  "a journey begun at the climb's old address goes on"() {
    phone = {
      [OWN + "climb/"]: JSON.stringify({
        facts: { revealed: true },
        x: 3,
        z: 4,
      }),
    };
    const j = openJourney(OWN, OWN);
    assert.deepEqual(j.at, { x: 3, z: 4 });
    assert.equal(j.facts.revealed, true);
    assert.deepEqual(Object.keys(phone), [OWN]);
  },
  "but not over one begun at the main address"() {
    phone = {
      [OWN]: JSON.stringify({ x: 1, z: 1 }),
      [OWN + "climb/"]: JSON.stringify({ x: 3, z: 4 }),
    };
    assert.deepEqual(openJourney(OWN, OWN).at, { x: 1, z: 1 });
    assert.deepEqual(Object.keys(phone), [OWN]);
  },
  "a start of its own leaves his real journey alone"() {
    phone = { [OWN]: "his own", [AGAIN]: JSON.stringify({ x: 5, z: 6 }) };
    const j = openJourney(OWN, AGAIN);
    assert.deepEqual(j.at, { x: 5, z: 6 });
    const kept = keepJourney(
      AGAIN,
      j,
      () => ({ x: 7, z: 8 }),
      () => ({}),
    );
    kept.save();
    assert.equal(phone[OWN], "his own");
    kept.replace();
    assert.deepEqual(phone, { [OWN]: "his own" });
  },
  "a fact the game no longer has is dropped, and a new one is as at the start"() {
    const { facts } = open({ facts: { revealed: true, old_fact: 1 } });
    assert.equal("old_fact" in facts, false);
    // Athena spoke of the gold as the mist lifted, in those days.
    assert.ok(facts.gold_told);
    assert.ok(facts.counted);
    assert.deepEqual(
      { ...facts, revealed: false, counted: false, gold_told: false },
      FACTS,
    );
  },
  "a save from before the journal still knows where he has been"() {
    const j = open({
      facts: { revealed: true, saw_cave: true, advised: true },
    });
    assert.deepEqual(j.lived, ["shepherd", "cave", "athena"]);
  },
  "dogs he has not met are not in the journal"() {
    assert.deepEqual(open({ facts: {}, lived: ["shepherd", "dogs"] }).lived, [
      "shepherd",
    ]);
    assert.deepEqual(
      open({ facts: { met_dogs: true }, lived: ["dogs"] }).lived,
      ["dogs"],
    );
  },
  "endings the story has since gone past are not the end"() {
    const over = (facts) => !!open({ facts, finished: true }).finished;
    assert.equal(over({}), false, "the bread");
    assert.equal(over({ ended: "secret" }), true, "the farm");
    assert.equal(
      over({ ended: "secret", at_town: true }),
      false,
      "the town wall",
    );
    assert.equal(
      over({ ended: "secret", at_town: true, word_sent: true }),
      false,
      "the maid",
    );
    assert.equal(
      over({
        ended: "secret",
        at_town: true,
        word_sent: true,
        dusk: true,
        met_queen: true,
      }),
      false,
      "Penelope",
    );
    assert.equal(
      over({
        ended: "secret",
        at_town: true,
        word_sent: true,
        dusk: true,
        met_queen: true,
        met_nurse: true,
      }),
      true,
      "the nurse",
    );
    const caught = open({
      facts: { caught: true, early: true, set_out: true, bore: "knew" },
      finished: true,
      marks: [{ name: "fork" }],
    });
    assert.equal(caught.finished, true, "the gate");
  },
  "a journey past the fork in his own face opens at the fork"() {
    // Issue #179: the town and the hall are no longer built for a lord.
    const lord = open({
      facts: {
        revealed: true,
        advised: true,
        climbed: true,
        welcomed: true,
        early: true,
        set_out: true,
        met_goatherd: true,
        bore: "marked",
        at_town: true,
        in_hall: true,
        guarded: true,
        away: true,
        son: "gone",
        ended: "missed",
      },
      x: 60,
      z: -40,
      lived: ["shepherd", "athena", "gate", "town_road", "melanthius", "hall"],
      finished: true,
    });
    assert.deepEqual(lord.at, { x: 38.5, z: -5.6 });
    assert.equal(lord.finished, false);
    assert.deepEqual(lord.lived, ["shepherd", "athena", "gate"]);
    const { facts } = lord;
    assert.ok(facts.welcomed && facts.advised);
    for (const name of ["set_out", "at_town", "in_hall", "met_goatherd"])
      assert.equal(facts[name], false, name);
    assert.deepEqual([facts.son, facts.ended, facts.bore], ["", "", ""]);
    // A beggar, and whoever sets out in his own face now, stay where they are.
    const at = { x: 60, z: -40 };
    for (const [set, marks] of [
      [{ disguised: true, at_town: true }, []],
      [{}, [{ name: "fork" }]],
    ]) {
      const j = open({ facts: { set_out: true, ...set }, ...at, marks });
      assert.deepEqual(j.at, at);
      assert.equal(j.facts.set_out, true);
    }
  },
  "Athena waits only for a man in his own face"() {
    const gone = (facts) => open({ facts }).facts.athena_gone;
    assert.equal(gone({ climbed: true }), false);
    assert.equal(gone({ climbed: true, disguised: true }), true);
    assert.equal(gone({ climbed: true, welcomed: true }), true);
    assert.equal(gone({ welcomed: true, athena_gone: false }), false);
  },
  "a save cut off as his son left gets its ending"() {
    const { facts } = open({ facts: { son: "gone" } });
    assert.equal(facts.ended, "missed");
    assert.equal(facts.aged, true);
    assert.equal(
      open({ facts: { son: "gone", disguised: true } }).facts.aged,
      false,
    );
    assert.equal(open({ facts: { son: "gone", early: true } }).facts.ended, "");
  },
  "a save cut off as Melanthius spoke meets him again"() {
    const met = (facts) =>
      open({ facts: { met_goatherd: true, ...facts } }).facts.met_goatherd;
    assert.equal(met({}), false);
    assert.equal(met({ bore: "endured" }), true);
    assert.equal(met({ at_town: true }), true);
  },
  "the farmhand is met only if he was"() {
    const met = (facts, lived) => open({ facts, lived }).facts.met_farmhand;
    assert.equal(met({}, ["farmhand"]), true);
    assert.equal(met({}, []), false);
    assert.equal(met({ met_farmhand: false }, ["farmhand"]), false);
  },

  "a scene that is cut off is kept as if it had not begun"() {
    const { kept, now, reopen } = journey();
    kept.begins("athena");
    now.facts.advised = true;
    now.x = 9;
    kept.save();
    assert.equal(reopen().facts.advised, false);
    assert.equal(reopen().at.x, 1);
    assert.equal(
      keepJourney(OWN, reopen(), Object, Object).cutOff(),
      undefined,
      "it waits for him",
    );
    kept.ends();
    kept.save();
    assert.equal(reopen().facts.advised, true);
    assert.equal(reopen().at.x, 9);
    assert.equal(reopen().answered, undefined);
  },
  "what he has answered is not asked again"() {
    const { kept, reopen, now } = journey();
    kept.begins("athena");
    kept.answers("Make me old");
    kept.save();
    // The page opens, and is closed again in the same scene.
    const next = keepJourney(OWN, reopen(), () => structuredClone(now), Object);
    assert.equal(next.cutOff(), "athena");
    assert.deepEqual(next.begins("athena"), ["Make me old"]);
    assert.equal(next.cutOff(), undefined);
    next.answers("Go on");
    next.save();
    assert.deepEqual(reopen().answered, {
      scene: "athena",
      words: ["Make me old", "Go on"],
    });
    // Once it is over, the scene would begin anew.
    next.ends();
    assert.deepEqual(next.begins("athena"), []);
  },
  "answers that can't be read are dropped, and nothing else is"() {
    const save = {
      facts: { ...FACTS, revealed: true, welcomed: true },
      x: 19,
      z: -44,
      driven: 3,
      lived: ["shepherd", "gate"],
      named: ["Athena"],
      marks: [{ name: "mist" }],
    };
    const sound = open(save);
    for (const answered of [
      {},
      null,
      7,
      "farmer",
      [],
      { scene: "farmer" },
      { words: ["my name"] },
      { scene: "farmer", words: "my name" },
      { scene: "farmer", words: { length: 1 } },
      { scene: "farmer", words: ["my name", 1] },
      { scene: "farmer", words: [null] },
      { scene: "nobody", words: ["my name"] },
      { scene: "toString", words: ["my name"] },
    ]) {
      const what = JSON.stringify(answered),
        j = open({ ...save, answered });
      assert.equal(j.answered, undefined, what);
      assert.deepEqual(
        { ...j, answered: undefined },
        { ...sound, answered: undefined },
        what,
      );
      const kept = keepJourney(OWN, j, Object, Object);
      assert.equal(kept.cutOff(), undefined, what);
      assert.deepEqual(kept.begins("farmer"), [], what);
    }
    const good = { scene: "farmer", words: ["my name"] };
    assert.deepEqual(open({ ...save, answered: good }).answered, good);
  },
  "another scene doesn't take his answers"() {
    const { kept, reopen, now } = journey();
    kept.begins("athena");
    kept.answers("Make me old");
    kept.save();
    const next = keepJourney(OWN, reopen(), () => structuredClone(now), Object);
    assert.deepEqual(next.begins("cave"), []);
    assert.equal(next.cutOff(), "athena");
  },
  "an answer the story no longer has is taken back, with what came of it"() {
    const { kept, reopen, now } = journey();
    kept.begins("athena");
    kept.answers("Words since rewritten");
    now.facts.advised = true;
    assert.equal(kept.unsaid().advised, false);
    kept.save();
    assert.deepEqual(reopen().answered.words, []);
  },
  "what was settled before a scene holds if it is cut off"() {
    const { kept, reopen } = journey();
    kept.begins("night");
    kept.settled({ staying: true });
    kept.save();
    assert.equal(reopen().facts.staying, true);
  },
  "names and the last card are kept even in the middle of a scene"() {
    const { kept, reopen, now, lasting } = journey();
    now.facts.ended = "secret";
    kept.begins("setout");
    lasting.named.push("Athena");
    lasting.finished = true;
    kept.save();
    assert.deepEqual(reopen().named, ["Athena"]);
    assert.equal(reopen().finished, true);
  },
  "going back to a moment forgets the later ones"() {
    const { kept, reopen, now } = journey();
    kept.remember("mist", { x: 2, z: 3 });
    now.facts.climbed = true;
    kept.remember("hill", { x: 4, z: 5 });
    kept.remember("gate", { x: 6, z: 7 });
    now.facts.welcomed = true;
    kept.goBack(kept.marks()[1]);
    const j = reopen();
    assert.deepEqual(j.at, { x: 4, z: 5 });
    assert.equal(j.facts.climbed, true);
    assert.equal(j.facts.welcomed, false);
    assert.deepEqual(
      j.marks.map((mark) => mark.name),
      ["mist", "hill"],
    );
    assert.equal(j.marks[0].facts.climbed, false);
  },
  "a moment that comes again takes the place of the first"() {
    const { kept } = journey();
    kept.remember("gate", { x: 1, z: 1 });
    kept.remember("gate", { x: 2, z: 2 });
    assert.deepEqual(
      kept.marks().map((mark) => mark.x),
      [2],
    );
  },
  "everything kept is found again"() {
    const { kept, reopen, now } = journey();
    Object.assign(now, {
      driven: 12.5,
      lived: ["shepherd"],
      stowed: true,
      hallLeft: 3,
    });
    kept.save();
    const { driven, lived, stowed, hallLeft } = reopen();
    assert.deepEqual(
      { driven, lived, stowed, hallLeft },
      { driven: 12.5, lived: ["shepherd"], stowed: true, hallLeft: 3 },
    );
    assert.deepEqual(kept.stored(), JSON.parse(phone[OWN]));
  },
};
/** A journey under way. */
function journey() {
  phone = {};
  const now = {
      facts: { ...FACTS },
      x: 1,
      z: 1,
      driven: 0,
      lived: [],
      stowed: false,
      hallLeft: 0,
    },
    lasting = { finished: false, named: [] };
  return {
    now,
    lasting,
    kept: keepJourney(
      OWN,
      openJourney(OWN, OWN),
      () => structuredClone(now),
      () => lasting,
    ),
    reopen: () => openJourney(OWN, OWN),
  };
}
for (const [what, check] of Object.entries(checks))
  try {
    check();
  } catch (e) {
    e.message = `${what}: ${e.message}`;
    throw e;
  }
console.log(`${Object.keys(checks).length} checks of saves passed`);

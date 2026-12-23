// Plays every route through narrative/climb.ink the way the 3D test does.
import assert from "node:assert/strict";
import {
  FACTS,
  livedThrough,
  perform,
  recall,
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
            play("gifts");
            assert.equal(facts.gifts_hidden, false);
          }
          facts.way = way;
          if (look)
            for (const s of way === "road"
              ? ["well", "town_road", "herdsman", "spring"]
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
            said.some((s) => s.startsWith("The goat boy ran in")),
            facts.met_boy && !facts.disguised,
          );
          const last = said.at(-1);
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
          for (const [i, met] of [
            [5, facts.met_woman],
            [6, facts.met_boy],
            [7, facts.met_herdsman],
          ])
            assert.equal(!!ask("journal_person", i), met);
        }
console.log(`climb: ${taps.routes} routes, at most ${taps.most} boxes to tap`);

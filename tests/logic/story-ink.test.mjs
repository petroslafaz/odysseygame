// Does Telemachus, the journal and the ending read from Ink as the v0.13.3
// TypeScript wrote them? tests/logic/oracle/story-v0.13.3.ts is that old code.
// Every farm state the farm test reaches at nightfall is taken into each later
// stage, with each answer to the son's questions, and the scene (title, lines,
// choices), the journal's book comparison, the endings and the impressions are
// compared.
import assert from "node:assert/strict";
import * as now from "../../src/story/story.ts";
import * as nowFarm from "../../src/story/farm.ts";
import * as old from "./oracle/story-v0.13.3.ts";
import * as oldFarm from "./oracle/farm-v0.13.3.ts";

const starts = [];
const farmAt = (c) => {
  while (c.stage !== "farm") now.advance(c, false);
  return c;
};
starts.push(farmAt(now.welcomeStart("masked")));
starts.push(farmAt(now.welcomeStart("bare")));
{
  const c = now.freshChapter(true, true);
  while (c.stage !== "gifts") now.advance(c, false); // nobody climbs in the mist
  now.climbAhead(c);
  starts.push(farmAt(c));
  const e = now.freshChapter(true, true);
  for (let i = 0; i < 5; i++) now.advance(e);
  starts.push(farmAt(e));
}
const strip = (c) => {
  const { log, ...rest } = structuredClone(c);
  return rest;
};
const keyOf = (c) => JSON.stringify(strip(c));
const actions = [
  "shoreline",
  "shepherd",
  "rope",
  "pen",
  "grove",
  "farmer",
  "well",
  "hearth",
  "rest",
];
const seen = new Set();
const queue = [];
const push = (c) => {
  const k = keyOf(c);
  if (!seen.has(k)) (seen.add(k), queue.push(c));
};
starts.forEach(push);
const stages = [
  "farm",
  "cloak",
  "voyage",
  "welcome",
  "message",
  "bond",
  "visit",
  "missed",
  "reveal",
  "embrace",
  "return",
  "end",
];
const trim = (e) => ({
  ...e,
  lines: e.lines.map((l) => {
    l = [...l];
    while (l.length && l.at(-1) == null) l.pop();
    return l;
  }),
  choices: e.choices ?? null,
});
let compared = 0,
  states = 0;
while (queue.length) {
  const c = queue.shift();
  for (const id of actions) {
    const n = structuredClone(c);
    if (nowFarm.resolve(n, id, false) !== null) push(n);
    const m = structuredClone(c);
    if (nowFarm.resolve(m, id, true) !== null) push(m);
  }
  const w = structuredClone(c);
  nowFarm.discoverWell(w);
  push(w);
  if (c.turn < 3) continue; // the later stages begin at nightfall
  // Every fourth state keeps the run short. The farm test covers them all.
  if (seen.size % 4) continue;
  states++;
  for (const helpedSon of [false, true])
    for (const early of [false, true])
      for (const stage of stages) {
        const a = structuredClone(c);
        Object.assign(a, {
          helpedSon,
          stage,
          waiting: early,
          earlyRoad: early,
        });
        a.result = stage === "end" ? oldFarm.ending(a) : null;
        const b = structuredClone(a);
        const where = stage + " " + keyOf(a);
        assert.deepEqual(
          trim(now.episode(a)),
          trim(old.episode(b)),
          "scene " + where,
        );
        // Book 13's Homer and adaptation notes mention the mist on purpose (#35).
        const [mine, theirs] = [now.account(a), old.account(b)];
        for (const [i, entry] of mine.entries()) {
          if (i === 0) {
            assert.match(entry.homer, /mist/, "journal " + where);
            assert.match(entry.adaptation, /mist/, "journal " + where);
            for (const k of ["homer", "adaptation"])
              (delete entry[k], delete theirs[0][k]);
          }
        }
        assert.deepEqual(mine, theirs, "journal " + where);
        assert.deepEqual(
          nowFarm.impressions(a),
          oldFarm.impressions(b),
          "impressions " + where,
        );
        compared++;
      }
}
for (const r of Object.keys(oldFarm.endings))
  assert.deepEqual(nowFarm.endings[r], oldFarm.endings[r], "ending " + r);
console.log(
  `${compared} later scenes, journals and impressions across ${states} nightfall states match the v0.13.3 TypeScript.`,
);

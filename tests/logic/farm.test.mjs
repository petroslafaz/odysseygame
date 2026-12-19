// Does the Ink farm behave exactly as the v0.13.3 TypeScript did?
// tests/logic/oracle/farm-v0.13.3.ts is that old code, frozen. Starting from
// each way of arriving at the farm, this walks every reachable state by taking
// every opportunity (and walking to the well) and compares, in both, the menu,
// each opportunity's words, the result of doing it, the new hidden state, the
// journal log and the rules the world reads (listening, wary, trusted, proof).
import assert from "node:assert/strict";
import * as now from "../../src/story/farm.ts";
import * as old from "./oracle/farm-v0.13.3.ts";
import {
  freshChapter,
  welcomeStart,
  advance,
  climbAhead,
} from "../../src/story/story.ts";

const starts = [];
const farmAt = (c) => {
  while (c.stage !== "farm") advance(c, false);
  return c;
};
starts.push(farmAt(welcomeStart("masked")));
starts.push(farmAt(welcomeStart("bare")));
{
  // Climb at once and leave the gifts, in your own face. Then as the farm study (no welcome).
  const c = freshChapter(true, true);
  climbAhead(c);
  starts.push(farmAt(c));
  const d = freshChapter();
  climbAhead(d);
  starts.push(farmAt(d));
  // Hide the gifts, take the disguise, walk to the farm as in Homer.
  const e = freshChapter(true, true);
  for (let i = 0; i < 5; i++) advance(e);
  starts.push(farmAt(e));
  const f = freshChapter(true, true);
  climbAhead(f);
  f.giftsHidden = true; // rushed, but the stone was rolled first
  starts.push(farmAt(f));
}

const strip = (c) => {
  const { log, ...rest } = structuredClone(c);
  return rest;
};
const keyOf = (c) => JSON.stringify(strip(c));
const actions = ["shoreline", "shepherd", "rope", "pen", "grove", "farmer", "well", "hearth", "rest"];

let states = 0,
  transitions = 0;
const reached = new Set();
const seen = new Set();
const queue = [];
const push = (c) => {
  const k = keyOf(c);
  if (seen.has(k)) return;
  seen.add(k);
  queue.push(c);
};
starts.forEach(push);
while (queue.length) {
  const c = queue.shift();
  states++;
  const where = keyOf(c);
  reached.add("word:" + c.word).add("claim:" + c.claim).add("turn:" + c.turn);
  if (c.suspicion) reached.add("suspicion");
  if (c.weaving) reached.add("weaving");
  // The rules the world reads.
  for (const f of ["listening", "wary", "trusted", "confidence", "ending", "confidant"])
    assert.equal(now[f](c), old[f](c), `${f} at ${where}`);
  for (const byWell of [false, true])
    assert.equal(now.proof(c, byWell), old.proof(c, byWell), `proof ${byWell} at ${where}`);
  assert.deepEqual(now.impressions(c), old.impressions(c), `impressions at ${where}`);
  const a = now.yardOpening(c);
  const b = old.yardOpening(c);
  assert.deepEqual(
    a && { entry: a.entry, prompt: a.prompt, tale: a.tale.label, reveal: a.reveal.label },
    b && { entry: b.entry, prompt: b.prompt, tale: b.tale.label, reveal: b.reveal.label },
    `yardOpening at ${where}`,
  );
  // The menu.
  assert.deepEqual(now.options(c), old.options(c), `options at ${where}`);
  // Every action, offered or not, first answer and second.
  for (const id of actions)
    for (const second of [false, true]) {
      const n = structuredClone(c);
      const o = structuredClone(c);
      const tn = now.resolve(n, id, second);
      const to = old.resolve(o, id, second);
      assert.equal(tn, to, `${id}/${second} text at ${where}`);
      assert.deepEqual(n, o, `${id}/${second} state and log at ${where}`);
      transitions++;
      if (tn !== null) push(n);
    }
  // Walking to the well.
  const n = structuredClone(c);
  const o = structuredClone(c);
  assert.equal(now.discoverWell(n), old.discoverWell(o), `well at ${where}`);
  assert.deepEqual(n, o, `well state at ${where}`);
  push(n);
}
for (const k of ["word:spread", "word:stopped", "word:overheard", "claim:known", "claim:doubted", "turn:3", "suspicion", "weaving"])
  assert(reached.has(k), "never reached " + k);
console.log(
  `${states} farm states and ${transitions} transitions: Ink matches the v0.13.3 TypeScript exactly.`,
);

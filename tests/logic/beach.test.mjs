// Does the beach read from Ink exactly as the TypeScript wrote it in v0.13.3?
// tests/logic/golden/beach.json was made from the old TypeScript by
// scripts/golden-beach.mjs. Every combination of what the beach text depends on
// is compared: title, each line, its speaker, thought and guidance, the choices.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  freshChapter,
  scenes,
  climbAhead,
  welcomeStart,
  episode,
} from "../../src/story/story.ts";
import { entries, ask } from "../../src/story/script.ts";

// The old code wrote "no guidance" as undefined, which JSON stores as null.
const trim = (lines) =>
  lines.map((l) => {
    l = [...l];
    while (l.length && l.at(-1) == null) l.pop();
    return l;
  });
const golden = JSON.parse(
  readFileSync("tests/logic/golden/beach.json", "utf8"),
);
for (const g of golden.cases) {
  const c = freshChapter();
  Object.assign(c, {
    stage: g.state.stage,
    guise: g.state.guise || undefined,
    welcomeAs: g.state.welcomeAs || undefined,
    suppliedArrival: g.state.suppliedArrival,
    called: g.state.called,
  });
  const e = scenes(c)[g.state.stage];
  const where = JSON.stringify(g.state);
  assert.equal(e.title, g.title, where + " title");
  assert.deepEqual(trim(e.lines), trim(g.lines), where + " lines");
  assert.deepEqual(e.choices ?? null, g.choices, where + " choices");
}
for (const g of golden.climbs) {
  const c = freshChapter();
  c.giftsHidden = g.giftsHidden;
  c.stage = "gifts";
  climbAhead(c);
  assert.equal(c.log.at(-1), g.note);
}
// The mist hides the way up until Athena names the island, then it clears on her "Look again."
{
  const c = freshChapter();
  c.stage = "shore";
  climbAhead(c);
  assert.equal(c.stage, "shore", "Nobody climbs in the mist");
  assert.equal(c.rushed, false);
  c.stage = "smile";
  climbAhead(c);
  assert.equal(c.stage, "smile");
  const lines = scenes(c).smile.lines;
  assert.equal(lines[ask({}, "mist_clears_at")][1], "Look again.");
  assert.equal(ask(c, "place_name"), "An unknown shore");
  c.metAthena = true;
  assert.equal(ask(c, "place_name"), "Phorcys Bay");
}
// Callers may change what they are given without changing the next answer.
{
  const c = freshChapter();
  const first = scenes(c).shore.lines;
  first[0][1] = "changed";
  assert.notEqual(scenes(c).shore.lines[0][1], "changed");
}
// Editorial ids are unique, and the gate's bread lines carry them for the story desk.
{
  const ids = [
    ...readFileSync("narrative/homecoming.ink", "utf8").matchAll(
      /# id:([\w-]+)/g,
    ),
  ].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, "Duplicate editorial ID");
  for (const guise of ["masked", "bare"]) {
    const lines = episode(welcomeStart(guise)).lines;
    assert(lines.every((l) => ids.includes(entries.get(l)?.id)));
  }
}
console.log(
  golden.cases.length,
  "beach scenes from Ink match v0.13.3 word for word.",
);

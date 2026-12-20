// Writes tests/logic/golden/beach.json from the TypeScript story code.
// It was run once on v0.13.3 text before the beach moved to Ink. The file is
// the oracle that tests/logic/beach.test.mjs compares the Ink beach against.
// Re-run only when a beach line is changed on purpose, and say so in the PR.
import { writeFileSync } from "node:fs";
import { freshChapter, scenes, climbAhead } from "../src/story/story.ts";

const stages = [
  "shore",
  "smile",
  "gifts",
  "disguise",
  "beggar",
  "dogs",
  "rescue",
];
const cases = [];
for (const stage of stages)
  for (const guise of [undefined, "bare", "masked", "late"])
    for (const welcomeAs of [undefined, "pending", "bare", "masked"])
      for (const suppliedArrival of [false, true])
        for (const called of [false, true]) {
          const c = freshChapter();
          Object.assign(c, {
            stage,
            guise,
            welcomeAs,
            suppliedArrival,
            called,
          });
          const e = scenes(c)[stage];
          cases.push({
            state: {
              stage,
              guise: guise ?? "",
              welcomeAs: welcomeAs ?? "",
              suppliedArrival,
              called,
            },
            title: e.title,
            lines: e.lines,
            choices: e.choices ?? null,
          });
        }
const climbs = [];
for (const giftsHidden of [false, true]) {
  const c = freshChapter();
  c.giftsHidden = giftsHidden;
  c.stage = "gifts";
  climbAhead(c);
  climbs.push({ giftsHidden, note: c.log.at(-1) });
}
writeFileSync(
  "tests/logic/golden/beach.json",
  JSON.stringify({ cases, climbs }, null, 1) + "\n",
);
console.log(cases.length, "beach cases");

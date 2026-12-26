// What CI runs for a change (scripts/what-to-check.mjs, issue #95).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  HILL,
  OLDER,
  changedSince,
  suitesFor,
} from "../../scripts/what-to-check.mjs";

const all = [...HILL, ...OLDER];
const cases = [
  [["AGENTS.md"], []],
  [["design/design-log.md", "design/look.jpg", "guides/playing.md"], []],
  [[".github/ISSUE_TEMPLATE/work-item.yml"], []],
  [[], []],
  [["src/climb/main.ts", "design/design-log.md"], HILL],
  [["narrative/climb.ink", "narrative/climb.json", "index.html"], HILL],
  [["tests/browser/climb.mjs", "tests/logic/climb.test.mjs"], HILL],
  [["src/sound.ts"], HILL],
  [["narrative/homecoming.ink"], HILL],
  [["src/main.ts"], HILL],
  [["old/index.html"], HILL],
  [["licenses/Three.txt"], HILL],
  [["package-lock.json", "README.md"], HILL],
  [[".github/workflows/ci.yml"], HILL],
  [["something/new.xyz"], HILL],
  [null, HILL],
];
for (const [files, suites] of cases)
  assert.deepEqual(suitesFor(files), suites, String(files));
assert.equal(changedSince(""), null);
assert.equal(changedSince("no-such-commit"), null);

// Every suite named here is one the workflow can run, and the other way round.
const workflow = readFileSync(".github/workflows/ci.yml", "utf8");
const steps = workflow.match(/case "\$SUITE" in([\s\S]*?)esac/)[1];
assert.deepEqual(
  [...steps.matchAll(/^ +([a-z0-9|-]+)\)/gm)]
    .flatMap((m) => m[1].split("|"))
    .sort(),
  [...all].sort(),
);

console.log("What CI runs: rules hold.");

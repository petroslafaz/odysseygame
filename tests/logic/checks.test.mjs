// What CI runs for a change (scripts/what-to-check.mjs, issue #95).
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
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
  [["src/climb/main.ts", "src/sound.ts"], all],
  [["narrative/homecoming.ink"], all],
  [["src/main.ts"], all],
  [["old/index.html"], all],
  [["licenses/Three.txt"], all],
  [["package-lock.json", "README.md"], all],
  [[".github/workflows/ci.yml"], all],
  [["something/new.xyz"], all],
  [null, all],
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

// Skipping the older suites for src/climb/ holds only while nothing outside it
// imports it.
for (const name of readdirSync("src", { recursive: true })) {
  const file = join("src", name).replaceAll("\\", "/");
  if (!/\.(ts|css)$/.test(file) || file.startsWith("src/climb/")) continue;
  assert.doesNotMatch(
    readFileSync(file, "utf8"),
    /["'][^"'\n]*(climb\/|narrative\/climb)[^"'\n]*["']/,
    file + " uses the hill, so scripts/what-to-check.mjs must change",
  );
}
console.log("What CI runs: rules hold.");

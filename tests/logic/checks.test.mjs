// Which changes CI tests (scripts/what-to-check.mjs, issue #95).
import assert from "node:assert/strict";
import {
  affectsGame,
  baseFor,
  changedSince,
} from "../../scripts/what-to-check.mjs";

for (const files of [
  [],
  ["AGENTS.md"],
  ["design/design-log.md", "design/look.jpg", "guides/playing.md"],
  [".github/ISSUE_TEMPLATE/work-item.yml"],
])
  assert.equal(affectsGame(files), false, String(files));
for (const files of [
  null,
  ["src/climb/main.ts", "design/design-log.md"],
  ["narrative/climb.ink"],
  ["index.html"],
  ["licenses/Three.txt"],
  ["package-lock.json", "README.md"],
  [".github/workflows/ci.yml"],
  ["something/new.xyz"],
])
  assert.equal(affectsGame(files), true, String(files));
assert.equal(changedSince(null), null);
assert.equal(changedSince("no-such-commit"), null);
const push = { GITHUB_EVENT_NAME: "push", GITHUB_REPOSITORY: "no/such" };
assert.equal(baseFor({ ...push, GITHUB_REF_NAME: "a-branch" }), "origin/main");
assert.equal(baseFor({ GITHUB_EVENT_NAME: "workflow_dispatch" }), null);
console.log("What CI runs: rules hold.");

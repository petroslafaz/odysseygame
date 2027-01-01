// The story map (/story/) takes its words from climb.ink, but where its
// scenes stand and which choices they have are written by hand in
// src/ui/storyWalk.ts. This fails when climb.ink has a scene or an answer that the
// map can't reach, or no words for one that it can.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  choice,
  compare,
  deed,
  HOMER,
  JOURNEYS,
  known,
  LANE,
  LINES,
  performed,
  SCENES,
  title,
  walk,
} from "../../src/ui/storyWalk.ts";

// Not on the map: she only sends him away if he wanders up to her too soon.
// He hits Irus too softly, and tries again.
const LEFT_OUT = ["maid_early", "bout_soft"];

const choices = Object.entries(SCENES).filter(([, scene]) => scene[3]);
for (const [id, scene] of choices)
  assert.ok(
    scene[3].includes(HOMER[id]),
    `the first journey has no answer at ${id}`,
  );
for (const id of [...LINES.flat(), ...LANE])
  assert.ok(SCENES[id], `a line on the map leads to ${id}, which isn't there`);

for (const id in SCENES) assert.ok(title(id), `${id} has no title`);

// Each ready-made journey, and each again with one choice changed.
const seen = new Set(),
  did = new Set();
const go = (journey) => {
  const at = walk(journey);
  for (const [id, scene] of Object.entries(at)) {
    assert.ok(SCENES[id], `${id} isn't on the map`);
    seen.add(id);
    did.add(`${id}: ${scene.did}`);
  }
  return at;
};
const ends = JOURNEYS.map(([, set]) => {
  const journey = { ...HOMER, ...set };
  for (const [id, scene] of choices)
    for (const answer of scene[3]) go({ ...journey, [id]: answer });
  return go(journey).ended?.name;
});
assert.deepEqual(ends, [
  "The secret reunion",
  undefined,
  "A trusted household",
  "A dangerous rumour",
  "An uneasy alliance",
  "A missed reunion",
  undefined,
]);
for (const id in SCENES) assert.ok(seen.has(id), `no journey comes to ${id}`);
for (const [id, scene] of choices)
  for (const answer of scene[3])
    assert.ok(did.has(`${id}: ${answer}`), `${id}: ${answer} never happens`);

const ink = readFileSync("narrative/climb.ink", "utf8");
// The map's choices are the game's buttons. A line of its own is only for what has none.
const buttons = new Set(
  [...ink.matchAll(/^\s*[+*].*?\[([^\]]+)\]/gm)].map(([, words]) => words),
);
assert.ok(buttons.size > 30, "the buttons in climb.ink were found");
for (const [id, scene] of choices)
  for (const answer of scene[3]) {
    // Every other journey falls back on this one, so one is enough.
    assert.ok(choice(id, answer, HOMER), `${id}: ${answer} has no words`);
    assert.ok(
      !buttons.has(deed(id, answer)),
      `deed() in climb.ink retypes the button "${deed(id, answer)}"`,
    );
  }
const scenes = [
  ...ink
    .split("=== play ===")[1]
    .split("-> DONE")[0]
    .matchAll(/^- "(\w+)":/gm),
].map(([, name]) => name);
assert.ok(scenes.length > 50, "the scenes in climb.ink were found");
for (const scene of scenes)
  assert.ok(
    performed.has(scene) ||
      LEFT_OUT.includes(scene) ||
      // The farm on trial (issue #171) goes on the map if Petros keeps it.
      scene.startsWith("yard_"),
    `climb.ink has a scene "${scene}" that the story map doesn't show: add it to src/ui/storyWalk.ts`,
  );

// The point of the map: a choice shows what it changes later.
const { words } = compare(
  walk(HOMER),
  walk({ ...HOMER, gifts: "leave" }),
  "gifts",
);
for (const id of ["weaver", "bread", "footstool"])
  assert.ok(words.includes(id), `gold left on the beach changes ${id}`);

// And what people know, scene by scene, as the journal would say it.
{
  const at = walk({ ...HOMER, farmer: "scar" }),
    of = (id) => known(at, id).find((p) => p.id === "eumaeus");
  assert.match(of("gate").knows, /a stranger/);
  assert.match(of("farmer").knows, /knows his king/);
  assert.ok(of("farmer").fresh, "it is new where it changes");
  assert.ok(!of("night").fresh, "and only there");
}

console.log(
  `Story map: ${seen.size} scenes, ${did.size} outcomes, ${scenes.length} scenes in climb.ink.`,
);

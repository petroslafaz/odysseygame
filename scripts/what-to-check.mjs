// Works out what CI has to run for a change (issue #95). A file that no rule
// below names runs everything, so a new kind of file is never missed.
// Usage: node scripts/what-to-check.mjs [base]
// Without a base it asks for every suite.
import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const HILL = ["climb-1", "climb-2", "climb-3", "words"];
export const OLDER = [
  "ink",
  "story",
  "palace",
  "night",
  "morning",
  "contest",
  "farm-a",
  "farm-stranger",
  "farm-face",
  "village-controls",
];

// Nothing here is built into a page or read by a test.
const text = [/\.md$/, /^design\//, /^guides\//, /^\.github\/ISSUE_TEMPLATE\//];
// Only the main game uses these. tests/logic/checks.test.mjs holds the older
// game's source to never importing src/climb/.
const hill = [
  /^index\.html$/,
  /^src\/climb\//,
  /^narrative\/climb\.(ink|json)$/,
  /^tests\/browser\/climb\.mjs$/,
  /^tests\/logic\/(climb|drops|steady)\.test\.mjs$/,
];
const fits = (rules, file) => rules.some((rule) => rule.test(file));

/** The suites for a list of changed files. Null means the list is unknown. */
export function suitesFor(files) {
  if (!files) return [...HILL, ...OLDER];
  const game = files.filter((file) => !fits(text, file));
  if (!game.length) return [];
  return game.every((file) => fits(hill, file)) ? HILL : [...HILL, ...OLDER];
}

/** Files changed since HEAD left the base, or null when git cannot say. */
export function changedSince(base) {
  if (!base) return null;
  try {
    // A renamed file counts under both names.
    return execFileSync(
      "git",
      ["diff", "--name-only", "--no-renames", "-z", `${base}...HEAD`],
      {
        encoding: "utf8",
        maxBuffer: 1 << 28,
        stdio: ["ignore", "pipe", "ignore"],
      },
    )
      .split("\0")
      .filter(Boolean);
  } catch {
    return null;
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const files = changedSince(process.argv[2]);
  const suites = suitesFor(files);
  const said = !files
    ? "No base to compare with, so every suite runs."
    : !suites.length
      ? "Text only: no game tests, no preview, nothing to publish."
      : suites.length === HILL.length
        ? "Only the hill changed: the older game's suites are skipped."
        : "The older game may be affected: every suite runs.";
  console.log(said);
  for (const file of files ?? []) console.log("  " + file);
  if (process.env.GITHUB_OUTPUT)
    appendFileSync(
      process.env.GITHUB_OUTPUT,
      `game=${suites.length > 0}\nsuites=${JSON.stringify(suites)}\n`,
    );
  if (process.env.GITHUB_STEP_SUMMARY)
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, said + "\n");
}

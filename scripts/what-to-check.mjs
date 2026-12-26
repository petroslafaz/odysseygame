// Works out what CI has to run for a change (issue #95). A file that no rule
// below names counts as the game, so a new kind of file is never missed.
// Usage: node scripts/what-to-check.mjs [base | --all]
// The older game is frozen, so its suites run only with --all.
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
/** The suites for a list of changed files. Null means the list is unknown,
 * which counts as a change to the game. */
export function suitesFor(files) {
  if (!files) return HILL;
  const isText = (file) => text.some((rule) => rule.test(file));
  return files.every(isText) ? [] : HILL;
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
  const everything = process.argv[2] === "--all";
  const files = everything ? null : changedSince(process.argv[2]);
  const suites = everything ? [...HILL, ...OLDER] : suitesFor(files);
  const said = everything
    ? "Asked for by hand: every suite runs, the older game's too."
    : !files
      ? "No base to compare with, so the game's suites run."
      : !suites.length
        ? "Text only: no game tests, no preview, nothing to publish."
        : "The game may be affected: its suites run.";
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

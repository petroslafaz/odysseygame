// Works out whether a change can affect the game (issue #95). Text can't. Any
// other file counts as the game, so a new kind of file is never missed.
// Usage: node scripts/what-to-check.mjs [base]
// On GitHub it finds the base itself.
import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const run = (command, ...args) => {
  try {
    return execFileSync(command, args, {
      encoding: "utf8",
      maxBuffer: 1 << 28,
      stdio: ["ignore", "pipe", "ignore"],
    });
  } catch {
    return null;
  }
};

// Nothing here is built into a page or read by a test.
const text = [/\.md$/, /^design\//, /^guides\//, /^\.github\/ISSUE_TEMPLATE\//];

/** Whether these files can change the game. Null means the list is unknown. */
export const affectsGame = (files) =>
  !files || !files.every((file) => text.some((rule) => rule.test(file)));

/** Files changed since HEAD left the base, or null when git cannot say. */
export function changedSince(base) {
  if (!base) return null;
  // A renamed file counts under both names.
  const names = ["--name-only", "--no-renames", "-z"];
  return (
    run("git", "diff", ...names, `${base}...HEAD`)
      ?.split("\0")
      .filter(Boolean) ?? null
  );
}

/** What to compare with. A branch is compared with main as a whole, not push by
 * push. Main is compared with its last run that passed, so a change whose run
 * failed or was replaced in the queue is still tested and published by the next
 * one. A run started by hand has no base, so it tests the game. */
export function baseFor({
  GITHUB_EVENT_NAME: event,
  GITHUB_REF_NAME: branch,
  GITHUB_REPOSITORY: repo,
}) {
  if (event !== "push") return null;
  if (branch !== "main") return "origin/main";
  const passed = run(
    "gh",
    "api",
    `repos/${repo}/actions/workflows/ci.yml/runs?branch=main&event=push&status=success&per_page=1`,
    "--jq",
    ".workflow_runs[0].head_sha // empty",
  )?.trim();
  // After a rewound main the last pass proves nothing about this one.
  return passed &&
    run("git", "merge-base", "--is-ancestor", passed, "HEAD") !== null
    ? passed
    : null;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const files = changedSince(process.argv[2] ?? baseFor(process.env));
  const game = affectsGame(files);
  const said = !files
    ? "Nothing to compare with, so the game is tested."
    : game
      ? "This can change the game, so it is tested."
      : "Text only: no game tests, no preview, nothing to publish.";
  console.log(said);
  for (const file of files ?? []) console.log("  " + file);
  if (process.env.GITHUB_OUTPUT)
    appendFileSync(process.env.GITHUB_OUTPUT, `game=${game}\n`);
}

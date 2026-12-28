// Is the game the same as before? For work that moves code and must change nothing
// (issue #127). It builds the game as it was and as it is now, plays the same
// journeys in both, and says where they first differ. Nothing is kept.
// Usage: npm run same-game [-- <commit to compare with> [words in a journey's name]]
// It compares with where this branch left main, and takes about two and a half
// minutes. One journey takes twenty seconds. The answer is only about what
// record.mjs writes down: read there what that leaves out.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, symlinkSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { record } from "./record.mjs";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const [base = git("merge-base", "origin/main", "HEAD"), only] =
  process.argv.slice(2);

/** Builds the game in this folder and serves it. */
async function serve(folder) {
  execFileSync("npm", ["run", "-s", "build"], { cwd: folder, stdio: "pipe" });
  const root = join(folder, "dist"),
    types = { html: "text/html", js: "text/javascript", css: "text/css" };
  const server = createServer((ask, answer) => {
    const path = new URL(ask.url, "http://x").pathname,
      file = join(root, path === "/" ? "index.html" : path);
    try {
      const body = readFileSync(file);
      answer.setHeader(
        "Content-Type",
        types[file.split(".").pop()] ?? "application/octet-stream",
      );
      answer.end(body);
    } catch {
      answer.writeHead(404).end();
    }
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  return { server, url: `http://127.0.0.1:${server.address().port}/` };
}

/** The first moment at which each thing differs, earliest first. */
function differences(before, after) {
  const by = (log) => {
    const all = {};
    for (const [tick, what, value] of log)
      (all[what] ??= []).push([tick, value]);
    return all;
  };
  const a = by(before),
    b = by(after),
    found = [];
  for (const what of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const was = a[what] ?? [],
      is = b[what] ?? [];
    for (let i = 0; i < Math.max(was.length, is.length); i++)
      if (was[i]?.[0] !== is[i]?.[0] || was[i]?.[1] !== is[i]?.[1]) {
        found.push({ what, was: was[i], is: is[i] });
        break;
      }
  }
  const tick = ({ was, is }) => Math.min(was?.[0] ?? 1e9, is?.[0] ?? 1e9);
  return found.sort((x, y) => tick(x) - tick(y));
}
/** A long value from a little before it stops being the same. */
function apart(was, is) {
  const [a, b] = [was?.[1] ?? "nothing", is?.[1] ?? "nothing"];
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const cut = (s) => (i > 30 ? "…" : "") + s.slice(Math.max(0, i - 30), i + 70);
  return [cut(a), cut(b)];
}

const old = mkdtempSync(join(tmpdir(), "same-game-")),
  servers = [];
let same = true;
try {
  git("worktree", "add", "--detach", "--force", old, base);
  symlinkSync(resolve("node_modules"), join(old, "node_modules"));
  if (
    !readFileSync(join(old, "src/climb/main.ts"), "utf8").includes("world: ()")
  )
    throw Error(`${base} is from before #127, and can't be recorded.`);
  for (const folder of [old, resolve(".")]) servers.push(await serve(folder));
  const [before, after] = await Promise.all(
    servers.map(({ url }) => record(url, only)),
  );
  const scenes = new Set();
  for (const [name, log] of Object.entries(before)) {
    for (const [, what, value] of log)
      if (what === "saved")
        for (const [, kept] of JSON.parse(value))
          kept?.lived?.forEach((scene) => scenes.add(scene));
    const found = differences(log, after[name]);
    console.log(
      `${found.length ? "DIFFERS" : "same   "} ${name} (${Math.round(log.at(-1)[0] * 0.033)} s)`,
    );
    same &&= !found.length;
    for (const { what, was, is } of found.slice(0, 4)) {
      const [a, b] = apart(was, is);
      console.log(
        `  ${what}\n    before, at ${((was?.[0] ?? 0) * 0.033).toFixed(1)} s: ${a}\n    now,    at ${((is?.[0] ?? 0) * 0.033).toFixed(1)} s: ${b}`,
      );
    }
    if (found.length > 4) console.log(`  and ${found.length - 4} more`);
  }
  if (!only) {
    const missed = [
      ...readFileSync("narrative/climb.ink", "utf8")
        .split("=== play ===")[1]
        .split("-> DONE")[0]
        .matchAll(/^- "(\w+)":/gm),
    ]
      .map(([, scene]) => scene)
      // The one scene that isn't kept in the journal. The first journey has it.
      .filter((scene) => scene !== "lost_in_mist" && !scenes.has(scene));
    if (missed.length) {
      same = false;
      console.log("No journey comes to: " + missed.join(", "));
    }
  }
} finally {
  for (const { server } of servers) server.close();
  git("worktree", "remove", "--force", old);
  rmSync(old, { recursive: true, force: true });
}
console.log(same ? "The game is the same." : "The game is not the same.");
process.exitCode = same ? 0 : 1;

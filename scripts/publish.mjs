// Publishes site/index.html to one folder of the gh-pages branch and leaves
// every other folder alone. Usage: node scripts/publish.mjs <folder|.> [message]
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, normalize } from "node:path";

const git = (cwd, ...a) =>
  execFileSync("git", a, { cwd, encoding: "utf8" }).trim();
const dest = process.argv[2];
if (!dest || !/^(\.|[a-z0-9][a-z0-9/_-]*)$/.test(dest))
  throw new Error("Give a folder such as h/my-branch, or . for the root.");
const message = process.argv[3] || "Publish " + dest;
const root = git(".", "rev-parse", "--show-toplevel");
const source = join(root, "site", "index.html");
if (!existsSync(source)) throw new Error("Build site/index.html first (npm run standalone).");
const url = git(root, "remote", "get-url", "origin");

for (let attempt = 1; ; attempt++) {
  const work = mkdtempSync(join(tmpdir(), "pages-"));
  try {
    git(work, "init", "-q");
    git(work, "remote", "add", "origin", url);
    git(work, "fetch", "-q", "--depth=1", "origin", "gh-pages");
    git(work, "checkout", "-q", "-B", "gh-pages", "FETCH_HEAD");
    const target = join(work, normalize(dest));
    mkdirSync(target, { recursive: true });
    cpSync(source, join(target, "index.html"));
    // The story map and the older game’s Ink file (npm run story) go beside the game.
    const story = join(root, "site", "story");
    if (existsSync(story)) cpSync(story, join(target, "story"), { recursive: true });
    // The thatch roof comparison page (issue #48), when this branch builds it.
    const roofs = join(root, "site", "roofs");
    if (existsSync(roofs)) cpSync(roofs, join(target, "roofs"), { recursive: true });
    // The hilly Ithaca concept page, when this branch builds it.
    const hills = join(root, "site", "hills");
    if (existsSync(hills)) cpSync(hills, join(target, "hills"), { recursive: true });
    // The palace as a climb (issue #144), an experiment beside the game.
    const walk = join(root, "site", "walk");
    if (existsSync(walk)) cpSync(walk, join(target, "walk"), { recursive: true });
    // The older game, frozen, and the climb's address before it was the main game.
    for (const page of ["old", "climb"]) {
      rmSync(join(target, page), { recursive: true, force: true });
      cpSync(join(root, "site", page), join(target, page), { recursive: true });
    }
    git(work, "add", "-A");
    if (!git(work, "status", "--porcelain")) {
      console.log("Nothing changed in " + dest);
      break;
    }
    git(
      work,
      "-c", "user.name=ithaca-deploy",
      "-c", "user.email=deploy@users.noreply.github.com",
      "commit", "-q", "-m", message,
    );
    try {
      git(work, "push", "-q", "origin", "gh-pages");
      console.log("Published " + dest);
      break;
    } catch (e) {
      if (attempt >= 4) throw e;
      console.log("Push raced, retrying");
    }
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

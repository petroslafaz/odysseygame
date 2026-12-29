// Fails when a Markdown page points to something that isn't there: a page, a
// heading, a file or an npm command. It can't tell whether a sentence is true.
// Usage: node scripts/check-docs.mjs
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, normalize, join } from "node:path";

const pages = execFileSync(
  "git",
  ["ls-files", "-co", "--exclude-standard", "*.md"],
  { encoding: "utf8" },
)
  .trim()
  .split("\n")
  .filter(existsSync);
const commands = JSON.parse(readFileSync("package.json", "utf8")).scripts;
// These tell what was true on their date, so the files they name may be gone.
const past = /^design\/(design-log.*\.md|experiments\/)/;

/** Headings as GitHub names them in a link. A repeated one gets a number. */
function anchors(page) {
  const seen = new Map();
  const text = readFileSync(page, "utf8").replace(/^```[\s\S]*?^```/gm, "");
  return new Set(
    [...text.matchAll(/^#+ +(.+)$/gm)].map(([, heading]) => {
      const name = heading
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .trim()
        .toLowerCase()
        .replace(/[^\p{L}\p{N}_\- ]/gu, "")
        .replaceAll(" ", "-");
      const times = seen.get(name) ?? 0;
      seen.set(name, times + 1);
      return times ? `${name}-${times}` : name;
    }),
  );
}

const wrong = [];
for (const page of pages) {
  const text = readFileSync(page, "utf8");
  for (const [, link] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^[a-z]+:/i.test(link)) continue;
    const [path, anchor] = decodeURI(link).split("#");
    const target = path ? normalize(join(dirname(page), path)) : page;
    if (!existsSync(target)) wrong.push(`${page}: no such file: ${link}`);
    else if (anchor && target.endsWith(".md") && !anchors(target).has(anchor))
      wrong.push(`${page}: no such heading: ${link}`);
  }
  if (past.test(page)) continue;
  for (const [, path] of text.matchAll(
    /`((?:src|scripts|tests|narrative|design|guides|old|\.claude|\.github)\/[\w./-]+)`/g,
  ))
    if (!path.includes("NNN") && !existsSync(path))
      wrong.push(`${page}: no such file: ${path}`);
  for (const [, name] of text.matchAll(/npm run (?:-s )?([\w:-]+)/g))
    if (!commands[name]) wrong.push(`${page}: no such command: npm run ${name}`);
}
if (wrong.length) {
  console.error(wrong.join("\n"));
  process.exit(1);
}
console.log(`check-docs: ${pages.length} pages, every link and name is there.`);

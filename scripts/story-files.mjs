// Puts the older game's story beside the story map in site/story/:
//   Ithaca-single.ink  one file for Inky (Ithaca.ink with homecoming.ink appended)
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { compileFile } from "./inkfile.mjs";

const read = (p) => readFileSync(p, "utf8");
const main = read("narrative/Ithaca.ink");
if (!/^INCLUDE homecoming\.ink\s*$/m.test(main))
  throw Error("Ithaca.ink no longer includes homecoming.ink");
// The library goes at the end: its knots must not land inside the last function.
const single =
  main.replace(/^INCLUDE homecoming\.ink\s*$/m, "// (homecoming.ink is appended at the end of this file)") +
  "\n\n// ===== homecoming.ink =====\n" +
  read("narrative/homecoming.ink");

mkdirSync("site/story", { recursive: true });
writeFileSync("site/story/Ithaca-single.ink", single);
writeFileSync("site/story/Ithaca-single.json", compileFile("narrative/Ithaca.ink"));
console.log("Wrote site/story/Ithaca-single.ink");

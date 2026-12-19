import { readFileSync, writeFileSync } from "node:fs";
import { compileFile } from "./inkfile.mjs";

// Every script the game loads is compiled here, so the JSON never drifts.
const scripts = ["homecoming", "rumour"];
// The standalone story is compiled only to prove it still builds.
compileFile("narrative/Ithaca.ink");
const check = process.argv.includes("--check");
for (const name of scripts) {
  const json = compileFile(`narrative/${name}.ink`) + "\n";
  const file = `narrative/${name}.json`;
  if (check) {
    if (readFileSync(file, "utf8") !== json)
      throw Error("Run npm run ink to refresh " + file);
  } else writeFileSync(file, json);
}

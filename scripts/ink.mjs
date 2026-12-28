import { writeFileSync } from "node:fs";
import { compileFile } from "./inkfile.mjs";

// Every script the game loads is compiled here. The JSON is not in the
// repository: it is one long line, so two branches that changed the story always
// conflicted in it. npm builds it on install, and before each build and check.
const scripts = ["homecoming", "climb"];
// The standalone story is compiled only to prove it still builds.
compileFile("narrative/Ithaca.ink");
for (const name of scripts)
  writeFileSync(
    `narrative/${name}.json`,
    compileFile(`narrative/${name}.ink`) + "\n",
  );

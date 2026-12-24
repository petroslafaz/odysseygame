// Puts the pages that are never built again beside the main game in site/:
//   old/    the older game, frozen on 24 December 2026 (issue #61)
//   climb/  where the main game lived for a day, which leads on to it
import { copyFileSync, mkdirSync, rmSync } from "node:fs";
for (const [page, folder] of [
  ["old/frozen.html", "old"],
  ["climb/index.html", "climb"],
]) {
  rmSync("site/" + folder, { recursive: true, force: true });
  mkdirSync("site/" + folder, { recursive: true });
  copyFileSync(page, "site/" + folder + "/index.html");
}

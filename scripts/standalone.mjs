import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
// Makes one self-contained page from a Vite build. Without arguments it is the
// main game. Usage: node scripts/standalone.mjs [build folder] [output folder]
const read = (path) => readFileSync(path, "utf8");
const from = process.argv[2] || "dist";
const credits = ["Three", "Cinzel", "DM-Sans", "Dog-barks", "Laughter"]
  .map((name) => read("licenses/" + name + ".txt"))
  .concat(read("node_modules/inkjs/LICENSE.md"))
  .join("\n");
const built = read(from + "/index.html");
const html = built
  .replace(
    /<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+)">/,
    (_, path) => {
      const styles = read(from + path).replace(
        /url\((\/assets\/[^)]+)\)/g,
        (_, asset) => {
          const data = readFileSync(from + asset).toString("base64");
          return (
            "url(data:font/" + asset.split(".").pop() + ";base64," + data + ")"
          );
        },
      );
      return "<style>" + styles + "</style>";
    },
  )
  .replace(
    /<script type="module" crossorigin src="(\/assets\/[^"]+)"><\/script>/,
    (_, path) => {
      return (
        '<script type="module">\n' +
        read(from + path).replace(/<\/script/gi, "<\\/script") +
        "\n</script>"
      );
    },
  )
  .replace(
    "</body>",
    () =>
      '<template id="licenses">' +
      credits.replaceAll("&", "&amp;").replaceAll("<", "&lt;") +
      "</template></body>",
  );
if (/(src="|href="|url\()\/assets\//.test(html))
  throw new Error("External asset reference");
const output =
  process.env.FACE_OUT || process.env.STRANGER_OUT || process.argv[3] || "site";
mkdirSync(output, { recursive: true });
writeFileSync(
  output + "/index.html",
  process.env.FACE_OUT ? html.replace("<body>", "<body data-face>") : html,
);
// A separate, self-contained entry point for the farm study.
if (process.env.FARM_OUT) {
  mkdirSync(process.env.FARM_OUT, { recursive: true });
  writeFileSync(
    process.env.FARM_OUT + "/index.html",
    html.replace("<body>", "<body data-farm>"),
  );
}

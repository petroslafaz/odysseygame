import { checkJourney, checkTurn } from "./check.mjs";
import fs from "node:fs";
import { chromium } from "playwright-core";
import { rolldown } from "rolldown";
import { adapters } from "../art-bible/sources.mjs";
import { scan, output } from "../art-bible/scan.mjs";

// Reuse the studio locally at build time. The standalone page only receives
// the views it needs, with no network requests to the Art Bible or game.
fs.mkdirSync(output, { recursive: true });
const source = scan(false);
const meta = { demo: null, edits: source.edits };
const bundle = await rolldown({ input: "design/art-bible/studio.ts", plugins: [adapters(meta, source)] });
const code = (await bundle.generate({ format: "iife", minify: true })).output[0].code;
await bundle.close();
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
});
try {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  const p = await context.newPage();
  const errors = [];
  p.on("pageerror", (err) => errors.push(err));
  await p.setContent("<script>const META=" + JSON.stringify(meta).replaceAll("<", "\\u003c") + "</script>");
  await p.addScriptTag({ content: code });
  if (errors.length) throw errors[0];
  const data = await p.evaluate(async () => {
    art.prepare();
    let plates = {};
    // Same size, camera and number of views for every portrait.
    const portraits = ["farmer", "goddess", "queen"].map((id) => [id, 32, 308, 400, 0.45, 0.17]);
    for (const [id, n, w, h, ang, el] of [
      ...portraits,
      ["court", 1, 720, 510, 0.28, 0.92],
      ["king", 1, 260, 350, -0.44, 0.15],
      ["farm", 1, 710, 480, -0.5, 0.2],
      ["tree", 1, 600, 490, 0.48, 0.27],
      ["cypress", 1, 190, 420, 0.15, 0.23],
      ["bush", 1, 220, 210, 0.17, 0.22],
      ["pig0", 1, 260, 195, 0.4, 0.25],
      ["bread", 1, 400, 270, -0.5, 0.58],
      ["seat", 1, 350, 240, -0.46, 0.42],
      ["beggar", 1, 260, 350, -0.44, 0.15],
      ["skiff", 1, 500, 280, -0.6, 0.33],
    ]) {
      plates[id] = [];
      for (let i = 0; i < n; i++)
        plates[id].push(
          art
            .render(id, w, h, ang + (i * Math.PI * 2) / n, el, 1.08)
            .toDataURL("image/webp", n === 1 ? 0.94 : 0.83),
        );
    }
    return plates;
  });
  let html = fs.readFileSync("design/codex/layout.html", "utf8");
  const fonts = ["cinzel-600", "dm-sans-500", "dm-sans-700"]
    .map((id) => {
      const family = id.slice(0, -4),
        weight = id.slice(-3);
      const src = fs.readFileSync(
        "node_modules/@fontsource/" + family + "/files/" + family + "-latin-" + weight + "-normal.woff2",
        "base64",
      );
      return (
        "@font-face{font-family:" +
        (family === "cinzel" ? "Cinzel" : "DM") +
        ";font-weight:" +
        weight +
        ";src:url(data:font/woff2;base64," +
        src +
        ")}"
      );
    })
    .join("");
  const licenses = ["cinzel", "dm-sans"]
    .map((name) => fs.readFileSync("node_modules/@fontsource/" + name + "/LICENSE", "utf8"))
    .join("\n");
  html = html
    .replace("/*fonts*/", () => fonts)
    .replace("/*plates*/", () => JSON.stringify(data))
    .replace("<!--font licenses-->", () => "<!--" + licenses + "-->");

  html = html
    .replace("/*styles*/", () => fs.readFileSync("design/codex/style.css", "utf8"))
    .replace("/*app*/", () =>
      ["journey.js", "app.js"].map((file) => fs.readFileSync("design/codex/" + file, "utf8")).join("\n"),
    );
  // Smoke test both sample journeys on an isolated origin before publishing.
  await p.route("**/*", (r) =>
    r.request().url().startsWith("http://codex.test/")
      ? r.fulfill({ contentType: "text/html", body: html })
      : r.abort(),
  );
  p.setDefaultTimeout(7000);
  await p.goto("http://codex.test/odysseygame/codex/");
  if (errors.length) throw errors[0];
  await p.getByText("He drove the dogs away", { exact: false }).waitFor();
  const portrait = p.locator(".figure");
  await checkTurn(p, "Eumaeus");
  for (const id of ["farm", "bread", "xenia", "homer"]) {
    await p.locator("[data-to=" + id + "]").tap();
    await p.locator("[data-back]").tap();
    await portrait.waitFor();
  }
  await p.locator(".samples a").tap();
  await p.getByText("I showed him the scar", { exact: false }).waitFor();
  await p.locator(".close").tap();
  await p.locator("[data-to=index]").tap();
  await p.locator("[data-to=athena]").tap();
  await p.getByRole("heading", { name: "Athena" }).waitFor();
  await checkTurn(p, "Athena");
  await checkJourney(p);
  if (errors.length) throw errors[0];
  fs.mkdirSync("dist/codex", { recursive: true });
  fs.writeFileSync("dist/codex/index.html", html);
  console.log("Verified samples and saved journeys in dist/codex/index.html");
} finally {
  await browser.close();
}

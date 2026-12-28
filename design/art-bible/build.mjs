import fs from "node:fs";
import { chromium } from "playwright-core";
import { rolldown } from "rolldown";
import { scan, output } from "./scan.mjs";
import { attach } from "./evidence.mjs";
import { adapters } from "./sources.mjs";

const read = (p) => fs.readFileSync("design/art-bible/" + p, "utf8");
fs.mkdirSync(output, { recursive: true });
const S = scan(process.argv.includes("--palace"));
const { demo, main, edits, files, graph, builders, calls } = S;
const meta = {
  demo,
  main,
  edits,
  files,
  graph,
  counts: Object.fromEntries(
    ["Main graph", "Other source", "Prototype"].map((s) => [s, builders.filter((b) => b.scope === s).length]),
  ),
  uses: calls
    .filter((c) => c.name === "pot" && c.file.startsWith("src/climb/"))
    .map((c) => [c.file, c.line, c.code]),
};
const bundle = await rolldown({ input: "design/art-bible/studio.ts", plugins: [adapters(meta, S)] });
const code = (await bundle.generate({ format: "iife", minify: true })).output[0].code;
await bundle.close();
let html = read("layout.html").replace("/*STYLES*/", () => read("style.css"));
for (let [f, n] of [
  ["cinzel", 600],
  ["dm-sans", 400],
])
  html = html.replace(
    "FONT_" + n,
    fs.readFileSync(
      "node_modules/@fontsource/" + f + "/files/" + f + "-latin-" + n + "-normal.woff2",
      "base64",
    ),
  );
const license = ["three", "@fontsource/dm-sans", "@fontsource/cinzel"]
  .map((n) => fs.readFileSync("node_modules/" + n + "/LICENSE", "utf8"))
  .join("\n");
const json = (x) => JSON.stringify(x).replaceAll("<", "\\u003c");
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
});
try {
  const page = await browser.newPage({ viewport: { width: 1250, height: 850 } });
  const errors = [];
  page.on("pageerror", (err) => errors.push(err));
  const core = code.replaceAll("</script", "<\\/script");
  await page.setContent("<script>const META=" + json(meta) + "</script><script>" + core + "</script>");
  if (errors.length) throw errors[0];
  const items = await page.evaluate(() => {
    window.art.prepare();
    const entries = {};
    for (const { make, ...item } of window.art.items) {
      const img = window.art.portrait(item.id);
      if (
        entries[item.id] ||
        !item.tris ||
        !item.size.every(Number.isFinite) ||
        !img.startsWith("data:image/webp;base64,")
      )
        throw Error("Invalid study " + [item.id, item.tris, item.size, img.slice(0, 40)]);
      entries[item.id] = { ...item, img };
    }
    return entries;
  });
  attach(S, meta, items);
  html = html
    .replace("/*DATA*/", () => "const META=" + json(meta) + ", THUMBS=" + json(items) + ";")
    .replace("/*CORE*/", () => core)
    .replace("/*APP*/", () => read("app.js"))
    .replace("<!--CREDITS-->", () => license.replaceAll("&", "&amp;").replaceAll("<", "&lt;"));
  // Exercise the actual page on an isolated local origin, including browser storage.
  await page.route("**/*", (route) =>
    route.request().url() === "http://art.test/"
      ? route.fulfill({ contentType: "text/html", body: html })
      : route.abort(),
  );
  await page.goto("http://art.test/");
  page.setDefaultTimeout(15000);
  if (errors.length) throw errors[0];
  if ((await page.locator(".card").count()) !== Object.keys(items).length)
    throw Error("Incomplete collection");
  for (const tab of ["Review", "Standards", "Progress", "Collection"]) {
    await page.getByRole("button", { name: tab, exact: true }).click();
    if (tab === "Review") {
      await page.locator("[data-a]").first().click();
      await page.locator("dialog[open] canvas").first().waitFor();
      await page.getByRole("button", { name: "Close", exact: true }).click();
    }
    if (errors.length) throw errors[0];
  }
  await page.addStyleTag({
    content:
      ".grid{grid-template-columns:repeat(9,1fr);gap:4px}.num,.mark,.dots,.tag,.caption .row,header,footer,.top,.filters,.bar{display:none}.caption{padding:1px}.caption strong{font:13px DM}.wrap{width:100%}",
  });
  await page.evaluate(() => Promise.all(Array.from(document.images, (img) => img.decode())));
  await page.screenshot({ path: output + "/contact-sheet.jpg", fullPage: true, quality: 90 });
  if (errors.length) throw errors[0];
  fs.writeFileSync(output + "/index.html", html);
  console.log(Object.keys(items).length + " studies built and checked at " + output + "/index.html");
} finally {
  await browser.close();
}

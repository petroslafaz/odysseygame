import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  p.setDefaultTimeout(100000);
  const errors = [];
  p.on("pageerror", (e) => {
    console.error(e.message);
    errors.push(e.message);
  });
  p.on("console", (m) => {
    if (m.type() === "error") {
      console.error(m.text());
      errors.push(m.text());
    }
  });
  const dir = process.env.SHOTS || "dist/roof-captures";
  mkdirSync(dir, { recursive: true });
  const capture = async (name) => {
    await p.waitForSelector('main[aria-busy="false"]');
    await p.screenshot({ path: dir + "/" + name + ".jpg", quality: 94 });
    console.log(name);
  };
  await p.goto(process.env.ROOF_URL || "http://127.0.0.1:3033/roofs/");
  await capture("phone");
  const canvases = p.locator("main canvas");
  const images = () =>
    canvases.evaluateAll((nodes) =>
      nodes.map((c) => c.toDataURL("image/jpeg")),
    );
  const start = await images();
  assert.equal(new Set(start).size, 4);
  await p.tap("main button:nth-child(3)");
  await capture("detail");
  assert.match(await p.locator("main button:visible").innerText(), /Weathered reed/);
  await p.tap("#focus button:last-child");
  assert.equal(await p.locator("main button:visible").count(), 1);
  await p.tap("#focus button:first-child");
  await p.tap("#light");
  await capture("afternoon");
  assert.equal(await p.getAttribute("#light", "aria-pressed"), "true");
  const later = await images();
  assert.ok(start.every((s, i) => s !== later[i]));
  await p.tap("#light");
  await p.tap("#views button:nth-child(3)");
  await capture("steps");
  await p.setViewportSize({ width: 844, height: 390 });
  await p.tap("#views button:nth-child(2)");
  await capture("landscape");
  await p.setViewportSize({ width: 1280, height: 840 });
  await p.tap("#views button:first-child");
  await capture("hut");
  await p.tap("#views button:nth-child(2)");
  await capture("roof");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

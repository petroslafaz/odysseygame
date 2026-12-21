import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";

// Serve site/ first, for example: npx vite preview --outDir site --port 3033
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const context = await browser.newContext({
    viewport: { width: 390, height: 780 },
    hasTouch: true,
    isMobile: true,
    // Views change at once, so each capture is the settled view.
    reducedMotion: "reduce",
  });
  const p = await context.newPage();
  p.setDefaultTimeout(40000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  const dir = process.env.SHOTS || "dist/hill-captures";
  mkdirSync(dir, { recursive: true });
  const frame = () =>
    p.evaluate(
      () =>
        new Promise((done) =>
          requestAnimationFrame(() => requestAnimationFrame(done)),
        ),
    );
  const capture = async (name) => {
    await frame();
    await p.screenshot({ path: `${dir}/${name}.jpg`, quality: 92 });
    console.log(name);
  };
  await p.goto(process.env.HILLS_URL || "http://127.0.0.1:3033/hills/");
  await p.waitForSelector("body.ready");
  assert.equal(await p.locator(".sign:visible").count(), 6);
  const tabs = p.locator("nav button");
  assert.equal(await tabs.count(), 7);
  for (let i = 0; i < 7; i++) {
    await tabs.nth(i).tap();
    assert.equal(await tabs.nth(i).getAttribute("aria-pressed"), "true");
    await capture((await tabs.nth(i).innerText()).toLowerCase());
  }
  await tabs.nth(1).tap();
  await p.tap("#walk");
  assert.equal(await p.innerText("#walk"), "Pause");
  await frame();
  await capture("walk");
  await p.tap("#walk");
  assert.equal(await p.innerText("#walk"), "Walk the road");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

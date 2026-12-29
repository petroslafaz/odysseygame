import assert from "node:assert/strict";

// Synthetic saves on the isolated smoke-test origin. Exercise the same
// paths as Pages, including a branch whose main game has progressed further.
export async function checkJourney(p) {
  const main = "/odysseygame/",
    branch = main + "h/farm-test/";
  const url = (path) => "http://codex.test" + path + "codex/";
  const key = (path) => "ithaca-climb@" + path;
  const set = async (path, facts) =>
    p.evaluate(([k, f]) => localStorage.setItem(k, JSON.stringify({ facts: f })), [key(path), facts]);
  const rows = () => p.locator(".row").evaluateAll((nodes) => nodes.map((el) => el.dataset.to));
  const snapshot = () => p.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()));
  await set(main, { revealed: true, welcomed: true, claim: "known", at_palace: true, met_queen: true });
  await set(branch, { revealed: true, welcomed: false, claim: "none" });
  await set(branch + ":again", { welcomed: true, claim: "doubted" });
  const before = await snapshot();
  await p.goto(url(branch));
  assert.deepEqual(await rows(), ["athena"]);
  await p.locator("[data-to=athena]").tap();
  assert.deepEqual(await rows(), []);
  await p.getByText("My replay", { exact: true }).tap();
  await p.locator("[data-to=eumaeus]").tap();
  await p.getByText("I told him my name", { exact: false }).waitFor();
  await p.goto(url(main));
  await p.locator("[data-to=penelope]").tap();
  await checkTurn(p, "Penelope");
  await p.locator("[data-back]").tap();
  assert((await rows()).includes("palace") && (await rows()).includes("penelope"));
  await p.locator("[data-to=eumaeus]").tap();
  await p.getByText("I showed him the scar", { exact: false }).waitFor();
  assert.equal(await snapshot(), before);
  await p.goto(url(branch) + "index.html");
  assert.deepEqual(await rows(), ["athena"]);
  const game = await p.context().newPage();
  await game.route("**/*", (r) => r.fulfill({ contentType: "text/html", body: "<p>Game tab</p>" }));
  try {
    await game.goto("http://codex.test" + branch + "game");
    await game.evaluate(
      (k) => localStorage.setItem(k, JSON.stringify({ facts: { welcomed: true, claim: "known" } })),
      key(branch),
    );
    await p.locator("[data-to=eumaeus]").waitFor();
    await game.evaluate(
      (k) => localStorage.setItem(k, JSON.stringify({ facts: { welcomed: false } })),
      key(branch),
    );
    await p.getByText("My journey has begun", { exact: false }).waitFor();
    assert.deepEqual(await rows(), []);
  } finally {
    await game.close();
  }
  await p.evaluate((k) => localStorage.setItem(k, "{bad data"), key(branch));
  await p.reload();
  await p.getByText("Sample · At the gate", { exact: true }).waitFor();
  assert.equal(await p.evaluate((k) => localStorage.getItem(k), key(branch)), "{bad data");
}

export async function checkTurn(p, name) {
  const figure = p.locator(".figure");
  const first = await figure.getAttribute("src");
  await p.getByRole("button", { name: "Turn " + name }).tap();
  const turned = await figure.getAttribute("src");
  assert(turned && first !== turned, name + " did not turn");
  await figure.evaluate((img) => img.decode());
}

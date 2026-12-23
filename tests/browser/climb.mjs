import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";

// The beach-to-farm climb (issue #56), walked both ways at phone size.
// Serve site/ first, for example: npx vite preview --outDir site --port 3033
const url = process.env.CLIMB_URL || "http://127.0.0.1:3033/climb/?check";
const dir = process.env.SHOTS || "dist/climb-captures";
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});

async function visit() {
  const context = await browser.newContext({
    viewport: { width: 390, height: 780 },
    hasTouch: true,
    isMobile: true,
  });
  const p = await context.newPage();
  p.setDefaultTimeout(40000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  const open = async () => {
    await p.goto(url);
    await p.waitForSelector("body.ready");
  };
  await open();
  const facts = () => p.evaluate(() => climb.facts());
  const beat = () => p.evaluate(() => climb.beat());
  const at = () => p.evaluate(() => climb.at());
  const pass = (s) => p.evaluate((s) => climb.pass(s), s);
  const capture = async (name) => {
    await p.evaluate(() => climb.draw());
    await p.screenshot({ path: `${dir}/${name}.jpg`, quality: 88 });
  };
  /** Walk there. Returns seconds taken and every box that opened on the way. */
  const go = (x, z) =>
    p.evaluate(
      ([x, z]) => {
        climb.go(x, z);
        const seen = [];
        let time = 0;
        while (climb.walking() && time < 120) {
          climb.pass(0.2);
          time += 0.2;
          const b = climb.beat();
          if (b && !seen.includes(b.words)) seen.push(b.words);
          if (b?.kind === "speech") break;
        }
        return { time, seen, at: climb.at(), stopped: climb.beat()?.kind };
      },
      [x, z],
    );
  /** Follow a path by its middle, as a thumb would. */
  const follow = (name, from, to) =>
    p.evaluate(
      ([name, from, to]) => {
        const line = climb.way(name).slice(from, to);
        let steps = 0;
        for (const { x, z } of line) {
          for (let i = 0; i < 60; i++) {
            const a = climb.at();
            if (Math.hypot(a.x - x, a.z - z) < 0.25) break;
            climb.steer(x, z);
            climb.pass(0.033);
            steps++;
            if (climb.beat()?.kind === "speech")
              return { steps, talked: climb.beat().words };
          }
          const a = climb.at();
          const off = Math.hypot(a.x - x, a.z - z);
          if (off > 0.6) return { steps, stuck: { x, z, off } };
        }
        return { steps };
      },
      [name, from, to],
    );
  /** Tap through a conversation, giving these answers. */
  const talk = async (...answers) => {
    let boxes = 0;
    for (let i = 0; i < 20; i++) {
      const b = await beat();
      if (b?.kind !== "speech") break;
      boxes++;
      if (b.answers.length)
        await p.locator("#answers button").nth(answers.shift()).tap();
      else {
        await pass(0.5);
        await p.tap("#speech");
      }
    }
    return boxes;
  };
  const meet = async (i) => {
    await p.evaluate((i) => climb.goal(i), i);
    await pass(5);
  };
  /** Press something that opens the page afresh, and wait for the new one. */
  const reopen = async (selector) => {
    await p.evaluate(() => (window.old = true));
    await p.tap(selector);
    await p.waitForFunction(
      () => !window.old && document.body?.classList.contains("ready"),
    );
  };
  return {
    reopen,
    p,
    open,
    facts,
    beat,
    at,
    pass,
    capture,
    go,
    follow,
    talk,
    meet,
    errors,
    context,
  };
}

// ───────── By the road, disguised, gifts in the cave
async function byRoad() {
  const v = await visit();
  await v.pass(1);
  await v.capture("1-mist");
  // The mist keeps him on the beach, and says so once.
  const lost = await v.go(15, -6.4);
  assert.ok(lost.at.y < 0.6, "he stays on the beach while the mist holds");
  assert.deepEqual(lost.seen, ["I can’t make out a way up in this mist."]);
  await v.pass(6);
  assert.equal(await v.beat(), undefined, "a thought fades without a tap");
  // A held thumb steers him.
  const before = await v.at();
  const touch = await v.context.newCDPSession(v.p);
  const finger = (type, x, y) =>
    touch.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: type === "touchEnd" ? [] : [{ x, y }],
    });
  await finger("touchStart", 60, 420);
  await finger("touchMove", 40, 420);
  await v.pass(0.7);
  await finger("touchEnd");
  const steered = await v.at();
  assert.ok(steered.x < before.x - 1, "a held thumb steers him west");
  await v.pass(1);
  assert.ok(
    Math.abs((await v.at()).x - steered.x) < 0.6,
    "letting go stops him",
  );

  await v.meet(0);
  let boxes = await v.talk();
  assert.ok((await v.facts()).revealed);
  // Under the olive, into the cave, and she shuts it after him.
  await v.meet(2);
  await v.capture("2a-carried");
  assert.ok(!(await v.facts()).gifts_hidden);
  await v.go(-2.4, -7.3);
  await v.pass(1.5);
  assert.match((await v.beat()).words, /offerings to the Nymphs/);
  await v.capture("2b-cave");
  await v.go(-2.4, -2.4);
  await v.pass(2);
  assert.ok((await v.facts()).gifts_hidden);
  await v.capture("2c-sealed");
  const shut = await v.go(-2.4, -7.3);
  assert.ok(
    Math.hypot(shut.at.x + 2.4, shut.at.z + 7.1) > 2.4,
    "the stone stays shut",
  );
  await v.pass(5);
  await v.meet(1);
  await v.capture("2-athena");
  boxes += await v.talk(0);
  await v.pass(1);
  assert.ok((await v.facts()).disguised);
  // Nothing on the way up may stop him.
  await v.go(1, 0.6);
  const up = await v.follow("road", 2, 24);
  assert.ok(!up.talked && !up.stuck, JSON.stringify(up));
  assert.ok((await v.facts()).climbed);
  await v.capture("3-road");
  // The woman at the well sees an old man, and gives him water.
  await v.go(20.6, -2.2);
  await v.pass(1.5);
  assert.match((await v.beat()).words, /^You’ve come a long way, old man/);
  await v.capture("3b-well");
  // Halfway up, the page is closed and opened again.
  await v.pass(4);
  const left = await v.at();
  await v.open();
  const back = await v.at();
  assert.ok(Math.hypot(left.x - back.x, left.z - back.z) < 0.5, "same place");
  const kept = await v.facts();
  assert.ok(kept.disguised && kept.gifts_hidden && kept.climbed, "same story");
  await v.p.evaluate(() => climb.goal(1));
  await v.pass(1);
  assert.equal(await v.beat(), undefined, "Athena is gone for good");

  await v.go(39, -26);
  await v.pass(1.5);
  assert.match((await v.beat()).words, /^An old man/);
  await v.capture("4-spring");
  // Eumaeus's man comes down with the boar, and says nothing unless asked.
  const turnoff = await v.p.evaluate(() => climb.way("road")[24]);
  const walk = await v.go(turnoff.x, turnoff.z);
  assert.notEqual(walk.stopped, "speech");
  await v.p.evaluate(() => {
    for (let i = 0; i < 60 && !climb.beat(); i++) {
      climb.goal(3);
      climb.pass(0.5);
    }
  });
  assert.equal((await v.beat()).who, "Herdsman");
  await v.capture("4b-herdsman");
  assert.equal(await v.talk(), 2);
  assert.ok((await v.facts()).met_herdsman);
  await v.go(turnoff.x, turnoff.z);
  const rest = await v.follow("road", 24, 61);
  assert.ok(!rest.stuck, JSON.stringify(rest));
  await v.pass(1.5);
  const f = await v.facts();
  assert.equal(f.way, "road");
  assert.ok(f.met_dogs, "the dogs see whoever comes up the road");
  await v.capture("5-dogs");
  boxes += await v.talk(0);
  await v.pass(1);
  assert.ok((await v.facts()).welcomed);
  await v.pass(4);
  await v.capture("6-bread");
  assert.ok(await v.p.locator("#end").isVisible());
  assert.ok(boxes <= 12, `${boxes} boxes`);
  // The journal has the whole journey, and both books beside the poem.
  await v.p.tap("#journal");
  assert.equal(await v.p.locator("#past p").count(), 9);
  assert.equal(await v.p.locator("#books details").count(), 2);
  await v.p.tap("#books details:last-child summary");
  const poem = v.p.locator("#books details:last-child p").first();
  await poem.waitFor();
  await poem.scrollIntoViewIfNeeded();
  await v.p.screenshot({ path: `${dir}/7-journal.jpg`, quality: 88 });
  await v.p.tap("#close");
  // He goes back to the foot of the hill, to take the other way up.
  await v.p.tap("#pause");
  assert.deepEqual(await v.p.locator("#marks button").allTextContents(), [
    "Outside Eumaeus’s gate",
    "At the foot of the hill",
    "When the mist lifted",
  ]);
  await v.p.screenshot({ path: `${dir}/8-pause.jpg`, quality: 88 });
  await v.p.tap("#marks button:nth-child(2)");
  await v.reopen("#yes");
  const again = await v.facts();
  assert.ok(again.disguised && again.gifts_hidden, "what came before stays");
  assert.ok(!again.climbed && !again.met_woman, "what came after is gone");
  assert.ok((await v.at()).y < 1, "he stands at the foot of the steps");
  // Starting again asks first, and then forgets everything.
  await v.p.tap("#pause");
  assert.equal(await v.p.locator("#marks button").count(), 2);
  await v.p.tap("#restart");
  await v.p.tap("#no");
  assert.ok((await v.facts()).revealed, "nothing is lost by asking");
  await v.p.tap("#restart");
  await v.reopen("#yes");
  assert.equal((await v.facts()).revealed, false);
  assert.deepEqual(v.errors, []);
  console.log(`road: ${boxes} boxes`);
}

// ───────── By the goat path, in his own face, gifts left on the sand
async function byGoatPath() {
  const v = await visit();
  await v.meet(0);
  let boxes = await v.talk();
  await v.meet(1);
  boxes += await v.talk(1);
  await v.pass(5);
  await v.go(6.3, -5.3);
  const up = await v.follow("goat", 2, 48);
  assert.ok(!up.talked && !up.stuck, JSON.stringify(up));
  let f = await v.facts();
  assert.ok(f.climbed && !f.disguised && !f.gifts_hidden);
  // The boy took him for a suitor, and ran to tell Eumaeus.
  assert.ok(f.met_boy, "the boy calls out as he passes");
  const boy = await v.p.evaluate(() => climb.boy());
  assert.ok(Math.hypot(boy.x + 4.7, boy.z + 20.9) > 15, JSON.stringify(boy));
  await v.capture("7-goat-path");
  // Where the path opens, the camera draws back to his own roof, wordless.
  const near = await v.p.evaluate(() => climb.zoom());
  await v.go(-5.6, -31);
  await v.pass(6);
  assert.ok((await v.p.evaluate(() => climb.zoom())) < near * 0.5);
  assert.equal(await v.beat(), undefined, "nobody explains the view");
  await v.capture("7b-overlook");
  await v.go(-10.4, -19.6);
  await v.pass(3);
  assert.match((await v.beat()).words, /^A ship/);
  await v.capture("8-headland");
  const cliff = await v.p.evaluate(() => climb.hears());
  await v.go(9.2, -51.6);
  await v.pass(3);
  f = await v.facts();
  assert.ok(f.watched && !f.met_dogs, "he can watch before the dogs know");
  await v.capture("9-ledge");
  await v.pass(12);
  assert.equal(await v.beat(), undefined, "overheard words end by themselves");
  await v.go(17, -47);
  await v.pass(1.5);
  f = await v.facts();
  assert.equal(f.way, "goat");
  assert.ok(f.met_dogs);
  boxes += await v.talk(1);
  await v.pass(1);
  f = await v.facts();
  assert.ok(f.welcomed && f.called && !f.disguised);
  await v.capture("10-own-face");
  // The sea and the wind are left behind, and the fire is close.
  const yard = await v.p.evaluate(() => climb.hears());
  assert.ok(cliff.sea > 5 * yard.sea && cliff.wind > yard.wind);
  assert.ok(yard.fire > 5 * cliff.fire);
  assert.deepEqual(v.errors, []);
  console.log(`goat path: ${boxes} boxes`);
}

// ───────── Leaving without her advice, and how long each way takes
async function straightUp() {
  const v = await visit();
  await v.meet(0);
  await v.talk();
  // The way to town ends where the test does, and he says why.
  const first = await v.go(44.4, -8.2);
  await v.pass(1);
  assert.match((await v.beat()).words, /^That way is the town/);
  await v.go(1, 0.6);
  const { time } = await v.go(17, -47.5);
  assert.ok(
    first.seen.some((w) => w.includes("Eumaeus")),
    "she still names him as he goes",
  );
  const f = await v.facts();
  assert.ok(!f.advised && !f.disguised && f.climbed);
  console.log(`tapping the farm: ${time.toFixed(0)} s`);
  for (const way of ["road", "goat"])
    console.log(
      way,
      ((await v.p.evaluate((w) => climb.length(w), way)) / 3.63).toFixed(0),
      "s",
    );
  assert.deepEqual(v.errors, []);
}

// ───────── He walks straight, keeps to a path, and goes round what grows
async function sureFooted() {
  const v = await visit();
  await v.meet(0);
  await v.talk();
  const walked = await v.p.evaluate(() => {
    const canvas = document.querySelector("canvas");
    canvas.setPointerCapture = () => {};
    const thumb = (type, clientX, clientY) =>
      canvas.dispatchEvent(
        new PointerEvent(type, { pointerId: 7, clientX, clientY }),
      );
    const headings = (from, dx, dy, steps) => {
      climb.put(from.x, from.z);
      climb.pass(1.5);
      thumb("pointerdown", 195, 370);
      thumb("pointermove", 195 + dx, 370 + dy);
      const out = [];
      let last = climb.at();
      for (let i = 0; i < steps; i++) {
        climb.pass(0.1);
        const now = climb.at();
        out.push(Math.atan2(now.x - last.x, now.z - last.z));
        last = now;
      }
      thumb("pointerup", 195 + dx, 370 + dy);
      return out;
    };
    // Over the open meadow south of the well.
    const open = headings({ x: 16, z: -1 }, -120, 90, 10);
    const road = climb.way("road"),
      goat = climb.way("goat");
    const reach = (p, way) =>
      Math.min(...way.map((q) => Math.hypot(q.x - p.x, q.z - p.z)));
    let brushed = 0,
      strayed = 0;
    for (const way of [road, goat])
      for (let i = 3; i + 6 < 54; i += 5) {
        climb.put(way[i].x, way[i].z);
        climb.go(way[i + 6].x, way[i + 6].z);
        for (let k = 0; k < 90 && climb.walking(); k++) {
          climb.pass(0.1);
          const p = climb.at();
          if (climb.beat()?.kind === "speech") return { talked: p };
          if (Math.min(reach(p, road), reach(p, goat)) > 2.2) strayed++;
          for (const [x, z, r] of climb.growing())
            if (Math.hypot(x - p.x, z - p.z) < r * 0.6) brushed++;
        }
      }
    return { bend: Math.max(...open) - Math.min(...open), brushed, strayed };
  });
  assert.ok(walked.bend < 0.09, JSON.stringify(walked));
  assert.equal(walked.brushed, 0, "he walks round trees and bushes");
  assert.equal(walked.strayed, 0, "a tap along a path keeps him on it");
  assert.deepEqual(v.errors, []);
}

// ───────── Sound on a phone that refuses it after a drag, as an iPhone does
async function strictPhone() {
  const context = await browser.newContext({
    viewport: { width: 390, height: 780 },
    hasTouch: true,
    isMobile: true,
  });
  await context.addInitScript(() => {
    const Real = window.AudioContext;
    navigator.audioSession = { type: "auto" };
    window.AudioContext = class extends Real {
      #allowed = false;
      get state() {
        return this.#allowed ? "running" : "suspended";
      }
      async resume() {
        if (window.event?.type !== "click") return;
        this.#allowed = true;
        return super.resume();
      }
    };
  });
  const p = await context.newPage();
  await p.goto(url);
  await p.waitForSelector("body.ready");
  // A click follows its tap a little later, and later still on a slow machine.
  const clicks = () => p.evaluate(() => window.clicks);
  const count = () =>
    p.evaluate(() => {
      window.clicks = 0;
      addEventListener("click", () => window.clicks++);
    });
  await count();
  const on = async () => {
    await p.evaluate(() => climb.draw());
    return p.locator("#audio").getAttribute("aria-pressed");
  };
  const tap = async (...where) => {
    const before = await clicks();
    if (where.length) await p.touchscreen.tap(...where);
    else await p.tap("#audio");
    await p.waitForFunction((n) => window.clicks > n, before);
  };
  const session = () => p.evaluate(() => navigator.audioSession.type);
  await tap(200, 420);
  assert.equal(await on(), "false", "silent until he asks");
  await tap();
  assert.equal(await on(), "true");
  assert.equal(await session(), "playback", "heard on a muted phone");
  await tap();
  assert.equal(await on(), "false");
  assert.equal(await session(), "auto");
  await tap(200, 420);
  assert.equal(await on(), "false", "off stays off");
  await tap();
  // He comes back, and his first touch is a drag, which the phone refuses.
  await p.reload();
  await p.waitForSelector("body.ready");
  await count();
  const touch = await context.newCDPSession(p);
  for (const [type, x] of [
    ["touchStart", 60],
    ["touchMove", 120],
    ["touchEnd"],
  ])
    await touch.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: x ? [{ x, y: 420 }] : [],
    });
  assert.equal(await on(), "false", "the button admits there is no sound yet");
  // The browser may swallow the tap that follows a swipe, so tap until one lands.
  for (let i = 0; i < 4 && !(await clicks()); i++) {
    await p.touchscreen.tap(200, 420);
    await p.waitForTimeout(500);
  }
  assert.equal(await clicks(), 1);
  assert.equal(await on(), "true", "the first tap that lands brings it back");
}

// ───────── The journal and the pause menu, and a journey kept before they existed
async function pages() {
  const v = await visit();
  const { p } = v;
  const names = () => p.locator("#names strong").allTextContents();
  // On the unknown shore it gives nothing away.
  await p.tap("#journal");
  assert.equal(await p.textContent("#where"), "An unknown shore");
  assert.deepEqual(await names(), ["Penelope", "Telemachus"]);
  assert.ok(!(await p.locator("#books details").count()));
  assert.ok(await p.locator("#lived").isHidden());
  await p.tap("#close");
  // Time stands still while he reads.
  await p.keyboard.press("Escape");
  assert.ok(await p.locator("#resume").isVisible());
  assert.ok(await p.locator("#back").isHidden(), "nowhere to go back to yet");
  const before = await v.at();
  await p.keyboard.down("ArrowRight");
  await p.waitForTimeout(500);
  assert.deepEqual(await v.at(), before);
  await p.keyboard.up("ArrowRight");
  await p.keyboard.press("Escape");
  assert.ok(await p.locator("#panel").isHidden());
  await p.keyboard.press("j");
  assert.ok(await p.locator("#notes").isVisible());
  await p.tap("#close");
  // An older save has no list of scenes and no moments to go back to.
  await p.addInitScript(
    (old) =>
      localStorage.setItem(
        "ithaca-climb@" + location.pathname,
        JSON.stringify(old),
      ),
    {
      facts: {
        revealed: true,
        advised: true,
        climbed: true,
        met_boy: true,
        way: "goat",
      },
      x: 20,
      z: -35,
      finished: false,
      driven: 0,
    },
  );
  await v.open();
  await p.tap("#journal");
  const past = await p.locator("#past p").allTextContents();
  assert.equal(past.length, 4);
  assert.match(past[2], /gifts still lying on the sand/);
  assert.match(past[3], /took you for a suitor/);
  assert.deepEqual(await names(), [
    "Penelope",
    "Telemachus",
    "Athena",
    "Eumaeus",
    "The suitors",
    "The goat boy",
  ]);
  assert.deepEqual(v.errors, []);
}

try {
  // Name one to run it alone: npm run test:climb -- byRoad
  const all = [byRoad, byGoatPath, straightUp, sureFooted, strictPhone, pages];
  const only = process.argv.slice(2);
  const run = all.filter((t) => !only.length || only.includes(t.name));
  assert.ok(run.length, "no such test");
  const done = await Promise.allSettled(run.map((t) => t()));
  for (const d of done) if (d.status === "rejected") console.error(d.reason);
  assert.ok(done.every((d) => d.status === "fulfilled"));
} finally {
  await browser.close();
}

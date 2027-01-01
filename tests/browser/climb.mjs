import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { AsyncLocalStorage } from "node:async_hooks";
import { mkdirSync } from "node:fs";

// The beach-to-farm climb (issue #56), walked both ways at phone size.
// Serve site/ first, for example: npx vite preview --outDir site --port 3033
const url = process.env.CLIMB_URL || "http://127.0.0.1:3033/?check";
const dir = process.env.SHOTS || "dist/climb-captures";
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});

// Each test's own pages, so that they can be closed when it is over.
const pagesOf = new AsyncLocalStorage();
async function phone(options) {
  const context = await browser.newContext(options);
  // GitHub’s machine draws slowly, and a page may wait for the others’ turn.
  context.setDefaultTimeout(90000);
  pagesOf.getStore().push(context);
  return context;
}

/** Opens the climb on a phone: at the start, at one of the starts in from.ts, or
 * from a save. Opening it takes longer than most of what is checked there, so
 * open it where the check begins. */
async function visit(begin) {
  const from = typeof begin === "string" ? begin : undefined,
    kept = from ? undefined : begin;
  const context = await phone({
    viewport: { width: 390, height: 780 },
    hasTouch: true,
    isMobile: true,
  });
  const p = await context.newPage();
  // Begin partway, as someone who closed the page there would.
  if (kept)
    await p.addInitScript((kept) => {
      const slot = "ithaca-climb@" + location.pathname;
      if (!localStorage.getItem(slot))
        localStorage.setItem(slot, JSON.stringify(kept));
    }, kept);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  const open = async (from) => {
    await p.goto(from ? `${url}&from=${from}` : url);
    await p.waitForSelector("body.ready");
  };
  await open(from);
  const facts = () => p.evaluate(() => climb.facts());
  const beat = () => p.evaluate(() => climb.beat());
  const at = () => p.evaluate(() => climb.at());
  const pass = (s) => p.evaluate((s) => climb.pass(s), s);
  const capture = async (name) => {
    await p.evaluate(() => climb.draw());
    await p.screenshot({ path: `${dir}/${name}.jpg`, quality: 88 });
  };
  /** The same, once the words have come into view. */
  const shown = async (name) => {
    await p.evaluate(() => climb.draw());
    await p.waitForTimeout(700);
    await capture(name);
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
      await pass(2.1); // the words appear one at a time
      if (b.answers.length)
        await p.locator("#answers button").nth(answers.shift()).tap();
      else {
        await pass(0.5);
        await p.tap("#speech");
      }
    }
    return boxes;
  };
  /** He looks over the gold, and then the shepherd comes (issue #178). */
  const joined = () =>
    until(
      "the shepherd",
      "!climb.beat() && climb.offers().some((o) => o.label === 'Speak to the shepherd')",
      40,
    );
  const meet = async (i) => {
    if (i === 0) await joined();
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
  /** Go up to someone by the words on the button. */
  const seek = async (label, seconds = 8) => {
    const open = await p.evaluate((l) => climb.seek(l), label);
    assert.ok(open, `nothing to press for "${label}"`);
    await pass(seconds);
  };
  /** Answer by the words, not by the place in the list. */
  const say = async (...words) => {
    for (let i = 0; i < 20; i++) {
      const b = await beat();
      if (b?.kind !== "speech") break;
      await pass(2.1);
      if (b.answers.length) {
        const n = b.answers.indexOf(words[0]);
        assert.ok(n >= 0, `"${words[0]}" is not in ${b.answers}`);
        words.shift();
        await p.locator("#answers button").nth(n).tap();
      } else {
        await pass(0.5);
        await p.tap("#speech");
      }
    }
    assert.deepEqual(words, [], "not everything was said");
  };
  const night = async () => {
    await p.evaluate(() =>
      climb.set({ sat_on: "ground", asked: true, story: "cretan", ossa_at: "back", met_farmhand: true, late: true }),
    );
    await seek("Sit on the goatskin", 12);
    await seek("Stay the night", 4);
    await until("sleep", "climb.farm().asleep", 20);
    await capture("6b-night");
    assert.ok((await facts()).slept);
    await dawn();
  };
  /** Let time pass until something is so. */
  const until = async (what, test, most = 60) => {
    for (let i = 0; i < most; i++) {
      if (await p.evaluate(test)) return;
      await pass(1);
    }
    assert.fail(`never came: ${what}`);
  };
  /** The ship in the dark, the ship in the bay, and then he wakes. It is one
   * long look, and the page never goes dark. A tap hurries it. */
  const dawn = async (hurry) => {
    await p.evaluate(() => {
      window.dark = false;
      new MutationObserver(
        ([m]) => (window.dark ||= m.target.classList.contains("on")),
      ).observe(document.getElementById("veil"), { attributes: true });
    });
    await until("the crossing", "climb.farm().leg === 0");
    await pass(2);
    await capture("13-at-sea");
    if (hurry) await p.touchscreen.tap(195, 400);
    await until("the bay", "climb.farm().leg === 1", hurry ? 4 : 20);
    await pass(3);
    await capture("14-landing");
    await until("the way back up", "climb.farm().leg === 2");
    await pass(3);
    await capture("14b-up-the-hill");
    await until("the morning", "climb.farm().leg < 0");
    assert.ok(!(await p.evaluate(() => window.dark)), "no fade to black");
    assert.equal((await facts()).son, "ashore");
    assert.ok(!(await p.evaluate(() => climb.farm())).asleep);
  };
  return {
    seek,
    say,
    night,
    dawn,
    until,
    reopen,
    p,
    open,
    facts,
    beat,
    at,
    pass,
    capture,
    shown,
    go,
    follow,
    talk,
    meet,
    joined,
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
  // A thought fades without a tap. The next one is about the gold.
  await v.until("the end of it", "!/in this mist/.test(climb.beat()?.words)", 7);
  await v.until("silence", "climb.facts().counted && !climb.beat()", 25);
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
  const up = await v.follow("road", 2, 16);
  assert.ok(!up.talked && !up.stuck, JSON.stringify(up));
  assert.ok((await v.facts()).climbed);
  await v.capture("3-road");
  // The woman at the well sees an old man, and gives him water.
  await v.go(20.6, -2.2);
  await v.pass(1.5);
  assert.match((await v.beat()).words, /^You’ve come a long way, old man/);
  await v.capture("3b-well");
  // Halfway up, the page is closed and opened again. She has finished: closed
  // while she speaks, she would say it again (issue #124).
  await v.until("the end of her words", "!climb.beat()", 10);
  const left = await v.at();
  await v.open();
  const back = await v.at();
  assert.ok(Math.hypot(left.x - back.x, left.z - back.z) < 0.5, "same place");
  const kept = await v.facts();
  assert.ok(kept.disguised && kept.gifts_hidden && kept.climbed, "same story");
  await v.p.evaluate(() => climb.goal(1));
  await v.pass(1);
  assert.equal(await v.beat(), undefined, "Athena is gone for good");

  // Eumaeus's man waits at the fork with the boar. He has called out, and he is
  // still there to say more after the well.
  await v.go(23, -10);
  assert.equal((await v.facts()).hailed, "beggar");
  await v.until("the end of his words", "!climb.beat()", 10);
  await v.seek("Speak to the herdsman", 6);
  assert.equal((await v.beat()).who, "Herdsman");
  await v.capture("4b-herdsman");
  assert.equal(await v.talk(), 2);
  assert.ok((await v.facts()).met_herdsman);
  await v.go(39, -26);
  await v.pass(1.5);
  assert.match((await v.beat()).words, /^An old man/);
  await v.capture("4-spring");
  const turnoff = await v.p.evaluate(() => climb.way("road")[24]);
  const walk = await v.go(turnoff.x, turnoff.z);
  assert.notEqual(walk.stopped, "speech");
  const rest = await v.follow("road", 24, 61);
  assert.ok(!rest.stuck, JSON.stringify(rest));
  await v.pass(1.5);
  const f = await v.facts();
  assert.equal(f.way, "road");
  assert.ok(f.met_dogs, "the dogs see whoever comes up the road");
  await v.capture("5-dogs");
  await v.until("the bread", "climb.facts().welcomed", 30);
  await v.pass(4);
  await v.capture("6-bread");
  // One more than before: Petros agreed three short boxes from Athena (#90),
  // where there were two long ones.
  assert.ok(boxes <= 13, `${boxes} boxes`);
  // The farm is open to him now, and the day waits until he sits down to stay.
  assert.ok(await v.p.locator("#end").isHidden());
  await v.pass(90);
  assert.equal(await v.p.evaluate(() => climb.farm().hour), 0, "no clock");
  await v.night();
  // The journal has the whole journey, and both books beside the poem.
  await v.p.tap("#journal");
  assert.equal(
    await v.p.locator("#past p").count(),
    12,
  );
  assert.equal(await v.p.locator("#books details").count(), 2);
  await v.p.tap("#tab-homer");
  await v.p.tap("#books details:last-child summary");
  const poem = v.p.locator("#books details:last-child p").first();
  await poem.waitFor();
  await poem.scrollIntoViewIfNeeded();
  await v.p.screenshot({ path: `${dir}/7-journal.jpg`, quality: 88 });
  await v.p.tap("#close");
  // He goes back to the foot of the hill, to take the other way up.
  await v.p.tap("#pause");
  assert.deepEqual(await v.p.locator("#marks button").allTextContents(), [
    "The morning your son came home",
    "Before nightfall at the farm",
    "Outside Eumaeus’s gate",
    "At the foot of the hill",
    "When the mist lifted",
  ]);
  await v.p.screenshot({ path: `${dir}/8-pause.jpg`, quality: 88 });
  await v.p.tap("#marks button:nth-child(4)");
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
  await v.pass(6);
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
  await v.pass(20);
  assert.equal(await v.beat(), undefined, "overheard words end by themselves");
  await v.go(17, -47);
  await v.until("the bread", "climb.facts().welcomed", 30);
  f = await v.facts();
  assert.equal(f.way, "goat");
  assert.ok(f.met_dogs && !f.disguised);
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
  // At the fork he thinks of what lies each way.
  const first = await v.go(44.4, -8.2);
  await v.pass(1);
  assert.match((await v.beat()).words, /^That way is my house/);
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

/** Players missed what a choice would cost them, because the words went as they
 * walked on, and came when it was too late to turn round. */
async function warned() {
  const v = await visit("beach");
  // With sound on, so that the owl is asked to call.
  await v.p.tap("#audio");
  /** Seconds the words stay while he walks to a place. */
  const walk = (x, z, seconds) =>
    v.p.evaluate(
      ([x, z, seconds]) => {
        const stayed = {};
        climb.go(x, z);
        for (let s = 0; s < seconds; s += 0.033) {
          climb.pass(0.03);
          const b = climb.beat();
          if (b?.warns) stayed[b.words] = (stayed[b.words] ?? 0) + 0.033;
        }
        return stayed;
      },
      [x, z, seconds],
    );
  const readable = (stayed, words) => {
    const line = Object.keys(stayed).find((w) => words.test(w));
    assert.ok(line, `${words} in ${JSON.stringify(stayed)}`);
    assert.ok(
      stayed[line] > 1.5 + line.split(" ").length * 0.25,
      `"${line}" went after ${stayed[line].toFixed(1)} s`,
    );
  };
  // She calls after him, and he can still turn round.
  readable(await walk(9, -6, 5.7), /know that face/);
  assert.equal((await v.facts()).climbed, false);
  await v.go(2.4, 1.4);
  await v.pass(5);
  assert.equal((await v.facts()).climbed, false);
  await v.seek("Speak to Athena");
  await v.talk(1);
  readable(await walk(2.4, 1.4, 7), /careful who sees you/);
  // The gold is still lying there, and that can be mended too.
  readable(await walk(9, -6, 5.2), /gold is still/);
  await v.go(2.4, 1.4);
  assert.equal((await v.facts()).climbed, false);
  await v.seek("Take up the gifts");
  // Straight up the steps while she is still speaking (a playtest of PR 114).
  await v.open("beach");
  await v.pass(6);
  await v.seek("Speak to Athena");
  await v.talk(0);
  assert.match((await v.beat()).words, /your own son/);
  readable(await walk(20, -8, 7.2), /gold is still/);
  assert.equal((await v.facts()).climbed, false);
  await v.go(2.4, 1.4);
  await v.pass(4);
  assert.equal((await v.facts()).climbed, false);
  assert.deepEqual(v.errors, []);
}

async function readAtTheFork() {
  const v = await visit("fork");
  const stayed = await v.p.evaluate(() => {
    const stayed = {};
    climb.go(60.8, -30);
    for (let i = 0; i < 600 && climb.beat()?.kind !== "speech"; i++) {
      climb.pass(0.03);
      const b = climb.beat();
      if (b?.warns) stayed[b.words] = (stayed[b.words] ?? 0) + 0.033;
    }
    return stayed;
  });
  const [fork, alone] = Object.entries(stayed);
  assert.match(fork[0], /my house/);
  assert.ok(fork[1] > 5.5, `the fork: ${fork[1]} s`);
  assert.match(alone[0], /shortest way home/);
  assert.ok(alone[1] > 3, `the road alone: ${alone[1]} s`);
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
// Nothing jumps from one frame to the next: not his steps, not the camera, and
// not the shadows, which only move under a cloud.
async function evenly() {
  const v = await visit();
  // Up the road and into a talk with the swineherd, then up the goat path to
  // where the view opens.
  for (const [x, z, fresh] of [
    [19, -40, true],
    [-4, -30, false],
    [-4, -30, true],
  ]) {
    if (fresh) await v.open("hill");
    await v.pass(1);
    const worst = await v.p.evaluate(
      ([x, z]) => {
        climb.go(x, z);
        const worst = { slow: 9, rise: 0, camera: 0, shadows: 0, moved: 0 };
        let at = climb.at(),
          view = climb.view(),
          rise = 0,
          pan = [0, 0, 0];
        for (let i = 0; i < 1000; i++) {
          climb.pass(0.0166);
          const now = climb.at(),
            seen = climb.view(),
            step = Math.hypot(now.x - at.x, now.z - at.z),
            up = now.y - at.y,
            by = seen.look.map((n, k) => n - view.look[k]);
          if (i > 5 && climb.walking()) {
            worst.slow = Math.min(worst.slow, step);
            worst.rise = Math.max(worst.rise, Math.abs(up - rise));
          }
          if (i > 5)
            worst.camera = Math.max(
              worst.camera,
              Math.hypot(...by.map((n, k) => n - pan[k])),
            );
          if (seen.sun !== view.sun) {
            worst.moved++;
            worst.shadows = Math.max(worst.shadows, seen.shadows);
          }
          at = now;
          view = seen;
          rise = up;
          pan = by;
        }
        return worst;
      },
      [x, z],
    );
    console.log("evenly", JSON.stringify(worst));
    assert.ok(worst.slow > 0.08, "a bend doesn't cost him ground");
    assert.ok(worst.rise < 0.02, "he doesn't bob on every slope");
    assert.ok(worst.camera < 0.2, "the camera never jumps");
    assert.equal(worst.shadows, 0, "shadows only move when none can be seen");
    assert.ok(worst.moved <= 4, "and seldom");
  }
  assert.deepEqual(v.errors, []);
}

async function soundAfterLeaving() {
  const context = await phone({
    viewport: { width: 390, height: 780 },
    hasTouch: true,
    isMobile: true,
  });
  // An iPhone that never gives the sound back once the page has been left.
  await context.addInitScript(() => {
    const Real = window.AudioContext;
    window.made = [];
    window.AudioContext = class extends Real {
      dead = false;
      constructor() {
        super();
        window.made.push(this);
      }
      get state() {
        return this.dead ? "interrupted" : super.state;
      }
      resume() {
        return this.dead ? new Promise(() => {}) : super.resume();
      }
    };
    let hidden = false;
    Object.defineProperty(document, "hidden", { get: () => hidden });
    window.leave = (kills) => {
      hidden = true;
      document.dispatchEvent(new Event("visibilitychange"));
      if (kills) window.made.at(-1).dead = true;
      hidden = false;
      document.dispatchEvent(new Event("visibilitychange"));
    };
  });
  const p = await context.newPage(),
    errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(url);
  await p.waitForSelector("body.ready");
  const heard = (on) =>
    p.waitForFunction((on) => {
      climb.draw();
      return document.getElementById("audio").ariaPressed === String(on);
    }, on);
  const made = () => p.evaluate(() => window.made.length);
  await p.tap("#audio");
  await heard(true);
  // Where the sound does come back, nothing is started again.
  await p.evaluate(() => leave(false));
  await heard(true);
  assert.equal(await made(), 1);
  // Where it doesn't, the button says so, and turns it on again.
  await p.evaluate(() => leave(true));
  await heard(false);
  await p.tap("#audio");
  await heard(true);
  assert.equal(await made(), 2);
  // A touch anywhere does the same.
  await p.evaluate(() => leave(true));
  await heard(false);
  await p.touchscreen.tap(200, 420);
  await heard(true);
  assert.equal(await made(), 3);
  // Off stays off after leaving, and can still be turned on.
  await p.tap("#audio");
  await heard(false);
  await p.evaluate(() => leave(true));
  await p.touchscreen.tap(200, 420);
  await heard(false);
  await p.tap("#audio");
  await heard(true);
  assert.deepEqual(errors, []);
}

/** Watches the names over people (issue #89), and checks where each one stands. */
function watching(v) {
  const look = async (seconds) => {
    // The names keep time by what is written on the page. The picture under
    // them takes most of a second to draw on a slow machine, so it is left out.
    await v.p.evaluate((n) => {
      for (let i = 0; i < n * 4; i++) {
        climb.pass(0.25);
        climb.label();
      }
    }, seconds);
    const [seen, him] = await v.p.evaluate(() => [climb.names(), climb.him()]);
    for (const { name, head, box } of seen) {
      // Nor on the maid with the wine, who stands beyond the threshold.
      const { pourer } = await v.p.evaluate(() => climb.court());
      assert.ok(
        name !== "Eumaeus" ||
          !(pourer.y > box.top && pourer.y < head.y - 12) ||
          Math.abs(pourer.at - head.x) > 24,
        "Eumaeus’s name is over the maid",
      );
      assert.ok(head.x > 8 && head.x < 382, `${name} named off the page`);
      // Its pointer doesn't land on Odysseus on the way to whoever it names.
      assert.ok(
        Math.abs(head.x - him.head.x) > 18 ||
          box.bottom > him.feet.y ||
          head.y < him.head.y,
        `${name} seems to be over Odysseus`,
      );
    }
    return seen;
  };
  /** Once the names have come into view. */
  const shown = async (name) => {
    await v.p.evaluate(() => climb.draw());
    await v.p.waitForTimeout(600);
    await v.p.screenshot({ path: `${dir}/${name}.jpg`, quality: 88 });
  };
  const named = (seen) => seen.map((one) => one.name);
  const until = async (name, seconds = 20) => {
    for (let i = 0; i < seconds; i++) {
      const seen = (await look(1)).find((one) => one.name === name);
      if (seen) return seen;
    }
    assert.fail(`${name} was never named`);
  };
  return { look, shown, named, until };
}
/** Names in the hall: on coming in, on approach, when spoken of. */
async function whoIsInTheHall() {
  const v = await visit("courtyard"),
    { look, shown, named, until } = watching(v);
  // In the hall he can tell the bard from the suitors before he goes to either.
  assert.equal((await until("Eumaeus")).role, "Your swineherd");
  // Eumaeus passes behind him on the way in.
  await v.p.evaluate(() => climb.go(6.5, -83.4));
  for (let i = 0; i < 12; i++) await look(0.25);
  const hall = await look(1);
  for (const name of ["Phemius", "Antinous"])
    assert.ok(named(hall).includes(name), `${name}, not ${named(hall)}`);
  // His son is past the edge of the page from here, so his name waits.
  assert.ok(!named(hall).includes("Telemachus"));
  assert.equal(
    hall.find((one) => one.name === "Antinous").role,
    "Leads the suitors",
  );
  await shown("names-1-hall");
  // None of them covers another, or the way he taps.
  hall.forEach((a, i) =>
    hall
      .slice(i + 1)
      .forEach((b) =>
        assert.ok(
          a.box.right <= b.box.left ||
            b.box.right <= a.box.left ||
            a.box.bottom <= b.box.top ||
            b.box.bottom <= a.box.top,
          `${a.name} over ${b.name}`,
        ),
      ),
  );
  assert.equal(
    await v.p.evaluate(
      ({ x, y }) => document.elementFromPoint(x + 9, y + 9).tagName,
      hall[0].box,
    ),
    "CANVAS",
  );
  // They go by themselves, come back without the introduction when someone is
  // spoken of, and make way for a conversation.
  // The bard keeps his while the page tells of his song.
  // Two of the suitors speak first, and are named as they are spoken of.
  let left = await look(8);
  for (let i = 0; i < 30 && String(named(left)) !== "Phemius"; i++)
    left = await look(1);
  assert.deepEqual(named(left), ["Phemius"]);
  await shown("names-2-spoken-of");
  // A step nearer the tables and there he is.
  await v.go(4.2, -84);
  assert.equal((await until("Telemachus")).role, "Your son");
  await shown("names-3-son");
  assert.deepEqual(named(await look(30)), []);
  await v.go(6.5, -87);
  assert.equal((await until("Phemius")).role, "");
  await v.go(10.4, -89.4);
  await v.until("Antinous", "climb.beat()?.kind === 'speech'", 20);
  await v.p.evaluate(() => climb.draw());
  assert.deepEqual(named(await v.p.evaluate(() => climb.names())), []);
  assert.deepEqual(v.errors, []);
}
/** Names on the shore: a stranger, and whom she turns out to be. */
async function whoIsOnTheShore() {
  const v = await visit("shore"),
    { shown, until } = watching(v);
  // A stranger stays a stranger until she shows who she is.
  await v.p.evaluate(() => climb.draw());
  await v.joined();
  assert.equal((await until("A shepherd")).role, "");
  await shown("names-4-shepherd");
  await v.seek("Speak to the shepherd", 20);
  await v.talk(0);
  // Beside her, the words for speaking to her stand there instead (issue #141).
  await v.p.evaluate(() => {
    const { x, z } = climb.beach().athena;
    climb.put(x - 2.7, z + 0.6);
  });
  assert.equal((await until("Athena")).role, "Goddess, your friend");
  await shown("names-5-athena");
  // It stays with her as he walks off, and goes when there is no room for it.
  const { x, z } = await v.at();
  const slid = await v.p.evaluate(
    ([x, z]) => {
      climb.go(x, z);
      const from = [];
      for (let i = 0; i < 60; i++) {
        climb.pass(0.05);
        climb.label();
        const her = climb.names().find((one) => one.name === "Athena");
        from.push(her && her.box.x + her.box.width / 2 - her.head.x);
      }
      return from;
    },
    [x - 4, z - 1],
  );
  slid.forEach((now, i) => {
    if (i && now !== undefined && slid[i - 1] !== undefined)
      assert.ok(
        Math.abs(now - slid[i - 1]) < 1.5,
        `her name slid ${now - slid[i - 1]}`,
      );
  });
  assert.ok(slid.some((one) => one !== undefined) && slid.at(-1) === undefined);
  // Up and down at most once more on the way.
  assert.ok(
    slid.filter((one, i) => i && !one !== !slid[i - 1]).length <= 3,
    "it blinks",
  );
  assert.deepEqual(v.errors, []);
}

/** Diamonds over whoever has something new to say (issue #120). */
function marking(v) {
  const settle = (seconds) =>
    v.p.evaluate((n) => {
      for (let i = 0; i < n * 4; i++) {
        climb.pass(0.25);
        climb.label();
      }
      return climb.diamonds();
    }, seconds);
  /** Tap the one over this person, as a finger would. */
  const tap = async (who) => {
    const one = (await v.p.evaluate(() => climb.diamonds())).find(
      (d) => d.who === who,
    );
    assert.ok(one, `no diamond over ${who}`);
    await v.p.touchscreen.tap(one.box.left + 11, one.box.top + 12);
  };
  const over = (seen) => seen.map((d) => d.who).sort();
  return { settle, tap, over };
}
async function diamondOnTheShore() {
  const v = await visit("shore"),
    { settle, tap, over } = marking(v);
  assert.deepEqual(over(await settle(1)), [], "he wakes alone");
  await v.joined();
  assert.deepEqual(over(await settle(1)), ["shepherd"]);
  await v.capture("diamond-1-shepherd");
  // A tap on it goes to her, not to the ground behind her.
  await tap("shepherd");
  assert.deepEqual(await settle(6), [], "it stays up in a conversation");
  assert.equal((await v.beat()).kind, "speech");
  await v.talk();
  // She has more to say, now as herself.
  // Beside her that is in words, and a few steps away it is the diamond again.
  // First she lets him look (issue #165).
  assert.deepEqual(await settle(1), []);
  assert.ok(await v.p.evaluate(() => document.getElementById("action").hidden));
  await v.pass(6);
  assert.deepEqual(await settle(1), []);
  assert.equal(await v.p.textContent("#action"), "Speak to Athena");
  await v.p.evaluate(() => {
    const { x, z } = climb.beach().athena;
    climb.put(x - 3.2, z + 0.6);
  });
  assert.deepEqual(over(await settle(1)), ["athena"]);
  await tap("athena");
  await settle(6);
  await v.talk(0);
  assert.deepEqual(await settle(8), [], "she has been heard");
  assert.deepEqual(v.errors, []);
}
/** The beach, one thing at a time (issue #165): the mist, the gold, and then
 * Athena's offer. */
async function beachInTurn() {
  const v = await visit("beach"),
    chest = await v.p.evaluate(() => climb.beach().chest);
  await v.shown("beach-1-silence");
  assert.equal(await v.beat(), undefined, "nobody speaks at first");
  const open = () =>
    v.p.evaluate(() => climb.offers().map((one) => one.label));
  assert.ok(!(await open()).includes("Speak to Athena"));
  assert.ok(!(await v.p.evaluate(() => climb.herdsman())).visible);
  await v.go(chest.x + 1.2, chest.z + 1.4);
  await v.pass(0.5);
  assert.match((await v.beat()).words, /^If anyone finds this gold/);
  await v.pass(3);
  await v.shown("beach-3-gold");
  await v.seek("Take up the gifts", 2);
  await v.shown("beach-3b-carried");
  await v.go(-2.4, -7.3);
  await v.go(-2.4, -2.4);
  await v.pass(2);
  assert.ok((await v.facts()).gifts_hidden);
  await v.seek("Speak to Athena");
  await v.shown("beach-4-athena");
  await v.say("Yes, make me an old beggar");
  await v.until("her warning", "/Joy is hard/.test(climb.beat()?.words)", 12);
  await v.shown("beach-4b-joy");
  await v.until("her last words", "/sailed away/.test(climb.beat()?.words)", 12);
  await v.until("the end of them", "!climb.beat()", 12);
  await v.pass(2);
  // She has said it all, and his son is waiting.
  assert.ok(!(await v.p.evaluate(() => climb.beach().here)), "she is gone");
  await v.shown("beach-5-alone");
  assert.deepEqual(v.errors, []);
}
/** He wakes alone with the treasure, whether he walks over to it or not, and only
 * then does Athena come (issue #178). */
async function wakesAlone() {
  const v = await visit("shore"),
    look = () =>
      v.p.evaluate(() => ({ ...climb.beach(), offers: climb.offers().length }));
  await v.pass(1);
  const first = await look();
  assert.ok(!first.stranger && !first.here && !first.offers, "nobody is there");
  await v.shown("wake-1-alone");
  await v.go(first.chest.x + 1.2, first.chest.z + 1.4);
  await v.pass(0.5);
  assert.match((await v.beat()).words, /^Gold, bronze, cloaks/);
  await v.shown("wake-2-gold");
  assert.ok(!(await look()).stranger, "he is still alone");
  await v.until("his worry", "/where do I hide/.test(climb.beat()?.words)", 12);
  await v.shown("wake-3-worry");
  await v.until("the end of it", "!climb.beat()", 12);
  await v.pass(1.6);
  assert.ok((await look()).stranger, "she comes out of the mist");
  await v.shown("wake-4-comes");
  await v.joined();
  await v.seek("Speak to the shepherd");
  await v.talk();
  assert.ok((await v.facts()).revealed);
  await v.go(first.chest.x + 1.2, first.chest.z + 1.4);
  await v.pass(0.5);
  const thought = await v.beat();
  assert.match(thought.words, /^If anyone finds this gold/);
  assert.equal(thought.kind, "sight", "it is his own worry");
  await v.shown("wake-5-cave");
  // Standing still, he thinks the same, and closing the page keeps it.
  await v.open();
  await v.until("his thought", "climb.facts().counted", 12);
  await v.joined();
  await v.open();
  await v.pass(0.2);
  assert.ok((await look()).stranger, "she is there when he comes back");
  assert.deepEqual(v.errors, []);
}
/** Nobody takes the road without hearing how his face is taken, whichever way he
 * goes at the fork, and however straight he walks (issue #165). */
async function manAtTheFork() {
  const v = await visit("well"),
    man = () => v.p.evaluate(() => climb.herdsman());
  for (const [x, z] of [
    [44.4, -8.2],
    [28.4, -18.4],
  ]) {
    await v.open("well");
    const waits = await man();
    assert.ok(waits.visible);
    const { seen } = await v.go(x, z);
    await v.pass(1);
    assert.equal((await v.facts()).hailed, "lord");
    assert.ok(
      seen.some((words) => /^You there! Another suitor/.test(words)),
      JSON.stringify(seen),
    );
  }
  // Down from the farm's side, and round by the spring.
  await v.open("well");
  await v.p.evaluate(() => climb.put(20.2, -34.4));
  await v.go(39, -26);
  await v.go(44.4, -8.2);
  await v.pass(1);
  assert.equal((await v.facts()).hailed, "lord", "from the farm's side");
  // By the well first. She speaks alone, and then he does.
  await v.open("well");
  await v.go(20.6, -2.2);
  await v.pass(1.5);
  assert.equal((await v.beat()).who, "Woman at the well");
  assert.equal((await v.facts()).hailed, "");
  await v.shown("fork-1-well");
  await v.until("the end of her words", "!climb.beat()", 10);
  await v.go(23.4, -9);
  await v.pass(1);
  assert.equal((await v.beat()).who, "Herdsman");
  await v.shown("fork-2-herdsman");
  // He stands there while the traveller does, and goes on to town once asked.
  await v.until("the end of his words", "!climb.beat()", 10);
  const before = await man();
  await v.seek("Speak to the herdsman", 6);
  assert.deepEqual(await man(), before);
  await v.shown("fork-3-asked");
  await v.talk();
  await v.pass(4);
  assert.ok((await man()).x > before.x + 3, "on his way to town");
  assert.deepEqual(v.errors, []);
}
/** The words over whatever he is beside (issue #141). */
function wording(v) {
  const { settle, over } = marking(v);
  const words = () =>
    v.p.evaluate(() => {
      const node = document.getElementById("action"),
        { left, right, top, bottom } = node.getBoundingClientRect();
      return node.hidden
        ? undefined
        : { text: node.textContent, left, right, top, bottom, him: climb.him() };
    });
  /** He stands here, and nobody has sent him to anyone. */
  const stand = async (x, z) => {
    await v.p.evaluate(([x, z]) => climb.put(x, z), [x, z]);
    const marks = await settle(1.5);
    // The words fade in.
    await v.p.waitForTimeout(400);
    return { marks: over(marks), words: await words() };
  };
  const clear = ({ words }, text) => {
    assert.equal(words?.text, text);
    const { head, feet } = words.him;
    assert.ok(
      words.right < head.x - 14 ||
        words.left > head.x + 14 ||
        words.bottom < head.y ||
        words.top > feet.y,
      `${text} covers him: ${JSON.stringify(words)}`,
    );
    assert.ok(words.left >= 0 && words.right <= 390 && words.top > 60);
    assert.ok(words.bottom < 690, "it is at the foot of the page");
  };
  const tap = async () => {
    const { left, right, top, bottom } = await words();
    await v.p.touchscreen.tap((left + right) / 2, (top + bottom) / 2);
  };
  const around = async (text, { x, z }, r) => {
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4,
        seen = await stand(x + Math.sin(a) * r, z + Math.cos(a) * r);
      clear(seen, text);
      await v.capture(`words-${text.split(" ").pop()}-${i}`);
    }
  };
  /** He stands on every side of it in turn. */
  const beside = async (label, name, near = 0.8) => {
    let sides = 0;
    for (let i = 0; i < 6; i++) {
      const it = await v.p.evaluate(
        (label) => climb.offers().find((one) => one.label === label),
        label,
      );
      assert.ok(it, `no "${label}" to be had`);
      const a = (i * Math.PI) / 3,
        r = it.reach * near,
        seen = await stand(it.x + Math.sin(a) * r, it.z + Math.cos(a) * r);
      // Whatever is nearer has the words. He is asked about that instead.
      const nearest = await v.p.evaluate(() => {
        const { x, z } = climb.at(),
          away = (one) => Math.hypot(one.x - x, one.z - z);
        const [one] = climb.offers().sort((a, b) => away(a) - away(b));
        // Someone who walks may have gone on by himself.
        return away(one) < one.reach + 0.7 && one.label;
      });
      // Nor is it written over what is being said there.
      if (nearest !== label || (!seen.words && (await v.beat())?.kind === "aside"))
        continue;
      sides++;
      await v.capture(`words-${name}-${i}`);
      clear(seen, label);
    }
    assert.ok(sides > 2, `"${label}" on ${sides} sides only`);
  };
  return { settle, words, stand, clear, tap, around, beside };
}
/** On the beach what he can do is written over the person or the thing itself,
 * and nothing stands at the foot of the page. */
async function wordsOnTheBeach() {
  const v = await visit("shore"),
    { settle, words, stand, tap, around } = wording(v);
  await v.joined();
  await v.pass(4);
  const her = await v.p.evaluate(() => climb.beach().shepherd);
  assert.deepEqual((await stand(her.x + 1, her.z + 4)).marks, ["shepherd"]);
  assert.equal(await words(), undefined, "the words wait until he is near");
  await v.capture("words-far");
  await around("Speak to the shepherd", her, 2);
  const near = await stand(her.x - 1.4, her.z + 1.4);
  assert.deepEqual(near.marks, [], "the diamond has turned into the words");
  // A thumb held down on them steers him, as anywhere else.
  const before = await v.at(),
    touch = await v.context.newCDPSession(v.p),
    at = { x: (near.words.left + near.words.right) / 2, y: near.words.top + 12 };
  const finger = (type, x, y) =>
    touch.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: type === "touchEnd" ? [] : [{ x, y }],
    });
  await finger("touchStart", at.x, at.y);
  await finger("touchMove", 30, 420);
  await v.pass(0.7);
  await finger("touchEnd");
  const after = await v.at();
  assert.ok(Math.hypot(after.x - before.x, after.z - before.z) > 1);
  assert.equal(await v.beat(), undefined);
  await stand(her.x - 1.4, her.z + 1.4);
  await tap();
  assert.equal((await v.beat()).kind, "speech");
  await settle(0.5);
  assert.equal(await words(), undefined);
  await v.talk();
  await v.pass(6);
  const { chest, athena } = await v.p.evaluate(() => climb.beach());
  await around("Speak to Athena", athena, 2);
  await around("Take up the gifts", chest, 1.6);
  await tap();
  assert.equal((await settle(0.5), await words())?.text, undefined);
  await v.capture("words-carried");
  assert.deepEqual(v.errors, []);
}
/** The same on the road, at the farm and at the stable doors. */
async function wordsOnTheRoad() {
  const v = await visit("well"),
    { settle, words, tap, beside } = wording(v);
  await v.go(23.4, -9);
  await v.until("the end of his call", "climb.facts().hailed && !climb.beat()", 10);
  await beside("Speak to the herdsman", "herdsman");
  await tap();
  assert.equal((await v.beat()).who, "Herdsman");
  await settle(0.5);
  assert.equal(await words(), undefined);
  const hound = await visit("palace");
  // Any nearer and he stops by himself.
  const { stand, clear } = wording(hound);
  clear(await stand(23, -73.8), "Look at the old hound");
  await hound.capture("words-hound");
  assert.deepEqual([...v.errors, ...hound.errors], []);
}
async function wordsInTheHouse() {
  const v = await visit("courtyard"),
    { beside, tap, words, settle } = wording(v);
  await v.pass(24);
  await beside("Take the jug", "jug");
  await tap();
  await settle(0.5);
  assert.equal(await words(), undefined);
  assert.notEqual((await v.facts()).jug, "", "the tap takes the jug");
  assert.deepEqual(v.errors, []);
}
async function wordsByTheFire() {
  const v = await visit("dusk"),
    { beside, tap, settle, stand } = wording(v);
  await v.until("Penelope", "climb.evening().seated && !climb.beat()", 90);
  // Nearer than this he sits down, and she speaks.
  await beside("Sit with Penelope", "penelope", 1.35);
  assert.deepEqual((await stand(8.15, -83.5)).marks, ["penelope"]);
  await v.p.evaluate(() => {
    const { x, z } = climb
      .offers()
      .find((one) => one.label === "Sit with Penelope");
    climb.put(x, z + 1.6);
  });
  await settle(0.5);
  await tap();
  await v.pass(1);
  assert.equal((await v.beat()).kind, "speech");
  assert.deepEqual(v.errors, []);
}
async function wordsAtTheFarm() {
  const v = await visit("farm"),
    { beside, tap } = wording(v);
  await v.pass(5);
  await beside("Speak to Ossa", "ossa");
  await beside("Speak to Eumaeus", "eumaeus");
  await tap();
  assert.equal((await v.beat()).kind, "speech");
  assert.deepEqual(v.errors, []);
}
async function wordsWithHisSon() {
  const v = await visit("reunion"),
    { beside } = wording(v);
  await v.until("Athena", "climb.farm().athena");
  await v.seek("Speak to Athena", 20);
  await v.say("Give me back my own face");
  await v.until("Athena to go", "!climb.farm().athena");
  await beside("Speak to Telemachus", "son");
  assert.deepEqual(v.errors, []);
}
async function diamondsInTheHouse() {
  const v = await visit("courtyard"),
    { settle, tap, over } = marking(v);
  await v.p.evaluate(() => climb.go(4.5, -77));
  // Never more than two, however many there are to hear.
  let most = 0;
  for (let i = 0; i < 12; i++)
    most = Math.max(most, (await settle(0.5)).length);
  assert.equal(most, 2);
  await v.shown("diamond-2-court");
  await tap("medon");
  const after = over(await settle(5));
  assert.ok((await v.facts()).met_medon);
  assert.ok(!after.includes("medon"), "he has been heard");
  // While the hall is being told nobody there would answer, so nobody is marked.
  await v.p.evaluate(() => climb.go(6.5, -83.4));
  await settle(8);
  assert.equal((await v.facts()).in_hall, true);
  assert.deepEqual(await settle(1), []);
  await settle(60);
  await v.p.evaluate(() => climb.go(4.2, -84));
  assert.ok(over(await settle(3)).includes("telemachus"));
  await v.shown("diamond-3-son");
  await tap("telemachus");
  assert.ok(!over(await settle(5)).includes("telemachus"));
  assert.ok((await v.facts()).met_prince);
  await v.p.evaluate(() => climb.go(6.5, -85));
  await settle(12);
  await tap("antinous");
  // Once he is there it stays away until Antinous speaks, though others speak first.
  await settle(4);
  for (let i = 0; i < 60 && (await v.beat())?.kind !== "speech"; i++)
    assert.ok(
      !over(await settle(0.5)).includes("antinous"),
      "it came back too soon",
    );
  await v.until("Antinous", "climb.beat()?.kind === 'speech'", 60);
  assert.deepEqual(await settle(1), []);
  await v.talk();
  await v.until("what he says to it", ASKED, 20);
  await v.talk(0);
  // After the stool the queen's maid comes by herself.
  assert.deepEqual(await settle(2), []);
  assert.deepEqual(v.errors, []);
}

/** Nobody walks through anybody (issue #169): he goes round people, they go
 * round him, and whoever walks into him as he stands moves him aside. */
async function roundEachOther() {
  const v = await visit("courtyard");
  const { through, stood, thumb } = await v.p.evaluate(() => {
    const him = () => climb.at(),
      gap = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
    climb.pass(0.5);
    const { jug, ...house } = climb.court();
    // Straight at Melanthius by the jars, and out on the other side.
    const man = house.melanthius,
      goal = { x: man.x + 2, z: man.z };
    climb.put(man.x - 2, man.z);
    climb.go(goal.x, goal.z);
    let nearest = 9;
    for (let s = 0; climb.walking() && s < 6; s += 0.033) {
      climb.pass(0.033);
      nearest = Math.min(nearest, gap(him(), climb.court().melanthius));
    }
    const through = { nearest, left: gap(him(), goal) };
    // The same with a thumb, which never plans a way.
    climb.put(man.x - 2, man.z);
    nearest = 9;
    for (let i = 0; i < 90 && gap(him(), goal) > 0.3; i++) {
      climb.steer(goal.x, goal.z);
      climb.pass(0.033);
      nearest = Math.min(nearest, gap(him(), climb.court().melanthius));
    }
    const thumb = { nearest, left: gap(him(), goal) };
    // He stands on the way that Melanthius takes to the table.
    climb.set({ jug: "given" });
    climb.pass(1);
    const a = climb.court().melanthius;
    climb.pass(0.5);
    const b = climb.court().melanthius;
    climb.put(a.x + (b.x - a.x) * 2.5, a.z + (b.z - a.z) * 2.5);
    nearest = 9;
    for (let s = 0; s < 4; s += 0.033) {
      climb.pass(0.033);
      nearest = Math.min(nearest, gap(him(), climb.court().melanthius));
    }
    return { through, thumb, stood: nearest };
  });
  for (const walk of [through, thumb]) {
    assert.ok(walk.nearest > 0.75, `he walks through a man: ${walk.nearest}`);
    assert.ok(walk.left < 0.6, `he is held up by a man: ${walk.left}`);
  }
  assert.ok(stood > 0.6, `a man walks through him: ${stood}`);
  assert.deepEqual(v.errors, []);
}

async function strictPhone() {
  const context = await phone({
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

// ───────── The day at the farm, once he has eaten
const fed = {
  revealed: true,
  advised: true,
  climbed: true,
  met_dogs: true,
  welcomed: true,
};
/** The farm on trial (issue #171): the dogs, the stool, the scar, and Eumaeus
 * giving him away until the farmhand sets off, is caught, and the night comes. */
async function theNewFarm() {
  const v = await visit("newfarm"),
    is = () => v.p.evaluate(() => climb.trial());
  await v.until("the ledge", "climb.facts().watched", 5);
  await v.shown("newfarm-1-ledge");
  await v.pass(14);
  await v.p.evaluate(() => climb.go(13, -50));
  await v.until("Eumaeus’s bread", "climb.facts().welcomed", 30);
  assert.ok(!(await v.facts()).called, "he stood still, so he sat down");
  await v.pass(4);
  await v.seek("Sit on the stool", 12);
  assert.equal((await is()).seat, "stool");
  assert.equal((await v.facts()).noticed, 1);
  // He gets up as soon as he is sent somewhere else.
  await v.p.evaluate(() => climb.go(19, -47.5));
  assert.equal((await is()).seat, undefined);
  await v.pass(3);
  await v.seek("Speak to Eumaeus", 6);
  await v.say("Show him my scar");
  assert.equal((await v.facts()).claim, "known");
  // He sits down again, and Eumaeus can't help himself.
  await v.pass(3);
  await v.seek("Sit on the goatskin", 14);
  await v.until("the wine", "climb.trial().slip === 'cup' && climb.trial().said && !climb.beat()", 20);
  await v.shown("newfarm-2-wine");
  await v.seek("Drink the wine");
  await v.pass(7);
  // By now Ossa is on her feet and after him, wherever he goes.
  assert.equal((await v.facts()).noticed, 2);
  await v.p.evaluate(() => climb.go(21, -45.5));
  await v.until("Ossa’s question", "climb.beat()?.answers.length", 40);
  const { ossa } = await is();
  assert.ok(Math.hypot(ossa.x - 16.4, ossa.z + 46.6) > 1.5, "she has left her bench");
  await v.say("Say nothing");
  await v.until("her to set off", "climb.facts().word === 'overheard'", 10);
  await v.pass(9);
  await v.seek("Stop Ossa", 14);
  await v.say("“He sees his king in every beggar. Leave him that”");
  assert.equal((await v.facts()).word, "stopped");
  await v.until("evening", "climb.facts().late", 40);
  await v.seek("Sit on the goatskin", 14);
  await v.seek("Stay the night", 4);
  // The night, and the ship that comes with it.
  await v.until("the morning", "climb.facts().son === 'greeted'", 110);
  assert.equal((await v.facts()).story, "silent");
  assert.deepEqual(v.errors, []);
}
/** Ossa brings back word of the ship he made up, asks him about it, and is told. */
async function ossaAndTheShip() {
  const v = await visit("newfarm"),
    is = () => v.p.evaluate(() => climb.trial());
  await v.until("the ledge", "climb.facts().watched", 5);
  await v.pass(14);
  await v.p.evaluate(() => climb.go(13, -50));
  await v.until("Eumaeus’s bread", "climb.facts().welcomed", 30);
  await v.pass(4);
  await v.seek("Sit on the goatskin", 12);
  await v.seek("Speak to Ossa", 6);
  await v.say("“Your king has landed, on the north shore”");
  assert.equal((await v.facts()).ossa_at, "town");
  await v.until("her question", "climb.beat()?.answers.length", 80);
  // The page can be closed while she waits for an answer.
  await v.p.reload();
  await v.p.waitForSelector("body.ready");
  await v.until("her question again", "climb.beat()?.answers.length", 20);
  await v.say("“Nobody. I made it up”");
  assert.ok((await v.facts()).deal);
  assert.deepEqual(v.errors, []);
}
/** He shows the scar at the last moment. Eumaeus still has a cup for him. */
async function noWayPastTheCup() {
  const v = await visit("newfarm"),
    kept = await v.p.evaluate(() => climb.facts()),
    w = await visit({
      facts: { ...kept, watched: true, met_dogs: true, welcomed: true, sat_on: "ground", story: "cretan", ossa_at: "back", met_farmhand: true, asked: true, late: true },
      lived: ["yard_ledge"],
      x: 19,
      z: -48,
    });
  await w.pass(2);
  await w.seek("Speak to Eumaeus", 3);
  await w.say("Show him my scar");
  await w.pass(3);
  await w.seek("Sit on the goatskin", 9);
  await w.seek("Stay on the ground", 5);
  await w.until("bedtime", "climb.offers().some((o) => o.label === 'Stay the night')", 15);
  assert.equal((await w.facts()).slipped, "stool ");
  await w.seek("Stay the night", 3);
  assert.equal((await w.facts()).slip, "cup");
  assert.ok(!(await w.facts()).slept);
  assert.deepEqual([...v.errors, ...w.errors], []);
}
/** The ship, his son by the fire, and Eumaeus, who says it when he gets up. */
async function hisSonOnTrial() {
  const v = await visit("newson");
  await v.pass(5);
  await v.shown("newson-1-torches");
  await v.until("his son", "climb.beat()?.kind === 'speech'", 110);
  await v.say("“I’ve heard it too”");
  assert.ok((await v.facts()).north);
  await v.until("Eumaeus to begin", "climb.beat()?.words.startsWith('If I get up')", 12);
  await v.shown("newson-2-blurts");
  await v.p.evaluate(() => climb.go(17, -48));
  await v.until("him to say it", "climb.facts().son === 'chosen'", 10);
  await v.until("the town", "climb.facts().set_out", 5).catch(() => {});
  for (let i = 0; i < 14 && !(await v.facts()).set_out; i++) {
    if ((await v.beat())?.kind === "speech") await v.say();
    await v.pass(1.5);
  }
  const f = await v.facts();
  assert.ok(f.set_out && f.son === "known" && !f.north && !f.shown);
  // The page can be closed on the way down, and he is still on the road.
  await v.p.evaluate(() => climb.draw());
  assert.deepEqual(v.errors, []);
}
/** The whole of it in one go: the shore, the hill, and the farm on trial, in his own
 * face. Ossa takes him for a lord, and the road to town still ends in failure. */
async function aLordAtTheFarm() {
  const v = await visit("newshore");
  let f = await v.facts();
  assert.ok(f.trial && !f.revealed && !f.counted, "the shore, from the start");
  await v.until("the treasure", "climb.facts().counted", 30);
  const w = await visit("newlord");
  await w.pass(1);
  await w.p.evaluate(() => climb.go(19, -44));
  await w.until("Eumaeus’s bread", "climb.facts().welcomed", 40);
  await w.pass(9);
  await w.seek("Sit on the goatskin", 12);
  await w.pass(9);
  await w.seek("Speak to Ossa", 8);
  await w.shown("newlord-1-ossa");
  await w.say("“They’re no friends of mine”");
  f = await w.facts();
  assert.deepEqual([f.story, f.ossa_at, f.heard], ["lord", "town", true]);
  // He walks off to town as he is, and there is no way in.
  await w.pass(3);
  await w.go(50, -12);
  await w.until("the road to town", "climb.facts().early", 20);
  await w.go(62, -24);
  await w.until("the goatherd", "climb.facts().bore === 'knew'", 30);
  assert.deepEqual([...v.errors, ...w.errors], []);
}
/** The next morning Athena hides him, and the town looks over his head for the lord. */
async function theLordIsGone() {
  const w = await visit("newson"),
    kept = await w.facts(),
    v = await visit({
      facts: { ...kept, disguised: false, claim: "none", story: "lord", deal: false, slips: 0, slipped: "", son: "ashore", athena_gone: true },
      lived: ["yard_ledge", "voyage", "morning"],
      x: 18.2,
      z: -50.7,
    });
  await v.until("his son", "climb.facts().son === 'greeted'", 60);
  if (!(await v.p.evaluate(() => climb.trial().seat))) await v.seek("Sit down with them", 12);
  await v.until("his question", "climb.beat()?.kind === 'speech'", 30);
  await v.shown("newlord-2-son");
  await v.say("Say nothing");
  await v.until("Telemachus to send Eumaeus away", "climb.facts().son === 'alone'", 15);
  await v.say();
  await v.until("Athena at the gate", "climb.offers().some((o) => o.label === 'Speak to Athena')", 60);
  await v.seek("Speak to Athena", 20);
  await v.say("Let him go");
  await v.until("the road to town", "climb.facts().set_out", 30);
  assert.ok((await v.facts()).aged);
  assert.equal((await v.facts()).word, "quiet", "nothing she saw is about this beggar");
  await v.pass(9);
  // Past the spring already, and up at the gate.
  await v.p.evaluate(() => {
    climb.set({ met_goatherd: true, bore: "endured" });
    climb.put(48.8, -57.5);
    climb.go(42, -64.8);
  });
  await v.until("the gate", "climb.facts().let_in === 'in'", 20);
  await v.shown("newlord-3-gate");
  assert.equal((await v.p.evaluate(() => climb.trial())).has, "lord");
  assert.ok(!(await v.facts()).caught);
  assert.deepEqual([...v.errors, ...w.errors], []);
}
/** From the farm to the court without a stop: the kick at the spring, the gate
 * where they ask about him, Ossa and the baker, his own walls, and Argos. */
async function onFromOssasFarm() {
  const w = await visit("newson"),
    kept = await w.facts(),
    v = await visit({
      facts: { ...kept, story: "silent", son: "gone", disguised: true },
      lived: ["yard_ledge", "voyage", "morning"],
      x: 18.2,
      z: -50.7,
    });
  await v.until("the road", "climb.facts().set_out", 10);
  await v.pass(12);
  await v.go(61, -24);
  assert.ok(!(await v.facts()).at_town);
  await v.go(60.8, -30);
  assert.equal((await v.beat()).who, "Melanthius");
  await through(v, "Say nothing");
  await v.go(44.2, -64.4);
  await v.until("the question", "climb.beat()?.answers.length", 45);
  await v.shown("join-1-gate");
  await v.say("Say nothing");
  assert.equal((await v.facts()).let_in, "friend");
  await v.pass(6);
  // Ossa and the baker, his own walls, the hound, and in at the door.
  await v.pass(4);
  // The man with the spear stood in the middle of the road, and he couldn't get by.
  await v.go(30.5, -72);
  await v.until("the baker", "climb.facts().met_baker", 10);
  await v.shown("join-2-square");
  await v.pass(12);
  for (const [x, z] of [[28.6, -75.2], [25.4, -73.8]]) await v.go(x, z);
  await v.until("his own walls", "climb.facts().saw_hall", 10);
  assert.ok(await v.p.isHidden("#end"), "the town is not the end any more");
  await v.go(15, -69.2);
  await v.seek("Look at the old hound", 8);
  await v.until("Argos", "climb.facts().at_palace", 20);
  await v.until("Argos dying", "climb.upper().cue === 'dies'", 70);
  await v.pass(8);
  await v.until("Eumaeus to finish", "!climb.beat()", 30);
  await v.go(11, -70);
  await v.go(6.5, -76);
  await v.until("the court", "climb.facts().in_court", 30);
  const f = await v.facts();
  assert.deepEqual([f.ended, f.away], ["missed", false]);
  await v.shown("join-3-court");
  assert.deepEqual([...v.errors, ...w.errors], []);
}
/** The man at the gate walks behind him, or his son can't bear it. */
async function theGateOfTheTown() {
  const w = await visit("newtown");
  await w.pass(1);
  const { has, men } = await w.p.evaluate(() => climb.trial());
  assert.equal(has, "landed");
  assert.ok(men.every((man) => !man.visible));
  const known = await w.facts();
  for (const [facts, answer, let_in] of [
    [{ son: "gone", north: false }, "“I’m only a beggar”", "followed"],
    [{ son: "known", aged: true, north: false }, "Say nothing", "son"],
  ]) {
    const v = await visit({
      facts: { ...known, story: "silent", word: "spread", at_town: false, ...facts },
      lived: ["yard_road"],
      x: 48.8,
      z: -57.5,
    });
    await v.pass(1);
    await v.p.evaluate(() => climb.go(42, -64.8));
    await v.until("the question", "climb.beat()?.answers.length", 12);
    assert.equal((await v.facts()).let_in, "");
    await v.shown(`newtown-${let_in}`);
    await v.say(answer);
    assert.equal((await v.facts()).let_in, let_in);
    await v.pass(9);
    assert.ok(!(await v.p.locator("#end").isVisible()), "a rumour never ends his journey");
    assert.deepEqual(v.errors, []);
  }
  assert.deepEqual(w.errors, []);
}
/** Before nightfall is a moment he can go back to, and a page closed the next
 * morning opens there. */
async function backBeforeNightfall() {
  const v = await visit("farm");
  await v.pass(4);
  await v.night();
  await reload(v);
  assert.equal((await v.facts()).son, "ashore");
  assert.ok(await v.p.locator("#end").isHidden());
  await v.p.tap("#pause");
  await v.p.tap("#marks button:nth-child(2)");
  await v.reopen("#yes");
  const f = await v.facts();
  assert.ok(f.trial && f.welcomed && !f.slept && !f.son);
  assert.deepEqual(v.errors, []);
}

// ───────── Telemachus
const rested = { ...fed, sat: true, slept: true };
/** The beggar gets his own face back, and his son takes him for a god. The next
 * morning goes down to town with Eumaeus, who knows him, so a door is kept. */
async function fatherAndSon() {
  const v = await visit({
    facts: { ...rested, disguised: true, claim: "known", heard: true },
    x: 18.2,
    z: -51.3,
  });
  // A save from the farmhand's farm goes on at Ossa's.
  assert.ok((await v.facts()).trial);
  await v.dawn();
  await v.until("the dogs", "climb.beat()?.words.startsWith('Footsteps')");
  await v.until("the welcome", "climb.facts().son === 'greeted'");
  await v.until("his son’s words", "climb.beat()?.kind === 'speech'", 20);
  assert.match((await v.beat()).words, /^Don’t get up, stranger/);
  await v.say("“I’m nobody”");
  await v.until("Eumaeus to go", "climb.facts().son === 'alone'", 30);
  await v.say();
  await v.until("Athena", "climb.farm().athena");
  await v.capture("15-athena-comes");
  await v.seek("Speak to Athena", 20);
  await v.say("Give me back my own face");
  await v.until("Athena to go", "!climb.farm().athena");
  await v.seek("Speak to Telemachus", 6);
  assert.match((await v.beat()).words, /You must be a god!$/);
  await v.say();
  await v.pass(2);
  await v.capture("16-father-and-son");
  await v.until("words again", "climb.beat()?.kind === 'speech'");
  await v.say();
  await v.until("the road", "climb.facts().set_out", 20);
  const f = await v.facts();
  assert.deepEqual([f.son, f.ended, f.aged], ["known", "household", true]);
  await v.capture("17-setting-out");
  await v.pass(8);
  await v.p.tap("#journal");
  assert.equal(await v.p.locator("#books details").count(), 4);
  await v.p.tap("#tab-people");
  assert.match(await v.p.textContent("#names"), /He knows you now/);
  await v.p.tap("#close");
  await v.open();
  assert.ok(await v.p.locator("#end").isHidden());
  await v.p.evaluate(() => {
    climb.set({ at_town: true, at_palace: true });
    climb.finish();
  });
  // The older game goes on from the same ending, on the road to town.
  assert.match(await v.p.textContent("#continued"), /To be continued/);
  await v.p.tap("#onward");
  await v.p.waitForURL(/\/old\/\?after=household$/);
  const kept = () =>
    v.p.evaluate(() => {
      const slot = Object.keys(localStorage).find((k) => k.endsWith(":after"));
      return JSON.parse(localStorage[slot] ?? "null")?.chapter;
    });
  await v.p.waitForFunction(() =>
    Object.keys(localStorage).some((k) => k.endsWith(":after")),
  );
  assert.equal((await kept()).result, "household");
  assert.equal((await kept()).village.from, "household");
  assert.deepEqual(v.errors, []);
}
/** The climb had its own address for a while. Its link and its save lead here. */
async function movedHouse() {
  const context = await phone({ viewport: { width: 390, height: 780 } }),
    p = await context.newPage(),
    at = new URL(url),
    slot = "ithaca-climb@" + at.pathname;
  await p.route("**/seed", (r) =>
    r.fulfill({ body: "", contentType: "text/html" }),
  );
  await p.goto(new URL("seed", at).href);
  await p.evaluate(
    ([slot, facts]) =>
      localStorage.setItem(slot, JSON.stringify({ facts, x: 18, z: -46 })),
    [slot + "climb/", fed],
  );
  await p.goto(new URL("climb/?check", at).href);
  await p.waitForURL(at.href);
  await p.waitForSelector("body.ready");
  assert.equal(await p.evaluate(() => climb.facts().climbed), true);
  assert.equal(
    await p.evaluate((s) => localStorage[s], slot + "climb/"),
    undefined,
  );
}
/** His own face, and met on the road, before the welcome that waits for him. */
async function strangerToHisSon() {
  const v = await visit({ facts: rested, x: 18.2, z: -51.3 });
  await v.dawn(true);
  await v.pass(2);
  // Down the road to meet him.
  await v.p.evaluate(() => climb.go(17.4, -30.6));
  await v.until("his son", "climb.facts().passed");
  assert.match((await v.beat()).words, /^Good morning, stranger/);
  await v.capture("18-on-the-road");
  // The welcome waits until there is someone to see it.
  await v.pass(25);
  assert.equal((await v.facts()).son, "ashore");
  await v.go(19, -47.5);
  await v.until("the welcome", "climb.facts().son === 'greeted'");
  await v.pass(5);
  await v.seek("Sit down with them", 6);
  await v.until("his son’s words", "climb.beat()?.kind === 'speech'", 20);
  assert.match((await v.beat()).words, /^Don’t get up, stranger/);
  assert.deepEqual(v.errors, []);
}
/** He takes the road to town before his son has come. He thinks of him once,
 * and nothing stops him. */
async function roadToTown() {
  const v = await visit({ facts: { ...fed, trial: true }, x: 40, z: -8 });
  await v.go(44.4, -8.2);
  const thought = await v.beat();
  assert.match(thought.words, /^That’s the road to town/);
  assert.equal(thought.kind, "sight", "no box");
  await v.go(34, -8);
  await v.pass(6);
  await v.go(44.4, -8.2);
  assert.equal(await v.beat(), undefined, "once, not at every step");
  const out = await v.go(56, -11.4);
  assert.notEqual(out.stopped, "speech");
  await v.until("the road alone", "climb.facts().early", 10);
  await v.pass(5);
  assert.equal(await v.p.isHidden("#end"), true, "no card");
  assert.deepEqual(v.errors, []);
}

/** Tap through whatever is being said, choosing these answers, until the
 * words are over. Thoughts that fade are waited out. */
async function through(v, ...answers) {
  for (let i = 0; i < 40; i++) {
    const b = await v.beat();
    if (!b) return;
    // The words appear one at a time.
    if (b.kind === "speech") await v.pass(2.1);
    if (b.answers.length) {
      const n = answers.length ? b.answers.indexOf(answers.shift()) : 0;
      assert.ok(n >= 0, `no such answer in ${b.answers}`);
      await v.p.locator("#answers button").nth(n).tap();
    } else if (b.kind === "speech") {
      await v.pass(0.5);
      await v.p.tap("#speech");
    } else await v.pass(1.5);
  }
  assert.fail("the words never ended");
}

/** Up the hill to the town (issue #66): the spring, Melanthius, and the wall. */
async function roadUpToTown() {
  const v = await visit("road");
  assert.equal((await v.facts()).set_out, true);
  // The road runs on past the farm, and nothing stops him on it.
  const first = await v.go(61, -24);
  assert.ok(first.time < 40, `the road took ${first.time} s`);
  assert.equal(first.stopped, undefined);
  // Melanthius comes at the spring, and the boot lands on the hip.
  const spring = await v.go(60.8, -30);
  assert.equal(spring.stopped, "speech");
  assert.equal((await v.beat()).who, "Melanthius");
  await through(v, "Answer him, quietly");
  assert.equal((await v.facts()).bore, "answered");
  // He drives his goats on ahead, and is gone by the time anyone is at the wall.
  const wall = await v.go(44.2, -64.4);
  assert.ok(wall.time < 90, `the climb took ${wall.time} s`);
  await v.until("the wall", "climb.facts().at_town", 45);
  // The wall is no longer the end. Nothing stops him there, and no card comes.
  await v.pass(25);
  assert.equal(await v.p.isHidden("#end"), true);
  assert.equal(await v.beat(), undefined);
  assert.deepEqual(v.errors, []);
}

/** Issue #92: the road to town is open from the beach on. He can turn round on
 * it, and nothing stops him either way. */
async function farmOrTown() {
  const v = await visit();
  await v.open("fork");
  const out = await v.go(52, -9.4);
  assert.notEqual(out.stopped, "speech", "a box stopped him at the fork");
  assert.ok(out.at.x > 51, `he got no further than ${out.at.x}`);
  await v.until("the road alone", "climb.facts().early", 10);
  assert.ok(out.seen.some((words) => /my house/.test(words)));
  assert.equal(await v.p.isHidden("#end"), true);
  await v.capture("92-1-alone");
  // Back again, and the farm is still there for him.
  await v.go(36, -5.2);
  await v.until("turned back", "!climb.facts().set_out", 10);
  const kept = await v.facts();
  assert.ok(kept.turned_back && !kept.early && !kept.ended);
  await v.go(19.5, -42);
  await v.until("the dogs", "climb.facts().met_dogs", 40);
  await v.talk(0);
  await v.until("the bread", "climb.facts().welcomed", 20);
  // After the welcome he may still leave, and no card comes up.
  await v.pass(20);
  await v.go(52, -9.4);
  await v.until("the road again", "climb.facts().early", 30);
  await v.pass(4);
  assert.equal(await v.p.isHidden("#end"), true);
  assert.equal((await v.facts()).ended, "");
  // On up to the spring, where nobody is beside him.
  const spring = await v.go(60.8, -30);
  assert.equal(spring.stopped, "speech");
  assert.match((await v.beat()).words, /not even another scoundrel/);
  assert.deepEqual(v.errors, []);
}
/** Straight to the hall: his son's place is empty, and the stool staggers him. */
async function straightToTheHall() {
  const v = await visit();
  await v.open("straight");
  await v.go(6.5, -83.4);
  await v.until("the hall", "climb.facts().in_hall", 30);
  // Out again while they mock him. The rest waits until he can see them.
  await v.until("the mocking", "climb.beat()?.who === 'Eurymachus'", 30);
  await v.go(6.5, -78);
  await v.pass(20);
  assert.equal(await v.beat(), undefined, "nothing of the hall in the court");
  assert.equal((await v.facts()).heard, false);
  await v.go(6.5, -83.4);
  await v.until("the mocking again", "climb.beat()?.who === 'Eurymachus'", 5);
  await v.until(
    "the empty place",
    "/place by the door/.test(climb.beat()?.words)",
    40,
  );
  await v.shown("92-2-empty-place");
  await v.until("the danger", "climb.facts().heard", 20);
  await v.go(6.5, -86);
  await v.until("the bread", "climb.facts().fed", 40);
  await v.pass(16);
  await v.go(10.4, -89.4);
  await v.until("the insult", "climb.beat()?.kind === 'speech'", 20);
  await v.talk();
  await v.until("the stagger", "/and I go down/.test(climb.beat()?.words)", 20);
  await v.pass(1);
  await v.shown("92-3-stagger");
  await v.until("Antinous", "climb.beat()?.kind === 'speech'", 20);
  await v.talk(0);
  assert.equal((await v.facts()).met_prince, false);
  await v.until("the end of it", "!climb.beat()", 40);
  await oneThingAtATime(v);
  // He need not move. She comes to him.
  await v.until("the queen's maid", "climb.facts().word_sent", 40);
  await beatsIrus(v);
  // She waits for the son who is still at sea.
  await v.until("dusk", "climb.facts().dusk", 40);
  assert.match(await byTheFire(v, 0, 0), /They’ve sent a ship to kill him/);
  assert.match(await v.p.textContent("#comes"), /Your son is still at sea/);
  assert.deepEqual(v.errors, []);
}

/** A journey saved when the story stopped at Argos goes on into the court. */
async function savedAtArgos() {
  const v = await visit({
    facts: {
      revealed: true,
      climbed: true,
      welcomed: true,
      son: "known",
      aged: true,
      ended: "secret",
      set_out: true,
      at_town: true,
      at_palace: true,
    },
    finished: true,
    lived: ["argos"],
    x: 22,
    z: -72,
  });
  assert.equal((await v.facts()).at_palace, true);
  await v.pass(2);
  assert.equal(await v.p.isHidden("#end"), true, "the old card came back");
  assert.deepEqual(v.errors, []);
}

/** Up through the town to the stable doors (issue #71): one walk, no box, and
 * a card only after Argos. */
async function upTheTown() {
  const v = await visit("town");
  assert.equal((await v.facts()).at_town, true);
  // From the wall to the square and up the steep lane to the doors.
  const lane = [
    [36.4, -70.2],
    [35.4, -72],
    [32.6, -72.6],
    [28.6, -75.2],
    [25.4, -73.8],
  ];
  for (const [x, z] of lane) {
    const walk = await v.go(x, z);
    assert.notEqual(walk.stopped, "speech", `a box stopped him at ${x}, ${z}`);
    assert.ok(walk.time < 60, `${walk.time} s to ${x}, ${z}`);
  }
  const met = await v.facts();
  assert.ok(
    met.met_baker && met.met_weaver && met.saw_hall,
    "the town was met",
  );
  assert.equal(met.at_palace, false);
  assert.equal(await v.p.isHidden("#end"), true);
  // Walking past the hound is allowed, and nothing happens. He is looked at.
  await v.go(15, -69.2);
  assert.equal((await v.facts()).at_palace, false, "not met by walking past");
  await v.seek("Look at the old hound", 8);
  await v.until("Argos", "climb.facts().at_palace", 20);
  await v.until("Argos dying", "climb.upper().cue === 'dies'", 70);
  // The hound is no longer the end. The court is next, and no card comes.
  await v.pass(8);
  assert.equal(await v.p.isHidden("#end"), true);
  assert.deepEqual(v.errors, []);
}

/** The court and the hall (issue #77): the jug, Eumaeus at
 * the threshold, the stool, the maid, and a card only at the end. */
async function theCourtAndTheHall() {
  const v = await visit("courtyard");
  await v.pass(3);
  assert.equal((await v.facts()).in_court, true);
  await v.capture("court-1-gate");
  // He hears where to go and why, and then Eumaeus goes ahead to the way in.
  const told = [];
  for (let i = 0; i < 24; i++) {
    await v.pass(1);
    const b = await v.beat();
    if (b) told.push(b.words);
  }
  assert.ok(told.some((words) => /straight ahead/.test(words)));
  assert.ok(told.some((words) => /Which of them are still mine/.test(words)));
  await v.until(
    "Eumaeus by the way in",
    "Math.hypot(climb.court().eumaeus.x - 9.3, climb.court().eumaeus.z + 80.9) < 0.8",
    20,
  );
  await v.shown("court-1b-the-way-in");
  // The court is there to be explored. Nothing seen in it stops him.
  for (const [x, z, fact] of [
    [9.9, -76.4, "saw_altar"],
    [13.1, -74, "saw_game"],
    [2.9, -74.8, "saw_discus"],
    [-1.5, -73.4, "saw_beasts"],
    [3.9, -78, "saw_quern"],
  ]) {
    const walk = await v.go(x, z);
    assert.notEqual(walk.stopped, "speech", `a box stopped him for ${fact}`);
    await v.until(fact, `climb.facts().${fact}`, 30);
    await v.capture(`court-2-${fact.slice(4)}`);
  }
  // The jug goes from the kitchen to the jars, and Melanthius forgets him.
  await v.seek("Take the jug", 20);
  await v.until("the jug", "climb.facts().jug === 'carried'", 30);
  const carried = await v.p.evaluate(() => climb.court());
  assert.equal(carried.jug.shown, true);
  await v.capture("court-3-jug");
  const jars = await v.go(11.6, -79);
  assert.notEqual(jars.stopped, "speech", "a box stopped him with the wine");
  await v.until("the wine given", "climb.facts().jug === 'given'", 30);
  // He takes it in by the ash threshold, never through the wall beside it.
  for (let i = 0; i < 40; i++) {
    const m = (await v.p.evaluate(() => climb.court())).melanthius;
    const atWall = Math.abs(m.z + 82.1) < 0.3;
    assert.ok(
      !atWall || (m.x > 4.6 && m.x < 8.2),
      `Melanthius in the wall at ${m.x}, ${m.z}`,
    );
    await v.pass(0.3);
  }
  // Through the ash threshold, and Eumaeus stays outside.
  await v.go(6.5, -83.4);
  await v.until("the hall", "climb.facts().in_hall", 30);
  await v.go(6.5, -86);
  await v.pass(5);
  const inside = await v.p.evaluate(() => climb.court());
  assert.ok(inside.eumaeus.z > -82.4, "Eumaeus stays by the threshold");
  await v.capture("court-4-hall");
  // The tables, and then Antinous.
  await v.until("the bread", "climb.facts().fed", 30);
  await v.pass(14);
  await v.go(10.4, -89.4);
  // The stool comes first, and then he is asked what he says to it.
  await v.until("the insult", "climb.beat()?.kind === 'speech'", 20);
  assert.equal((await v.beat()).answers.length, 0);
  await v.talk();
  await v.until("the stool", "climb.court().stool === 'stool'", 20);
  await v.capture("court-5-stool");
  assert.ok((await v.facts()).struck && !(await v.facts()).stood);
  await v.until("Antinous", "climb.beat()?.kind === 'speech'", 20);
  await v.talk(0);
  assert.equal((await v.facts()).stood, "answered");
  assert.equal(await v.p.isHidden("#end"), true);
  await oneThingAtATime(v);
  // He need not move. She comes to him.
  await v.until("the queen's maid", "climb.facts().word_sent", 40);
  await beatsIrus(v);
  // No card. The men go home, and nobody of the day is left in the hall but the man
  // who was told to watch him, because he answered back.
  await v.until("dusk", "climb.facts().dusk", 40);
  assert.equal(await v.p.isHidden("#end"), true);
  assert.equal((await v.p.evaluate(() => climb.court())).heads.length, 1);
  assert.deepEqual(v.errors, []);
}

/** A box with answers in it. */
const ASKED = "climb.beat()?.answers.length";
/** From the stool until the queen's maid speaks, no button is offered
 * (Petros, PR 108). */
async function oneThingAtATime(v) {
  for (let i = 0; i < 60; i++) {
    if ((await v.facts()).word_sent) return;
    assert.equal(
      await v.p.isVisible("#action"),
      false,
      "a button by the stool",
    );
    await v.pass(0.5);
  }
}

/** After the queen's maid: he goes out to Irus, hits him this hard, in seconds
 * held, and waits until Penelope has been down and gone up again. */
async function beatsIrus(v, held = 1.1) {
  await v.until("Irus", "climb.facts().dared && !climb.beat()", 60);
  await v.seek("Face Irus");
  await v.until("the two of them", "climb.beat()?.kind === 'speech'", 20);
  await v.talk();
  await v.until("his turn", "climb.fight.waits()", 20);
  await strikes(v, held);
  await v.until("Penelope gone up", "climb.facts().rebuked && !climb.beat()", 90);
}
/** A finger held on the page, and let go. */
async function strikes(v, held) {
  await v.p.mouse.move(195, 560);
  await v.p.mouse.down();
  await v.pass(held);
  await v.p.mouse.up();
}

/** Issue #182: too soft, and he is put down and may try again. Too hard, and they
 * have him watched, that night as well. */
async function theFightWithIrus() {
  const v = await visit("irus");
  await v.until("Irus", "climb.beat()?.who === 'Irus'", 20);
  await v.until("the end of it", "!climb.beat()", 20);
  // He can walk about first. Nothing starts until he goes up to Irus.
  await v.pass(12);
  assert.equal(await v.p.evaluate(() => climb.fight.on()), false);
  await v.seek("Face Irus");
  await v.until("the two of them", "climb.beat()?.kind === 'speech'", 20);
  await v.talk();
  await v.until("his turn", "climb.fight.waits()", 20);
  await v.shown("fight-1-waits");
  await strikes(v, 0.2);
  await v.until("too soft", "/all you’ve got/.test(climb.beat()?.words)", 10);
  await v.shown("fight-2-too-soft");
  assert.equal((await v.facts()).irus, "");
  // Closing the page in the middle leaves him at the door, with Irus in his way.
  await reload(v);
  assert.equal(await v.p.evaluate(() => climb.fight.on()), false);
  await v.seek("Face Irus");
  await v.until("the two of them", "climb.beat()?.kind === 'speech'", 20);
  await v.talk();
  await v.until("his turn again", "climb.fight.waits()", 20);
  await strikes(v, 2);
  await v.until("too hard", "climb.facts().irus === 'hard'", 10);
  await v.shown("fight-3-too-hard");
  await reload(v);
  assert.equal((await v.facts()).irus, "hard", "the blow is kept");
  await v.until("dusk", "climb.facts().dusk", 120);
  await v.until(
    "the man by the door",
    "/One of Antinous’s men/.test(climb.beat()?.words)",
    30,
  );
  assert.equal((await v.p.evaluate(() => climb.court())).heads.length, 1);
  assert.deepEqual(v.errors, []);
}

/** Issue #183: she is at her window once the stool has been thrown, and asks for
 * him herself. After the fight she comes down the stair once, and goes up again. */
async function penelopeOnTheStair() {
  const v = await visit("stool");
  const her = async () => (await v.p.evaluate(() => climb.evening())).queen;
  await v.go(8.5, -87.6);
  await v.until("the insult", "climb.beat()?.kind === 'speech'", 20);
  await v.talk();
  await v.until("what he says to it", ASKED, 20);
  await v.talk(1);
  await v.until("her window", "/come to the window/.test(climb.beat()?.words)", 40);
  await v.pass(2);
  await v.shown("queen-1-window");
  await v.until("her own voice", "climb.beat()?.who === 'Penelope'", 20);
  const facts = await v.facts();
  assert.ok(facts.queen_heard && !facts.word_sent, "she asks before the maid comes");
  await beatsIrus(v);
  const up = await her();
  await v.open("stair");
  await v.until("her line", "climb.beat()?.who === 'Penelope'", 40);
  await v.shown("queen-2-stair");
  const down = await her();
  assert.ok(Math.hypot(up.x - down.x, up.z - down.z) > 2, "she has come down");
  await v.until("dusk", "climb.facts().dusk", 60);
  assert.deepEqual(v.errors, []);
}

/** Issue #81: whoever Eumaeus and Telemachus both know finds Eumaeus at the
 * servants' door, learns which maid is safe, and comes in without a head turned. */
async function theServantsDoor() {
  const v = await visit("trusted");
  await v.pass(9);
  // He is there to be seen from the court, where he said he would be.
  await v.go(3, -79);
  await v.pass(5);
  const waiting = (await v.p.evaluate(() => climb.court())).eumaeus;
  assert.ok(
    Math.hypot(waiting.x - 0.55, waiting.z + 80.9) < 0.8,
    `Eumaeus waits beside the door, not at ${waiting.x}, ${waiting.z}`,
  );
  await v.shown("door-1-waiting");
  const said = [];
  const listen = async (seconds) => {
    for (let i = 0; i < seconds; i++) {
      await v.pass(1);
      const b = await v.beat();
      if (b && !said.includes(b.words)) said.push(b.words);
      assert.notEqual(b?.kind, "speech", "no box at the door");
    }
  };
  await v.go(-0.55, -81.6);
  await listen(8);
  await v.shown("door-2-told");
  await listen(18);
  assert.ok((await v.facts()).told);
  assert.ok(said.some((words) => /the queen’s/.test(words)));
  await v.go(-0.55, -83.6);
  await v.until("the hall", "climb.facts().in_hall", 20);
  assert.equal((await v.facts()).came, "door");
  await v.pass(2);
  await v.shown("door-3-inside");
  await listen(18);
  assert.ok(said.some((words) => /No one turns round/.test(words)));
  assert.ok(!said.some((words) => /crawled in/.test(words)));
  assert.deepEqual(v.errors, []);
}

/** Everyone else is sent round to the front, is stared at, hears who is cruel
 * and who is not. The queen's maid comes to him as he walks away from the stool. */
async function theFrontAndTheMaid() {
  const v = await visit("courtyard");
  await v.pass(6);
  await v.go(-0.55, -80.9);
  await v.until("the cook", "climb.beat()?.who === 'Kitchen servant'", 30);
  await v.shown("front-1-sent-round");
  // She has the doorway, and nothing gets past her.
  await v.p.evaluate(() => {
    for (let i = 0; i < 90; i++) {
      climb.steer(-0.55, -84);
      climb.pass(0.033);
    }
  });
  assert.ok((await v.at()).z > -81.5, "not by that door");
  await v.go(6.5, -83.4);
  await v.until("the hall", "climb.facts().in_hall", 40);
  assert.equal((await v.facts()).came, "front");
  await v.pass(5.5);
  await v.shown("front-2-stared-at");
  await v.until("a kind word", "climb.beat()?.who === 'Amphinomus'", 20);
  await v.shown("front-2b-amphinomus");
  await v.pass(18);
  await v.go(6.5, -86);
  await v.until("the bread", "climb.facts().fed", 30);
  await v.pass(14);
  await v.go(8.6, -85.2);
  await v.until("the maid with the wine", "climb.facts().saw_pourer", 20);
  await v.shown("front-3-the-pourer");
  await v.pass(6);
  await v.go(10.4, -89.4);
  await v.until("Antinous", "climb.beat()?.kind === 'speech'", 20);
  await v.talk();
  await v.pass(1);
  await v.shown("front-4-the-stool");
  await v.until("what he says to it", ASKED, 20);
  await v.talk(1);
  await v.p.evaluate(() => climb.go(7.2, -86));
  await oneThingAtATime(v);
  await v.until("the queen's maid", "climb.facts().word_sent", 40);
  await v.pass(1);
  await v.shown("front-5-the-queens-maid");
  await beatsIrus(v);
  await v.until("dusk", "climb.facts().dusk", 40);
  assert.deepEqual(v.errors, []);
}

/** Waits for Penelope, sits down with her, and gives these answers, up to the
 * last card. To the nurse too, or he turns from the fire and covers her mouth.
 * Gives all that was said. */
async function byTheFire(v, ...answers) {
  await v.until("Penelope", "climb.evening().seated && !climb.beat()", 60);
  await v.seek("Sit with Penelope");
  await v.until("her question", "climb.beat()?.who === 'Penelope'", 10);
  const said = await v.p.evaluate((answers) => {
    const said = [];
    for (let i = 0; i < 400 && document.getElementById("end").hidden; i++) {
      const b = climb.beat();
      if (b && said.at(-1) !== b.words) said.push(b.words);
      climb.pass(0.5);
      if (b?.kind !== "speech") continue;
      if (b.answers.length) climb.reply(answers.shift() ?? 0);
      else climb.forward();
    }
    return said;
  }, answers);
  assert.ok(await v.p.isVisible("#end"), "the evening never ends");
  return said.join(" / ");
}

/** Issue #136: Penelope comes down to him, and he sits with her until the card.
 * Melantho listens, and goes when she has something to carry. */
async function penelopeByTheFire() {
  const v = await visit("dusk");
  const evening = () => v.p.evaluate(() => climb.evening());
  await v.until("Melantho", "climb.beat()?.who === 'Melantho'", 30);
  assert.equal((await evening()).seated, false, "one thing at a time");
  await v.shown("dusk-1-melantho");
  await v.until("Penelope", "climb.evening().seated && !climb.beat()", 60);
  await v.shown("dusk-2-she-waits");
  // Nothing begins until he goes to her.
  await v.pass(8);
  assert.equal(await v.beat(), undefined);
  assert.equal(
    await v.p.evaluate(() => climb.diamonds().length),
    1,
    "only Penelope has something new to say",
  );
  assert.match(await byTheFire(v, 1, 0), /Then you’ve met him/);
  assert.equal((await evening()).listens, false, "Melantho has gone with it");
  assert.match(await v.p.textContent("#ending"), /^A hand over her mouth/);
  assert.match(await v.p.textContent("#comes"), /suitors will have heard/);
  await v.shown("dusk-3-card");
  // The journal has it, and opening the page again finds the same evening.
  await reload(v);
  assert.ok(await v.p.isVisible("#end"));
  assert.equal((await evening()).listens, false);
  assert.deepEqual(v.errors, []);
}

/** Issue #138: the nurse comes to him by herself once Penelope has called her. An
 * answer holds if the page closes on the next line, and what
 * she says aloud sends Melantho out. */
async function theNurseAndTheScar() {
  const v = await atTable(
      "nurse",
      { queen_down: true, gave: "cretan", clasp: "kept", met_queen: true },
      8.15,
      -88.5,
    ),
    evening = () => v.p.evaluate(() => climb.evening()),
    asks = "climb.beat()?.answers.length || climb.forward()";
  assert.equal(await v.p.isHidden("#end"), true);
  await v.until("the nurse", "climb.beat()?.who === 'Eurycleia'", 20);
  const { nurse, nurseHere, listens } = await evening();
  assert.ok(nurseHere && listens);
  assert.ok(Math.hypot(nurse.x - 8.15, nurse.z + 88.5) < 2, "she is at his feet");
  await v.until("the first choice", asks, 20);
  await v.shown("nurse-1-the-basin");
  await v.p.evaluate(() => climb.reply(0));
  await v.pass(1);
  await v.shown("nurse-2-in-the-dark");
  await reload(v);
  await v.until("the second choice", asks, 40);
  assert.equal((await v.facts()).lit, "dark");
  await v.shown("nurse-3-she-knows");
  await v.p.evaluate(() => climb.reply(2));
  await v.until(
    "the card",
    "!document.getElementById('end').hidden || (climb.beat()?.kind === 'speech' && climb.forward())",
    60,
  );
  assert.match(await v.p.textContent("#ending"), /^The nurse’s word/);
  assert.match(await v.p.textContent("#comes"), /suitors will have heard/);
  const after = await evening();
  assert.equal(after.listens, false, "Melantho has gone with it");
  assert.equal(after.nurseHere, false, "she has gone for more water");
  await reload(v);
  assert.ok(await v.p.isVisible("#end"));
  assert.equal((await evening()).nurseHere, false);
  assert.deepEqual(v.errors, []);
}

/** A journey saved on the card that used to follow the maid goes on to Irus, and
 * then to dusk. An
 * answer holds if the page closes on the next line. */
async function onFromTheMaidsWord() {
  const v = await atTable(
    "hall",
    { struck: true, stood: "silent", word_sent: true },
    7.2,
    -86,
  );
  await beatsIrus(v);
  await v.until("dusk", "climb.facts().dusk", 10);
  await v.until("Penelope", "climb.evening().seated && !climb.beat()", 60);
  await reload(v);
  assert.ok((await v.p.evaluate(() => climb.evening())).seated);
  // A finger on Penelope herself does what one on her diamond does.
  const { settle, over } = marking(v);
  assert.deepEqual(over(await settle(2)), ["penelope"]);
  const { her } = await v.p.evaluate(() => climb.evening());
  await v.p.touchscreen.tap(her.x, her.y);
  await v.until("her question", "climb.beat()?.who === 'Penelope'", 15);
  const question = "climb.beat()?.answers.length || climb.forward()";
  await v.until("who he is", question, 30);
  await v.p.evaluate(() => climb.reply(1));
  await v.until(
    "Melantho goes",
    "/puts down the cups/.test(climb.beat()?.words) || climb.forward()",
    9,
  );
  await reload(v);
  // He is with her again, and she has his name.
  await v.until("the clasp", question, 40);
  assert.equal((await v.facts()).gave, "name");
  assert.equal((await v.p.evaluate(() => climb.evening())).listens, false);
  await v.p.evaluate(() => climb.reply(1));
  await v.pass(1);
  assert.deepEqual(v.errors, []);
}

/** No two people in the house stand or sit so close that their heads become one. */
async function headsApart() {
  const v = await visit("hall");
  await v.pass(1);
  await v.p.evaluate(() =>
    climb.set({ in_hall: true, fed: true, saw_pourer: true }),
  );
  const close = await v.p.evaluate(() => {
    const least = {};
    for (let i = 0; i < 120; i++) {
      climb.pass(0.25);
      if (i < 24) continue; // Melanthius is still on his way in
      const heads = climb.court().heads;
      heads.forEach((a, m) =>
        heads.slice(m + 1).forEach((b, n) => {
          const d = Math.hypot(...a.at.map((x, k) => x - b.at[k])),
            pair = `${m} ${a.who}, ${m + n + 1} ${b.who}`;
          least[pair] = Math.min(least[pair] ?? 9, d);
        }),
      );
    }
    return Object.entries(least).filter(([, d]) => d < 0.9);
  });
  assert.deepEqual(close, []);
  // The sea stays at the shore, and the wind doesn't stand in for it up here.
  const air = await v.p.evaluate(() => climb.hears());
  assert.equal(air.sea, 0);
  assert.ok(air.wind < 0.05, `wind ${air.wind}`);
  await v.p.evaluate(() => climb.put(13.1, -76.5));
  await v.pass(4);
  await v.shown("court-6-stones");
  assert.deepEqual(v.errors, []);
}

/** Issue #28: gold left on the beach is in Antinous's hand, and he says so. */
async function goldLeftBehind() {
  const v = await visit();
  await v.open("goldhall");
  await v.go(6.5, -83.4);
  await v.until("the hall", "climb.facts().in_hall", 40);
  await v.pass(24);
  await v.go(6.5, -86);
  await v.until("the bread", "climb.facts().fed", 30);
  await v.until("his cup", "climb.beat()?.words.includes('gold cup')", 30);
  await v.shown("gold-1-his-cup");
  await v.pass(5);
  await v.go(10.4, -89.4);
  await v.until("Antinous", "climb.beat()?.kind === 'speech'", 20);
  assert.match((await v.beat()).words, /Foreign gold/);
  await v.shown("gold-2-antinous");
  await v.talk();
  await v.until("what he says to it", ASKED, 20);
  await v.talk(1);
  assert.equal((await v.facts()).stood, "silent");
  assert.deepEqual(v.errors, []);
}

/** Walking on while someone is still speaking (Codex playtest, PR 88). A friend's
 * guest is still met at the door, and the queen's maid still finds him. */
async function walkingOnWhileTheySpeak() {
  const listen = async (v, seconds) => {
    const said = [];
    for (let i = 0; i < seconds * 2; i++) {
      const b = await v.beat();
      if (b && !said.includes(b.words)) said.push(b.words);
      await v.pass(0.5);
    }
    return said.join(" / ");
  };
  const friend = await visit("trusted");
  await friend.pass(14);
  await friend.go(1.6, -78.6);
  await friend.until(
    "Medon, halfway",
    "climb.beat()?.words.startsWith('The prince sits')",
    30,
  );
  await friend.p.evaluate(() => climb.go(-0.55, -84));
  let heard = await listen(friend, 24);
  assert.match(heard, /She’s the queen’s/);
  // He goes on in as soon as he can, before the last of it has faded.
  await friend.p.evaluate(() => climb.go(1.5, -84.2));
  heard += await listen(friend, 24);
  assert.equal((await friend.facts()).came, "door");
  assert.match(heard, /No one turns round/);
  assert.doesNotMatch(heard, /crawled in/);
  assert.deepEqual(friend.errors, []);

  const v = await visit("courtyard");
  await v.pass(12);
  await v.go(6.5, -83.4);
  await v.until("the hall", "climb.facts().in_hall", 40);
  await v.pass(30);
  await v.go(6.5, -86);
  await v.until("the bread", "climb.facts().fed", 30);
  await v.pass(14);
  assert.equal((await v.facts()).met_jars, false);
  await v.go(10.4, -89.4);
  await v.until("Antinous", "climb.beat()?.kind === 'speech'", 20);
  await v.talk();
  heard = await v.p.evaluate(() => climb.beat().words);
  await v.until("what he says to it", ASKED, 20);
  await v.talk(1);
  // Out of the hall altogether, as soon as he can, while it is still being told.
  await v.p.evaluate(() => climb.go(6.5, -79));
  heard += await listen(v, 45);
  assert.match(heard, /I don’t fall/);
  assert.match(heard, /bad thing/);
  assert.match(heard, /still pray for our king/);
  assert.match(heard, /My queen wants to see you/);
  assert.deepEqual(v.errors, []);
}

/** What the spring saw is on the faces in the lane: a shutter, a cloth over
 * the loaves, bread held out. Nothing is said about it. */
async function whatTheLaneSaw(bore, shut, bread) {
  const v = await visit("town");
  await v.p.evaluate(
    (b) => climb.set({ bore: b, met_weaver: true, met_baker: true }),
    bore,
  );
  // Near the weaver's door, then in the square.
  await v.go(35.8, -72.8);
  await v.pass(4);
  const first = await v.p.evaluate(() => climb.upper());
  assert.equal(first.shut > 0.8, shut, `${bore}: the shutter ${first.shut}`);
  await v.go(30.4, -74);
  await v.pass(3);
  const second = await v.p.evaluate(() => climb.upper());
  assert.equal(second.bread > 0.8, bread, `${bore}: the bread ${second.bread}`);
  assert.deepEqual(v.errors, []);
}
const laneAfterEnduring = () => whatTheLaneSaw("endured", false, true),
  laneAfterAnswering = () => whatTheLaneSaw("answered", true, false);

/** In his own face Melanthius knows him, and says nothing to him (issue #179). The
 * suitors are at the gate. After that he can go back to the fork, and only there. */
async function caughtAtTheGate() {
  const v = await visit("known");
  await v.go(60.8, -28);
  await v.until("the goatherd", "/my own goatherd/i.test(climb.beat()?.words)", 20);
  await v.shown("caught-1-known");
  await v.until("he runs", "/runs for the town/.test(climb.beat()?.words)", 20);
  await v.pass(1);
  await v.shown("caught-2-runs");
  assert.equal((await v.facts()).bore, "knew");
  // Nothing holds him up on the way there.
  await v.until("the end of his thoughts", "!climb.beat()", 20);
  const wall = await v.go(44.2, -64.4);
  assert.equal(wall.stopped, "speech");
  assert.equal((await v.beat()).who, "Melanthius");
  await v.pass(1.5);
  await v.shown("caught-3-gate");
  // Closed here, it is told again, and the card still comes.
  await reload(v);
  await v.until("them again", "climb.beat()?.who === 'Melanthius'", 30);
  await v.pass(2.6);
  await v.p.tap("#speech");
  await v.pass(1.5);
  assert.equal((await v.beat()).who, "Antinous");
  await v.shown("caught-4-antinous");
  await v.pass(2.6);
  await v.p.tap("#speech");
  await v.pass(2);
  await v.shown("caught-5-dark");
  await v.until("the card", CARD, 30);
  await v.shown("caught-6-card");
  assert.match(await v.p.textContent("#end"), /Melanthius knew your face/);
  const facts = await v.facts();
  assert.ok(facts.caught && !facts.at_town);
  await reload(v);
  assert.ok(await v.p.evaluate(CARD), "it is still the end");
  await v.reopen("#goback");
  const back = await v.facts();
  assert.ok(!back.caught && !back.set_out && !back.bore && !back.athena_gone);
  const at = await v.at();
  assert.ok(Math.hypot(at.x - 38.5, at.z + 5.6) < 1.5, JSON.stringify(at));
  await v.shown("caught-7-fork");
  assert.deepEqual(v.errors, []);
}
/** Once the goatherd has run, turning back is too late. They come after him. */
async function caughtOnTheRoad() {
  const v = await visit("known");
  await v.go(60.8, -28);
  await v.until("he runs", "climb.facts().bore === 'knew' && !climb.beat()", 30);
  await v.go(56, -12);
  await v.go(36, -5.2);
  await v.until("they reach him", "climb.facts().caught", 40);
  assert.ok((await v.p.evaluate(() => climb.enemies())).hunting);
  await v.shown("caught-8-hunted");
  await through(v);
  await v.until("the card", CARD, 30);
  assert.deepEqual(v.errors, []);
}
/** Athena is still on the beach for a man in his own face. Hidden, he is a beggar
 * to everyone who saw him before. */
async function backForTheDisguise() {
  const v = await visit("well");
  await v.go(28.4, -14.6);
  await v.until("the herdsman", "climb.facts().hailed === 'lord'", 10);
  await v.until("the end of his words", "!climb.beat()", 12);
  await v.go(2.4, 1.4);
  assert.ok((await v.p.evaluate(() => climb.beach())).here, "she has waited");
  await v.seek("Speak to Athena");
  assert.match((await v.beat()).words, /came back down/);
  await v.shown("back-1-athena");
  await v.say("Yes, make me an old beggar");
  await v.until("she leaves", "climb.facts().athena_gone", 25);
  await v.pass(2);
  const facts = await v.facts();
  assert.ok(facts.disguised && facts.athena_gone && !facts.hailed);
  assert.ok(!(await v.p.evaluate(() => climb.beach())).here, "and now she goes");
  await v.shown("back-2-hidden");
  // Up the road again, to the spring, where Melanthius sees only a beggar.
  await v.go(17, -7);
  await v.go(52, -9.4);
  await v.until("the road alone", "climb.facts().early", 20);
  const spring = await v.go(60.8, -30);
  assert.equal(spring.stopped, "speech");
  assert.equal((await v.beat()).who, "Melanthius");
  assert.deepEqual(v.errors, []);
}


/** A page that can be heard, for the lines a new journey opens with. */
async function introPage() {
  const context = await phone({
    viewport: { width: 390, height: 780 },
    hasTouch: true,
    isMobile: true,
  });
  const p = await context.newPage(),
    errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const over = () => p.waitForSelector("#boot.done", { state: "attached" });
  const quietly = "text=Begin quietly",
    loudly = "text=Begin with sound";
  /** Opens the page, and says whether it asked how to begin. */
  const open = async (more = "", answer = quietly) => {
    await p.goto(`${url}&intro=on${more}`);
    await p.waitForSelector("body.ready");
    const asked = await p.isVisible("#begin");
    if (asked) await p.tap(answer);
    return asked;
  };
  /** How loud the page is, and what is kept about sound. */
  const loud = () => p.evaluate(() => window.loudness());
  const wants = () =>
    p.evaluate(
      () => localStorage["ithaca-climb@" + location.pathname + ":sound"],
    );
  await p.addInitScript(() => {
    // Listen in on whatever is sent to the speaker.
    const connect = AudioNode.prototype.connect;
    let ear;
    AudioNode.prototype.connect = function (to, ...more) {
      if (to instanceof AudioDestinationNode) {
        ear = this.context.createAnalyser();
        ear.fftSize = 32768;
        connect.call(this, ear);
      }
      return connect.call(this, to, ...more);
    };
    window.loudness = () => {
      if (!ear) return 0;
      const heard = new Float32Array(ear.fftSize);
      ear.getFloatTimeDomainData(heard);
      return Math.sqrt(heard.reduce((sum, x) => sum + x * x, 0) / heard.length);
    };
  });
  const lines = () => p.locator("#intro p").count();
  const kept = () =>
    p.evaluate(() => localStorage["ithaca-climb@" + location.pathname]);
  return {
    p,
    errors,
    over,
    quietly,
    loudly,
    open,
    loud,
    wants,
    lines,
    kept,
  };
}

/** A new journey opens with three lines. Nothing else does, and they can be skipped. */
async function theIntro() {
  const { p, errors, over, quietly, open, wants, lines, kept } =
    await introPage();
  // Left alone, it says all three and goes on by itself.
  assert.equal(await open(), true);
  assert.equal(await kept(), undefined);
  assert.equal(await wants(), "false");
  assert.ok(await p.isVisible("#skip"));
  // Nothing behind it answers a key.
  await p.keyboard.press("j");
  await p.keyboard.press("ArrowUp");
  await p.waitForFunction(
    () =>
      document.querySelectorAll("#intro p").length === 3 &&
      [...document.querySelectorAll("#intro p")].every(
        (s) => getComputedStyle(s).opacity === "1",
      ),
  );
  assert.match(await p.innerText("#intro"), /Penelope[^]*recognise/);
  await p.screenshot({ path: `${dir}/intro.jpg`, quality: 88 });
  await over();
  assert.equal(
    await p.evaluate(() => document.querySelector("#panel").open),
    false,
  );
  assert.equal(await p.evaluate(() => climb.walking()), false);
  assert.equal(
    await p.evaluate(() => document.querySelector("header").inert),
    false,
  );
  // Coming back goes on from where he was.
  assert.ok(await kept());
  assert.equal(await open(), false);
  // Starting again tells it again.
  await p.tap("#pause");
  await p.tap("#restart");
  await p.evaluate(() => (window.old = true));
  await p.tap("#yes");
  await p.waitForFunction(
    () => !window.old && document.body?.classList.contains("ready"),
  );
  // Nothing goes on until he answers, and a key or a stray tap is no answer.
  await p.keyboard.press("Escape");
  await p.touchscreen.tap(195, 120);
  await p.waitForTimeout(1500);
  assert.equal(await lines(), 0);
  await p.screenshot({ path: `${dir}/intro-begin.jpg`, quality: 88 });
  await p.tap(quietly);
  // A tap brings the rest of a line, and the next brings another.
  await p.waitForSelector("#intro p");
  const before = await lines();
  await p.tap("#intro");
  assert.ok((await lines()) <= before + 1);
  for (let i = 0; i < 12 && !(await p.$("#boot.done")); i++)
    await p.evaluate(() => document.getElementById("intro").click());
  await over();
  assert.deepEqual(errors, []);
}

async function theIntroByLink() {
  const { p, errors, over, open, loud, kept } = await introPage();
  // A journey of his own, which the links must leave alone.
  assert.equal(await open(), true);
  await p.tap("#skip");
  await over();
  assert.ok(await kept());
  // Parts played again have no intro. A new start by link has, on its own save.
  assert.equal(await open("&from=farm"), false);
  const own = await kept();
  assert.equal(await open("&from=shore"), true);
  await p.tap("#skip");
  await over();
  assert.equal(await p.evaluate(() => climb.facts().revealed), false);
  assert.equal(await open("&from=shore"), true);
  await p.keyboard.press("Escape");
  await over();
  assert.equal(await kept(), own);
  assert.equal(await loud(), 0, "quiet is quiet");
  assert.deepEqual(errors, []);
}

async function theIntroAloud() {
  const { p, errors, over, loudly, open, loud, wants, lines } =
    await introPage();
  // With sound, the sea is there before the first word and goes on after the last.
  assert.equal(await open("&from=shore", loudly), true);
  await p.waitForFunction(() => window.loudness() > 0.001);
  assert.equal(await lines(), 0, "the waves come first");
  await p.waitForSelector("#intro p");
  await p.tap("#skip");
  await over();
  await p.evaluate(() => climb.draw());
  assert.equal(await p.getAttribute("#audio", "aria-pressed"), "true");
  assert.ok((await loud()) > 0.001);
  assert.equal(await wants(), "true");
  // He had sound on, and now wants none. By keyboard, this time.
  await p.goto(`${url}&from=shore&intro=on`);
  await p.waitForSelector("body.ready");
  await p.keyboard.press("Tab");
  await p.keyboard.press("Tab");
  await p.keyboard.press("Enter");
  await p.waitForSelector("#intro p");
  assert.equal(await loud(), 0);
  assert.equal(await wants(), "false");
  // The link without the lines still asks, then goes straight to the beach.
  await p.goto(`${url}&from=shore&intro=off`);
  await p.tap(loudly);
  await over();
  assert.equal(await lines(), 0);
  assert.equal(await wants(), "true");
  assert.deepEqual(errors, []);
}

/** A small phone that asks for no movement. */
async function theIntroSmall() {
  const small = await phone({
    viewport: { width: 320, height: 568 },
    reducedMotion: "reduce",
  });
  const s = await small.newPage(),
    errors = [];
  s.on("pageerror", (e) => errors.push(e.message));
  await s.goto(`${url}&intro=on`);
  await s.waitForSelector("#begin", { state: "visible" });
  const [title, buttons] = await s.evaluate(() =>
    ["#boot > span", "#begin"].map((q) => {
      const { top, bottom } = document.querySelector(q).getBoundingClientRect();
      return { top, bottom };
    }),
  );
  assert.ok(title.bottom < buttons.top && buttons.bottom <= 568);
  await s.click("text=Begin quietly");
  await s.waitForFunction(
    () => document.querySelectorAll("#intro p").length === 3,
  );
  const [sun, first, last, skip] = await s.evaluate(() =>
    ["#boot > span", "#intro p", "#intro p:last-child", "#skip"].map((q) => {
      const { top, bottom } = document.querySelector(q).getBoundingClientRect();
      return { top, bottom };
    }),
  );
  assert.ok(sun.bottom < first.top && last.bottom < skip.top);
  assert.ok(skip.bottom <= 568);
  await s.screenshot({ path: `${dir}/intro-small.jpg`, quality: 88 });
  assert.deepEqual(errors, []);
}

/** A link opens the climb partway, and leaves his own journey alone. */
async function links() {
  const v = await visit({ facts: fed, x: 19, z: -44 });
  const own = () =>
    v.p.evaluate(() => localStorage["ithaca-climb@" + location.pathname]);
  await v.open("hill");
  // Closing the page kept his journey. Nothing after that may touch it.
  const before = await own();
  assert.ok((await v.at()).y < 1 && (await v.facts()).climbed);
  await v.open("farm");
  await v.seek("Speak to Eumaeus", 8);
  assert.equal((await v.beat()).who, "Eumaeus");
  assert.equal(await own(), before);
  assert.deepEqual(v.errors, []);
}

async function linksOnward() {
  const v = await visit({ facts: fed, x: 19, z: -44 });
  const own = () =>
    v.p.evaluate(() => localStorage["ithaca-climb@" + location.pathname]);
  await v.open("ship");
  const before = await own();
  await v.dawn();
  // Going back to a moment stays in the visit the link began.
  await v.p.tap("#pause");
  await v.p.tap("#marks button");
  await v.reopen("#yes");
  assert.equal((await v.facts()).son, "ashore");
  await v.open("reunion");
  await v.until("Athena", "climb.farm().athena", 20);
  await v.seek("Speak to Athena", 5);
  assert.match((await v.beat()).words, /can’t see me/);
  assert.equal(await own(), before);
  await v.open();
  assert.equal((await v.facts()).son, "");
  assert.deepEqual(v.errors, []);
}

/** A drop made on purpose is in the report, and time in the menu is not. */
async function frameDrops() {
  const v = await visit("farm");
  const { p } = v;
  await v.context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await p.tap("#pause");
  assert.ok(await p.locator("#dropsCopy").isHidden(), "nothing to copy yet");
  await p.tap("#dropsToggle");
  await p.tap("#fpsToggle");
  await p.tap("#close");
  // Frames at an even pace, but for one that keeps him waiting.
  const play = (gaps) =>
    p.evaluate((gaps) => {
      window.clock ??= performance.now();
      for (const gap of gaps) climb.draw((window.clock += gap));
    }, gaps);
  const even = (n) => Array(n).fill(100),
    // The first two seconds after a pause are not timed.
    settle = [500, 500, 500, 500, 500];
  // Every page here is drawn by one program without a graphics chip, and only
  // the time between these frames matters. Without the island they are quick.
  const bare = (on) => p.evaluate((on) => climb.bare(on), on);
  await bare(true);
  await play([...settle, ...even(61), 900, ...even(12)]);
  await bare(false);
  // On the same clock as the rest, or it would look like another drop.
  await play([100]);
  assert.equal(await p.getAttribute("#fps", "data-drops"), "1");
  await p.screenshot({ path: `${dir}/20-frame-drops.jpg`, quality: 88 });
  await p.tap("#pause");
  await play([3000]);
  await p.tap("#close");
  await bare(true);
  await play([...settle, ...even(3)]);
  await bare(false);
  await p.tap("#pause");
  await p.tap("#dropsCopy");
  await p.locator("#dropsCopy", { hasText: /^Copied/ }).waitFor();
  const words = await p.evaluate(() => navigator.clipboard.readText());
  assert.equal(words, await p.inputValue("#drops"));
  assert.match(words, /1 drops · 0 skips/);
  assert.match(words, /Eumaeus’s farm, \(19, -44\), standing, day/);
  assert.match(words, /longest frame 900 ms, 8 frames lost/);
  await p.screenshot({ path: `${dir}/21-report.jpg`, quality: 88 });
  // It goes on after the page is opened again, and is gone once it is off.
  await v.open();
  await p.tap("#pause");
  assert.match(await p.textContent("#dropsToggle"), /On/);
  await p.tap("#dropsCopy");
  assert.match(await p.inputValue("#drops"), /longest frame 900 ms/);
  await p.tap("#dropsToggle");
  await p.tap("#close");
  assert.equal(await p.getAttribute("#fps", "data-drops"), null);
  assert.deepEqual(v.errors, []);
}

/** Leaves are see-through only where they can hide him. When every tree on the
 * island was, each was drawn twice and a phone fell behind (#121). */
async function leavesDrawnOnce() {
  const v = await visit("hill");
  const { triangles } = await v.p.evaluate(() => {
    climb.put(16, -22);
    climb.pass(3);
    // Twice, as the shadows may be drawn again in the first.
    climb.draw();
    climb.draw();
    return climb.cost();
  });
  // 166,000 as it should be, and 216,000 with every tree see-through.
  assert.ok(triangles < 190000, `${triangles} triangles in one picture`);
  await v.capture("22-leaves");
  assert.deepEqual(v.errors, []);
}

// ───────── Closed and opened again (issue #124)

/** Plays the scene that is on, as someone who saves at every line. Whatever the
 * line, the save must be the one from before the scene, or a reload would keep
 * half of it. Returns what was said. */
const savingAtEveryLine = (v, answer = 0) =>
  v.p.evaluate((answer) => {
    const said = [],
      { facts, x, z, lived } = climb.kept(),
      first = JSON.stringify({ facts, x, z, lived });
    for (let i = 0; i < 400; i++) {
      const b = climb.beat();
      // Irus comes straight after the maid, and is a scene of his own.
      if (!b || b.who === "Irus") return said;
      if (said.at(-1) !== b.words) {
        said.push(b.words);
        const { facts, x, z, lived } = climb.kept();
        if (JSON.stringify({ facts, x, z, lived }) !== first)
          throw Error("half a scene is kept at: " + b.words);
      }
      if (b.kind === "speech" && i % 4 === 3)
        if (b.answers.length) climb.reply(answer);
        else climb.forward();
      climb.pass(0.25);
    }
    throw Error("the scene never ends");
  }, answer);
async function reload(v) {
  await v.p.evaluate(() => (window.old = true));
  await v.p.reload();
  await v.p.waitForFunction(
    () => !window.old && document.body?.classList.contains("ready"),
  );
}
const CARD = "!document.getElementById('end').hidden";
/** A scene that ends in a card, closed in the middle and again just after its last
 * line. It is told again from its start, and the card comes. `come` brings
 * him to it, on a page that has just opened. */
async function cutOff(v, line, come, back = come) {
  await come();
  await v.until(`${line}`, `${line}.test(climb.beat()?.words)`, 60);
  await reload(v);
  await back();
  await v.until(`${line} again`, `${line}.test(climb.beat()?.words)`, 60);
  const said = await savingAtEveryLine(v);
  assert.ok(said.length > 1, `${line}: ${said}`);
  assert.ok(!(await v.p.evaluate(CARD)), "closed before the card");
  await reload(v);
  await v.until("the card", CARD, 10);
  assert.deepEqual(v.errors, []);
}


/** His son leaves him, and the page closes before the morning. So does one saved
 * at the farmhand's farm, before this was mended. */
async function cutOffAsHisSonLeaves() {
  const v = await visit("reunion");
  await v.until("Athena", "climb.farm().athena", 40);
  await v.seek("Speak to Athena", 20);
  await v.say("Let him go");
  await v.until("his son to go", "/gone on ahead/.test(climb.beat()?.words)", 60);
  await reload(v);
  // Letting him go is not asked of him twice.
  await v.until("his son again", "/gone on ahead/.test(climb.beat()?.words)", 60);
  await reload(v);
  await v.until("the road", "climb.facts().set_out", 40);
  await v.until("Eumaeus", "climb.beat()?.who === 'Eumaeus'", 5);
  // Their first words on the road are not lost either.
  await reload(v);
  await v.until("Eumaeus again", "climb.beat()?.who === 'Eumaeus'", 8);
  assert.equal((await v.facts()).ended, "missed");
  await savingAtEveryLine(v);
  const old = await visit({
    facts: { ...fed, disguised: true, slept: true, son: "gone" },
    x: 18.2,
    z: -51.3,
    finished: false,
  });
  await old.until("the road", "climb.facts().set_out", 10);
  await old.pass(1);
  assert.equal((await old.facts()).ended, "missed");
  assert.deepEqual([...v.errors, ...old.errors], []);
}

const AT_TABLE = {
  in_court: true,
  met_medon: true,
  met_jars: true,
  jug: "given",
  in_hall: true,
  came: "front",
  met_prince: true,
  fed: true,
  saw_pourer: true,
};
/** Puts him at the tables, and keeps it. */
async function atTable(from, facts, x, z) {
  const v = await visit(from);
  await v.p.evaluate(
    ([facts, x, z]) => {
      climb.set(facts);
      climb.put(x, z);
      climb.kept();
    },
    [{ ...AT_TABLE, ...facts }, x, z],
  );
  await reload(v);
  return v;
}
async function cutOffByTheMaid() {
  const v = await atTable("hall", { struck: true, stood: "silent" }, 7.2, -86);
  // No card follows her now, but the evening, however soon the page is closed.
  await v.until("the maid", "/Some of us still pray/.test(climb.beat()?.words)", 60);
  await reload(v);
  await v.until("her again", "/Some of us still pray/.test(climb.beat()?.words)", 60);
  await savingAtEveryLine(v);
  assert.ok(!(await v.facts()).irus, "closed before the fight");
  await reload(v);
  await beatsIrus(v);
  await v.until("dusk", "climb.facts().dusk", 10);
  assert.deepEqual(v.errors, []);
}
/** Scenes that no card follows: the kick, and the news in the hall. */
async function cutOffOnTheWay() {
  const v = await visit("spring");
  const kicked = () => v.go(66, -32);
  await kicked();
  await v.until("Melanthius", "climb.beat()?.who === 'Melanthius'", 30);
  // As far as the boot, and no answer given.
  await v.until(
    "the boot",
    "/boot lands/.test(climb.beat()?.words) || climb.forward()",
    30,
  );
  await reload(v);
  await kicked();
  await v.until("him again", "/One scoundrel/.test(climb.beat()?.words)", 30);
  // He answers, and the page closes on the next line. He is not asked again.
  await v.until(
    "the question",
    "climb.beat()?.answers.length || climb.forward()",
    30,
  );
  await v.p.evaluate(() => climb.reply(1));
  const next = (await v.beat()).words;
  await reload(v);
  assert.equal((await v.beat())?.words, next);
  await savingAtEveryLine(v);
  assert.equal((await v.facts()).bore, "answered");
  // He walks out while they mock him, and closes the page in the court.
  await v.open("straight");
  await v.go(6.5, -83.4);
  await v.until("the mocking", "climb.beat()?.who === 'Eurymachus'", 30);
  await v.go(6.5, -78);
  await v.pass(12);
  await reload(v);
  await v.go(6.5, -83.4);
  await v.until("the mocking again", "climb.beat()?.who === 'Eurymachus'", 5);
  await v.until("the danger", "climb.facts().heard", 40);
  // He has the news, and has never met the farmhand.
  await v.p.tap("#journal");
  await v.p.tap("#tab-people");
  const names = await v.p.locator("#names strong").allTextContents();
  assert.ok(!names.includes("The farmhand"), names.join());
  assert.deepEqual(v.errors, []);
}

const MET = {
    revealed: true,
    gifts_hidden: true,
    advised: true,
    disguised: true,
    climbed: true,
    met_dogs: true,
    welcomed: true,
  },
  SLEPT = { ...MET, sat: true, slept: true },
  ON_ROAD = {
    ...SLEPT,
    son: "known",
    aged: true,
    shown: true,
    ended: "secret",
    set_out: true,
  },
  IN_HALL = {
    ...ON_ROAD,
    met_goatherd: true,
    bore: "endured",
    at_town: true,
    at_palace: true,
    in_court: true,
    met_medon: true,
  };
/** Answers a scene, closes the page on the next line, and opens it again. He
 * walks up to nobody: what he decided must be so at once, and the talk goes on. */
async function answeredThenClosed(v, scene, facts, [x, z], answer, becomes) {
  const before = await v.p.evaluate(
    ([scene, facts, x, z, answer]) => {
      climb.set(facts);
      climb.put(x, z);
      climb.ask(scene);
      for (let i = 0; i < 80 && !climb.beat().answers.length; i++) {
        climb.pass(0.2);
        climb.forward();
      }
      const i = climb.beat().answers.findIndex((a) => a.includes(answer));
      if (i < 0) throw Error(`${scene}: ${climb.beat().answers}`);
      climb.reply(i);
      return { facts: climb.facts(), words: climb.beat()?.words };
    },
    [scene, facts, x, z, answer],
  );
  await reload(v);
  assert.deepEqual(await v.facts(), before.facts, `${scene} after a reload`);
  assert.equal((await v.beat())?.words, before.words, scene);
  // Some of it comes a line or two later.
  const so = `Object.entries(${JSON.stringify(becomes)}).every(
    ([fact, value]) => climb.facts()[fact] === value)`;
  await v.until(`${scene}: ${so}`, `${so} || climb.forward()`, 4);
}
/** Athena, as a player would come to her, and then everyone at the farm. */
async function decisionsHoldAtTheFarm() {
  const v = await visit("beach");
  await v.pass(6);
  await v.seek("Speak to Athena", 5);
  await v.until(
    "her question",
    "climb.beat()?.answers.length || climb.forward()",
    20,
  );
  await v.p.evaluate(() => climb.reply(0));
  assert.match((await v.beat()).words, /not even your own son/);
  await reload(v);
  assert.ok((await v.facts()).disguised);
  await v.p.tap("#journal");
  assert.doesNotMatch(await v.p.textContent("#face"), /King/);
  await v.p.tap("#close");
  await v.p.evaluate(() => climb.draw());
  await v.capture("124-athena");
  // He leaves without another word to her.
  await v.go(1, 0.6);
  assert.ok((await v.facts()).disguised);
  await v.open("farm");
  await v.pass(4);
  const yard = [19, -44];
  const at = (...rest) => answeredThenClosed(v, ...rest);
  await at("yard_news", { ...MET, sat_on: "ground" }, yard, "Cretan", {
    story: "cretan",
  });
  await at("yard_hope", { ...MET, ossa_at: "town", story: "cretan" }, yard, "scar", {
    claim: "known",
  });
  assert.deepEqual(v.errors, []);
}
/** An answer that can't be read must not keep the page from opening. */
async function answerDamaged() {
  const v = await visit({
    facts: { ...fed, trial: true },
    x: 19,
    z: -44,
    lived: ["shepherd", "dogs", "gate"],
    answered: {},
  });
  assert.equal((await v.facts()).welcomed, true);
  assert.equal(await v.beat(), undefined);
  await v.seek("Speak to Eumaeus", 8);
  assert.equal((await v.beat()).who, "Eumaeus");
  assert.deepEqual(v.errors, []);
}
async function decisionsHoldByTheFire() {
  const v = await visit("farm");
  const yard = [19, -44],
    fire = [18.2, -51.3];
  const at = (...rest) => answeredThenClosed(v, ...rest);
  await at("yard_meets", { ...SLEPT, story: "landed", son: "greeted" }, fire, "heard it too", {
    north: true,
  });
  await at("visit", { ...SLEPT, son: "alone" }, fire, "my own face", {
    son: "chosen",
    shown: true,
  });
  assert.deepEqual(v.errors, []);
}
async function decisionsHoldInTheHall() {
  const v = await visit("hall");
  const at = (...rest) => answeredThenClosed(v, ...rest);
  await at(
    "jars",
    { ...IN_HALL, bore: "answered", met_jars: false, jug: "" },
    [6.5, -78],
    "Eumaeus",
    { vouched: true },
  );
  await at("footstool", { ...IN_HALL, ...AT_TABLE }, [8.6, -86], "Answer", {
    stood: "answered",
  });
  assert.deepEqual(v.errors, []);
}

/** Eumaeus's welcome, and that he stays the night, both hold. */
async function cutOffAtTheFarm() {
  const v = await visit("dogs");
  await v.go(19, -42);
  await v.until("Eumaeus", "climb.facts().met_dogs", 20);
  await v.pass(2);
  await reload(v);
  await v.until("the bread", "climb.facts().welcomed", 20);
  await v.pass(5);
  await v.p.evaluate(() =>
    climb.set({ sat_on: "ground", asked: true, story: "cretan", ossa_at: "back", late: true }),
  );
  await v.seek("Sit on the goatskin", 12);
  await v.seek("Stay the night", 1);
  assert.ok(await v.beat(), "the night has begun");
  await reload(v);
  // He is on his feet by the fire again, and nothing of the night is kept.
  assert.ok(!(await v.facts()).slept);
  await v.seek("Sit on the goatskin", 6);
  await v.seek("Stay the night", 4);
  await v.until("sleep", "climb.farm().asleep", 20);
  assert.deepEqual(v.errors, []);
}

/** The gold is in the cave, and the page is closed before he comes out. */
async function cutOffInTheCave() {
  const v = await visit("beach");
  await v.seek("Take up the gifts", 4);
  await v.go(-2.4, -7.2);
  await v.pass(1);
  assert.ok((await v.p.evaluate(() => climb.kept())).stowed, "in the cave");
  await reload(v);
  await v.go(0, 0);
  await v.until("the stone", "climb.facts().gifts_hidden", 20);
  assert.deepEqual(v.errors, []);
}

// ───────── The journal and the pause menu, and a journey kept before they existed
async function pages() {
  const v = await visit();
  const { p } = v;
  const names = () => p.locator("#names strong").allTextContents();
  // On the unknown shore it gives nothing away.
  await p.tap("#journal");
  assert.equal(await p.textContent("#where"), "An unknown shore");
  assert.ok(await p.locator("#lived").isHidden());
  assert.ok(!(await p.locator("#books details").count()));
  await p.tap("#tab-people");
  assert.deepEqual(await names(), ["Penelope", "Telemachus"]);
  // He hasn't seen either of them yet, so there is no face and nothing to open.
  assert.equal(await p.locator("#names .unseen").count(), 2);
  assert.equal(await p.locator("#names button").count(), 0);
  assert.deepEqual(await p.locator("#names small").allTextContents(), [
    "Not seen since you left",
    "Not met yet",
  ]);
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
  // The frame rate shows if he asks for it, and is still there next time.
  assert.ok(await p.locator("#fps").isHidden());
  await p.tap("#pause");
  await p.tap("#fpsToggle");
  assert.match(await p.textContent("#fpsToggle"), /On/);
  await p.tap("#close");
  await v.open();
  assert.ok(await p.locator("#fps").isVisible());
  // On a clock of its own. A busy machine can take seconds over one picture.
  await p.evaluate(() => {
    for (let i = 0; i < 8; i++) climb.draw(1e6 + i * 125);
  });
  assert.equal(await p.textContent("#fps"), "8 FPS");
  await v.capture("19-frame-rate");
  await p.keyboard.press("f");
  assert.ok(await p.locator("#fps").isHidden());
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
  await p.tap("#tab-people");
  assert.deepEqual(await names(), [
    "Penelope",
    "Telemachus",
    "Athena",
    "Eumaeus",
    "The suitors",
    "The goat boy",
  ]);
  // Two he has met have a face. He can turn one of them, and go back to the rest.
  assert.equal(await p.locator("#names canvas:not(.unseen)").count(), 2);
  await p.tap("#meet-athena");
  assert.equal(await p.textContent("#who"), "Athena");
  const drawn = () =>
    p.evaluate(() => document.querySelector("#stand canvas").toDataURL());
  const front = await drawn();
  await p.tap("#turn");
  assert.notEqual(await drawn(), front);
  await p.tap("#everyone");
  assert.ok(await p.locator("#names").isVisible());
  // By keyboard, and back at the journey when it is opened again.
  await p.locator("#tab-people").press("ArrowRight");
  assert.ok(await p.locator("#homer").isVisible());
  await p.tap("#close");
  await p.tap("#journal");
  assert.ok(await p.locator("#journey").isVisible());
  assert.deepEqual(v.errors, []);
}

// Seconds each takes alone, where it is much more than eight. They only
// keep the shares even, so nothing breaks when they are out of date.
const SECONDS = {
  straightToTheHall: 26,
  farmOrTown: 24,
  byRoad: 32,
  warned: 14,
  readAtTheFork: 12,
  theIntro: 32,
  linksOnward: 28,
  frameDrops: 11,
  backBeforeNightfall: 21,
  theNewFarm: 26,
  ossaAndTheShip: 22,
  noWayPastTheCup: 20,
  hisSonOnTrial: 26,
  aLordAtTheFarm: 26,
  theLordIsGone: 26,
  theGateOfTheTown: 26,
  fatherAndSon: 20,
  theIntroByLink: 20,
  theIntroAloud: 20,
  pages: 17,
  links: 16,
  walkingOnWhileTheySpeak: 15,
  evenly: 15,
  theFrontAndTheMaid: 14,
  caughtAtTheGate: 30,
  caughtOnTheRoad: 16,
  backForTheDisguise: 18,
  theCourtAndTheHall: 12,
  strictPhone: 12,
  cutOffAsHisSonLeaves: 26,
  cutOffByTheMaid: 26,
  theFightWithIrus: 28,
  penelopeOnTheStair: 26,
  penelopeByTheFire: 24,
  onFromTheMaidsWord: 26,
  theNurseAndTheScar: 26,
  cutOffOnTheWay: 22,
  cutOffAtTheFarm: 20,
  cutOffInTheCave: 14,
  decisionsHoldAtTheFarm: 28,
  decisionsHoldByTheFire: 28,
  decisionsHoldInTheHall: 18,
};
/** Deals the tests out, longest first, each to whoever has least to do. */
function shares(tests, count) {
  const seconds = (test) => SECONDS[test.name] ?? 8,
    hands = Array.from({ length: count }, () => ({ total: 0, tests: [] }));
  for (const test of [...tests].sort((a, b) => seconds(b) - seconds(a))) {
    const hand = hands.reduce((a, b) => (b.total < a.total ? b : a));
    hand.total += seconds(test);
    hand.tests.push(test);
  }
  return hands.map((hand) => hand.tests);
}

try {
  // Name one to run it alone: npm run test:climb -- byRoad
  // Or run a share of them, the first of ten: npm run test:climb -- 1/10
  const all = [
    byRoad,
    byGoatPath,
    backBeforeNightfall,
    theNewFarm,
    ossaAndTheShip,
    noWayPastTheCup,
    hisSonOnTrial,
    aLordAtTheFarm,
    theLordIsGone,
    theGateOfTheTown,
    onFromOssasFarm,
    fatherAndSon,
    strangerToHisSon,
    roadToTown,
    roadUpToTown,
    farmOrTown,
    straightToTheHall,
    savedAtArgos,
    upTheTown,
    theCourtAndTheHall,
    theServantsDoor,
    theFrontAndTheMaid,
    theFightWithIrus,
    penelopeOnTheStair,
    penelopeByTheFire,
    onFromTheMaidsWord,
    theNurseAndTheScar,
    walkingOnWhileTheySpeak,
    goldLeftBehind,
    headsApart,
    laneAfterEnduring,
    laneAfterAnswering,
    caughtAtTheGate,
    caughtOnTheRoad,
    backForTheDisguise,
    theIntro,
    theIntroByLink,
    theIntroAloud,
    theIntroSmall,
    links,
    linksOnward,
    movedHouse,
    frameDrops,
    leavesDrawnOnce,
    straightUp,
    warned,
    readAtTheFork,
    sureFooted,
    evenly,
    roundEachOther,
    strictPhone,
    soundAfterLeaving,
    whoIsInTheHall,
    whoIsOnTheShore,
    diamondOnTheShore,
    diamondsInTheHouse,
    wakesAlone,
    beachInTurn,
    manAtTheFork,
    wordsOnTheBeach,
    wordsOnTheRoad,
    wordsAtTheFarm,
    wordsInTheHouse,
    wordsByTheFire,
    wordsWithHisSon,
    pages,
    cutOffAsHisSonLeaves,
    cutOffByTheMaid,
    cutOffOnTheWay,
    cutOffAtTheFarm,
    cutOffInTheCave,
    decisionsHoldAtTheFarm,
    decisionsHoldByTheFire,
    answerDamaged,
    decisionsHoldInTheHall,
  ];
  const only = process.argv.slice(2);
  const [, share, of] = only[0]?.match(/^(\d+)\/(\d+)$/) ?? [];
  const run = share
    ? shares(all, +of)[share - 1]
    : all.filter((t) => !only.length || only.includes(t.name));
  assert.ok(run.length, "no such test");
  // Four visits at a time. A small machine can't draw them all at once.
  const waiting = [...run],
    failed = [];
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      for (let test; (test = waiting.shift());) {
        const open = [],
          began = Date.now();
        await pagesOf.run(open, test).catch((e) => {
          console.error(e);
          failed.push(test.name);
        });
        for (const context of open) await context.close();
        console.log(
          `${test.name}: ${Math.round((Date.now() - began) / 1000)} s`,
        );
      }
    }),
  );
  assert.deepEqual(failed, []);
} finally {
  await browser.close();
}

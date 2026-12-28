// Plays the journeys in routes.mjs and writes down everything a player could
// notice, and what is saved, at every step of the game's clock. Only what changed
// is written, so nothing that lasts one frame is missed. Not in it: sound, which
// uses chance, the colours of things, how long the page takes to fade something,
// and anything that needs a real finger.
import { chromium } from "playwright-core";
import { ROUTES } from "./routes.mjs";

const STEP = 0.033;

/** Runs in the page, before the game. The first frames are drawn by the clock on
 * the wall. Here each takes the same time, so that two visits begin alike. */
function evenClock() {
  const real = requestAnimationFrame.bind(window);
  let now = 0;
  window.requestAnimationFrame = (then) => real(() => then((now += 16)));
}

/** Runs in the page, before the game. Fades take the time of the clock on the wall
 * too, so they are left out: what is to be seen is there at once. */
function noFades() {
  addEventListener("DOMContentLoaded", () => {
    const style = document.createElement("style");
    style.textContent =
      "*, ::before, ::after { transition: none !important; animation: none !important; }";
    document.head.append(style);
  });
}

/** Runs in the page: how things look now, in a few named strings. */
function watcher() {
  const el = (id) => document.getElementById(id),
    round = (n) => (Math.abs(n) < 5e-5 ? 0 : n).toFixed(4);
  // Whatever order a list of facts is written in, it reads the same.
  const plain = (v) => {
    // A place that can't be read must not pass for one that hasn't changed.
    if (typeof v === "number" && !Number.isFinite(v))
      throw Error("something recorded has no number: " + v);
    return v && typeof v === "object"
      ? Array.isArray(v)
        ? v.map(plain)
        : Object.fromEntries(
            Object.keys(v)
              .sort()
              .map((k) => [k, plain(v[k])]),
          )
      : typeof v === "number"
        ? +round(v)
        : v;
  };
  const text = (v) => JSON.stringify(plain(v));
  /** Boils how something is placed down to one number, added to another. */
  const placed = (o, h = 2166136261) => {
    const add = (n) => (h = Math.imul(h ^ Math.round(n * 1e4), 16777619));
    const { position: p, rotation: r, scale: s } = o;
    (add(p.x), add(p.y), add(p.z));
    (add(r.x), add(r.y), add(r.z));
    (add(s.x), add(s.y), add(s.z));
    return h ^ (h >>> 15);
  };
  const place = (o) =>
    [...o.position, o.rotation.x, o.rotation.y, o.rotation.z].map(round).join();
  /** How a body and everything on it is held. */
  const posture = (o) => {
    let all = 0;
    o.traverse((part) => {
      if (part !== o) all = placed(part, all + (part.visible ? 1 : 2));
    });
    return (all >>> 0).toString(36);
  };
  const people = (scene) => scene.children.filter((o) => o.name);
  /** Animals, the ship, the chest, doors: everything else, in any order. */
  const things = (scene) => {
    let sum = 0;
    const look = (o, seen) => {
      if (o.name && o.parent === scene) return;
      seen &&= o.visible;
      // What can't be seen may be anywhere.
      sum = (sum + (seen ? placed(o) : 1)) >>> 0;
      if (seen) for (const child of o.children) look(child, seen);
    };
    for (const o of scene.children) look(o, true);
    return sum.toString(36);
  };
  const box = (b) =>
    [b.left, b.top, b.right - b.left, b.bottom - b.top].map(Math.round);
  /** The words that can be seen in this part of the page, whatever the game
   * believes it is showing: a word that is still to come is not among them. */
  const read = (node) =>
    !node.checkVisibility({ opacityProperty: true, visibilityProperty: true })
      ? ""
      : [...node.childNodes]
          .map((one) =>
            one.nodeType === Node.TEXT_NODE
              ? one.data
              : one.nodeType === Node.ELEMENT_NODE
                ? read(one)
                : "",
          )
          .join("");
  const onPage = (id) => {
    const words = read(el(id)).trim();
    return words && [words, box(el(id).getBoundingClientRect())];
  };
  const shown = (id) => (el(id).hidden ? undefined : el(id).textContent.trim());
  return () => {
    climb.label();
    const { scene, cam, playing } = climb.world();
    const now = {
      scene: playing ?? "",
      line: text(climb.beat() ?? null),
      // What is said is one thing, and what stands on the page another.
      words: text(
        ["speaker", "role", "line", "answers", "next", "sight", "aside"].map(
          onPage,
        ),
      ),
      page: text({
        place: shown("place"),
        button: shown("action"),
        box: el("speech").hidden
          ? undefined
          : [shown("speaker"), shown("role"), el("speech").className],
        answers: el("speech").hidden ? undefined : shown("answers"),
        ready: el("answers").className,
        thought: el("sight").className,
        aside: el("aside").className,
        at: el("aside").classList.contains("on") && el("aside").style.transform,
        hint: el("hint").className,
        dark: el("veil").className,
        mist: el("mist").hidden ? 0 : +el("mist").style.opacity,
        end: shown("end") && [
          shown("ending"),
          shown("comes"),
          shown("continued"),
          shown("setout"),
          shown("onward"),
        ],
      }),
      names: text(
        climb.names().map(({ name, role, box: b }) => [name, role, box(b)]),
      ),
      diamonds: text(
        climb.diamonds?.().map(({ who, box: b }) => [who, box(b)]) ?? null,
      ),
      // The names and the diamonds as they stand on the page.
      plates: text(
        [...document.querySelectorAll("#plates > .on")].map((node) => [
          node.localName,
          read(node),
          box(node.getBoundingClientRect()),
          node.style.getPropertyValue("--to"),
        ]),
      ),
      facts: text(climb.facts()),
      camera: text([...cam.position, cam.zoom]),
      sun: text(climb.view()),
      hears: text(climb.hears()),
      things: things(scene),
      // As it lies on the phone. climb.kept() would save first.
      saved: text(
        Object.keys(localStorage)
          .sort()
          .map((key) => {
            const kept = localStorage.getItem(key);
            try {
              return [key, JSON.parse(kept)];
            } catch {
              return [key, kept];
            }
          }),
      ),
    };
    // Two people of one kind are told apart by where they are, not by which was made first.
    const seen = {};
    for (const o of people(scene))
      (seen[o.name] ??= []).push(
        o.visible ? place(o) + " " + posture(o) : "out of sight",
      );
    for (const [name, all] of Object.entries(seen))
      now["person " + name] = all.sort().join(" / ");
    return now;
  };
}

/** Runs in the page: one step of a journey. Returns what changed, and when. */
function play([step, answers, was, STEP]) {
  const look = (window.look ??= new Function(
      "return (" + window.watcher + ")()",
    )()),
    changes = [],
    el = (id) => document.getElementById(id);
  let ticks = 0;
  const note = () => {
    const now = look();
    for (const [what, value] of Object.entries(now))
      if (was[what] !== value) changes.push([ticks, what, value]);
    was = now;
  };
  let boxed = 0;
  /** Lets one tick pass, and does what a player does with a box of talk. */
  const tick = () => {
    climb.pass(STEP);
    ticks++;
    note();
    const beat = climb.beat();
    boxed = beat?.kind === "speech" ? boxed + 1 : 0;
    if (!boxed || boxed % 12) return;
    if (!beat.answers.length) el("speech").click();
    else if (el("answers").classList.contains("ready")) {
      const want = answers.shift(),
        button = [...el("answers").children].find((b) =>
          b.textContent.includes(want),
        );
      if (!button)
        throw Error(`"${want}" is not in: ${beat.answers.join(" / ")}`);
      button.click();
      boxed = 0;
    }
    note();
  };
  const last = (seconds, done) => {
    for (let i = 0; i < seconds / STEP; i++) {
      if (done()) return true;
      tick();
    }
    return done();
  };
  note();
  if (step.go) {
    climb.go(...step.go);
    if (!last(120, () => !climb.walking()))
      throw Error("still walking after two minutes");
  } else if (step.seek) {
    if (!climb.seek(step.seek))
      throw Error(`no button "${step.seek}", at ${JSON.stringify(climb.at())}`);
    last(30, () => climb.beat() || !climb.walking());
    last(1, () => false);
  } else if (step.wait) last(step.wait, () => false);
  else if (step.until) {
    const so = new Function("return " + step.until);
    if (!last(step.most, so))
      throw Error("never came. The last line was: " + was.line);
  } else if (step.tap) {
    document.querySelector(step.tap).click();
    tick();
  }
  note();
  return { changes, ticks, answers, was };
}

/** Records every journey at this address: { journey: [[tick, what, value], …] }. */
export async function record(url, only = "") {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  const out = {};
  async function journey(name, { from, steps }) {
    const context = await browser.newContext({
        viewport: { width: 390, height: 780 },
        hasTouch: true,
        isMobile: true,
      }),
      page = await context.newPage(),
      errors = [];
    page.setDefaultTimeout(120000);
    page.on("pageerror", (e) => errors.push(e.message));
    await page.addInitScript(evenClock);
    await page.addInitScript(noFades);
    await page.addInitScript(
      `window.watcher = ${JSON.stringify(watcher.toString())}`,
    );
    // A name is measured when it is written. If the letters come late, it is
    // measured in others, and stands a little elsewhere. So they come first.
    await page.route(/\/assets\/.*\.js$/, async (route) => {
      // Asked now and then, not at each frame: that would move the clock above.
      await page.waitForFunction(() => document.fonts.size, null, {
        polling: 20,
      });
      await page.evaluate(() =>
        Promise.all([...document.fonts].map((letters) => letters.load())),
      );
      await route.continue();
    });
    const open = async (go) => {
      await go();
      await page.waitForSelector("body.ready");
      // The check stops the clock once the first pictures are drawn.
      await page.waitForFunction(() => window.climb, null, { polling: 20 });
    };
    await open(() => page.goto(`${url}?check&from=${from}`));
    const log = (out[name] = []);
    let at = 0,
      answers = [],
      was = {};
    for (const [i, step] of steps.entries()) {
      if (step.say) answers = [...step.say];
      else if (step.reload) {
        log.push([at, "reload", ""]);
        await open(() => page.reload());
        was = {};
      } else
        try {
          const did = await page.evaluate(play, [step, answers, was, STEP]);
          for (const [tick, what, value] of did.changes)
            log.push([at + tick, what, value]);
          at += did.ticks;
          ({ answers, was } = did);
        } catch (e) {
          throw Error(
            `${name}: ${JSON.stringify(step)}, step ${i + 1}: ${e.message.split("\n")[0]}`,
          );
        }
      if (errors.length) throw Error(`${name}: ${errors[0]}`);
    }
    await context.close();
  }
  try {
    const waiting = Object.entries(ROUTES).filter(([name]) =>
        name.includes(only),
      ),
      failed = [];
    await Promise.all(
      Array.from({ length: 4 }, async () => {
        for (let next; (next = waiting.shift());)
          await journey(...next).catch((e) => failed.push(e.message));
      }),
    );
    if (!Object.keys(out).length && !failed.length)
      throw Error(
        `No journey has "${only}" in its name. There are:\n${Object.keys(ROUTES).join("\n")}`,
      );
    if (failed.length) throw Error(failed.join("\n"));
  } finally {
    await browser.close();
  }
  return out;
}

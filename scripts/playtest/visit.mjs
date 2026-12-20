// A screenshot-and-tap harness for AI playtests.
//
// One visit = one phone-sized Chromium that stays open between commands, so a
// player (a fresh AI session) can loop: look at a screenshot, decide, tap, look.
// Taps are real touch events. Every action costs one turn, and the visit stops
// at the turn limit. Nothing is written outside the visit folder.
//
//   node scripts/playtest/visit.mjs start <name> <url> [--limit 60]
//   node scripts/playtest/visit.mjs look  <name>
//   node scripts/playtest/visit.mjs tap   <name> <x> <y>
//   node scripts/playtest/visit.mjs hold  <name> <x> <y> [ms]
//   node scripts/playtest/visit.mjs drag  <name> <x1> <y1> <x2> <y2>
//   node scripts/playtest/visit.mjs log   <name>
//   node scripts/playtest/visit.mjs stop  <name>
//
// Coordinates are CSS pixels on a 390 x 844 screen, origin top left. Each
// command prints the path of a fresh screenshot to read with an image viewer.
// Set CHROMIUM to a browser path. PLAYTEST_DIR changes where visits are kept.
import { spawn } from "node:child_process";
import {
  appendFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright-core";

const [cmd, name, ...rest] = process.argv.slice(2);
const W = 390,
  H = 844;
const root = process.env.PLAYTEST_DIR || join(tmpdir(), "playtest");
const dir = name && join(root, name);
const state = dir && join(dir, "state.json");
const fail = (m) => {
  console.error(m);
  process.exit(1);
};
if (!cmd || !/^[\w-]+$/.test(name ?? "x") || (cmd !== "help" && !name))
  fail(
    "Usage: visit.mjs start|look|tap|hold|drag|log|stop <name> ... (name: letters, digits, - and _)",
  );
const read = () => {
  if (!existsSync(state)) fail(`No visit called "${name}". Run start first.`);
  return JSON.parse(readFileSync(state, "utf8"));
};
const write = (s) => writeFileSync(state, JSON.stringify(s));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function connect(s) {
  const browser = await chromium.connectOverCDP(`http://127.0.0.1:${s.port}`, {
    timeout: 10000,
  });
  const page = browser.contexts()[0].pages()[0];
  const cdp = await page.context().newCDPSession(page);
  // The phone screen is a per-connection override, so set it every time.
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: W,
    height: H,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true });
  return { browser, page, cdp };
}
async function shot(s, page, action) {
  s.shots = (s.shots ?? 0) + 1;
  const file = join(dir, String(s.shots).padStart(3, "0") + ".jpg");
  await page.screenshot({ path: file, type: "jpeg", quality: 80 });
  appendFileSync(
    join(dir, "log.jsonl"),
    JSON.stringify({ n: s.shots, turns: s.turns, action, file }) + "\n",
  );
  write(s);
  console.log(`${file}  (turn ${s.turns} of ${s.limit})`);
}
const touch = (cdp, type, points) =>
  cdp.send("Input.dispatchTouchEvent", {
    type,
    touchPoints: points.map(([x, y], id) => ({ x, y, id })),
  });
function spend(s) {
  if (s.turns >= s.limit)
    fail(
      `Turn limit reached (${s.limit}). The visit is over: run log, then stop, and report.`,
    );
  s.turns++;
}

if (cmd === "start") {
  const url = rest[0];
  if (!/^https?:\/\//.test(url ?? "")) fail("Give an http(s) URL to visit.");
  const limit = Number(rest[rest.indexOf("--limit") + 1]) || 60;
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const port = 9300 + Math.floor(Math.random() * 600);
  const child = spawn(
    process.env.CHROMIUM || chromium.executablePath(),
    [
      "--headless=new",
      "--no-sandbox",
      "--enable-unsafe-swiftshader",
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${join(dir, "profile")}`,
      `--window-size=${W},${H}`,
      "about:blank",
    ],
    { detached: true, stdio: "ignore" },
  );
  child.unref();
  const s = { port, pid: child.pid, url, limit, turns: 0, shots: 0 };
  write(s);
  let ok;
  for (let i = 0; i < 40 && !ok; i++) {
    await sleep(250);
    try {
      ok = await connect(s);
    } catch {}
  }
  if (!ok) fail("The browser did not start.");
  const { browser, page } = ok;
  await page.goto(url);
  await page.waitForSelector("canvas", { timeout: 30000 });
  await sleep(1500);
  await shot(s, page, "start " + url);
  await browser.close();
} else if (
  cmd === "look" ||
  cmd === "tap" ||
  cmd === "hold" ||
  cmd === "drag"
) {
  const s = read();
  const n = rest.map(Number);
  const needs = { look: 0, tap: 2, hold: 2, drag: 4 }[cmd];
  if (n.length < needs || n.some((v) => Number.isNaN(v)))
    fail(`${cmd} needs ${needs} numbers.`);
  if (cmd !== "look") {
    const [x, y] = n;
    if (x < 0 || x > W || y < 0 || y > H)
      fail(`Outside the ${W} x ${H} screen.`);
    spend(s);
  }
  const { browser, page, cdp } = await connect(s);
  if (cmd === "tap") {
    await touch(cdp, "touchStart", [[n[0], n[1]]]);
    await sleep(60);
    await touch(cdp, "touchEnd", []);
  } else if (cmd === "hold") {
    await touch(cdp, "touchStart", [[n[0], n[1]]]);
    await sleep(n[2] || 800);
    await touch(cdp, "touchEnd", []);
  } else if (cmd === "drag") {
    await touch(cdp, "touchStart", [[n[0], n[1]]]);
    for (let i = 1; i <= 8; i++) {
      await touch(cdp, "touchMove", [
        [n[0] + ((n[2] - n[0]) * i) / 8, n[1] + ((n[3] - n[1]) * i) / 8],
      ]);
      await sleep(40);
    }
    await touch(cdp, "touchEnd", []);
  }
  await sleep(cmd === "look" ? 200 : 900);
  await shot(s, page, [cmd, ...n].join(" "));
  await browser.close();
} else if (cmd === "log") {
  read();
  const f = join(dir, "log.jsonl");
  console.log(existsSync(f) ? readFileSync(f, "utf8") : "No actions yet.");
} else if (cmd === "stop") {
  const s = read();
  try {
    process.kill(-s.pid, "SIGTERM");
  } catch {
    try {
      process.kill(s.pid, "SIGTERM");
    } catch {}
  }
  console.log(
    `Stopped after ${s.turns} of ${s.limit} turns. Screenshots and log: ${dir}`,
  );
} else fail("Unknown command " + cmd);

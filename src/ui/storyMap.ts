// The story map's page: draws the journey, and shows a scene when it is tapped.
import "@fontsource/cinzel/latin-600.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-400-italic.css";
import "@fontsource/dm-sans/latin-700.css";
import "./storyMap.css";
import {
  compare,
  HOMER,
  JOURNEYS,
  known,
  LANE,
  LINES,
  same,
  SCENES,
  walk,
  ZONES,
  type Choices,
  type Journey,
  type Line,
} from "./storyWalk";

const $ = <E extends HTMLElement = HTMLElement>(i: string) =>
  document.getElementById(i) as E;
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const KEEP = "odyssey-story-map";

// ── What is on screen
let ch: Choices = { ...HOMER },
  now: Journey = {},
  open = "",
  job = 0;
/** The last choice he changed, and the journey before it. */
let last: { id: string; before: Journey } | undefined;
try {
  const kept = JSON.parse(localStorage.getItem(KEEP) ?? "{}");
  for (const k in ch) if (SCENES[k][4]?.[kept[k]]) ch[k] = kept[k];
} catch {}
const HEAD = 46,
  ROW = 82,
  TOP: number[] = [];
let height = 0;
const rows = ZONES.map(
  (_, z) =>
    1 +
    Math.max(
      ...Object.values(SCENES)
        .filter((n) => n[0] === z)
        .map((n) => n[1]),
    ),
);
rows.forEach((r) => {
  TOP.push(height);
  height += HEAD + r * ROW + 14;
});
const xy = (id: string) => [
  SCENES[id][2],
  TOP[SCENES[id][0]] + HEAD + SCENES[id][1] * ROW + 32,
];
const label = (id: string, did: string) =>
  did === "none"
    ? "Nothing to answer"
    : SCENES[id][4]?.[did]?.[0] ||
      (id === "farmhand" && did === "let" ? "You let him go" : "");

const ART = [
  // small drawings at the right of each heading, 120 × 40
  `<path d="M20 26h52l-9 10H30z" fill="#6b3f2a"/><path d="M45 25V3l20 19z" fill="#fff1cf"/><path d="M0 37q15-6 30 0t30 0 30 0 30 0" stroke="#8fd0d6" stroke-width="3" fill="none"/>`,
  `<path d="M0 40Q30 4 62 22T120 40z" fill="#b98f4c"/><path d="M84 30V16" stroke="#5c3d25" stroke-width="4"/><circle cx="84" cy="12" r="10" fill="#66783a"/>`,
  `<path d="M34 40V22h46v18z" fill="#d9b98a"/><path d="M26 24 57 2l31 22z" fill="#6e5328"/><path d="M52 40V28h11v12z" fill="#3b2a1b"/>`,
  `<circle cx="70" cy="40" r="24" fill="#ffdf94"/><path d="M0 40h120" stroke="#a65a45" stroke-width="4"/>`,
  `<path d="M20 40Q46 30 54 20T96 2" stroke="#fff1cf" stroke-width="9" fill="none"/><path d="M100 40V14" stroke="#5c3d25" stroke-width="3"/><path d="M100 2q9 16 0 30-9-14 0-30" fill="#4f6233"/>`,
  `<path d="M14 40V20h30v20zM48 40V12h30v28zM82 40V22h28v18z" fill="#fffaf0"/><path d="M10 21l19-9 19 9zM44 13l19-9 19 9zM78 23l18-9 18 9z" fill="#b9634a"/>`,
  `<path d="M16 8h88v7H16z" fill="#fff1cf"/><path d="M24 15h9v25h-9zM55 15h9v25h-9zM86 15h9v25h-9z" fill="#f0cd98"/>`,
  `<path d="M48 40h26l5-12H43z" fill="#8c4a30"/><path d="M61 2q15 14 7 26H54Q47 17 61 2" fill="#ffb648"/><path d="M61 13q7 8 3 15h-6q-4-7 3-15" fill="#ffe9ab"/>`,
];
function build() {
  const map = $("map");
  map.style.height = height + "px";
  map.innerHTML =
    ZONES.map(
      ([name, bg, ink], z) =>
        `<section style="top:${TOP[z]}px;height:${(TOP[z + 1] ?? height) - TOP[z]}px;background:${bg};color:${ink}"><h2 style="background:${bg}">${name}</h2><svg viewBox="0 0 120 40" aria-hidden="true">${ART[z]}</svg></section>`,
    ).join("") +
    `<svg id="lines" viewBox="0 0 100 ${height}" preserveAspectRatio="none" aria-hidden="true"></svg>` +
    Object.entries(SCENES)
      .map(([id, n]) => {
        const [x, y] = xy(id);
        return `<button id="n-${id}" class="${n[4] && !n[4].stop ? "choice" : ""}" style="left:${x}%;top:${y}px"><b>${esc(n[3])}</b><span></span></button>`;
      })
      .join("");
  map.onclick = (e) => {
    const b = (e.target as Element).closest("button");
    if (b) show(b.id.slice(2));
  };
  $("journey").innerHTML =
    `<option value="">Your own journey</option>` +
    JOURNEYS.map(([n], i) => `<option value="${i}">${n}</option>`).join("");
}
function draw() {
  now = walk(ch);
  const diff = last
    ? compare(last.before, now, last.id)
    : { words: [], gained: [], lost: [] };
  const news = new Set([...diff.words, ...diff.gained]);
  let off = "",
    lit = "";
  const line = (d: string, on: unknown) => {
    if (on) lit += `<path class="on" d="${d}"/>`;
    else off += `<path d="${d}"/>`;
  };
  for (const [a, b] of LINES) {
    const [x, y] = xy(a),
      [u, v] = xy(b),
      m = (y + v) / 2;
    line(
      y === v ? `M${x} ${y}H${u}` : `M${x} ${y}C${x} ${m} ${u} ${m} ${u} ${v}`,
      now[a] && now[b],
    );
  }
  const [ax, ay] = xy("alone");
  for (const a of LANE) {
    const [x, y] = xy(a);
    line(
      `M${x} ${y}H92Q96 ${y} 96 ${y + 22}V${ay - 22}Q96 ${ay} 92 ${ay}H${ax}`,
      now[a] && ch[a] === (a === "fork" ? "town" : "go"),
    );
  }
  $("lines").innerHTML = off + lit;
  for (const id in SCENES) {
    const b = $("n-" + id),
      here = now[id];
    b.classList.toggle("off", !here);
    b.classList.toggle("past", here?.did === "pass");
    b.classList.toggle("news", news.has(id));
    b.classList.toggle("sel", id === open);
    b.lastElementChild!.textContent = here
      ? (here.name ?? label(id, here.did))
      : "";
    b.setAttribute(
      "aria-label",
      SCENES[id][3] +
        (here ? "" : ", not on your journey") +
        (news.has(id) ? ", changed" : ""),
    );
  }
  const i = JOURNEYS.findIndex(([, set]) =>
    Object.entries({ ...HOMER, ...set }).every(([k, v]) => ch[k] === v),
  );
  $<HTMLSelectElement>("journey").value = i < 0 ? "" : String(i);
  try {
    localStorage.setItem(KEEP, JSON.stringify(ch));
  } catch {}
  return diff;
}
const says = (l: Line, fresh = false) =>
  l.pick
    ? `<p class="pick">You: ${esc(l.text)}</p>`
    : `<p class="${l.big ? "big" : l.who ? "" : "thought"}${fresh ? " fresh" : ""}">${l.who ? `<b>${esc(l.who)}</b> ` : ""}${esc(l.text)}</p>`;
const chips = (ids: string[]) =>
  `<div class="chips">${ids.map((i) => `<button data-go="${i}">${esc(SCENES[i][3])}</button>`).join("")}</div>`;

/** The nearest journey that comes to this scene, for one he misses now. */
function reach(id: string) {
  const tries: Choices[] = [
    { climb: "goat" },
    { climb: "road", fork: "farm" },
    { climb: "goat", evening: "stay" },
    { climb: "goat", evening: "stay", footsteps: "sit" },
    { climb: "goat", evening: "stay", footsteps: "sit", visit: "let" },
    { climb: "goat", evening: "stay", footsteps: "sit", visit: "tell" },
    {
      climb: "goat",
      evening: "stay",
      footsteps: "sit",
      visit: "tell",
      farmer: "crete",
      fire: "queen",
    },
    { climb: "road", fork: "town" },
  ];
  // Fewest changes first.
  return tries
    .map((t) => ({ ...ch, ...t }))
    .sort((a, b) => moved(a) - moved(b))
    .find((t) => walk(t)[id]);
}
const moved = (t: Choices) =>
  Object.keys(t).filter((k) => t[k] !== ch[k]).length;

function show(id: string, keep = false) {
  open = id;
  const diff = draw(),
    n = SCENES[id],
    here = now[id],
    sheet = $("sheet");
  let html = `<header><div><small>${ZONES[n[0]][0]}</small><h3>${esc(n[3])}</h3></div><button id="close" aria-label="Close">×</button></header><div id="body">`;
  if (!here) {
    const t = reach(id);
    html +=
      `<p class="note">Not on your journey. This is what you would see here:</p>` +
      (t
        ? walk(t)
            [id].lines.map((l) => says(l))
            .join("") +
          `<h4>To come here</h4><p>${Object.keys(t)
            .filter((k) => t[k] !== ch[k])
            .map((k) => `${esc(SCENES[k][3])}: ${esc(SCENES[k][4]![t[k]][1])}`)
            .join(
              "<br>",
            )}</p><button class="go" id="reach">Change my journey</button>`
        : "");
  } else {
    const before =
      last && diff.words.includes(id) ? last.before[id].lines : undefined;
    const old = new Set(before?.map((l) => l.text)),
      cur = new Set(here.lines.map((l) => l.text));
    html +=
      here.lines.map((l) => says(l, !!before && !old.has(l.text))).join("") ||
      `<p class="note">Nothing is said. You ${id === "gifts" ? "leave the gifts where they lie" : id === "athena" ? "never hear her advice, and keep your own face" : "walk past"}.</p>`;
    if (before) {
      const gone = before.filter((l) => !cur.has(l.text));
      if (gone.length)
        html += `<h4>Before your last change</h4><div class="was">${gone.map((l) => says(l)).join("")}</div>`;
    }
    if (n[4]) {
      html +=
        `<h4>What do you do?</h4><div class="opts">` +
        Object.entries(n[4])
          .map(([k, o]) => {
            const can =
              here.did !== "none" && walk({ ...ch, [id]: k })[id].did === k;
            return `<button data-pick="${k}" ${can ? "" : "disabled"} aria-pressed="${here.did === k}">${esc(o[1])}${can ? "" : `<small>${esc(o[2] || "Not possible here.")}</small>`}</button>`;
          })
          .join("") +
        `</div>`;
      if (last?.id === id) {
        html += diff.words.length
          ? `<h4>Your choice changed what is said here</h4>${chips(diff.words)}`
          : "";
        html += diff.gained.length
          ? `<h4>New on your journey</h4>${chips(diff.gained)}`
          : "";
        html += diff.lost.length
          ? `<h4>You no longer see</h4>${chips(diff.lost)}`
          : "";
        if (!diff.words.length && !diff.gained.length && !diff.lost.length)
          html += `<p class="note">Nothing else in the story changes.</p>`;
      }
    }
    // What the journal's Who's who would say of them at this point.
    const people = known(now, id);
    if (people.length)
      html +=
        `<h4>What people know about you by now</h4><ul class="people">` +
        people
          .map(
            (p) =>
              `<li${p.fresh ? ` class="fresh"` : ""}><b>${esc(p.name)}</b> ${esc(p.knows)}${p.fresh ? ` <i>new here</i>` : ""}</li>`,
          )
          .join("") +
        `</ul>`;
    html += `<div id="why"></div>`;
  }
  const path = Object.keys(SCENES).filter((i) => now[i]),
    all = Object.keys(SCENES),
    k = all.indexOf(id);
  const prev = path.filter((i) => all.indexOf(i) < k).pop(),
    next = path.find((i) => all.indexOf(i) > k);
  html += `</div><footer><button id="prev" ${prev ? "" : "disabled"}>Back</button><button id="next" ${next ? "" : "disabled"}>${next ? "Next: " + esc(SCENES[next][3]) : "The end"}</button></footer>`;
  const y = keep ? $("body").scrollTop : 0;
  sheet.innerHTML = html;
  sheet.hidden = false;
  document.body.classList.add("reading");
  $("body").scrollTop = y;
  $("close").onclick = () => {
    open = "";
    sheet.hidden = true;
    document.body.classList.remove("reading");
    draw();
  };
  if (prev) $("prev").onclick = () => show(prev);
  if (next) $("next").onclick = () => show(next);
  const there = here ? undefined : reach(id);
  if (there)
    $("reach").onclick = () => {
      last = { id: "", before: now };
      ch = there;
      show(id);
    };
  $("body").onclick = (e) => {
    const b = (e.target as Element).closest("button");
    if (!b) return;
    if (b.dataset.go) show(b.dataset.go);
    if (b.dataset.pick && here?.did !== b.dataset.pick) {
      last = { id, before: now };
      ch = { ...ch, [id]: b.dataset.pick };
      show(id, true);
    }
  };
  if (!keep) {
    const top = $("map").getBoundingClientRect().top + scrollY + xy(id)[1],
      room = matchMedia("(min-width:900px)").matches
        ? innerHeight
        : innerHeight * 0.42;
    scrollTo({
      top: top - room / 2 - 25,
      behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
        ? "auto"
        : "smooth",
    });
  }
  if (here) why(id);
}
/** Which earlier choices these words depend on, tried one at a time. */
function why(id: string) {
  const mine = ++job,
    all = Object.keys(SCENES),
    found: [string, string, Line[]][] = [];
  const tries = all
    .slice(0, all.indexOf(id))
    .filter((k) => SCENES[k][4] && now[k])
    .flatMap((k) =>
      Object.keys(SCENES[k][4]!)
        .filter((o) => o !== now[k].did)
        .map((o) => [k, o] as const),
    );
  const seen = new Set<string>();
  const step = () => {
    if (mine !== job) return;
    const t0 = performance.now();
    while (tries.length && performance.now() - t0 < 20) {
      const [k, o] = tries.shift()!,
        w = walk({ ...ch, [k]: o });
      if (w[k]?.did !== o || !w[id] || same(w[id].lines, now[id].lines))
        continue;
      const mineText = new Set(now[id].lines.map((l) => l.text)),
        other = w[id].lines.filter((l) => !mineText.has(l.text));
      const key = k + other.map((l) => l.text).join();
      if (!seen.has(key)) {
        seen.add(key);
        found.push([k, o, other]);
      }
    }
    if (tries.length) return setTimeout(step);
    if (found.length)
      $("why").innerHTML =
        `<h4>This would be different if</h4>` +
        found
          .map(
            ([k, o, l]) =>
              `<details><summary>${esc(SCENES[k][3])}: ${esc(SCENES[k][4]![o][1])}</summary>${l.length ? l.map((x) => says(x)).join("") : `<p class="note">Some of these lines wouldn’t be said.</p>`}</details>`,
          )
          .join("");
  };
  setTimeout(step, 60);
}

$<HTMLSelectElement>("journey").onchange = () => {
  const picked = $<HTMLSelectElement>("journey").value;
  if (!picked) return;
  last = undefined;
  ch = { ...HOMER, ...JOURNEYS[+picked][1] };
  if (open) show(open);
  else draw();
};
$("wait").remove();
build();
draw();

// Notes when and where the frame rate drops, for a report the player can copy
// (issue #63). It stays on the phone: nothing is ever sent from here.

/** One frame's work, told once the frame has been drawn. */
export type Work = {
  triangles: number;
  calls: number;
  /** Milliseconds our own code took, without the graphics chip. */
  code: number;
  /** One-off work in this frame that could have held it up. */
  notes: string[];
};
export type Where = { place: string; doing: string };
type Drop = Where & {
  at: number;
  ms: number;
  lowest: number;
  longest: number;
  lost: number;
  triangles: number;
  calls: number;
  code: number;
  notes: string[];
};
type Place = { ms: number; frames: number; drops: number; triangles: number };
export type Log = {
  ms: number;
  frames: number;
  /** Milliseconds between frames when all is well on this screen. */
  usual: number;
  drops: Drop[];
  dropped: number;
  /** Too short to see: one or two frames late, and then well again. */
  skips: number;
  places: Record<string, Place>;
  minutes: { ms: number; frames: number }[];
  /** How often each kind of one-off work was done, and was then late. */
  notes: Record<string, { times: number; late: number }>;
};
const KEPT = 20,
  SETTLES = 2000,
  WINDOW = 500,
  ASLEEP = 5000;

export const freshLog = (): Log => ({
  ms: 0,
  frames: 0,
  usual: 0,
  drops: [],
  dropped: 0,
  skips: 0,
  places: {},
  minutes: [],
  notes: {},
});

/** Fills in the log. Give it every frame's start, and then the frame's work. */
export function dropWatch(log: Log, where: () => Where) {
  let last: number | undefined,
    settled = 0,
    drop: Drop | undefined,
    lateAt = 0,
    here: Where = { place: "", doing: "" },
    askedAt = -Infinity,
    recent: number[] = [],
    second: number[] = [],
    done: (Work & { late?: boolean })[] = [];
  function close() {
    if (!drop) return;
    // One late frame that nobody would see is counted and no more.
    if (drop.lost < 3) log.skips++;
    else {
      log.dropped++;
      log.places[drop.place].drops++;
      log.drops.push(drop);
      log.drops.sort((a, b) => b.lost - a.lost);
      log.drops.length = Math.min(log.drops.length, KEPT);
    }
    drop = undefined;
  }
  /** The menu is open, or he is in another app. */
  function rest() {
    close();
    last = undefined;
    settled = 0;
    recent = [];
    second = [];
    done = [];
  }
  function begins(now: number) {
    const gap = last === undefined ? 0 : now - last;
    last = now;
    if (gap > ASLEEP) return rest();
    if (!gap) return;
    // Everything is drawn for the first time when a page opens.
    if (settled < SETTLES) {
      settled += gap;
      return;
    }
    second.push(gap);
    if (second.length === 60) {
      const middle = second.sort((a, b) => a - b)[30];
      log.usual = Math.min(log.usual || Infinity, middle);
      second = [];
    }
    if (now - askedAt > WINDOW) {
      askedAt = now;
      here = where();
    }
    const place = (log.places[here.place] ??= {
        ms: 0,
        frames: 0,
        drops: 0,
        triangles: 0,
      }),
      minute = (log.minutes[Math.floor(log.ms / 60000)] ??= {
        ms: 0,
        frames: 0,
      });
    for (const sum of [log, place, minute]) {
      sum.ms += gap;
      sum.frames++;
    }
    place.triangles = Math.max(place.triangles, done[0]?.triangles ?? 0);
    recent.push(gap);
    let span = recent.reduce((a, b) => a + b, 0);
    while (span - recent[0] >= WINDOW) span -= recent.shift()!;

    // A phone can be held at 30. Nothing is late until its pace is known.
    const usual = log.usual || Infinity;
    if (gap > usual * 1.5) {
      if (!drop) {
        askedAt = now;
        here = where();
        log.places[here.place] ??= { ms: 0, frames: 0, drops: 0, triangles: 0 };
        drop = {
          ...here,
          at: log.ms - gap,
          ms: 0,
          lowest: Infinity,
          longest: 0,
          lost: 0,
          triangles: 0,
          calls: 0,
          code: 0,
          notes: [],
        };
      }
      lateAt = log.ms;
      drop.ms = log.ms - drop.at;
      drop.longest = Math.max(drop.longest, gap);
      drop.lost += Math.round(gap / usual) - 1;
      // The graphics chip runs a frame behind, so the cause may be one older.
      for (const work of done) {
        drop.triangles = Math.max(drop.triangles, work.triangles);
        drop.calls = Math.max(drop.calls, work.calls);
        drop.code = Math.max(drop.code, work.code);
        for (const note of work.notes) {
          if (!drop.notes.includes(note)) drop.notes.push(note);
          if (!work.late) log.notes[note].late++;
        }
        work.late = true;
      }
    }
    if (drop) {
      drop.lowest = Math.min(drop.lowest, (recent.length * 1000) / span);
      if (log.ms - lateAt > WINDOW) close();
    }
  }
  function drew(work: Work) {
    // Only frames that are being timed can be late.
    if (settled < SETTLES) return;
    for (const note of work.notes)
      (log.notes[note] ??= { times: 0, late: 0 }).times++;
    done = [work, ...done.slice(0, 1)];
  }
  return { begins, drew, rest };
}

const clock = (ms: number) => {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
const thousands = (n: number) => Math.round(n / 1000) + "k";
const rate = ({ ms, frames }: { ms: number; frames: number }) =>
  ms ? Math.round((frames * 1000) / ms) : 0;

/** Plain words and numbers, to be read by a person first. */
export function report(log: Log, phone: string[]) {
  const lines = [
    "ODYSSEY · FRAME RATE REPORT",
    ...phone,
    `Recorded ${clock(log.ms)} · average ${rate(log)} FPS · at best ${log.usual ? Math.round(1000 / log.usual) : "?"} FPS`,
    `${log.dropped} drops · ${log.skips} skips too short to see`,
    "",
    "MINUTE BY MINUTE (FPS)",
    log.minutes.map(rate).join(" "),
    "",
    "PLACES",
    ...Object.entries(log.places).map(
      ([name, p]) =>
        `${name}: ${clock(p.ms)}, ${rate(p)} FPS, ${p.drops} drops, up to ${thousands(p.triangles)} triangles`,
    ),
    "",
    "ONE-OFF WORK, AND HOW OFTEN A LATE FRAME FOLLOWED",
    ...Object.entries(log.notes).map(
      ([note, n]) => `${note}: ${n.late} of ${n.times}`,
    ),
    "",
    "WORST DROPS",
    ...log.drops.map((d, i) =>
      [
        `${i + 1}. at ${clock(d.at)}, ${d.place}, ${d.doing}`,
        `   down to ${Math.round(d.lowest)} FPS for ${(d.ms / 1000).toFixed(1)} s, longest frame ${Math.round(d.longest)} ms, ${d.lost} frames lost`,
        `   ${thousands(d.triangles)} triangles, ${d.calls} calls, our code ${d.code.toFixed(1)} ms`,
        `   just before: ${d.notes.join(", ") || "nothing unusual"}`,
      ].join("\n"),
    ),
  ];
  if (!log.drops.length) lines.push("None.");
  return lines.join("\n");
}

type Page = {
  /** Turns recording on and off. */
  toggle: HTMLElement;
  copy: HTMLButtonElement;
  /** Where the report can be read, and copied by hand if need be. */
  text: HTMLTextAreaElement;
  /** The frame rate display, which also counts the drops. */
  display: HTMLElement;
};
/** The recorder as the player meets it, in the pause menu. */
export function dropRecorder(
  { toggle, copy, text, display }: Page,
  key: string,
  where: () => Where,
  phone: () => string[],
) {
  let on = false,
    log: Log | undefined,
    watch: ReturnType<typeof dropWatch> | undefined,
    shown = -1;
  try {
    const kept = JSON.parse(localStorage.getItem(key) ?? "null");
    if (kept) ({ on, log } = kept);
  } catch {
    // Nothing was kept.
  }
  if (on && log) watch = dropWatch(log, where);
  function keep() {
    if (!log) return;
    try {
      localStorage.setItem(key, JSON.stringify({ on, log }));
    } catch {
      // The report still lasts for as long as the page is open.
    }
  }
  function count() {
    if (shown === (on ? log!.dropped : -1)) return;
    shown = on ? log!.dropped : -1;
    if (on) display.dataset.drops = String(shown);
    else delete display.dataset.drops;
  }
  function paint() {
    toggle.setAttribute("aria-pressed", String(on));
    toggle.textContent = "Record frame drops · " + (on ? "On" : "Off");
    copy.hidden = !log;
    copy.textContent = "Copy report";
    text.hidden = true;
    count();
  }
  paint();
  toggle.onclick = () => {
    watch?.rest();
    on = !on;
    // Each recording starts afresh. The last one is kept until then.
    if (on) watch = dropWatch((log = freshLog()), where);
    else watch = undefined;
    paint();
    keep();
  };
  copy.onclick = async () => {
    watch?.rest();
    text.value = report(log!, phone());
    text.hidden = false;
    try {
      await navigator.clipboard.writeText(text.value);
      copy.textContent = "Copied. You can paste it now.";
    } catch {
      text.select();
      copy.textContent = "Select the text below and copy it";
    }
  };
  const leaves = () => {
    watch?.rest();
    keep();
  };
  addEventListener("pagehide", leaves);
  document.addEventListener("visibilitychange", leaves);
  return {
    begins(now: number, paused: boolean) {
      if (!watch) return;
      if (paused || document.hidden) watch.rest();
      else watch.begins(now);
      count();
    },
    drew: (work: () => Work) => watch?.drew(work()),
    /** The menu has opened again. */
    paint,
  };
}

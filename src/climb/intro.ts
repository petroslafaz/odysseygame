import { unfold } from "./words";

// Before a new journey the sun asks whether to begin with sound (issue #86),
// since a browser plays none until it is touched. Then come three lines (issue
// #84). The island is ready behind them and stands still until they are over.

/** How long the last word of a line takes to come into full view. */
const FADE = 0.5;
/** Between one line and the next, once it is all there. */
const GAP = 0.4;
/** How long all of them stay up together at the end. */
const HOLD = 2.5;
/** The sun moves up to make room before the first line. */
const RISE = 1.2;
/** The waves are heard alone for this long, and rise as they are. */
const WAVES = 2.5;

const asked = new URLSearchParams(location.search).get("intro");
/** Whether this visit opens with the intro. The checks have to ask for it. */
export const introduced = (fresh: boolean, checking: boolean) =>
  fresh && (!checking || asked !== null);
/** `?intro=off` leaves the lines out, for comparing how people play with them
 * and without. Both are asked about sound, so that only the words differ. */
export const told = () => asked !== "off";

type Ears = {
  /** He has chosen, with a touch, so sound may begin. */
  choose: (loud: boolean) => void;
  /** How much of the sea to hear, from 0 to 1. */
  sea: (share: number) => void;
};
/** Asks, then begins the lines. Call `tick` with the seconds passed. */
export function introduce(lines: string[], ears: Ears, done: () => void) {
  const boot = document.getElementById("boot")!,
    ask = boot.querySelector<HTMLElement>("#begin")!,
    [loudly, quietly] = ask.querySelectorAll("button"),
    box = boot.querySelector<HTMLElement>("#intro")!,
    skip = boot.querySelector<HTMLButtonElement>("#skip")!;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Nothing behind the sun can be reached or read out yet.
  const behind = [...document.body.children].filter(
    (e): e is HTMLElement => e instanceof HTMLElement && e !== boot,
  );
  for (const e of behind) e.inert = true;
  boot.removeAttribute("aria-label");
  ask.hidden = false;

  let next = 0,
    clock = 0,
    // Seconds since the waves began, if he wants them.
    waves: number | undefined,
    line: ReturnType<typeof unfold> | undefined,
    // When the line now up is all there, or when the first one may begin.
    settled: number | undefined = still ? 0 : RISE - GAP;
  const intro = {
    over: false,
    asking: true,
    tick(dt: number) {
      if (intro.over || intro.asking) return;
      clock += dt;
      if (waves !== undefined) {
        waves += dt;
        ears.sea(Math.min(1, waves / WAVES) ** 2);
      }
      if (settled === undefined) {
        if (line!.at(clock)) settled = clock + (still ? 0 : FADE);
      } else if (clock >= settled + (next < lines.length ? GAP : HOLD)) go();
    },
  };
  function begin(loud: boolean) {
    intro.asking = false;
    ask.hidden = true;
    ears.choose(loud);
    if (loud) {
      waves = 0;
      settled = WAVES - GAP;
    }
    // The sea still goes with him when there is nothing to read.
    if (!lines.length) return end();
    boot.classList.add("telling");
    box.hidden = skip.hidden = false;
    boot.onclick = tap;
  }
  /** The next line, or the beach after the last. */
  function go() {
    if (next >= lines.length) return end();
    const p = document.createElement("p");
    // A new sentence never leaves its first word alone at the end of a row.
    line = unfold(p, lines[next++].replace(/([.!?] \S+) /g, "$1\u00a0"));
    box.append(p);
    clock = 0;
    settled = undefined;
    if (still) line.finish();
    line.at(0);
  }
  function end() {
    if (intro.over) return;
    intro.over = true;
    removeEventListener("keydown", pressed, true);
    boot.onclick = skip.onclick = null;
    for (const e of behind) e.inert = false;
    boot.setAttribute("aria-hidden", "true");
    boot.inert = true;
    done();
  }
  /** As in a conversation: the rest of the line first, then the next one. */
  function tap() {
    if (line && settled === undefined) {
      line.finish();
      settled = clock + (still ? 0 : FADE);
    } else go();
  }
  function pressed(e: KeyboardEvent) {
    if (e.key === "Tab" || e.ctrlKey || e.metaKey || e.altKey) return;
    // The island must not hear any of these.
    e.stopImmediatePropagation();
    if (e.repeat || intro.asking) return;
    if (e.key === "Escape") end();
    else if (
      e.target !== skip &&
      (e.key === " " || e.key === "Enter" || e.key.toLowerCase() === "e")
    ) {
      e.preventDefault();
      tap();
    }
  }
  addEventListener("keydown", pressed, true);
  for (const button of [loudly, quietly])
    button.onclick = (e) => {
      e.stopPropagation();
      begin(button === loudly);
    };
  skip.onclick = (e) => {
    e.stopPropagation();
    end();
  };
  return intro;
}

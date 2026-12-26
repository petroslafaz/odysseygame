import { unfold } from "./words";

// Four lines under the sun before a new journey (issue #84). The island is ready
// behind them and stands still until they are over.

/** How long the last word of a line takes to come into full view. */
const FADE = 0.5;
/** Between one line and the next, once it is all there. */
const GAP = 1;
/** How long all of them stay up together at the end. */
const HOLD = 2.5;
/** The sun moves up to make room before the first line. */
const RISE = 1.2;

/** Whether this visit opens with the intro. `?intro=off` leaves it out, for
 * comparing how people play with it and without. The checks ask for it. */
export function introduced(fresh: boolean, checking: boolean) {
  const asked = new URLSearchParams(location.search).get("intro");
  return fresh && asked !== "off" && (!checking || asked === "on");
}

/** Begins the lines. Call `tick` with the seconds passed, until `over`. */
export function introduce(lines: string[], done: () => void) {
  const boot = document.getElementById("boot")!,
    box = boot.querySelector<HTMLElement>("#intro")!,
    skip = boot.querySelector<HTMLButtonElement>("#skip")!;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Nothing behind the sun can be reached or read out yet.
  const behind = [...document.body.children].filter(
    (e): e is HTMLElement => e instanceof HTMLElement && e !== boot,
  );
  for (const e of behind) e.inert = true;
  boot.removeAttribute("aria-label");
  boot.classList.add("telling");
  box.hidden = skip.hidden = false;

  let next = 0,
    clock = 0,
    line: ReturnType<typeof unfold> | undefined,
    // When the line now up is all there, or when the first one may begin.
    settled: number | undefined = still ? 0 : RISE - GAP;
  const intro = {
    over: false,
    tick(dt: number) {
      if (intro.over) return;
      clock += dt;
      if (settled === undefined) {
        if (line!.at(clock)) settled = clock + (still ? 0 : FADE);
      } else if (clock >= settled + (next < lines.length ? GAP : HOLD)) go();
    },
  };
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
    if (e.repeat) return;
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
  boot.onclick = tap;
  skip.onclick = (e) => {
    e.stopPropagation();
    end();
  };
  return intro;
}

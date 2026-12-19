import { Story } from "inkjs";
import script from "../../narrative/homecoming.json" with { type: "json" };
import type { Line } from "./story.ts";

// Ink writes the words and the farm rules for the beach, the farm and (as the
// migration lands) Telemachus: narrative/homecoming.ink. The game owns the
// world and the clock. Each call resets one shared story, copies the game's
// state into Ink variables, runs a scene or a function, and copies back what
// the farm rules changed. No Ink cursor is ever kept, so saves cannot go stale.
export type Entry = { id: string; text: string };
// Attach editorial IDs without adding draft data to the simulation or saves.
export const entries = new WeakMap<Line, Entry>();

// A chapter, a Farm or a bare test object may be passed. Only the fields it has are copied.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Live = Record<string, any>;
// Fields Ink reads and writes. Add one here and to the VAR list in homecoming.ink.
const FIELDS = [
  "turn",
  "foundWell",
  "privateClaim",
  "rushed",
  "guise",
  "welcomeAs",
  "suppliedArrival",
  "metAthena",
  "giftsHidden",
  "rope",
  "helped",
  "observed",
  "asked",
  "weaving",
  "pressed",
  "heard",
  "tale",
  "claim",
  "suspicion",
  "word",
  "helpedSon",
  "waiting",
  "met",
  "result",
  "called",
  "earlyRoad",
];
// Ink has no undefined or null, so an empty string stands for both.
const EMPTY: Record<string, undefined | null> = {
  guise: undefined,
  welcomeAs: undefined,
  result: null,
};

const story = new Story(script);

function load(c: Live, stage: string) {
  story.ResetState();
  const vars = story.variablesState; // ResetState replaces it
  vars.$("in_game", true);
  vars.$("stage", stage);
  for (const k of FIELDS) if (k in c) vars.$(k, c[k] ?? "");
}
// Copy what Ink changed back into the game's object.
function store(c: Live) {
  const vars = story.variablesState;
  for (const k of FIELDS) {
    if (!(k in c)) continue;
    const v = vars.$(k);
    c[k] = v === "" && k in EMPTY ? EMPTY[k] : v;
  }
}
const key = (c: Live, stage: string) =>
  stage + "|" + FIELDS.map((k) => c[k]).join("|");

const answers = new Map<string, unknown>();
/** Ask an Ink function that changes nothing. The answer is remembered per state. */
export function ask<T>(c: Live, fn: string, ...args: (string | boolean | number)[]): T {
  const id = fn + "(" + args.join(",") + ")" + key(c, "");
  if (!answers.has(id)) {
    if (answers.size > 20000) answers.clear();
    load(c, "");
    answers.set(id, story.EvaluateFunction(fn, args, false));
  }
  return answers.get(id) as T;
}
/** Run an Ink function that changes the farm. Its changes are copied into c. */
export function act<T>(c: Live, fn: string, ...args: (string | boolean | number)[]): T {
  load(c, "");
  const out = story.EvaluateFunction(fn, args, false) as T;
  store(c);
  return out;
}

export type Scene = { title: string; lines: Line[]; choices?: [string, string] };
const cache = new Map<string, Scene>();

/** The title, lines and choices Ink gives for one stage in the chapter's state. */
export function scene(c: Live, stage: string): Scene {
  const id = key(c, stage);
  let found = cache.get(id);
  if (!found) {
    load(c, stage);
    const title = story.EvaluateFunction("title", [], false) as string;
    const first = story.EvaluateFunction("choice1", [], false) as string;
    const second = story.EvaluateFunction("choice2", [], false) as string;
    load(c, stage);
    story.ChoosePathString("scene");
    const lines: Line[] = [];
    const ids: (Entry | undefined)[] = [];
    while (story.canContinue) {
      const words = story.Continue()?.trim();
      if (!words) continue;
      const tags = story.currentTags ?? [];
      const tag = (name: string) =>
        tags.find((t) => t.startsWith(name + ":"))?.slice(name.length + 1);
      const eid = tag("id");
      const entry = eid ? { id: eid, text: words } : undefined;
      if (tags.includes("guidance")) {
        lines.at(-1)![3] = words;
        continue;
      }
      const spoken = tag("speaker");
      const thought = tag("thought");
      if (thought) lines.push([thought, words, "thought"]);
      else if (spoken) lines.push([spoken, words]);
      else throw Error(`homecoming.ink: no speaker on "${words}" (${stage})`);
      ids.push(entry);
    }
    found = {
      title,
      lines,
      choices: first ? [first, second] : undefined,
    };
    lines.forEach((l, i) => ids[i] && entries.set(l, ids[i]!));
    cache.set(id, found);
  }
  // Callers may keep or change what they get, so hand out copies.
  const lines = found.lines.map((l) => [...l] as Line);
  lines.forEach((l, i) => {
    const e = entries.get(found!.lines[i]);
    if (e) entries.set(l, e);
  });
  return {
    title: found.title,
    lines,
    choices: found.choices && ([...found.choices] as [string, string]),
  };
}

/** What the journal says when the player climbs before the beach is done. */
export function climbNote(c: Live) {
  load(c, "");
  return story.EvaluateFunction("climb_note", [], false) as string;
}

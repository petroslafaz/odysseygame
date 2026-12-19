import { Story } from "inkjs";
import script from "../../narrative/homecoming.json" with { type: "json" };
import type { Line } from "./story.ts";

// The part of the chapter Ink reads. Kept narrow so story.ts can pass its own state.
export type Seen = {
  guise?: string;
  called: boolean;
  welcomeAs?: string;
  suppliedArrival: boolean;
  giftsHidden: boolean;
};

// Ink writes the words of the beach, and in later steps the farm and
// Telemachus (narrative/homecoming.ink). The game owns the world and the
// clock. Each call resets one shared story, copies the game's state into Ink
// variables, runs a scene and copies nothing back, so no Ink cursor can go
// stale in a save. To add state Ink must see, add it to `load` and to the VAR
// list at the top of homecoming.ink.
export type Entry = { id: string; text: string };
// Attach editorial IDs without adding draft data to the simulation or saves.
export const entries = new WeakMap<Line, Entry>();

const story = new Story(script);

function load(c: Seen, stage: string) {
  story.ResetState();
  const vars = story.variablesState; // ResetState replaces it
  vars.$("in_game", true);
  vars.$("stage", stage);
  vars.$("guise", c.guise ?? "");
  vars.$("called", c.called);
  vars.$("welcomeAs", c.welcomeAs ?? "");
  vars.$("suppliedArrival", c.suppliedArrival);
  vars.$("giftsHidden", c.giftsHidden);
}

export type Scene = { title: string; lines: Line[]; choices?: [string, string] };
const cache = new Map<string, Scene>();

/** The title, lines and choices Ink gives for one stage in the chapter's state. */
export function scene(c: Seen, stage: string): Scene {
  const key = [
    stage,
    c.guise,
    c.called,
    c.welcomeAs,
    c.suppliedArrival,
    c.giftsHidden,
  ].join("|");
  let found = cache.get(key);
  if (!found) {
    load(c, stage);
    const title = story.EvaluateFunction("title", [], false) as string;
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
      const id = tag("id");
      const entry = id ? { id, text: words } : undefined;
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
    const options = story.currentChoices.map((o) => o.text);
    found = {
      title,
      lines,
      choices: options.length ? (options as [string, string]) : undefined,
    };
    lines.forEach((l, i) => ids[i] && entries.set(l, ids[i]!));
    cache.set(key, found);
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
export function climbNote(c: Seen) {
  load(c, "");
  return story.EvaluateFunction("climb_note", [], false) as string;
}

import { ask, act } from "./script.ts";
import type { Farm } from "./farm.ts";

// Ink (narrative/homecoming.ink) decides what the farmhand heard and what his
// silence or his news means. The game owns the world: who stands within
// earshot, where the watcher walks. These are thin calls kept for the tests.

/** Odysseus said his name. True when the farmhand was close enough to hear. */
export function nameSpoken(c: Farm, inEarshot: () => boolean) {
  return act<boolean>(c, "name_spoken", inEarshot());
}
/** An action ended. Returns what to add to its result, or an empty string. */
export function actionDone(c: Farm) {
  return act<string>(c, "action_done");
}
/** The player took the road to town before the reunion. */
export function roadTaken(c: Farm) {
  act(c, "road_taken");
}
/** The journal line under "Word in town". */
export function townNote(c: Farm) {
  return ask<string>(c, "town_note");
}

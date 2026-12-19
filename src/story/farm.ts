import { ask, act } from "./script.ts";
import { townNote } from "./rumour.ts";
export type Action =
  | "shepherd"
  | "pen"
  | "grove"
  | "farmer"
  | "hearth"
  | "shoreline"
  | "rest"
  | "rope"
  | "well";
export type Outcome = "secret" | "household" | "uneasy" | "rumour" | "missed";
export const endings: Record<Outcome, [string, string]> = {
  secret: [
    "The secret reunion",
    "Your son goes ahead. Eumaeus will escort a stranger through the palace gates. Only Telemachus knows your face.",
  ],
  household: [
    "A trusted household",
    "Eumaeus and Telemachus both know you. The swineherd will admit you through the servants’ entrance and keep watch.",
  ],
  uneasy: [
    "An uneasy alliance",
    "Your son believes you but refuses to bring the household into your plans. You must approach the palace without his escort.",
  ],
  rumour: [
    "A dangerous rumour",
    "A farmhand carried your name to town. The suitors are watching the main gate. Your son must find another way in for you.",
  ],
  missed: [
    "A missed reunion",
    "Telemachus left for town without recognising you. You must find another chance to speak to him in private.",
  ],
};
export function farmState() {
  return {
    turn: 0,
    foundWell: false,
    privateClaim: false,
    rushed: false,
    // Old experiments have no guise. In The Stranger appearance is independent of trust.
    guise: undefined as "bare" | "masked" | "late" | undefined,
    // A later transformation never changes who sat down to share bread.
    welcomeAs: undefined as "pending" | "bare" | "masked" | undefined,
    suppliedArrival: false,
    metAthena: false,
    giftsHidden: false,
    rope: false,
    helped: false,
    observed: false,
    asked: false,
    weaving: false,
    pressed: false,
    heard: false,
    tale: false,
    claim: "none" as "none" | "doubted" | "known",
    suspicion: 0,
    word: "quiet" as "quiet" | "overheard" | "stopped" | "spread",
    helpedSon: false,
    waiting: false,
    met: false,
    log: [] as string[],
    result: null as Outcome | null,
  };
}
export type Farm = ReturnType<typeof farmState>;
export const watch = (c: Farm) =>
  ["Afternoon", "Late afternoon", "Dusk", "Nightfall"][c.turn];
// The rules of the farm are written in narrative/homecoming.ink. These ask Ink.
export const listening = (c: Farm) => ask<boolean>(c, "listening");
export const trusted = (c: Farm) => ask<boolean>(c, "trusted");
export const wary = (c: Farm) => ask<boolean>(c, "wary");
export const proof = (c: Farm, byWell = false) =>
  ask<boolean>(c, "proof", byWell);
// The bend in the path puts the well beyond the farmhand’s hearing.
// Discovery persists, but only a conversation here gets privacy.
export const wellSide = { x: 11.32, z: 2.87 };
export const wellGuest = { x: 12.87, z: 2.63 };
export const besideWell = (p: { x: number; z: number }) =>
  p.z > 1.25 && Math.hypot(p.x - wellSide.x, p.z - wellSide.z) < 2.24;
export function discoverWell(c: Farm) {
  if (c.foundWell || c.turn >= 3) return false;
  c.foundWell = true;
  c.log.push(ask<string>(c, "well_found"));
  return true;
}
export const confidant = (c: Farm) => ask<boolean>(c, "confidant");

// Athena can change a face for free, but Eumaeus remembers the welcome.
export function yardOpening(c: Farm) {
  if (!ask<boolean>(c, "opening")) return;
  return {
    entry: {
      id: ask<string>(c, "opening_id"),
      text: ask<string>(c, "opening_prompt"),
    },
    prompt: ask<string>(c, "opening_prompt"),
    tale: { label: ask<string>(c, "yes", "farmer") },
    reveal: { label: ask<string>(c, "no", "farmer") },
  };
}

export type Opportunity = {
  id: Action;
  name: string;
  hint: string;
  prompt: string;
  yes: string;
  no: string;
  second?: boolean;
};
export function options(c: Farm): Opportunity[] {
  return ask<string>(c, "menu")
    .split(",")
    .filter(Boolean)
    .map((id) => ({
      id: id as Action,
      name: ask<string>(c, "label", id),
      hint: ask<string>(c, "hint", id),
      prompt: ask<string>(c, "prompt", id),
      yes: ask<string>(c, "yes", id),
      no: ask<string>(c, "no", id),
      second: ask<boolean>(c, "second", id),
    }));
}
/** Do one opportunity. Ink changes the farm and returns the words, or nothing if it cannot be done. */
export function resolve(c: Farm, id: Action, second: boolean): string | null {
  const text = act<string>(c, "resolve", id, !!second);
  if (!text) return null;
  c.log.push(text);
  return text;
}
export const confidence = (c: Farm) => ask<boolean>(c, "confidence");
export const ending = (c: Farm) => ask<Outcome>(c, "ending");
export function impressions(c: Farm) {
  const farmer = confidant(c)
    ? "He knows your name and has pledged his help."
    : c.suspicion > 0
      ? "He’s wary of you and protective of the prince."
      : c.claim === "doubted"
        ? "He doubts your claim but won’t turn you away."
        : trusted(c)
          ? "He trusts you as a guest. Your name is still safe."
          : "He offers shelter to a stranger. His confidence must be earned.";
  const son = c.waiting
    ? "He left without learning who you are."
    : c.met
      ? ending(c) === "uneasy"
        ? "He knows you but doubts your judgement."
        : "He knows you and will help."
      : wary(c)
        ? "Eumaeus fears for his safety. Expect a wary welcome."
        : c.guise === "bare"
          ? "He was a baby when you left. Will he know you?"
          : "He hasn’t seen through your disguise.";
  const town = townNote(c);
  return [
    ["Eumaeus", farmer],
    ["Telemachus", son],
    ["Word in town", town],
  ];
}

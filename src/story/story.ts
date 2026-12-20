import { ask, scene, climbNote, type Scene } from "./script.ts";
import { roadTaken } from "./rumour.ts";
import type { Contest, Place21 } from "./contest.ts";
import type { Morning, Place20 } from "./morning.ts";
import type { Audience, Place19 } from "./audience.ts";
import type { Palace, Station } from "./palace.ts";
import type { Village, Place } from "./village.ts";
import {
  farmState,
  confidence,
  ending,
  type Farm,
} from "./farm.ts";
export type Line = [
  speaker: string,
  words: string,
  delivery?: "thought",
  guidance?: string,
];
export const thought = (words: string, guidance?: string): Line => [
  "Odysseus",
  words,
  "thought",
  guidance,
];
export type Target =
  | Place
  | Station
  | Place21
  | Place20
  | Place19
  | "shepherd"
  | "goddess"
  | "gifts"
  | "stairs"
  | "farmer"
  | "pen"
  | "house"
  | "sea"
  | "son"
  | "visitor"
  | "well"
  | "grove"
  | "hearth"
  | "shoreline"
  | "rest"
  | "rope";
export type Episode = {
  title: string;
  target: Target;
  book: number;
  lines: Line[];
  choices?: [string, string];
  automatic?: boolean;
  delay?: number;
};
export type Chapter = Farm & {
  stage: Stage;
  called: boolean;
  village?: Village;
  palace?: Palace;
  audience?: Audience;
  morning?: Morning;
  contest?: Contest;
  earlyRoad?: boolean;
  savedAtWell?: boolean;
};
export function freshChapter(stranger = false, face = false): Chapter {
  return {
    ...farmState(),
    guise: stranger ? "bare" : undefined,
    welcomeAs: face ? "pending" : undefined,
    stage: "shore",
    called: false,
  };
}
// Matched visits supply an identical past except for Athena’s disguise.
export function welcomeStart(guise: "bare" | "masked"): Chapter {
  const c = freshChapter(true, true);
  c.suppliedArrival = c.giftsHidden = c.metAthena = true;
  c.guise = guise;
  c.rushed = guise === "bare";
  c.stage = "dogs";
  advance(c, false);
  return c;
}
export function scenes(c: Chapter) {
  // Only the stage being played asks Ink. The rest are never read.
  const ink = (stage: string): Scene =>
    stage === c.stage ? scene(c, stage) : { title: "", lines: [] };
  return {
    shore: { book: 13, target: "shepherd", ...ink("shore") },
    smile: {
      book: 13,
      target: "goddess",
      automatic: true,
      ...ink("smile"),
    },
    gifts: { book: 13, target: "gifts", ...ink("gifts") },
    disguise: { book: 13, target: "goddess", ...ink("disguise") },
    beggar: {
      book: 13,
      target: "goddess",
      automatic: true,
      delay: 0.65,
      ...ink("beggar"),
    },
    dogs: { book: 14, target: "stairs", delay: 0.85, ...ink("dogs") },
    rescue: {
      book: 14,
      target: "farmer",
      automatic: true,
      delay: 0.95,
      ...ink("rescue"),
    },
    farm: { book: 14, target: "farmer", ...ink("farm") },
    cloak: { book: 14, target: "house", ...ink("cloak") },
    voyage: {
      book: 15,
      target: "sea",
      automatic: true,
      delay: 2.45,
      ...ink("voyage"),
    },
    welcome: {
      book: 16,
      target: "son",
      automatic: true,
      delay: 1.7,
      ...ink("welcome"),
    },
    message: { book: 16, target: "son", ...ink("message") },
    bond: { book: 16, target: "son", automatic: true, ...ink("bond") },
    visit: { book: 16, target: "visitor", ...ink("visit") },
    missed: {
      book: 16,
      target: "son",
      automatic: true,
      delay: 1.25,
      ...ink("missed"),
    },
    reveal: { book: 16, target: "son", ...ink("reveal") },
    embrace: {
      book: 16,
      target: "son",
      automatic: true,
      delay: 0.9,
      ...ink("embrace"),
    },
    return: {
      book: 16,
      target: "farmer",
      automatic: true,
      delay: 1.95,
      ...ink("return"),
    },
    end: { book: 17, target: "house", ...ink("end") },
  } satisfies Record<string, Episode>;
}
export type Stage = keyof ReturnType<typeof scenes>;
export const episode = (c: Chapter): Episode => scenes(c)[c.stage];
const next: Record<
  Exclude<
    Stage,
    "dogs" | "farm" | "message" | "visit" | "end" | "return" | "missed"
  >,
  Stage
> = {
  shore: "smile",
  smile: "gifts",
  gifts: "disguise",
  disguise: "beggar",
  beggar: "dogs",
  rescue: "farm",
  cloak: "voyage",
  voyage: "welcome",
  welcome: "message",
  bond: "visit",
  reveal: "embrace",
  embrace: "return",
};
export function advance(c: Chapter, second?: boolean) {
  if (episode(c).choices && second === undefined) return;
  if (c.stage === "smile") c.metAthena = true;
  if (c.stage === "gifts") c.giftsHidden = true;
  if (c.stage === "disguise" && c.guise) c.guise = "masked";
  switch (c.stage) {
    case "dogs":
      c.called = !!second;
      if (c.welcomeAs === "pending")
        c.welcomeAs = c.guise === "bare" ? "bare" : "masked";
      c.stage = "rescue";
      break;
    case "rescue":
      if (c.welcomeAs) c.log.push(ask<string>(c, "bread_note"));
      c.stage = "farm";
      break;
    case "farm":
      if (c.turn >= 3) c.stage = "cloak";
      break;
    case "message":
      c.helpedSon = confidence(c) && !second;
      c.stage = c.helpedSon ? "bond" : "visit";
      break;
    case "visit":
      c.waiting = !!second || (c.suspicion >= 2 && !c.helpedSon);
      c.stage = c.waiting ? "missed" : "reveal";
      break;
    case "return":
    case "missed":
      c.result = ending(c);
      c.stage = "end";
      break;
    case "end":
      break;
    default:
      if (c.stage === "reveal") c.met = true;
      c.stage = next[c.stage];
  }
}
export function climbAhead(c: Chapter) {
  // Before Athena names the island, the mist hides the way up: nothing to climb.
  if (c.stage !== "gifts" && !(c.guise && c.stage === "disguise")) return;
  c.stage = "dogs";
  c.rushed = true;
  // Athena never disguises you unasked. Climbing early is climbing as you are.
  c.guise ??= "bare";
  if (!c.giftsHidden) c.suspicion++;
  c.log.push(climbNote(c));
}
export function takeRoad(c: Chapter) {
  if (!["farm", "cloak", "message", "visit"].includes(c.stage)) return;
  c.stage = "end";
  c.earlyRoad = c.waiting = true;
  roadTaken(c);
  c.result = "missed";
  c.log.push(ask<string>(c, "road_note"));
}
export function account(c: Chapter) {
  return [0, 1, 2, 3]
    .slice(0, episode(c).book - 13)
    .map((i) => ({
      title: ask<string>(c, "account_title", i),
      homer: ask<string>(c, "account_homer", i),
      adaptation: ask<string>(c, "account_adaptation", i),
      journey: ask<string>(c, "account_journey", i),
      alternate: ask<boolean>(c, "account_alternate", i),
    }));
}

import { scene, climbNote, type Scene } from "./script.ts";
import { roadTaken } from "./rumour.ts";
import type { Contest, Place21 } from "./contest.ts";
import type { Morning, Place20 } from "./morning.ts";
import type { Audience, Place19 } from "./audience.ts";
import type { Palace, Station } from "./palace.ts";
import type { Village, Place } from "./village.ts";
import {
  farmState,
  confidant,
  wary,
  confidence,
  ending,
  endings,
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
const od = "Odysseus",
  eu = "Eumaeus",
  te = "Telemachus",
  at = "Athena";
export function scenes(c: Chapter) {
  const bare = c.guise === "bare";
  const both = c.welcomeAs && c.heard && c.weaving;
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
    farm: { book: 14, title: "Explore the farm", target: "farmer", lines: [] },
    cloak: {
      book: 14,
      title: "Seek shelter at the hut",
      target: "house",
      lines: [
        [
          od,
          "One cold night outside Troy I had no cloak. Odysseus sent a man off on an errand so I could use the cloak he left behind.",
        ],
        [eu, "A clever way to ask. Here, take my spare cloak for the night."],
      ],
    },
    voyage: {
      book: 15,
      title: "The crossing",
      target: "sea",
      automatic: true,
      delay: 2.45,
      lines: [
        [
          "At sea",
          "In Sparta, Athena warned Telemachus of the suitors’ ambush. His ship slips past them in the night.",
        ],
        [
          te,
          "Put me ashore here at first light. Take the ship on to town. I’ll go to the swineherd.",
        ],
      ],
    },
    welcome: {
      book: 16,
      title: "Footsteps at dawn",
      target: "son",
      automatic: true,
      delay: 1.7,
      lines: [
        [
          od,
          "Listen. Footsteps, yet not a bark. Look at their tails! A friend is coming.",
        ],
        [eu, "Telemachus! My sweet boy, you’re alive. Let me look at you."],
      ],
    },
    message: {
      book: 16,
      title: "Join Telemachus",
      target: "son",
      lines: [
        [
          te,
          wary(c)
            ? "Stay there, stranger. What do you want with me?"
            : "Stay seated, stranger. We’ll find room.",
        ],
        [
          eu,
          confidant(c)
            ? "A friend of our house, my boy. You can trust him."
            : c.word === "spread"
              ? "The farmhand’s taken this man’s claim to town. The suitors will hear."
              : c.suspicion > 0
                ? "Be careful, my boy. I don’t trust his questions."
                : c.helped
                  ? "He mended my gate without asking for a thing."
                  : "A guest under my roof. I leave him in your care.",
        ],
        [te, "Go quickly, Eumaeus. Tell my mother I’m safe. Tell her alone."],
      ],
      choices: confidence(c)
        ? [
            both
              ? "Tell of loom and ambush"
              : c.heard
                ? "Warn of the ambush"
                : "Speak of the loom",
            "Say nothing",
          ]
        : undefined,
    },
    bond: {
      book: 16,
      title: "A confidence",
      target: "son",
      automatic: true,
      lines: [
        [
          od,
          both
            ? "Your mother undid the weaving to protect you. Now the suitors have a ship watching for you."
            : c.heard
              ? "Those men at sea will be coming back. Don’t let them catch you on the road."
              : "Your mother undid the web at night. She’s been protecting your place here.",
        ],
        [te, "You’ve been listening. Perhaps I was too quick to judge you."],
      ],
    },
    visit: {
      book: 16,
      title: "Follow the dogs’ gaze",
      target: "visitor",
      lines: [
        [
          at,
          "Your son can’t see me. But the dogs can. See how they shrink away?",
        ],
        [
          at,
          c.suspicion >= 2 && !c.helpedSon
            ? "He won’t stay alone with you. You gave him too many reasons for doubt. He’s leaving for town."
            : bare
              ? "He was a baby when you left. Tell him who you are now, or let him go."
              : wary(c) && !c.helpedSon
                ? "Your son is wary. Show him your face now or he’ll leave without you."
                : "It’s time. Let him see his father. If you wait, he’ll leave for town.",
        ],
      ],
      choices:
        c.suspicion >= 2 && !c.helpedSon
          ? undefined
          : [
              bare ? "Tell him my name" : "Show my face",
              bare ? "Say nothing" : "Stay hidden",
            ],
    },
    missed: {
      book: 16,
      title: "A missed reunion",
      target: "son",
      automatic: true,
      delay: 1.25,
      lines: [
        [te, "Tell Eumaeus I’ve gone ahead."],
        bare
          ? [
              od,
              "I watched him go. Athena, give me a beggar’s face. I’ll find my son in the palace.",
            ]
          : thought(
              "I watched him go. Now I’ll have to find my son in a palace full of enemies.",
            ),
      ],
    },
    reveal: {
      book: 16,
      title: "Return to your son",
      target: "son",
      lines: bare
        ? [
            [te, "Why do you look at me like that?"],
            [od, "You were small enough to carry in one arm. I’m your father."],
            [
              te,
              "Strangers have promised his return all my life. How can I believe you?",
            ],
            [
              od,
              "Look at me, Telemachus. You have my eyes. Your mother always said so.",
            ],
          ]
        : [
            [
              te,
              wary(c) && !c.helpedSon
                ? "Eumaeus warned me about you. An old man one moment, a god the next!"
                : "Your clothes, your face … you must be a god!",
            ],
            [od, "No god. I’m your father, the man you grieve for."],
            [
              te,
              "No mortal could change like this. Some spirit is playing with me.",
            ],
            [
              od,
              "Athena made me old and made me young again. After twenty years, my son, I’m home.",
            ],
          ],
    },
    embrace: {
      book: 16,
      title: "Father and son",
      target: "son",
      automatic: true,
      delay: 0.9,
      lines: [
        [
          "The farm",
          "They hold each other and weep. For a long time neither can speak.",
        ],
        [
          te,
          "There are more than a hundred of them. How can the two of us stand against so many?",
        ],
        [
          od,
          "Athena and Zeus stand with us. Go on to the palace tomorrow. I’ll come later, as a beggar.",
        ],
        [
          te,
          ending(c) === "household"
            ? "Eumaeus can let you in by the servants’ door. The three of us will keep the secret."
            : ending(c) === "rumour"
              ? "Your name’s already on the road to town. They’ll watch the gate. I’ll look for another way in."
              : ending(c) === "uneasy"
                ? "Father, you risked too much. I won’t bring the servants into this. You’ll have to enter alone."
                : "Even Mother must wait. We’ll keep this between us.",
        ],
      ],
    },
    return: {
      book: 16,
      title: bare ? "A beggar’s face" : "The disguise returns",
      target: "farmer",
      automatic: true,
      delay: 1.95,
      lines: [
        [
          "Dusk",
          bare
            ? "Before Eumaeus returns, Athena gives you a beggar’s face for the road to town."
            : "Athena makes you old again before Eumaeus returns.",
        ],
        [
          eu,
          "The queen knows you’re safe. I saw another ship coming in. The suitors are back.",
        ],
        [
          te,
          ending(c) === "household"
            ? "Watch the servants’ door for us tomorrow, old friend."
            : ending(c) === "rumour"
              ? "Keep him clear of the main gate. Word travels fast."
              : ending(c) === "uneasy"
                ? "I’ll go ahead. Let the stranger find his own way."
                : "Tomorrow, bring our guest to town. I’ll go ahead.",
        ],
      ],
    },
    end: {
      book: 17,
      title: c.result ? endings[c.result][0] : "Journal",
      target: "house",
      lines: [],
    },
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
      if (c.welcomeAs)
        c.log.push(
          c.welcomeAs === "bare"
            ? "Over bread, Eumaeus almost called me by another name."
            : "Eumaeus still sets a place for his absent master.",
        );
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
  if (
    c.stage !== "shore" &&
    c.stage !== "gifts" &&
    !(c.guise && c.stage === "disguise")
  )
    return;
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
  c.log.push(
    "You chose the road before the reunion. The weaver in town might help you reach your son.",
  );
}
export function account(c: Chapter) {
  const books = [
    [
      "13 · The mist lifts",
      "Athena appears as a young shepherd. Odysseus invents a Cretan past. They hide his gifts in the cave of the Nymphs before she disguises him.",
      c.guise && c.rushed
        ? "The game lets you climb in your own face and seek Athena’s help later. The farmhand is invented."
        : "The game compresses the coastline. Athena’s owl is a visual clue. All dialogue is newly written.",
      c.suppliedArrival
        ? "Story so far · The gifts were hidden. " +
          (c.welcomeAs === "bare"
            ? "Odysseus reached the farm in his own face."
            : "Athena disguised Odysseus before the climb.") +
          (c.guise === "late" ? " You returned for a disguise." : "")
        : c.guise && c.rushed
          ? "You climbed without a disguise. " +
            (c.guise === "late" ? "You went back to Athena for one. " : "") +
            (c.giftsHidden
              ? "The gifts are safe."
              : "You left the gifts in sight.")
          : c.rushed
            ? "You climbed straight to the farm. Athena disguised you on the steps. " +
              (c.rope
                ? "You hid the gifts later."
                : "Your gifts remained on the shore.")
            : "You hid the gifts and took the disguise, as in Homer.",
    ],
    [
      "14 · The swineherd",
      "Odysseus sits down and drops his stick. Eumaeus drives off four dogs, feeds him and hears a long Cretan tale. He lends him a cloak.",
      c.welcomeAs
        ? "The empty stool and the early chance to prove your name are inventions. In Homer, Eumaeus sees the scar in Book 21."
        : "The well meeting, farm tasks, farmhand, lookout and deadline are inventions. Argos appears at the palace in Book 17.",
      (c.suppliedArrival
        ? "Story so far · Eumaeus drove off the dogs. "
        : c.called
          ? "You called for help instead of crouching. "
          : c.rushed && c.guise
            ? "You crouched without a staff. "
            : "You dropped the staff. ") +
        (c.claim !== "none"
          ? (c.welcomeAs && c.word !== "quiet" && c.privateClaim
              ? "You gave your name in the yard, then proved it by the well. "
              : c.privateClaim
                ? "Only Eumaeus heard your claim at the well. "
                : "You spoke your name early. ") +
            "In Homer, Eumaeus recognises the scar in Book 21."
          : c.tale
            ? "You told the Cretan story."
            : "You kept your name secret without the Cretan story."),
    ],
    [
      "15 · The crossing",
      "Athena warns Telemachus in Sparta. He avoids the ambush, lands away from town and sends his ship ahead.",
      "We reuse Phorcys Bay to show a landing elsewhere on Ithaca. The game skips his companions’ stories and the prophet Theoclymenus.",
      c.earlyRoad
        ? "You took the road alone. Your son made his own way to town."
        : "Your son came home under Athena’s guidance. He needed no signal from shore.",
    ],
    [
      "16 · Father and son",
      "The dogs welcome Telemachus. He sends Eumaeus to Penelope. Only Odysseus and the dogs see Athena. Father and son reunite and plan in secret.",
      "The farmyard stands in for the hut and its surroundings. The conversation and the suitors’ return are condensed.",
      c.earlyRoad
        ? "You left without telling Telemachus who you are. He still thinks his father is missing."
        : c.result
          ? endings[c.result][1]
          : "",
    ],
  ];
  return books
    .slice(0, episode(c).book - 13)
    .map(([title, homer, adaptation, journey], i) => ({
      title,
      homer,
      adaptation,
      journey,
      alternate:
        !!((i === 0 && c.rushed) || (c.earlyRoad && i >= 1)) ||
        (i === 1 && (c.called || c.claim !== "none" || !c.tale)) ||
        (i === 3 && (c.result !== "secret" || c.helpedSon)),
    }));
}

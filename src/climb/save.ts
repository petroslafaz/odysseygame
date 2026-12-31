import type { Mark } from "./book";
import {
  ASKS,
  FACTS,
  livedThrough,
  type Facts,
  type SceneName,
} from "./journey.ts";

// What is kept of the journey, on this phone only: what a save holds, how a
// scene that was cut off is kept, and how older saves are mended. It knows
// nothing of the island or the page. main.ts tells it how things stand, and
// decides when to save.

/** All that a save keeps of the journey as it stands. */
export type Kept = {
  facts: Facts;
  x: number;
  z: number;
  driven: number;
  /** The scenes he has lived through, in order. */
  lived: SceneName[];
  /** The gold is in the cave, and he has not come out yet. */
  stowed: boolean;
  /** Where he walked out on the hall. */
  hallLeft: number;
  /** What he has answered in a scene that was cut off. */
  answered?: { scene: SceneName; words: string[] };
};
/** What is kept as it is now, even while a scene is playing. */
type Lasting = {
  /** He has seen the last card. */
  finished: boolean;
  /** Whom he has been told the names of, and who they are. */
  named: string[];
};
/** What the page finds when it opens. */
export type Opened = Omit<Kept, "x" | "z"> &
  Lasting & {
    /** Nothing was kept, so this is the start of a journey. */
    fresh: boolean;
    /** Where he was, if he has been anywhere. */
    at: { x: number; z: number } | undefined;
    /** Moments to go back to. */
    marks: Mark[];
  };

/** Saves made before a scene was kept whole can hold half of one. */
function mend({ facts, lived }: Opened, old: Partial<Facts>) {
  // His son was leaving, and nothing came of it.
  if (facts.son === "gone" && !facts.ended && !facts.early) {
    facts.ended = "missed";
    facts.aged ||= !facts.disguised;
  }
  // Melanthius was still speaking.
  if (facts.met_goatherd && !facts.bore && !facts.at_town)
    facts.met_goatherd = false;
  // The journal used to guess that he had met the farmhand.
  if (old.met_farmhand === undefined)
    facts.met_farmhand = lived.includes("farmhand");
  // The man with the boar used to say nothing until he was asked, further up.
  if (old.hailed === undefined && facts.met_herdsman)
    facts.hailed = facts.disguised ? "beggar" : "lord";
  // She used to be there when he woke.
  if (old.counted === undefined) facts.counted = facts.revealed;
  // Athena used to speak of the gold as the mist lifted.
  if (old.gold_told === undefined) facts.gold_told = facts.revealed;
}

/** His answers in the scene that was cut off, if they can be read. If not, only
 * they are lost: the scene waits for him from its start. */
function answersIn(kept: unknown): Kept["answered"] {
  const { scene, words } = (kept ?? {}) as { scene?: unknown; words?: unknown },
    asks = ASKS.find((name) => name === scene);
  if (
    asks &&
    Array.isArray(words) &&
    words.every((said) => typeof said === "string")
  )
    return { scene: asks, words };
}

/** The journey kept in this slot, or a new one. `usual` is where his own is. */
export function openJourney(usual: string, slot: string): Opened {
  const journey: Opened = {
    fresh: true,
    facts: { ...FACTS },
    at: undefined,
    driven: 0,
    lived: [],
    stowed: false,
    hallLeft: 0,
    finished: false,
    named: [],
    marks: [],
  };
  try {
    // The climb had an address of its own until it became the main game. A
    // journey begun there goes on here.
    const before = usual + "climb/",
      begun = localStorage.getItem(before);
    if (begun) {
      if (!localStorage.getItem(usual)) localStorage.setItem(usual, begun);
      localStorage.removeItem(before);
    }
    const kept = JSON.parse(localStorage.getItem(slot) ?? "null");
    if (!kept) return journey;
    journey.fresh = false;
    // A fact the game no longer keeps is dropped, or the story would refuse it.
    const facts = (journey.facts = {
      ...FACTS,
      ...Object.fromEntries(
        Object.entries(kept.facts ?? {}).filter(([key]) => key in FACTS),
      ),
    });
    // The story used to stop at the bread. Now it goes on from there.
    journey.finished = kept.finished && !!facts.ended;
    // The road used to end at the town wall, later at Argos, at the word from
    // Penelope, and then by her fire. Now it goes on to the nurse, so a journey
    // saved at any of those ends is not over.
    if (facts.at_town && !facts.met_nurse && !facts.guarded)
      journey.finished = false;
    journey.driven = kept.driven ?? 0;
    journey.at = { x: kept.x, z: kept.z };
    journey.marks = kept.marks ?? [];
    journey.named = kept.named ?? [];
    journey.lived = (kept.lived ?? livedThrough(facts)).filter(
      (name: SceneName) => name !== "dogs" || facts.met_dogs,
    );
    journey.stowed = !!kept.stowed;
    journey.hallLeft = kept.hallLeft ?? 0;
    journey.answered = answersIn(kept.answered);
    mend(journey, kept.facts ?? {});
  } catch {
    journey.facts = { ...FACTS };
  }
  return journey;
}

/** Keeps the journey in this slot from here on. */
export function keepJourney(
  slot: string,
  opened: Pick<Opened, "marks" | "answered">,
  /** How things stand now. */
  now: () => Kept,
  lasting: () => Lasting,
) {
  let { marks, answered } = opened;
  /** How things stood when the scene now playing began. A scene changes the facts
   * line by line, so one that is cut off is kept as if it had not begun. Once he
   * has answered in it, it goes on by itself from his last answer when the page
   * opens again, wherever he found it. Otherwise it waits for him, from its start. */
  let before: Kept | undefined;
  return {
    save() {
      try {
        localStorage.setItem(
          slot,
          JSON.stringify({ ...(before ?? now()), ...lasting(), marks }),
        );
      } catch {
        // Private browsing can refuse. The walk goes on without a save.
      }
    },
    /** What a page opened now would find. */
    stored: () => JSON.parse(localStorage.getItem(slot)!),
    /** Puts another journey in its place, or none. */
    replace(journey?: object) {
      try {
        if (journey) localStorage.setItem(slot, JSON.stringify(journey));
        else localStorage.removeItem(slot);
      } catch {
        // Nothing was kept.
      }
    },

    /** The scene that was cut off when the page was closed, if he had answered in it. */
    cutOff: () => (answered?.words.length ? answered.scene : undefined),
    /** A scene begins. Gives what he said in it before the page was closed. */
    begins(scene: SceneName) {
      const again = answered?.scene === scene ? answered.words : [];
      if (answered?.scene === scene) answered = undefined;
      before = { ...now(), answered: { scene, words: [...again] } };
      return again;
    },
    answers: (words: string) => void before?.answered?.words.push(words),
    /** What he said no longer fits the scene. Gives the facts as they were before it. */
    unsaid() {
      if (before?.answered) before.answered.words = [];
      return before?.facts;
    },
    /** Something he had settled before this scene, which must hold if it is cut off. */
    settled(facts: Partial<Facts>) {
      if (before) Object.assign(before.facts, facts);
    },
    ends: () => void (before = undefined),

    marks: () => marks,
    /** Keep this moment, so that he can come back to it. */
    remember(name: Mark["name"], { x, z }: { x: number; z: number }) {
      const { facts, driven, lived } = now();
      marks = marks.filter((mark) => mark.name !== name);
      marks.push({ name, facts, x, z, driven, lived });
    },
    /** Goes back to one of them. The later ones have not happened. */
    goBack(mark: Mark) {
      this.replace({
        ...mark,
        finished: false,
        marks: marks.slice(0, marks.indexOf(mark) + 1),
      });
    },
  };
}

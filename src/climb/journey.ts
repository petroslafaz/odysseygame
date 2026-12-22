import { Story } from "inkjs";
import script from "../../narrative/climb.json" with { type: "json" };

// The words and what Odysseus has done live in narrative/climb.ink. This keeps
// the facts between scenes, so a save is a plain list of facts and never a
// place inside a script.
export const FACTS = {
  revealed: false,
  gifts_hidden: false,
  saw_cave: false,
  advised: false,
  disguised: false,
  climbed: false,
  way: "",
  saw_face: false,
  saw_ship: false,
  saw_town: false,
  met_herdsman: false,
  met_woman: false,
  met_boy: false,
  watched: false,
  met_dogs: false,
  called: false,
  welcomed: false,
};
export type Facts = typeof FACTS;
export type SceneName =
  | "shepherd"
  | "gifts"
  | "cave"
  | "athena"
  | "leave_beach"
  | "lost_in_mist"
  | "spring"
  | "headland"
  | "ledge"
  | "town_road"
  | "herdsman"
  | "well"
  | "goat_boy"
  | "dogs"
  | "gate";
export type Beat = {
  /** A line to tap through, a line that fades, or a thing he notices. */
  kind: "speech" | "aside" | "sight";
  who: string;
  words: string;
  reveals: boolean;
  /** Answers offered with this line. */
  answers: string[];
};

/** Runs one scene. Facts change as its lines are reached. */
export function perform(name: SceneName, facts: Facts) {
  const story = new Story(script);
  const vars = story.variablesState;
  for (const [key, value] of Object.entries(facts)) vars.$(key, value);
  vars.$("scene", name);
  story.ChoosePathString("play");
  const next = (): Beat | undefined => {
    let words = "";
    while (!words && story.canContinue) words = story.Continue()?.trim() ?? "";
    for (const key of Object.keys(facts) as (keyof Facts)[])
      Object.assign(facts, { [key]: vars.$(key) });
    if (!words) return undefined;
    const tags = story.currentTags ?? [],
      named = (tag: string) =>
        tags.find((t) => t.startsWith(tag + ":"))?.slice(tag.length + 1);
    const speaker = named("speaker"),
      aside = named("aside");
    if (!speaker && !aside && !tags.includes("sight"))
      throw Error(`climb.ink: nobody says "${words}"`);
    return {
      kind: speaker ? "speech" : aside ? "aside" : "sight",
      who: speaker ?? aside ?? "",
      words,
      reveals: tags.includes("reveal"),
      answers: story.canContinue
        ? []
        : story.currentChoices.map((choice) => choice.text),
    };
  };
  return { next, answer: (i: number) => story.ChooseChoiceIndex(i) };
}

import { Story } from "inkjs";
import script from "../../narrative/homecoming.json" with { type: "json" };
import type { Entry } from "./script.ts";

type Visit = "masked" | "bare" | "late" | "guarded";

// Ink supplies words. Never retain a choice cursor across a walk-away or reload.
function start(knot: "pilot_welcome" | "pilot_yard", visit: Visit) {
  const story = new Story(script);
  story.variablesState.$("in_game", true);
  story.variablesState.$("pilot_arrival", visit === "late" ? "bare" : visit);
  story.variablesState.$("pilot_visit", visit);
  story.ChoosePathString(knot);
  return story;
}

function read(story: Story, expected: string): Entry {
  while (story.canContinue) {
    const line = story.Continue()?.trim();
    if (!line) continue;
    const id = story.currentTags
      ?.find((tag) => tag.startsWith("id:"))
      ?.slice(3);
    if (id && story.currentTags?.includes(expected)) return { id, text: line };
    break;
  }
  throw Error("homecoming.ink expected " + expected);
}

function end(story: Story) {
  while (story.canContinue)
    if (story.Continue()?.trim())
      throw Error("Unexpected extra line in homecoming.ink");
  if (story.currentChoices.length)
    throw Error("Unexpected extra choice in homecoming.ink");
}

function yard(visit: Visit) {
  const story = start("pilot_yard", visit);
  const prompt = read(story, "speaker:Eumaeus");
  while (story.canContinue)
    if (story.Continue()?.trim()) throw Error("Expected the yard choices");
  const before = story.state.ToJson();
  function answer(action: string) {
    story.state.LoadJson(before);
    const choice = story.currentChoices.find((c) =>
      c.tags?.includes("action:" + action),
    );
    if (!choice?.text) throw Error("Missing Ink choice " + action);
    story.ChooseChoiceIndex(choice.index);
    const result = read(story, "result").text;
    end(story);
    return { label: choice.text, result };
  }
  return {
    entry: prompt,
    prompt: prompt.text,
    tale: answer("tale"),
    reveal: answer("reveal"),
  };
}

// Only four possible readings. Rebuilding the options menu costs no Ink runs.
const readings = new Map<Visit, ReturnType<typeof yard>>();
export function firstQuestion(visit: Visit) {
  if (!readings.has(visit)) readings.set(visit, yard(visit));
  return readings.get(visit)!;
}

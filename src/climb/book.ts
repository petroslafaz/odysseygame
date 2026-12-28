import { playFrom, starts, backToJourney, onCheckpoint } from "./from";
import { recall, type Facts, type SceneName } from "./journey";

// The journal and the pause menu. The journal holds what has happened and
// whom he has met. Neither says what to do next.
export type Mark = {
  name: "mist" | "hill" | "gate" | "evening" | "morning" | "alone" | "road" | "dusk" | "dawn";
  facts: Facts;
  x: number;
  z: number;
  driven: number;
  lived: SceneName[];
};
const when: Record<Mark["name"], string> = {
  mist: "When the mist lifted",
  hill: "At the foot of the hill",
  gate: "Outside Eumaeus’s gate",
  evening: "Before nightfall at the farm",
  morning: "The morning your son came home",
  alone: "Alone with your son",
  road: "Setting out for town",
  dusk: "Waiting for Penelope",
  dawn: "The morning of the bow",
};
const el = (id: string) => document.getElementById(id)!;
const panel = el("panel") as HTMLDialogElement;
export const reading = () => panel.open;

function make(tag: string, words = "", ...inside: (Node | string)[]) {
  const node = document.createElement(tag);
  node.append(words, ...inside);
  return node;
}
const titled = (title: string, words: string) =>
  make("p", "", make("strong", title), words);

function journal(facts: Facts, lived: SceneName[]) {
  const ask = recall(facts);
  const listed = (name: string) =>
    Array.from({ length: 14 }, (_, i) => ask(name, i))
      .filter(Boolean)
      .map((row) => row.split(" / "));
  el("where").textContent = ask("journal_place");
  el("face").textContent = ask("journal_face");
  el("thought").textContent = ask("journal_thought");
  const past = lived.map((name) => ask("journal_line", name)).filter(Boolean);
  el("lived").hidden = !past.length;
  el("past").replaceChildren(...past.map((words) => make("p", words)));
  el("names").replaceChildren(
    ...listed("journal_person").map(([name, who]) => titled(name, who)),
  );
  const books = listed("journal_book");
  el("later").hidden = !!books.length;
  el("books").replaceChildren(
    ...books.map(([title, poem, changed, yours]) =>
      make(
        "details",
        "",
        make("summary", title),
        titled("In the poem", poem),
        titled("What we changed", changed),
        titled("Your journey", yours),
      ),
    ),
  );
}

export function book(
  state: () => { facts: Facts; lived: SceneName[]; marks: Mark[] },
  go: { back: (mark: Mark) => void; afresh: () => void; opened: () => void },
) {
  function show(page: "notes" | "menu" | "sure") {
    for (const id of ["notes", "menu", "sure"]) el(id).hidden = id !== page;
    if (!panel.open) {
      go.opened();
      panel.showModal();
    }
    panel.scrollTop = 0;
  }
  // Nothing he has done is thrown away without asking him.
  function sure(words: string, yes: string, act: () => void) {
    el("question").textContent = words;
    el("yes").textContent = yes;
    el("yes").onclick = act;
    show("sure");
  }
  function pause() {
    el("marks").replaceChildren(
      ...state()
        .marks.slice()
        .reverse()
        .map((mark) => {
          const b = make("button", when[mark.name]);
          b.onclick = () =>
            sure(
              `Go back to this moment: “${when[mark.name]}”? Whatever you did after it will be forgotten.`,
              "Go back",
              () => go.back(mark),
            );
          return b;
        }),
    );
    el("starts").replaceChildren(
      ...starts.map((s) => {
        const b = make("button", s.label);
        b.onclick = () =>
          sure(
            `Play from “${s.label}”? It has a save of its own, so your journey is kept.`,
            "Play from here",
            () => playFrom(s.key),
          );
        return b;
      }),
    );
    el("real").hidden = !onCheckpoint();
    el("back").hidden = !state().marks.length;
    show("menu");
  }
  const restart = () =>
    sure(
      "Start again from the shore? This journey will be forgotten.",
      "Start again",
      go.afresh,
    );
  const notes = () => {
    const { facts, lived } = state();
    journal(facts, lived);
    show("notes");
  };
  el("journal").onclick = notes;
  el("pause").onclick = pause;
  el("restart").onclick = restart;
  el("toReal").onclick = backToJourney;
  el("no").onclick = pause;
  el("close").onclick = el("resume").onclick = () => panel.close();
  // A tap on the island behind the page closes it.
  panel.onclick = (e) => {
    if (e.target === panel) panel.close();
  };
  addEventListener("keydown", (e) => {
    if (panel.open || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape") {
      e.preventDefault();
      pause();
    } else if (e.key.toLowerCase() === "j") notes();
    else if (e.key.toLowerCase() === "f") el("fpsToggle").click();
  });
  return { restart };
}

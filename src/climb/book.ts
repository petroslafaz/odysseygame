import { playFrom, starts, backToJourney, onCheckpoint } from "./from";
import {
  peopleHeKnows,
  recall,
  written,
  type Facts,
  type Moment,
  type SceneName,
  type Someone,
} from "./journey";
import { portrait } from "./portraits";

// The journal and the pause menu. The journal holds what has happened and
// whom he has met. Neither says what to do next.
export type Mark = {
  name:
    | "mist"
    | "hill"
    | "gate"
    | "evening"
    | "morning"
    | "alone"
    | "road"
    | "fork"
    | "irus"
    | "dusk";
  facts: Facts;
  x: number;
  z: number;
  driven: number;
  lived: SceneName[];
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

// The three tabs. Each answers one question: what has happened, who is who, and
// what Homer wrote.
const TABS = ["journey", "people", "homer"] as const;
type Tab = (typeof TABS)[number];
let turned = 0;
function turnTo(tab: Tab) {
  for (const id of TABS) {
    const button = el("tab-" + id);
    button.ariaSelected = String(id === tab);
    button.tabIndex = id === tab ? 0 : -1;
    el(id).hidden = id !== tab;
  }
  if (tab === "people") everyone();
  panel.scrollTop = 0;
}
for (const [i, id] of TABS.entries()) {
  const button = el("tab-" + id);
  button.onclick = () => turnTo(id);
  button.onkeydown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = TABS[(i + step + TABS.length) % TABS.length];
    turnTo(next);
    el("tab-" + next).focus();
  };
}

/** Whoever he knows of, set when the journal opens. */
let known: Someone[] = [];
/** Everyone he knows of. Whoever he hasn't seen yet has no face. */
function everyone() {
  el("person").hidden = true;
  el("names").hidden = false;
  if (el("names").childElementCount) return;
  el("names").replaceChildren(
    ...known.map((who) => {
      const row = make(who.unseen ? "div" : "button"),
        face = document.createElement("canvas");
      face.width = face.height = 168;
      face.ariaHidden = "true";
      const drawn = !who.unseen && portrait(who.id, face, "face");
      face.classList.toggle("unseen", !drawn);
      row.append(
        face,
        make(
          "span",
          "",
          make("strong", who.name),
          who.knows || who.about,
          ...(who.unseen ? [make("small", who.unseen)] : []),
        ),
      );
      row.id = "meet-" + who.id;
      if (!who.unseen) row.onclick = () => meet(who);
      return row;
    }),
  );
}
const canvas = el("stand").querySelector("canvas")!;
let shown = "";
const stand = () => portrait(shown, canvas, "whole", turned);
function meet(who: Someone) {
  const from = panel.scrollTop;
  shown = who.id;
  turned = 0.42;
  el("names").hidden = true;
  el("person").hidden = false;
  el("stand").hidden = !stand();
  el("stand").className = who.indoors ? "indoors" : "";
  el("who").textContent = who.name;
  el("about").textContent = who.about;
  el("knows").textContent = who.knows;
  el("everyone").onclick = () => {
    everyone();
    panel.scrollTop = from;
    el("meet-" + who.id).focus({ preventScroll: true });
  };
  panel.scrollTop = 0;
  el("everyone").focus({ preventScroll: true });
}
// A finger's width turns him a little, and across the page turns him right round.
let held: { x: number; turned: number } | undefined;
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  held = { x: e.clientX, turned };
};
canvas.onpointermove = (e) => {
  if (!held) return;
  turned = held.turned + ((e.clientX - held.x) / canvas.clientWidth) * 6.3;
  stand();
};
// Or the browser takes the end of a turn for a flick, and drops his next tap.
canvas.addEventListener("touchmove", (e) => {
  if (held && Math.abs(turned - held.turned) > 0.1) e.preventDefault();
});
canvas.onlostpointercapture = () => (held = undefined);
el("turn").onclick = () => {
  turned += Math.PI / 4;
  stand();
};
el("turn").onkeydown = (e) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  e.preventDefault();
  turned += step * 0.2;
  stand();
};

function journal(facts: Facts, lived: SceneName[]) {
  const ask = recall(facts);
  el("where").textContent = ask("journal_place");
  el("face").textContent = ask("journal_face");
  el("thought").textContent = ask("journal_thought");
  const past = lived.map((name) => ask("journal_line", name)).filter(Boolean);
  el("lived").hidden = !past.length;
  el("past").replaceChildren(...past.map((words) => make("p", words)));
  known = peopleHeKnows(facts);
  el("names").replaceChildren();
  const books = Array.from({ length: 14 }, (_, i) => ask("journal_book", i))
    .filter(Boolean)
    .map((row) => row.split(" / "));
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
          const b = make("button", written("moment", mark.name));
          b.onclick = () =>
            sure(
              `Go back to this moment: “${written("moment", mark.name)}”? Whatever you did after it will be forgotten.`,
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
    turnTo("journey");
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

import { Vector3 } from "three";
import type { Shot } from "../camera";
import { bedAt, outOver, type Dawn, type firstLight } from "../firstlight";
import { at } from "../court";
import { knowsOfTheBow, nameOut, type Facts, type SceneName } from "../journey";
import type { Spot } from "../land";
import type { Speaker } from "../marks";
import type { Person } from "../names";

// The morning of the bow (issue #140): what happens in the court from before it is
// light until the men sit down to eat. climb.ink has the words, ../firstlight.ts
// the people who come in, and main.ts runs the scenes that begin here. They come
// one at a time. The nurse waits for him, and the others walk up to him.

/** What this place needs from the game. */
type Stage = {
  facts: Facts;
  /** Where he stands. */
  him: Vector3;
  house: ReturnType<typeof firstLight>;
  eumaeus: Vector3;
  miller: Vector3;
  time: () => number;
  begin: (name: SceneName, who?: Vector3, then?: () => void) => void;
  /** The scene that is playing. */
  playing: () => SceneName | undefined;
  thunders: () => void;
  /** The last card, after this many seconds. */
  end: (after: number) => void;
  ending: () => boolean;
};

const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
/** What the court does as a line is said: the maids slip out, it thunders, the bow
 * goes by, his son comes in. Philoetius weeps and goes back to the heifer. The men
 * come in, one of them is told to watch him, and they sit down to eat. */
const CUES = [
  "slips",
  "thunder",
  "bow",
  "son",
  "weeps",
  "goes",
  "men",
  "watch",
  "sits",
];

export function morningStory(stage: Stage) {
  const { facts, him, house, begin, playing } = stage;
  const did = new Set<string>();
  const here = () => facts.first_light;
  /** He has talked to the nurse, and seen the bow go by if he was to see it. */
  const nurseDone = () =>
    facts.swept && (facts.saw_bow || !knowsOfTheBow(facts));
  const allHome = () => facts.son_back || !facts.away;
  /** Who is on his way in. */
  let coming: "pigs" | "cowherd" | "" = "";
  /** A breath between one person and the next. */
  let since = 0;
  const later = (after: number) => {
    since ||= stage.time();
    return stage.time() > since + after;
  };
  const dawn = (speaker: string): Dawn => ({
    facts,
    here: here(),
    speaker,
    scene: playing(),
    did,
    eumaeus: facts.pigs_in || coming === "pigs",
    cowherd: facts.met_cowherd || coming === "cowherd",
    men: facts.men_in,
    watched: did.has("watch") || (facts.feast && nameOut(facts)),
  });
  const asking = {
    cowherd: () => {
      if (!house.met().cowherd) house.beside(him);
      coming = "cowherd";
      begin("cowherd", house.cowherd);
    },
  };
  /** He sits up on his bed until it has thundered. */
  const inBed = () => here() && !facts.thundered && playing() === "before_dawn";
  const goesOn = () => here() && !stage.ending();
  house.already(dawn(""));

  return {
    now: here,
    asking,
    dawn,
    cue(name: string) {
      if (!here() || !CUES.includes(name)) return false;
      did.add(name);
      if (name === "thunder") stage.thunders();
      return true;
    },
    seat: () => (inBed() ? { at: bedAt, face: outOver } : undefined),
    heardOut: () => here() && !!playing(),
    /** What happens here, in order. */
    happens() {
      if (playing()) {
        since = 0;
        return;
      }
      if (!facts.thundered) begin("before_dawn");
      else if (!facts.nurse_out) {
        if (house.met().nurse) begin("sweepers");
      } else if (!facts.swept) {
        if (far(him, house.nurse) < 2.3) begin("broom", house.nurse);
      } else if (!nurseDone()) begin("bowcase");
      else if (!facts.pigs_in) {
        if (later(1.2)) coming = "pigs";
        if (house.met().eumaeus) begin("pigs", stage.eumaeus);
      } else if (!allHome()) {
        if (later(1.6)) begin("son_walks_in");
      } else if (!facts.met_cowherd) {
        if (later(2)) coming = "cowherd";
        if (coming && house.met().cowherd) asking.cowherd();
      } else if (!facts.feast && later(2.4))
        begin("men_return", house.chief, () => stage.end(3.4));
    },
    goals: [],
    /** Whoever comes in is to be seen as he does. */
    shots(): Shot[] {
      if (!goesOn()) return [];
      const scene = playing();
      if (scene === "before_dawn" || scene === "son_walks_in")
        return [
          {
            at: scene === "before_dawn" ? at(-2.6, 1) : at(0, 2.4),
            share: 0.6,
          },
        ];
      if (scene === "men_return") return [{ at: at(-0.4, 1.8), share: 0.6 }];
      if (scene === "bowcase") return [{ at: at(-1.5, -2.6), share: 0.5 }];
      if (scene) return [];
      if (coming === "pigs" && !facts.pigs_in)
        return [{ at: at(3, 3), share: 0.5 }];
      if (coming === "cowherd" && !facts.met_cowherd)
        return [{ at: at(-3, 3), share: 0.5 }];
      return [];
    },
    people: [
      {
        id: "nurse",
        at: house.nurse,
        here: () => house.here("nurse"),
        // Once they have talked, she is one of those about the court.
        get matters() {
          return !facts.swept;
        },
      },
      {
        id: "philoetius",
        at: house.cowherd,
        here: () => house.here("cowherd"),
        matters: true,
      },
      {
        id: "telemachus",
        at: house.son,
        here: () => house.here("son"),
        matters: true,
      },
      {
        id: "antinous",
        at: house.chief,
        head: house.chiefHead,
        here: () => house.here("suitors"),
        matters: true,
      },
      {
        id: "eurymachus",
        at: house.mocker,
        head: house.mockerHead,
        here: () => house.here("suitors"),
      },
      {
        id: "amphinomus",
        at: house.kinder,
        head: house.kinderHead,
        here: () => house.here("suitors"),
      },
      {
        id: "watcher",
        at: house.watcher,
        here: () => house.here("suitors") && did.has("watch"),
      },
    ] as Person[],
    unheard: [
      {
        id: "nurse",
        at: house.nurse,
        news: () => here() && facts.nurse_out && !facts.swept,
        reach: 1.9,
      },
    ] as Speaker[],
    /** Over whom passing words are written here. */
    speaks: (who: string): Vector3 | undefined =>
      here()
        ? {
            Eurycleia: house.nurse,
            Eumaeus: stage.eumaeus,
            Telemachus: house.son,
            "Grinding woman": stage.miller,
            Odysseus: him,
          }[who]
        : undefined,
  };
}

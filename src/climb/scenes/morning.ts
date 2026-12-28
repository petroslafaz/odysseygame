import { Vector3 } from "three";
import type { Shot } from "../camera";
import {
  acrossHall,
  bedAt,
  stoolAt,
  type Dawn,
  type firstLight,
} from "../firstlight";
import { at } from "../court";
import { nameOut, type Facts, type SceneName } from "../journey";
import { ground, home, type Spot } from "../land";
import type { Speaker } from "../marks";
import type { Person } from "../names";

// The morning of the bow (issue #140): what happens in the court from the thunder
// until the men sit down to eat. climb.ink has the words, ../firstlight.ts the people,
// and main.ts runs the scenes that begin here. Everyone is at work, and nobody comes
// to him: he goes to whom he likes, in any order, or to nobody. The morning ends when
// he sits down on his stool in the hall, and at no other time.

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
/** He is in the way into the hall, and not on his way past it. */
const atDoor = (p: Spot) =>
  Math.abs(p.x - home.x) < 1.8 && p.z < home.z - 3.4 && p.z > home.z - 5;
/** What the court does as a line is said. */
const CUES = ["thunder", "listens", "aside", "wipes", "hears", "son", "men", "watch"];

export function morningStory(stage: Stage) {
  const { facts, him, house, begin, playing } = stage;
  const did = new Set<string>();
  const here = () => facts.first_light;
  /** He has sat down to wait for the men. */
  let sat = facts.men_in;
  /** A breath between one thing and the next. */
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
    watched: did.has("watch") || (facts.feast && nameOut(facts)),
  });
  // What Melanthius can hear is settled as the talk begins, and is kept with it.
  const asking = {
    pigs: () => begin("pigs", stage.eumaeus),
    cowherd: () => {
      did.delete("aside");
      begin("cowherd", house.cowherd);
    },
  };
  /** There is something to say to him, and Melanthius may hear it. */
  const goesTo = (who: Vector3, talk: () => void) => () => {
    facts.overhears = nameOut(facts) || house.hears(who);
    talk();
  };
  /** He may go where he likes, and is not in the middle of a talk. */
  const abroad = () =>
    here() &&
    !sat &&
    !stage.ending() &&
    !["broom", "pigs", "cowherd"].includes(playing() ?? "");
  const talked = () =>
    facts.swept || facts.pigs_in || facts.cowherd_aside || facts.met_cowherd;
  const news = {
    nurse: () => abroad() && !facts.swept,
    eumaeus: () => abroad() && !facts.pigs_in,
    cowherd: () => abroad() && !facts.met_cowherd,
  };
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
    seat: () =>
      here() && sat ? { at: stoolAt, face: acrossHall } : undefined,
    heardOut: () => here() && !!playing(),
    /** What happens here, by where he is. */
    happens() {
      if (playing()) {
        since = 0;
        return;
      }
      const late = facts.away && !facts.son_back;
      if (!facts.thundered) begin("before_dawn");
      else if (facts.feast) return;
      // His son comes once he has talked to someone, or is about to go in.
      else if (late && (sat || atDoor(him) || (talked() && later(2))))
        begin("son_walks_in");
      else if (sat) {
        if (later(1)) begin("men_return", house.chief, () => stage.end(3.4));
      } else if (!facts.warned && atDoor(him)) begin("hall_door");
      else if (!facts.heard_mill && far(him, stage.miller) < 2.1)
        begin("last_bread");
    },
    goals: [
      {
        at: house.nurse,
        reach: 1.9,
        label: "Speak to Eurycleia",
        open: news.nurse,
        begin: () => begin("broom", house.nurse),
      },
      {
        at: stage.eumaeus,
        reach: 1.9,
        label: "Speak to Eumaeus",
        open: news.eumaeus,
        begin: goesTo(stage.eumaeus, asking.pigs),
      },
      {
        at: house.cowherd,
        reach: 1.9,
        get label() {
          return facts.cowherd_named || facts.cowherd_aside
            ? "Speak to Philoetius"
            : "Speak to the cowherd";
        },
        open: news.cowherd,
        begin: goesTo(house.cowherd, asking.cowherd),
      },
      {
        at: new Vector3(stoolAt.x, ground(stoolAt.x, stoolAt.z), stoolAt.z),
        reach: 1.3,
        label: "Sit down and wait for the men",
        open: abroad,
        begin: () => (sat = true),
      },
    ],
    /** Whoever comes in is to be seen as he does. */
    shots(): Shot[] {
      if (!here() || stage.ending()) return [];
      const scene = playing();
      // From his bed he sees everyone there is to go to.
      if (scene === "before_dawn" || (!scene && far(him, bedAt) < 1.5))
        return [{ at: at(-0.2, 0.6), share: 0.85, across: 13 }];
      if (scene === "hall_door") return [{ at: at(-0.8, -3), share: 0.5 }];
      if (scene === "son_walks_in" && !sat)
        return [{ at: at(0, 3.4), share: 0.6 }];
      // Whom Melanthius hears, he is seen to hear.
      if (scene === "cowherd" && facts.overhears && !facts.cowherd_aside)
        return [{ at: house.herder, share: 0.4 }];
      return [];
    },
    people: [
      { id: "nurse", at: house.nurse, here: () => house.here("nurse"), matters: true },
      {
        id: "philoetius",
        at: house.cowherd,
        here: () => house.here("cowherd"),
        matters: true,
      },
      {
        id: "melanthius",
        at: house.herder,
        here: () => house.here("herder"),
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
      { id: "nurse", at: house.nurse, news: news.nurse, reach: 1.9 },
      { id: "eumaeus", at: stage.eumaeus, news: news.eumaeus, reach: 1.9 },
      { id: "philoetius", at: house.cowherd, news: news.cowherd, reach: 1.9 },
    ] as Speaker[],
    /** Over whom passing words are written here. */
    speaks: (who: string): Vector3 | undefined =>
      here()
        ? {
            Eurycleia: house.nurse,
            Eumaeus: stage.eumaeus,
            Cowherd: house.cowherd,
            Melanthius: house.herder,
            Telemachus: house.son,
            "Grinding woman": stage.miller,
            Odysseus: him,
          }[who]
        : undefined,
  };
}

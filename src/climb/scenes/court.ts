import type { Vector3 } from "three";
import {
  besideDoor,
  deepInHall,
  doorAt,
  inCourt,
  inHall,
  medonAt,
  sights,
  talkedOf,
  trusted,
  type court,
} from "../court";
import { written, type Facts, type Place, type SceneName } from "../journey";
import { home, type Spot } from "../land";
import type { Speaker } from "../marks";
import type { Shot } from "../camera";
import { beside } from "../fight";
import { downAt, windowAt } from "../upstairs";
import type { Person } from "../names";

// The story of the court and the hall (issue #77): what happens as he comes in,
// what follows it, who is there with something to say, where Eumaeus stands and
// what must be seen. climb.ink has the words. ../court.ts builds the house and
// moves its people, and main.ts does the rest: it runs the scenes that begin here.

/** What this place needs from the game. */
type Stage = {
  facts: Facts;
  /** Where he stands. */
  him: Vector3;
  house: ReturnType<typeof court>;
  eumaeus: Vector3;
  /** Seconds since the page opened. */
  time: () => number;
  /** Begins a scene of climb.ink, facing someone, and then what follows it. */
  begin: (name: SceneName, who?: Vector3, then?: () => void) => void;
  /** The scene that is playing. */
  playing: () => SceneName | undefined;
  talking: () => boolean;
  /** He is on his way to someone. */
  heading: () => boolean;
  /** He stops where he is. */
  stop: () => void;
  /** The scene that is playing is left where it is. */
  leaveOff: () => void;
  /** He goes up to Irus, and they fight. */
  squaresUp: () => void;
  fighting: () => boolean;
  /** Back into the hall, once it is over. */
  goesIn: () => void;
  irus: Vector3;
  /** The men go home, after this many seconds, and scenes/penelope.ts goes on. */
  nightfall: (after: number) => void;
};

const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);

export function courtStory(
  stage: Stage,
  /** Where he had walked out on the hall when the page was closed. */
  leftAt: number,
) {
  const { facts, him, house, begin, playing, talking } = stage;
  // Whether Antinous has thrown the stool: "stool" once he has. It stays so.
  let did = "";
  // How many lines of the hall he has been given, and where he walked out on them.
  let hallTold = 0,
    hallLeft = leftAt;
  // When the last words were in the air. After the stool one thing follows another,
  // and he is left a moment to take in each.
  let lastHeard = 0,
    maidComes = false;
  // Which way he last came into the hall. It is noted as he crosses, because by the
  // time the hall is described he may have walked on.
  let within = inHall(him),
    cameBy = within ? facts.came : facts.told ? "door" : "front";

  /** Whether he is being told something that nobody nearby may talk over. */
  const heardOut = () =>
    (playing() === "passage" && trusted(facts)) ||
    ["hall", "footstool", "listens", "word", "bout", "rebuke"].includes(playing() ?? "");
  /** The scenes here that ask him something. */
  const asking = {
    jars: () => begin("jars", house.melanthius),
    footstool: () => begin("footstool", house.chief),
  };

  function afterTheStool() {
    const t = stage.time();
    if (playing() || !lastHeard) lastHeard = t;
    if (playing() || (stage.fighting() && !facts.irus)) return;
    const quiet = t - lastHeard;
    if (!facts.word_sent) {
      // Penelope asks for him from her window, and then her maid comes down to him.
      if (!facts.queen_heard) {
        if (quiet > 0.8) begin("listens");
        return;
      }
      maidComes = true;
      if (far(him, house.maid) < 1.9) begin("word", house.maid);
    } else if (!facts.dared) {
      if (quiet > 1.5) begin("irus", stage.irus);
    } else if (facts.irus && !facts.rebuked) {
      // She comes down once, when he is back in the hall.
      if (stage.fighting() || !inHall(him)) stage.goesIn();
      else if (quiet > 0.6) begin("rebuke", undefined, () => stage.nightfall(3.4));
    }
  }
  /** Irus stands in the doorway, and waits for him. */
  const irusWaits = () => facts.dared && !facts.irus && !facts.dusk && !stage.fighting();

  // Each is marked while going up to him would bring what he has to say, so the
  // court's people are not marked from the hall, nor the other way round.
  const inTheCourt = () => facts.in_court && inCourt(him) && !facts.struck,
    // Once he has gone up to someone at the tables, that man speaks when the words
    // in the air are done. A diamond then would say that he hadn't been reached.
    atTables = (who: Spot) =>
      facts.in_hall &&
      inHall(him) &&
      !facts.struck &&
      far(him, who) > 2.9,
    mill = sights.find((s) => s.scene === "quern")!,
    near = () => facts.set_out && !facts.dusk && far(him, home) < 24;

  const holds = () => ["footstool", "listens", "rebuke"].includes(playing() ?? "");

  return {
    asking,
    heardOut,
    /** What the house did last, for its people to go on with. */
    did: () => did,
    maidComes: () => maidComes && !facts.word_sent,
    hallLeft: () => hallLeft,
    /** Nothing is written over the stool, nor over Penelope. */
    bare: () => holds(),
    /** He stays where he is, so that he sees it. */
    holds,
    irusWaits,
    /** They are on their feet, because she is there. */
    rise: () => playing() === "rebuke",
    /** What is to be seen from where he stands. */
    shots: (): Shot[] =>
      playing() === "footstool"
        ? [
            {
              at: { x: (him.x + house.chief.x) / 2, z: (him.z + house.chief.z) / 2 },
              share: 0.85,
              closer: 1.35,
            },
          ]
        : playing() === "listens"
        ? [{ at: { x: windowAt.x + 0.8, y: windowAt.y - 1.6, z: windowAt.z }, share: 0.95, closer: 1.12 }]
        : playing() === "rebuke"
          ? [{ at: { x: downAt.x, z: downAt.z + 1 }, share: 0.75, closer: 1.1 }]
          : [],

    /** A line is said. True if the house does something at this cue. */
    cue(name: string) {
      if (name !== "stool" && name !== "hush") return false;
      did = name;
      return true;
    },
    /** One more line of the hall is told. */
    toldOne: () => void hallTold++,
    /** How many lines of the hall to pass over as it is taken up again. The one he
     * walked out on is said again, and the ones before it are not. */
    toldBefore: () => (hallTold = Math.max(0, hallLeft - 1)),

    /** Notes which way he comes in, wherever the story is. */
    crosses() {
      const now = facts.in_court && inHall(him);
      if (now && !within) cameBy = far(him, doorAt) < 2 ? "door" : "front";
      within = now;
      // Eumaeus has been waiting for him. He speaks over whoever is speaking, and
      // draws him in beside him for a moment.
      if (
        facts.in_court &&
        trusted(facts) &&
        !facts.in_hall &&
        !facts.by_passage &&
        !talking() &&
        far(him, doorAt) < 1.3
      ) {
        stage.stop();
        begin("passage");
      }
    },
    /** What the house does as he comes into it, in the order it meets him. */
    happens() {
      if (!facts.in_court) {
        if (inCourt(him)) begin("court");
        return;
      }
      // If he walks out while the hall is being told, the rest waits for him to come
      // back, because it is about people he can no longer see.
      if (playing() === "hall" && inCourt(him)) {
        hallLeft = hallTold;
        stage.leaveOff();
        return;
      }
      if (hallLeft && inHall(him) && !talking()) {
        begin("hall");
        hallLeft = 0;
        return;
      }
      if (heardOut()) return;
      if (facts.struck) return afterTheStool();
      // Whatever he goes near is seen once. None of it has to be.
      const seen =
        !playing() &&
        sights.find(
          (s) =>
            !facts[s.seen] &&
            far(him, s.at) < s.reach &&
            // Nobody is sent round to the front from inside.
            !(s.scene === "passage" && facts.in_hall && !trusted(facts)),
        );
      if (seen) begin(seen.scene);
      else if (!facts.met_medon && far(him, medonAt) < 3.2)
        begin("medon", house.medon);
      else if (
        !facts.met_jars &&
        !house.crossing() &&
        far(him, house.melanthius) < 3.4
      )
        asking.jars();
      else if (!facts.in_hall && inHall(him)) {
        facts.came = cameBy;
        begin("hall");
      } else if (facts.in_hall) {
        // What he sees on coming in is finished before the tables begin.
        if (playing()) return;
        if (!facts.met_prince && !facts.away && far(him, house.prince) < 2.9)
          begin("prince", house.prince);
        else if (!facts.fed && deepInHall(him)) begin("bread");
        else if (
          facts.fed &&
          !facts.saw_pourer &&
          !stage.heading() &&
          house.settled() &&
          far(him, house.pourer) < 2.8
        )
          begin("pourer");
        else if (facts.fed && far(him, house.chief) < 3.9)
          asking.footstool();
      }
    },

    /** What he can do here by the words over it. The jug is asked for, as the hound is.
     * Nothing else stops him with a box unless he walks up to someone. */
    goals: [
      {
        at: house.servant,
        reach: 1.9,
        label: written("prompt", "jug"),
        over: 2.55,
        open: () =>
          facts.in_court && !facts.dusk && facts.jug === "" && !facts.met_jars && !talking(),
        begin: () => begin("jug", house.servant),
      },
      {
        at: stage.irus,
        reach: 1.9,
        label: written("prompt", "irus"),
        over: 2.85,
        open: () => irusWaits() && playing() !== "bout",
        begin: () => stage.squaresUp(),
      },
    ],
    /** Where Eumaeus stands here, or nothing while he walks beside him. */
    eumaeusAt(): Spot | undefined {
      if (!facts.in_court) return;
      if (stage.fighting()) return beside;
      const inside = inHall(him),
        settled = playing() !== "court";
      // For a man he knows, he waits at the servants' door, and once they have both
      // gone in that way he stands guard in it.
      if (trusted(facts))
        return !settled
          ? undefined
          : inside && facts.told && playing() !== "passage"
            ? doorAt
            : besideDoor;
      // Anyone else he goes ahead of, as in Homer, and stands by the way in. Under
      // the hall's roof he stays by the porch, where a swineherd stands.
      if (inside || (inCourt(him) && settled))
        return { x: home.x + 2.8, z: home.z - 2.9 };
    },
    place: (): Place | undefined =>
      !facts.in_court
        ? undefined
        : inHall(him)
          ? "hall"
          : inCourt(him)
            ? "court"
            : undefined,

    /** Who is here to be named. */
    people: [
      {
        id: "medon",
        at: house.medon,
        here: near,
        place: "court",
        matters: true,
      },
      {
        id: "melanthius",
        at: house.melanthius,
        here: near,
        place: "court",
        matters: true,
      },
      {
        id: "telemachus",
        at: house.prince,
        head: house.princeHead,
        here: () => near() && !facts.away,
        place: "hall",
        matters: true,
      },
      {
        id: "phemius",
        at: house.singer,
        here: near,
        place: "hall",
        matters: true,
      },
      {
        id: "antinous",
        at: house.chief,
        head: house.chiefHead,
        here: near,
        place: "hall",
        matters: true,
      },
      {
        id: "servant",
        at: house.servant,
        here: () => near() && facts.jug === "",
        says: "Servant",
      },
      { id: "maid", at: house.maid, here: near, says: "Maid" },
      { id: "irus", at: stage.irus, here: irusWaits, matters: true, up: 2.75 },
      { id: "pourer", at: house.pourer, here: near },
      {
        id: "cook",
        at: house.cook,
        here: () => near() && !trusted(facts),
        says: "Kitchen servant",
      },
      {
        id: "eurymachus",
        at: house.mocker,
        head: house.mockerHead,
        here: near,
      },
      {
        id: "amphinomus",
        at: house.kinder,
        head: house.kinderHead,
        here: near,
      },
    ] as Person[],
    /** Who has something he hasn't heard (issue #120). */
    unheard: [
      {
        id: "servant",
        at: house.servant,
        news: () => inTheCourt() && facts.jug === "" && !facts.met_jars,
      },
      {
        id: "medon",
        at: house.medon,
        news: () => inTheCourt() && !facts.met_medon,
      },
      {
        id: "melanthius",
        at: house.melanthius,
        // Without the wine, or a rumour, he has nothing to say to a stranger.
        news: () =>
          inTheCourt() &&
          !facts.met_jars &&
          !house.crossing() &&
          (facts.jug === "carried" || talkedOf(facts)),
      },
      {
        id: "miller",
        at: house.miller,
        head: house.millerHead,
        news: () => inTheCourt() && !facts.saw_quern,
        stand: mill.at,
        reach: mill.reach - 0.4,
      },
      {
        id: "cook",
        at: house.cook,
        news: () =>
          inTheCourt() &&
          !trusted(facts) &&
          !facts.by_passage &&
          !facts.in_hall,
        stand: doorAt,
        reach: 1.2,
      },
      {
        id: "eumaeus",
        at: stage.eumaeus,
        news: () =>
          inTheCourt() &&
          trusted(facts) &&
          playing() !== "court" &&
          !facts.by_passage &&
          !facts.in_hall,
        stand: doorAt,
        reach: 1,
      },
      {
        id: "telemachus",
        at: house.prince,
        head: house.princeHead,
        news: () => atTables(house.prince) && !facts.met_prince && !facts.away,
      },
      {
        id: "antinous",
        at: house.chief,
        head: house.chiefHead,
        news: () => atTables(house.chief),
      },
      {
        id: "irus",
        at: stage.irus,
        news: () => irusWaits() && playing() !== "bout",
      },
    ] as Speaker[],
    /** Over whom passing words are written here, by the name climb.ink gives. */
    speaks: (who: string): Vector3 | undefined =>
      facts.in_court
        ? (
            {
              Medon: house.medon,
              Servant: house.servant,
              "Kitchen servant": house.cook,
              "Grinding woman": house.miller,
              Melanthius: house.melanthius,
              Telemachus: house.prince,
              Antinous: house.chief,
              Eurymachus: house.mocker,
              Amphinomus: house.kinder,
              Suitor: house.mocker,
              Maid: house.maid,
              Irus: stage.irus,
              Odysseus: him,
            } as Record<string, Vector3>
          )[who]
        : undefined,
  };
}

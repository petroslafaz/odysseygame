import { Vector3 } from "three";
import { bake, ball, box, cos, cyl, group, scene, sin, tau } from "../../world/art";
import { step, walker, type farmday, type Person } from "../farmday";
import { written, type Asks, type Facts, type SceneName } from "../journey";
import { free, gate, ground, inYard, ledge, type Spot } from "../land";
import type { Shot } from "../camera";
import type { Ossa } from "./ossa";

// The farm on trial (issue #171, experiment 032): every friend who knows him
// makes him stronger, and makes the secret harder to keep. It runs only from its
// own start link, in place of what farmday.ts does with the same two men.
// climb.ink has the words. What the player reads is Ossa, who sells baskets and
// carries news: she weaves, stops to listen, puts the basket down, and gets up.

type Stage = {
  facts: Facts;
  him: Vector3;
  eumaeus: Person;
  /** For the basket, and the places on the road. The farmhand himself stays away. */
  farmhand: ReturnType<typeof farmday>["farmhandHimself"];
  ossa: Ossa;
  time: () => number;
  begin: (name: SceneName, who?: Vector3, then?: () => void) => void;
  playing: () => SceneName | undefined;
  talking: () => boolean;
  stop: () => void;
  bark: () => void;
  /** The night is over, and the next morning is in the town. */
  morning: (after: number) => void;
};
type Seat = "ground" | "stool";

const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
const on = ({ x, z }: Spot) => new Vector3(x, ground(x, z), z);
/** Nearer the fire than his old place, so that a phone shows him with the rest. */
const bench = { x: 16.4, z: -46.6 },
  skinAt = { x: 18.2, z: -50.7 },
  stoolAt = { x: 19.86, z: -49.74 },
  hearth = { x: 19.67, z: -52.44 },
  byStool = { x: 20.9, z: -49.5 },
  bySkin = { x: 19.4, z: -51 },
  bySow = { x: 23.3, z: -49.6 },
  pens = { x: 22.5, z: -51.1 },
  across = { x: 21, z: -51.2 };
/** Where Eumaeus goes about his work. By the near pens Ossa hears him. */
const round = [
  { at: across, face: hearth, stay: 13 },
  { at: bySow, face: { x: 24.2, z: -47.9 }, stay: 22 },
  { at: { x: 17.8, z: -44.6 }, face: { x: 13.9, z: -44.4 }, stay: 13 },
];
const HEARS = 6,
  CURIOUS = 2,
  GOES = 3;

export function newFarm(stage: Stage) {
  const { facts, him, eumaeus, begin, playing, talking } = stage,
    { basket, rest, away } = stage.farmhand,
    { person: girl, pack } = stage.ossa,
    e = eumaeus.root.position,
    l = girl.root.position,
    goes = walker(eumaeus),
    ossaGoes = walker(girl);

  const skin = group(scene, skinAt.x, ground(skinAt.x, skinAt.z), skinAt.z);
  ball(skin, "#d9c6a0", 0, 0.03, 0, 0.72, 0.06, 0.52);
  ball(skin, "#f6ecd4", 0.05, 0.06, 0.02, 0.5, 0.05, 0.34);
  ball(skin, "#7a5236", -0.2, 0.09, 0.1, 0.2, 0.03, 0.13);
  ball(skin, "#7a5236", 0.32, 0.08, -0.12, 0.14, 0.03, 0.1);
  for (const [x, z] of [[-0.62, 0.4], [0.62, 0.4], [-0.62, -0.4], [0.62, -0.4]])
    ball(skin, "#d9c6a0", x, 0.03, z, 0.2, 0.05, 0.15);
  bake(skin, undefined, false);
  const cup = group(scene);
  cyl(cup, "#c98b3a", 0, 0, 0, 0.17, 0.1, 0.26, 10);
  cyl(cup, "#6b1630", 0, 0.12, 0, 0.14, 0.14, 0.03, 10);
  bake(cup, undefined, false);
  skin.visible = cup.visible = false;
  basket.scale.setScalar(1.35);

  let seat: Seat | undefined,
    // The dogs: when they saw him, and how far he has walked since.
    rushed = 0,
    walked = 0,
    last = { x: him.x, z: him.z },
    // How long nothing has been said.
    quiet = 0,
    before = 0,
    stopAt = 0,
    arrived = 0,
    said = false,
    comes = false,
    sentAt = 0,
    placed = false;

  const inYardNow = () => inYard(him.x, him.z),
    atWork = () =>
      (facts.ossa_at === "yard" || facts.ossa_at === "back") &&
      girl.root.visible,
    slipping = () => ["stool", "cup", "name"].slice(facts.sat_on === "stool" ? 1 : 0),
    done = () => facts.slips >= slipping().length;

  const rise = () => {
    // The stool is on the chart as something to walk round.
    if (seat === "stool") Object.assign(him, free({ x: skinAt.x + 0.7, z: skinAt.z + 0.9 }));
    seat = undefined;
  };
  function sit(where: Seat) {
    stage.stop();
    const stayed = seat === where;
    seat = where;
    if (facts.slip === "stool" && said) {
      // A stool he was led to is not one that he chose.
      facts.sat_on ||= where === "stool" ? "given" : where;
      begin(where === "stool" ? "yard_gives" : "yard_covers", e, settle);
    } else if (!facts.sat_on) {
      facts.sat_on = where;
      begin("yard_sits", e);
    } else if (facts.late && where === "ground" && stayed)
      begin("yard_night", e, () => stage.morning(1.6));
  }
  /** A slip is over, however it went. */
  function settle() {
    said = false;
    arrived = 0;
  }
  const asking: Record<Extract<Asks, `yard_${string}`>, () => void> = {
    yard_news: () => begin("yard_news", l, () => (sentAt = stage.time())),
    yard_hope() {
      facts.earshot = atWork() && far(l, e) < HEARS;
      begin("yard_hope", e, () => {
        if (facts.claim !== "known" && facts.hoped) stopAt = 1;
        arrived = 0;
      });
    },
    yard_proof: () => begin("yard_proof", l),
    yard_name: () => begin("yard_name", l, settle),
    yard_catch: () => begin("yard_catch", l),
  };
  const open_ = () => !!facts.trial && facts.welcomed && !facts.slept;

  const goals = [
    {
      at: on(skinAt),
      reach: 1,
      over: 1.15,
      get label() {
        if (seat !== "ground") return written("prompt", "goatskin");
        return written("prompt", facts.slip ? "stay_down" : "lie_down");
      },
      open: () =>
        open_() &&
        playing() !== "yard_night" &&
        (seat !== "ground" || (facts.slip === "stool" && said) || (facts.late && !facts.slip && !facts.doubts)),
      begin: () => sit("ground"),
    },
    {
      at: on(stoolAt),
      reach: 1.25,
      over: 1.35,
      label: written("prompt", "stool"),
      open: () =>
        open_() &&
        seat !== "stool" &&
        (!facts.sat_on || (facts.slip === "stool" && said)),
      begin: () => sit("stool"),
    },
    {
      at: e,
      reach: 1.9,
      over: 2.55,
      get label() {
        return written("prompt", facts.slip === "cup" ? "take_cup" : "eumaeus");
      },
      open: () =>
        open_() &&
        (facts.slip === "cup"
          ? said && !playing()
          : facts.claim !== "known" && playing() !== "yard_hope" && playing() !== "yard_night"),
      begin() {
        stage.stop();
        if (facts.slip === "cup") begin("yard_gives", e, settle);
        else asking.yard_hope();
      },
    },
    {
      at: l,
      reach: 1.9,
      over: 2.55,
      get label() {
        return written(
          "prompt",
          facts.ossa_at === "leaving"
            ? "stop_ossa"
            : facts.slip === "cup"
              ? "give_cup"
              : facts.slip === "name" || facts.doubts
                ? "answer_ossa"
                : "ossa",
        );
      },
      open: () => {
        if (!open_() || !girl.root.visible) return false;
        if (facts.ossa_at === "leaving") return facts.word === "overheard" && playing() !== "yard_catch";
        if (facts.doubts) return !playing() && atWork();
        if (facts.slip) return said && !playing() && atWork();
        return facts.ossa_at === "yard" && !facts.story && playing() !== "yard_news";
      },
      begin() {
        stage.stop();
        if (facts.ossa_at === "leaving") asking.yard_catch();
        else if (facts.doubts) asking.yard_proof();
        else if (facts.slip === "cup") begin("yard_covers", l, settle);
        else if (facts.slip === "stool") begin("yard_joins", l, settle);
        else if (facts.slip === "name") asking.yard_name();
        else asking.yard_news();
      },
    },
  ];

  /** The dogs. Whoever stays where he is sits down. Whoever goes on, goes on. */
  function dogs(t: number) {
    if (facts.met_dogs) return;
    if (!rushed) {
      if (!inYardNow() || him.x < 11.6 || him.z > gate.z - 2.6) return;
      stage.stop();
      stage.bark();
      rushed = t;
      walked = 0;
      begin("yard_dogs");
    } else if (walked > 1) begin("yard_through", e);
    else if (t - rushed > 3.4) begin("yard_down", e);
  }
  /** What happens because of where he is and what he has done. */
  function happens(dt: number) {
    const t = stage.time();
    walked += Math.min(1, far(him, last));
    last = { x: him.x, z: him.z };
    dogs(t);
    if (playing()) {
      quiet = 0;
      return;
    }
    quiet += dt;
    if (!facts.met_dogs) {
      if (!facts.watched && !rushed && far(him, ledge) < 1.8 && quiet > 0.9)
        begin("yard_ledge");
      return;
    }
    if (!facts.welcomed) {
      if (far(e, bySkin) < 0.4) begin("yard_welcome", e);
      return;
    }
    if (facts.slept) {
      stage.morning(1.6);
      return;
    }
    // He has seen enough to make a story of.
    if (facts.noticed >= GOES && facts.word === "quiet" && atWork()) {
      if (quiet > 0.8) begin("yard_leaves", undefined, () => (sentAt = t));
      return;
    }
    if (facts.ossa_at === "town") {
      const long = t - sentAt;
      comes ||= long > 45 || (long > 14 && facts.asked && quiet > 7);
      if (comes && far(l, bench) < 0.4) begin("yard_back");
      return;
    }
    // She comes over with her question, wherever he is in the yard.
    if (facts.doubts && inYardNow() && atWork()) {
      if (far(l, him) < 1.9) {
        stage.stop();
        asking.yard_proof();
      }
      return;
    }
    if (facts.slip) {
      gives();
      return;
    }
    // Whoever went after Ossa is called back in from the road.
    if (!inYardNow()) {
      if (!facts.late && quiet > 3 && far(him, e) < 20 && evening()) begin("yard_late");
      return;
    }
    if (!facts.wants_news && !facts.story && atWork() && (facts.sat_on || facts.asked) && quiet > 3)
      begin("yard_call");
    else if (facts.claim === "known" && !done() && facts.word === "quiet" && atWork()) {
      if (quiet > 5) {
        facts.slip = slipping()[facts.slips];
        said = false;
        arrived = 0;
      }
    } else if (!facts.late && quiet > 5 && evening()) begin("yard_late");
  }
  /** There is nothing left to come but the night. */
  const evening = () =>
    facts.word !== "quiet"
      ? facts.word !== "overheard" || stage.time() - sentAt > 14
      : facts.claim === "known"
        ? done()
        : facts.asked && (facts.ossa_at === "back" || (facts.wants_news && quiet > 14));
  /** Eumaeus is giving him away, and it waits on what he does. */
  function gives() {
    if (!said) {
      if (arrived && inYardNow()) {
        said = true;
        begin("yard_slip", e);
      } else if (!inYardNow() && facts.slip !== "stool") said = true;
      return;
    }
    if (!inYardNow() || (facts.slip !== "name" && far(him, e) > 7 && far(him, l) > 3))
      begin("yard_away", e, settle);
    else if (facts.slip === "name" && far(l, him) < 1.9) {
      stage.stop();
      asking.yard_name();
    }
  }

  function moveEumaeus(t: number, dt: number, speaker: string) {
    const now = playing();
    let gone = 0,
      sits = false;
    const walk = (at: Spot, face: Spot, pace = 2.9) => (gone = goes(at, dt, face, pace));
    if (now === "yard_down" || now === "yard_through")
      walk({ x: him.x + (him.x > 20 ? -1.6 : 1.6), z: him.z - 0.4 }, him, 6.4);
    else if (!facts.met_dogs)
      walk(now === "yard_ledge" ? { x: 20.9, z: -49.1 } : pens, now === "yard_ledge" ? stoolAt : { x: 25.5, z: -53.5 });
    else if (!facts.welcomed) walk(bySkin, skinAt, 3.6);
    else if (now === "yard_night" || facts.slept) {
      if (!talking()) walk({ x: 23.7, z: -44.9 }, him);
    } else if (now === "yard_hope" && talking()) gone = step(eumaeus, e, dt, him);
    else if (now === "yard_welcome" || now === "yard_sits") walk(bySkin, him);
    else if (facts.slip) {
      if (said) gone = step(eumaeus, e, dt, him);
      else if (facts.slip === "stool") walk(byStool, seat ? him : stoolAt, 3.4);
      else if (facts.slip === "name") walk(bySow, him, 3.4);
      // On Ossa’s side, where both the cup and she are seen.
      else walk({ x: him.x - 1.2, z: him.z + 0.6 }, him, 3.6);
      if (!gone && !said && !now) arrived ||= t;
    } else if (facts.claim === "known") {
      // He sits when his king sits, and gets up when he gets up.
      if (seat) {
        walk(across, him);
        sits = !gone;
      } else if (inYardNow() && far(e, him) > 3.6) walk(him, him, 3.2);
      else gone = step(eumaeus, e, dt, him);
    } else {
      const { at, face, stay } = round[stopAt],
        close = far(e, him) < 1.9 && !seat;
      if (close) gone = step(eumaeus, e, dt, him);
      else walk(at, face);
      if (!close && !gone) arrived ||= t;
      if (arrived && !close && t - arrived > stay) {
        stopAt = (stopAt + 1) % round.length;
        arrived = 0;
      }
    }
    eumaeus.pose(t, gone, dt, speaker === "Eumaeus", false, sits);
    cup.visible = facts.slip === "cup" && !facts.slept;
    if (cup.visible) {
      const a = eumaeus.root.rotation.y;
      cup.position.set(e.x + 0.62 * sin(a), e.y + 1.12, e.z + 0.62 * cos(a));
      eumaeus.arm.rotation.x = eumaeus.right.rotation.x = -0.75;
    }
  }

  function moveOssa(t: number, dt: number, speaker: string) {
    const now = playing(),
      leaving = facts.ossa_at === "leaving",
      told = leaving && facts.word === "spread";
    const at =
      told || (facts.ossa_at === "town" && !comes) ? away : leaving ? rest : bench;
    if (!placed) {
      placed = true;
      l.set(at.x, ground(at.x, at.z), at.z);
      girl.root.visible = at !== away;
    }
    const met =
        talking() && (now === "yard_news" || now === "yard_name" || now === "yard_proof" || now === "yard_catch" || now === "yard_joins"),
      asks =
        !now &&
        ((facts.slip === "name" && said) || (facts.doubts && inYardNow() && atWork()));
    // Down the road and out of sight.
    if (at === away) {
      if (!met && far(l, him) > 17) girl.root.visible = false;
    } else if (comes && facts.ossa_at === "town" && !girl.root.visible) {
      girl.root.visible = true;
      l.set(rest.x, ground(rest.x, rest.z), rest.z);
    }
    const curious = facts.noticed >= CURIOUS || (!!facts.slip && facts.slip === "name" && said),
      listens = speaker === "Eumaeus" || (!!facts.slip && said),
      face = met ? him : leaving ? him : listens ? e : curious ? him : { x: bench.x - 1.6, z: bench.z + 0.9 };
    let gone = 0;
    if (met) gone = step(girl, l, dt, him);
    else if (asks) gone = far(l, him) > 1.6 ? ossaGoes(him, dt, him, 2.6) : step(girl, l, dt, him);
    else gone = ossaGoes(at, dt, face, facts.ossa_at === "town" || leaving ? 2.7 : 2.6);
    const home = !gone && far(l, bench) < 0.4,
      sits = (home || (leaving && !gone)) && !met && !(listens && curious);
    girl.pose(t + 1.7, gone, dt, speaker === "Ossa", false, sits);
    const weaves = home && sits && !listens && !curious && speaker !== "Ossa";
    // Bent over it and rocking while he works, and bolt upright when he isn't.
    girl.root.rotation.z = weaves ? 0.07 * sin(t * 4.5) : 0;
    if (weaves) {
      girl.head.rotation.x += 0.42;
      girl.head.rotation.y = 0;
      girl.arm.rotation.x -= 0.75 + 0.38 * sin(t * 9);
      girl.right.rotation.x -= 0.75 - 0.38 * sin(t * 9);
    } else if (home && sits && !curious) {
      // Both hands stay where they were on the rim.
      girl.arm.rotation.x -= 0.6;
      girl.right.rotation.x -= 0.6;
    }
    // In his lap while he works, and on the ground once there is more to look at.
    const held = home && sits && !curious,
      a = girl.root.rotation.y;
    if (held) basket.position.set(l.x + 0.62 * sin(a), l.y + 0.34, l.z + 0.62 * cos(a));
    else basket.position.set(bench.x - 0.85, ground(bench.x, bench.z), bench.z + 0.5);
    // Her wares are on her back when she walks, and beside her when she doesn’t.
    pack.position.set(home ? 0.95 : 0, home ? 0.24 : 0.92, home ? -0.35 : -0.62);
    basket.rotation.y = weaves ? basket.rotation.y + dt * 1.1 : basket.rotation.y % tau;
  }

  return {
    asking,
    goals,
    happens,
    /** On the ground before the dogs, until Eumaeus has them off. */
    down: () => playing() === "yard_down",
    rush: () => !!rushed && (!facts.met_dogs || playing() === "yard_through"),
    /** Where he sits, whom he looks at, and how high. */
    seat: () =>
      seat && {
        at: seat === "stool" ? stoolAt : skinAt,
        face: (facts.slip === "name" && said) || facts.doubts ? l : seat === "stool" ? { x: 18.6, z: -47.4 } : e,
        up: seat === "stool" ? 0.34 : 0,
      },
    /** He wants to go somewhere, so he gets up. */
    rise,
    asleep: () => facts.slept || (playing() === "yard_night" && !!facts.slept),
    /** The afternoon goes by as things happen, and never by itself. */
    hour: () =>
      facts.set_out
        ? 0
        : facts.slept || playing() === "yard_night"
        ? 1
        : facts.late
          ? 0.42
          : facts.ossa_at === "back"
            ? 0.22
            : 0,
    update(t: number, dt: number, speaker: string) {
      if (facts.slept && facts.set_out) return;
      skin.visible = facts.welcomed || far(e, bySkin) < 0.5 && facts.met_dogs;
      moveEumaeus(t, dt, speaker);
      moveOssa(t, dt, speaker);
    },
    /** Ossa stays in the picture, since she is what there is to watch. */
    shots(): Shot[] {
      if (!facts.welcomed || !inYardNow() || !atWork()) return [];
      const at = { x: l.x, z: l.z };
      const gap = far(him, l);
      return gap > 11 ? [] : [{ at, share: 0.33, closer: gap < 6.5 ? 1.22 : 1 }];
    },
    state: () => ({
      seat,
      slip: facts.slip,
      said,
      eumaeus: { x: e.x, z: e.z },
      ossa: { x: l.x, z: l.z, visible: girl.root.visible },
    }),
  };
}

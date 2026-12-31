import { Vector3 } from "three";
import { bake, ball, box, cos, cyl, group, scene, sin, tau } from "../../world/art";
import { step, walker, type farmday, type Person } from "../farmday";
import { written, type Asks, type Facts, type SceneName } from "../journey";
import { free, gate, ground, inYard, ledge, type Spot } from "../land";
import { besideFire } from "../farmday";
import type { Shot } from "../camera";
import type { Ossa } from "./ossa";

// The farm on trial (issue #171, experiment 033): every friend who knows him
// makes him stronger, and makes the secret harder to keep. It takes the
// place of what farmday.ts does with the same two men, for every new journey.
// climb.ink has the words. What the player reads is Ossa, who sells baskets and
// carries news. All of her says what she makes of him, also while he answers her:
// she weaves and hardly looks up, or she stops and turns to him, or she leaves the
// basket where it is and comes after him, or she sets off for town.
//
// Eumaeus gives him away because of what he does: he sits down, he walks off, he
// goes to bed. The next morning his son is there, and what Ossa took with her has
// reached him too.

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
  lived: (name: SceneName) => boolean;
  talking: () => boolean;
  stop: () => void;
  /** The dogs come at him. */
  rushed: () => void;
  /** He is asleep, and his son is on his way over the sea. */
  /** He is about to lie down, and could still do something else. */
  evening: () => void;
  morning: () => void;
  son: {
    at: Vector3;
    /** He has reached the yard. */
    here: () => boolean;
    /** Eumaeus is out of sight, on his way to Penelope. */
    left: boolean;
  };
  /** Father and son are alone. */
  alone: () => void;
  /** Eumaeus has said it for him. */
  toldFor: () => void;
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
  across = { x: 21, z: -51.2 },
  /** The bend of the road, out of sight of the yard. */
  bendAt = { x: 12.4, z: -28 };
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

  let seat: Seat | undefined =
      facts.slept && !facts.set_out && far(him, skinAt) < 1.3 ? "ground" : undefined,
    // The dogs: when they saw him, and how far he has walked since.
    rushed = 0,
    walked = 0,
    last = { x: him.x, z: him.z },
    // Since the last time Eumaeus gave him away: where he was, and whether he has
    // sat down.
    since = { x: him.x, z: him.z },
    sat = false,
    // When Eumaeus began to tell his son, and how long he has been by the fire.
    begun = 0,
    greeted = 0,
    // How long nothing has been said.
    quiet = 0,
    before = 0,
    stopAt = 0,
    arrived = 0,
    said = false,
    comes = false,
    following = false,
    sentAt = 0,
    placed = false;

  const inYardNow = () => inYard(him.x, him.z),
    atWork = () =>
      (facts.ossa_at === "yard" || facts.ossa_at === "back") &&
      girl.root.visible,
    slipping = () => ["stool", "cup", "name"].slice(facts.sat_on === "stool" ? 1 : 0),
    left = () => slipping().filter((slip) => !facts.slipped.includes(slip)),
    /** She is here to see it, and hasn't made up her mind. */
    seen = () => facts.claim === "known" && facts.word === "quiet" && atWork();
  /** What Eumaeus does because of what he has just done. */
  const next = () => {
    const could = left();
    if (seat === "ground" && could.includes("stool")) return "stool";
    if (!seat && could.includes("name") && far(him, since) > 3.5) return "name";
    if (!facts.late && (sat || quiet > 9) && could.includes("cup")) return "cup";
  };
  function slips(slip: string) {
    facts.slip = slip;
    said = false;
    arrived = 0;
  }

  const rise = () => {
    // The stool is on the chart as something to walk round.
    if (seat === "stool") Object.assign(him, free({ x: skinAt.x + 0.7, z: skinAt.z + 0.9 }));
    seat = undefined;
  };
  function sit(where: Seat) {
    stage.stop();
    const stayed = seat === where;
    seat = where;
    sat = !stayed;
    if (facts.son) return;
    if (facts.slip === "stool" && said) {
      // A stool he was led to is not one that he chose.
      facts.sat_on ||= where === "stool" ? "given" : where;
      begin(where === "stool" ? "yard_gives" : "yard_covers", e, settle);
    } else if (!facts.sat_on) {
      facts.sat_on = where;
      begin("yard_sits", e);
    } else if (facts.late && where === "ground" && stayed) {
      // A last cup first. There is no way to bed past a friend who knows him.
      if (seen() && left().includes("cup")) slips("cup");
      else {
        stage.evening();
        begin("yard_night", e, stage.morning);
      }
    }
  }
  /** A slip is over, however it went. */
  function settle() {
    said = false;
    arrived = 0;
    since = { x: him.x, z: him.z };
    sat = false;
  }
  const asking: Record<Exclude<Extract<Asks, `yard_${string}`>, "yard_gate">, () => void> = {
    yard_news: () => begin("yard_news", l, () => (sentAt = stage.time())),
    yard_hope() {
      facts.earshot = atWork() && far(l, e) < HEARS;
      begin("yard_hope", e, () => {
        if (facts.claim !== "known" && facts.hoped) stopAt = 1;
        settle();
      });
    },
    yard_proof: () => begin("yard_proof", l),
    yard_name: () => begin("yard_name", l, settle),
    yard_catch: () => begin("yard_catch", l),
    yard_meets: meets,
  };
  const open_ = () => !!facts.trial && facts.welcomed && !facts.slept;

  const goals = [
    {
      at: on(skinAt),
      reach: 1,
      over: 1.15,
      get label() {
        if (facts.son) return written("prompt", "join");
        if (seat !== "ground") return written("prompt", "goatskin");
        return written("prompt", facts.slip ? "stay_down" : "lie_down");
      },
      open: () =>
        facts.son === "greeted" ? !!facts.trial && !facts.set_out && !seat :
        open_() &&
        playing() !== "yard_night" &&
        (seat !== "ground" || (facts.slip === "stool" && said) || (facts.late && !facts.slip && !facts.doubts && !playing())),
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
      stage.rushed();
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
      if (facts.son) withHisSon(t);
      else stage.morning();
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
    else {
      const slip = seen() && next();
      if (slip) slips(slip);
      else if (!facts.late && quiet > 5 && evening()) begin("yard_late");
    }
  }
  /** The morning. He sits with the two of them, and Eumaeus can't bear it. */
  function withHisSon(t: number) {
    if (facts.son !== "greeted") return;
    greeted ||= t;
    if (!stage.lived("yard_meets")) {
      if (seat && t - greeted > 1.2) meets();
    } else if (facts.claim === "known" && !stage.lived("yard_swallows")) {
      if (!begun)
        begin("yard_blurts", undefined, () => (begun = stage.time()));
      // He gets up, and it is said for him. Or he sits there until it has passed.
      else if (!seat) begin("yard_rises", stage.son.at, stage.toldFor);
      else if (t - begun > 5) begin("yard_swallows");
    } else begin("yard_sends", stage.son.at, stage.alone);
  }
  function meets() {
    stage.stop();
    begin("yard_meets", stage.son.at);
  }
  /** There is nothing left to come but the night. */
  const evening = () =>
    facts.word !== "quiet"
      ? facts.word !== "overheard" || stage.time() - sentAt > 14
      : facts.claim === "known"
        ? facts.slips > 0
        : facts.asked && (facts.ossa_at === "back" || (facts.wants_news && quiet > 14));
  /** Eumaeus is giving him away, and it waits on what he does. */
  function gives() {
    if (!said) {
      if (arrived && inYardNow()) {
        said = true;
        begin("yard_slip", e);
      } else if (!inYardNow() && facts.slip === "cup") said = true;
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
      sits = false,
      hugs = false;
    const son = stage.son,
      walk = (at: Spot, face: Spot, pace = 2.9) => (gone = goes(at, dt, face, pace));
    eumaeus.root.visible = !(facts.son && son.left);
    if (facts.son === "ashore") {
      hugs = now === "footsteps" && son.here();
      if (hugs) walk({ x: son.at.x + 0.3, z: son.at.z - 0.85 }, son.at, 5.5);
      else walk(across, now === "morning" ? him : son.at);
      hugs &&= !gone;
    } else if (facts.son === "greeted" || (facts.son && facts.son !== "alone" && facts.son !== "gone" && !facts.shown))
      walk(besideFire, speaker === "Odysseus" ? him : son.at);
    else if (facts.son) {
      if (!talking()) walk(bendAt, bendAt, 3.3);
      son.left ||= far(e, bendAt) < 0.5;
    } else if (now === "yard_down" || now === "yard_through")
      walk({ x: him.x + (him.x > 20 ? -1.6 : 1.6), z: him.z - 0.4 }, him, 6.4);
    else if (!facts.met_dogs)
      walk(now === "yard_ledge" ? { x: 20.9, z: -49.1 } : pens, now === "yard_ledge" ? stoolAt : { x: 25.5, z: -53.5 });
    else if (!facts.welcomed) walk(bySkin, skinAt, 3.6);
    else if (now === "yard_night" || facts.slept) {
      if (!talking()) walk({ x: 23.7, z: -44.9 }, him);
    } else if (now === "yard_hope" && talking()) gone = step(eumaeus, e, dt, him);
    else if (now === "yard_welcome" || now === "yard_sits") walk(bySkin, him);
    else if (facts.slip) {
      // He calls after him from where he is.
      if (said || facts.slip === "name") gone = step(eumaeus, e, dt, him);
      else if (facts.slip === "stool") walk(byStool, seat ? him : stoolAt, 3.4);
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
    eumaeus.pose(t, gone, dt, speaker === "Eumaeus", false, sits, hugs);
    cup.visible = facts.slip === "cup" && !facts.slept;
    if (cup.visible) {
      const a = eumaeus.root.rotation.y;
      cup.position.set(e.x + 0.62 * sin(a), e.y + 1.12, e.z + 0.62 * cos(a));
      eumaeus.arm.rotation.x = eumaeus.right.rotation.x = -0.75;
    }
  }

  function moveOssa(t: number, dt: number, speaker: string) {
    // She was off before it was light.
    if (facts.son) {
      girl.root.visible = basket.visible = false;
      return;
    }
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
    // 0: her baskets. 1: him. 2: she is up and after him. She never hides it.
    const calls = facts.slip === "name" && said,
      cares = facts.noticed >= CURIOUS || calls ? 2 : facts.noticed,
      listens = speaker === "Eumaeus" || (!!facts.slip && said),
      stalks = cares === 2 && atWork() && inYardNow() && !leaving && !facts.slept,
      gap = far(l, him);
    let gone = 0;
    if (asks || (stalks && !met)) {
      // Close enough to see his hands, and no closer until she has a question.
      const near = asks ? 1.6 : following ? 2.9 : 4.1;
      following = !asks && gap > near;
      gone = gap > near ? ossaGoes(him, dt, him, asks ? 2.6 : 2.2) : step(girl, l, dt, listens && !asks ? e : him);
    } else if (met) gone = step(girl, l, dt, him);
    else {
      following = false;
      const face = leaving || cares ? (listens ? e : him) : { x: bench.x - 1.6, z: bench.z + 0.9 };
      gone = ossaGoes(at, dt, face, facts.ossa_at === "town" || leaving ? 2.7 : 2.6);
    }
    const home = far(l, bench) < 0.4,
      sits = !gone && (leaving ? !met : home && cares < 2);
    girl.pose(t + 1.7, gone, dt, speaker === "Ossa" && cares > 0, false, sits);
    // On the bench or on her feet, she goes on with it while he is of no interest.
    const holds = !leaving && cares < 2 && (home || asks || met),
      weaves = holds && !gone && !cares,
      a = girl.root.rotation.y;
    girl.root.rotation.z = weaves ? 0.07 * sin(t * 4.5) : 0;
    if (weaves) {
      girl.head.rotation.x += 0.42;
      girl.head.rotation.y = 0;
      girl.arm.rotation.x -= 0.75 + 0.38 * sin(t * 9);
      girl.right.rotation.x -= 0.75 - 0.38 * sin(t * 9);
    } else if (holds) {
      // Both hands stay where they were on the rim.
      girl.arm.rotation.x -= 0.6;
      girl.right.rotation.x -= 0.6;
    } else if (stalks && !gone) {
      // Leaning in, with her head on one side.
      girl.root.rotation.x = 0.13;
      girl.head.rotation.z = 0.2;
    }
    if (!stalks || gone) girl.root.rotation.x = girl.head.rotation.z = 0;
    // In her hands while she cares for it more than for him, and then forgotten.
    if (holds) basket.position.set(l.x + 0.62 * sin(a), l.y + (sits ? 0.34 : 0.82), l.z + 0.62 * cos(a));
    else basket.position.set(bench.x - 0.85, ground(bench.x, bench.z), bench.z + 0.5);
    // Her wares are on her back when she walks, and beside her when she doesn’t.
    pack.visible = home || leaving || facts.ossa_at === "town" || !atWork();
    pack.position.set(sits && home ? 0.95 : 0, sits && home ? 0.24 : 0.92, sits && home ? -0.35 : -0.62);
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
        face: (facts.slip === "name" && said) || facts.doubts ? l : facts.son && facts.son !== "ashore" ? stage.son.at : seat === "stool" ? { x: 18.6, z: -47.4 } : e,
        up: seat === "stool" ? 0.34 : 0,
      },
    /** He wants to go somewhere, so he gets up. */
    rise,
    asleep: () => facts.slept || (playing() === "yard_night" && !!facts.slept),
    /** The afternoon goes by as things happen, and never by itself. */
    hour: () =>
      facts.set_out || facts.son
        ? 0
        : facts.slept || playing() === "yard_night"
        ? 1
        : facts.late
          ? 0.42
          : facts.ossa_at === "back"
            ? 0.22
            : 0,
    update(t: number, dt: number, speaker: string) {
      // On the road Eumaeus walks with him, and Ossa is in the town.
      if (facts.set_out && (!facts.early || facts.story)) {
        placed = false;
        return;
      }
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

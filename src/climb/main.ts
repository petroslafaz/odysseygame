import * as T from "three";
import { createView } from "../render";
import { bake, ball, box, clamp, group, scene, sin, time } from "../world/art";
import { human } from "../people/actors";
import { athena } from "../people/athena";
import * as sound from "../sound";
import {
  ASKS,
  perform,
  type Asks,
  type Beat,
  looksOld,
  recall,
  written,
  type Facts,
  type Place,
  type SceneName,
} from "./journey";
import {
  farmday,
  hearth,
  lay,
  outside as inTheWind,
  seat,
  step,
  walker,
  type Moment,
} from "./farmday";
import { dropRecorder } from "../ui/drops";
import { steadyClock } from "../ui/steady";
import { frameCounter } from "../ui/framerate";
import { book, reading } from "./book";
import { hisEnemies } from "./caught";
import { courtStory } from "./scenes/court";
import { newFarm } from "./scenes/newfarm";
import { follower, type Shot } from "./camera";
import { FORK, keepJourney, openJourney } from "./save";
import {
  cave,
  chestAt,
  clear,
  cork,
  droving,
  farm,
  free,
  gate,
  goatPath,
  ground,
  growing,
  headland,
  herdAt,
  inYard,
  ledge,
  niche,
  onward,
  pass,
  rounded,
  pool,
  road,
  route,
  survey,
  shepherdAt,
  shepherdFrom,
  shipAt,
  start,
  townGate,
  townSpring,
  townward,
  home,
  argosAt,
  lanewayHouses,
  type Spot,
} from "./land";
import { daylight } from "./evening";
import { boar } from "./herd";
import { ambience, levels, pour, SURF, type Heard } from "./ambience";
import { neighbours } from "./neighbours";
import { flock } from "./wayside";
import { playFrom, saveSlot } from "./from";
import { introduce, introduced, told } from "./intro";
import { nameplates } from "./names";
import { diamonds, wordsOver, type Speaker } from "./marks";
import { unfold } from "./words";
import { lantern } from "./lantern";
import { followHim } from "./seen";
import { doorway, telemachus, type Coming } from "./telemachus";
import { boyAt, weaverAt, bakerAt } from "./upper";
import { ossa } from "./scenes/ossa";
import { newTown } from "./scenes/newtown";
import { torches } from "./scenes/torches";
import { trusted } from "./court";
import { closeEnough, gather, givesWay, goingRound, joins, past, touching } from "./crowd";
import { fireside, waitsAt } from "./fireside";
import { downAt, upstairs, windowAt } from "./upstairs";
import { afterwards, facing, fight } from "./fight";
import { gateway } from "./home";
import { nearby } from "./uproar";
import { penelopeStory } from "./scenes/penelope";
import { build, giftsMoved, yard } from "./scenery";
import { top } from "../world/island";
import "./climb.css";

// The beach, the hill and the day at the farm, with nothing interrupting
// (issues #56 and #59).
// A conversation starts only when he walks up to someone. Anything else he
// sees or overhears fades by itself and never stops the walk.
const { renderer, cam, sun } = createView();
document.body.prepend(renderer.domElement);
const el = (id: string) => document.getElementById(id)!;
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);

// Where the lane first shows him the palace walls above the roofs.
const upperLook = { x: 23.4, z: -73 };
const set = build(),
  outskirts = set.town;
const own = human("king"),
  beggar = human("beggar"),
  // The same two again, upside down under the spring.
  images = [human("king"), human("beggar")],
  shepherd = human("shepherd"),
  goddess = athena(),
  swineherd = human("farmer"),
  herdsman = human("hand"),
  // Out all day with the herd on the slope.
  watcher = human("trader"),
  locals = neighbours(),
  fatted = boar();
watcher.root.position.set(
  herdAt.x - 4.4,
  ground(herdAt.x - 4.4, herdAt.z + 1.6),
  herdAt.z + 1.6,
);
const post = { x: watcher.root.position.x, z: watcher.root.position.z };
shepherd.root.position.set(
  shepherdAt.x,
  ground(shepherdAt.x, shepherdAt.z),
  shepherdAt.z,
);
goddess.root.position.copy(shepherd.root.position);
for (const image of images) image.root.scale.y = -1;
// Where Eumaeus feeds the pigs, and where he lays the empty place.
const atPen = { x: yard.x + 9, z: yard.z - 5.6 },
  atStool = { x: yard.x + 7.2, z: yard.z - 3.6 };
swineherd.root.position.set(atPen.x, farm.y, atPen.z);
const work = farmday(swineherd),
  prince = telemachus(),
  enemies = hisEnemies();
// Eumaeus's cloak, over him for the night.
const cover = group(scene);
ball(cover, "#8f4a2c", 0, 0, 0, 0.62, 0.3, 0.98);
ball(cover, "#b5673a", 0, 0.05, -0.62, 0.5, 0.25, 0.34);
bake(cover, undefined, false);
cover.visible = false;
// Shadows are drawn once, so whoever walks off must not leave one behind.
for (const o of [own, beggar, shepherd, swineherd, herdsman, watcher].map(
  (who) => who.root,
))
  o.traverse((part) => (part.castShadow = false));
fatted.mesh.castShadow = false;
const footprint = group(scene);
box(footprint, "#fff1ce", 0, 0, 0, 0.3, 0.03, 0.3, 0.785);
bake(footprint, new T.MeshBasicMaterial({ vertexColors: true }), false);

// ───────── What he has done, kept on this phone only

const usual = "ithaca-climb@" + location.pathname,
  slot = saveSlot(usual);
const opened = openJourney(usual, slot),
  { facts, lived, named } = opened,
  { x: fromX, z: fromZ } = opened.at ?? start,
  pos = new T.Vector3(fromX, 0, fromZ);
joins(pos);
// He wakes alone. She comes once he has looked over the gold (issue #178).
if (!facts.counted)
  shepherd.root.position.set(
    shepherdFrom.x,
    ground(shepherdFrom.x, shepherdFrom.z),
    shepherdFrom.z,
  );
const shepherdGoes = walker(shepherd),
  shepherdHere = () =>
    !facts.revealed && far(shepherd.root.position, shepherdAt) < 1.6;
let finished = opened.finished;
// The gold: in his arms, then on the floor of the cave until he comes out.
let triedAlone = false,
  carried = false,
  stowed = opened.stowed;
// What a frame did that most frames don't, for the report on frame drops.
let oneOff: string[] = [];
const journey = keepJourney(
  slot,
  opened,
  () => ({
    facts: { ...facts },
    x: pos.x,
    z: pos.z,
    driven,
    lived: [...lived],
    stowed,
    hallLeft: palace.hallLeft(),
  }),
  () => ({ finished, named }),
);
function save() {
  oneOff.push("journey saved");
  journey.save();
}
set.court.keepDoor(!trusted(facts) && !facts.dusk);
Object.assign(pos, free(pos));
pos.y = ground(pos.x, pos.z);
// Whoever sets out from the farm has Eumaeus beside him, wherever he is kept.
if (facts.set_out && !facts.early) {
  const beside = free({ x: pos.x - 1.3, z: pos.z });
  swineherd.root.position.set(beside.x, ground(beside.x, beside.z), beside.z);
}

// ───────── Conversations and passing words

// What he could still say to Eumaeus, and where. climb.ink decides.
let toSay = "";
const consider = () => (toSay = recall(facts)("to_say"));
consider();
let t = 0,
  playing: ReturnType<typeof perform> | undefined,
  beat: Beat | undefined,
  saidAt = 0,
  fadesAt = 0,
  playingName: SceneName | undefined,
  after: (() => void) | undefined,
  partner: T.Vector3 | undefined;
const talking = () => beat?.kind === "speech";
function begin(name: SceneName, who?: T.Vector3, then?: () => void) {
  // Let any words still in the air finish what they set in motion.
  while (playing && !talking()) forward();
  // What he said before the page was closed, if this is that scene.
  const again = journey.begins(name);
  playing = perform(name, facts);
  for (const words of again) {
    let asks = playing.next();
    while (asks && !asks.answers.length) {
      if (!palace.cue(asks.cue)) night.cue(asks.cue);
      asks = playing.next();
    }
    const i = asks?.answers.indexOf(words) ?? -1;
    if (i < 0) {
      // The story has been rewritten since. He is asked after all.
      Object.assign(facts, journey.unsaid());
      playing = perform(name, facts);
      break;
    }
    playing.answer(i);
  }
  playingName = name;
  if (name === "hall")
    for (let i = palace.toldBefore(); i > 0; i--) playing.next();
  if (name !== "lost_in_mist" && !lived.includes(name)) lived.push(name);
  after = then;
  partner = who;
  forward();
}
/** What Argos last did: lift, wag or dies. It stays so. */
let argosDid = "";
function forward() {
  const warned = beat?.warns;
  beat = playing?.next();
  saidAt = t;
  if (playingName === "hall") palace.toldOne();
  if (palace.cue(beat?.cue ?? "")) stop();
  else if (beat?.cue === "tells") night.cue("tells");
  else if (night.cue(beat?.cue ?? "")) stop();
  else if (beat?.cue === "runs") outskirts.runs();
  else if (beat?.cue === "dark") el("veil").classList.add("on");
  else if (beat?.cue) argosDid = beat.cue;
  if (!beat) {
    const then = after;
    if (playingName === "shepherd") journey.remember("mist", pos);
    playing = playingName = after = partner = undefined;
    journey.ends();
    consider();
    save();
    paint();
    then?.();
    return;
  }
  // Long enough to read twice.
  const length = beat.words.split(" ").length;
  fadesAt =
    t +
    (beat.warns
      ? // The words take a second or two to come. Then they stay, walk or not.
        1.6 + Math.max(3.4, length * 0.32)
      : Math.max(3.4, length * 0.42));
  if (beat.kicks) {
    outskirts.kick(t);
    staggered = t;
    sound.thought();
  }
  if (beat.reveals) {
    liftedAt = t;
    set.gifts.flash(t, local(shepherd.root.position));
    sound.divine();
  } else if (beat.warns) {
    // Two in a row are one warning.
    if (!warned) sound.owl();
  } else if (beat.kind === "sight") sound.thought();
  else sound.speech(beat.who);
  if (talking()) stop();
  paint();
}
function reply(i: number) {
  if (!beat?.answers.length) return;
  sound.choose(!!i);
  const was = facts.disguised,
    hid = !facts.shown;
  journey.answers(beat.answers[i]);
  playing!.answer(i);
  forward();
  // A phone can close a page without a word.
  save();
  if ((facts.disguised && !was) || (facts.shown && hid)) {
    set.gifts.flash(t, local(pos));
    sound.divine();
  }
}
// The chest carries the sparkle, and it was moved from the game's beach.
const local = (p: T.Vector3) => p.clone().sub(giftsMoved);
const bubble = { wide: 0, tall: 0 };
// The words now coming into view, if any.
let revealing: { finish: () => void; tick: () => void } | null = null;
function reveal(node: Element, words: string, then?: () => void) {
  revealing?.finish();
  const line = unfold(node, words),
    start = t;
  const finish = () => {
    line.finish();
    if (revealing === me) revealing = null;
    then?.();
  };
  const me = { finish, tick: () => void (line.at(t - start) && finish()) };
  revealing = me;
  me.tick();
}
function paint() {
  revealing?.finish();
  revealing = null;
  oneOff.push("words changed");
  const speech = el("speech");
  speech.hidden = !talking();
  el("sight").classList.toggle("on", beat?.kind === "sight");
  el("aside").classList.toggle("on", beat?.kind === "aside");
  if (!beat) return;
  // The words that are fading keep the look they had.
  if (!talking()) el(beat.kind).classList.toggle("warns", beat.warns);
  if (beat.kind === "sight") reveal(el("sight"), beat.words);
  if (beat.kind === "aside") {
    el("aside").innerHTML = "<b></b><span></span>";
    el("aside").children[0].textContent = beat.who;
    el("aside").children[1].textContent = beat.words;
    bubble.wide = el("aside").offsetWidth;
    bubble.tall = el("aside").offsetHeight;
    reveal(el("aside").children[1], beat.words);
  }
  if (!talking()) return;
  el("speaker").textContent = beat.who;
  el("role").textContent = recall(facts)("role_of", beat.who);
  speech.classList.toggle("mine", beat.who === "Odysseus");
  const asking = beat.answers.length > 0;
  el("next").hidden = asking;
  // The answers take their room from the start, unseen, so the box never
  // grows when they fade in.
  el("answers").hidden = !asking;
  el("answers").classList.remove("ready");
  reveal(el("line"), beat.words, () => {
    el("answers").classList.add("ready");
  });
  el("answers").replaceChildren(
    ...beat.answers.map((words, i) => {
      const b = document.createElement("button");
      b.textContent = words;
      b.onclick = (e) => {
        e.stopPropagation();
        reply(i);
      };
      return b;
    }),
  );
}
el("speech").onclick = () => {
  // A tap meant for the ground must not skip the first words.
  if (revealing) revealing.finish();
  else if (talking() && !beat!.answers.length && t - saidAt > 0.3) forward();
};

// ───────── People and things he can go up to

type Goal = {
  at: T.Vector3;
  reach: number;
  label: string;
  /** How far the words stand over the foot of the thing itself, or over the
   * middle of a head (issue #141). */
  over: number;
  /** Whom they stand on, where he goes to a place beside someone. */
  on?: Pick<Speaker, "at" | "head">;
  open: () => boolean;
  begin: () => void;
};
/** Where he is going, and what happens once he is there. */
type Bound = { at: Spot } & Pick<Goal, "reach" | "begin">;
// Once the mist has lifted she lets him look for a moment before she has more to
// say (issue #165). Whoever she has called back from the steps doesn't wait.
let liftedAt = facts.revealed ? 0 : Infinity;
const hasMore = () =>
  facts.revealed &&
  !facts.advised &&
  !facts.climbed &&
  (lived.includes("call_back") || t > liftedAt + 6);
/** Whoever goes in his own face can come back to her for the other one, until
 * Eumaeus has let him in (issue #179). */
const stillOffers = () =>
  facts.revealed &&
  !facts.disguised &&
  !facts.athena_gone &&
  (facts.advised || facts.climbed);
const chest = new T.Vector3(chestAt.x, 0.1, chestAt.z);
const goals: Goal[] = [
  {
    at: shepherd.root.position,
    reach: 1.75,
    label: written("prompt", "shepherd"),
    over: 2.55,
    open: shepherdHere,
    begin: () => begin("shepherd", shepherd.root.position),
  },
  {
    at: goddess.root.position,
    reach: 1.75,
    label: written("prompt", "athena"),
    over: 2.55,
    open: () => hasMore() || stillOffers(),
    begin: () => asking.athena(),
  },
  {
    at: chest,
    reach: 1.5,
    label: written("prompt", "gifts"),
    over: 1.15,
    open: () =>
      facts.revealed &&
      !facts.gifts_hidden &&
      !triedAlone &&
      !carried &&
      !stowed,
    begin: () => {
      if (facts.athena_gone) {
        begin("gifts");
        triedAlone = true;
      } else carried = true;
    },
  },
];
const argosSpot = new T.Vector3(
  argosAt.x,
  ground(argosAt.x, argosAt.z),
  argosAt.z,
);
function lookAtArgos() {
  stop();
  begin("argos", argosSpot);
}
const argosGoal: Goal = {
  at: argosSpot,
  reach: 2.4,
  label: written("prompt", "hound"),
  over: 1.15,
  open: () => facts.at_town && !facts.at_palace && !talking(),
  begin: lookAtArgos,
};
const herdsmanGoal: Goal = {
  at: herdsman.root.position,
  reach: 2,
  label: written("prompt", "herdsman"),
  over: 2.55,
  open: () =>
    !!facts.hailed &&
    playingName !== "hail" &&
    !facts.met_herdsman &&
    !facts.welcomed &&
    herdsman.root.visible,
  begin: () => begin("herdsman", herdsman.root.position),
};
// ───────── The day at the farm

// By the fire, then lying down beside it. Nothing brings the night but him.
let seated = false,
  asleepAt = 0,
  morning = !!facts.son;
const awhile = () =>
  facts.welcomed && !facts.slept && !seated && !facts.trial;
const eumaeusGoal: Goal = {
    at: swineherd.root.position,
    reach: 1.9,
    label: written("prompt", "eumaeus"),
    over: 2.55,
    open: () =>
      awhile() &&
      playingName !== "farmer" &&
      (toSay === "anywhere" || (toSay === "apart" && !work.earshot())),
    begin: () => {
      facts.earshot = work.earshot();
      asking.farmer();
    },
  },
  farmhandGoal: Goal = {
    at: work.lad,
    reach: 1.9,
    over: 2.55,
    get label() {
      return written(
        "prompt",
        facts.word === "overheard" ? "stop_farmhand" : "farmhand",
      );
    },
    open: () =>
      awhile() &&
      facts.word !== "spread" &&
      (!facts.heard || facts.word === "overheard"),
    begin: () => asking.farmhand(),
  };
goals.push(herdsmanGoal, eumaeusGoal, farmhandGoal, {
  at: new T.Vector3(seat.x, farm.y, seat.z),
  reach: 1.1,
  label: written("prompt", "fire"),
  over: 1.15,
  open: awhile,
  begin: () => asking.fire(),
});
/** He has chosen the night, and that is kept if the page closes before it is over. */
function sleeps() {
  facts.staying = false;
  seated = true;
  begin("night", swineherd.root.position, () => (asleepAt = t));
  journey.settled({ staying: true });
}
/** 0 by day, 1 in the middle of the night. */
const hour = () =>
  trial && leg < 0 && !facts.set_out
    ? trial.hour()
    : facts.dusk
    ? 0.8
    : evening
    ? 0.45
    : leg >= 0
      ? // The day comes up while the ship comes in.
        [1, 0.5, 0.12][leg]
      : playingName === "night" || (asleepAt && !morning)
        ? 1
        : playingName === "fire"
          ? 0.4
          : // Once he has sat down, the day is getting on.
            facts.sat && !morning
            ? 0.25
            : 0;
// ───────── The morning Telemachus comes

// How far the crossing has got: the dark, the bay, the way back up to his
// father. -1 for none of it.
let leg = -1,
  sailedAt = 0,
  haste = false,
  ashoreAt = 0,
  aloneAt = facts.son === "alone" ? 0.01 : 0,
  hugging = false,
  evening = false,
  // Athena, for this one scene. She comes only when father and son are alone.
  visiting = false,
  vanishes = 0,
  cutAt = 0,
  cutTo: (() => void) | undefined;
/** Darkness for half a breath, and then somewhere else. */
function cut(then: () => void) {
  if (cutTo) return;
  cutTo = then;
  cutAt = t + 0.55;
  el("veil").classList.add("on");
}
/** He hails the bay from the ship, and steps off once she is in. */
const atSea = () =>
  playingName === "voyage" &&
  !(facts.son
    ? prince.sea.docked()
    : beat?.kind !== "sight" || prince.sea.hails());
function rest() {
  if (cutTo && t > cutAt) {
    const then = cutTo;
    cutTo = undefined;
    camera.jump();
    then();
    el("veil").classList.remove("on");
  }
  if (cutTo) return;
  if (asleepAt && leg < 0 && t > asleepAt + 3.4) {
    leg = 0;
    sailedAt = t;
    camera.glide(t, 6);
  }
  if (leg === 0) {
    if (!playing && t > sailedAt + (search && searching() ? 5.5 : 3.6))
      begin("voyage", undefined, () => {
        prince.lands();
        ashoreAt = t;
      });
    if (prince.sea.inBay()) {
      leg = 1;
      haste = false;
    }
  }
  if (playingName === "voyage" && beat?.kind === "sight")
    el("sight").classList.toggle("on", t < fadesAt);
  // Up the first steps with his son, and then on ahead of him to the fire.
  if (leg === 1 && ashoreAt && t > ashoreAt + 3.4) {
    leg = 2;
    haste = false;
    camera.glide(t, 6.5);
  }
  if (leg === 2 && !camera.gliding()) {
    leg = -1;
    haste = false;
    ashoreAt = asleepAt = 0;
    morning = true;
    seated = false;
    prince.climbs();
    journey.remember("morning", trial ? pos : seat);
    begin("morning");
  }
  if (evening && !playing && !facts.ended && work.back())
    begin("homeward", swineherd.root.position, () => {
      seated = false;
      endAt = t + 2.5;
    });
}
/** Dusk, by the fire, with Eumaeus on his way up from the palace. */
function atDusk() {
  hugging = false;
  evening = seated = morning = true;
  prince.sits();
  prince.left = false;
  work.returning();
}
const sonLeaves = () =>
  begin("leaves", undefined, () => {
    if (trial) dawnAt = t + 3.4;
    else endAt = t + 3;
  });
const joinGoal: Goal = {
    at: new T.Vector3(seat.x, farm.y, seat.z),
    reach: 1.1,
    label: written("prompt", "join"),
    over: 1.15,
    open: () => facts.son === "greeted" && !seated && !facts.trial,
    begin: () => asking.message(),
  },
  athenaGoal: Goal = {
    at: goddess.root.position,
    reach: 1.75,
    label: written("prompt", "athena"),
    over: 2.55,
    open: () => visiting && facts.son === "alone" && playingName !== "visit",
    begin: () => asking.visit(),
  },
  princeGoal: Goal = {
    at: prince.at,
    reach: 1.9,
    label: written("prompt", "telemachus"),
    over: 2.55,
    open: () => facts.son === "chosen" && !hugging && playingName !== "reveal",
    begin: revealed,
  };
function revealed() {
  begin("reveal", prince.at, () => {
    hugging = true;
    begin("embrace", prince.at, () => {
      if (trial) dawnAt = t + 2.6;
      else cut(atDusk);
    });
  });
}
goals.push(joinGoal, athenaGoal, princeGoal, argosGoal);

// ───────── The fight with Irus: fight.ts moves everyone, and climb.ink has the words
const bout = fight(beggar, (words) => {
  begin(words);
  // How he hit holds, as an answer does, if the page closes on what they say to it.
  if (words === "bout_won") journey.settled({ irus: "light" });
  if (words === "bout_hard") journey.settled({ irus: "hard" });
  save();
});
/** It is the two of them now, and the view stays where it is. */
function fightBegins() {
  bout.starts(set.court.crowd(!facts.away));
  gateway.visible = false;
  pos.set(facing.x, home.y, facing.z);
  save();
}
/** He goes back in, and finds himself by the door again. */
function goesIn() {
  cut(() => {
    bout.ends();
    gateway.visible = true;
    pos.set(afterwards.x, ground(afterwards.x, afterwards.z), afterwards.z);
    turn = Math.PI;
    save();
  });
}
// ───────── The court and the hall: what happens there is in scenes/court.ts
const palace = courtStory(
  {
    facts,
    him: pos,
    house: set.court,
    eumaeus: swineherd.root.position,
    time: () => t,
    begin,
    playing: () => playingName,
    talking,
    heading: () => !!heading,
    stop,
    leaveOff() {
      playing = beat = playingName = after = partner = undefined;
      journey.ends();
      save();
      paint();
    },
    nightfall: (after) => (duskAt = t + after),
    squaresUp() {
      stop();
      journey.remember("irus", pos);
      begin("bout", bout.irus, () => cut(fightBegins));
    },
    fighting: bout.on,
    goesIn,
    irus: bout.irus,
  },
  opened.hallLeft,
);
// ───────── The evening after it: what happens there is in scenes/penelope.ts
const rooms = upstairs(),
  hearthside = fireside(),
  night = penelopeStory({
    facts,
    him: pos,
    house: hearthside,
    begin,
    playing: () => playingName,
    end: (after) => (endAt = t + after),
    ending: () => !!endAt,
    overheard: set.court.tells,
  });
// ───────── The farm on trial: what happens there is in scenes/newfarm.ts
const basketGirl = facts.trial ? ossa() : undefined;
/** When the last morning at the farm on trial is over. */
let dawnAt = 0;
const trial = facts.trial
  ? newFarm({
      facts,
      him: pos,
      eumaeus: swineherd,
      farmhand: work.farmhandHimself,
      ossa: basketGirl!,
      time: () => t,
      begin,
      playing: () => playingName,
      talking,
      stop,
      rushed() {
        sound.bark();
        journey.remember("gate", outside);
      },
      lived: (name) => lived.includes(name),
      evening: () => journey.remember("evening", pos),
      morning: () => (asleepAt ||= t),
      son: prince,
      alone() {
        aloneAt = t;
        journey.remember("alone", pos);
      },
      toldFor: revealed,
    })
  : undefined;
/** The suitors' men are up there, looking for the ships he made up. */
const search = trial && torches(),
  searching = () => facts.story === "landed" && facts.word !== "spread";
// And the morning after it, in scenes/newtown.ts.
const morningAfter = basketGirl
  ? newTown({
      facts,
      him: pos,
      ossa: basketGirl,
      son: prince.son,
      begin,
      playing: () => playingName,
      stop,
    })
  : undefined;
if (trial) work.lad.y = -50;
/** What the farm came to is settled as he sets out, so the servants' door waits. */
const setsOut = () =>
  begin("setout", swineherd.root.position, () =>
    set.court.keepDoor(!trusted(facts)),
  );
/** Morning, at the gate of the farm, facing the way he came, with Eumaeus beside him. */
function downToTown() {
  facts.set_out = true;
  evening = seated = hugging = visiting = false;
  morning = true;
  aloneAt = 0;
  prince.left = true;
  trial?.rise();
  swineherd.root.visible = true;
  const at = free({ x: gate.x + 0.4, z: gate.z + 2.6 });
  pos.set(at.x, ground(at.x, at.z), at.z);
  path = [];
  swineherd.root.position.set(at.x - 1.3, ground(at.x - 1.3, at.z), at.z);
  consider();
  journey.remember("road", pos);
  save();
  setsOut();
}
// Everyone is made by now: the people he and the others go round. The boar is
// as good as a man.
// The cook is on the chart already, and fills her doorway.
gather([
  ...[own, beggar, ...images].map((who) => who.root.position),
  set.court.cook,
]);
joins(goddess.root.position, 0.45, () => goddess.root.visible);
joins(fatted.mesh.position, 0.45, () => fatted.mesh.visible);
/** Where he sits in the house, if he is sitting. */
const seatInside = () =>
  night.seat() ?? (facts.set_out ? undefined : trial?.seat());
goals.push(...palace.goals, ...night.goals, ...(trial?.goals ?? []));
/** The men have gone home, and he waits where the fire is. */
function nightFalls() {
  stop();
  facts.dusk = true;
  set.court.keepDoor(false);
  pos.set(waitsAt.x, ground(waitsAt.x, waitsAt.z), waitsAt.z);
  turn = Math.PI;
  journey.remember("dusk", pos);
  save();
  // It is dark before he can see it, so nothing fades while he looks.
  turned = day(9, pos.y, hour(), morning) || turned;
}
// He closed the page somewhere in between.
if (facts.slept && !facts.son && !(trial && facts.set_out)) {
  asleepAt = 0.01;
  seated = !trial;
}
if (["alone", "chosen", "gone"].includes(facts.son)) prince.left = true;
let heading: Bound | undefined;
const camera = follower(cam),
  { screen } = camera;

function comesToGate() {
  visiting = true;
  goddess.root.position.set(doorway.x, ground(doorway.x, doorway.z), doorway.z);
}
/** Every scene that asks him something, with whom he faces and what follows it.
 * A page closed after his answer opens on the same scene again, so each has to
 * be able to begin from here, without him walking up to anyone. */
const asking: Record<Asks, () => void> = {
  athena: () => {
    const own = !facts.disguised;
    begin("athena", goddess.root.position, () => {
      if (!own || !facts.disguised || !facts.climbed) return;
      // They met a man with another face, so whatever they said to him then the
      // journal lets go. They can meet this one.
      for (const met of ["well", "goat_boy", "spring", "town_road"] as const)
        if (lived.includes(met)) lived.splice(lived.indexOf(met), 1);
      save();
    });
  },
  dogs: () =>
    begin("dogs", swineherd.root.position, () =>
      begin("gate", swineherd.root.position),
    ),
  farmer: () => begin("farmer", swineherd.root.position),
  farmhand: () => begin("farmhand", work.lad),
  fire() {
    stop();
    seated = true;
    begin("fire", swineherd.root.position, () => {
      if (!facts.staying) {
        seated = false;
        return;
      }
      facts.staying = false;
      journey.remember("evening", { x: seat.x, z: seat.z });
      sleeps();
    });
  },
  message() {
    stop();
    seated = true;
    begin("message", prince.at, () => {
      seated = false;
      aloneAt = t;
      journey.remember("alone", { x: seat.x, z: seat.z });
    });
  },
  visit() {
    if (!visiting) comesToGate();
    begin("visit", goddess.root.position, () => {
      vanishes = t + 1.2;
      if (facts.son !== "chosen") sonLeaves();
    });
  },
  melanthius: () =>
    begin("melanthius", outskirts.herder, () => outskirts.leads()),
  ...palace.asking,
  ...night.asking,
  yard_news: () => trial?.asking.yard_news(),
  yard_hope: () => trial?.asking.yard_hope(),
  yard_proof: () => trial?.asking.yard_proof(),
  yard_name: () => trial?.asking.yard_name(),
  yard_catch: () => trial?.asking.yard_catch(),
  yard_meets: () => trial?.asking.yard_meets(),
  yard_gate: () => morningAfter?.asking.yard_gate(),
};
/** What was about to follow when the page was closed: the last card, Eumaeus at
 * the gate, the night, his son leaving, his first
 * words with Eumaeus in the morning, or the ones they set out with. */
function goesOn() {
  if (facts.bore === "knew") outskirts.left();
  if (facts.caught) el("veil").classList.add("on");
  if (stowed) chest.set(niche.x, 0.1, niche.z - 0.55);
  if (!finished && (facts.met_nurse || facts.caught)) endAt = t + 2.5;
  if (facts.rebuked && !facts.dusk) duskAt = t + 2.5;
  // What he had just decided holds, whether or not he would go back to them.
  const scene = ASKS.find((name) => name === journey.cutOff());
  if (scene) return asking[scene]();
  if (facts.met_dogs && !facts.welcomed && !trial)
    begin("gate", swineherd.root.position);
  if (facts.staying) sleeps();
  if (facts.son === "alone" && lived.includes("visit")) sonLeaves();
  // His last morning at the farm was over.
  if (!finished && !facts.set_out && ["gone", "known"].includes(facts.son)) dawnAt = t + 1.5;
  if (facts.son === "ashore" && !facts.early && !lived.includes("morning")) {
    journey.remember("morning", trial ? pos : seat);
    begin("morning");
  }
  if (
    facts.set_out &&
    !facts.early &&
    !facts.met_goatherd &&
    !facts.at_town &&
    !lived.includes("setout")
  )
    setsOut();
}

// ───────── Walking. Tap a place, or hold a thumb down and steer.

const pace = 3.63,
  // A chest of gold is heavy.
  stepping = () => (carried ? pace * 0.72 : pace);
let path: Spot[] = [],
  finger: { x: number; y: number; since: number; moved: boolean } | undefined,
  span = 0,
  still = 0,
  strides = 0;
const fingers = new Map<number, { x: number; y: number }>(),
  keys = new Set<string>();
function stop() {
  path = [];
  heading = undefined;
  finger = undefined;
  keys.clear();
}
const canvas = renderer.domElement;
const spread = () => {
  const [a, b] = fingers.values();
  return b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
};
canvas.onpointerdown = (e) => {
  if (e.button || talking()) return;
  if (bout.on()) {
    if (cutTo) return;
    canvas.setPointerCapture(e.pointerId);
    bout.draw();
    return;
  }
  // A tap moves the crossing along.
  if (leg >= 0) {
    if (leg === 1 && playing && !atSea()) {
      if (t - saidAt > 0.6) forward();
    } else haste = true;
    return;
  }
  canvas.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  span = spread();
  finger =
    fingers.size === 1
      ? { x: e.clientX, y: e.clientY, since: performance.now(), moved: false }
      : undefined;
};
canvas.onpointermove = (e) => {
  const f = fingers.get(e.pointerId);
  if (!f) return;
  if (finger && Math.hypot(e.clientX - f.x, e.clientY - f.y) > 0) {
    finger.moved ||=
      Math.hypot(e.clientX - finger.x, e.clientY - finger.y) > 12;
    if (finger.moved) Object.assign(finger, { x: e.clientX, y: e.clientY });
  }
  Object.assign(f, { x: e.clientX, y: e.clientY });
  if (fingers.size === 2) {
    const now = spread();
    if (span) camera.pinch(now / span);
    span = now;
  }
};
const steering = () =>
  !!finger && (finger.moved || performance.now() - finger.since > 220);
canvas.onpointerup = canvas.onpointercancel = (e) => {
  if (bout.on()) {
    if (e.type === "pointerup") bout.strike();
    else bout.rests();
  }
  fingers.delete(e.pointerId);
  const f = finger;
  if (f && e.type === "pointerup" && !steering()) tap(f.x, f.y);
  else if (f) path = [];
  finger = undefined;
};
canvas.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    camera.pinch(Math.exp(-e.deltaY * 0.0012));
  },
  { passive: false },
);
function tap(x: number, y: number) {
  if (offer?.touched(x, y)) {
    el("action").click();
    return;
  }
  // A finger on someone's diamond means him, not the ground behind his head.
  const marked = news.under(x, y);
  if (marked) {
    goToHear(marked);
    return;
  }
  const reach = Math.max(34, innerWidth * 0.08);
  const goal = goals.find((g) => {
    if (!g.open()) return false;
    const s = screen(g.at, g.at === chest ? 0.4 : 1);
    return Math.hypot(s.x - x, (s.y - y) * 0.7) < reach;
  });
  // His body means the same: some are heard from a place that is not beside them.
  const touched = goal ? undefined : news.touched(x, y, screen);
  if (goal) approach(goal);
  else if (touched) goToHear(touched);
  else {
    heading = undefined;
    getsUp();
    const to = camera.under(x, y);
    // Tapping the water brings him to the side he can see himself from.
    path = way(
      far(to, pool) < pool.r + 0.5
        ? { x: pool.x, z: pool.z - pool.r - 0.35 }
        : to,
    );
  }
}
/** Goes to where someone with something new to say is heard. */
function goToHear(who: Speaker) {
  approach(
    goals.find((g) => g.at === who.at && g.open()) ?? {
      at: who.stand ?? who.at,
      reach: who.reach ?? 1.9,
      // What he has to say begins by itself, once he is near.
      begin: () => {},
    },
  );
}
function approach(goal: Bound) {
  if (far(pos, goal.at) < goal.reach) {
    goal.begin();
    return;
  }
  getsUp();
  heading = goal;
  path = way(goal.at);
}
el("action").onclick = () => {
  const goal = beside();
  if (goal && !talking()) goal.begin();
};
/** The nearest of what he can do from here, since the words stand on it. */
const beside = () => {
  let found: Goal | undefined;
  for (const g of goals)
    if (
      g.open() &&
      far(pos, g.at) < Math.min(g.reach + 0.75, found ? far(pos, found.at) : Infinity)
    )
      found = g;
  return found;
};
const arrows: Record<string, [number, number]> = {
  w: [0, -1],
  arrowup: [0, -1],
  s: [0, 1],
  arrowdown: [0, 1],
  a: [-1, 0],
  arrowleft: [-1, 0],
  d: [1, 0],
  arrowright: [1, 0],
};
addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  if (reading()) return;
  if (talking()) {
    if ((key === " " || key === "enter" || key === "e") && !e.repeat)
      if (!beat!.answers.length && !(e.target instanceof HTMLButtonElement))
        forward();
  } else if (bout.on()) {
    if (key === " " && !e.repeat && !cutTo) {
      e.preventDefault();
      bout.draw();
    }
  } else if (key in arrows) {
    path = [];
    heading = undefined;
    keys.add(key);
  } else if (key === "e") el("action").click();
});
addEventListener("keyup", (e) => {
  if (e.key === " ") bout.strike();
  keys.delete(e.key.toLowerCase());
});
addEventListener("blur", () => {
  keys.clear();
  bout.rests();
});

// How much the camera flattens the ground.
const slant = 28 / Math.hypot(28, 31);
let turn = 0,
  side = 1;
/** What has come of it all, on the last card. */
function theEnd() {
  const town = facts.at_palace,
    failed = facts.caught,
    [title, words] = recall(facts)(
      failed
        ? "caught_card"
        : town
          ? "town_card"
          : "ending_card",
    ).split(" / ");
  el("ending").textContent = title;
  el("comes").textContent = words;
  const [head, next] = recall(facts)("what_next").split(" / "),
    strong = document.createElement("b");
  strong.textContent = head;
  el("continued").replaceChildren(strong, " " + next);
  el("setout").hidden = town || failed;
  el("onward").hidden = !town;
  el("goback").hidden = !failed;
  el("stay").hidden = failed;
  (el("onward") as HTMLAnchorElement).href = "old/?after=" + facts.ended;
  el("end").hidden = !finished;
}
// He goes round people. If he is ever hemmed in between them he may squeeze by,
// so that nobody can shut him in.
let hemmedIn = 0,
  held = false,
  strayed = false;
const roomFor = (p: Spot) =>
  pass(pos, p) && (!!facts.revealed || !outOfBay(p));
/** One stride. He slides along whatever he can't climb. */
function stride(x: number, z: number, size: number, charted = false) {
  const angle = Math.atan2(x, z);
  if (hemmedIn < 0.6) {
    const to = {
        x: pos.x + Math.sin(angle) * size,
        z: pos.z + Math.cos(angle) * size,
      },
      next = past(pos, to, undefined, roomFor);
    held = !next;
    if (!next) return 0;
    if (goingRound(pos)) {
      turn = Math.atan2(next.x - pos.x, next.z - pos.z);
      pos.x = next.x;
      pos.z = next.z;
      return size;
    }
  }
  // He keeps going round the same side, so that he doesn't dither.
  for (const by of [
    0, 0.25, 0.5, 0.8, 1.1, 1.4, -0.25, -0.5, -0.8, -1.1, -1.4,
  ]) {
    const lean = by * side;
    const go = size * Math.cos(lean * 0.8),
      next = {
        x: pos.x + Math.sin(angle + lean) * go,
        z: pos.z + Math.cos(angle + lean) * go,
      };
    // A charted way was checked whole, so short strides along it are safe.
    if (!charted && !pass(pos, next)) continue;
    if (!facts.revealed && outOfBay(next)) {
      if (!lost && !playing) {
        lost = true;
        begin("lost_in_mist");
      }
      return 0;
    }
    pos.x = next.x;
    pos.z = next.z;
    turn = angle + lean;
    if (by < 0) side = -side;
    return go;
  }
  return 0;
}
let lost = false;
const outOfBay = (p: Spot) => ground(p.x, p.z) > 0.5 || p.z < -5.2;
/** At the farm on trial he gets up as soon as he wants to be somewhere else. */
function getsUp() {
  if (trial?.seat() && !talking() && !asleepAt && (!facts.slept || facts.son) && playingName !== "yard_night")
    trial.rise();
}
function walk(dt: number) {
  // A thumb still on the glass must not fight the walk to his place by the hound.
  if (playingName === "argos") {
    path = [];
    heading = undefined;
    return 0;
  }
  // He sees the stool, and her, from where he stands.
  if (bout.on() || palace.holds()) {
    path = [];
    heading = undefined;
    return 0;
  }
  if (keys.size || steering()) getsUp();
  if (talking() || seated || seatInside() || hugging || leg >= 0) return 0;
  if (facts.caught || playingName === "caught") return 0;
  let x = 0,
    z = 0;
  for (const key of keys) {
    x += arrows[key][0];
    z += arrows[key][1];
  }
  if (steering()) {
    path = [];
    heading = undefined;
    // The way his thumb lies from his feet on the glass. The ground under the
    // thumb would rise and fall as he walked, and bend his line.
    // Measured from where he stands once the camera has caught up with him.
    const feet = camera.settled(pos, 0.3);
    x = finger!.x - feet.x;
    z = (finger!.y - feet.y) / slant;
    if (Math.hypot(x, z) < 16) return 0;
  }
  if (x || z) {
    // On a path he follows it, until he plainly means to leave it.
    const next = onward(pos, x, z);
    return next
      ? stride(next.x - pos.x, next.z - pos.z, stepping() * dt)
      : stride(x, z, stepping() * dt);
  }
  if (heading && far(pos, heading.at) < heading.reach) {
    const goal = heading;
    stop();
    goal.begin();
    return 0;
  }
  if (!path.length) {
    heading = undefined;
    return 0;
  }
  return along(stepping() * dt);
}
const way = (to: Spot) => rounded(pos, route(pos, to));
/** Along his way by this much. A bend neither stops him nor costs him ground. */
function along(size: number) {
  let gone = 0;
  while (path.length && size - gone > 0.0001) {
    const to = path[0],
      left = far(pos, to);
    if (left < 0.001) {
      path.shift();
      continue;
    }
    // Going round someone took him off the way that was looked over.
    if (goingRound(pos)) strayed = true;
    else if (strayed) {
      strayed = false;
      path = way(path[path.length - 1]);
      continue;
    }
    const step = stride(
      to.x - pos.x,
      to.z - pos.z,
      Math.min(left, size - gone),
      true,
    );
    // Whoever he has come up against is standing where he was going.
    if (closeEnough(pos, to)) path.shift();
    else if (step < 0.0001) {
      // Someone may be about to move. A wall won't.
      if (!goingRound(pos)) path = [];
      break;
    }
    gone += step;
  }
  if (path.length === 1 && far(pos, path[0]) < 0.05) path = [];
  return gone;
}
/** The stool drives him back, away from Antinous. */
function drivenBack(dt: number) {
  const hurt = t - set.court.hitAt();
  if (hurt < 0 || hurt > 0.45) return;
  const from = set.court.chief,
    gap = far(pos, from) || 1,
    size = 5.2 * (1 - hurt / 0.45) * dt,
    to = {
      x: pos.x + ((pos.x - from.x) / gap) * size,
      z: pos.z + ((pos.z - from.z) / gap) * size,
    };
  turn = Math.atan2(from.x - pos.x, from.z - pos.z);
  if (pass(pos, to)) Object.assign(pos, to);
}
/** The height he walks at. The ground is made of small slopes, and he would
 * bob on every one of them. */
const footing = (x: number, z: number) =>
  (2 * ground(x, z) +
    ground(x + 0.5, z) +
    ground(x - 0.5, z) +
    ground(x, z + 0.5) +
    ground(x, z - 0.5)) /
  6;

// ───────── Things that happen because of where he is

const above = goatPath.getPointAt(0.74),
  bend = road.getPointAt(0.72);
// A long time ago, if he had already run when the page was closed.
let shouted = -1000;
// When Athena left the beach.
let goneAt = facts.athena_gone ? 0.01 : 0,
  dogsAt = 0,
  endAt = 0,
  duskAt = 0,
  // When Melanthius's boot landed.
  staggered = -9;

// He gets a few steps past the gate before the dogs have him.
const scented = () =>
  inYard(pos.x, pos.z) && pos.x > 12 && pos.z < gate.z - 2.6;
// Where he last stood before he came into the yard.
const outside: Spot = { x: gate.x, z: gate.z + 2 };
const looking = (p: Spot, near: number) => still > 0.7 && far(pos, p) < near;
const inCave = () =>
  !facts.gifts_hidden && far(pos, cave) < 2.6 && pos.z < cork.shut.z;
function gifts() {
  if (carried && far(pos, niche) < 1.25) {
    carried = false;
    stowed = true;
    chest.set(niche.x, 0.1, niche.z - 0.55);
    sound.bronze();
  }
  // He won't climb with a chest in his arms. He leaves it where he stands.
  if (carried && pos.y > 0.85) {
    carried = false;
    chest.copy(pos);
  }
  // She shuts it behind him.
  if (stowed && !playing && pos.z > cork.shut.z + 2) {
    set.nymphs.seal();
    begin("gifts");
    stowed = false;
  }
  if (carried) {
    chest.set(
      pos.x + 0.62 * sin(own.root.rotation.y),
      pos.y + 0.62,
      pos.z + 0.62 * Math.cos(own.root.rotation.y),
    );
    set.place(chest, own.root.rotation.y, true);
  } else set.place(chest, stowed ? 0.1 : -0.4, false);
}
// How far off the road to town he starts to think of where it goes. He walks fast,
// and it should be read before he is past the bend.
const ASIDE = 9;
// How far he was from the foot of the steps, and how long he is given to turn back.
let wasGone = 0,
  thinksUntil = 0;
/** Athena goes for his son once he is hidden and the gold is, or he has climbed
 * without hiding it. For a man in his own face she waits until Eumaeus has let him
 * in, so that he can come back to her (issue #179). */
function athenaLeaves() {
  if (facts.athena_gone || playing || !facts.revealed) return;
  if (
    !facts.welcomed &&
    !(facts.disguised && (facts.gifts_hidden || (facts.climbed && pos.y > 1)))
  )
    return;
  facts.athena_gone = true;
  goneAt = t + 0.5;
  save();
  if (pos.y > 1) return;
  set.gifts.flash(t, local(goddess.root.position));
  sound.divine();
}
// When he woke, and how long he is left to walk over to the gold by himself.
let wokeAt: number | undefined;
/** The treasure as he wakes, and the gold. */
function onTheBeach() {
  wokeAt ??= t;
  if (!facts.counted && !facts.revealed && !playing)
    if (far(pos, chest) < 2.4 || t > wokeAt + 7) begin("treasure");
  if (!facts.revealed || facts.climbed) return;
  const quiet = !playing || (!talking() && !beat?.warns && t - saidAt > 2.4);
  if (!facts.gold_told && quiet && far(pos, chest) < 2.2) begin("gold");
}
function notice(dt: number) {
  gifts();
  onTheBeach();
  athenaLeaves();
  if (!inYard(pos.x, pos.z)) Object.assign(outside, { x: pos.x, z: pos.z });
  // At the foot of the steps he can still turn round, so what he would be leaving
  // undone comes to him there. If someone is still speaking, it waits until that
  // can be read. He has not left while it is owed, nor until he has had a moment
  // to think, and never while he is on his way back down.
  const gone = far(pos, road.getPointAt(0)),
    further = gone > wasGone || gone > 17,
    onHill = facts.revealed && !facts.climbed && !carried && pos.y > 0.4,
    owed: SceneName | undefined = !onHill
      ? undefined
      : !facts.advised
        ? lived.includes("call_back")
          ? undefined
          : "call_back"
        : facts.gifts_hidden || stowed || lived.includes("gold_left")
          ? undefined
          : "gold_left";
  wasGone = gone;
  if (owed && (!playing || (!talking() && !beat?.warns && t - saidAt > 2.4)))
    begin(owed);
  if (playingName === "call_back" || playingName === "gold_left")
    thinksUntil = t + 2.5;
  // Whoever has come as far as the well or the boy has left the beach.
  const met = far(pos, locals.boy) < 5 || far(pos, locals.woman) < 4;
  if (
    onHill &&
    pos.y > 1 &&
    !owed &&
    !beat?.warns &&
    (met || (further && t > thinksUntil))
  ) {
    journey.remember("hill", { x: 1, z: 0.6 });
    begin("leave_beach");
  }
  if (far(pos, above) < 3) facts.way = "goat";
  if (far(pos, bend) < 3) facts.way = "road";
  if (!trial && !facts.met_dogs && !dogsAt && scented()) {
    stop();
    dogsAt = t + 0.95;
    sound.bark();
  }
  if (dogsAt && t > dogsAt) {
    dogsAt = 0;
    journey.remember("gate", outside);
    asking.dogs();
  }
  if (endAt && t > endAt) {
    endAt = 0;
    finished = true;
    save();
    theEnd();
  }
  if (dawnAt && t > dawnAt && !cutTo) {
    dawnAt = 0;
    cut(downToTown);
  }
  if (duskAt && t > duskAt) {
    duskAt = 0;
    cut(nightFalls);
  }
  if (!playing && !facts.saw_cave && inCave() && still > 0.9) begin("cave");
  rest();
  // Athena comes to the gate when nobody else is left to see her.
  if (
    aloneAt &&
    !visiting &&
    (prince.left || t > aloneAt + 9) &&
    facts.son === "alone"
  ) {
    comesToGate();
    set.gifts.flash(t, local(goddess.root.position));
    sound.divine();
  }
  if (vanishes && t > vanishes) visiting = false;
  goesAlone();
  if (trial && !facts.set_out && !cutTo) trial.happens(dt);
  palace.crosses();
  // Words in the air don't hold him up in the town. The next person speaks over them.
  const wordsDone = !playing || (!talking() && t - saidAt > 1.2);
  if (facts.bore === "knew") {
    // Nothing else matters now. They are at the gate, or on the road behind him.
    if (!facts.caught && wordsDone && !cutTo && enemies.meet(pos)) {
      stop();
      begin("caught", enemies.antinous, () => (endAt = t + 0.8));
    }
    return;
  }
  if (facts.set_out && wordsDone && !endAt) {
    if (facts.dusk) night.happens();
    else if (facts.met_goatherd && morningAfter?.happens()) return;
    else if (
      !facts.met_goatherd &&
      (looksOld(facts) ? outskirts.near(pos) : outskirts.knows(pos))
    ) {
      stop();
      // To a man in his own face he says nothing, and runs.
      if (looksOld(facts)) asking.melanthius();
      else begin("melanthius", outskirts.herder);
    } else if (
      !facts.at_town &&
      !(facts.met_goatherd && morningAfter?.here()) &&
      (far(pos, townGate) < 3.6 ||
        (pos.x < townGate.x + 1.2 && Math.abs(pos.z - townGate.z) < 6))
    ) {
      // He walks on while it fades. No card stops him here any more.
      begin("town_edge");
    } else if (facts.at_town) {
      if (!facts.met_baker && !morningAfter?.here() && far(pos, bakerAt) < 3.8)
        begin("baker");
      else if (!facts.met_weaver && far(pos, weaverAt) < 3.6) begin("weaver");
      else if (!facts.met_lad && far(pos, boyAt) < 3.6) begin("lad");
      else if (
        !facts.saw_hall &&
        !morningAfter?.here() &&
        far(pos, upperLook) < 3.2
      )
        begin("upper");
      // Argos is not met by walking past. He is looked at, or he is left.
      else if (!facts.at_palace && looking(argosAt, 2.6)) lookAtArgos();
      else if (facts.at_palace) palace.happens();
    }
  }
  // The man at the fork calls out to whoever comes by, whichever way he then goes.
  // Whoever spoke before him is heard first, unless it is only a line in passing
  // that has been up for a while.
  const heard = !playing || (!talking() && !beat?.warns && t - saidAt > 2.4);
  if (
    !facts.hailed &&
    facts.climbed &&
    herdsman.root.visible &&
    !dogsAt &&
    heard &&
    far(pos, herdsman.root.position) < 7
  )
    begin("hail");
  // So does the boy on the goat path. Each way up has its warning (issue #179).
  if (
    !facts.met_boy &&
    facts.climbed &&
    !dogsAt &&
    heard &&
    far(pos, locals.boy) < 4.4
  ) {
    shouted = t;
    begin("goat_boy");
  }
  if (playing || dogsAt || !facts.climbed) return;
  if (facts.son === "ashore" && leg < 0) {
    if (inYard(pos.x, pos.z)) {
      if (prince.near()) begin("footsteps");
    } else if (!facts.passed && far(pos, prince.at) < 3.4) begin("passing");
    if (playing) return;
  }
  // What he would be leaving behind comes to him once, and he walks on or not.
  if (
    facts.welcomed &&
    far(pos, townward) < ASIDE &&
    !lived.includes("east_road") &&
    mayGoAlone()
  ) {
    begin("east_road");
    return;
  }
  if (
    awhile() &&
    !facts.observed &&
    work.atFire(t) &&
    far(pos, swineherd.root.position) < 7
  )
    begin("prayer");
  // He looks where he has stopped to look, and once is enough.
  // The woman speaks if he comes to the well.
  if (!facts.met_woman && looking(locals.woman, 2.9)) {
    begin("well");
    if (facts.disguised) pour();
  } else if (!facts.saw_face && looking(pool, 3.4) && pos.z < pool.z - 1.4)
    begin("spring");
  else if (!facts.saw_ship && looking(headland, 2.2)) begin("headland");
  else if (
    !lived.includes("town_road") &&
    !facts.welcomed &&
    far(pos, townward) < ASIDE
  )
    begin("town_road");
  else if (!trial && !facts.watched && !facts.met_dogs && looking(ledge, 1.8))
    begin("ledge");
}

/** The road to town is open to him from the beach on (issue #92). Not while his
 * son stands waiting for an answer, and not once they know each other. */
const mayGoAlone = () =>
  !facts.ended && ["", "ashore", "greeted", "alone"].includes(facts.son);
/** Past the bend he is on his way to town, alone. Back on this side of it he is
 * not, and the farm goes on where he left it. In the court it is settled. */
function goesAlone() {
  if (!facts.climbed || talking() || !mayGoAlone()) return;
  // What the fork has to say is finished first, unless he is nearly at the spring.
  if (!facts.set_out && pos.x > (beat?.warns ? 57 : 47)) {
    // The last place where he can turn round in his own face (issue #179). What he
    // thinks there comes to him again if he has to come back to it.
    if (!looksOld(facts))
      journey.remember("fork", FORK, ["town_road", "east_road"]);
    begin("go_alone");
  }
  // The goatherd knows him. There is no turning back from that.
  else if (facts.bore === "knew") {
    if (pos.z > -17 || (pos.x < 48 && pos.z > -50)) enemies.hunt(pos);
  } else if (facts.early && pos.x < 45 && pos.z > -50) {
    facts.early = facts.set_out = false;
    facts.turned_back = true;
    consider();
    save();
  }
}

// ───────── The others

/** Eumaeus feeds the pigs until the dogs bark. Then he comes out to them. */
function comesOut(dt: number, speaks: boolean) {
  const guest = { x: pos.x + (pos.x > farm.x ? -1.75 : 1.75), z: pos.z - 0.5 },
    near = facts.met_dogs && talking(),
    laying = playingName === "ledge" && beat?.words.startsWith("There");
  const gone = step(
    swineherd,
    // Until he has crouched or called, the dogs have him to themselves.
    playingName === "dogs" ? { x: pos.x + 1.9, z: pos.z - 5.4 } : near ? guest : laying ? atStool : atPen,
    dt,
    near || facts.met_dogs
      ? pos
      : laying
        ? { x: yard.x + 6.4, z: yard.z - 4.2 }
        : { x: yard.x + 12, z: yard.z - 8 },
    near ? 6 : 2.9,
  );
  swineherd.pose(t, gone, dt, speaks);
}
/** On the road, Eumaeus keeps a little behind him and to the side, and waits
 * for an old man who is slow. */
const trails = walker(swineherd);
function escort(dt: number, speaks: boolean) {
  const p = swineherd.root.position,
    // At the stable doors he stands off to the east, clear of the hound.
    atDoors =
      playingName === "argos" || (facts.at_palace && far(pos, argosAt) < 6),
    post = palace.eumaeusAt(),
    behind = post
      ? post
      : atDoors
      ? { x: pos.x + 1.9, z: pos.z + 0.7 }
      : {
          x: pos.x - 1.7 * sin(turn) + 1.2 * Math.cos(turn),
          z: pos.z - 1.7 * Math.cos(turn) - 1.2 * sin(turn),
        },
    close = !post && far(p, pos) < (talking() ? 2.6 : 2.3);
  const gone = close
    ? 0
    : trails(
        clear(behind.x, behind.z) ? behind : { x: pos.x, z: pos.z },
        dt,
        pos,
        far(p, pos) > 5 ? 4.4 : 2.9,
      );
  if (!gone) {
    if (!post) givesWay(p, dt);
    const a = Math.atan2(pos.x - p.x, pos.z - p.z) - swineherd.root.rotation.y;
    swineherd.root.rotation.y +=
      Math.atan2(sin(a), Math.cos(a)) * (1 - Math.exp(-dt * 6));
  }
  swineherd.pose(t, gone, dt, speaks);
}
function others(dt: number) {
  const speaker = beat && beat.kind !== "sight" ? beat.who : "";
  locals.update(
    t,
    dt,
    pos,
    facts.disguised,
    !facts.disguised && facts.met_boy && t - shouted,
    speaker,
  );
  if (facts.son && facts.met_boy && !facts.disguised) locals.boyGone();
  // He finishes his thought before she comes.
  const comes = facts.counted && playingName !== "treasure";
  shepherd.root.visible =
    !facts.revealed && (comes || far(shepherd.root.position, shepherdFrom) > 0.4);
  shepherd.pose(
    t,
    shepherd.root.visible && comes ? shepherdGoes(shepherdAt, dt, pos, 2.2) : 0,
    dt,
    speaker === "Shepherd",
  );
  goddess.update(
    t,
    pos,
    speaker === "Athena",
    !visiting &&
      (!facts.revealed || (!!goneAt && t > goneAt)),
  );
  const coming: Coming = {
    t,
    dt,
    him: pos,
    facts,
    scene: playingName,
    speaker,
    hugging,
    dusk: evening,
    atSea: leg >= 0,
  };
  const hunted = !!search && leg >= 0 && searching();
  if (search) search.update(t, hunted);
  prince.sea.unwatched = hunted;
  if (search) set.lurking.waits(!searching());
  // She lies off until the shore has been seen.
  prince.sea.update(t, hunted && t < sailedAt + 7 ? dt * 0.15 : dt, leg >= 0, !!ashoreAt);
  prince.update(coming);
  const moment = (goal: Goal): Moment => ({
    t,
    dt,
    him: pos,
    facts,
    scene: playingName,
    talking: talking(),
    speaker,
    sought: heading === goal,
    asleep: !!asleepAt,
    sent: prince.eumaeus(coming),
  });
  if (trial) {
    trial.update(t, dt, speaker);
    morningAfter?.update(t, dt, speaker);
    work.farmhandHimself.person.root.visible = false;
  }
  else work.farmhand(moment(farmhandGoal));
  // He is back with his pigs by nightfall, as in Homer.
  if (facts.dusk) swineherd.root.visible = false;
  else if (facts.set_out && !facts.early) escort(dt, speaker === "Eumaeus");
  // On trial, he has already moved with Ossa.
  else if (!trial && facts.welcomed && playingName !== "gate")
    prince.left = work.eumaeus(moment(eumaeusGoal)) || prince.left;
  else if (!trial) comesOut(dt, speaker === "Eumaeus");
  outskirts.update(t, dt, pos, speaker, facts.bore, talking());
  enemies.update(
    t,
    dt,
    pos,
    facts.bore === "knew" && outskirts.gone(),
    speaker,
    talking(),
  );
  set.upper.update(
    t,
    dt,
    pos,
    speaker,
    facts.bore,
    // They have heard from Ossa that he jumped off a pirate ship.
    facts.story === "silent" ? "spread" : facts.word,
    facts.at_palace && !argosDid ? "dies" : argosDid,
  );
  set.court.update(t, dt, pos, {
    facts,
    speaker,
    cue: palace.did(),
    carrying: facts.jug === "carried",
    maidComes: palace.maidComes(),
    fighting: bout.on(),
    rise: palace.rise(),
  });
  const indoors = far(pos, home) < 40;
  if (indoors && facts.in_court) nearby();
  rooms.update(t, dt, indoors, facts.queen_heard && !facts.word_sent);
  if (bout.on()) bout.update(dt, speaker);
  else bout.stands(t, dt, palace.irusWaits(), pos, speaker === "Irus");
  hearthside.update(t, dt, pos, night.evening(speaker));
  // The dogs were made for the game's yard, so tell them where he is in it.
  const inTheirs = new T.Vector3(pos.x - yard.x, top, pos.z - yard.z);
  const rush = trial ? trial.rush() : !!dogsAt || playingName === "dogs";
  sound.dogsHold(rush);
  const theirs = (p: Spot) => new T.Vector3(p.x - yard.x, top, p.z - yard.z),
    // They know the boy, and they know a god when they see one.
    mood =
      facts.son === "ashore" && leg < 0 && prince.near()
        ? "welcome"
        : visiting
          ? "visit"
          : "farm";
  for (const dog of set.dogs)
    dog.update(
      t,
      dt,
      mood,
      rush,
      inTheirs,
      theirs(prince.at),
      theirs({ x: 13, z: -51.4 }),
      theirs(doorway),
    );
}
// The day's boar rests at the fork on its way to the suitors, so that nobody who
// takes the road can miss it. It goes on once he has walked on or asked about it.
const wayDown = droving.getLength(),
  spot = new T.Vector3();
let driven = opened.driven;
// He is there before the first frame, or he would call from the middle of the bay.
droving.getPointAt(clamp(driven / wayDown), herdsman.root.position);
function drive(dt: number) {
  const man = herdsman.root,
    // Whoever leaves the farm for the town in his own face is hailed as well, so
    // nobody takes that road unwarned (issue #179).
    seen =
      facts.climbed &&
      (!facts.welcomed || (!facts.disguised && !facts.hailed)) &&
      driven < wayDown;
  man.visible = fatted.mesh.visible = fatted.shadow.visible = seen;
  const beside = far(pos, man.position),
    talks = partner === man.position && !!playing;
  let gone = 0;
  if (seen) {
    const calls = playingName === "hail",
      waits =
        !facts.hailed || calls || (!facts.met_herdsman && beside < 14);
    if (!talks && !waits && heading !== herdsmanGoal) gone = dt * 1.5;
    driven += gone;
    const along = (s: number) => droving.getPointAt(clamp(s / wayDown), spot);
    const lead = along(driven + 1.9),
      hog = fatted.mesh;
    hog.rotation.y = Math.atan2(
      lead.x - hog.position.x || 0.01,
      lead.z - hog.position.z || 0.01,
    );
    hog.position.set(lead.x, ground(lead.x, lead.z), lead.z);
    hog.position.y += gone ? 0.05 * Math.abs(sin(t * 9)) : 0;
    hog.rotation.z = gone ? 0.05 * sin(t * 9) : 0;
    fatted.shadow.position.set(lead.x, hog.position.y + 0.05, lead.z);
    const p = along(driven),
      ahead = Math.atan2(hog.position.x - p.x, hog.position.z - p.z),
      wants =
        talks || calls || (!gone && beside < 7) ? Math.atan2(pos.x - p.x, pos.z - p.z) : ahead,
      a = wants - man.rotation.y;
    man.position.set(p.x, ground(p.x, p.z), p.z);
    man.rotation.y +=
      Math.atan2(Math.sin(a), Math.cos(a)) * (1 - Math.exp(-dt * 8));
  }
  herdsman.pose(t, gone, dt, beat?.who === "Herdsman");
  // The man with the herd lifts a hand to a beggar. He puts himself between a
  // lord and the pigs, and says nothing.
  const close = facts.climbed && far(pos, post) < 6.5,
    guarding = close && !facts.disguised;
  const beyond = far(pos, herdAt) || 1,
    between = (from: number, to: number) =>
      from + ((to - from) / beyond) * Math.min(1.9, beyond * 0.6);
  const stepped = step(
    watcher,
    guarding
      ? { x: between(pos.x, herdAt.x), z: between(pos.z, herdAt.z) }
      : post,
    dt,
    close ? pos : { x: post.x + 4, z: post.z - 0.4 },
  );
  watcher.pose(t, stepped, dt, false, close && facts.disguised);
}
function odysseus(dt: number, gone: number) {
  const a = turn - own.root.rotation.y;
  own.root.rotation.y +=
    Math.atan2(Math.sin(a), Math.cos(a)) * (1 - Math.exp(-dt * 14));
  const speaks = beat?.kind === "speech" && beat.who === "Odysseus",
    lying = asleepAt
      ? true
      : playingName === "night"
        ? beat?.kind === "sight"
        : !!trial && facts.slept && !facts.set_out && !facts.son,
    crouch = !!trial?.down() || (playingName === "gate" && !facts.called) || (seated && !lying) || (!lying && !!seatInside());
  cover.visible = lying;
  if (lying) {
    const a = own.root.rotation.y;
    cover.position.set(
      pos.x - 0.85 * sin(a),
      pos.y + 0.42,
      pos.z - 0.85 * Math.cos(a),
    );
    cover.rotation.y = a;
  }
  if (bout.on()) {
    own.root.visible = false;
    for (const image of images) image.root.visible = false;
    return;
  }
  const atPool = far(pos, pool) < 5.5,
    hurt = t - set.court.hitAt(),
    lurch =
      t - staggered < 0.9
        ? Math.sin(((t - staggered) / 0.9) * Math.PI)
        : hurt > 0 && hurt < 0.9
          ? 1.6 * Math.sin((hurt / 0.9) * Math.PI)
          : 0,
    // Without a night's sleep the stool puts him on the ground.
    floored = !facts.slept && hurt > 0.1 && hurt < 3;
  // Whichever face Athena has given him last.
  const old = looksOld(facts) && !(facts.aged && hugging && (facts.shown || !trial || !facts.disguised));
  [own, beggar].forEach((body, i) => {
    body.root.visible = old === !!i;
    body.root.position.copy(pos);
    body.root.rotation.y = own.root.rotation.y;
    body.pose(t, gone, dt, speaks, false, crouch || floored, hugging);
    lay(body, lying);
    if (seatInside()) body.root.position.y += trial?.seat()?.up ?? 0.34;
    body.root.rotation.order = "YXZ";
    body.root.rotation.z = 0.22 * lurch;
    body.root.rotation.x += 0.1 * lurch;
    const image = images[i];
    image.root.visible = atPool && body.root.visible;
    image.root.position.set(pos.x, 2 * (pool.y - 0.1) - pos.y, pos.z);
    image.root.rotation.y = own.root.rotation.y;
    image.pose(t, gone, dt);
  });
}

// ───────── The mist, the light, and what the camera is told

let mist = facts.revealed ? 0 : 1;
// The mist round him, painted once. Painting it anew at every step, as large as
// the screen, was too much for a phone. It reaches this many times as far as he
// can see.
const MURK = 6.5,
  fog = document.querySelector<HTMLCanvasElement>("#mist canvas")!;
{
  const g = fog.getContext("2d")!,
    half = fog.width / 2,
    far = g.createRadialGradient(half, half, 0, half, half, half);
  far.addColorStop(0.55 / MURK, "#d4eeeb00");
  far.addColorStop(1 / MURK, "#cfe9ea99");
  far.addColorStop(2.2 / MURK, "#d9eeeef2");
  g.fillStyle = far;
  g.fillRect(0, 0, fog.width, fog.height);
}
/** Where the row at the top of the page ends, lower where it clears a clock. */
let ceiling = 56;
function resize() {
  ceiling =
    document.querySelector("header")!.getBoundingClientRect().top + 44;
  camera.resize();
  bout.resize();
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
  renderer.setSize(innerWidth, innerHeight);
}
addEventListener("resize", resize);
/** What is to be seen in what he is living through now. */
function shots() {
  const list: Shot[] = [
    ...night.shots(),
    ...palace.shots(),
    ...(trial?.shots() ?? []),
    ...(morningAfter?.shots() ?? []),
  ];
  // Two men asleep, one of them outside.
  if (asleepAt || playingName === "night")
    list.push({
      at: { x: inTheWind.x, y: farm.y, z: inTheWind.z },
      share: 0.42,
      across: 12.5,
    });
  // At the stable doors the hound is what he looks at. The view comes in close
  // on him and the two of them, as it did in the older game.
  if (
    playingName === "argos" ||
    (facts.at_palace && far(pos, argosAt) < 5 && pos.x > home.x + 11.4)
  )
    list.push({
      at: {
        x: argosAt.x + 0.5,
        y: ground(argosAt.x, argosAt.z),
        z: argosAt.z,
      },
      share: 0.8,
      closer: 1.5,
    });
  // On the headland and the ledge there is something further off to see.
  if (still > 0.35 && far(pos, headland) < 2.4)
    list.push({
      at: { x: shipAt.x, y: 0, z: shipAt.z },
      share: 0.5,
      across: 15.5,
    });
  else if (still > 0.35 && far(pos, ledge) < 2 && !facts.welcomed)
    list.push({
      at: { x: atStool.x, y: farm.y, z: atStool.z },
      share: 0.6,
      across: 17.5,
    });
  return list;
}
/** The ship, and then the bay, while he sleeps. */
function atTheShip() {
  if (leg !== 0 && leg !== 1) return;
  const { x, z, wide } = prince.sea.view(
    ashoreAt ? t - ashoreAt : 0,
    prince.at,
  );
  const ship = { x, y: 0.6 + (ashoreAt ? prince.at.y : 0), z, wide };
  return search && searching() ? search.view(ship, t - sailedAt) : ship;
}
const follow = (dt: number, snap = false) =>
  camera.follow(
    dt,
    {
      t,
      him: pos,
      still,
      talking: talking(),
      partner: talking() || night.close() ? partner : undefined,
      shots: shots(),
      away: atTheShip(),
    },
    snap,
  );
sun.position.set(-32, 92, 16);
sun.target.position.set(15, 6, -33);
Object.assign(sun.shadow.camera, {
  left: -52,
  right: 52,
  top: 52,
  bottom: -52,
  near: 1,
  far: 220,
});
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.mapSize.set(4096, 4096);
sun.shadow.normalBias = 0.04;
const day = daylight(sun);
const sky = scene.children.find((o) => o instanceof T.HemisphereLight) as T.HemisphereLight;
const shine = lantern();
if (facts.gifts_hidden) set.nymphs.seal(1);

// ───────── What the page shows

/** Where he stands. climb.ink has its name. */
function placeNow(): Place {
  if (leg === 0 && t > sailedAt + 3) return "sea";
  if (leg === 1) return "bay";
  if (!facts.revealed) return "unknown";
  if (inCave()) return "cave";
  if (inYard(pos.x, pos.z)) return "farm";
  const inside = palace.place();
  if (inside) return inside;
  if (facts.set_out && far(pos, argosAt) < 6) return "stable_doors";
  if (facts.set_out && far(pos, townGate) < 9) return "town_wall";
  if (facts.set_out && pos.z < -66 && pos.x > 24 && pos.x < 44)
    return "town";
  if (facts.set_out && pos.z < -66 && pos.x <= 24 && pos.x > -6)
    return "below_palace";
  if (facts.set_out && far(pos, townSpring) < 6)
    return "road_spring";
  if (facts.set_out && pos.x > 47) return "road";
  if (far(pos, townward) < 5) return "road";
  if (far(pos, pool) < 7) return "pool";
  if (far(pos, headland) < 3) return "headland";
  return pos.y > 0.9 ? "hill" : "bay";
}
// Whoever has a name to show. Where someone is in the story, he is in one of
// these places and not the other.
const inTown = () => facts.set_out,
  names = nameplates(
    [
      {
        id: "shepherd",
        at: shepherd.root.position,
        here: () => shepherd.root.visible,
        matters: true,
        says: "Shepherd",
      },
      {
        id: "athena",
        at: goddess.root.position,
        here: () => facts.revealed && goddess.root.visible,
        matters: true,
      },
      {
        id: "eumaeus",
        at: swineherd.root.position,
        here: () => swineherd.root.visible,
        matters: true,
      },
      {
        id: "farmhand",
        at: work.lad,
        here: () => !inTown() && work.seen(),
        matters: true,
        says: "Farmhand",
      },
      ...(basketGirl
        ? [
            {
              id: "ossa",
              at: basketGirl.person.root.position,
              here: () => basketGirl.person.root.visible,
              matters: true,
              says: "Ossa",
            },
          ]
        : []),
      {
        id: "herdsman",
        at: herdsman.root.position,
        here: () => herdsman.root.visible,
        says: "Herdsman",
      },
      { id: "woman", at: locals.woman, here: () => true, says: "Woman at the well" },
      {
        id: "goat_boy",
        at: locals.boy,
        here: () => locals.boySeen(),
        up: 2.1,
        says: "Goat boy",
      },
      {
        id: "telemachus",
        at: prince.at,
        here: () => prince.son.root.visible,
        matters: true,
        says: "Telemachus",
      },
      {
        id: "melanthius",
        at: outskirts.herder,
        here: () => inTown() && !outskirts.gone(),
        matters: true,
        says: "Melanthius",
      },
      { id: "melanthius", at: enemies.melanthius, here: enemies.here, matters: true },
      { id: "antinous", at: enemies.antinous, here: enemies.here, matters: true },
      { id: "weaver", at: set.upper.weaver, here: inTown, says: "Weaver" },
      { id: "baker", at: set.upper.baker, here: inTown, says: "Baker" },
      { id: "lad", at: set.upper.boy, here: inTown, up: 2.1 },
      ...palace.people,
      ...night.people,
    ],
    (who) => recall(facts)("name_of", who),
    screen,
    named,
  );
// Whoever has something he hasn't heard. Only on the beach, in the court and in
// the hall so far (issue #120).
const unheard: Speaker[] = [
    { id: "shepherd", at: shepherd.root.position, news: shepherdHere },
    {
      id: "athena",
      at: goddess.root.position,
      news: () => hasMore() || (facts.climbed && stillOffers()),
    },
    ...palace.unheard,
    ...night.unheard,
  ],
  news = diamonds(unheard, ({ at, head }) =>
    head ? screen(head.getWorldPosition(spot), 0.8) : screen(at, 2.75),
  );
/** The words over what he stands beside. */
const words = wordsOver(el("action"));
let offer: ReturnType<typeof words> | undefined;
function offered(goal: Goal | undefined) {
  const action = el("action");
  action.hidden = !goal;
  if (goal && action.textContent !== goal.label)
    action.textContent = goal.label;
  const head = screen(pos, 1.9),
    feet = screen(pos);
  const { at, head: hers }: Pick<Speaker, "at" | "head"> = goal?.on ?? goal ?? { at: pos };
  offer = words(
    !goal
      ? undefined
      : {
          at,
          top: hers
            ? screen(hers.getWorldPosition(spot), goal.over)
            : screen(at, goal.over),
          foot: screen(at),
          clear: [
            { left: head.x - 14, right: head.x + 14, top: head.y, bottom: feet.y },
            ...(beat?.kind === "aside" && spoken ? [spoken] : []),
          ],
          faces: names.faces(at),
        },
  );
}
/** Where the speech bubble is now. */
let spoken: { left: number; top: number; right: number; bottom: number },
  namedAt = 0;
function nameThem() {
  const dt = Math.min(0.3, t - namedAt);
  namedAt = t;
  const head = screen(pos, 1.9),
    feet = screen(pos);
  const hushed =
      !!intro ||
      !!cutTo ||
      leg >= 0 ||
      !!asleepAt ||
      hugging ||
      playingName === "argos" ||
      palace.bare() ||
      bout.on() ||
      (facts.caught && !talking()) ||
      !el("end").hidden,
    floor =
      innerHeight - (talking() ? 300 : beat?.kind === "sight" ? 190 : 80),
    bubble = beat?.kind === "aside" ? spoken : undefined;
  names.update({
    dt,
    him: pos,
    place: placed ?? "",
    line: beat?.words ?? "",
    speaker: beat && beat.kind !== "sight" ? beat.who : "",
    quiet: talking() || night.close(),
    // Nothing is written over the ship, the dark, his sleep, an embrace, the
    // hound, the stool or the last card.
    hushed,
    bubble,
    his: {
      left: head.x - 14,
      right: head.x + 14,
      top: head.y,
      bottom: feet.y,
    },
    ceiling,
    floor,
    marks: offer ? [...news.boxes(), offer] : news.boxes(),
    offered: offer?.at,
  });
  news.update({
    dt,
    him: pos,
    calm: !hushed && !talking() && !palace.heardOut() && !night.heardOut(),
    ceiling,
    floor,
    bubble,
    named: names.top,
    offer,
  });
}
let taught = facts.revealed;
/** The place that the page names now. */
let placed: Place | undefined;
function labels() {
  const now = placeNow();
  if (now !== placed) {
    placed = now;
    el("place").textContent = written("place", now);
  }
  // The button shows what he hears, not what was asked for.
  const on = String(sound.sounding());
  if (el("audio").ariaPressed !== on) el("audio").ariaPressed = on;
  const close =
    talking() || heading || dogsAt || seated ? undefined : beside();
  taught ||= strides > 2.5;
  const fights = bout.on();
  if (fights)
    el("hint").textContent = written("prompt", bout.tooSoft() ? "strike_longer" : "strike");
  document.body.classList.toggle("fights", fights);
  el("hint").classList.toggle(
    "on",
    fights ? bout.waits() && !facts.irus && !cutTo : !taught && !close && !beat && t > 0.8,
  );
  if (beat?.kind === "aside") {
    // In the house, over whoever is speaking, as his name is.
    const who =
      night.speaks(beat.who) ??
      palace.speaks(beat.who) ??
      {
        Athena: goddess.root.position,
        "Woman at the well": locals.woman,
        "Goat boy": locals.boy,
        Farmhand: work.lad,
        Ossa: basketGirl?.person.root.position,
        Spearman: morningAfter?.spearman,
        Gatekeeper: outskirts.keeper,
        ...(trial && { Baker: set.upper.baker }),
        Odysseus: pos,
        Melanthius: outskirts.herder,
        Telemachus: leg < 0 || ashoreAt ? prince.at : prince.sea.bow,
      }[beat.who] ?? swineherd.root.position;
    const s = screen(who, who === prince.sea.bow ? 0 : 2.7),
      half = bubble.wide / 2 + 10;
    let left = clamp(s.x, half, innerWidth - half);
    let top = clamp(s.y, ceiling + 28 + bubble.tall, innerHeight - 90);
    // Never over Odysseus himself. Then it goes below the speaker instead.
    const his = screen(pos, 2.4).y,
      feet = screen(pos).y;
    if (top > his && top - bubble.tall < feet) {
      // On trial Ossa has to be seen while others speak, so the words go
      // to the foot of the page, unless they are clear of Odysseus where they are.
      if (!trial || facts.set_out || !inYard(pos.x, pos.z))
        top = Math.max(feet, screen(who).y) + bubble.tall + 14;
      else if (Math.abs(left - screen(pos).x) < half + 14) {
        left = innerWidth / 2;
        top = innerHeight - 60;
      }
    }
    // At the stable doors the words sit low, like a thought, and leave the hound clear.
    // So they do in the fight.
    if (playingName === "argos" || fights) {
      left = innerWidth / 2;
      top = innerHeight - 90;
    }
    spoken = {
      left: left - bubble.wide / 2,
      right: left + bubble.wide / 2,
      top: top - bubble.tall,
      bottom: top,
    };
    // Moved, not laid out again, or the whole page is measured every frame.
    el("aside").style.transform =
      `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px)`;
  }
  offered(close);
  nameThem();
  const veil = el("mist");
  veil.hidden = mist < 0.01;
  if (!veil.hidden) {
    const s = screen(pos, 0.9);
    const clear = Math.min(innerWidth, innerHeight) * (0.34 + 0.4 * (1 - mist));
    fog.style.transform = `translate(${s.x}px, ${s.y}px) scale(${(clear * MURK) / 500})`;
    veil.style.opacity = String(mist);
  }
}
// Sound is off until he asks for it, as in the game. Once he has, it plays even
// on a muted iPhone. The price is an icon in the Dynamic Island while it is on.
// An iPhone also refuses sound after a drag, and steering is a drag, so when he
// comes back every touch asks again until it plays.
const kept = usual + ":sound";
let audible = false,
  wanted = false;
try {
  wanted = localStorage.getItem(kept) === "true";
} catch {
  // Nothing was kept.
}
function hearing(on: boolean) {
  const session = (navigator as { audioSession?: { type: string } })
    .audioSession;
  if (session) session.type = on ? "playback" : "auto";
  if (audible !== on) audible = sound.toggle();
  if (on) sound.wake();
  // Let it fade, then let go of the phone's speaker and its icon.
  else setTimeout(() => !audible && sound.rest(true), 900);
}
el("audio").onclick = () => wantSound(!(audible && sound.sounding()));
/** He has said whether he wants sound, and that is kept. */
function wantSound(on: boolean) {
  wanted = on;
  hearing(wanted);
  try {
    localStorage.setItem(kept, String(wanted));
  } catch {
    // He will have to ask again next time.
  }
}
function touched(e: Event) {
  // The buttons speak for themselves.
  if (intro?.asking || !wanted || el("audio").contains(e.target as Node)) return;
  if (audible) sound.wake();
  else hearing(true);
}
for (const type of ["pointerup", "touchend", "click", "keyup"])
  addEventListener(type, touched, true);
document.addEventListener(
  "visibilitychange",
  () => sound.away(document.hidden),
);
let leaving = false;
/** Opens the page again on what is kept now. Leaving must not write over it. */
function reopen() {
  leaving = true;
  location.reload();
}
const pages = book(() => ({ facts, lived, marks: journey.marks() }), {
  back: (mark) => {
    journey.goBack(mark);
    reopen();
  },
  afresh: () => {
    journey.replace();
    reopen();
  },
  opened: () => {
    drops.paint();
    stop();
    save();
  },
});
el("again").onclick = pages.restart;
/** Back to the fork, after the suitors have had him. */
el("goback").onclick = () => {
  const fork = journey.marks().find((mark) => mark.name === "fork");
  if (!fork) return;
  journey.goBack(fork);
  reopen();
};
el("stay").onclick = () => (el("end").hidden = true);
/** Morning. He leaves the farm for town, and the road past it is open. */
el("setout").onclick = () => {
  el("end").hidden = true;
  finished = false;
  if (cutTo) return;
  cut(downToTown);
};
addEventListener("pagehide", () => !leaving && save());

// ───────── Time

const hear = ambience();
const heard = (gone: number): Heard => ({
  // While he sleeps, the sound is of wherever the ship is.
  him: leg === 0 || leg === 1 ? camera.look : pos,
  t,
  gone,
  still,
  indoors: inCave(),
  hearth,
  hushed: facts.struck,
  goats: flock,
});
let savedAt = 0,
  // The sun has moved, so the shadows need drawing again.
  turned = false;
function live(passed: number) {
  // A tap hurries the ship along, and never skips over him.
  const dt = haste ? passed * 3.5 : passed;
  t += dt;
  time.value = t;
  revealing?.tick();
  mist += ((facts.revealed ? 0 : 1) - mist) * Math.min(1, dt * 1.1);
  turned =
    day(
      dt,
      pos.y,
      hour(),
      // The sun comes round while he sleeps, before the view leaves him.
      morning || leg >= 0 || (!!asleepAt && t > asleepAt + 1),
    ) || turned;
  const gone = walk(dt);
  drivenBack(dt);
  if (held) hemmedIn += dt;
  else if (hemmedIn < 0.6 || !touching(pos)) hemmedIn = 0;
  held = false;
  // Nobody walks through him while he stands about, either.
  if (hemmedIn < 0.6 && !seated && !seatInside() && !hugging && !asleepAt && leg < 0 && playingName !== "argos")
    givesWay(pos, dt, roomFor);
  strides += gone;
  still = gone ? 0 : still + dt;
  const y = footing(pos.x, pos.z);
  pos.y += (y - pos.y) * (1 - Math.exp(-dt * 11));
  // At the spring he looks down at the water.
  if (still > 0.4 && far(pos, pool) < 3.4)
    turn = Math.atan2(pool.x - pos.x, pool.z - pos.z);
  if (partner && (talking() || hugging))
    turn = Math.atan2(partner.x - pos.x, partner.z - pos.z);
  // He stands beside the hound, not over him, so that the dog is in the picture.
  if (playingName === "argos") {
    pos.x += (argosAt.x + 2 - pos.x) * Math.min(1, dt * 2.2);
    pos.z += (argosAt.z + 1.3 - pos.z) * Math.min(1, dt * 2.2);
    turn = Math.atan2(argosAt.x - pos.x, argosAt.z - pos.z);
  }
  // He goes out to Irus, so that the two of them stand side by side.
  if (playingName === "bout") {
    pos.x += (facing.x - pos.x) * Math.min(1, dt * 3);
    pos.z += (facing.z - pos.z) * Math.min(1, dt * 3);
  }
  // He hears her, and turns to where she is.
  if (playingName === "listens" || playingName === "rebuke") {
    const she = playingName === "listens" ? windowAt : downAt;
    turn = Math.atan2(she.x - pos.x, she.z - pos.z);
  }
  if (seated) {
    pos.x += (seat.x - pos.x) * Math.min(1, dt * 5);
    pos.z += (seat.z - pos.z) * Math.min(1, dt * 5);
    turn = Math.atan2(hearth.x - pos.x, hearth.z - pos.z);
  }
  const sits = seatInside();
  if (sits) {
    path = [];
    pos.x += (sits.at.x - pos.x) * Math.min(1, dt * 5);
    pos.z += (sits.at.z - pos.z) * Math.min(1, dt * 5);
    turn = Math.atan2(sits.face.x - pos.x, sits.face.z - pos.z);
  }
  if (playing && !talking()) {
    // Walking on lets go of a thought. Overheard words carry on.
    if (beat?.kind === "sight" && !beat.warns && gone && t - saidAt > 1.4) fadesAt = t;
    if (t >= fadesAt && !atSea()) forward();
  }
  notice(dt);
  others(dt);
  drive(dt);
  odysseus(dt, gone);
  followHim(pos);
  set.gifts.update(t, dt, facts.gifts_hidden);
  set.nymphs.update(t, dt, inCave());
  set.update(t, dt, pos, !!trial || facts.watched || facts.welcomed);
  sound.pigsNearby(
    Math.min(
      far(pos, herdAt) - 3,
      Math.max(0, far(pos, { x: gate.x, z: gate.z - 6 }) - 6),
    ),
  );
  const end = path[path.length - 1];
  footprint.visible = !!end && !talking();
  if (end) {
    footprint.position.set(end.x, ground(end.x, end.z) + 0.1, end.z);
    footprint.rotation.y = t;
    footprint.scale.setScalar(0.8 + 0.15 * sin(t * 6));
  }
  hear(heard(gone));
  if (t - savedAt > 3 && gone) {
    savedAt = t;
    save();
  }
}
// The scripted check walks for minutes without waiting for the picture. It
// asks for a frame when it wants to look.
const checking = new URLSearchParams(location.search).has("check");
let last = 0,
  frames = 0;
const steady = steadyClock();
const count = frameCounter(el("fpsToggle"), el("fps"));
const counted = { shapes: 0, pictures: 0, shaders: 0 };
function firsts() {
  const { memory, programs } = renderer.info,
    now = {
      shapes: memory.geometries,
      pictures: memory.textures,
      shaders: programs?.length ?? 0,
    };
  for (const kind of ["shapes", "pictures", "shaders"] as const) {
    if (now[kind] > counted[kind]) oneOff.push("new " + kind);
    counted[kind] = now[kind];
  }
}
const drops = dropRecorder(
  {
    toggle: el("dropsToggle"),
    copy: el("dropsCopy") as HTMLButtonElement,
    text: el("drops") as HTMLTextAreaElement,
    display: el("fps"),
  },
  usual + ":drops",
  () => ({
    // The camera's own moves are listed apart from the place they start from.
    place: written("place", placeNow()) + (camera.gliding() || leg >= 0 ? ", camera moving" : ""),
    doing: [
      `(${pos.x.toFixed(0)}, ${pos.z.toFixed(0)})`,
      leg >= 0
        ? ["out to the ship", "into the bay", "back up the hill"][leg]
        : talking()
          ? "talking"
          : still
            ? "standing"
            : "walking",
      hour() > 0.7 ? "night" : hour() > 0.2 ? "half dark" : "day",
      ...(playingName ? ["scene " + playingName] : []),
    ].join(", "),
  }),
  () => [
    navigator.userAgent,
    `Screen ${innerWidth} × ${innerHeight} at ${devicePixelRatio}x, drawn at ${canvas.width} × ${canvas.height}`,
    "Build " + import.meta.url.split("/").pop(),
  ],
);
/** Draw everything on the island once, while the loading screen is up. What is
 * first drawn in the middle of a camera move holds it up. */
function rehearse() {
  const hidden: T.Object3D[] = [],
    culled: T.Object3D[] = [];
  scene.traverse((o) => {
    if (!o.visible) hidden.push(o);
    if (o.frustumCulled) culled.push(o);
  });
  for (const o of hidden) o.visible = true;
  for (const o of culled) o.frustumCulled = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.render(scene, cam);
  for (const o of hidden) o.visible = false;
  for (const o of culled) o.frustumCulled = true;
  survey();
  // The first search for a way is the slowest by far. Let nobody wait for it.
  for (const { at } of goals) route(at, gate);
}
let intro: ReturnType<typeof introduce> | undefined;
function frame(now: number) {
  if (!frames) rehearse();
  const began = performance.now();
  const paused = reading() || !!intro;
  count(now, paused);
  drops.begins(now, paused);
  const dt = steady(clamp((now - last) / 1000, 0, 0.1));
  last = now;
  // The island is covered, so it isn't drawn.
  if (intro) return intro.tick(dt);
  // Time stands still while he reads.
  if (!reading()) {
    live(dt);
    follow(dt, !frames);
  }
  labels();
  shine(camera.look);
  renderer.shadowMap.needsUpdate = frames++ < 1 || turned;
  if (turned) oneOff.push("shadows redrawn");
  turned = false;
  if (bout.on()) {
    // The light goes as they fall quiet.
    sun.intensity *= bout.light();
    sky.intensity *= 0.4 + 0.6 * bout.light();
  }
  renderer.render(scene, bout.on() ? bout.cam : cam);
  firsts();
  drops.drew(() => ({
    triangles: renderer.info.render.triangles,
    calls: renderer.info.render.calls,
    code: performance.now() - began,
    notes: oneOff,
  }));
  oneOff = [];
  if (frames === 2) {
    document.body.classList.add("ready");
    if (introduced(opened.fresh, checking)) {
      const shore = levels(heard(0)).sea;
      intro = introduce(
        told() ? opening() : [],
        {
          choose(loud) {
            wantSound(loud);
            if (loud) sound.stillSea();
          },
          // As loud in the end as on the beach, so nothing jumps.
          sea: (share) => sound.seaLevel(SURF * shore * share),
        },
        begun,
      );
    }

    else begun();
  }
}
/** The lines a new journey opens with. climb.ink has the words. */
function opening() {
  const ask = recall(facts),
    lines: string[] = [];
  for (let line; (line = ask("intro", lines.length));) lines.push(line);
  return lines;
}
/** The sun gives way to the island, and the time there begins. */
function begun() {
  if (intro) {
    intro = undefined;
    // Closing the page now must not bring the lines back.
    save();
  }
  el("boot").classList.add("done");
  if (checking) renderer.setAnimationLoop(null);
}
resize();
paint();
theEnd();
if (facts.son === "known" && !facts.ended && !trial) atDusk();
goesOn();
renderer.setAnimationLoop(frame);

if (checking)
  Object.assign(window, {
    climb: {
      facts: () => ({ ...facts }),
      at: () => ({ x: pos.x, y: pos.y, z: pos.z }),
      beat: () => beat && { ...beat },
      go(x: number, z: number) {
        getsUp();
        return (path = way({ x, z })).length;
      },
      herdsman: () => ({
        x: herdsman.root.position.x,
        z: herdsman.root.position.z,
        visible: herdsman.root.visible,
      }),
      /** What a reload would find now. */
      kept: () => {
        save();
        return journey.stored();
      },
      goal: (i: number) => goals[i].open() && approach(goals[i]),
      forward: () => talking() && !beat!.answers.length && forward(),
      reply,
      set: (some: Partial<Facts>) => {
        Object.assign(facts, some);
        consider();
      },
      finish: () => {
        finished = true;
        theEnd();
      },
      put: (x: number, z: number) => {
        path = [];
        pos.set(x, ground(x, z), z);
      },
      growing: () => growing,
      ground: (x: number, z: number) => ground(x, z),
      houses: () => lanewayHouses,
      upper: () => ({
        shut: set.upper.shutAt(),
        bread: set.upper.breadAt(),
        argos: { x: set.upper.argos.x, z: set.upper.argos.z },
        cue: argosDid,
      }),
      court: () => ({
        jug: set.court.jugAt(),
        melanthius: { x: set.court.melanthius.x, z: set.court.melanthius.z },
        eumaeus: { x: swineherd.root.position.x, z: swineherd.root.position.z },
        stool: palace.did(),
        heads: set.court.heads(),
        maid: { x: set.court.maid.x, z: set.court.maid.z },
        pourer: {
          x: set.court.pourer.x,
          z: set.court.pourer.z,
          at: screen(set.court.pourer, 2.35).x,
          y: screen(set.court.pourer, 2.35).y,
        },
      }),
      enemies: () => ({
        here: enemies.here(),
        hunting: enemies.hunting(),
        x: enemies.antinous.x,
        z: enemies.antinous.z,
      }),
      evening: () => ({
        queen: { x: hearthside.queen.x, z: hearthside.queen.z },
        /** The middle of her, on the page. */
        her: screen(hearthside.queen, 0.9),
        melantho: { x: hearthside.melantho.x, z: hearthside.melantho.z },
        listens: hearthside.listens(),
        seated: hearthside.seated(),
        nurse: { x: hearthside.nurse.x, z: hearthside.nurse.z },
        nurseHere: hearthside.nurseHere(),
      }),
      /** For scripts/same-game, which writes down all that can be seen. */
      world: () => ({ scene, cam: bout.on() ? bout.cam : cam, playing: playingName }),
      fight: { ...bout, where: () => ({ x: bout.irus.x, z: bout.irus.z }) },
      names: () => names.shown(),
      diamonds: () => news.boxes(),
      /** All that he could go up to now. */
      offers: () =>
        goals
          .filter((g) => g.open())
          .map(({ label, reach, at: { x, z } }) => ({ label, reach, x, z })),
      beach: () => ({
        shepherd: { x: shepherd.root.position.x, z: shepherd.root.position.z },
        athena: { x: goddess.root.position.x, z: goddess.root.position.z },
        chest: { ...chestAt },
        here: goddess.root.visible,
        stranger: shepherd.root.visible,
      }),
      him: () => ({ head: screen(pos, 1.9), feet: screen(pos) }),
      cost: () => ({ ...renderer.info.render }),
      draw: (now = performance.now()) => frame(now),
      /** Leaves the island out of the picture, for checks of the page alone. */
      bare: (on: boolean) => (scene.visible = !on),
      /** What the page writes over the picture, without drawing the picture. */
      label: () => {
        cam.updateMatrixWorld();
        labels();
      },
      walking: () => !!path.length,
      zoom: () => cam.zoom,
      view: () => ({
        look: camera.look.toArray(),
        sun: sun.position.x,
        shadows: sun.shadow.intensity,
      }),
      hears: () => levels(heard(0)),
      boy: () => locals.boyAt(),
      farm: () => ({
        eumaeus: { x: swineherd.root.position.x, z: swineherd.root.position.z },
        lad: { x: work.lad.x, z: work.lad.z },
        earshot: work.earshot(),
        seated,
        asleep: !!asleepAt,
        hour: hour(),
        leg,
        son: { x: prince.at.x, z: prince.at.z },
        athena: visiting,
      }),
      trial: () => ({ ...trial?.state(), ...morningAfter?.state() }),
      /** Begins a scene that asks him something, wherever he is. */
      ask: (scene: Asks) => asking[scene](),
      seek: (label: string) => {
        const goal = goals.find((g) => g.open() && g.label === label);
        if (goal) approach(goal);
        return !!goal;
      },
      pass: (seconds: number) => {
        for (let s = 0; s < seconds; s += 0.033) {
          live(0.033);
          follow(0.033);
        }
      },
      steer: (x: number, z: number) =>
        stride(x - pos.x, z - pos.z, Math.min(0.12, far(pos, { x, z }))),
      way: (name: "road" | "goat") =>
        (name === "road" ? road : goatPath)
          .getSpacedPoints(60)
          .map(({ x, z }) => ({ x, z })),
      length: (name: "road" | "goat") =>
        (name === "road" ? road : goatPath).getLength(),
    },
  });

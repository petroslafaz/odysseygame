import * as T from "three";
import { createView } from "../render";
import { bake, ball, box, clamp, group, scene, sin, time } from "../world/art";
import { human } from "../people/actors";
import { role } from "../people/people";
import { athena } from "../people/athena";
import * as sound from "../sound";
import {
  ASKS,
  FACTS,
  perform,
  type Asks,
  type Beat,
  livedThrough,
  looksOld,
  recall,
  type Facts,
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
import { book, reading, type Mark } from "./book";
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
  overlook,
  pass,
  rounded,
  pool,
  road,
  route,
  survey,
  shepherdAt,
  shipAt,
  start,
  townGate,
  townSpring,
  townSquare,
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
import { saveSlot } from "./from";
import { introduce, introduced, told } from "./intro";
import { nameplates } from "./names";
import { diamonds, type Speaker } from "./marks";
import { unfold } from "./words";
import { lantern } from "./lantern";
import { followHim } from "./seen";
import { doorway, smooth, telemachus, type Coming } from "./telemachus";
import { boyAt, weaverAt, bakerAt } from "./upper";
import {
  besideDoor,
  chiefAt,
  doorAt,
  deepInHall,
  inCourt,
  inHall,
  jarsAt,
  maidAt,
  medonAt,
  princeAt,
  servantAt,
  sights,
  talkedOf,
  trusted,
} from "./court";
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
  prince = telemachus();
// Eumaeus's cloak, over him for the night.
const cover = group(scene);
ball(cover, "#8f4a2c", 0, 0, 0, 0.62, 0.3, 0.98);
ball(cover, "#b5673a", 0, 0.05, -0.62, 0.5, 0.25, 0.34);
bake(cover, undefined, false);
cover.visible = false;
// Shadows are drawn once, so whoever walks off must not leave one behind.
for (const o of [own, beggar, swineherd, herdsman, watcher].map(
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
let facts: Facts = { ...FACTS },
  finished = false,
  // Nothing is kept yet, so this is the start of a journey.
  fresh = true,
  drivenBefore = 0,
  // The scenes he has lived through, in order, and moments to go back to.
  lived: SceneName[] = [],
  // Whom he has been told the names of, and who they are.
  named: string[] = [],
  marks: Mark[] = [];
const pos = new T.Vector3(start.x, 0, start.z);
// The gold: in his arms, then on the floor of the cave until he comes out.
let triedAlone = false,
  carried = false,
  stowed = false;
// How many lines of the hall he has been given, and where he walked out on them.
let hallTold = 0,
  hallLeft = 0;
// What a frame did that most frames don't, for the report on frame drops.
let oneOff: string[] = [];
/** All that a save keeps of the journey. */
type Kept = {
  facts: Facts;
  x: number;
  z: number;
  driven: number;
  lived: SceneName[];
  /** The gold is in the cave, and he has not come out yet. */
  stowed: boolean;
  /** Where he walked out on the hall. */
  hallLeft: number;
  /** What he has answered in a scene that was cut off. */
  answered?: { scene: SceneName; words: string[] };
};
const asItIs = (): Kept => ({
  facts: { ...facts },
  x: pos.x,
  z: pos.z,
  driven,
  lived: [...lived],
  stowed,
  hallLeft,
});
/** How things stood when the scene now playing began. A scene changes the facts
 * line by line, so one that is cut off is kept as if it had not begun. Once he
 * has answered in it, it goes on by itself from his last answer when the page
 * opens again, wherever he found it. Otherwise it waits for him, from its start. */
let beforeScene: Kept | undefined,
  answered: Kept["answered"];
function save() {
  oneOff.push("journey saved");
  try {
    localStorage.setItem(
      slot,
      JSON.stringify({
        ...(beforeScene ?? asItIs()),
        finished,
        named,
        marks,
      }),
    );
  } catch {
    // Private browsing can refuse. The walk goes on without a save.
  }
}
/** Saves made before a scene was kept whole can hold half of one. */
function mend(old: Partial<Facts>) {
  // His son was leaving, and nothing came of it.
  if (facts.son === "gone" && !facts.ended && !facts.early) {
    facts.ended = "missed";
    facts.aged ||= !facts.disguised;
  }
  // Melanthius was still speaking.
  if (facts.met_goatherd && !facts.bore && !facts.at_town)
    facts.met_goatherd = false;
  // The journal used to guess that he had met the farmhand.
  if (old.met_farmhand === undefined)
    facts.met_farmhand = lived.includes("farmhand");
}
try {
  // The climb had an address of its own until it became the main game. A
  // journey begun there goes on here.
  const before = usual + "climb/",
    begun = localStorage.getItem(before);
  if (begun) {
    if (!localStorage.getItem(usual)) localStorage.setItem(usual, begun);
    localStorage.removeItem(before);
  }
  const kept = JSON.parse(localStorage.getItem(slot) ?? "null");
  if (kept) {
    fresh = false;
    // A fact the game no longer keeps is dropped, or the story would refuse it.
    facts = {
      ...FACTS,
      ...Object.fromEntries(
        Object.entries(kept.facts ?? {}).filter(([key]) => key in FACTS),
      ),
    };
    // The story used to stop at the bread. Now it goes on from there.
    finished = kept.finished && !!facts.ended;
    // The road used to end at the town wall, and later at Argos. Now it goes on
    // into the house, so a journey saved at either end is not over.
    if (facts.at_town && !facts.word_sent && !facts.guarded) finished = false;
    drivenBefore = kept.driven ?? 0;
    pos.set(kept.x, 0, kept.z);
    marks = kept.marks ?? [];
    named = kept.named ?? [];
    lived = (kept.lived ?? livedThrough(facts)).filter(
      (name: SceneName) => name !== "dogs" || facts.met_dogs,
    );
    stowed = !!kept.stowed;
    hallLeft = kept.hallLeft ?? 0;
    answered = kept.answered;
    mend(kept.facts ?? {});
  }
} catch {
  facts = { ...FACTS };
}
set.court.keepDoor(!trusted(facts));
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
  const again = answered?.scene === name ? answered.words : [];
  if (answered?.scene === name) answered = undefined;
  beforeScene = asItIs();
  beforeScene.answered = { scene: name, words: [...again] };
  playing = perform(name, facts);
  for (const words of again) {
    let asks = playing.next();
    while (asks && !asks.answers.length) {
      if (COURT_CUES.includes(asks.cue)) courtDid = asks.cue;
      asks = playing.next();
    }
    const i = asks?.answers.indexOf(words) ?? -1;
    if (i < 0) {
      // The story has been rewritten since. He is asked after all.
      Object.assign(facts, beforeScene.facts);
      beforeScene.answered.words = [];
      playing = perform(name, facts);
      break;
    }
    playing.answer(i);
  }
  playingName = name;
  if (name === "hall")
    // The line he walked out on is said again, and the ones before it are not.
    for (hallTold = 0; hallTold < hallLeft - 1; hallTold++) playing.next();
  if (name !== "lost_in_mist" && !lived.includes(name)) lived.push(name);
  after = then;
  partner = who;
  forward();
}
/** Keep this moment, so that he can come back to it. */
function remember(name: Mark["name"], { x, z }: Spot) {
  marks = marks.filter((mark) => mark.name !== name);
  marks.push({ name, facts: { ...facts }, x, z, driven, lived: [...lived] });
}
/** What Argos last did: lift, wag or dies. It stays so. */
let argosDid = "";
/** What the court last did: the stool Antinous throws, or the chair he gives, his
 * men getting up, and the maid turning back. It stays so. */
const COURT_CUES = ["stool", "chair", "guards", "turns"];
let courtDid = facts.guarded ? "turns" : "";
/** He has taken the chair, and stays in it until the last card. */
const inChair = () =>
  playingName === "chair" ? !!courtDid : facts.guarded && !!endAt;
function forward() {
  const warned = beat?.warns;
  beat = playing?.next();
  saidAt = t;
  if (playingName === "hall") hallTold++;
  if (COURT_CUES.includes(beat?.cue ?? "")) {
    courtDid = beat!.cue;
    stop();
  }
  else if (beat?.cue === "stagger") staggered = t;
  else if (beat?.cue) argosDid = beat.cue;
  if (!beat) {
    const then = after;
    if (playingName === "shepherd") remember("mist", pos);
    playing = playingName = after = partner = beforeScene = undefined;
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
  beforeScene?.answered?.words.push(beat.answers[i]);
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
  el("role").textContent =
    beat.who === "Odysseus"
      ? looksOld(facts)
        ? "A beggar on the road"
        : role("Odysseus")
      : role(beat.who);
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
  open: () => boolean;
  begin: () => void;
};
/** Where he is going, and what happens once he is there. */
type Bound = { at: Spot } & Pick<Goal, "reach" | "begin">;
const chest = new T.Vector3(chestAt.x, 0.1, chestAt.z);
const goals: Goal[] = [
  {
    at: shepherd.root.position,
    reach: 1.75,
    label: "Speak to the shepherd",
    open: () => !facts.revealed,
    begin: () => begin("shepherd", shepherd.root.position),
  },
  {
    at: goddess.root.position,
    reach: 1.75,
    label: "Speak to Athena",
    open: () => facts.revealed && !facts.advised && !facts.climbed,
    begin: () => asking.athena(),
  },
  {
    at: chest,
    reach: 1.5,
    label: "Take up the gifts",
    open: () =>
      facts.revealed &&
      !facts.gifts_hidden &&
      !triedAlone &&
      !carried &&
      !stowed,
    begin: () => {
      if (facts.climbed) {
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
  label: "Look at the old hound",
  open: () => facts.at_town && !facts.at_palace && !talking(),
  begin: lookAtArgos,
};
const herdsmanGoal: Goal = {
  at: herdsman.root.position,
  reach: 2,
  label: "Speak to the herdsman",
  open: () => facts.climbed && !facts.met_herdsman && herdsman.root.visible,
  begin: () => begin("herdsman", herdsman.root.position),
};
// ───────── The day at the farm

// By the fire, then lying down beside it. Nothing brings the night but him.
let seated = false,
  asleepAt = 0,
  morning = !!facts.son;
const awhile = () => facts.welcomed && !facts.slept && !seated;
const eumaeusGoal: Goal = {
    at: swineherd.root.position,
    reach: 1.9,
    label: "Speak to Eumaeus",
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
    get label() {
      return facts.word === "overheard"
        ? "Stop the farmhand"
        : "Speak to the farmhand";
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
  label: "Sit by the fire",
  open: awhile,
  begin: () => asking.fire(),
});
/** He has chosen the night, and that is kept if the page closes before it is over. */
function sleeps() {
  facts.staying = false;
  seated = true;
  begin("night", swineherd.root.position, () => (asleepAt = t));
  if (beforeScene) beforeScene.facts.staying = true;
}
/** 0 by day, 1 in the middle of the night. */
const hour = () =>
  evening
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
  jump = false,
  cutAt = 0,
  cutTo: (() => void) | undefined;
// One long look, from the fire to the ship or from the shore to the fire. It
// draws back on the way, so that the hill between them can be seen.
let glide:
  { from: T.Vector3; zoom: number; at: number; long: number } | undefined;
const glideTo = (long: number) =>
  (glide = { from: look.clone(), zoom: cam.zoom, at: t, long });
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
    jump = true;
    then();
    el("veil").classList.remove("on");
  }
  if (cutTo) return;
  if (asleepAt && leg < 0 && t > asleepAt + 3.4) {
    leg = 0;
    sailedAt = t;
    glideTo(6);
  }
  if (leg === 0) {
    if (!playing && t > sailedAt + 3.6)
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
    glideTo(6.5);
  }
  if (leg === 2 && !glide) {
    leg = -1;
    haste = false;
    ashoreAt = asleepAt = 0;
    morning = true;
    seated = false;
    prince.climbs();
    remember("morning", { x: seat.x, z: seat.z });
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
const sonLeaves = () => begin("leaves", undefined, () => (endAt = t + 3));
const joinGoal: Goal = {
    at: new T.Vector3(seat.x, farm.y, seat.z),
    reach: 1.1,
    label: "Sit down with them",
    open: () => facts.son === "greeted" && !seated,
    begin: () => asking.message(),
  },
  athenaGoal: Goal = {
    at: goddess.root.position,
    reach: 1.75,
    label: "Speak to Athena",
    open: () => visiting && facts.son === "alone" && playingName !== "visit",
    begin: () => asking.visit(),
  },
  princeGoal: Goal = {
    at: prince.at,
    reach: 1.9,
    label: "Speak to Telemachus",
    open: () => facts.son === "chosen" && !hugging && playingName !== "reveal",
    begin: () =>
      begin("reveal", prince.at, () => {
        hugging = true;
        begin("embrace", prince.at, () => cut(atDusk));
      }),
  };
goals.push(joinGoal, athenaGoal, princeGoal, argosGoal);

// ───────── The court and the hall (issue #77)
// Nothing here stops him with a box unless he walks up to someone. The jug
// is asked for, as the hound is. The queen's maid comes to him.
goals.push(
  {
    at: set.court.servant,
    reach: 1.9,
    label: "Take the jug",
    open: () =>
      facts.in_court && facts.jug === "" && !facts.met_jars && !talking(),
    begin: () => begin("jug", set.court.servant),
  },
);
// Once the stool is over he is left a moment to take it in. Then the queen's maid
// comes to him, sooner if he walks away from Antinous. Nothing else speaks until then.
let hushed = 0,
  maidComes = false;
function afterTheStool() {
  const c = set.court;
  if (playing) return;
  hushed ||= t;
  if (t > hushed + (far(pos, c.chief) > 3.4 ? 2 : 6)) maidComes = true;
  if (maidComes && far(pos, c.maid) < 1.9)
    begin("word", c.maid, () => {
      endAt = t + 3.4;
    });
}
// Which way he last came into the hall. It is noted as he crosses, because by the
// time the hall is described he may have walked on.
let within = inHall(pos),
  cameBy = within ? facts.came : facts.told ? "door" : "front";
function crosses() {
  const now = facts.in_court && inHall(pos);
  if (now && !within) cameBy = far(pos, doorAt) < 2 ? "door" : "front";
  within = now;
  // Eumaeus has been waiting for him. He speaks over whoever is speaking, and
  // draws him in beside him for a moment.
  if (
    facts.in_court &&
    trusted(facts) &&
    !facts.in_hall &&
    !facts.by_passage &&
    !talking() &&
    far(pos, doorAt) < 1.3
  ) {
    stop();
    begin("passage");
  }
}
/** Whether he is being told something that nobody nearby may talk over. */
const heardOut = () =>
  (playingName === "passage" && trusted(facts)) ||
  ["hall", "footstool", "chair", "word"].includes(playingName ?? "");
/** What the house does as he comes into it, in the order it meets him. */
function inTheHouse() {
  const c = set.court;
  if (!facts.in_court) {
    if (inCourt(pos)) begin("court");
    return;
  }
  // If he walks out while the hall is being told, the rest waits for him to come
  // back, because it is about people he can no longer see.
  if (playingName === "hall" && inCourt(pos)) {
    hallLeft = hallTold;
    playing = beat = playingName = after = partner = beforeScene = undefined;
    save();
    paint();
    return;
  }
  if (hallLeft && inHall(pos) && !talking()) {
    begin("hall");
    hallLeft = 0;
    return;
  }
  if (heardOut()) return;
  if (facts.guarded) return;
  if (facts.struck) {
    if (!facts.word_sent) afterTheStool();
    return;
  }
  // Whatever he goes near is seen once. None of it has to be.
  const seen =
    !playing &&
    sights.find(
      (s) =>
        !facts[s.seen] &&
        far(pos, s.at) < s.reach &&
        // Nobody is sent round to the front from inside.
        !(s.scene === "passage" && facts.in_hall && !trusted(facts)),
    );
  if (seen) begin(seen.scene);
  else if (!facts.met_medon && far(pos, medonAt) < 3.2) begin("medon", c.medon);
  else if (
    !facts.met_jars &&
    !c.crossing() &&
    far(pos, c.melanthius) < 3.4
  )
    asking.jars();
  else if (!facts.in_hall && inHall(pos)) {
    facts.came = cameBy;
    begin("hall");
  }
  else if (facts.in_hall) {
    // What he sees on coming in is finished before the tables begin.
    if (playing) return;
    if (!facts.met_prince && !facts.away && far(pos, c.prince) < 2.9) begin("prince", c.prince);
    else if (!facts.fed && deepInHall(pos)) begin("bread");
    else if (
      facts.fed &&
      !facts.saw_pourer &&
      !heading &&
      c.settled() &&
      far(pos, c.pourer) < 2.8
    )
      begin("pourer");
    else if (facts.fed && far(pos, c.chief) < 2.9)
      // Antinous throws the stool at a beggar. A lord gets a chair, and a guard.
      if (looksOld(facts)) asking.footstool();
      else asking.chair();
  }
}
// He closed the page somewhere in between.
if (facts.slept && !facts.son) {
  asleepAt = 0.01;
  seated = true;
}
if (["alone", "chosen", "gone"].includes(facts.son)) prince.left = true;
let heading: Bound | undefined;
const spare = new T.Vector3();
function screen(p: T.Vector3, up = 0) {
  spare.copy(p);
  spare.y += up;
  spare.project(cam);
  return {
    x: ((spare.x + 1) / 2) * innerWidth,
    y: ((1 - spare.y) / 2) * innerHeight,
  };
}

function comesToGate() {
  visiting = true;
  goddess.root.position.set(doorway.x, ground(doorway.x, doorway.z), doorway.z);
}
/** Every scene that asks him something, with whom he faces and what follows it.
 * A page closed after his answer opens on the same scene again, so each has to
 * be able to begin from here, without him walking up to anyone. */
const asking: Record<Asks, () => void> = {
  athena: () => begin("athena", goddess.root.position),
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
      remember("evening", { x: seat.x, z: seat.z });
      sleeps();
    });
  },
  message() {
    stop();
    seated = true;
    begin("message", prince.at, () => {
      seated = false;
      aloneAt = t;
      remember("alone", { x: seat.x, z: seat.z });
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
  jars: () => begin("jars", set.court.melanthius),
  footstool: () => begin("footstool", set.court.chief),
  chair: () =>
    begin("chair", set.court.chief, () => {
      endAt = t + 3.4;
    }),
};
/** What was about to follow when the page was closed: the last card, Eumaeus at
 * the gate, the night, his son leaving, his first
 * words with Eumaeus in the morning, or the ones they set out with. */
function goesOn() {
  if (stowed) chest.set(niche.x, 0.1, niche.z - 0.55);
  const atFarm = facts.ended && !facts.set_out;
  if (!finished && (atFarm || facts.word_sent || facts.guarded)) endAt = t + 2.5;
  // What he had just decided holds, whether or not he would go back to them.
  const scene = ASKS.find((name) => name === answered?.scene);
  if (scene && answered?.words.length) return asking[scene]();
  if (facts.met_dogs && !facts.welcomed)
    begin("gate", swineherd.root.position);
  if (facts.staying) sleeps();
  if (facts.son === "alone" && lived.includes("visit")) sonLeaves();
  if (facts.son === "ashore" && !facts.early && !lived.includes("morning")) {
    remember("morning", { x: seat.x, z: seat.z });
    begin("morning");
  }
  if (
    facts.set_out &&
    !facts.early &&
    !facts.met_goatherd &&
    !facts.at_town &&
    !lived.includes("setout")
  )
    begin("setout", swineherd.root.position);
}

// ───────── Walking. Tap a place, or hold a thumb down and steer.

const pace = 3.63,
  // A chest of gold is heavy.
  stepping = () => (carried ? pace * 0.72 : pace);
let path: Spot[] = [],
  finger: { x: number; y: number; since: number; moved: boolean } | undefined,
  zoom = 1,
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
const ray = new T.Raycaster(),
  pointer = new T.Vector2();
/** The spot of ground under a point on the glass. */
function under(x: number, y: number) {
  pointer.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2);
  ray.setFromCamera(pointer, cam);
  const p = ray.ray.origin.clone(),
    d = ray.ray.direction.clone().multiplyScalar(0.25);
  for (let i = 0; i < 600; i++) {
    p.add(d);
    if (p.y <= Math.max(0, ground(p.x, p.z))) break;
  }
  return p;
}
const canvas = renderer.domElement;
const spread = () => {
  const [a, b] = fingers.values();
  return b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
};
canvas.onpointerdown = (e) => {
  if (e.button || talking()) return;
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
    if (span) zoom = clamp((zoom * now) / span, 0.7, 1.8);
    span = now;
  }
};
const steering = () =>
  !!finger && (finger.moved || performance.now() - finger.since > 220);
canvas.onpointerup = canvas.onpointercancel = (e) => {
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
    zoom = clamp(zoom * Math.exp(-e.deltaY * 0.0012), 0.7, 1.8);
  },
  { passive: false },
);
function tap(x: number, y: number) {
  // A finger on someone's diamond means him, not the ground behind his head.
  const marked = news.under(x, y);
  if (marked) {
    approach(
      goals.find((g) => g.at === marked.at && g.open()) ?? {
        at: marked.stand ?? marked.at,
        reach: marked.reach ?? 1.9,
        // What he has to say begins by itself, once he is near.
        begin: () => {},
      },
    );
    return;
  }
  const reach = Math.max(34, innerWidth * 0.08);
  const goal = goals.find((g) => {
    if (!g.open()) return false;
    const s = screen(g.at, g.at === chest ? 0.4 : 1);
    return Math.hypot(s.x - x, (s.y - y) * 0.7) < reach;
  });
  if (goal) approach(goal);
  else {
    heading = undefined;
    const to = under(x, y);
    // Tapping the water brings him to the side he can see himself from.
    path = way(
      far(to, pool) < pool.r + 0.5
        ? { x: pool.x, z: pool.z - pool.r - 0.35 }
        : to,
    );
  }
}
function approach(goal: Bound) {
  if (far(pos, goal.at) < goal.reach) {
    goal.begin();
    return;
  }
  heading = goal;
  path = way(goal.at);
}
el("action").onclick = () => {
  const goal = beside();
  if (goal && !talking()) goal.begin();
};
const beside = () =>
  goals.find((g) => g.open() && far(pos, g.at) < g.reach + 0.75);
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
  } else if (key in arrows) {
    path = [];
    heading = undefined;
    keys.add(key);
  } else if (key === "e") el("action").click();
});
addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
addEventListener("blur", () => keys.clear());

// How much the camera flattens the ground.
const slant = 28 / Math.hypot(28, 31);
let turn = 0,
  side = 1;
/** What has come of it all, on the last card. */
function theEnd() {
  const town = facts.at_palace,
    [title, words] = recall(facts)(town ? "town_card" : "ending_card").split(
      " / ",
    );
  el("ending").textContent = title;
  el("comes").textContent = words;
  el("continued").innerHTML = town
    ? "<b>To be continued.</b> Penelope, the night and the bow aren’t built on the hill yet. An older game, on a smaller island, goes on to the bow."
    : "<b>Morning.</b> The road to town is open.";
  el("setout").hidden = town;
  el("onward").hidden = !town;
  (el("onward") as HTMLAnchorElement).href = "old/?after=" + facts.ended;
  el("end").hidden = !finished;
}
/** One stride. He slides along whatever he can't climb. */
function stride(x: number, z: number, size: number, charted = false) {
  const angle = Math.atan2(x, z);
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
function walk(dt: number) {
  // A thumb still on the glass must not fight the walk to his place by the hound.
  if (playingName === "argos") {
    path = [];
    heading = undefined;
    return 0;
  }
  if (talking() || seated || inChair() || hugging || leg >= 0) return 0;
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
    const feet = screen(spare.copy(pos).sub(goal).add(look), 0.3);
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
    const step = stride(
      to.x - pos.x,
      to.z - pos.z,
      Math.min(left, size - gone),
      true,
    );
    if (step < 0.0001) {
      path = [];
      break;
    }
    gone += step;
  }
  if (path.length === 1 && far(pos, path[0]) < 0.05) path = [];
  return gone;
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
let vanishing = 0,
  dogsAt = 0,
  endAt = 0,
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
function notice() {
  gifts();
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
    remember("hill", { x: 1, z: 0.6 });
    begin("leave_beach");
    vanishing = t + (facts.advised ? 0.6 : 4.6);
  }
  if (far(pos, above) < 3) facts.way = "goat";
  if (far(pos, bend) < 3) facts.way = "road";
  if (!facts.met_dogs && !dogsAt && scented()) {
    stop();
    dogsAt = t + 0.95;
    sound.bark();
  }
  if (dogsAt && t > dogsAt) {
    dogsAt = 0;
    remember("gate", outside);
    asking.dogs();
  }
  if (endAt && t > endAt) {
    endAt = 0;
    finished = true;
    save();
    theEnd();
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
  crosses();
  // Words in the air don't hold him up in the town. The next person speaks over them.
  const wordsDone = !playing || (!talking() && t - saidAt > 1.2);
  if (facts.set_out && wordsDone && !endAt) {
    if (!facts.met_goatherd && outskirts.near(pos)) {
      stop();
      asking.melanthius();
    } else if (
      !facts.at_town &&
      (far(pos, townGate) < 3.6 ||
        (pos.x < townGate.x + 1.2 && Math.abs(pos.z - townGate.z) < 6))
    ) {
      // He walks on while it fades. No card stops him here any more.
      begin("town_edge");
    } else if (facts.at_town) {
      if (!facts.met_baker && far(pos, bakerAt) < 3.8) begin("baker");
      else if (!facts.met_weaver && far(pos, weaverAt) < 3.6) begin("weaver");
      else if (!facts.met_lad && far(pos, boyAt) < 3.6) begin("lad");
      else if (!facts.saw_hall && far(pos, upperLook) < 3.2) begin("upper");
      // Argos is not met by walking past. He is looked at, or he is left.
      else if (!facts.at_palace && looking(argosAt, 2.6)) lookAtArgos();
      else if (facts.at_palace) inTheHouse();
    }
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
  // The boy calls out as he passes. The woman speaks if he comes to the well.
  if (!facts.met_boy && far(pos, locals.boy) < 3.3) {
    shouted = t;
    begin("goat_boy");
  } else if (!facts.met_woman && looking(locals.woman, 2.9)) {
    begin("well");
    if (facts.disguised) pour();
  } else if (!facts.saw_face && looking(pool, 3.4) && pos.z < pool.z - 1.4)
    begin("spring");
  else if (!facts.saw_ship && looking(headland, 2.2)) begin("headland");
  else if (!facts.saw_town && !facts.welcomed && far(pos, townward) < ASIDE)
    begin("town_road");
  else if (!facts.watched && !facts.met_dogs && looking(ledge, 1.8))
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
  if (!facts.set_out && pos.x > (beat?.warns ? 57 : 47)) begin("go_alone");
  else if (facts.early && pos.x < 45 && pos.z > -50) {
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
    near ? guest : laying ? atStool : atPen,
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
    // Once he is under the hall's roof Eumaeus stays by the porch, where a swineherd stands.
    inside = facts.in_court && inHall(pos),
    // For a man he knows, he waits at the servants' door instead, and once
    // they have both gone in that way he stands guard in it.
    waits = facts.in_court && playingName !== "court" && trusted(facts),
    // Anyone else he goes ahead of, as in Homer, and stands by the way in.
    leads =
      facts.in_court &&
      !trusted(facts) &&
      (inside || (inCourt(pos) && playingName !== "court")),
    behind = waits
      ? inside && facts.told && playingName !== "passage"
        ? doorAt
        : besideDoor
      : leads
      ? { x: home.x + 2.8, z: home.z - 2.9 }
      : atDoors
      ? { x: pos.x + 1.9, z: pos.z + 0.7 }
      : {
          x: pos.x - 1.7 * sin(turn) + 1.2 * Math.cos(turn),
          z: pos.z - 1.7 * Math.cos(turn) - 1.2 * sin(turn),
        },
    close = !leads && !waits && far(p, pos) < (talking() ? 2.6 : 2.3);
  const gone = close
    ? 0
    : trails(
        clear(behind.x, behind.z) ? behind : { x: pos.x, z: pos.z },
        dt,
        pos,
        far(p, pos) > 5 ? 4.4 : 2.9,
      );
  if (!gone) {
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
  shepherd.root.visible = !facts.revealed;
  shepherd.root.rotation.y = Math.atan2(
    pos.x - shepherdAt.x,
    pos.z - shepherdAt.z,
  );
  shepherd.pose(t, 0, dt, speaker === "Shepherd");
  goddess.update(
    t,
    pos,
    speaker === "Athena",
    !visiting && (!facts.revealed || (facts.climbed && t > vanishing)),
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
  prince.sea.update(t, dt, leg >= 0, !!ashoreAt);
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
  work.farmhand(moment(farmhandGoal));
  if (facts.set_out && !facts.early) escort(dt, speaker === "Eumaeus");
  else if (facts.welcomed && playingName !== "gate")
    prince.left = work.eumaeus(moment(eumaeusGoal)) || prince.left;
  else comesOut(dt, speaker === "Eumaeus");
  outskirts.update(t, dt, pos, speaker, facts.bore, talking());
  set.upper.update(
    t,
    dt,
    pos,
    speaker,
    facts.bore,
    facts.word,
    facts.aged || facts.disguised,
    facts.at_palace && !argosDid ? "dies" : argosDid,
  );
  set.court.update(t, dt, pos, {
    facts,
    speaker,
    cue: courtDid,
    carrying: facts.jug === "carried",
    maidComes: maidComes && !facts.word_sent,
    sitting: inChair(),
  });
  // The dogs were made for the game's yard, so tell them where he is in it.
  const inTheirs = spare.clone().set(pos.x - yard.x, top, pos.z - yard.z);
  const rush = !!dogsAt || (facts.met_dogs && !facts.welcomed && !!playing);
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
// The day's boar goes down to the suitors, whether or not anyone is looking.
const wayDown = droving.getLength(),
  spot = new T.Vector3();
let driven = drivenBefore,
  stared = 0;
function drive(dt: number) {
  const man = herdsman.root,
    seen = facts.climbed && driven < wayDown;
  man.visible = fatted.mesh.visible = fatted.shadow.visible = seen;
  const beside = far(pos, man.position),
    talks = partner === man.position && !!playing;
  let gone = 0;
  if (seen) {
    // A beggar is nothing to stop for. A lord on this road is.
    const stares = !facts.disguised && beside < 5 && stared < 3.4;
    if (stares) stared += dt;
    if (!talks && !stares && heading !== herdsmanGoal) gone = dt * 1.5;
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
      wants = stares || talks ? Math.atan2(pos.x - p.x, pos.z - p.z) : ahead,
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
    lying = asleepAt ? true : playingName === "night" && beat?.kind === "sight",
    crouch = (playingName === "gate" && !facts.called) || (seated && !lying) || inChair();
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
  const atPool = far(pos, pool) < 5.5,
    lurch =
      t - staggered < 0.9 ? Math.sin(((t - staggered) / 0.9) * Math.PI) : 0;
  // Whichever face Athena has given him last.
  const old = looksOld(facts) && !(facts.aged && hugging);
  [own, beggar].forEach((body, i) => {
    body.root.visible = old === !!i;
    body.root.position.copy(pos);
    body.root.rotation.y = own.root.rotation.y;
    body.pose(t, gone, dt, speaks, false, crouch, hugging);
    lay(body, lying);
    if (inChair()) body.root.position.y += 0.34;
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

// ───────── The camera: the game's angle, a little wider for looking about

const offset = new T.Vector3(0, 28, 31).multiplyScalar(1.6),
  look = new T.Vector3(),
  goal = new T.Vector3();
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
function resize() {
  const aspect = innerWidth / innerHeight,
    h = Math.max(16.95, 10.3 / aspect);
  cam.top = h / 2;
  cam.bottom = -cam.top;
  cam.right = cam.top * aspect;
  cam.left = -cam.right;
  cam.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
  renderer.setSize(innerWidth, innerHeight);
}
addEventListener("resize", resize);
// Close in where the land closes in, and further off out on the hill.
const rooms: [Spot, number][] = [
  [{ x: 1, z: -1 }, 9.5],
  [{ x: 19.9, z: -4 }, 4.5],
  [pool, 5],
  [farm, 14],
  [townSpring, 5],
  [townGate, 6],
  [townSquare, 7],
  [argosAt, 6],
  [{ x: home.x, z: home.z - 1 }, 11],
  [{ x: home.x, z: home.z - 10 }, 9],
];
let closeness = 1,
  wideOpen = 0,
  zooming = 0;
const drift = new T.Vector3(),
  pull = new T.Vector3();
function follow(dt: number, snap = false) {
  snap ||= jump;
  jump = false;
  const open = rooms.some(([p, near]) => far(pos, p) < near) ? 1 : 0.87;
  closeness += (open - closeness) * (snap ? 1 : 1 - Math.exp(-dt * 0.9));
  let framing = zoom;
  if (talking() && partner) {
    framing = clamp((cam.right * 1.5) / (far(pos, partner) + 2.4), 1.15, 2.1);
    goal.copy(pos).lerp(partner, 0.5);
    // Keep both of them clear of the words below.
    goal.y += 1 - (cam.top * 0.3) / framing;
  } else {
    goal.copy(pos);
    goal.x += 0.6;
    goal.y += 0.9;
    // On the sand he looks up the steps, as he does in the game.
    goal.z -= 1.9 + (pos.y < 2.4 ? 2.3 * clamp(1 - (2.7 - pos.z) * 0.21) : 0);
    framing *= closeness;
    // The chair and the stair in one view, while he is being hemmed in.
    if (inChair() && courtDid !== "chair")
      goal.lerp(spare.set(set.court.stair.x, goal.y, goal.z), 0.45);
    // Two men asleep, one of them outside.
    if (asleepAt || playingName === "night") {
      goal.lerp(spare.set(inTheWind.x, farm.y, inTheWind.z), 0.42);
      framing *= Math.min(1, (cam.right * 2) / 12.5);
    }
    // At the stable doors the hound is what he looks at. The view comes in close
    // on him and the two of them, as it did in the older game.
    if (
      playingName === "argos" ||
      (facts.at_palace && far(pos, argosAt) < 5 && pos.x > home.x + 11.4)
    ) {
      goal.lerp(
        spare.set(argosAt.x + 0.5, ground(argosAt.x, argosAt.z), argosAt.z),
        0.8,
      );
      framing *= 1.5;
    }
    // On the headland and the ledge there is something further off to see.
    if (still > 0.35 && far(pos, headland) < 2.4) {
      goal.lerp(spare.set(shipAt.x, 0, shipAt.z), 0.5);
      framing *= Math.min(1, (cam.right * 2) / 15.5);
    } else if (still > 0.35 && far(pos, ledge) < 2 && !facts.welcomed) {
      goal.lerp(spare.set(atStool.x, farm.y, atStool.z), 0.6);
      framing *= Math.min(1, (cam.right * 2) / 17.5);
    }
  }
  // Where the goat path opens, the whole island comes into view: the bay he
  // woke in, and his own roof. Nobody tells him what it is.
  let quick = 3.4;
  const opens = talking()
    ? 0
    : clamp((6.5 - far(pos, overlook)) / 4.5) * (still > 0.4 ? 1 : 0.42);
  // It opens and closes gently, and never in one frame.
  wideOpen += (opens - wideOpen) * (snap ? 1 : 1 - Math.exp(-dt * 1.8));
  if (wideOpen > 0.002) {
    const wide = Math.min(1, (cam.right * 2) / 40, (cam.top * 2) / 89);
    goal.lerp(spare.set(3.5, 12, -48), wideOpen);
    framing = framing * Math.pow(wide, wideOpen);
    quick -= 1.9 * Math.min(1, wideOpen * 3);
  }
  if (leg === 0 || leg === 1) {
    const { x, z, wide } = prince.sea.view(
      ashoreAt ? t - ashoreAt : 0,
      prince.at,
    );
    goal.set(x, 0.6 + (ashoreAt ? prince.at.y : 0), z);
    framing = Math.min(1, (cam.right * 2) / wide);
    quick = 4;
  }
  if (glide) {
    const u = (t - glide.at) / glide.long,
      k = smooth(u);
    look.lerpVectors(glide.from, goal, k);
    cam.zoom =
      glide.zoom ** (1 - k) * framing ** k * (1 - 0.42 * sin(Math.PI * k));
    drift.set(0, 0, 0);
    zooming = 0;
    if (u >= 1) glide = undefined;
  } else if (snap) {
    look.copy(goal);
    cam.zoom = framing;
    drift.set(0, 0, 0);
    zooming = 0;
  } else {
    // It gathers speed and loses it again, as if it had some weight. When a
    // talk began it used to be off at full speed in one frame.
    const w = quick * 2,
      left = Math.exp(-w * dt);
    spare.copy(look).sub(goal);
    pull.copy(spare).multiplyScalar(w).add(drift).multiplyScalar(dt);
    look.copy(goal).addScaledVector(spare.add(pull), left);
    drift.addScaledVector(pull, -w).multiplyScalar(left);
    const off = cam.zoom - framing,
      by = (zooming + w * off) * dt;
    cam.zoom = framing + (off + by) * left;
    zooming = (zooming - w * by) * left;
  }
  cam.position.copy(look).add(offset);
  cam.lookAt(look);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
}
cam.far = 160;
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
const shine = lantern();
if (facts.gifts_hidden) set.nymphs.seal(1);

// ───────── What the page shows

function placeName() {
  if (leg === 0 && t > sailedAt + 3) return "At sea";
  if (leg === 1) return "Phorcys Bay";
  if (!facts.revealed) return "An unknown shore";
  if (inCave()) return "The cave of the Nymphs";
  if (inYard(pos.x, pos.z)) return "Eumaeus’s farm";
  if (facts.in_court && inHall(pos)) return "The hall";
  if (facts.in_court && inCourt(pos)) return "The court";
  if (facts.set_out && far(pos, argosAt) < 6) return "The stable doors";
  if (facts.set_out && far(pos, townGate) < 9) return "The wall of the town";
  if (facts.set_out && pos.z < -66 && pos.x > 24 && pos.x < 44)
    return "The town";
  if (facts.set_out && pos.z < -66 && pos.x <= 24 && pos.x > -6)
    return "Below the palace walls";
  if (facts.set_out && far(pos, townSpring) < 6)
    return "The spring on the road";
  if (facts.set_out && pos.x > 47) return "The road to town";
  if (far(pos, townward) < 5) return "The road to town";
  if (far(pos, pool) < 7) return "Arethusa’s spring";
  if (far(pos, headland) < 3) return "The headland";
  return pos.y > 0.9 ? "The hill" : "Phorcys Bay";
}
// Whoever has a name to show. Where someone is in the story, he is in one of
// these places and not the other.
const house = set.court,
  inTown = () => facts.set_out,
  indoors = () => facts.set_out && far(pos, home) < 24,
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
      { id: "weaver", at: set.upper.weaver, here: inTown, says: "Weaver" },
      { id: "baker", at: set.upper.baker, here: inTown, says: "Baker" },
      { id: "lad", at: set.upper.boy, here: inTown, up: 2.1 },
      { id: "medon", at: house.medon, here: indoors, place: "The court", matters: true },
      { id: "melanthius", at: house.melanthius, here: indoors, place: "The court", matters: true },
      { id: "telemachus", at: house.prince, head: house.princeHead, here: () => indoors() && !facts.away, place: "The hall", matters: true },
      { id: "phemius", at: house.singer, here: indoors, place: "The hall", matters: true },
      { id: "antinous", at: house.chief, head: house.chiefHead, here: indoors, place: "The hall", matters: true },
      {
        id: "servant",
        at: house.servant,
        here: () => indoors() && facts.jug === "",
        says: "Servant",
      },
      { id: "maid", at: house.maid, here: indoors, says: "Maid" },
      { id: "pourer", at: house.pourer, here: indoors },
      {
        id: "cook",
        at: house.cook,
        here: () => indoors() && !trusted(facts),
        says: "Kitchen servant",
      },
      { id: "eurymachus", at: house.mocker, head: house.mockerHead, here: indoors },
      { id: "amphinomus", at: house.kinder, head: house.kinderHead, here: indoors },
    ],
    (who) => recall(facts)("name_of", who),
    screen,
    named,
  );
// Whoever has something he hasn't heard. Only on the beach, in the court and in
// the hall so far (issue #120). Each is marked while going up to him would bring
// it, so the court's people are not marked from the hall, nor the other way round.
const inTheCourt = () => facts.in_court && inCourt(pos) && !facts.struck,
  // Once he has gone up to someone at the tables, that man speaks when the words
  // in the air are done. A diamond then would say that he hadn't been reached.
  atTables = (who: Spot) =>
    facts.in_hall &&
    inHall(pos) &&
    !facts.struck &&
    !facts.guarded &&
    far(pos, who) > 2.9,
  mill = sights.find((s) => s.scene === "quern")!,
  unheard: Speaker[] = [
    { id: "shepherd", at: shepherd.root.position, news: () => !facts.revealed },
    {
      id: "athena",
      at: goddess.root.position,
      news: () => facts.revealed && !facts.advised && !facts.climbed,
    },
    {
      id: "servant",
      at: house.servant,
      news: () => inTheCourt() && facts.jug === "" && !facts.met_jars,
    },
    { id: "medon", at: house.medon, news: () => inTheCourt() && !facts.met_medon },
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
        inTheCourt() && !trusted(facts) && !facts.by_passage && !facts.in_hall,
      stand: doorAt,
      reach: 1.2,
    },
    {
      id: "eumaeus",
      at: swineherd.root.position,
      news: () =>
        inTheCourt() &&
        trusted(facts) &&
        playingName !== "court" &&
        !facts.by_passage &&
        !facts.in_hall,
      stand: doorAt,
      reach: 1,
    },
    {
      id: "telemachus",
      at: house.prince,
      head: house.princeHead,
      news: () =>
        atTables(house.prince) && !facts.met_prince && !facts.away,
    },
    { id: "antinous", at: house.chief, head: house.chiefHead, news: () => atTables(house.chief) },
  ],
  news = diamonds(unheard, ({ at, head }) =>
    head ? screen(head.getWorldPosition(spot), 0.8) : screen(at, 2.75),
  );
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
      playingName === "footstool" ||
      playingName === "chair" ||
      !el("end").hidden,
    floor =
      innerHeight - (talking() ? 300 : beat?.kind === "sight" ? 190 : 80),
    bubble = beat?.kind === "aside" ? spoken : undefined;
  names.update({
    dt,
    him: pos,
    place: el("place").textContent ?? "",
    line: beat?.words ?? "",
    speaker: beat && beat.kind !== "sight" ? beat.who : "",
    quiet: talking(),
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
    floor,
    marks: news.boxes(),
  });
  news.update({
    dt,
    him: pos,
    calm: !hushed && !talking() && !heardOut(),
    floor,
    bubble,
    named: names.top,
  });
}
let taught = facts.revealed;
function labels() {
  const name = placeName();
  if (el("place").textContent !== name) el("place").textContent = name;
  // The button shows what he hears, not what was asked for.
  const on = String(sound.sounding());
  if (el("audio").ariaPressed !== on) el("audio").ariaPressed = on;
  const action = el("action"),
    close = talking() || heading || dogsAt || seated ? undefined : beside();
  action.hidden = !close;
  if (close && action.textContent !== close.label)
    action.textContent = close.label;
  taught ||= strides > 2.5;
  el("hint").classList.toggle("on", !taught && !close && t > 0.8);
  if (beat?.kind === "aside") {
    const inHouse: Record<string, T.Vector3> = {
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
        Odysseus: pos,
      };
    // In the house, over whoever is speaking, as his name is.
    const who =
      (facts.in_court ? inHouse[beat.who] : undefined) ??
      {
        Athena: goddess.root.position,
        "Woman at the well": locals.woman,
        "Goat boy": locals.boy,
        Farmhand: work.lad,
        Melanthius: outskirts.herder,
        Telemachus: leg < 0 || ashoreAt ? prince.at : prince.sea.bow,
      }[beat.who] ?? swineherd.root.position;
    const s = screen(who, who === prince.sea.bow ? 0 : 2.7),
      half = bubble.wide / 2 + 10;
    let left = clamp(s.x, half, innerWidth - half);
    let top = clamp(s.y, 84 + bubble.tall, innerHeight - 90);
    // Never over Odysseus himself. Then it goes below the speaker instead.
    const his = screen(pos, 2.4).y,
      feet = screen(pos).y;
    if (top > his && top - bubble.tall < feet)
      top = Math.max(feet, screen(who).y) + bubble.tall + 14;
    // At the stable doors the words sit low, like a thought, and leave the hound clear.
    if (playingName === "argos") {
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
function reopen(kept?: object) {
  leaving = true;
  try {
    if (kept) localStorage.setItem(slot, JSON.stringify(kept));
    else localStorage.removeItem(slot);
  } catch {
    // Nothing was kept.
  }
  location.reload();
}
const pages = book(() => ({ facts, lived, marks }), {
  back: (mark) =>
    reopen({
      ...mark,
      finished: false,
      marks: marks.slice(0, marks.indexOf(mark) + 1),
    }),
  afresh: () => reopen(),
  opened: () => {
    drops.paint();
    stop();
    save();
  },
});
el("again").onclick = pages.restart;
el("stay").onclick = () => (el("end").hidden = true);
/** Morning. He leaves the farm for town, and the road past it is open. */
el("setout").onclick = () => {
  el("end").hidden = true;
  finished = false;
  if (cutTo) return;
  cut(() => {
    facts.set_out = true;
    set.court.keepDoor(!trusted(facts));
    evening = seated = hugging = false;
    morning = true;
    prince.left = true;
    // At the gate, facing the way he came, with Eumaeus beside him.
    const at = free({ x: gate.x + 0.4, z: gate.z + 2.6 });
    pos.set(at.x, ground(at.x, at.z), at.z);
    path = [];
    swineherd.root.position.set(at.x - 1.3, ground(at.x - 1.3, at.z), at.z);
    consider();
    remember("road", pos);
    save();
    begin("setout", swineherd.root.position);
  });
};
addEventListener("pagehide", () => !leaving && save());

// ───────── Time

const hear = ambience();
const heard = (gone: number): Heard => ({
  // While he sleeps, the sound is of wherever the ship is.
  him: leg === 0 || leg === 1 ? look : pos,
  t,
  gone,
  still,
  indoors: inCave(),
  hearth,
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
  if (seated) {
    pos.x += (seat.x - pos.x) * Math.min(1, dt * 5);
    pos.z += (seat.z - pos.z) * Math.min(1, dt * 5);
    turn = Math.atan2(hearth.x - pos.x, hearth.z - pos.z);
  }
  if (inChair()) {
    const c = set.court;
    path = [];
    pos.x += (c.chair.x - pos.x) * Math.min(1, dt * 5);
    pos.z += (c.chair.z - pos.z) * Math.min(1, dt * 5);
    turn = Math.atan2(c.chief.x - pos.x, c.chief.z - pos.z);
  }
  if (playing && !talking()) {
    // Walking on lets go of a thought. Overheard words carry on.
    if (beat?.kind === "sight" && !beat.warns && gone && t - saidAt > 1.4) fadesAt = t;
    if (t >= fadesAt && !atSea()) forward();
  }
  notice();
  others(dt);
  drive(dt);
  odysseus(dt, gone);
  followHim(pos);
  set.gifts.update(t, dt, facts.gifts_hidden);
  set.nymphs.update(t, dt, inCave());
  set.update(t, dt, pos, facts.watched || facts.welcomed);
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
    place: placeName() + (glide || leg >= 0 ? ", camera moving" : ""),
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
  shine(look);
  renderer.shadowMap.needsUpdate = frames++ < 1 || turned;
  if (turned) oneOff.push("shadows redrawn");
  turned = false;
  renderer.render(scene, cam);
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
    if (introduced(fresh, checking)) {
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
if (facts.son === "known" && !facts.ended) atDusk();
goesOn();
renderer.setAnimationLoop(frame);

if (checking)
  Object.assign(window, {
    climb: {
      facts: () => ({ ...facts }),
      at: () => ({ x: pos.x, y: pos.y, z: pos.z }),
      beat: () => beat && { ...beat },
      go: (x: number, z: number) => (path = way({ x, z })).length,
      herdsman: () => ({
        x: herdsman.root.position.x,
        z: herdsman.root.position.z,
        visible: herdsman.root.visible,
      }),
      /** What a reload would find now. */
      kept: () => {
        save();
        return JSON.parse(localStorage.getItem(slot)!);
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
        stool: courtDid,
        guards: set.court.guards(),
        heads: set.court.heads(),
        maid: { x: set.court.maid.x, z: set.court.maid.z },
        pourer: {
          x: set.court.pourer.x,
          z: set.court.pourer.z,
          at: screen(set.court.pourer, 2.35).x,
          y: screen(set.court.pourer, 2.35).y,
        },
      }),
      /** For scripts/same-game, which writes down all that can be seen. */
      world: () => ({ scene, cam, playing: playingName }),
      names: () => names.shown(),
      diamonds: () => news.boxes(),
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
        look: look.toArray(),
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

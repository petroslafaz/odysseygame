import { human, pigs } from "../people/actors";
import { top } from "../world/island";
import { bake, ball, box, group, scene, sin, stick } from "../world/art";
import { goat } from "../world/square";
import { cow } from "../world/yard";
import { at, chiefAt, kinderAt, mockerAt, old, princeAt, tableAt } from "./court";
import { dressed, step, walker } from "./farmday";
import { nameOut, type Facts, type SceneName } from "./journey";
import { clear, free, ground, movable, type Spot } from "./land";

// The court on the morning of the bow (issue #140): his bed of hides in the porch,
// Eurycleia with a broom by the servants' door, Eumaeus with three pigs, Philoetius
// with a heifer, Melanthius with two goats, and the suitors on their way in to eat
// (Od. 20). They are all at work before he gets up, and he goes to whom he likes.
// Where each stands is invented, and so is who can hear whom: Melanthius is close to
// the altar, and far from the gate and the door. scenes/morning.ts says what happens.

type Person = ReturnType<typeof human>;
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);

/** His bed in the porch. */
export const bedAt = at(2.5, -2.9),
  /** His stool, just inside the hall, and what he looks at from it. */
  stoolAt = at(0.4, -7.3),
  acrossHall = at(-2.4, -6.6);
const gateAt = at(0, 6.6),
  threshold = old(33.4, -52),
  broomAt = at(-4.7, -2.6),
  pigsAt = at(-4.7, 3.2),
  besidePigs = at(-3, 2.2),
  altarAt = at(2, 1.7),
  heiferAt = at(3.7, 3.8),
  // Where Philoetius walks to with him, out of Melanthius's hearing.
  asideAt = at(-0.9, 3.6),
  goatsAt = [at(6.2, -0.7), at(5.9, -3)],
  besideGoats = at(4.7, -1.3),
  // Where he waits for the men, once he has something to tell them.
  besideHall = at(-1.7, -2.9);
/** From this near, Melanthius hears what is said. */
const EARSHOT = 4.6;

/** Six of them are enough to fill the door, and where each sits down. */
const men: { role: "antinous" | "guest"; sits: Spot }[] = [
  { role: "antinous", sits: chiefAt },
  { role: "guest", sits: mockerAt },
  { role: "guest", sits: kinderAt },
  { role: "guest", sits: old(27.75, -55.38) },
  { role: "guest", sits: old(38.8, -55.38) },
  { role: "guest", sits: old(27.75, -61.03) },
];

export type Dawn = {
  facts: Facts;
  /** This is the morning, and he is in it. */
  here: boolean;
  speaker: string;
  scene: SceneName | undefined;
  /** What the court has done as lines were said. */
  did: Set<string>;
  /** Antinous's man has been told to stay beside him. */
  watched: boolean;
};

export function firstLight(swineherd: Person) {
  // ───────── His bed
  const bed = group(scene, bedAt.x, ground(bedAt.x, bedAt.z), bedAt.z);
  box(bed, "#a9744a", 0, 0.06, 0, 1.5, 0.1, 1.1, 0.1);
  for (let i = 0; i < 8; i++)
    ball(
      bed,
      i % 3 ? "#ffedbc" : "#e8d2a8",
      0.36 * ((i % 4) - 1.5),
      0.15,
      0.36 * (Math.floor(i / 4) - 0.5),
      0.28,
      0.08,
      0.26,
    );
  bake(bed, undefined, false);

  // ───────── The people
  const everyone: Person[] = [];
  const mk = (role: Parameters<typeof human>[0], from: Spot) => {
    const who = human(role);
    who.root.traverse((part) => (part.castShadow = false));
    stand(who, from);
    everyone.push(who);
    return who;
  };
  const stand = (who: Person, p: Spot) =>
    who.root.position.set(p.x, ground(p.x, p.z), p.z);
  const nurse = mk("nurse", broomAt),
    cowherd = mk("farmer", altarAt),
    herder = mk("goatherd", besideGoats),
    son = mk("son", gateAt),
    suitors = men.map(({ role }) => mk(role, gateAt));
  // The same dress as when she washed his feet.
  dressed(nurse, "#477d86", "#8fae4a");
  dressed(nurse, "#234658", "#4c6b2c");
  // He is not Eumaeus's twin: a red-brown man of the pastures.
  dressed(cowherd, "#e4dbcb", "#5a3a26");
  dressed(cowherd, "#b64621", "#2f6f63");
  dressed(suitors[2], "#97589c", "#4286ae");
  dressed(suitors[4], "#794080", "#8a5a2c");
  dressed(suitors[5], "#794080", "#3f6b4a");
  const broom = group(nurse.root, 0.3, 0.1, 0.5, 0.35);
  stick(broom, "#693428", [0, 0.12, 0.2], [0, 1.35, -0.25], 0.035);
  for (let i = -2; i <= 2; i++)
    stick(broom, "#cfab45", [0, 0.3, 0.13], [i * 0.08, 0, 0.28], 0.045);
  bake(broom, undefined, false);
  // The stool they let him have.
  const stool = group(scene, stoolAt.x, ground(stoolAt.x, stoolAt.z), stoolAt.z);
  box(stool, "#693428", 0, 0.4, 0, 0.5, 0.07, 0.4);
  for (const x of [-1, 1])
    for (const z of [-1, 1])
      box(stool, "#693428", x * 0.2, 0.18, z * 0.14, 0.05, 0.36, 0.05);
  bake(stool, undefined, false);

  // ───────── The beasts
  const before = scene.children.length,
    herd = pigs(),
    drove = group(scene);
  drove.add(...scene.children.slice(before, -1));
  // The three of them go round a place of their own. This is the middle of it.
  const middle = { x: 11.97, z: -8.3 };
  drove.position.set(
    pigsAt.x - middle.x,
    ground(pigsAt.x, pigsAt.z) - top - 0.05,
    pigsAt.z - middle.z,
  );
  const heifer = cow();
  heifer.root.position.set(
    heiferAt.x,
    ground(heiferAt.x, heiferAt.z),
    heiferAt.z,
  );
  heifer.root.rotation.y = -1.9;
  const goats = goatsAt.map((spot, i) => {
    const already = scene.children.length,
      pose = goat(i),
      parts = scene.children.slice(already),
      holder = group(scene);
    holder.add(...parts);
    holder.position.y = ground(spot.x, spot.z) - top;
    return { pose, parts, holder, spot };
  });
  /** They are in the way only while they are there. */
  const blocks = [
    { spot: pigsAt, r: 1.1 },
    { spot: heiferAt, r: 0.95 },
    ...goatsAt.map((spot) => ({ spot, r: 0.45 })),
  ].map(({ spot, r }) => {
    const moves = movable(spot.x, spot.z, -0.25);
    return (there: boolean) => moves(spot.x, spot.z, there ? r : -0.25);
  });

  const goes = new Map(
    [...everyone, swineherd].map((who) => [who, walker(who)] as const),
  );
  /** Walks there, and stands facing that. True once he is there. */
  function walks(
    who: Person,
    to: Spot,
    face: Spot,
    t: number,
    dt: number,
    pace: number,
    talks = false,
  ) {
    who.pose(t + to.x, goes.get(who)!(to, dt, face, pace), dt, talks);
    return far(who.root.position, to) < 0.15;
  }
  /** Goes to his seat at the tables, and sits down. */
  function sitsDown(who: Person, sits: Spot, t: number, dt: number, pace: number) {
    const p = who.root.position;
    if (!seated.has(who)) {
      if (walks(who, sits, sits, t, dt, pace)) seated.add(who);
      return;
    }
    step(who, sits, dt, { x: threshold.x, z: sits.z });
    who.pose(t + sits.x, 0, dt, false, false, true);
    p.y = ground(sits.x, sits.z) + 0.34;
  }
  const seated = new Set<Person>();
  /** How long the first of the men has been on his way in. */
  let since = 0;
  let shown = false,
    /** Eumaeus has been brought here, from wherever the day before left him. */
    came = false;
  const off = (him: Spot, x: number, z: number) => ({
    x: him.x + x,
    z: him.z + z,
  });
  /** At his side, on the side they come from, so that neither hides the other. */
  const beside = (who: Person, him: Spot) => {
    const side = who.root.position.x < him.x ? -1 : 1;
    return (
      [side, -side]
        .map((s) => off(him, s * 1.3, 0.35))
        .find((p) => clear(p.x, p.z)) ?? off(him, side * 1.3, 0.35)
    );
  };
  /** Comes up to him, and stops beside him. True once he is there. */
  function comesUp(
    who: Person,
    him: Spot,
    t: number,
    dt: number,
    talks: boolean,
  ) {
    const place = beside(who, him),
      near = far(who.root.position, place) < 1.5;
    who.pose(
      t,
      near ? step(who, place, dt, him, 2) : goes.get(who)!(place, dt, him, 2.7),
      dt,
      talks,
    );
    return far(who.root.position, place) < 0.2;
  }

  return {
    nurse: nurse.root.position,
    cowherd: cowherd.root.position,
    herder: herder.root.position,
    son: son.root.position,
    chief: suitors[0].root.position,
    mocker: suitors[1].root.position,
    kinder: suitors[2].root.position,
    watcher: suitors[3].root.position,
    chiefHead: suitors[0].head,
    mockerHead: suitors[1].head,
    kinderHead: suitors[2].head,
    /** Whether he is there to be seen. */
    here: (who: "nurse" | "cowherd" | "herder" | "son" | "suitors") =>
      shown &&
      { nurse, cowherd, herder, son, suitors: suitors[0] }[who].root.visible,
    /** Melanthius would hear what is said to someone who stands there. */
    hears: (who: Spot) => far(herder.root.position, who) < EARSHOT,
    /** The page has opened on a morning that had got this far. */
    already({ facts: f }: Dawn) {
      if (f.cowherd_aside) stand(cowherd, asideAt);
      if (f.overheard) stand(herder, besideHall);
      const sit = (who: Person, sits: Spot) => {
        stand(who, sits);
        seated.add(who);
      };
      if (!f.away || f.son_back) sit(son, princeAt);
      if (!f.feast) return;
      men.forEach(({ sits }, i) => {
        if (i !== 3 || !nameOut(f)) return sit(suitors[i], sits);
        stand(suitors[i], free(off(stoolAt, 1.4, -0.2)));
      });
      if (f.overheard || nameOut(f)) sit(herder, tableAt);
    },
    update(t: number, dt: number, him: Spot, w: Dawn) {
      const f = w.facts;
      if (shown !== w.here) blocks.forEach((block) => block(w.here));
      shown = w.here;
      for (const thing of [bed, stool, drove, heifer.root])
        thing.visible = shown;
      for (const { holder } of goats) holder.visible = shown;
      if (!shown) {
        for (const who of everyone) who.root.visible = false;
        return;
      }
      if (!came) {
        came = true;
        stand(swineherd, besidePigs);
      }
      swineherd.root.visible = true;
      nurse.root.visible = cowherd.root.visible = herder.root.visible = true;

      // ── Eurycleia sweeps by the door she has the key to.
      {
        const talks = w.speaker === "Eurycleia",
          afraid = f.nurse === "held",
          // She keeps glancing at him, until they have talked.
          looks = talks || (!f.swept && sin(t * 0.8) > 0.2);
        if (w.scene === "broom") comesUp(nurse, him, t, dt, talks);
        else
          walks(
            nurse,
            broomAt,
            looks && !afraid ? him : off(broomAt, 0.5, 2),
            t,
            dt,
            2.2,
            talks,
          );
        nurse.arm.rotation.x = -0.75 + (talks ? 0 : 0.3 * sin(t * 3.2));
        broom.rotation.z = talks ? 0 : 0.28 * sin(t * 3.2);
        if (afraid) nurse.head.rotation.x = 0.42;
      }

      // ── Eumaeus, by his pigs.
      {
        const talks = w.speaker === "Eumaeus";
        if (w.scene === "pigs") comesUp(swineherd, him, t, dt, talks);
        else
          walks(
            swineherd,
            besidePigs,
            // He can't keep his eyes off a man he has just been told about.
            f.swineherd_told ? him : pigsAt,
            t,
            dt,
            2.1,
            talks,
          );
        for (const pig of herd) pig(t);
      }

      // ── Philoetius, by the altar with his heifer. He looks across at him.
      {
        const { head, tail } = heifer,
          talks = w.speaker === "Philoetius" || w.speaker === "Cowherd",
          place = f.cowherd_aside ? asideAt : altarAt;
        head.rotation.x = 0.3 + 0.12 * sin(t * 0.8);
        tail.rotation.z = 0.25 * sin(t * 1.7);
        // He sets off for the gate as he says that he will.
        if (w.scene === "cowherd" && !w.did.has("aside"))
          comesUp(cowherd, him, t, dt, talks);
        else walks(cowherd, place, him, t, dt, 1.9, talks);
        if (w.did.has("wipes") && w.scene === "cowherd") {
          cowherd.head.rotation.x = 0.5 + 0.03 * sin(t * 5);
          cowherd.arm.rotation.x = -1.9;
        }
      }

      // ── Melanthius ties his goats. He stops work and comes a step closer when
      // there is something to hear. If the men have a name for the stranger, he
      // goes where the stranger goes.
      for (const { pose, parts, spot } of goats) {
        pose(t + spot.z, spot.x, spot.z, false, true);
        parts[0].rotation.y = 0.9 + 0.3 * sin(t * 0.4 + spot.z);
      }
      {
        const p = herder.root.position,
          talks = w.speaker === "Melanthius",
          follows = nameOut(f),
          listens = f.overhears && (w.scene === "cowherd" || w.scene === "pigs");
        if (f.men_in && (follows || f.overheard))
          sitsDown(herder, tableAt, t, dt, 2.5);
        else if (follows) {
          // A few steps behind him, and never into the hall before the men.
          const away = far(p, him),
            z = Math.max(threshold.z + 1.2, him.z),
            to =
              away < 3.6 && away > 2.2
                ? { x: p.x, z: p.z }
                : free({
                    x: him.x + ((p.x - him.x) / (away || 1)) * 2.8,
                    z: Math.max(z, him.z + ((p.z - him.z) / (away || 1)) * 2.8),
                  });
          walks(herder, to, him, t, dt, 2.3, talks);
        } else if (f.overheard && w.scene !== "cowherd")
          walks(herder, besideHall, him, t, dt, 2.4, talks);
        else {
          const to = listens
            ? {
                x: besideGoats.x + (him.x - besideGoats.x) * 0.3,
                z: besideGoats.z + (him.z - besideGoats.z) * 0.3,
              }
            : besideGoats;
          walks(herder, to, listens || talks ? him : goatsAt[0], t, dt, 1.2, talks);
          // At work he bends to the rope.
          if (!listens && !talks) {
            herder.root.rotation.x = 0.2 + 0.05 * sin(t * 2);
            herder.arm.rotation.x = -1 + 0.3 * sin(t * 2.6);
          } else herder.root.rotation.x = 0;
        }
      }

      // ── His son, in his place, or on his way to it a day late.
      const atHome = !f.away || (f.son_back && !w.did.has("son"));
      son.root.visible = atHome || w.did.has("son");
      if (atHome) sitsDown(son, princeAt, t, dt, 2);
      else if (son.root.visible) {
        if (w.scene === "son_walks_in" && far(son.root.position, him) < 3)
          walks(son, son.root.position, him, t, dt, 1);
        else sitsDown(son, princeAt, t, dt, 1.9);
      }

      // ── The suitors, one behind the other. Two of them stop at his stool.
      const stopping = nameOut(f) ? 1 : 2;
      if (f.men_in) since += dt;
      suitors.forEach((who, i) => {
        who.root.visible = f.men_in && (f.feast || since > i * 0.4);
        if (!who.root.visible) return;
        const { sits } = men[i],
          name = ["Antinous", "Eurymachus", "Amphinomus"][i],
          talks = w.speaker === name;
        if (i === 3 && w.watched) {
          // On the other side of him from Antinous.
          walks(who, free(off(stoolAt, 1.4, -0.2)), him, t, dt, 2.4);
          return;
        }
        if ((i && i !== stopping) || (f.feast && w.scene !== "men_return"))
          sitsDown(who, sits, t, dt, 2.9 - i * 0.15);
        else
          walks(
            who,
            free(i ? off(stoolAt, -2.9, -0.8) : off(stoolAt, -1.7, 0.2)),
            him,
            t,
            dt,
            3.2,
            talks,
          );
      });
    },
  };
}

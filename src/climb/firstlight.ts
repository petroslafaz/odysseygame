import { human, pigs } from "../people/actors";
import { top } from "../world/island";
import { bake, ball, box, cyl, group, scene, sin, stick } from "../world/art";
import { cow } from "../world/yard";
import { at, chiefAt, doorAt, kinderAt, mockerAt, old } from "./court";
import { dressed, step, walker } from "./farmday";
import { nameOut, type Facts, type SceneName } from "./journey";
import { clear, free, ground, movable, type Spot } from "./land";

// The court on the morning of the bow (issue #140): his bed of hides in the porch,
// the maids who slip out, Eurycleia with a broom, Eumaeus with three pigs,
// Philoetius with a heifer, and the suitors on their way in to eat (Od. 20). The
// maid with the bow, and a son who comes home late, are there only for some. Where
// each stands is invented. scenes/morning.ts says who comes, and when.

type Person = ReturnType<typeof human>;
const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);

/** His bed in the porch, and what he looks out on from it. */
export const bedAt = at(2.5, -2.9),
  outOver = at(0.2, 3);
const gateAt = at(0, 6.6),
  outside = at(3.2, 11),
  threshold = old(33.4, -52),
  inside = old(33.4, -54.6),
  broomAt = at(-1.4, -0.9),
  porchAt = at(-2.9, -2.9),
  penAt = at(6.3, 2.9),
  besidePen = at(4.9, 3.3),
  besideDoor = old(27.55, -50.8),
  strawAt = at(-5.2, 3.9),
  besideStraw = at(-3.7, 4.5);

/** Six of them are enough to fill the gate: how far each stops from him, and where
 * he sits down. Antinous is beside him, so that neither hides the other. */
const men: { role: "antinous" | "guest"; off: Spot; sits: Spot }[] = [
  { role: "antinous", off: { x: 1.5, z: 0.4 }, sits: chiefAt },
  { role: "guest", off: { x: 2.7, z: 1.3 }, sits: mockerAt },
  { role: "guest", off: { x: 0.2, z: 1.9 }, sits: kinderAt },
  { role: "guest", off: { x: 1.6, z: 2.3 }, sits: old(27.75, -55.38) },
  { role: "guest", off: { x: 2.9, z: 2.9 }, sits: old(38.8, -55.38) },
  { role: "guest", off: { x: -1.2, z: 2.6 }, sits: old(27.75, -61.03) },
];

export type Dawn = {
  facts: Facts;
  /** This is the morning, and he is in it. */
  here: boolean;
  speaker: string;
  scene: SceneName | undefined;
  /** What the court has done as lines were said. */
  did: Set<string>;
  /** Eumaeus is on his way in, or has come. The same of the others. */
  eumaeus: boolean;
  cowherd: boolean;
  men: boolean;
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
  const nurse = mk("nurse", doorAt),
    maids = [0, 1, 2].map(() => mk("maid", doorAt)),
    bearer = mk("maid", doorAt),
    cowherd = mk("farmer", outside),
    son = mk("son", outside),
    suitors = men.map(({ role }) => mk(role, outside));
  // The same dress as when she washed his feet.
  dressed(nurse, "#477d86", "#8fae4a");
  dressed(nurse, "#234658", "#4c6b2c");
  dressed(maids[1], "#ba5727", "#97295e");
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
  // The bow, in its case, up against her shoulder, or her arms would hide it.
  const bow = group(bearer.root, 0.46, 0.4, 0.5);
  bow.rotation.z = -0.12;
  stick(bow, "#5d3320", [0, 0, 0], [0, 2.3, 0], 0.14);
  for (const y of [0, 0.75, 1.55, 2.3])
    ball(bow, "#ffba43", 0, y, 0, 0.17, 0.1, 0.17);
  bake(bow, undefined, false);

  // ───────── The beasts
  const before = scene.children.length,
    herd = pigs(),
    drove = group(scene);
  drove.add(...scene.children.slice(before, -1));
  // The three of them go round a place of their own. This is the middle of it.
  const middle = { x: 11.97, z: -8.3 };
  const pigsAt = { ...outside };
  const heifer = cow();
  let stride = 0;
  const heiferAt = { ...outside };
  const pen = movable(penAt.x, penAt.z, -0.25),
    straw = movable(strawAt.x, strawAt.z, -0.25);
  let penned = false,
    tied = false;
  /** Goes there at this pace. Says how far it went. */
  const drives = (from: Spot, to: Spot, dt: number, pace: number) => {
    const left = far(from, to),
      gone = left > 0.05 ? Math.min(left, dt * pace) : 0;
    if (gone) {
      from.x += ((to.x - from.x) / left) * gone;
      from.z += ((to.z - from.z) / left) * gone;
    }
    return gone;
  };
  /** In by the gate, and not through the wall. */
  const driven = (from: Spot, to: Spot, dt: number, pace: number) =>
    drives(from, from.z > gateAt.z + 0.2 ? gateAt : to, dt, pace);

  const goes = new Map(
    [...everyone, swineherd].map((who) => [who, walker(who)] as const),
  );
  /** Who has left the court, and how far along the way out the others are. */
  const gone = new Set<Person>(),
    passed = new Map<Person, number>();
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
  /** Walks out of the picture, for good. */
  function leaves(
    who: Person,
    by: Spot[],
    t: number,
    dt: number,
    pace: number,
  ) {
    if (gone.has(who)) return;
    const to = by[passed.get(who) ?? 0];
    if (walks(who, to, to, t, dt, pace)) {
      const next = (passed.get(who) ?? 0) + 1;
      if (next < by.length) passed.set(who, next);
      else gone.add(who);
    }
  }
  const seated = new Set<number>();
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

  const met = { eumaeus: false, cowherd: false, nurse: false };
  return {
    nurse: nurse.root.position,
    cowherd: cowherd.root.position,
    son: son.root.position,
    chief: suitors[0].root.position,
    mocker: suitors[1].root.position,
    kinder: suitors[2].root.position,
    watcher: suitors[3].root.position,
    chiefHead: suitors[0].head,
    mockerHead: suitors[1].head,
    kinderHead: suitors[2].head,
    /** Each has come to where he has something to say. */
    met: () => met,
    /** Whether he is there to be seen. */
    here: (who: "nurse" | "cowherd" | "son" | "suitors") =>
      shown && { nurse, cowherd, son, suitors: suitors[0] }[who].root.visible,
    /** Philoetius is with him at once, for a page that opens on what he told him. */
    beside(him: Spot) {
      stand(cowherd, beside(cowherd, him));
      Object.assign(heiferAt, strawAt);
      met.cowherd = true;
    },
    /** The page has opened on a morning that had got this far. */
    already({ facts: f }: Dawn) {
      if (f.thundered) maids.forEach((who) => gone.add(who));
      if (f.nurse_out) stand(nurse, f.swept ? porchAt : broomAt);
      if (f.saw_bow) gone.add(bearer);
      if (f.pigs_in) {
        Object.assign(pigsAt, penAt);
        stand(swineherd, besideDoor);
      }
      if (f.son_back) gone.add(son);
      if (f.met_cowherd) {
        Object.assign(heiferAt, strawAt);
        stand(cowherd, besideStraw);
      }
      if (f.feast)
        men.forEach(({ sits }, i) => {
          if (i === 3 && nameOut(f)) return stand(suitors[i], at(1.2, -1.2));
          stand(suitors[i], sits);
          seated.add(i);
        });
    },
    update(t: number, dt: number, him: Spot, w: Dawn) {
      const f = w.facts;
      shown = w.here;
      bed.visible = shown;
      drove.visible = shown && w.eumaeus;
      heifer.root.visible = shown && w.cowherd;
      if (!shown) {
        for (const who of everyone) who.root.visible = false;
        return;
      }
      if (w.eumaeus) swineherd.root.visible = true;

      // ── Three of the maids run across the court and out, while it is dark.
      maids.forEach((who, i) => {
        who.root.visible = w.did.has("slips") && !gone.has(who);
        if (who.root.visible)
          leaves(who, [gateAt, outside], t + i, dt, 3.1 - i * 0.45);
      });

      // ── Eurycleia sweeps in the middle of the court, and then in the porch.
      nurse.root.visible = f.thundered;
      if (f.thundered) {
        // She stops beside him while they talk.
        const place =
            w.scene === "broom"
              ? beside(nurse, him)
              : f.swept
                ? porchAt
                : broomAt,
          talks = w.speaker === "Eurycleia",
          // She only looks up at a man she isn't afraid of.
          looks = talks || (!f.swept && far(nurse.root.position, him) < 3);
        met.nurse = walks(
          nurse,
          place,
          looks && f.nurse !== "held" ? him : off(place, 0.5, 2),
          t,
          dt,
          2.2,
          talks,
        );
        nurse.arm.rotation.x = -0.75 + (talks ? 0 : 0.3 * sin(t * 3.2));
        broom.rotation.z = talks ? 0 : 0.28 * sin(t * 3.2);
        if (f.nurse === "held") nurse.head.rotation.x = 0.42;
      }

      // ── The bow goes by, from the women's side to the hall.
      bearer.root.visible = w.did.has("bow") && !gone.has(bearer);
      if (bearer.root.visible) {
        leaves(
          bearer,
          [at(-5.6, -2.1), at(-1.2, -1.9), threshold, inside],
          t,
          dt,
          1.25,
        );
        bearer.arm.rotation.x = bearer.right.rotation.x = -1.1;
      }

      // ── Eumaeus and his pigs. He comes up to him, and then goes to the door.
      if (w.eumaeus) {
        if (!came) {
          came = true;
          if (!f.pigs_in) stand(swineherd, outside);
        }
        driven(pigsAt, penAt, dt, 2.1);
        if (!penned && far(pigsAt, penAt) < 0.1) {
          penned = true;
          pen(penAt.x, penAt.z, 1.1);
        }
        const talks = w.speaker === "Eumaeus";
        if (f.pigs_in && w.scene !== "pigs")
          walks(swineherd, besideDoor, him, t, dt, 2.4, talks);
        else if (!penned) walks(swineherd, besidePen, penAt, t, dt, 2.1);
        else met.eumaeus = comesUp(swineherd, him, t, dt, talks);
        for (const pig of herd) pig(t);
        drove.position.set(
          pigsAt.x - middle.x,
          ground(pigsAt.x, pigsAt.z) - top - 0.05,
          pigsAt.z - middle.z,
        );
      }

      // ── His son, a day late, straight across the court to his mother.
      son.root.visible = w.did.has("son") && !gone.has(son);
      if (son.root.visible) {
        if (w.speaker === "Telemachus")
          son.pose(
            t,
            step(son, son.root.position, dt, swineherd.root.position),
            dt,
            true,
          );
        else leaves(son, [gateAt, at(2, 0.2), threshold, inside], t, dt, 1.9);
      }

      // ── Philoetius ties up the heifer, and comes over with his hand out.
      cowherd.root.visible = w.cowherd;
      if (w.cowherd) {
        const step_ = driven(heiferAt, strawAt, dt, 1.9),
          to = step_
            ? heiferAt.z > gateAt.z + 0.2
              ? gateAt
              : strawAt
            : at(-9, 4);
        stride += step_ * 4.55;
        const { root, head, legs, tail } = heifer,
          a =
            Math.atan2(to.x - heiferAt.x, to.z - heiferAt.z) - root.rotation.y;
        root.position.set(
          heiferAt.x,
          ground(heiferAt.x, heiferAt.z),
          heiferAt.z,
        );
        root.rotation.y +=
          Math.atan2(sin(a), Math.cos(a)) * Math.min(1, dt * 4);
        legs.forEach(
          (leg, i) =>
            (leg.rotation.x =
              (i === 0 || i === 3 ? 1 : -1) * sin(stride) * (step_ ? 0.43 : 0)),
        );
        head.rotation.x = step_ ? 0.13 : 0.3 + 0.12 * sin(t * 0.8);
        tail.rotation.z = 0.25 * sin(t * 1.7);
        if (!tied && far(heiferAt, strawAt) < 0.1) {
          tied = true;
          straw(strawAt.x, strawAt.z, 0.95);
        }
        const talks = w.speaker === "Philoetius";
        if (w.did.has("goes") || (f.met_cowherd && w.scene !== "cowherd"))
          walks(
            cowherd,
            besideStraw,
            f.cowherd_knows === "told" ? him : heiferAt,
            t,
            dt,
            2,
            talks,
          );
        else if (!tied) walks(cowherd, besideStraw, heiferAt, t, dt, 1.9);
        else met.cowherd = comesUp(cowherd, him, t, dt, talks);
        // He weeps into his hand.
        if (w.did.has("weeps") && !w.did.has("goes")) {
          cowherd.head.rotation.x = 0.5 + 0.03 * sin(t * 5);
          cowherd.arm.rotation.x = -1.9;
        }
      }

      // ── The suitors, in at the gate one behind the other, and then to their seats.
      suitors.forEach((who, i) => {
        who.root.visible = w.men;
        if (!w.men) return;
        const { off: away, sits } = men[i],
          p = who.root.position,
          name = ["Antinous", "Eurymachus", "Amphinomus"][i],
          talks = w.speaker === name;
        if (seated.has(i)) {
          step(who, sits, dt, { x: threshold.x, z: sits.z });
          who.pose(t + i, 0, dt, !name && sin(t * 0.6 + i) > 0.5, false, true);
          p.y = ground(sits.x, sits.z) + 0.34;
          return;
        }
        if (i === 3 && w.watched) {
          // On the other side of him from Antinous.
          walks(who, free(off(him, -1.3, 0.3)), him, t, dt, 2.2);
          return;
        }
        if (w.did.has("sits") || f.feast) {
          // The door is narrow, so they go in in turn.
          if (walks(who, sits, him, t, dt, 2.7 - i * 0.2)) seated.add(i);
          return;
        }
        // One behind the other. The last is still on the road as the first stops.
        if (!i) since += dt;
        if (since < i * 0.55) who.pose(t, 0, dt);
        else walks(who, free(off(him, away.x, away.z)), him, t, dt, 2.6, talks);
      });
    },
  };
}

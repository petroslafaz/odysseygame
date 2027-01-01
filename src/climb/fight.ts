import * as T from "three";
import { human } from "../people/actors";
import { clamp, shade } from "../world/art";
import { laughs, old } from "./court";
import { ground, home } from "./land";
import { laugh, murmur, silence, thud } from "./uproar";

// The fight with Irus (issue #182), in the court before the threshold, as in Homer
// (Od. 18). He holds to draw back and lets go to strike, and has to hit just hard
// enough. There is no measure of it on the page: he leans further back, and the men
// get louder until they go quiet. Only Odysseus strikes. climb.ink has the words.

type Man = ReturnType<typeof human>;
/** How long he holds, in seconds, and what it does. */
const WEAK = 0.75, // let go before this: nothing much happens
  HARD = 1.45, // let go after this: no beggar hits like that
  FULL = 2.1; // as far back as he can lean
/** Irus is fat and tall, and has no strength in him (Od. 18.1-4). */
const BIG = new T.Vector3(1.42, 1.16, 1.42);
const ring = old(33.3, -47.6);
/** Just outside the door, and where he goes up to him. */
export const irusAt = old(34.3, -49.9);
export const facing = { x: irusAt.x - 2, z: irusAt.z + 0.3 };
/** Where he stands again once it is over, just inside. */
export const afterwards = old(33.5, -54.4);
/** Where Eumaeus watches from. */
export const beside = { x: ring.x + 3.7, z: ring.z - 1.5 };
/** Where the rest of them stand, by who they are, round the two of them. */
const places: [x: number, z: number][] = [
  [-1.25, -3.1], // Antinous
  [2.75, -2.7], // his son
  [-3.7, -1.5], // Medon
  [-2.55, -2.8],
  [1.3, -3.2],
  [4, 0.1],
  [-3.9, 2],
  [0.05, -3.5],
  [4.3, 2.3],
];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ease = (a: number, b: number, k: number, dt: number) =>
  a + (b - a) * (1 - Math.exp(-dt * k));
type Result = "soft" | "won" | "hard";
export function fight(him: Man, says: (words: "measure" | `bout_${Result}`) => void) {
  const irus = human("trader");
  irus.root.traverse((part) => (part.castShadow = false));
  irus.root.rotation.order = "YXZ";
  irus.root.scale.copy(BIG);
  irus.root.position.set(irusAt.x, ground(irusAt.x, irusAt.z), irusAt.z);
  // His staff stays out of it.
  const staff = him.right.children.filter((part) => part.type === "Group");
  const cam = new T.PerspectiveCamera(30, 1, 1, 160);
  const dust = Array.from({ length: 14 }, () => {
    const puff = shade(0, 0, 0, 0.3, 0.3, 0.2);
    puff.visible = false;
    return { puff, x: 0, z: 0, vx: 0, vz: 0, at: -9 };
  });

  let mode: "off" | "ready" | "drawing" | "strike" | "after" = "off",
    crowd: { man: Man; x: number; z: number; late: number; son: boolean }[] = [],
    clock = 0,
    since = 0,
    held = 0,
    stop = 0,
    result: Result = "soft",
    tries = 0,
    landed = false,
    dim = 1;
  // Irus: pushed back, falling, sliding. Then him: shoved, and his own blow.
  let knock = 0,
    knocked = 0,
    tilt = 0,
    falls = 0,
    slide = 0,
    slides = 0,
    flies = false,
    shove = 0,
    shoves = 0,
    down = false,
    lean = 0,
    arm = 0,
    lunge = 0,
    grown = 1,
    foe = 0;
  let mood: "wait" | "lean" | "laugh" | "hush" = "wait",
    moodAt = 0;
  const feel = (now: typeof mood) => {
    if (now !== mood) [mood, moodAt] = [now, clock];
  };
  let later: { at: number; does: () => void }[] = [];
  const then = (wait: number, does: () => void) => later.push({ at: clock + wait, does });

  function ready() {
    mode = "ready";
    since = clock;
    held = knock = knocked = tilt = falls = slide = slides = shove = shoves = 0;
    landed = flies = down = false;
    feel("wait");
  }
  function raise(x: number, z: number, many: number, force: number) {
    dust.slice(0, many).forEach((one, i) => {
      const a = (i / many) * 6.28;
      Object.assign(one, { x, z, vx: Math.cos(a) * force, vz: Math.sin(a) * force * 0.6, at: clock });
    });
  }
  function lands() {
    landed = true;
    mode = "after";
    since = clock;
    stop = calm ? 0 : { soft: 0.02, won: 0.1, hard: 0.2 }[result];
    if (result === "soft") {
      thud(0.12);
      knocked = 1.1;
      tries++;
      // Irus shoves him down, and they enjoy it.
      then(0.62, () => {
        thud(0.4);
        shoves = 2.6;
        down = true;
        laugh(0.6, 0.1);
        feel("laugh");
        says("bout_soft");
      });
      then(2.3, () => (down = false));
      then(3.2, ready);
    } else if (result === "won") {
      thud(0.62);
      thud(0.5, 0.42);
      falls = 1.5;
      slides = 0.4;
      laugh(0.85, 0.3);
      murmur(0.3);
      then(0.3, () => feel("laugh"));
      then(1.5, () => says("bout_won"));
    } else {
      thud(1);
      thud(0.95, 0.5);
      silence();
      falls = 1.62;
      slides = 1.9;
      flies = true;
      feel("hush");
      then(2.3, () => says("bout_hard"));
    }
  }

  return {
    cam,
    irus: irus.root.position,
    on: () => mode !== "off",
    /** He can draw back now. */
    waits: () => mode === "ready",
    /** He has held it too briefly more than once. */
    tooSoft: () => tries > 1,
    /** How much light there is. It goes, as if a cloud had passed, when they fall quiet. */
    light: () => dim,
    state: () => ({ mode, result, held, mood, tries, tilt, slide }),
    /** These men stand round them. */
    starts(men: { man: Man; son?: boolean }[]) {
      crowd = men.slice(0, places.length).map(({ man, son = false }, i) => {
        const [x, z] = places[i];
        man.root.position.set(ring.x + x, home.y, ring.z + z);
        return { man, x, z, late: (i * 0.137) % 0.45, son };
      });
      clock = tries = 0;
      later = [];
      [lean, arm, lunge, grown, foe, dim] = [0, -0.75, 0, 1, 0, 1];
      mood = "wait";
      ready();
      murmur(0.16);
      says("measure");
    },
    ends() {
      mode = "off";
      later = [];
      crowd = [];
      silence();
      for (const one of dust) one.puff.visible = false;
      him.root.scale.setScalar(1);
      him.root.rotation.x = 0;
    },
    draw() {
      if (mode !== "ready") return;
      mode = "drawing";
      held = 0;
      since = clock;
    },
    strike() {
      if (mode !== "drawing") return;
      result = held < WEAK ? "soft" : held < HARD ? "won" : "hard";
      mode = "strike";
      since = clock;
      landed = false;
    },
    /** The phone took his touch away. That is not a blow. */
    rests() {
      if (mode !== "drawing") return;
      ready();
      murmur(0.16);
    },
    resize() {
      cam.aspect = innerWidth / innerHeight;
      // The view never moves. Both men, and Irus where he falls, fit across the page.
      const from = Math.max(12.5, 7.5 / (2 * Math.tan((cam.fov * Math.PI) / 360) * cam.aspect)),
        x = ring.x,
        y = home.y + 1.75,
        z = ring.z - 0.4;
      cam.position.set(x, y + from * 0.36, z + from * 0.93);
      cam.lookAt(x, y, z);
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld();
    },
    /** Irus by himself, before it. */
    stands(t: number, dt: number, here: boolean, to: { x: number; z: number }, talks: boolean) {
      irus.root.visible = here;
      if (!here) return;
      irus.root.position.set(irusAt.x, ground(irusAt.x, irusAt.z), irusAt.z);
      irus.root.rotation.set(0, Math.atan2(to.x - irusAt.x, to.z - irusAt.z), 0);
      irus.pose(t, 0, dt, talks);
    },
    update(real: number, speaker: string) {
      // The world stops for a moment when the blow lands.
      let dt = real;
      if (stop > 0) {
        stop -= real;
        dt = 0;
      }
      clock += dt;
      const t = clock,
        due = later.filter((one) => one.at <= t);
      later = later.filter((one) => one.at > t);
      for (const one of due) one.does();
      if (mode === "drawing") held = Math.min(held + dt, 9);
      const drawing = mode === "drawing",
        pull = drawing ? clamp(held / FULL) : 0,
        past = drawing && held > HARD;
      // Louder and closer as he draws back, then quiet, and a step away.
      if (drawing) {
        murmur(past ? 0.02 : 0.16 + clamp(held / HARD) * 0.75, past ? 0.05 : 0.1);
        feel(past ? "hush" : held > 0.25 ? "lean" : "wait");
      }

      // ── Him: his whole body goes back, and he grows, as Athena makes him in Homer.
      const s = t - since,
        striking = mode === "strike",
        hit = striking ? clamp(s / 0.1) : mode === "after" && !down && landed ? clamp(1 - s / 0.55) : 0,
        reach = { soft: 0.45, won: 0.85, hard: 1.1 }[result],
        pushes = result === "soft" && mode === "after" ? Math.max(0, 1 - Math.abs(s - 0.62) / 0.22) : 0;
      foe = ease(foe, -pushes, 22, dt);
      lean = striking
        ? ease(lean, -0.42 * reach, 34, dt)
        : ease(lean, drawing ? 0.12 + pull * 0.5 : -0.42 * reach * hit, 9, dt);
      arm = striking
        ? ease(arm, -1.75, 40, dt)
        : ease(arm, drawing ? 0.7 + pull * 1.5 : hit ? -1.75 * hit : -0.75, 9, dt);
      lunge = striking
        ? ease(lunge, 0.75 * reach, 26, dt)
        : ease(lunge, drawing ? -0.15 - pull * 0.55 : hit * 0.75 * reach, 8, dt);
      grown = ease(grown, 1 + (drawing ? pull * 0.22 : hit * 0.1), 7, dt);
      shove = Math.max(0, shove + shoves * dt);
      shoves = ease(shoves, down ? 0 : -shove * 3, 5, dt);
      const tremble = past && !calm ? Math.sin(t * 52) * 0.02 : 0;
      him.pose(t, !down && Math.abs(shoves) > 0.4 ? dt * 0.8 : 0, dt);
      for (const part of staff) part.visible = false;
      him.root.visible = true;
      him.root.rotation.order = "YXZ";
      him.root.position.set(ring.x - 1.12 + lunge - shove + tremble, home.y, ring.z + 0.15);
      him.root.rotation.set(ease(him.root.rotation.x, down ? -1.15 : 0, down ? 11 : 6, dt), Math.PI / 2, 0);
      him.root.scale.setScalar(grown);
      // The blow comes from the side nearest to us, so it can be seen.
      him.arm.rotation.x = arm;
      him.right.rotation.x = -0.9 - (drawing ? 0.35 : 0);
      const chest = him.head.parent!;
      chest.rotation.x = 0.084 - lean;
      chest.rotation.y = drawing ? -pull * 0.75 : hit ? 0.45 : 0;
      if (striking && s > 0.1) lands();

      // ── Irus
      knock += knocked * dt;
      knocked = ease(knocked, -knock * 9, 7, dt);
      const was = tilt;
      tilt = ease(tilt, falls, flies ? 7 : 5.2, dt);
      if (falls && was < 1.25 && tilt >= 1.25)
        raise(1.3 + slide, 0.1 - (flies ? slide : 0), flies ? 14 : 8, flies ? 2.4 : 1.4);
      slide += slides * dt;
      slides = ease(slides, 0, slide > 2.6 ? 14 : 3.6, dt);
      const arc = falls ? Math.sin(clamp(tilt / falls) * Math.PI) : 0,
        sway = mode === "ready" || drawing ? Math.sin(t * 3.4) * 0.09 : 0,
        push = Math.max(0, knock);
      irus.root.visible = true;
      irus.pose(t, 0, dt, speaker === "Irus");
      irus.root.position.set(
        ring.x + 1.12 + push * 0.6 + slide + sway + foe * 0.42 - tilt * 0.233,
        home.y + arc * (flies ? 1.5 : 0.22) + tilt * 0.28,
        ring.z + 0.15 - slide * (flies ? 1.1 : 0.12),
      );
      irus.root.rotation.set(
        -tilt - push * 0.3 - foe * 0.34,
        -Math.PI / 2 + (flies ? 0.36 : 0.16) * tilt,
        0,
      );
      const kicks = falls && !flies && tilt > 1.2 ? Math.sin(t * 9) * 0.35 * clamp(3 - s) : 0;
      irus.right.rotation.x = tilt > 0.4 ? -2.2 : foe < -0.02 ? foe * 1.8 : -1 + sway * 2;
      irus.arm.rotation.x = tilt > 0.4 ? -2.4 + kicks : -0.95 - sway * 2;

      // ── Everyone else. His son doesn't laugh.
      for (const one of crowd) {
        const age = Math.max(0, t - moodAt - one.late),
          r = Math.hypot(one.x, one.z),
          away = mood === "hush" ? 0.75 * clamp(age * 3) : mood === "lean" ? -0.5 * clamp(age * 1.6) : 0,
          // They get out of his way.
          aside = falls && one.x > 2.4 && one.z > -2 ? 1 : 0,
          at = one.man.root.position,
          nx = ease(at.x, ring.x + one.x * (1 + away / r) + aside * (flies ? 0.6 : 0.2), 6, dt),
          nz = ease(at.z, ring.z + one.z * (1 + away / r) - aside * (one.z > 1 ? -0.7 : 1.5), 6, dt),
          moved = Math.hypot(nx - at.x, nz - at.z);
        one.man.root.visible = true;
        one.man.pose(t + one.late * 9, moved > 0.004 ? moved : 0, dt);
        if (mood === "laugh" && !one.son)
          laughs(one.man, clamp(age * 4) * clamp(3.6 - age), t + one.late);
        at.set(nx, home.y, nz);
        // They look at the fight, then at whoever fell, and when it goes quiet, at him.
        const aim =
          mood === "hush" && !drawing && age > 0.7
            ? him.root.position.x
            : mode === "after" && falls
              ? irus.root.position.x
              : ring.x;
        one.man.root.rotation.set(0, Math.atan2(aim - nx, ring.z + 0.15 - nz), 0);
      }
      for (const one of dust) {
        const a = t - one.at;
        one.puff.visible = a >= 0 && a < 0.7;
        if (!one.puff.visible) continue;
        const k = 0.25 + a * 1.1;
        one.puff.position.set(ring.x + one.x + one.vx * a, home.y + 0.05 + a * 0.3, ring.z + one.z + one.vz * a);
        one.puff.scale.set(k, k, 1);
      }
      dim = ease(dim, mood === "hush" ? 0.45 : 1, 5, dt || real);
    },
  };
}

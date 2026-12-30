import * as T from "three";
import { clamp, sin } from "../world/art";
import {
  argosAt,
  farm,
  ground,
  home,
  overlook,
  pool,
  townGate,
  townSpring,
  townSquare,
  type Spot,
} from "./land";
import { strip } from "./strip";
import { smooth } from "./telemachus";

// The camera: the game's angle, a little wider for looking about. It follows him
// over the land by itself. What matters in a scene it is told, as shots, and it
// never works that out from the story.

/** What a scene wants to be seen, while nobody is talking to him. */
export type Shot = {
  /** Where to look. What is left out stays as it is with him. */
  at: { x: number; y?: number; z?: number };
  /** How far from him to there the view moves, from 0 to 1. */
  share: number;
  /** How much nearer than usual. */
  closer?: number;
  /** How much of the land must fit across the page. */
  across?: number;
};
type Now = {
  t: number;
  /** Where he is. */
  him: T.Vector3;
  /** How long he has stood still. */
  still: number;
  talking: boolean;
  /** Whom he is talking to, if it is someone who is there. */
  partner: T.Vector3 | undefined;
  /** The later ones begin where the earlier ones leave the view. */
  shots: Shot[];
  /** Away from him altogether: the ship, and how wide a view she needs. */
  away: { x: number; y: number; z: number; wide: number } | undefined;
};

const far = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.z - b.z);
const offset = new T.Vector3(0, 28, 31).multiplyScalar(1.6);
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

export function follower(cam: T.OrthographicCamera) {
  const look = new T.Vector3(),
    goal = new T.Vector3(),
    spare = new T.Vector3(),
    drift = new T.Vector3(),
    pull = new T.Vector3(),
    ray = new T.Raycaster(),
    pointer = new T.Vector2();
  let pinched = 1,
    closeness = 1,
    wideOpen = 0,
    zooming = 0,
    jump = false,
    glide:
      { from: T.Vector3; zoom: number; at: number; long: number } | undefined;
  cam.far = 160;
  /** How a point on the island lies on the page. */
  function screen(p: T.Vector3, up = 0) {
    spare.copy(p);
    spare.y += up;
    spare.project(cam);
    return {
      x: ((spare.x + 1) / 2) * innerWidth,
      y: ((1 - spare.y) / 2) * (innerHeight + strip()) - strip(),
    };
  }
  return {
    /** What it looks at now. */
    look,
    screen,
    /** The same, once the camera has caught up with him. */
    settled: (p: T.Vector3, up: number) =>
      screen(p.clone().sub(goal).add(look), up),
    /** The spot of ground under a point on the glass. */
    under(x: number, y: number) {
      const down = (y + strip()) / (innerHeight + strip());
      pointer.set((x / innerWidth) * 2 - 1, 1 - down * 2);
      ray.setFromCamera(pointer, cam);
      const p = ray.ray.origin.clone(),
        d = ray.ray.direction.clone().multiplyScalar(0.25);
      for (let i = 0; i < 600; i++) {
        p.add(d);
        if (p.y <= Math.max(0, ground(p.x, p.z))) break;
      }
      return p;
    },
    /** The player's own nearer or further. */
    pinch: (by: number) => void (pinched = clamp(pinched * by, 0.7, 1.8)),
    /** The next move is made at once, in the dark. */
    jump: () => void (jump = true),
    /** One long look to what comes next, as from the fire to the ship. It draws
     * back on the way, so that the hill between them can be seen. */
    glide: (at: number, long: number) =>
      void (glide = { from: look.clone(), zoom: cam.zoom, at, long }),
    gliding: () => !!glide,
    /** Fits the page. */
    resize() {
      const aspect = innerWidth / innerHeight,
        h = Math.max(16.95, 10.3 / aspect);
      cam.top = h / 2;
      cam.bottom = -cam.top;
      cam.right = cam.top * aspect;
      cam.left = -cam.right;
      // The strip behind the clock is more of the same view, above the glass.
      cam.setViewOffset(
        innerWidth,
        innerHeight,
        0,
        -strip(),
        innerWidth,
        innerHeight + strip(),
      );
      cam.updateProjectionMatrix();
    },
    follow(dt: number, now: Now, snap = false) {
      const { him, still, partner, away } = now;
      snap ||= jump;
      jump = false;
      const open = rooms.some(([p, near]) => far(him, p) < near) ? 1 : 0.87;
      closeness += (open - closeness) * (snap ? 1 : 1 - Math.exp(-dt * 0.9));
      let framing = pinched;
      if (partner) {
        framing = clamp(
          (cam.right * 1.5) / (far(him, partner) + 2.4),
          1.15,
          2.1,
        );
        goal.copy(him).lerp(partner, 0.5);
        // Keep both of them clear of the words below.
        goal.y += 1 - (cam.top * 0.3) / framing;
      } else {
        goal.copy(him);
        goal.x += 0.6;
        goal.y += 0.9;
        // On the sand he looks up the steps, as he does in the game.
        goal.z -=
          1.9 + (him.y < 2.4 ? 2.3 * clamp(1 - (2.7 - him.z) * 0.21) : 0);
        framing *= closeness;
        for (const { at, share, closer = 1, across } of now.shots) {
          goal.lerp(spare.set(at.x, at.y ?? goal.y, at.z ?? goal.z), share);
          framing *= closer;
          if (across) framing *= Math.min(1, (cam.right * 2) / across);
        }
      }
      // Where the goat path opens, the whole island comes into view: the bay he
      // woke in, and his own roof. Nobody tells him what it is.
      let quick = 3.4;
      const opens = now.talking
        ? 0
        : clamp((6.5 - far(him, overlook)) / 4.5) * (still > 0.4 ? 1 : 0.42);
      // It opens and closes gently, and never in one frame.
      wideOpen += (opens - wideOpen) * (snap ? 1 : 1 - Math.exp(-dt * 1.8));
      if (wideOpen > 0.002) {
        const wide = Math.min(1, (cam.right * 2) / 40, (cam.top * 2) / 89);
        goal.lerp(spare.set(3.5, 12, -48), wideOpen);
        framing = framing * Math.pow(wide, wideOpen);
        quick -= 1.9 * Math.min(1, wideOpen * 3);
      }
      if (away) {
        goal.set(away.x, away.y, away.z);
        framing = Math.min(1, (cam.right * 2) / away.wide);
        quick = 4;
      }
      if (glide) {
        const u = (now.t - glide.at) / glide.long,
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
    },
  };
}

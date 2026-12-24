import * as T from "three";
import { clamp, scene } from "../world/art";
import type { Spot } from "./land";

// Every light on the island is paid for by every pixel, near it or not, lit or
// not. So there is one, and it goes to whichever fire he is looking at.
type Flame = {
  /** As bright as a light of its own would be. */
  intensity: number;
  color: T.Color;
  position: T.Vector3;
  distance: number;
  decay: number;
};
const flames: Flame[] = [];
export function flame(color: string, distance: number, decay: number) {
  const made: Flame = {
    intensity: 0,
    color: new T.Color(color),
    position: new T.Vector3(),
    distance,
    decay,
  };
  flames.push(made);
  return made;
}

/** Call this once everything is built. */
export function lantern() {
  // The game's own fire sits in the hearth, which has a flame here already.
  const old: T.Object3D[] = [];
  scene.traverse((o) => o instanceof T.PointLight && old.push(o));
  for (const o of old) o.removeFromParent();
  const light = new T.PointLight();
  scene.add(light);
  return (eye: Spot) => {
    let best: Flame | undefined,
      near = Infinity;
    for (const f of flames) {
      const d = Math.hypot(f.position.x - eye.x, f.position.z - eye.z);
      if (f.intensity > 0.01 && d < near) [best, near] = [f, d];
    }
    light.intensity = 0;
    if (!best) return;
    light.color.copy(best.color);
    light.position.copy(best.position);
    light.distance = best.distance;
    light.decay = best.decay;
    // It has gone out before it is needed anywhere else.
    light.intensity = best.intensity * clamp((21 - near) / 6);
  };
}

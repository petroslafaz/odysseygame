import * as T from "three";
import { group, scene, sin } from "../../world/art";
import { smooth } from "../telemachus";
import { ground } from "../land";

/** The suitors' men on the north shore before dawn, looking for ships that aren't
 * there (issue #171). They are only seen from the sea, and only their fire. */
export function torches() {
  const all = group(scene),
    fire = new T.MeshBasicMaterial({ color: "#ffc46b" }),
    wood = new T.MeshBasicMaterial({ color: "#2a1a18" }),
    glow = new T.SpriteMaterial({
      color: "#ff8a2a",
      map: round(),
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    });
  const men = [
    [-8.9, -39],
    [-9.7, -42.5],
    [-8.7, -45],
    [-9.9, -48.6],
    [-9.3, -51],
    [-10.1, -55],
    [-8.8, -57.4],
    [-9.6, -61.5],
    [-9.1, -65],
  ].map(([x, z], i) => {
    const one = group(all, x, Math.max(0, ground(x, z)), z),
      flame = new T.Mesh(new T.SphereGeometry(0.3, 8, 6), fire),
      halo = new T.Sprite(glow),
      pole = new T.Mesh(new T.CylinderGeometry(0.06, 0.06, 1.6, 5), wood);
    pole.position.y = 0.8;
    flame.position.y = halo.position.y = 1.9;
    halo.scale.setScalar(5);
    one.add(pole, flame, halo);
    return { one, halo, x, z, i };
  });
  all.visible = false;
  return {
    /** Up and down the shore, each at his own pace. */
    update(t: number, lit: boolean) {
      all.visible = lit;
      if (!lit) return;
      for (const { one, halo, x, z, i } of men) {
        const to = z + 1.7 * sin(t * (0.3 + 0.05 * (i % 4)) + i * 2.1);
        one.position.set(x, Math.max(0, ground(x, to)), to);
        halo.scale.setScalar(5 + 0.5 * sin(t * 11 + i * 1.7));
      }
    },
    /** Their shore first, with the ship beyond it, and then the ship alone. */
    view(ship: { x: number; y: number; z: number; wide: number }, since: number) {
      const k = smooth((11 - since) / 4.5),
        mix = (a: number, b: number) => a + (b - a) * k;
      return { x: mix(ship.x, -15), y: ship.y, z: mix(ship.z, -46), wide: mix(ship.wide, 22) };
    },
  };
}
/** Bright in the middle, and nothing at the edge. */
function round() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const g = canvas.getContext("2d")!,
    light = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  light.addColorStop(0, "#ffffffcc");
  light.addColorStop(0.35, "#ffffff44");
  light.addColorStop(1, "#ffffff00");
  g.fillStyle = light;
  g.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(canvas);
}

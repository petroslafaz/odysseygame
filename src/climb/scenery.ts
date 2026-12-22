import * as T from "three";
import {
  ball,
  bake,
  box,
  breeze,
  choose,
  cyl,
  cos,
  group,
  land,
  randomSequence,
  scene,
  sin,
  tau,
  type Node,
} from "../world/art";
import { top } from "../world/island";
import { moved } from "../world/moved";
import { limestone, silverOlive } from "./silver";
import { farmProps } from "../world/props";
import { cypress, farm as hut, skiff, tuft } from "../world/scenery";
import { human, pigs, wildlife } from "../people/actors";
import { hounds } from "../people/hounds";
import { offering } from "../story/gifts";
import { homecoming } from "../story/return";
import type { Chapter } from "../story/story";
import { harbour } from "./harbour";
import { flowers, homestead, neglected } from "./homestead";
import {
  cave,
  chestAt,
  farm,
  gate,
  goatPath,
  ground,
  headland,
  herdAt,
  inYard,
  hillside,
  ledge,
  nearest,
  pool,
  road,
  shipAt,
  shore,
  solid,
  terraces,
  wall,
  type Spot,
} from "./land";

// The game's farm, carried up to its terrace. Add these to a place in the
// game's yard to find it here.
export const yard = { x: 13.5, y: farm.y - top, z: -45.5 };

/** How far the chest and the cave were carried from the game's beach. */
export const giftsMoved = new T.Vector3(
  chestAt.x - 1.68,
  0.02,
  chestAt.z - 3.93,
);

/** Everything that does not decide anything: the hill, the farm, the sea. */
export function build() {
  hillside();
  moved(skiff, 0.2, 0, 2.6);
  solid(-4.8, 2.8, 1.5);
  let gifts!: ReturnType<typeof offering>;
  // Only the chest. The game's small arch gives way to the real cave.
  let arch!: Node, chest!: Node, chestShade!: Node;
  moved(
    () => {
      const before = scene.children.length;
      gifts = offering();
      [arch, chest, chestShade] = scene.children.slice(before);
    },
    giftsMoved.x,
    giftsMoved.y,
    giftsMoved.z,
    (o) => o !== arch,
  );
  const nymphs = harbour(),
    wild = wildlife();

  let props!: ReturnType<typeof farmProps>, dogs!: ReturnType<typeof hounds>;
  const herds: ReturnType<typeof pigs>[] = [];
  moved(
    () => {
      hut();
      props = farmProps();
      dogs = hounds();
      herds.push(pigs());
    },
    yard.x,
    yard.y,
    yard.z,
    (o) => o.position.z > -14,
  );
  wall(yard.x + 1, yard.z - 14.5, yard.x + 8.55, yard.z - 7.3);
  wall(yard.x + 9.3, yard.z - 10.85, yard.x + 14.8, yard.z - 6.35);
  solid(yard.x + 6.36, yard.z - 4.24, 0.4);
  solid(yard.x + 6.17, yard.z - 6.94, 0.5);

  const homely = homestead();
  neglected();
  water();
  moved(
    () => herds.push(pigs()),
    pool.x + 4.6 - 12,
    pool.y - top,
    pool.z + 1.2 + 8.3,
  );
  const crew = lurkingShip();
  steps();
  growth();
  bake(land);
  breeze();
  return {
    gifts,
    nymphs,
    /** Put the chest somewhere: in his arms, or down again. */
    place(p: T.Vector3, angle: number, held: boolean) {
      chest.position.copy(p).sub(giftsMoved);
      chest.rotation.y = angle;
      chestShade.position.set(
        chest.position.x,
        held ? -5 : 0.02,
        chest.position.z,
      );
    },
    dogs,
    update(t: number, dt: number, him: Spot, placeLaid: boolean) {
      homely(t, dt, him);
      for (const herd of herds) for (const pig of herd) pig(t);
      props.update(t, {
        stage: "farm",
        welcomeAs: placeLaid ? "masked" : "",
        rope: true,
      } as unknown as Chapter);
      crew(t);
      wild(t);
    },
  };
}

// Arethusa's spring: an open pool ringed with stones, under Raven's Rock.
function water() {
  const deep = new T.Mesh(
    new T.PlaneGeometry(11, 11),
    new T.MeshBasicMaterial({ color: "#0d4c5e" }),
  );
  deep.rotation.x = -Math.PI / 2;
  deep.position.set(pool.x, pool.y - 3.4, pool.z - 2);
  scene.add(deep);
  const surface = new T.Mesh(
    new T.CircleGeometry(pool.r + 0.7, 28),
    new T.MeshBasicMaterial({
      color: "#2fb9bd",
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
    }),
  );
  surface.rotation.x = -Math.PI / 2;
  surface.position.set(pool.x, pool.y - 0.1, pool.z);
  scene.add(surface);
  solid(pool.x, pool.z, pool.r);
  const rand = randomSequence(41);
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * tau,
      far = pool.r + 0.42 + rand(-0.08, 0.1),
      // Low on the side he looks from.
      low = cos(a) < -0.5;
    ball(
      land,
      choose(limestone),
      pool.x + far * sin(a),
      pool.y + (low ? -0.06 : 0.04),
      pool.z + far * cos(a),
      0.42,
      low ? 0.12 : rand(0.24, 0.42),
      0.5,
      a,
    );
  }
  for (const [x, z, w, h] of [
    [2.4, -7, 2.9, 4.6],
    [4.8, -5.2, 2.2, 3.4],
    [-0.4, -8, 2.3, 3.5],
    [5.2, -8, 2.8, 5.4],
    [2.8, -8.6, 2.2, 6.6],
  ])
    ball(
      land,
      choose(limestone),
      pool.x + x,
      pool.y + h * 0.35,
      pool.z + z,
      w,
      h,
      w,
      x,
    );
  solid(pool.x + 3, pool.z - 7, 3);
}

// The suitors' ship, waiting for Telemachus with her sail down.
function lurkingShip() {
  const before = scene.children.length;
  homecoming();
  const [ship, shadow] = scene.children.slice(before);
  const [, sail, son, arm] = ship.children;
  for (const part of [sail, son, arm]) part.visible = false;
  ship.position.set(shipAt.x, 0, shipAt.z);
  ship.rotation.y = -0.5;
  ship.scale.setScalar(0.95);
  shadow.position.set(shipAt.x, 0.03, shipAt.z);
  const men = [-1.5, -0.1, 1.3].map((x, i) => {
    const man = human(i === 1 ? "antinous" : "guest");
    man.root.position.set(
      shipAt.x + x * cos(0.5),
      0.32,
      shipAt.z + x * sin(0.5),
    );
    man.root.rotation.y = 0.9 + i * 0.5;
    man.root.scale.multiplyScalar(0.8);
    return man;
  });
  for (const [x, z, w, h] of [
    [-4.6, -2.4, 1.9, 2.4],
    [-3, -4.2, 2.3, 3.4],
    [0.4, -4.6, 1.7, 2],
    [-5.6, 0.8, 1.2, 1.1],
  ])
    ball(land, choose(limestone), shipAt.x + x, 0.2, shipAt.z + z, w, h, w, x);
  return (t: number) => {
    ship.position.y = 0.05 * sin(t * 1.4);
    men.forEach((man, i) => man.pose(t + i * 2, 0, 0.016));
  };
}

// Worn earth, with flagstones set into the steep parts where feet slipped.
function steps() {
  const rand = randomSequence(9),
    length = road.getLength();
  for (let s = 1; s < length - 14; s += rand(0.6, 0.95)) {
    const p = road.getPointAt(s / length),
      t = road.getTangentAt(s / length);
    if (Math.abs(t.y) < 0.1 && rand() < 0.75) continue;
    const across = Math.atan2(t.x, t.z);
    for (let k = rand() < 0.5 ? 2 : 1, i = 0; i < k; i++) {
      const off =
          k > 1 ? (i ? 0.5 : -0.5) + rand(-0.14, 0.14) : rand(-0.4, 0.4),
        x = p.x + off * cos(across) + rand(-0.1, 0.1),
        z = p.z - off * sin(across) + rand(-0.1, 0.1),
        w = rand(0.34, 0.52);
      ball(
        land,
        choose(limestone),
        x,
        ground(x, z) + 0.01,
        z,
        k > 1 ? w : w * 1.25,
        0.09,
        w * 0.72,
        across + rand(-0.4, 0.4),
      );
    }
  }
  // Loose stones kicked along the goat path.
  for (let i = 0; i < 90; i++) {
    const p = goatPath.getPointAt(rand(0.06, 0.97)),
      x = p.x + rand(-1.3, 1.3),
      z = p.z + rand(-1.3, 1.3),
      w = rand(0.05, 0.17);
    ball(land, choose(limestone), x, ground(x, z), z, w, w * 0.6, w, i, true);
  }
}

function growth() {
  const rand = randomSequence(77);
  const keep: [number, number, number][] = [
    [0, 0, 7.5],
    [cave.x, cave.z - 0.5, 4],
    [pool.x + 1, pool.z - 1, 6.5],
    [headland.x, headland.z, 3.6],
    [ledge.x, ledge.z, 3],
    [herdAt.x, herdAt.z, herdAt.w],
  ];
  const free = (x: number, z: number, room: number) =>
    shore(x, z) > 1.8 &&
    nearest(x, z).distance > room + 1.2 &&
    !(
      room > 0.5 &&
      Math.abs(x - farm.x) < farm.w + room + 0.4 &&
      z > farm.z - farm.d - room &&
      z < gate.z + 1.4 + room
    ) &&
    !terraces.some(
      ({ x0, x1, z: at }) =>
        x > x0 - room - 0.6 &&
        x < x1 + room + 0.6 &&
        z > at - 2.4 - room &&
        z < at + 1.2 + room,
    ) &&
    !keep.some(([a, b, r]) => Math.hypot(a - x, b - z) < r + room);
  // Leaves toward the camera would hide whoever walks behind them.
  const hides = (x: number, z: number, tall: number) => {
    for (let back = 1; back <= tall; back += 1)
      if (nearest(x, z - back).distance < 1.7) return true;
    return false;
  };
  flowers(
    (x, z) =>
      shore(x, z) > 3 &&
      nearest(x, z).distance > 1.5 &&
      (!inYard(x, z) || z > -46) &&
      Math.hypot(x - pool.x, z - pool.z) > pool.r + 1,
  );
  // Limestone breaks in upright blocks wherever the hill steps down.
  for (let z = -73; z < 6; z += 1.05)
    for (let x = -9; x < 49; x += 1.05) {
      const px = x + rand(-0.35, 0.35),
        pz = z + rand(-0.35, 0.35),
        w = rand(0.62, 1.02);
      if (nearest(px, pz).distance < 2.7 || shore(px, pz) < 0.2) continue;
      if (Math.hypot(px - cave.x, pz - cave.z) < 3.4) continue;
      if (Math.hypot(px - pool.x, pz - pool.z) < pool.r + 1.6) continue;
      const near = [
        [0, 0],
        [0.6, 0],
        [-0.6, 0],
        [0, 0.6],
        [0, -0.6],
      ].map(([a, b]) => ground(px + a, pz + b));
      const high = Math.max(...near),
        low = Math.min(...near);
      if (high - low < 0.62) continue;
      const top = high + rand(-0.28, 0.16),
        h = top - low + 0.5,
        block = cyl(
          land,
          choose(limestone),
          px,
          top - h / 2,
          pz,
          w * 0.86,
          w * 1.04,
          h,
          rand() < 0.5 ? 5 : 6,
        );
      block.rotation.set(rand(-0.07, 0.07), rand(0, tau), rand(-0.07, 0.07));
      solid(px, pz, w * 0.72);
    }
  // Dry grass leans in over the edges of the ways.
  for (let i = 0; i < 9000; i++) {
    const x = rand(-9, 47),
      z = rand(-60, -1),
      d = nearest(x, z).distance;
    if (d < 1.55 || d > 2.7 || inYard(x, z)) continue;
    if (Math.hypot(x - pool.x, z - pool.z) < pool.r + 0.9) continue;
    if (Math.hypot(x - cave.x, z - cave.z) < 3.2) continue;
    tuft(x, ground(x, z), z, rand(0.2, 0.42));
  }
  const trees: [number, number][] = [];
  const apart = (x: number, z: number, d: number) =>
    trees.every(([a, b]) => Math.hypot(a - x, b - z) > d);
  for (let i = 0; i < 1500 && trees.length < 32; i++) {
    const x = rand(-9, 47),
      z = rand(-70, 2);
    if (!free(x, z, 1.3) || hides(x, z, 4) || !apart(x, z, 4.4)) continue;
    trees.push([x, z]);
    silverOlive(x, ground(x, z) - 0.05, z, rand(0.85, 1.35));
    solid(x, z, 0.5);
  }
  for (let i = 0, n = 0; i < 1500 && n < 44; i++) {
    const x = rand(-9, 48),
      z = rand(-73, 0);
    if (!free(x, z, 0.8) || hides(x, z, 6) || !apart(x, z, 2)) continue;
    trees.push([x, z]);
    cypress(x, z, rand(3, 6.2), ground(x, z) - 0.05);
    solid(x, z, 0.35);
    n++;
  }
  for (let i = 0; i < 5600; i++) {
    const x = rand(-16, 50),
      z = rand(-74, 8);
    if (shore(x, z) < 0.9) continue;
    const y = ground(x, z),
      fall = Math.hypot(
        ground(x + 0.4, z) - ground(x - 0.4, z),
        ground(x, z + 0.4) - ground(x, z - 0.4),
      );
    if (fall > 0.66) continue;
    if (y > 0.35 && free(x, z, 0.1) && (!inYard(x, z) || i % 3 === 0))
      tuft(x, y, z, rand(0.13, 0.4));
  }
}

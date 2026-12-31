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
  plants,
  randomSequence,
  scene,
  shade,
  sin,
  tau,
  type Node,
  clamp,
} from "../world/art";
import { rocks, top } from "../world/island";
import { thinning } from "./seen";
import { tiled } from "./tiles";
import { olive } from "../world/olive";
import { moved } from "../world/moved";
import { limestone, silverOlive } from "./silver";
import { farmProps } from "../world/props";
import { cypress, farm as hut, skiff, tuft } from "../world/scenery";
import { human, pigs, wildlife } from "../people/actors";
import { hounds } from "../people/hounds";
import { offering } from "../story/gifts";
import { homecoming } from "../story/return";
import type { Chapter } from "../story/story";
import { palaceAbove } from "./home";
import { court as courtyard } from "./court";
import { bush, waysides } from "./wayside";
import { townside } from "./town";
import { upperTown } from "./upper";
import { cove } from "./cove";
import { harbour } from "./harbour";
import { flowers, homestead, neglected } from "./homestead";
import {
  cave,
  chestAt,
  farm,
  gate,
  goatPath,
  ground,
  grows,
  headland,
  herdAt,
  home,
  inYard,
  clearRoadside,
  hillside,
  legacyWorld,
  hutAt,
  ledge,
  nearest,
  overlook,
  pool,
  road,
  sand,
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
  const already = scene.children.length;
  hillside();
  // The old stretches are laid out as they always were. The road to town comes after.
  legacyWorld(true);
  const hill = scene.children.slice(already);
  moved(skiff, 0.2, 0, 2.6);
  solid(-4.8, 2.8, 1.5);
  shade(chestAt.x, 0.03, chestAt.z, 1.5, 1, 0.3);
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
  cove();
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
  const crew = lurkingShip(),
    along = waysides(),
    above = palaceAbove();
  steps();
  growth();
  legacyWorld(false);
  // Whatever the old layout left where the new road runs is taken away.
  const onRoad = clearRoadside(3.2);
  for (const layer of [land, plants])
    for (const o of [...layer.children])
      if (onRoad(o.position.x, o.position.z)) layer.remove(o);
  const town = townside(),
    upper = upperTown(),
    court = courtyard();
  bake(land);
  breeze();
  for (const o of [...hill, ...land.children, ...plants.children])
    if (
      o instanceof T.Mesh &&
      o.name !== "sea" &&
      o.geometry.attributes.color
    ) {
      const leafy = o.parent === plants,
        tiles = tiled(o);
      if (leafy) thinning(tiles);
    }
  return {
    gifts,
    nymphs,
    town,
    upper,
    court,
    lurking: crew,
    /** Put the chest somewhere: in his arms, or down again. */
    place(p: T.Vector3, angle: number, held: boolean) {
      chest.position.copy(p).sub(giftsMoved);
      chest.rotation.y = angle;
      gifts.pack(held);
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
      crew.update(t);
      along(t, dt, him);
      above(t);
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
  const update = (t: number) => {
    ship.position.y = 0.05 * sin(t * 1.4);
    men.forEach((man, i) => man.pose(t + i * 2, 0, 0.016));
  };
  return {
    update,
    /** Whether she is there. Only on trial is she ever anywhere else (#171). */
    waits(here: boolean) {
      ship.visible = shadow.visible = here;
      for (const man of men) man.root.visible = here;
    },
  };
}

// The road, made the way the stairs at the beach are: broad stone steps with a
// low kerb where it climbs, beaten earth where it is level.
function steps() {
  const rand = randomSequence(9),
    length = road.getLength(),
    slab = ["#ffe1b0", "#ffe6bc", "#ffedca"],
    rise = (s: number) => road.getTangentAt(clamp(s / length)).y;
  const at = (s: number, off: number) => {
    const p = road.getPointAt(clamp(s / length)),
      t = road.getTangentAt(clamp(s / length)),
      a = Math.atan2(t.x, t.z);
    return { x: p.x + off * cos(a), y: p.y, z: p.z - off * sin(a), a };
  };
  let climbing = false,
    turns = 0,
    wide = 1;
  for (let s = 0.4, i = 0; s < length - 6; s += 0.45, i++) {
    const steep = rise(s) > 0.13;
    // A block ends the kerb. Here and there one still holds a lamp bowl.
    if (steep !== climbing) {
      turns++;
      // The flight up from the sand is as broad as the one in the game.
      wide = turns < 3 ? 1.25 : 1;
      for (const side of [-1, 1]) {
        const p = at(s, side * (wide > 1 ? 1.72 : 1.42));
        ball(land, choose(rocks), p.x, p.y, p.z, 0.42, 0.42, 0.4, i);
        if (turns > 2 && turns % 4 !== 1) continue;
        cyl(land, "#7c3a26", p.x, p.y + 0.5, p.z, 0.17, 0.1, 0.17);
        cyl(land, "#35202a", p.x, p.y + 0.59, p.z, 0.12, 0.12, 0.02);
      }
    }
    climbing = steep;
    if (!steep) continue;
    const p = at(s, 0),
      g = group(land, p.x, p.y, p.z, p.a),
      seam = rand(-0.7, 0.7);
    const deep = wide > 1 ? p.y + 0.3 : 0.66;
    box(g, choose(rocks), 0, -0.03 - deep / 2, 0, 2.5 * wide, deep, 0.5);
    for (const side of [-1, 1]) {
      box(
        g,
        choose(slab),
        (side * 1.25 * wide + seam) / 2,
        0.0,
        0,
        1.24 * wide - seam * side,
        0.12,
        0.47,
        rand(-0.012, 0.012),
      );
      if (i % 2) continue;
      box(
        g,
        choose(rocks),
        side * (wide > 1 ? 1.72 : 1.42),
        wide > 1 ? 0.2 - deep / 2 : -0.12,
        0.1,
        0.44,
        wide > 1 ? deep + 0.36 : rand(0.62, 0.76),
        0.88,
        rand(-0.06, 0.06),
      );
    }
  }
  // Two short stretches somebody paved: by the well, and up to the gate.
  for (let s = 0; s < length - 8; s += 0.56) {
    const { x, z } = at(s, 0);
    if (rise(s) > 0.1 || !((x > 14 && z > -9) || (z < -31 && z > -38)))
      continue;
    for (const side of [-1, 1]) {
      if (rand() < 0.16) continue;
      const p = at(s + (side > 0 ? 0.24 : 0), side * 0.36 + rand(-0.05, 0.05));
      box(
        land,
        choose(rocks),
        p.x,
        ground(p.x, p.z) + 0.01,
        p.z,
        rand(0.6, 0.7),
        0.09,
        rand(0.46, 0.52),
        p.a + rand(-0.05, 0.05),
      );
    }
  }
  // Flat pebbles trodden into the earth, and a few loose ones on the goat path.
  for (const [way, n, wide] of [
    [road, 210, 1.2],
    [goatPath, 190, 0.9],
  ] as const)
    for (let i = 0; i < n; i++) {
      const u = rand(0.02, 0.97),
        p = way.getPointAt(u);
      if (way === road && rise(u * length) > 0.1) continue;
      const x = p.x + rand(-wide, wide),
        z = p.z + rand(-wide, wide),
        w = rand(0.04, 0.17);
      ball(
        land,
        choose(["#ffe9b8", "#edb571", "#ffefbc"]),
        x,
        ground(x, z) + 0.01,
        z,
        w,
        way === road ? 0.014 : w * rand(0.1, 0.5),
        w * 0.6,
        i,
        true,
      );
    }
}

function growth() {
  const rand = randomSequence(77);
  const keep: [number, number, number][] = [
    [hutAt.x, hutAt.z + 1, 3.4],
    [7.4, 1.2, 2.6],
    [2.6, -7, 1.6],
    [cave.x, cave.z - 0.5, 4],
    [pool.x + 1, pool.z - 1, 6.5],
    [headland.x, headland.z, 3.6],
    [ledge.x, ledge.z, 3],
    [overlook.x, overlook.z, 2.4],
    // Room for the goats and the boy who minds them.
    [-5, -22.4, 2.4],
    [1.6, -20.8, 1.8],
    // The front of the palace stays open to the view.
    [home.x - 5, home.z + 12, 5],
    [home.x + 4, home.z + 12, 5],
    [home.x, home.z + 3, 12],
    [home.x, home.z - 10, 13],
    [19.9, -5.4, 3],
    [19.9, -1.6, 3.4],
    [herdAt.x - 5.6, herdAt.z + 0.5, 2],
    [herdAt.x, herdAt.z, herdAt.w],
  ];
  const free = (x: number, z: number, room: number) =>
    shore(x, z) > 1.8 &&
    !sand(x, z) &&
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
  // A crown toward the camera must not cover whoever walks behind it. The hill
  // falls that way, so most trees below the path only frame it.
  const hides = (x: number, z: number, tall: number) => {
    const crown = ground(x, z) + tall;
    for (let back = 0.6; back <= tall * 1.3; back += 0.7)
      if (
        (nearest(x, z - back).distance < (tall > 3.4 ? 2.2 : 3) ||
          inYard(x, z - back) ||
          sand(x, z - back)) &&
        crown > ground(x, z - back) + back * 0.9 - 0.3
      )
        return true;
    return false;
  };
  flowers(
    (x, z) =>
      shore(x, z) > 3 &&
      nearest(x, z).distance > 1.5 &&
      (!inYard(x, z) || z > -46) &&
      Math.hypot(x - pool.x, z - pool.z) > pool.r + 1,
  );
  // Limestone shows where the hill steps down, softened by whatever grows there.
  for (let z = -100; z < 13; z += 1.3)
    for (let x = -9; x < 49; x += 1.3) {
      const px = x + rand(-0.5, 0.5),
        pz = z + rand(-0.5, 0.5),
        w = rand(0.6, 1.2),
        kind = rand();
      if (nearest(px, pz).distance < 2.7 || shore(px, pz) < 0.2) continue;
      if (Math.hypot(px - cave.x, pz - cave.z) < 3.4) continue;
      // The cove has its own rock.
      if (px < 8.4 && pz > -7) continue;
      // The well, and the herdsman's awning.
      if (Math.hypot(px - 19.9, pz + 5.4) < 2.4) continue;
      if (Math.hypot(px - herdAt.x + 5.6, pz - herdAt.z - 0.5) < 1.8) continue;
      if (
        Math.abs(px - herdAt.x) < herdAt.w + 1.2 &&
        Math.abs(pz - herdAt.z) < herdAt.d + 0.9
      )
        continue;
      if (Math.hypot(px - pool.x, pz - pool.z) < pool.r + 1.8) continue;
      const near = [
        [0, 0],
        [0.6, 0],
        [-0.6, 0],
        [0, 0.6],
        [0, -0.6],
      ].map(([a, b]) => ground(px + a, pz + b));
      const high = Math.max(...near),
        low = Math.min(...near);
      if (high - low < 0.62) {
        // And a bush at the foot of it.
        if (high - low > 0.3 && kind < 0.3 && low > 0.4 && !inYard(px, pz))
          bush(px, near[0] - 0.1, pz, rand(0.45, 0.8), kind * 20);
        continue;
      }
      if (kind < 0.3) {
        if (low < 0.25) continue;
        bush(px, near[0] - 0.05, pz, rand(0.6, 1.05), kind * 20);
        continue;
      }
      const top = high + rand(-0.35, 0.05),
        h = top - low + 0.5,
        tint = choose(kind < 0.7 ? rocks : limestone);
      if (kind < 0.9)
        ball(
          land,
          tint,
          px,
          top - h * 0.5,
          pz,
          w * 1.05,
          h * 0.62,
          w,
          kind * 9,
        );
      else
        cyl(
          land,
          tint,
          px,
          top - h / 2,
          pz,
          w * 0.84,
          w * 1.06,
          h,
          kind < 0.95 ? 5 : 6,
        ).rotation.set(rand(-0.1, 0.1), rand(0, tau), rand(-0.1, 0.1));
      solid(px, pz, w * 0.88);
    }
  // Caper and ivy hang on the bare faces between one bend and the next.
  for (let i = 0, n = 0; i < 9000 && n < 60; i++) {
    const x = rand(-9, 47),
      z = rand(-60, 3),
      d = nearest(x, z).distance;
    if (d < 1.9 || d > 3.4 || shore(x, z) < 2 || !free(x, z, 0.4)) continue;
    if (Math.abs(ground(x, z - 0.5) - ground(x, z + 0.5)) < 0.7) continue;
    bush(x, ground(x, z) - 0.12, z, rand(0.28, 0.55), i);
    n++;
  }
  // Dry grass leans in over the edges of the ways.
  for (let i = 0; i < 7000; i++) {
    const x = rand(-9, 47),
      z = rand(-60, -1),
      d = nearest(x, z).distance;
    if (d < rand(1.5, 2.1) || d > rand(2, 6) || inYard(x, z)) continue;
    if (Math.hypot(x - pool.x, z - pool.z) < pool.r + 0.9) continue;
    if (Math.hypot(x - cave.x, z - cave.z) < 3.2) continue;
    tuft(x, ground(x, z), z, rand(0.12, 0.34));
  }
  const trees: [number, number][] = [];
  const apart = (x: number, z: number, d: number) =>
    trees.every(([a, b]) => Math.hypot(a - x, b - z) > d);
  // Groves, not a scatter: plump green olives with a silver one among them, a
  // cypress or two at the back and bushes round their feet.
  for (let i = 0; i < 900 && trees.length < 120; i++) {
    const gx = rand(-9, 48),
      gz = rand(-76, 4);
    for (let k = 0; k < 4; k++) {
      const x = gx + rand(-3.4, 3.4),
        z = gz + rand(-2.6, 2.6),
        size = rand(0.75, 1.3);
      if (!free(x, z, 0.9) || hides(x, z, 3.3 * size) || !apart(x, z, 2.7))
        continue;
      trees.push([x, z]);
      (k === 1 ? silverOlive : olive)(x, ground(x, z) - 0.05, z, size);
      grows(x, z, size, 0.5);
      const bx = x + rand(-1.6, 1.6),
        bz = z + rand(0.4, 1.4);
      if (rand() < 0.45 && free(bx, bz, 0.6))
        bush(bx, ground(bx, bz) - 0.05, bz, rand(0.35, 0.65), i + k);
    }
  }
  for (let i = 0, n = 0; i < 2500 && n < 74; i++) {
    const x = rand(-9, 48),
      z = rand(-98, 0),
      tall = rand(3, 6.2);
    if (!free(x, z, 0.8) || hides(x, z, tall) || !apart(x, z, 1.5)) continue;
    if (Math.abs(x - home.x) < 13 && Math.abs(z - (home.z - 7)) < 16) continue;
    trees.push([x, z]);
    cypress(x, z, tall, ground(x, z) - 0.05);
    grows(x, z, tall * 0.14, 0.35);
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

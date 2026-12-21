import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { createView } from "../render";
import {
  scene,
  land,
  plants,
  bake,
  breeze,
  ball,
  box,
  choose,
  clamp,
  group,
  randomSequence,
  time,
  type Node,
} from "../world/art";
import { rocks, top } from "../world/island";
import { cypress, farm, skiff, tuft } from "../world/scenery";
import { olive } from "../world/olive";
import { square } from "../world/square";
import {
  bay,
  farmstead,
  ground,
  hillside,
  nearest,
  palace,
  road,
  shore,
  spring,
  stair,
  town,
} from "../world/hill";
import { build as court } from "../story/court";
import { interior as upperRoom } from "../story/hearth";
import { human, pigs } from "../people/actors";
import "./hillStudy.css";

// Concept page: what a hilly Ithaca could look like, made from the game's own
// buildings, trees and people. Nothing here changes the playable island.
const { renderer, cam, sun } = createView();
const rand = randomSequence(77);

// Build a piece of the game, then carry everything it made to a new place.
function moved(
  make: () => void,
  x: number,
  y: number,
  z: number,
  keep = (_: Node) => true,
) {
  const layers = [scene, land, plants],
    counts = layers.map((l) => l.children.length);
  make();
  layers.forEach((layer, i) => {
    const added = layer.children.slice(counts[i]);
    if (!added.length) return;
    layer.remove(...added);
    const g = group(layer, x, y, z);
    g.add(...added.filter(keep));
  });
}

hillside();
moved(skiff, 4, 0, 10.4);
let herd: ReturnType<typeof pigs> = [];
// The hut and the pigs' yard, without the long wall behind them.
moved(
  () => {
    farm();
    herd = pigs();
  },
  farmstead.x - 8.6,
  farmstead.y - top,
  farmstead.z + 7.4,
  (o) => o.position.z > -14,
);

// The game's town is one flat street. Take its pieces and set them on the slope.
square();
const street = land.children[land.children.length - 1];
land.remove(street);
function piece(fromX: number, fromZ: number) {
  const found = street.children.find(
    (o) =>
      o instanceof T.Group &&
      Math.hypot(o.position.x - fromX, o.position.z - fromZ) < 0.01,
  );
  if (!found) throw new Error(`No town piece at ${fromX}, ${fromZ}`);
  return (x: number, y: number, z: number, turn = 0, size = 1) => {
    const copy = found.clone(true);
    copy.position.set(x, y, z);
    copy.rotation.y = turn;
    copy.scale.setScalar(size);
    land.add(copy);
  };
}
const houses = [
    piece(29, -13.32),
    piece(22.5, -16.7),
    piece(32.75, -16.8),
    piece(47, -11),
  ],
  fountain = piece(22.5, -8.18),
  stalls = [piece(32.05, -6.12), piece(44, -2.54)],
  gate = piece(40, -10.97),
  poplars = [piece(19, -8.6), piece(20.3, -10.4), piece(24.6, -10.35)];
fountain(spring.x, spring.y, spring.z - 1);
[
  [38.6, -25.6],
  [40, -27.2],
  [46.4, -27],
  [47.6, -24.8],
  [48.2, -22.4],
].forEach(([x, z], i) => poplars[i % 3](x, ground(x, z), z));
// Lower row on the market terrace, upper row one terrace above.
[
  [-2, -45],
  [5, -45.2],
  [12, -45],
  [19, -45.3],
].forEach(([x, z], i) => houses[i](x, town.y, z, 0, 0.94));
[
  [1.4, -53.6],
  [8, -53.4],
  [14.6, -53.7],
  [20.8, -53.4],
].forEach(([x, z], i) => houses[(i + 2) % 4](x, 19, z, 0, 0.9));
stalls[0](3.4, town.y, -40.6);
stalls[1](13.6, town.y, -40.8);

// The palace court on the ridge, with Penelope's room above and behind the hall.
const ridge = { x: palace.x - 33.5, z: palace.z + 53.5 },
  upstairs = 5.6;
let flames: ReturnType<typeof court>;
moved(() => (flames = court(false)), ridge.x, palace.y - top + 0.12, ridge.z);
const chamber = { x: ridge.x, z: ridge.z + 11.2, y: palace.y + upstairs };
moved(() => upperRoom(false), chamber.x, chamber.y - top, chamber.z);
gate(20.5, palace.y, -63.4);
{
  // Stone storey below the chamber, and the stair up to it beside the hall.
  const g = group(land, 0, palace.y, 0),
    right = palace.x + 10.6;
  box(g, "#ffd49b", palace.x, 1.8, -93.4, 18.9, 3.7, 14);
  for (let i = 0; i < 21; i++)
    for (let j = 0; j < 4; j++)
      box(
        g,
        choose(rocks),
        palace.x - 9.45,
        0.45 + j * 0.92,
        -99.9 + i * 0.68,
        0.4,
        0.86,
        0.64,
      );
  const steps = 24,
    from = -73;
  for (let i = 0; i < steps; i++) {
    const h = ((i + 1) * upstairs) / steps;
    box(g, choose(rocks), right + 1.7, h / 2, from - i * 0.56, 2.5, h, 0.58);
    box(g, "#ffedca", right + 1.7, h - 0.03, from - i * 0.56, 2.6, 0.12, 0.5);
    if (i % 3 === 0)
      box(g, "#8f2037", right + 3, h + 0.45, from - i * 0.56, 0.2, 0.9, 0.2);
  }
  const landing = from - steps * 0.56;
  box(g, "#ecc198", right + 0.7, upstairs / 2, landing - 1.6, 4.6, upstairs, 4);
  box(g, "#ffe1b0", right + 0.7, upstairs + 0.02, landing - 1.6, 4.7, 0.12, 4);
}

// Stone steps wherever the road is steep. Level stretches stay beaten earth.
for (const [way, width] of [
  [road, 2.7],
  [stair, 1.7],
] as const) {
  const n = Math.round(way.getLength() / 0.46);
  for (let i = 0; i < n; i++) {
    const p = way.getPointAt(i / n),
      t = way.getTangentAt(i / n);
    if (Math.abs(t.y) < 0.085) continue;
    // Two stones to a step, with a wandering seam, like the beach stairs.
    const g = group(land, p.x, p.y - 0.16, p.z, Math.atan2(t.x, t.z)),
      seam = rand(-0.5, 0.5);
    for (const s of [-1, 1])
      box(
        g,
        choose(rocks),
        (s * width) / 4 + seam / 2,
        rand(-0.02, 0.02),
        0,
        width / 2 - s * seam - 0.05,
        0.5,
        0.54,
        rand(-0.03, 0.03),
      );
  }
}

const built = [
  [farmstead.x, farmstead.z - 1, 10, 7],
  [spring.x, spring.z, 6, 5],
  [town.x, -44, 18, 13],
  [palace.x + 1, -83, 16, 21],
];
const free = (x: number, z: number, room: number) =>
  shore(x, z) > 2.5 &&
  nearest(x, z).distance > room + 1.2 &&
  !built.some(
    ([a, b, w, d]) => Math.abs(x - a) < w + room && Math.abs(z - b) < d + room,
  );
// Olives grow on the terraces and never stand between the camera and the road.
const groves: number[][] = [];
for (let i = 0; i < 1200 && groves.length < 34; i++) {
  const x = rand(-20, 54),
    z = rand(-108, 16);
  if (
    !free(x, z, 1.4) ||
    nearest(x, z - 2.6).distance < 2 ||
    groves.some(([a, b]) => Math.hypot(a - x, b - z) < 4.6)
  )
    continue;
  groves.push([x, z]);
  olive(x, ground(x, z) - 0.05, z, rand(0.85, 1.4));
}
for (let i = 0, n = 0; i < 1500 && n < 60; i++) {
  const x = rand(-20, 54),
    z = rand(-114, 14);
  if (!free(x, z, 0.8) || nearest(x, z - 4).distance < 2) continue;
  cypress(x, z, rand(3, 6.6), ground(x, z) - 0.05);
  n++;
}
for (let i = 0; i < 5200; i++) {
  const x = rand(-24, 56),
    z = rand(-120, 20);
  if (shore(x, z) < 1.2) continue;
  const y = ground(x, z),
    fall = Math.hypot(
      ground(x + 0.5, z) - ground(x - 0.5, z),
      ground(x, z + 0.5) - ground(x, z - 0.5),
    );
  if (fall > 0.75) {
    // Limestone breaks through where the terraces drop.
    if (i % 2 || nearest(x, z).distance < 2.4) continue;
    const w = rand(0.5, 1.25);
    ball(land, choose(rocks), x, y - 0.1, z, w, w * rand(0.6, 1.1), w, i);
  } else if (y > 0.4 && free(x, z, 0.4)) tuft(x, y, z, rand(0.14, 0.42));
}
bake(land);
breeze();

// People, standing where their scenes would be.
type Role = Parameters<typeof human>[0];
const people = (
  [
    ["farmer", farmstead.x + 0.4, farmstead.z + 2.4, 0.6],
    ["goatherd", spring.x - 3.4, spring.z + 1.2, -0.7],
    ["weaver", 5.4, -39.2, 0.2],
    ["baker", 11, -39.6, 0.5],
    ["trader", 15.4, -38.6, -0.6],
    ["antinous", palace.x - 0.2, palace.z - 4, 0],
    ["guest", palace.x - 4.4, palace.z - 4.6, 1.5],
    ["guest", palace.x + 4.6, palace.z - 3.2, -1.5],
    ["bard", palace.x + 3, palace.z - 6.6, -0.5],
    ["servant", palace.x - 6, palace.z + 8, 0.8],
    ["queen", chamber.x + 29, chamber.z - 84, -0.9, chamber.y + 0.02],
    ["maid", chamber.x + 37.4, chamber.z - 82, -0.9, chamber.y + 0.02],
  ] as [Role, number, number, number, number?][]
).map(([role, x, z, turn, y]) => {
  const p = human(role);
  p.root.position.set(x, y ?? ground(x, z) + (z < -64 ? 0.12 : 0), z);
  p.root.rotation.y = turn;
  return p;
});
const odysseus = human("beggar");

type View = {
  id: string;
  name: string;
  at: T.Vector3;
  wide: number;
  tall: number;
  /** How far along the road Odysseus stands. */
  walked: number;
  text: string;
};
const lengthTo = (x: number, z: number) => {
  let best = 0,
    d = Infinity;
  for (let i = 0; i <= 600; i++) {
    const p = road.getPointAt(i / 600),
      k = Math.hypot(p.x - x, p.z - z);
    if (k < d) [d, best] = [k, i / 600];
  }
  return best;
};
const place = (
  id: string,
  name: string,
  at: [number, number, number],
  wide: number,
  tall: number,
  stand: [number, number],
  text: string,
): View => ({
  id,
  name,
  at: new T.Vector3(...at),
  wide,
  tall,
  walked: lengthTo(...stand),
  text,
});
const views = [
  place(
    "island",
    "The whole climb",
    [16, 8, -48],
    92,
    84,
    [4, 8],
    "One road from the bay to the palace. Drag to turn it, pinch to zoom.",
  ),
  place(
    "bay",
    "Phorcys Bay",
    [6, 1.5, 5],
    17,
    17,
    [5, 8.2],
    "Sea level. The lowest point, so home is always up.",
  ),
  place(
    "farm",
    "Eumaeus’s farm",
    [29, 5.5, -4.5],
    21,
    18,
    [26, 0.6],
    "The first terrace. The bay is already below you.",
  ),
  place(
    "spring",
    "The spring",
    [43, 10.6, -24],
    17,
    17,
    [42.4, -21.9],
    "Halfway up, under the poplars. Melanthius comes by here.",
  ),
  place(
    "town",
    "The town",
    [10, 18.5, -45.5],
    33,
    29,
    [9, -37.3],
    "Houses step up the hill. A steep stair on the right cuts out the long bend.",
  ),
  place(
    "palace",
    "The palace",
    [22, 26, -77],
    30,
    34,
    [20.5, -70],
    "On the ridge, open to the sky so you can see the hall.",
  ),
  place(
    "upstairs",
    "Upstairs",
    [24, 30, -88],
    27,
    24,
    [20.5, -70],
    "The stair beside the hall climbs to Penelope’s room and her loom.",
  ),
];

const stage = document.querySelector("main")!,
  title = document.querySelector("#place b")!,
  text = document.querySelector("#place span")!,
  walkButton = document.querySelector<HTMLButtonElement>("#walk")!,
  nav = document.querySelector("nav")!;
stage.prepend(renderer.domElement);
const names: Record<string, string> = {
  island: "Island",
  bay: "Bay",
  farm: "Farm",
  spring: "Spring",
  town: "Town",
  palace: "Palace",
  upstairs: "Upstairs",
};
const tabs = views.map((v) => {
  const b = document.createElement("button");
  b.textContent = names[v.id];
  b.onclick = () => show(v);
  nav.append(b);
  return b;
});
const signs = views.slice(1).map((v) => {
  const b = document.createElement("button");
  b.className = "sign";
  b.textContent = names[v.id];
  b.onclick = () => show(v);
  stage.append(b);
  return { b, v };
});

// The whole hill casts its shadow once. Only the people and the sea move.
sun.position.set(-56, 125, 25);
sun.target.position.set(16, 0, -50);
Object.assign(sun.shadow.camera, {
  left: -85,
  right: 85,
  top: 85,
  bottom: -85,
  near: 1,
  far: 320,
});
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.mapSize.set(4096, 4096);
sun.shadow.normalBias = 0.06;
cam.near = 1;
cam.far = 600;

// The playable camera, and a lower turned one that shows the island's height.
const gameAngle = new T.Vector3(0, 28, 31).normalize().multiplyScalar(220),
  hillAngle = new T.Vector3(13, 19, 32).normalize().multiplyScalar(220),
  angle = (v: View) => (v.id === "island" ? hillAngle : gameAngle);
const controls = new OrbitControls(cam, renderer.domElement);
controls.enableDamping = true;
controls.minPolarAngle = 0.25;
controls.maxPolarAngle = 1.35;
controls.minZoom = 0.6;
controls.maxZoom = 9;

let view = views[0],
  walked = 0,
  walking = false,
  flight = 1;
const start = {
    target: new T.Vector3(),
    offset: new T.Vector3(),
    zoom: 1,
  },
  goal = { target: new T.Vector3(), zoom: 1 };
const base = 100;
function framing(v: { wide: number; tall: number }) {
  const aspect = stage.clientWidth / stage.clientHeight;
  return base / Math.max(v.tall, v.wide / aspect);
}
function mark(v: View) {
  title.textContent = v.name;
  text.textContent = v.text;
  tabs.forEach((b, i) => {
    b.setAttribute("aria-pressed", String(views[i] === v));
    // Slide the row along so the current place is always in sight.
    if (views[i] === v)
      nav.scrollLeft = b.offsetLeft - (nav.clientWidth - b.offsetWidth) / 2;
  });
}
function show(v: View, instant = false) {
  view = v;
  setWalking(false);
  walked = v.walked;
  mark(v);
  start.target.copy(controls.target);
  start.offset.copy(cam.position).sub(controls.target);
  start.zoom = cam.zoom;
  goal.target.copy(v.at);
  goal.zoom = framing(v);
  flight = instant || reduced.matches ? 1 : 0;
  if (flight) settle();
}
function settle() {
  controls.target.copy(goal.target);
  cam.position.copy(goal.target).add(angle(view));
  cam.zoom = goal.zoom;
  cam.updateProjectionMatrix();
}
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function setWalking(on: boolean) {
  walking = on;
  walkButton.textContent = on ? "Pause" : "Walk the road";
  walkButton.setAttribute("aria-pressed", String(on));
}
walkButton.onclick = () => {
  if (!walking && walked > 0.985) walked = 0;
  setWalking(!walking);
  flight = 1;
  if (!walking) return;
  cam.position.copy(controls.target).add(gameAngle);
  cam.zoom = framing({ wide: 13, tall: 18 });
  cam.updateProjectionMatrix();
};
function resize() {
  const { clientWidth: w, clientHeight: h } = stage;
  if (!w || !h) return;
  cam.top = base / 2;
  cam.bottom = -cam.top;
  cam.right = (cam.top * w) / h;
  cam.left = -cam.right;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
  renderer.setSize(w, h);
  goal.zoom = framing(view);
  if (!walking) cam.zoom = goal.zoom;
  cam.updateProjectionMatrix();
}
renderer.domElement.addEventListener("pointerdown", () => (flight = 1));

const spot = new T.Vector3(),
  ahead = new T.Vector3(),
  flat = new T.Vector3(),
  // The playable Odysseus covers about this much ground in a second.
  pace = 3.2,
  distance = road.getLength();
let last = 0,
  frames = 0;
function step(now: number) {
  const t = now / 1000,
    dt = Math.min(0.05, t - last || 0.016);
  last = t;
  time.value = t;
  if (walking) {
    walked = Math.min(1, walked + (pace * 1.6 * dt) / distance);
    if (walked === 1) setWalking(false);
    const passed = views.filter(
      (v) => v.id !== "island" && v.id !== "upstairs",
    );
    const here = passed.reduce((a, b) =>
      Math.abs(b.walked - walked) < Math.abs(a.walked - walked) ? b : a,
    );
    if (here !== view) {
      view = here;
      mark(here);
    }
  }
  road.getPointAt(walked, spot);
  road.getTangentAt(Math.min(walked, 0.999), ahead);
  odysseus.root.position.copy(spot);
  odysseus.root.position.y += 0.09;
  odysseus.root.rotation.y = Math.atan2(ahead.x, ahead.z);
  odysseus.pose(t, walking ? dt * 2.6 : 0, dt);
  people.forEach((p, i) => p.pose(t + i * 1.7, 0, dt, i % 5 === 0));
  herd.forEach((pig) => pig(t));
  flames(t, flat.set(33, 0, -57));

  if (flight < 1) {
    flight = Math.min(1, flight + dt / 1.3);
    const k = flight * flight * (3 - 2 * flight);
    controls.target.lerpVectors(start.target, goal.target, k);
    cam.position
      .copy(start.offset)
      .lerp(angle(view), k)
      .setLength(220)
      .add(controls.target);
    cam.zoom = Math.exp(
      Math.log(start.zoom) * (1 - k) + Math.log(goal.zoom) * k,
    );
    cam.updateProjectionMatrix();
  } else if (walking) {
    flat.copy(spot);
    flat.y += 1.2;
    flat.z -= 1.4;
    flat.sub(controls.target).multiplyScalar(1 - Math.exp(-dt * 5));
    controls.target.add(flat);
    cam.position.add(flat);
  }
  controls.update();
  renderer.shadowMap.needsUpdate = frames++ < 1;
  renderer.render(scene, cam);
  const labelled = view.id === "island" && !walking && flight === 1;
  for (const { b, v } of signs) {
    b.hidden = !labelled;
    if (!labelled) continue;
    flat.copy(v.at).project(cam);
    b.style.left = ((flat.x + 1) / 2) * stage.clientWidth + "px";
    b.style.top = ((1 - flat.y) / 2) * stage.clientHeight + "px";
  }
  if (frames === 2) document.body.classList.add("ready");
}
resize();
show(views[0], true);
new ResizeObserver(resize).observe(stage);
renderer.setAnimationLoop(step);

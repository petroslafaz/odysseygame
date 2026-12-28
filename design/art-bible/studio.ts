import * as T from "three";
import { scene, land, plants, bake, randomSequence } from "../../src/world/art";
import { human, pigs } from "../../src/people/actors";
import { dog } from "../../src/people/hounds";
import { oldHound } from "../../src/people/oldHound";
import { athena } from "../../src/people/athena";
import { dressed } from "../../src/climb/farmday";
import { silverOlive } from "../../src/climb/silver";
import { olive } from "../../src/world/olive";
import { bush } from "../../src/climb/wayside";
import { pot, cypress, tuft, skiff, farm } from "../../src/world/scenery";
import { house, dry } from "../../src/climb/town";
import { townHouses } from "../../src/climb/land";
import { studyHut } from "../../src/climb/cove";
import { boar } from "../../src/climb/herd";
import { goat } from "../../src/world/square";
import { build, sunStudy, chairs } from "study:court";
import { offering, cup } from "../../src/story/gifts";
import { loaf, farmProps } from "../../src/world/props";
import * as proto from "study:pieces";
const items = [],
  models = new Map();
const builders = {
  goddess: "athena",
  argos: "oldHound",
  bread: "loaf",
  gifts: "offering",
  tree: "silverOlive",
  grass: "tuft",
  town: "house",
  cove: "hut",
  wall: "dry",
  court: "build",
  seat: "farmProps",
  meal: "farmProps",
  rope: "farmProps",
  latch: "farmProps",
  fire: "farmProps",
};
function add(id, name, kind, part, source, line, make, note = "", demo = false) {
  const fn =
    source === "people/actors" && kind === "Characters"
      ? "human"
      : id.startsWith("roof")
        ? "farm"
        : id.startsWith("pig")
          ? "pigs"
          : builders[id] || id.replace(/\d+$/, "");
  items.push({
    id,
    name,
    kind,
    part,
    source,
    line: META.lines[id] || (!demo && META.functions[source + "/" + fn]) || line,
    make,
    note,
    demo,
  });
}
const people = {
  beggar: "Odysseus · Beggar",
  king: "Odysseus · King",
  queen: "Penelope",
  son: "Telemachus",
  farmer: "Eumaeus",
  shepherd: "Athena · Shepherd",
  maid: "Household maid",
  nurse: "Nurse",
  antinous: "Antinous",
  guest: "Suitor",
  bard: "Phemius",
  goatherd: "Melanthius",
  medon: "Medon",
  hand: "Farmhand",
  weaver: "Weaver",
  baker: "Baker",
  servant: "Servant",
  trader: "Trader",
};
for (const [role, name] of Object.entries(people))
  add(
    role,
    name,
    "Characters",
    "Base figure",
    "people/actors",
    17,
    () => human(role),
    "Shared human builder · " + role + ". A role can represent several people in different scenes.",
  );
add(
  "goddess",
  "Athena · Goddess",
  "Characters",
  "Divine form",
  "people/athena",
  16,
  () => athena(),
  "Separate figure with an owl and gold headband. Shown without the transformation effect.",
);
for (const [id, title, role] of [
  ["melantho", "Melantho", "maid"],
  ["green", "Eurycleia", "nurse"],
])
  add(
    id,
    title,
    "Characters",
    "Fireside",
    "climb/fireside",
    152,
    () => proto.variant(human, dressed)[role === "maid" ? "melantho" : "nurse"],
    role === "maid"
      ? "The maid figure wears wine-coloured cloth and carries a small pitcher."
      : "The nurse changes from blue to green for contrast with the cloak.",
  );
for (const [id, title, role] of [
  ["kinder", "Friendly suitor", "guest"],
  ["lad", "Farmhand · Green", "hand"],
  ["pourer", "Wine pourer · Cloth", "maid"],
]) {
  const [file, line, , a, b] = META.edits.find((e) => e[2] === id);
  add(
    id,
    title,
    "Characters",
    "Costume study",
    file.slice(4, -3),
    line,
    () => {
      let m = human(role);
      dressed(m, a, b);
      return m;
    },
    "Costume only. The scene swaps " +
      a +
      " for " +
      b +
      " on the " +
      role +
      " figure. Props and scene poses are excluded.",
  );
}
add(
  "child",
  "Gate child",
  "Characters",
  "Scale study",
  "climb/town",
  286,
  () => {
    let m = human("hand");
    m.root.scale.multiplyScalar(META.child);
    return m;
  },
  "Uses the farmhand at " + Math.round(META.child * 100) + "% scale. Compare both at shared scale.",
);
add(
  "argos",
  "Argos",
  "Animals",
  "Old hound",
  "people/oldHound",
  6,
  () => {
    let i = scene.children.length;
    oldHound();
    return scene.children[i];
  },
  "A dedicated resting dog, with separate ears, eyes and tail.",
);
for (let i = 0; i < 4; i++)
  add(
    "dog" + i,
    ["Chestnut", "Dark", "Rust", "Honey"][i] + " hound",
    "Animals",
    "Farm dog",
    "people/hounds",
    12,
    () => dog(i).parts.root,
    "One of four coat and size combinations in the farm pack.",
  );
for (let i = 0; i < 3; i++)
  add(
    "goat" + i,
    ["Cream", "Brown", "White"][i] + " goat",
    "Animals",
    "Goat",
    "world/square",
    368,
    () => {
      let n = scene.children.length;
      goat(i);
      return scene.children[n];
    },
    "Shared body with three coat colours, collar and bell.",
  );
add(
  "boar",
  "Fatted boar",
  "Animals",
  "Boar",
  "climb/herd",
  101,
  () => boar().mesh,
  "Standalone body from the herd builder, enlarged by 18%.",
);
for (let i = 0; i < 2; i++)
  add(
    "pig" + i,
    i ? "Pink pig" : "Spotted pig",
    "Animals",
    "Pig",
    "people/actors",
    529,
    () => {
      let n = scene.children.length;
      pigs();
      return scene.children.slice(n).filter((o) => o.isGroup)[i];
    },
    "One body from the three-pig group.",
  );
if (META.demo)
  add(
    "cow",
    "Heifer",
    "Animals",
    "Cow",
    "world/yard",
    META.cow,
    () => proto.cow().root,
    "The prototype separates the body from the herding routine.",
    true,
  );
for (let [id, name, n, line] of [
  ["pot", "Storage jar", 1, 251],
  ["jug", "Court jug", META.jug, 362],
  ["pitcher", "Wine pitcher", META.pitcher, 366],
])
  add(
    id,
    name,
    "Objects",
    "Pottery",
    id === "pot" ? "world/scenery" : "climb/court",
    line,
    () => {
      pot(land, 0, 0, 0, n);
    },
    "The same terracotta body, twin handles and painted bands at ×" + n + ". Compare at shared scale.",
  );
add(
  "bread",
  "Scored loaf",
  "Objects",
  "Food",
  "world/props",
  6,
  () => loaf(new T.Group()),
  "Two flattened forms with three incisions across the crust.",
);
add(
  "gifts",
  "Chest and tripod",
  "Objects",
  "Phaeacian gifts",
  "story/gifts",
  95,
  () => {
    let g = offering();
    return scene.children.find((o) => o.position === g.spot);
  },
  "The shore arrangement, with the tripod standing beside the chest.",
);
add(
  "skiff",
  "Beached skiff",
  "Objects",
  "Boat",
  "world/scenery",
  466,
  () => {
    skiff();
    return raw([land.children[0]]);
  },
  "The boat and its mast, isolated from the loose jar on shore.",
);
for (let [i, id, title, line] of [
  [0, "seat", "Farm place setting", 26],
  [1, "meal", "Meal by the well", 57],
  [2, "rope", "Coil of rope", 70],
  [3, "latch", "Gate latch", 85],
  [4, "fire", "Farm hearth", 89],
])
  add(
    id,
    title,
    "Objects",
    "Farm props",
    "world/props",
    line,
    () => {
      let n = scene.children.length;
      farmProps();
      return scene.children.slice(n).filter((o) => o.isGroup)[i];
    },
    "Taken from the group built by farmProps(). Rest position under study lighting.",
  );
add(
  "tree",
  "Silver olive",
  "Landscape",
  "Tree",
  "climb/silver",
  28,
  () => silverOlive(0, 0, 0, 1.1),
  "Split trunk, pale leaves. The location seeds the shape. Sample at the origin, scale 1.1.",
);
add(
  "olive",
  "Olive",
  "Landscape",
  "Tree",
  "world/olive",
  35,
  () => olive(0, 0, 0, 1.1),
  "Separate olive design in the cove. Sample at the same origin and scale as the silver olive.",
);
add(
  "cypress",
  "Cypress",
  "Landscape",
  "Tree",
  "world/scenery",
  44,
  () => cypress(0, 0, 4.4, 0),
  "Narrow crown built from five overlapping masses. Sample height parameter 4.4.",
);
add(
  "bush",
  "Wayside bush",
  "Landscape",
  "Shrub",
  "climb/wayside",
  41,
  () => bush(0, 0, 0, 1),
  "Four clustered forms sampled at the origin.",
);
add(
  "grass",
  "Grass tuft",
  "Landscape",
  "Grass",
  "world/scenery",
  63,
  () => tuft(0, 0, 0, 0.7),
  "Four blades from the golden grass palette.",
);
add(
  "town",
  "Town house",
  "Architecture",
  "Town",
  "climb/town",
  51,
  () => {
    let h = house(townHouses[0], 0);
    h.g.rotation.y = 0;
    return raw([h.g]);
  },
  "Town house 1. Includes the doorstep jar and tied reeds. The builder also registers a collision wall.",
);
add(
  "cove",
  "Fisher’s hut",
  "Architecture",
  "Cove",
  "climb/cove",
  179,
  () => studyHut(randomSequence(33)),
  "A local builder with fishing net, bench and jars. Seeded sample for comparison with the town house.",
);
add(
  "wall",
  "Dry stone wall",
  "Architecture",
  "Town",
  "climb/town",
  123,
  () => dry({ x: 20, z: -44 }, { x: 24, z: -44 }, 1.6, randomSequence(7), false),
  "Four-unit study on farm terrain. Each course offsets the stones.",
);
add(
  "farm",
  "Eumaeus’s hut",
  "Architecture",
  "Farm",
  "world/scenery",
  270,
  () => {
    farm();
    return raw([land.children[0]]);
  },
  "The central hut group, isolated from the pens and fences.",
);
let roofs;
for (const [id, name] of Object.entries({
  c: "Tied reeds",
  a: "Honey straw",
  b: "Weathered reed",
  tile: "Clay tiles",
}))
  add(
    "roof" + id,
    name,
    "Architecture",
    "Roof study",
    "world/scenery",
    270,
    () => {
      if (!roofs) {
        roofs = Object.fromEntries(["tile", "a", "b", "c"].map((k) => [k, new T.Group()]));
        farm(roofs);
      }
      return raw([roofs[id]]);
    },
    id === "c"
      ? "Default farm roof. The study uses the existing roof comparison hook."
      : "Alternative from the roof study. Compare against tied reeds.",
  );
add(
  "court",
  "Court and hall",
  "Locations",
  "Palace shell",
  "story/court",
  128,
  () => build(false, true),
  "Shared structural layer called by the main court scene. Excludes later dressings, people, lighting and occlusion.",
);
add(
  "rosette",
  "Court rosette",
  "Objects",
  "Court inlay",
  "story/court",
  241,
  sunStudy,
  "Twelve gold petals above five concentric discs. This is the larger of the two rosettes.",
);
add(
  "stool",
  "Throwing stool",
  "Objects",
  "Court",
  "climb/court",
  369,
  () => chairs().stool,
  "A flat seat and four legs. Compare its outline with the high-backed chair.",
);
add(
  "chair",
  "Chair of honour",
  "Objects",
  "Court",
  "climb/court",
  375,
  () => chairs().chair,
  "A tall back edged in gold distinguishes this seat from the stool.",
);
add(
  "cup",
  "Gold cup",
  "Objects",
  "Phaeacian gifts",
  "story/gifts",
  39,
  () => {
    cup(land, 0, 0, 0, 1.5);
  },
  "The shared cup at the scale used in the hand of Antinous.",
);
const studies = {
  palace: [
    "Palace climb",
    "Locations",
    "Static terrain, gate, spring, yards and hall. The moving cast and live events are omitted.",
  ],
  hall: ["Great hall", "Locations", "Room shell, columns, carpet, benches and feast table."],
  gate: ["Gate houses", "Architecture", "A pair of flat roofs framing the approach."],
  room: ["Penelope’s room", "Architecture", "Window opening and lintel viewed apart from the cliff."],
  spring: ["Palace spring", "Architecture", "Corbelled rock opening, basin and three jars."],
  narrow: [
    "Narrow stair",
    "Architecture",
    "Limestone steps, nominal width 1.7. Surrounding rocks are omitted.",
  ],
  broad: [
    "Broad stair",
    "Architecture",
    "Cream steps, nominal width 3.6. Includes side walls and red posts.",
  ],
  blocked: ["Walled doorway", "Architecture", "Timber frame and infill below the window."],
  mill: ["Hand mill", "Objects", "Paired millstones and handle."],
  store: ["Storeroom", "Architecture", "The barred door and its building."],
  oven: ["Yard oven", "Objects", "Domed oven in the servants’ yard."],
  sun: ["Sun mosaic", "Objects", "Twelve rays on a circular field."],
  altar: ["Court altar", "Objects", "Stone base with a fire bowl."],
  feast: ["Feast table", "Objects", "Table, cups and food shown as one setting."],
  jar: ["Yard jars", "Objects", "Five instances of the shared pot at scale 1.05."],
};
if (META.demo)
  for (const [id, [name, kind, note]] of Object.entries(studies))
    add(id, name, kind, "Palace study", "walk/walk", META.pieces[id][0], () => proto[id](), note, true);
function raw(parts) {
  let g = new T.Group();
  g.add(...[...parts]);
  bake(g);
  return g;
}
function capture(item) {
  let before = scene.children.length;
  const out = item.make();
  let obj = out?.root || out;
  if (!obj) {
    obj = new T.Group();
    for (let container of [land, plants]) if (container.children.length) obj.add(raw(container.children));
  }
  for (let c of scene.children.slice(before)) c.removeFromParent();
  land.clear();
  plants.clear();
  if (!obj?.isObject3D) throw Error("Missing " + item.id);
  obj.removeFromParent();
  obj.visible = true;
  if (out?.pose) out.pose(0, 0, 0.5);
  if (item.kind === "Characters" || item.kind === "Animals") obj.rotation.y = 0;
  let wrapper = new T.Group();
  wrapper.add(obj);
  const box = visibleBox(wrapper),
    center = box.getCenter(new T.Vector3());
  obj.position.sub(center);
  let tris = 0,
    meshes = 0,
    colors = new Map(),
    tmp = new T.Color();
  wrapper.traverseVisible((o) => {
    if (!o.isMesh) return;
    meshes++;
    let g = o.geometry,
      a = g.attributes.color;
    tris += (g.index?.count || g.attributes.position.count) / 3;
    if (a)
      for (let i = 0; i < a.count; i++) {
        let c = "#" + tmp.fromBufferAttribute(a, i).getHexString();
        colors.set(c, (colors.get(c) || 0) + 1);
      }
  });
  const size = box.getSize(new T.Vector3()).toArray();
  if (!tris || !size.every(Number.isFinite) || !colors.size) throw Error("Empty " + item.id);
  let palette = [...colors.keys()].sort((a, b) => colors.get(b) - colors.get(a));
  models.set(item.id, { wrapper, pose: out?.pose, box: box.translate(center.negate()) });
  return { size, meshes, tris: Math.round(tris), palette };
}
function visibleBox(root) {
  root.updateMatrixWorld(true);
  const box = new T.Box3();
  root.traverseVisible((o) => {
    if (o.isMesh) {
      let a = o.geometry.attributes.position,
        v = new T.Vector3();
      for (let i = 0; i < a.count; i++)
        box.expandByPoint(v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld));
    }
  });
  return box;
}
let renderer;
const view = new T.Scene(),
  sky = new T.HemisphereLight(0xfff9ef, 0xf6cbb2, 1.8),
  key = new T.DirectionalLight(0xfff0d7, 2.25),
  rim = new T.DirectionalLight(0xffe6c6, 1.25);
key.position.set(4, 7, 5);
rim.position.set(-4, 3, -4);
view.add(sky, key, rim);
function ensure() {
  if (!renderer) {
    renderer = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setClearColor(0, 0);
  }
}
function prepare() {
  if (models.size === items.length) return;
  for (let item of items) {
    try {
      let m = capture(item);
      Object.assign(item, m);
    } catch (e) {
      console.error(item.id, e.stack);
      throw e;
    }
  }
}
function angle(id) {
  return id === "palace"
    ? [0.18, 1.06]
    : id === "court"
      ? [0.28, 0.92]
      : ["sun", "rosette"].includes(id)
        ? [0.12, 1.18]
        : id === "hall"
          ? [0.42, 0.78]
          : [0.45, 0.29];
}
function render(id, w, h, az, el, zoom = 1, span = 0, action = "", t = 0, dt = 0.1) {
  ensure();
  const { wrapper, pose, box } = models.get(id);
  if (pose) pose(t, action === "Walk" ? dt * 2.7 : 0, dt, action === "Speak", action === "Greet");
  view.add(wrapper);
  const aspect = w / h,
    cam = new T.OrthographicCamera(-aspect, aspect, 1, -1, 0.1, 500);
  cam.position
    .set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el))
    .multiplyScalar(170);
  cam.lookAt(0, 0, 0);
  cam.updateMatrixWorld();
  let size = box.clone().applyMatrix4(cam.matrixWorldInverse).getSize(new T.Vector3());
  let need = Math.max(size.y, size.x / aspect);
  cam.zoom = (1.69 * zoom) / (span || need);
  cam.updateProjectionMatrix();
  if (renderer.domElement.width !== w || renderer.domElement.height !== h) renderer.setSize(w, h, false);
  renderer.render(view, cam);
  view.remove(wrapper);
  return renderer.domElement;
}
window.art = {
  items,
  prepare,
  render,
  angle,
  portrait(id) {
    let [a, b] = angle(id);
    return render(id, 456, 390, a, b, 1.03).toDataURL("image/webp", 0.94);
  },
};

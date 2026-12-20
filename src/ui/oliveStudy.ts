import * as T from "three";
import { createView, prepare } from "../render";
import { dusk } from "../lighting";
import { scene, land, bake, breeze, group } from "../world/art";
import { terrain, top } from "../world/island";
import { farm, skiff, nature } from "../world/scenery";
import { square } from "../world/square";
import { wellTerrace } from "../story/well";
import { olives, modelOlive } from "../world/oliveStudies";
import "./oliveStudy.css";

const { renderer, cam, sun } = createView();
const labels = ["Current", "Orchard", "Old fork", "Windswept"];
const sets = labels.map(() => {
  const root = group(scene);
  return { root, wood: group(root), crown: group(root) };
});
terrain();
skiff();
farm();
// Always generate the original trees first. This keeps the island's seeded
// random sequence identical down to the grass and stones in every panel.
nature(({ trunk, leaves }) => {
  sets[0].wood.add(trunk);
  sets[0].crown.add(leaves);
  const { x, y, z } = trunk.position;
  olives.forEach((tree, i) => {
    const set = sets[i + 1];
    const stem = group(set.wood, x, y, z),
      crown = group(set.crown, x, y, z);
    stem.rotation.y = crown.rotation.y = 0.32 * Math.sin(x * 3.1 + z);
    stem.scale.copy(trunk.scale);
    crown.scale.copy(trunk.scale);
    modelOlive(stem, crown, tree);
  });
});
square();
wellTerrace();
bake(land);
breeze();
for (const set of sets) {
  bake(set.wood);
  breeze(set.crown);
}
// Disable the single-angle software cache so each tree casts its own shadow.
const draw = prepare(renderer, sun, cam, false);
const stage = document.querySelector("main")!;
const light = document.querySelector<HTMLButtonElement>("#light")!;
const views = [
  ...document.querySelectorAll<HTMLButtonElement>("#views button"),
];
const focus = document.getElementById("focus")!;
const tabs = ["All", "Original", "A", "B", "C"].map((name, i) => {
  const button = document.createElement("button");
  button.textContent = name;
  button.onclick = () => show(i - 1);
  focus.append(button);
  return button;
});
const panels = labels.map((name, i) => {
  const panel = document.createElement("button");
  const canvas = document.createElement("canvas");
  const text = document.createElement("span");
  text.textContent = name;
  if (i) {
    const letter = document.createElement("b");
    letter.textContent = "ABC"[i - 1];
    text.prepend(letter);
  }
  panel.append(canvas, text);
  panel.onclick = () => show(selected === i ? -1 : i);
  stage.append(panel);
  return { panel, canvas };
});

let selected = -1,
  view = 0;
function show(index: number) {
  selected = index;
  stage.classList.toggle("single", index >= 0);
  panels.forEach(({ panel }, i) => (panel.hidden = index >= 0 && i !== index));
  tabs.forEach((tab, i) =>
    tab.setAttribute("aria-pressed", String(i === index + 1)),
  );
  document.body.classList.toggle("detail", index >= 0);
}
light.onclick = () => {
  dusk.value = dusk.value ? 0 : 0.3;
  light.setAttribute("aria-pressed", String(!!dusk.value));
  light.querySelector("span")!.textContent = dusk.value
    ? "Afternoon"
    : "Daylight";
  schedule();
};
views.forEach(
  (button, i) =>
    (button.onclick = () => {
      view = i;
      views.forEach((v) =>
        v.setAttribute("aria-pressed", String(v === button)),
      );
      schedule();
    }),
);
addEventListener("keydown", (e) => {
  if (e.key === "Escape") show(-1);
  if (e.key === "ArrowRight") show((selected + 1) % 4);
  if (e.key === "ArrowLeft") show(selected <= 0 ? 3 : selected - 1);
});

// Four stills from one WebGL context. Draw only when a setting changes,
// then allow instant switching in detail view, even on a phone.
let pending = 0;
function schedule() {
  stage.setAttribute("aria-busy", "true");
  cancelAnimationFrame(pending);
  pending = requestAnimationFrame(render);
}
function render() {
  const { clientWidth: w, clientHeight: h } = stage;
  if (!w || !h) return;
  const aspect = w / h;
  const [x, y, z, minWidth, minHeight] = [
    [-0.26, top + 1.55, -6.64, 5.6, 5.55],
    [7.96, top + 1.5, 2.18, 6.2, 5.9],
    [2.7, 2.5, -2.8, 16, 13.7],
  ][view];
  const height = Math.max(minHeight, minWidth / aspect);
  const center = new T.Vector3(x, y, z);
  cam.position.copy(center).add(new T.Vector3(0, 28, 31));
  cam.lookAt(center);
  cam.right = (height * aspect) / 2;
  cam.left = -cam.right;
  cam.top = height / 2;
  cam.bottom = -cam.top;
  cam.updateProjectionMatrix();
  const scale = Math.min(
    devicePixelRatio,
    2,
    1800 / Math.max(w, h),
    Math.sqrt(1800000 / (w * h)),
  );
  renderer.setSize(Math.round(w * scale), Math.round(h * scale), false);
  panels.forEach(({ canvas }, i) => {
    sets.forEach(({ root }, j) => (root.visible = i === j));
    renderer.shadowMap.needsUpdate = true;
    draw(false, true);
    canvas.width = renderer.domElement.width;
    canvas.height = renderer.domElement.height;
    canvas.getContext("2d")!.drawImage(renderer.domElement, 0, 0);
  });
  stage.setAttribute("aria-busy", "false");
}
show(-1);
new ResizeObserver(schedule).observe(stage);
schedule();

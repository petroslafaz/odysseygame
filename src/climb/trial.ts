import * as T from "three";
import { scene } from "../world/art";
import { leaves } from "./seen";

// A one-minute test for a real phone, on this branch only and never for main. He
// walks to and fro at the farm while one costly thing at a time is taken away,
// so the frame rates say which of them slows the phone down.
type Way = { x: number; z: number };
type Tools = {
  renderer: T.WebGLRenderer;
  walkTo: (to: Way) => void;
  walking: () => boolean;
  phone: string[];
};
// Where the frame rate fell in the report of 31 December.
const ends: Way[] = [
  { x: 17, z: -47 },
  { x: 13, z: -49 },
];
const SETTLES = 1500,
  LASTS = 5000;

export function phoneTrial({ renderer, walkTo, walking, phone }: Tools) {
  const meshes: T.Mesh[] = [];
  scene.traverse((o) => o instanceof T.Mesh && meshes.push(o));
  const sharp = renderer.getPixelRatio();
  let words = true;

  const plain = new Map<T.Material, T.Material>();
  function simple(m: T.Material) {
    if (!(m instanceof T.MeshStandardMaterial)) return m;
    if (!plain.has(m)) {
      const l = new T.MeshLambertMaterial({
        color: m.color,
        map: m.map,
        vertexColors: m.vertexColors,
        flatShading: m.flatShading,
        side: m.side,
        transparent: m.transparent,
        opacity: m.opacity,
        depthWrite: m.depthWrite,
      });
      l.forceSinglePass = m.forceSinglePass;
      l.onBeforeCompile = m.onBeforeCompile;
      l.customProgramCacheKey = m.customProgramCacheKey;
      plain.set(m, l);
    }
    return plain.get(m)!;
  }
  /** Takes one thing away, and gives back the way to return it. */
  const nothing = () => () => {};
  const tests: [string, () => () => void][] = [
    ["As it is", nothing],
    [
      "Fewer pixels (1.2x, not 1.7x)",
      () => {
        renderer.setPixelRatio(1.2);
        return () => renderer.setPixelRatio(sharp);
      },
    ],
    [
      "No shadows falling on things",
      () => {
        const had = meshes.filter((m) => m.receiveShadow);
        for (const m of had) m.receiveShadow = false;
        return () => had.forEach((m) => (m.receiveShadow = true));
      },
    ],
    ["As it is", nothing],
    [
      "Simpler light on everything",
      () => {
        const had = meshes.map((m) => m.material),
          kept = leaves.map(({ solid, thin }) => ({ solid, thin }));
        for (const m of meshes)
          if (!Array.isArray(m.material)) m.material = simple(m.material);
        for (const l of leaves)
          Object.assign(l, { solid: simple(l.solid), thin: simple(l.thin) });
        return () => {
          meshes.forEach((m, i) => (m.material = had[i]));
          leaves.forEach((l, i) => Object.assign(l, kept[i]));
        };
      },
    ],
    [
      "No see-through leaves",
      () => {
        const kept = leaves.map((l) => l.thin);
        for (const l of leaves) l.thin = l.solid;
        return () => leaves.forEach((l, i) => (l.thin = kept[i]));
      },
    ],
    ["As it is", nothing],
    [
      "No leaves at all",
      () => {
        for (const { tile } of leaves) tile.visible = false;
        return () => leaves.forEach(({ tile }) => (tile.visible = true));
      },
    ],
    [
      "No names or labels",
      () => {
        words = false;
        return () => (words = true);
      },
    ],
    ["As it is", nothing],
  ];

  const panel = document.createElement("div"),
    line = document.createElement("div");
  panel.style.cssText =
    "position:fixed;z-index:98;left:12px;right:12px;bottom:calc(24px + env(safe-area-inset-bottom));padding:12px;border-radius:12px;background:#102536;color:#fff7df;font:600 15px/1.4 'DM Sans',sans-serif;text-align:center";
  panel.append(line);
  document.body.append(panel);

  const found: string[] = [];
  let now = 0,
    began = 0,
    last = 0,
    end = 0,
    back: (() => void) | undefined,
    gaps: number[] = [],
    code: number[] = [],
    over = false;
  function finish() {
    over = true;
    const text = document.createElement("textarea"),
      copy = document.createElement("button");
    text.readOnly = true;
    text.value = ["ODYSSEY · FARM TEST", ...phone, "", ...found].join("\n");
    text.style.cssText =
      "width:100%;height:210px;margin-top:8px;font:12px/1.4 monospace;box-sizing:border-box";
    copy.textContent = "Copy result";
    copy.style.cssText =
      "min-height:44px;margin-top:8px;padding:0 20px;border:0;border-radius:22px;background:#ffdb8b;color:#102536;font:inherit";
    copy.onclick = () =>
      navigator.clipboard.writeText(text.value).then(
        () => (copy.textContent = "Copied"),
        () => text.select(),
      );
    line.textContent = "Done. Copy this and paste it in the thread.";
    panel.append(text, copy);
  }
  return {
    words: () => words,
    begins(at: number) {
      if (over) return;
      // A page left in the background, or a call, would spoil the numbers.
      if (last && at - last > 1000) began += at - last;
      if (!walking()) walkTo(ends[(end = 1 - end)]);
      if (!back) {
        back = tests[now][1]();
        began = at;
        gaps = [];
        code = [];
        line.textContent = `Testing ${now + 1} of ${tests.length}. No need to touch anything.`;
      } else if (at - began > SETTLES && at - last < 1000) gaps.push(at - last);
      last = at;
      if (at - began < SETTLES + LASTS) return;
      back();
      back = undefined;
      const sum = (a: number[]) => a.reduce((s, x) => s + x, 0),
        late = gaps.filter((g) => g > 20).length;
      found.push(
        `${tests[now][0]}: ${((1000 * gaps.length) / sum(gaps)).toFixed(1)} FPS, ${((100 * late) / gaps.length).toFixed(0)}% late, longest ${Math.max(...gaps).toFixed(0)} ms, our code ${(sum(code) / code.length).toFixed(1)} ms`,
      );
      if (++now === tests.length) finish();
    },
    drew(ms: number) {
      if (!over && last - began > SETTLES) code.push(ms);
    },
  };
}

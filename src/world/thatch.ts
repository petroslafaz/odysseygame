import {
  box,
  stick,
  randomSequence,
  type Node,
} from "./art";

// Roof comparison for issue #48. The playable roof stays clay tile. A preview
// can add ?roof=a, b or c to try a thatch variant. Thatch is a visual reading:
// Homer (Od. 14) names the walls, thorn hedge, oak palisade, pigsties and dogs
// but not the roof, so this is inference, not text.
export type Roof = "a" | "b" | "c";
export const roofNames: Record<string, string> = {
  tile: "Clay tiles",
  a: "Honey straw",
  b: "Weathered reed",
  c: "Tied reeds",
};
export function roofChoice(): Roof | null {
  if (typeof location === "undefined") return null;
  const v = new URLSearchParams(location.search).get("roof");
  return v === "a" || v === "b" || v === "c" ? v : null;
}
const look = {
  a: {
    base: "#8a6430",
    straw: ["#e8c36a", "#f0cf7d", "#dbb455", "#f4d98e", "#e2b95c", "#d2a24a"],
    edge: ["#b88a38", "#a57a30"],
    ridge: "#c9a24a",
    wood: "#7a4a26",
    spars: 0,
  },
  b: {
    base: "#5d4a30",
    straw: ["#a58d62", "#8f7a55", "#b09a6e", "#7c6a4a", "#9a8a62", "#8a8a55"],
    edge: ["#6b5a3d", "#5a4a32"],
    ridge: "#6b5a3d",
    wood: "#5a3a20",
    spars: 0,
  },
  c: {
    base: "#7a5a34",
    straw: ["#d8b878", "#c9a566", "#e3c78a", "#bf9a5e", "#d3ad6c", "#e8cf94"],
    edge: ["#8a6a3c", "#7a5a34"],
    ridge: "#8d6a3a",
    wood: "#6a3b1f",
    spars: 4,
  },
} as const;
// One slope. The group is already tilted, with the ridge at z = 0 and the
// eave at z = 3.1 * s.
export function thatch(roof: Node, kind: Roof, s: number) {
  const q = randomSequence(480 + (s > 0 ? 1 : 2) + kind.charCodeAt(0));
  const c = look[kind];
  const pick = <A>(a: readonly A[]) => a[Math.floor(q(0, a.length))];
  box(roof, c.base, 0, 0.02, 1.78 * s, 7.5, 0.34, 3.6);
  const courses = 12;
  for (let j = 0; j < courses; j++) {
    const z = 0.15 + j * 0.28;
    for (let i = 0; i < 31; i++) {
      const x = -3.55 + i * 0.24 + q(-0.04, 0.04);
      const lift = 0.2 + j * 0.006 + q(0, 0.05);
      stick(
        roof,
        pick(c.straw),
        [x, lift + 0.07, z * s],
        [x + q(-0.05, 0.05), lift - 0.03, (z + 0.5) * s],
        0.12,
        0.1,
        5,
      );
    }
    // The dark shadow under each course shows the bundles overlapping.
    box(roof, pick(c.edge), 0, 0.12, (z + 0.36) * s, 7.3, 0.03, 0.04);
  }
  // Ragged eave fringe, uneven and overhanging.
  for (let i = 0; i < 24; i++) {
    const x = -3.5 + i * 0.3 + q(-0.05, 0.05),
      len = q(0.25, 0.65);
    stick(
      roof,
      pick(c.straw),
      [x, 0.2, 3.35 * s],
      [x + q(-0.05, 0.05), 0.2 - len, (3.62 + q(0, 0.18)) * s],
      0.19,
      0.12,
      5,
    );
  }
  // Gable-end overhang, so the edge looks thick.
  for (const e of [-1, 1])
    for (let j = 0; j < 7; j++)
      stick(
        roof,
        pick(c.straw),
        [e * 3.62, 0.14, (0.15 + j * 0.5) * s],
        [e * 3.7, 0.05, (0.6 + j * 0.5) * s],
        0.14,
        0.1,
        5,
      );
}
// The ridge cap with crossed spars, as in a roof tied down with poles.
export function ridgeSpars(g: Node, kind: Roof) {
  const c = look[kind];
  const q = randomSequence(77 + kind.charCodeAt(0));
  stick(g, c.ridge, [-3.8, 4.45, 0], [3.8, 4.45, 0], 0.2, 0.2, 6);
  // Loose straw along the ridge, so it is not a clean beam.
  for (let i = 0; i < 40; i++) {
    const x = -3.7 + i * 0.185 + q(-0.04, 0.04),
      d = q(-0.12, 0.12);
    stick(
      g,
      c.straw[i % c.straw.length],
      [x, 4.4, q(-0.15, 0.15)],
      [x + q(-0.1, 0.1), 4.72 + q(0, 0.14), d],
      0.09,
      0.05,
      5,
    );
  }
  const crossed = c.spars;
  for (let i = 0; i < crossed; i++) {
    const x = -3.0 + (i * 6) / (crossed - 1);
    for (const d of [-1, 1])
      stick(
        g,
        c.wood,
        [x - d * 0.4, 4.0, -0.55],
        [x + d * 0.15, 5.0, 0.2 * d],
        0.05,
        0.05,
        5,
      );
  }
}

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
  tile: "Clay",
  a: "Golden",
  b: "Weathered",
  c: "Copper",
};
export function roofChoice(): Roof | null {
  if (typeof location === "undefined") return null;
  const v = new URLSearchParams(location.search).get("roof");
  return v === "a" || v === "b" || v === "c" ? v : null;
}
const look = {
  a: {
    base: "#8a6430",
    straw: ["#e8c36a", "#f0cf7d", "#dbb455", "#f4d98e", "#e2b95c"],
    edge: ["#c99b43", "#b88a38"],
    ridge: "#c9a24a",
    wood: "#7a4a26",
  },
  b: {
    base: "#5d4a30",
    straw: ["#a58d62", "#8f7a55", "#b09a6e", "#7c6a4a", "#9a8a62", "#7d8a4a"],
    edge: ["#6b5a3d", "#5a4a32"],
    ridge: "#6b5a3d",
    wood: "#5a3a20",
  },
  c: {
    base: "#7a3f1f",
    straw: ["#e0ac55", "#d9a04a", "#c9823a", "#e7b862", "#b8672f"],
    edge: ["#a85a2a", "#8d4a24"],
    ridge: "#8d4a24",
    wood: "#6a3b1f",
  },
} as const;
// One slope. The group is already tilted, with the ridge at z = 0 and the
// eave at z = 3.1 * s.
export function thatch(roof: Node, kind: Roof, s: number) {
  const q = randomSequence(480 + (s > 0 ? 1 : 2) + kind.charCodeAt(0));
  const c = look[kind];
  const pick = <A>(a: readonly A[]) => a[Math.floor(q(0, a.length))];
  box(roof, c.base, 0, 0.02, 1.78 * s, 7.5, 0.34, 3.6);
  const courses = 8;
  for (let j = 0; j < courses; j++) {
    const z = 0.22 + j * 0.43;
    for (let i = 0; i < 19; i++) {
      const x = -3.4 + i * 0.4 + q(-0.04, 0.04);
      const lift = 0.2 + j * 0.006 + q(0, 0.05);
      stick(
        roof,
        pick(c.straw),
        [x, lift + 0.07, z * s],
        [x + q(-0.05, 0.05), lift - 0.03, (z + 0.55) * s],
        0.2,
        0.17,
        5,
      );
    }
    // The dark shadow under each course shows the bundles overlapping.
    box(roof, pick(c.edge), 0, 0.14, (z + 0.5) * s, 7.3, 0.05, 0.05);
  }
  // Ragged eave fringe, uneven and overhanging.
  for (let i = 0; i < 24; i++) {
    const x = -3.5 + i * 0.3 + q(-0.05, 0.05),
      len = q(0.18, 0.45);
    stick(
      roof,
      pick(c.straw),
      [x, 0.2, 3.35 * s],
      [x + q(-0.05, 0.05), 0.2 - len, (3.62 + q(0, 0.18)) * s],
      0.13,
      0.09,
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
  stick(g, c.ridge, [-3.8, 4.42, 0], [3.8, 4.42, 0], 0.27, 0.27, 6);
  const crossed = kind === "c" ? 8 : kind === "a" ? 4 : 5;
  for (let i = 0; i < crossed; i++) {
    const x = -3.2 + (i * 6.4) / (crossed - 1);
    for (const d of [-1, 1])
      stick(
        g,
        c.wood,
        [x - d * 0.4, 4.0, -0.55],
        [x + d * 0.15, 5.0, 0.2 * d],
        0.07,
        0.07,
        5,
      );
  }
}

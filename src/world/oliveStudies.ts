import { ball, faces, stick, type Node, type Point } from "./art";

// Local coordinates, facing the game's fixed three-quarter camera.
// Each bough ends inside one mass of foliage. Keep the fork visible from above.
type Bough = [
  elbow: Point,
  end: Point,
  width: number,
  height: number,
  tint: number,
];
type Tree = { bend: Point; fork: Point; colours: string[]; boughs: Bough[] };

export const olives: Tree[] = [
  {
    // A compact, sunlit canopy close to the proportions of the original.
    bend: [-0.16, 0.58, 0.04],
    fork: [0.08, 1.41, 0],
    colours: ["#607939", "#879943", "#a5b849"],
    boughs: [
      [[-0.55, 1.69, -0.37], [-1.05, 2.41, -0.47], 1.03, 0.82, 1],
      [[0.22, 1.73, -0.75], [0.51, 2.65, -0.94], 1.16, 0.88, 1],
      [[0.96, 1.81, 0.01], [1.33, 2.32, 0.07], 0.86, 0.68, 0],
      [[-0.81, 1.59, 0.36], [-1.21, 2.15, 0.62], 0.85, 0.66, 0],
      [[0.37, 1.76, 0.58], [0.56, 2.36, 0.8], 1.04, 0.73, 1],
      [[-0.23, 2.04, -0.25], [-0.3, 3.08, -0.07], 1.16, 0.88, 2],
    ],
  },
  {
    // Two old limbs reaching to either side, with a window through the middle.
    bend: [0.23, 0.58, 0.12],
    fork: [-0.15, 1.11, 0],
    colours: ["#526c47", "#788e54", "#a5b875"],
    boughs: [
      [[-0.55, 1.8, -0.58], [-0.93, 2.88, -0.6], 1.14, 0.71, 1],
      [[-1, 1.35, 0.05], [-1.49, 2.14, 0.23], 0.94, 0.53, 1],
      [[-0.49, 1.74, -0.63], [0.14, 2.86, -1.12], 1.03, 0.72, 2],
      [[0.94, 1.64, -0.17], [1.2, 2.51, -0.5], 1.07, 0.74, 2],
      [[0.94, 1.64, -0.17], [1.86, 2.05, 0.23], 0.68, 0.53, 1],
      [[0.57, 1.39, 0.19], [0.97, 1.94, 0.58], 0.85, 0.51, 0],
    ],
  },
  {
    // Short side facing the sea, long branches swept inland.
    bend: [0.12, 0.72, 0.01],
    fork: [0.79, 1.56, -0.12],
    colours: ["#495f33", "#708638", "#96a94b"],
    boughs: [
      [[0.17, 1.77, -0.42], [-0.44, 2.35, -0.46], 0.82, 0.47, 1],
      [[0.18, 2.14, -0.55], [0.63, 2.97, -0.79], 1.04, 0.63, 2],
      [[0.84, 2.16, -0.22], [1.75, 2.7, -0.42], 1.06, 0.59, 1],
      [[1.42, 1.54, 0.15], [2.08, 2.04, 0.12], 0.91, 0.48, 1],
      [[0.85, 1.82, 0.51], [0.88, 2.39, 0.36], 0.89, 0.48, 0],
    ],
  },
];

export function modelOlive(wood: Node, leaves: Node, tree: Tree) {
  // A continuous, fluted trunk with a flared foot and a slight twist.
  const { bend, fork, boughs, colours } = tree;
  const ring = ([x, y, z]: Point, radius: number, phase: number): Point[] =>
    [1, 0.87, 1.18, 0.78, 1, 0.91, 1.16, 0.76].map((m, i) => {
      const a = phase + (i * Math.PI) / 4;
      return [x + radius * m * Math.cos(a), y, z + radius * m * Math.sin(a)];
    });
  const rings = [
    ring([0, -0.09, 0], 0.59, 0),
    ring(bend, 0.34, 0.32),
    ring(fork, 0.31, 0.53),
  ];
  const bark = ["#855035", "#734732", "#915c3c", "#744633"];
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    for (let h = 0; h < 2; h++) {
      const lo = rings[h],
        hi = rings[h + 1];
      faces(wood, bark[i % 4], [lo[i], hi[i], hi[j], lo[i], hi[j], lo[j]]);
    }
  }
  ball(wood, bark[0], ...fork, 0.34, 0.26, 0.32);
  // Buttress roots disappear into the soil on the load-bearing side of the fork.
  for (const toe of [
    [-0.83, -0.04, 0.32],
    [0.17, -0.06, 0.76],
    [0.72, -0.06, 0.29],
  ] as Point[]) {
    stick(wood, bark[1], bend, toe, 0.225, 0.065, 5);
  }
  stick(
    wood,
    bark[2],
    [0.12, -0.04, 0.4],
    [bend[0] + 0.11, bend[1], bend[2] + 0.23],
    0.18,
    0.12,
    5,
  );
  boughs.forEach(([elbow, end, w, h, tint], i) => {
    const [x, y, z] = end;
    stick(wood, bark[i % 4], fork, elbow, 0.21, 0.145, 6);
    stick(wood, bark[i % 4], elbow, end, 0.153, 0.074, 6);
    const body = ball(leaves, colours[tint], x, y, z, w, h, 0.8 * w, i * 2.4);
    body.rotation.z = 0.16 * Math.sin(i * 7);
    // Uneven overlapping lobes break the silhouette in the same large planes
    // as the limestone. A paler face catches the sun high on one side.
    const lean = Math.sin(i * 2.4) > 0 ? -1 : 1;
    ball(
      leaves,
      colours[tint],
      x + lean * 0.71 * w,
      y - 0.13 * h,
      z + 0.25 * w,
      0.56 * w,
      0.68 * h,
      0.5 * w,
      i,
    );
    ball(
      leaves,
      colours[Math.min(2, tint + 1)],
      x - lean * 0.43 * w,
      y + 0.43 * h,
      z + 0.24 * w,
      0.58 * w,
      0.65 * h,
      0.51 * w,
      -i,
    );
    ball(
      leaves,
      colours[Math.max(0, tint - 1)],
      x - 0.09 * w,
      y - 0.16 * h,
      z + 0.53 * w,
      0.57 * w,
      0.62 * h,
      0.45 * w,
      i,
      true,
    );
    // A few paired leaf tips along the contour, leaving the big facets clear.
    for (let j = 0; j < 3; j++) {
      const a = i * 2.2 + j * 2.08 + 0.5,
        dx = Math.cos(a),
        dz = Math.sin(a);
      for (const side of [-1, 1]) {
        const leaf = ball(
          leaves,
          colours[Math.min(2, tint + 1)],
          x + 0.82 * w * dx,
          y + h * (0.42 + 0.14 * j),
          z + 0.69 * w * dz,
          0.31 * w,
          0.09,
          0.12,
          -a + side * 0.45,
          true,
        );
        leaf.rotation.order = "YXZ";
        leaf.rotation.z = 0.38 + side * 0.17;
      }
    }
  });
}

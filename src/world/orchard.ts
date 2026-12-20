import {
  ball,
  faces,
  group,
  land,
  plants,
  randomSequence,
  stick,
  type Point,
} from "./art";

// Orchard A from the Phorcys Bay comparison. Each bough runs through
// an elbow to the centre of its shaded cluster of leaves.
type Bough = [
  elbow: Point,
  end: Point,
  width: number,
  height: number,
  tint: number,
];
const orchard: Bough[] = [
  [[-0.55, 1.69, -0.37], [-1.05, 2.41, -0.47], 1.03, 0.82, 1],
  [[0.22, 1.73, -0.75], [0.51, 2.65, -0.94], 1.16, 0.88, 1],
  [[0.96, 1.81, 0.01], [1.33, 2.32, 0.07], 0.86, 0.68, 0],
  [[-0.81, 1.59, 0.36], [-1.21, 2.15, 0.62], 0.85, 0.66, 0],
  [[0.37, 1.76, 0.58], [0.56, 2.36, 0.8], 1.04, 0.73, 1],
  [[-0.23, 2.04, -0.25], [-0.3, 3.08, -0.07], 1.16, 0.88, 2],
];
const palettes = [
  ["#607939", "#879943", "#a5b849"],
  ["#5e7438", "#829444", "#a0ae4b"],
  ["#627d42", "#879e51", "#abbc60"],
];

export function orchardOlive(x: number, y: number, z: number, scale: number) {
  // Tree identity follows its planting spot, independent of generation order.
  const seed =
    Math.imul(Math.round(x * 100), 73856093) ^
    Math.imul(Math.round(z * 100), 19349663);
  const sample = randomSequence(seed);
  const turn = sample(-Math.PI, Math.PI);
  const wood = group(land, x, y, z, turn);
  const leaves = group(plants, x, y, z, turn);
  wood.scale.setScalar(scale);
  leaves.scale.copy(wood.scale);
  const colours = palettes[Math.floor(sample(0, palettes.length))];
  const girth = sample(0.88, 1.16);
  const reach = sample(0.88, 1.12);
  const lift = sample(-0.18, 0.22);
  const bend: Point = [sample(-0.22, -0.06), 0.58, sample(-0.1, 0.12)];
  const fork: Point = [sample(0.03, 0.26), 1.41 + lift, sample(-0.16, 0.16)];
  // Keep the high crown. Vary the outer limbs so neighbouring trees
  // have different contours even when seen from the same angle.
  const boughs = orchard.slice();
  const shape = sample();
  if (shape < 0.24) boughs.splice(1, 1);
  if (shape > 0.76)
    boughs.push([[-0.26, 1.8, 0.63], [-0.5, 2.4, 1.18], 0.78, 0.55, 1]);

  // A continuous, fluted trunk with a flared foot and a slight twist.
  const ring = ([x, y, z]: Point, radius: number, phase: number): Point[] =>
    [1, 0.87, 1.18, 0.78, 1, 0.91, 1.16, 0.76].map((m, i) => {
      const a = phase + (i * Math.PI) / 4;
      return [
        x + radius * girth * m * Math.cos(a),
        y,
        z + radius * girth * m * Math.sin(a),
      ];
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
  ball(wood, bark[0], ...fork, 0.34 * girth, 0.26, 0.32 * girth);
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
  boughs.forEach(([joint, tip, width, height, tint], i) => {
    const dx = sample(-0.15, 0.15),
      dz = sample(-0.15, 0.15);
    const elbow: Point = [
      joint[0] * reach + dx * 0.5,
      joint[1] + lift,
      joint[2] * reach + dz * 0.5,
    ];
    const end: Point = [
      tip[0] * reach + dx,
      tip[1] + lift + sample(-0.15, 0.15),
      tip[2] * reach + dz,
    ];
    const [x, y, z] = end;
    const w = width * sample(0.91, 1.09),
      h = height * sample(0.86, 1.14);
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

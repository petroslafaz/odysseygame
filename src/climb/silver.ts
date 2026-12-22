import {
  ball,
  cos,
  faces,
  group,
  land,
  plants,
  randomSequence,
  sin,
  stick,
  tau,
  type Point,
} from "../world/art";

// Colours for the climb, taken from the picture Petros chose (22 December).
export const limestone = [
  "#e8d6c6",
  "#dbc5b5",
  "#f0e1d0",
  "#cdb5a9",
  "#e2cbb8",
  "#d6c0b6",
];
const leaf = ["#b9c18a", "#cfd6a4", "#a0ab70", "#e2e6bd", "#adb67c"],
  bark = ["#8a5238", "#74442f", "#9a6041"];

/** An olive with an old split trunk and loose silver leaves. */
export function silverOlive(x: number, y: number, z: number, scale: number) {
  const rand = randomSequence(
    Math.imul(Math.round(x * 100), 73856093) ^
      Math.imul(Math.round(z * 100), 19349663),
  );
  const pick = (from: string[]) => from[Math.floor(rand(0, from.length))];
  const wood = group(land, x, y, z),
    leaves = group(plants, x, y, z);
  wood.scale.setScalar(scale);
  leaves.scale.setScalar(scale);
  const lean = rand(-0.22, 0.22),
    fork: Point = [lean, 0.98, rand(-0.1, 0.1)];
  stick(wood, bark[0], [0, -0.1, 0], [lean * 1.5, 0.52, 0], 0.4, 0.25, 7);
  stick(wood, bark[1], [lean * 1.5, 0.48, 0], fork, 0.26, 0.23, 7);
  for (let i = 0; i < 5; i++) {
    const a = i * 1.26 + rand(-0.2, 0.2);
    stick(
      wood,
      pick(bark),
      [0.1 * cos(a), 0.34, 0.1 * sin(a)],
      [0.62 * cos(a), -0.08, 0.55 * sin(a)],
      0.17,
      0.05,
      5,
    );
  }
  const spray = (cx: number, cy: number, cz: number, wide: number) => {
    ball(
      leaves,
      "#8c9862",
      cx,
      cy - 0.04,
      cz,
      wide * 0.72,
      wide * 0.42,
      wide * 0.66,
      cx * 5,
    );
    for (let i = 0; i < 24; i++) {
      // Leaves stand out all round, mostly up and toward the light.
      const a = rand(0, tau),
        up = rand(-0.25, 1),
        flat = Math.sqrt(1 - Math.min(1, up * up)),
        d: Point = [flat * cos(a), up * 0.75, flat * sin(a)],
        r = wide * rand(0.5, 0.72),
        long = rand(0.24, 0.36),
        side: Point = [-sin(a) * 0.085, 0.02, cos(a) * 0.085],
        at = (k: number, s: number): Point => [
          cx + d[0] * (r + k * long) + side[0] * s,
          cy + d[1] * (r + k * long) + side[1] * s + k * 0.05,
          cz + d[2] * (r + k * long) + side[2] * s,
        ];
      const root = at(0, 0),
        tip = at(1, 0),
        l = at(0.45, 1),
        q = at(0.45, -1);
      faces(leaves, pick(leaf), [root, l, tip, root, tip, q]);
    }
  };
  const boughs = 6,
    turn = rand(0, tau);
  for (let i = 0; i < boughs; i++) {
    const a = turn + (i / boughs) * tau + rand(-0.25, 0.25),
      far = rand(0.85, 1.15),
      high = rand(1.65, 2.05),
      elbow: Point = [
        fork[0] + far * 0.5 * cos(a),
        rand(1.25, 1.4),
        fork[2] + far * 0.5 * sin(a),
      ],
      end: Point = [fork[0] + far * cos(a), high, fork[2] + far * sin(a)];
    stick(wood, pick(bark), fork, elbow, 0.15, 0.1, 5);
    stick(wood, pick(bark), elbow, end, 0.1, 0.05, 5);
    spray(end[0], end[1] + 0.08, end[2], rand(0.56, 0.7));
    if (i % 2) spray(end[0] * 1.32, end[1] - 0.16, end[2] * 1.32, 0.44);
  }
  stick(wood, pick(bark), fork, [fork[0], 2, fork[2]], 0.13, 0.06, 5);
  spray(fork[0], 2.28, fork[2] - 0.05, 0.76);
  spray(fork[0] + 0.45, 2.16, fork[2] + 0.3, 0.52);
}

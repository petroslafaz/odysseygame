import * as T from "three";
import { olive } from "./olive";
import { roofChoice, thatch, ridgeSpars, type Roof } from "./thatch";
import {
  land,
  plants,
  box,
  ball,
  group,
  PI,
  tau,
  randomSequence,
  sin,
  cos,
  r,
  choose,
  shade,
  faces,
  stick,
  cyl,
  type Point,
  type Node,
} from "./art";
import {
  rim,
  top,
  path,
  step,
  solid,
  side,
  rocks,
  height,
  run,
} from "./island";
const bark = ["#793d26", "#995231", "#6c3928", "#a05831"];
const greens = [
  "#87a038",
  "#a7b63e",
  "#789033",
  "#607f32",
  "#b2bb45",
  "#ccd75a",
];
export function cypress(x: number, z: number, h: number, y = top) {
  solid(x, z, 0.38);
  shade(x, y, z, 0.98);
  stick(land, "#653627", [x, y, z], [x, y + h * 0.75, z], 0.15, 0.067);
  for (let i = 0; i < 5; i++) {
    const s = h * (0.134 - 0.016 * i);
    ball(
      plants,
      choose(["#394f24", "#526a26", "#476427", "#627525"]),
      x + 0.04 * sin(i * 2),
      y + h * (0.32 + 0.134 * i),
      z,
      s,
      h * 0.24,
      s,
      i,
    );
  }
}
export function tuft(x: number, y: number, z: number, w: number) {
  const color = choose([
    "#d89629",
    "#efbc42",
    "#a7a332",
    "#db9724",
    "#d5bc43",
    "#edc546",
  ]);
  for (let i = 0; i < 4; i++) {
    const a = r(0, tau),
      dx = cos(a) * w,
      dz = sin(a) * w;
    const xi = x + dx * 0.45,
      zi = z + dz * 0.45;
    faces(plants, i % 2 ? color : choose(["#ffde64", "#f7cd48", "#afad3b"]), [
      [xi - dz * 0.26, y, zi + dx * 0.26],
      [xi + dx * r(0.1, 0.77), y + w * r(0.6, 1.76), zi + dz * 0.5],
      [xi + dz * 0.26, y, zi - dx * 0.26],
    ]);
  }
}
// One wild flower: a thin stem with a small head, leaning its own way.
function bloom(
  rand: () => number,
  x: number,
  y: number,
  z: number,
  col: string,
) {
  const h = 0.16 + rand() * 0.3,
    lean = (rand() - 0.5) * 0.12;
  stick(plants, "#78922d", [x, y, z], [x + lean, y + h, z], 0.016, 0.011, 4);
  const s = 0.07 + rand() * 0.04;
  ball(plants, col, x + lean, y + h, z, s, s * 0.9, s, 0, true);
  if (col == "#fffbe7")
    ball(
      plants,
      "#e5920e",
      x + lean,
      y + h + s * 0.7,
      z,
      0.03,
      0.015,
      0.03,
      0,
      true,
    );
}
// Flowers grow in a few loose drifts of one kind, with a stray or two beyond
// them, and never close to the stairs or the path. Own random stream, so the
// rest of the island does not move when this changes.
function wildflowers() {
  const rand = randomSequence(2024),
    kinds = ["#e6140b", "#fffbe7", "#efbc42", "#c9556d"];
  for (let d = 0; d < 9; d++) {
    const cx = -4 + rand() * 26,
      cz = -18 + rand() * 27,
      kind = kinds[d % kinds.length],
      n = 3 + Math.floor(rand() * 6);
    for (let i = 0; i < n; i++) {
      const a = rand() * tau,
        dist = Math.pow(rand(), 1.6) * 1.1,
        x = cx + cos(a) * dist,
        z = cz + sin(a) * dist;
      if (
        x < rim(z) + 0.5 ||
        step(x, z) ||
        path(x, z) < 1.6 ||
        Math.abs(run(x, z)) < 3.4 ||
        (x > 9.4 && x < 14.6 && z < -6.6 && z > -10.8)
      )
        continue;
      bloom(
        rand,
        x,
        height(x, z),
        z,
        rand() < 0.15 ? kinds[(d + 1) % 4] : kind,
      );
    }
  }
}
export function nature() {
  for (const [x, z, k] of [
    [-0.26, -6.64, 0.86],
    [7.96, 2.18, 0.81],
    [17.35, 5.15, 0.92],
    [15.9, -0.66, 0.93],
    [17, -9, 0.97],
    [2, -15, 1.3],
    [-3, -11, 1.05],
    [9, -14, 1.2],
    [19, -14, 1.3],
    [13, -19, 1.13],
    [14.72, 9.42, 1.02],
    [4.49, 6.32, 1.04],
    [7.6, 9.3, 1.4],
    [0.6, 11.4, 1.02],
    [8.32, 5.95, 1.06],
    [14.51, -1.87, 0.74],
    [16.3, -13.3, 1.4],
    [22, 7, 1.22],
    [29, 7, 1.35],
    [27, -18, 1.2],
    [5, -20, 1.2],
  ]) {
    const y = height(x, z);
    olive(x, y, z, k);
    shade(x, y, z, 1.5 * k, 0.96 * k);
    solid(x, z, 0.42 * k);

    // Keep the original island seed aligned for the cypresses, grass, rocks
    // and inhabitants. The old olive drew 37 trunk, 38 crown and 230 × 6
    // leaf samples. Each olive has its own random stream.
    for (let i = 0; i < 37 + 38 + 230 * 6; i++) r();
  }
  for (let [x, z, h] of [
    [-2.6, -9.2, 5],
    [-1.62, -9.4, 6.1],
    [0.4, -10.2, 4],
    [8.8, -12.3, 5.9],
    [9.6, -12.7, 4.5],
    [14, -14, 5.6],
    [18, -10, 4],
    [18.8, -11.4, 5.2],
    [19.7, -12, 3.7],
    [15.94, 1.02, 4.24],
  ])
    cypress(x, z, h);
  for (let i = 0; i < 46; i++) {
    let x = r(-5, 27),
      z = r(-29, -17);
    cypress(x, z, r(3, 8));
    ball(land, choose(rocks), x, top, z, 2, r(1, 4), 1.9, i);
  }
  for (let i = 0; i < 2800; i++) {
    let x = r(-6, 25),
      z = r(-21, 11),
      y = height(x, z);
    if (
      x < rim(z) + 0.07 ||
      step(x, z) ||
      path(x, z) < r(1.05, 2.05) ||
      (x > 9.4 && x < 14.6 && z < -6.6 && z > -10.8)
    )
      continue;
    if (i % 6 == 0) {
      let w = r(0.05, 0.23);
      ball(land, choose(rocks), x, y, z, w, w * 0.61, w * 0.8, i, true);
    } else if (i % 9 < 5) tuft(x, y, z, r(0.095, 0.32));
  }
  for (let i = 0; i < 160; i++) {
    let z = r(-5.7, 10),
      x = rim(z) - r(1.06, 2.26);
    if (Math.abs(side(x, z)) < 2 || x < -2.3) continue;
    tuft(x, 0, z, r(0.11, 0.43));
  }
  for (let i = 0; i < 280; i++) {
    let x = r(-4, 19),
      z = r(-16, 2);
    if (x < rim(z) + 0.45 || path(x, z) > 2 || step(x, z)) continue;
    const w = r(0.04, 0.19);
    ball(
      land,
      choose(["#ffe1a5", "#edb571", "#ffefbc"]),
      x,
      top,
      z,
      w,
      0.012,
      w * 0.6,
      i,
      true,
    );
  }
  // Beside the stairs only a few stray tufts, no neat rows.
  for (const dir of [-1, 1])
    for (let i = 0; i < 16; i++) {
      const a = r(-4.8, 5.2),
        b = r(2.1, 3.8) * dir,
        x = 2 + (a + b) * 0.707,
        z = -2 + (b - a) * 0.707;
      if (Math.abs(run(x, z)) < 1.48) continue;
      tuft(x, height(x, z), z, r(0.12, 0.34));
    }
  wildflowers();
}
export function pot(p: Node, x: number, y: number, z: number, s: number) {
  const g = group(p, x, y, z, r(-0.5, 0.5));
  g.scale.setScalar(s);
  ball(g, "#c35a2a", 0, 0.45, 0, 0.4, 0.53, 0.4);
  cyl(g, "#d97939", 0, 0.87, 0, 0.171, 0.24, 0.28);
  cyl(g, "#f49951", 0, 1, 0, 0.232, 0.21, 0.096);
  cyl(g, "#502622", 0, 1.051, 0, 0.17, 0.17, 0.01);
  cyl(g, "#7f3421", 0, 0.56, 0, 0.4, 0.395, 0.077);
  cyl(g, "#ffd68d", 0, 0.61, 0, 0.398, 0.4, 0.028);
  for (let d of [-1, 1]) {
    stick(g, "#af4520", [d * 0.14, 0.9, 0], [d * 0.413, 0.8, 0], 0.055);
    stick(g, "#af4520", [d * 0.413, 0.8, 0], [d * 0.35, 0.57, 0], 0.055);
  }
}
// The hut. The playable roof is clay tile. Issue #48 compares thatch: with
// ?roof=a|b|c (a preview only) the game shows one variant, and the roof study
// page passes a root per roof so each can be baked and shown on its own.
// Where the hut's smoke leaves: the clay chimney, or the ridge hole in thatch.
export const smokePoint = { x: 6.68, y: 5, z: -10.81 };
export function farm(study?: Record<"tile" | Roof, Node>) {
  const g = group(land, 4.68, top, -10.44, -0.124);
  const roofs: { at: Node; kind: Roof | null }[] = study
    ? (Object.entries(study) as ["tile" | Roof, Node][]).map(([k, root]) => ({
        at: group(root, 4.68, top, -10.44, -0.124),
        kind: k === "tile" ? null : k,
      }))
    : [{ at: g, kind: roofChoice() }];
  if (!study && roofs[0].kind)
    Object.assign(smokePoint, { x: 6.6, y: 5.05, z: -10.2 });
  // The tiles are always built, even when nobody sees them, so the seeded
  // random sequence, and every scene made after the hut, is unchanged.
  const tiled = roofs.find((x) => !x.kind)?.at ?? new T.Group();
  shade(4.7, top, -10.24, 5.5, 3.86, 0.52);
  box(g, "#ffe4ae", 0, 1.43, 0, 6.1, 2.86, 4.4);
  for (let s of [-1, 1]) {
    faces(g, "#ffde9e", [
      [3.05 * s, 2.8, -2.2],
      [3.05 * s, 2.8, 2.2],
      [3.05 * s, 4.16, 0],
    ]);
    for (let i = 0; i < 5; i++)
      box(g, choose(rocks), s * 2.99, 0.29 + 0.508 * i, 2.14, 0.36, 0.48, 0.32);
    for (let i = 0; i < 8; i++)
      box(g, choose(rocks), s * 3.06, 0.24, i * 0.55 - 1.94, 0.22, 0.49, 0.54);
    box(g, "#834625", 0, 2.79, 2.24 * s, 6.24, 0.21, 0.19);
    for (const { at, kind } of roofs) {
      if (!kind) continue;
      const thatched = group(at, 0, 4.18, 0);
      thatched.rotation.x = s * 0.499;
      thatch(thatched, kind, s);
    }
    const roof = group(tiled, 0, 4.18, 0);
    roof.rotation.x = s * 0.499;
    box(roof, "#9f3921", 0, -0.079, 1.53 * s, 6.94, 0.14, 3.16);
    for (let i = 0; i < 23; i++)
      for (let j = 0; j < 6; j++) {
        const x = i * 0.302 - 3.32,
          z = (j + 0.5) * 0.522 * s;
        const color = choose([
          "#db5422",
          "#be3817",
          "#f5692a",
          "#e84e19",
          "#d74718",
          "#ea5e26",
        ]);
        box(roof, color, x, 0.012, z, 0.298, 0.1, 0.538);
        stick(
          roof,
          choose(["#ff873a", "#f77931", "#e55522"]),
          [x + 0.14, 0.064, z - 0.273 * s],
          [x + 0.14, 0.079, z + 0.28 * s],
          0.064,
          0.089,
        );
      }
  }
  for (let i = 0; i < 12; i++) {
    box(g, choose(rocks), i * 0.51 - 2.79, 0.19, 2.21, 0.5, 0.38, 0.24);
    stick(
      tiled,
      "#ec6123",
      [i * 0.58 - 3.5, 4.27, 0],
      [i * 0.58 - 2.91, 4.27, 0],
      0.16,
      0.175,
    );
  }
  for (const { at, kind } of roofs) if (kind) ridgeSpars(at, kind);
  box(g, "#82442a", -1, 0.99, 2.28, 1.54, 2.27, 0.17);
  box(g, "#381f1e", -1, 0.97, 2.38, 1.21, 1.94, 0.04);
  for (let i = 0; i < 5; i++)
    box(g, "#9b522a", -1.52 + i * 0.095, 0.96, 2.43, 0.088, 1.9, 0.06);
  box(g, "#76381f", -1, 2.07, 2.37, 1.85, 0.21, 0.25);
  box(g, "#f5ce95", -1, 0.093, 2.52, 1.7, 0.19, 0.72);
  box(g, "#42292a", 1.35, 1.49, 2.23, 1.18, 1.17, 0.16);
  for (let s of [-1, 1]) {
    box(g, "#367573", 1.35 + s * 0.83, 1.5, 2.33, 0.52, 1.17, 0.12);
    for (let i of [-1, 1])
      box(
        g,
        "#194c50",
        1.35 + s * 0.83,
        1.5 + 0.38 * i,
        2.41,
        0.5,
        0.078,
        0.061,
      );
  }
  box(g, "#8e542b", 1.35, 0.91, 2.37, 1.42, 0.13, 0.43);
  for (const { at, kind } of roofs) {
    if (!kind) {
      box(at, "#ffdfb2", 1.94, 4.01, -0.63, 0.71, 1.74, 0.76);
      box(at, "#c35025", 1.94, 4.93, -0.63, 0.88, 0.19, 0.91);
    } else {
      // Thatch has no stone chimney. Smoke leaves by a timber-framed hole in
      // the ridge, as it did in a hut of this age.
      box(at, "#4a2a18", 1.94, 4.78, 0, 0.96, 0.4, 0.96);
      box(at, "#1a100c", 1.94, 4.99, 0, 0.6, 0.04, 0.6);
    }
  }
  for (const x of [-2.52, 0.17]) {
    stick(g, "#734222", [x, 0, 3.59], [x, 2.62, 3.59], 0.112, 0.098);
    box(g, "#8c512c", x, 2.47, 3, 0.18, 0.17, 2);
  }
  for (let j = 0; j < 5; j++)
    box(g, "#804223", -1.19, 2.59, 2.5 + j * 0.32, 3.3, 0.12, 0.165);
  for (let i = 0; i < 48; i++) {
    let x = r(-2.93, 0.48),
      z = r(2.61, 3.97);
    ball(g, choose(greens), x, r(2.58, 2.81), z, 0.355, 0.186, 0.266, i, true);
    if (i % 4 == 0) ball(g, "#583462", x, 2.39, z, 0.096, 0.21, 0.12);
  }
  pot(g, -2.06, 0, 2.99, 1.06);
  pot(g, -2.69, 0, 3.18, 0.65);
  pot(g, 2.38, 0, 2.83, 0.98);
  for (let i = 0; i < 9; i++)
    ball(
      g,
      choose(greens),
      2.4 + r(-0.29, 0.29),
      1.1,
      2.8 + r(-0.2, 0.2),
      0.12,
      0.4,
      0.1,
      i,
      true,
    ).rotation.z = r(-1, 1);
  // pasture
  box(land, "#ba8040", 12, top + 0.015, -8.57, 4.97, 0.045, 3.72);
  function fence(x: number, z: number, angle: number, n: number) {
    let f = group(land, x, top, z, angle);
    for (let i = 0; i <= n; i++) {
      let h = r(0.98, 1.25);
      box(
        f,
        choose(bark),
        i * 1.24,
        h * 0.5,
        0,
        0.17,
        h,
        0.172,
        r(-0.13, 0.13),
      );
      cyl(f, "#e6a66a", i * 1.24, h + 0.012, 0, 0.112, 0.112, 0.025, 5);
      for (let j of [0.36, 0.82]) {
        if (i < n)
          box(
            f,
            "#ac6332",
            i * 1.24 + 0.62,
            j,
            0.04,
            1.29,
            0.115,
            0.095,
          ).rotation.z = r(-0.05, 0.05);
        cyl(f, "#efb563", i * 1.24, j, 0, 0.136, 0.136, 0.064);
      }
    }
  }
  for (let z of [-10.43, -6.71]) fence(9.52, z, 0, 4);
  for (let x of [9.52, 14.48]) fence(x, -6.71, PI / 2, 3);
  for (let i = 0; i < 140; i++)
    box(
      land,
      "#e5ae42",
      r(9.65, 14.34),
      top + 0.045,
      r(-10.3, -6.8),
      0.18,
      0.012,
      0.022,
      i,
    );
  for (let j = 0; j < 40; j++)
    for (let k = 0; k < 3; k++) {
      const x = -5 + j * 0.81,
        z = -16.95 + 0.5 * sin(x * 0.66);
      box(
        land,
        choose(rocks),
        x + k * 0.18,
        top + 0.22 + 0.38 * k,
        z,
        0.795,
        0.378,
        0.61,
        r(-0.08, 0.08),
      );
    }
}
export function skiff() {
  // Beached with one end afloat
  const x = -4.98,
    z = 0.22,
    a = -1.03;
  const p = group(land, x, 0, z, a);
  for (let j = -1.65; j <= 1.8; j += 0.55)
    solid(x + j * sin(a), z + j * cos(a), 0.69);
  shade(x, 0, z, 3, 1.09, 0.52).rotation.order = "YXZ";
  for (let i = 0; i < 10; i++) {
    const slice = (j: number, k: number, s: number): Point => {
      let u = j / 5 - 1;
      return [
        s * (0.85 - 0.125 * (3 - k)) * (1 - 0.93 * u * u),
        0.024 + 0.16 * k + 0.44 * u * u,
        u * 2.21,
      ];
    };
    for (let s of [-1, 1]) {
      for (let k = 0; k < 3; k++) {
        let A = slice(i, k, s),
          B = slice(i + 1, k, s),
          C = slice(i, k + 1, s),
          D = slice(i + 1, k + 1, s);
        faces(p, ["#773b21", "#a14d24", "#b84424"][k], [A, B, C, C, B, D]);
        stick(p, k == 2 ? "#ffc475" : "#69331b", C, D, k == 2 ? 0.068 : 0.024);
      }
    }
    let A = slice(i, 0, -1),
      B = slice(i, 0, 1),
      C = slice(i + 1, 0, -1),
      D = slice(i + 1, 0, 1);
    faces(p, "#af6c3c", [A, B, C, C, B, D]);
  }
  for (let s of [-1, 1]) {
    stick(p, "#72301c", [0, 0.39, s * 2.1], [0, 1.31, s * 2.38], 0.126, 0.072);
    box(p, "#e89951", 0, 0.43, s * 1, 1.16, 0.09, 0.29);
    stick(p, "#f4d396", [0, 1.22, s * 2.34], [0, 3.27, -0.36], 0.014);
  }
  stick(p, "#7b3a1e", [0, 0.05, -0.36], [0, 3.45, -0.36], 0.078, 0.051);
  stick(p, "#7c401c", [0, 2.29, -1.83], [0, 2.8, 1.11], 0.054);
  for (let j = 0; j < 3; j++) {
    let z = -1.76 + j * 0.91,
      y = 2.22 + j * 0.15;
    stick(p, "#fff0c6", [0, y, z], [0.016, y - 0.13, z + 0.455], 0.106, 0.169);
    stick(
      p,
      "#fff1ce",
      [0.016, y - 0.13, z + 0.455],
      [0, y + 0.15, z + 0.91],
      0.169,
      0.106,
    );
    cyl(p, "#ad6937", 0, y, z, 0.14, 0.146, 0.08).rotation.x = PI / 2;
  }
  faces(p, "#d63619", [
    [0, 3.4, -0.36],
    [0, 3.27, -1.25],
    [0, 3.07, -0.36],
  ]);
  stick(p, "#e09d55", [-0.5, 0.54, -1.36], [0.68, 0.68, 1.68], 0.044);
  pot(land, -2.75, 0, 2.01, 0.79);
  solid(-2.75, 2.01, 0.24);
  shade(-2.75, 0, 2.01, 0.5);
}

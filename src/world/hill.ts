import * as T from "three";
import { scene, clamp, randomSequence, sin } from "./art";
import { rocks, water } from "./island";

// The ground of the hilly Ithaca concept: one island that climbs from the bay
// to the palace ridge. A study only. The playable island is in island.ts.
type Stop = { x: number; z: number; y: number };
export const bay: Stop = { x: 4, z: 8, y: 0.05 },
  farmstead: Stop = { x: 30, z: -4, y: 4 },
  spring: Stop = { x: 43, z: -24, y: 9 },
  town: Stop = { x: 11, z: -40, y: 15 },
  palace: Stop = { x: 22, z: -76, y: 24 };

const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const curve = (corners: [number, number, number][]) =>
  new T.CatmullRomCurve3(
    corners.map(([x, y, z]) => new T.Vector3(x, y, z)),
    false,
    "centripetal",
  );
// The long road from the bay to the palace gate, and the short steep stair.
export const road = curve([
  [4, 0.05, 8],
  [13, 0.6, 9.5],
  [20, 2.6, 5],
  [25, 4, 0.6],
  [35, 4, 0.4],
  [44, 5.4, -4],
  [49, 7.2, -12],
  [46, 8.8, -19],
  [41, 9, -22.4],
  [34, 10.6, -27],
  [27, 13.4, -32],
  [20, 15, -36],
  [8, 15, -37.4],
  [-4, 15.2, -40],
  [-10, 17.4, -47],
  [-9, 19.8, -55],
  [-1, 22, -60.5],
  [10, 24, -62],
  [20.5, 24, -62],
  [20.5, 24, -70.5],
]);
export const stair = curve([
  [24.5, 15, -39],
  [27, 15.6, -45],
  [28, 19.5, -52],
  [26.5, 23.4, -59],
  [24, 24, -62],
]);
const samples = [road, stair].map((c) =>
  c.getSpacedPoints(Math.round(c.getLength() * 2)),
);
export function nearest(x: number, z: number) {
  let distance = Infinity,
    y = 0;
  samples.forEach((points, i) => {
    for (const p of points) {
      const d = Math.hypot(p.x - x, p.z - z) + i * 0.55;
      if (d < distance) [distance, y] = [d, p.y];
    }
  });
  return { distance, y };
}

// Level ground cut into the slope: farm, spring, two rows of town, palace.
const pads = [
  { ...farmstead, w: 10, d: 7 },
  { ...spring, w: 5, d: 4.2 },
  { ...town, w: 17, d: 7.5 },
  { x: 10, z: -53, y: 19, w: 12.5, d: 3.6 },
  { x: 23, z: -83, y: 24, w: 15, d: 20 },
];
// Distance inland. Below zero is sea. The shader below repeats it.
const wobble = (x: number, z: number) =>
  1.3 * sin(0.23 * x + 1) + 1.1 * sin(0.29 * z);
const edge = (x: number, z: number) =>
  40 *
    (1 -
      Math.pow(
        Math.pow(Math.abs(x - 16) / 40, 2.6) +
          Math.pow(Math.abs(z + 50) / 70, 2.6),
        1 / 2.6,
      )) +
  wobble(x, z);
const inBay = (x: number, z: number) => Math.hypot(x + 12, z - 16) - 14;
export const shore = (x: number, z: number) =>
  Math.min(edge(x, z), inBay(x, z));

const slope: [number, number][] = [
  [20, 0.8],
  [8, 2],
  [0, 4],
  [-22, 8.6],
  [-36, 14.4],
  [-48, 18],
  [-62, 23.4],
  [-104, 26],
];
function climb(z: number) {
  for (let i = 1; i < slope.length; i++) {
    const [a, u] = slope[i - 1],
      [b, v] = slope[i];
    if (z >= b) return mix(u, v, clamp((a - z) / (a - b)));
  }
  return 26;
}
export function ground(x: number, z: number) {
  let h =
    climb(z) + 1.1 * sin(x * 0.13 + z * 0.09) + 0.7 * sin(x * 0.31 - z * 0.21);
  h *= Math.min(smooth(0.6, 8, edge(x, z)), smooth(4.5, 13, inBay(x, z)));
  // Terraces, stepped like the cliffs of the playable island.
  const step = 1.7,
    level = Math.floor(h / step);
  h = (level + smooth(0.6, 0.98, h / step - level)) * step;
  for (const p of pads) {
    const away = Math.hypot(
      Math.max(0, Math.abs(x - p.x) - p.w),
      Math.max(0, Math.abs(z - p.z) - p.d),
    );
    h = mix(p.y, h, smooth(0.3, 2.6, away));
  }
  const way = nearest(x, z);
  return mix(way.y, h, smooth(1.7, 4, way.distance));
}

export function hillside() {
  seaAround(
    `min(40.*(1.-pow(pow(abs(p.x-16.)/40.,2.6)+pow(abs(p.y+50.)/70.,2.6),1./2.6))
      +1.3*sin(.23*p.x+1.)+1.1*sin(.29*p.y),length(p-vec2(-12.,16.))-14.)`,
    -50,
  );
  carve({
    x: -28,
    z: -124,
    wide: 89.6,
    deep: 147.2,
    ground,
    fromPath: (x, z) => nearest(x, z).distance,
  });
}

/** The game's own sea, with another coastline. `land` is GLSL for the distance
 * inland of the spot p, and is negative at sea. */
export function seaAround(land: string, z: number) {
  water();
  const sea = scene.children.find((o) => o.name === "sea") as T.Mesh;
  for (const m of scene.children.filter(
    (o) => o instanceof T.Mesh && o.geometry === sea.geometry,
  )) {
    m.scale.set(6, 6, 1);
    m.position.z = z;
  }
  const mat = sea.material as T.ShaderMaterial;
  mat.fragmentShader = mat.fragmentShader.replace(
    /float d=[^;]+;/,
    `float d=-(${land});`,
  );
}

/** One facet as four, still lying flat. */
function quarters([a, b, c]: T.Vector3[]) {
  const [x, y, z] = [
    [a, b],
    [b, c],
    [c, a],
  ].map(([u, v]) => u.clone().lerp(v, 0.5));
  return [
    [a, x, z],
    [x, b, y],
    [z, y, c],
    [x, y, z],
  ];
}

/** Facets of earth and limestone over any height function. */
export function carve(area: {
  x: number;
  z: number;
  wide: number;
  deep: number;
  ground: (x: number, z: number) => number;
  fromPath: (x: number, z: number) => number;
  /** Left open, for water to show through. */
  hole?: (x: number, z: number) => boolean;
  /** Other colours for the path, the dry grass, the green and the rock. */
  tones?: { path: string; dry: string; green: string; rock: string[] };
  /** Smaller facets, a path with a clear edge, and grass lit as if it lay
   * flat, so the ground is quiet and only the rock is broken. */
  calm?: boolean;
}) {
  const { ground, fromPath, x: x0, z: z0 } = area;
  const rand = randomSequence(1312),
    size = area.calm ? 0.5 : 0.8,
    nx = Math.round(area.wide / size),
    nz = Math.round(area.deep / size);
  const heights: number[][] = [];
  for (let j = 0; j <= nz; j++)
    heights.push(
      Array.from({ length: nx + 1 }, (_, i) =>
        ground(x0 + i * size, z0 + j * size),
      ),
    );
  const position: number[] = [],
    facing: number[] = [],
    colour: number[] = [];
  const tones = area.tones ?? {
    path: "#ffda99",
    dry: "#d2ad44",
    green: "#a8a83f",
    rock: rocks,
  };
  const pale = new T.Color(tones.path),
    gold = new T.Color(tones.dry),
    green = new T.Color(tones.green),
    c = new T.Color(),
    a = new T.Vector3(),
    b = new T.Vector3(),
    d = new T.Vector3(),
    up = new T.Vector3(0, 1, 0),
    normal = new T.Vector3();
  // Nudge each corner off the grid so the facets fall like broken stone.
  const nudge = heights.map((row) =>
    row.map(() => [rand(-0.3, 0.3) * size, rand(-0.3, 0.3) * size]),
  );
  const at = (i: number, j: number) => {
    const [u, v] = nudge[j][i];
    return new T.Vector3(x0 + i * size + u, heights[j][i], z0 + j * size + v);
  };
  for (let j = 0; j < nz; j++)
    for (let i = 0; i < nx; i++) {
      const p = at(i, j),
        q = at(i, j + 1),
        s = at(i + 1, j),
        t = at(i + 1, j + 1);
      // Sand and shallows belong to the sea's shader.
      if (Math.max(p.y, q.y, s.y, t.y) < 0.06) continue;
      if (area.hole?.((p.x + t.x) / 2, (p.z + t.z) / 2)) continue;
      const corner = area.calm ? 0 : fromPath(p.x, p.z);
      const halves = [
        [p, q, s],
        [s, q, t],
      ];
      // Along the edge of a path the facets are finer, so it bends, not steps.
      const beside = area.calm ? fromPath((p.x + t.x) / 2, (p.z + t.z) / 2) : 0;
      const pieces =
        beside > 0.7 && beside < 2.1
          ? halves.flatMap(quarters).flatMap(quarters)
          : halves;
      for (const tri of pieces) {
        [a, b, d].forEach((v, k) => v.copy(tri[k]));
        // Each small facet is judged by its own middle, so the edge runs true.
        const way = area.calm
          ? fromPath((a.x + b.x + d.x) / 3, (a.z + b.z + d.z) / 3)
          : corner;
        normal.copy(b).sub(a).cross(d.clone().sub(a)).normalize();
        if (normal.y < 0.74)
          c.set(tones.rock[Math.floor(rand(0, tones.rock.length))]);
        else if (area.calm)
          c.copy(pale)
            .lerp(
              gold,
              // Grass thins out into the sand.
              clamp((way - 1.2 + rand(-0.12, 0.12)) * 2) *
                clamp((a.y - 0.05) * 1.6),
            )
            .lerp(
              green,
              clamp((way - 2.4) * 0.35) *
                clamp((a.y - 0.4) * 1.6) *
                clamp(0.45 + 0.5 * sin(p.x * 0.19 + 2 * sin(p.z * 0.11))),
            );
        else
          c.copy(pale)
            .lerp(gold, clamp((way - 1.5 + rand(-0.5, 0.5)) * 0.4))
            .lerp(
              green,
              clamp((way - 3) * 0.2) *
                clamp(0.35 + 0.5 * sin(p.x * 0.19 + 2 * sin(p.z * 0.11))),
            );
        c.multiplyScalar(area.calm ? rand(0.965, 1.02) : rand(0.94, 1.035));
        if (area.calm && normal.y >= 0.74) normal.lerp(up, 0.75).normalize();
        for (const v of tri) {
          position.push(v.x, v.y, v.z);
          colour.push(c.r, c.g, c.b);
          facing.push(normal.x, normal.y, normal.z);
        }
      }
    }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  geometry.setAttribute("color", new T.Float32BufferAttribute(colour, 3));
  geometry.setAttribute("normal", new T.Float32BufferAttribute(facing, 3));
  const mesh = new T.Mesh(
    geometry,
    new T.MeshStandardMaterial({
      vertexColors: true,
      flatShading: !area.calm,
      roughness: 1,
      side: T.DoubleSide,
    }),
  );
  mesh.castShadow = mesh.receiveShadow = true;
  scene.add(mesh);
}

import { csv } from "./scan.mjs";
const groups = {
  "maid melantho pourer": [
    "maid",
    "A common figure has a separate head, arms and dress. The court and fireside add the same wine-coloured cloth to the pourer.",
  ],
  "nurse green": [
    "nurse",
    "A shared figure uses white hair for age. The evening scene changes two cloth colours with dressed().",
  ],
  "hand child lad": [
    "hand",
    "The hat and limbs belong to one body. The farm and gate change costume or size after construction.",
  ],
  "guest kinder": ["guest", "The suitors share a figure. The kinder guest gets a blue tunic in the court."],
  "pot pitcher jug jar": [
    "pot",
    "A faceted body, five cylinder calls for the neck, mouth and bands, and two angled segments per handle. A single scale controls all of them.",
  ],
  town: [
    "house",
    "A plaster block supports two gables, paired reed slopes and a ridge. The index swaps the door side.",
  ],
  cove: [
    "hut",
    "The gables and reeds use the same proportions as the town house. A bench, floats and net make the waterfront legible.",
  ],
  "farm roofc roofa roofb rooftile": [
    "farm",
    "The farm builder accepts a separate group for each roof study. Tied reeds are the game default.",
  ],
  tree: [
    "silverOlive",
    "Separate wood and foliage groups use a position-dependent random sequence. The fork, bark, and sprays are procedural.",
  ],
  olive: [
    "olive",
    "Branch points, trunk rings and a seeded palette assemble the tree. Leaves and wood occupy separate rendering layers.",
  ],
  "goat0 goat1 goat2": [
    "goat",
    "The herd uses a single body with indexed coat colours, individual legs and a red collar.",
  ],
  "dog0 dog1 dog2 dog3": [
    "dog",
    "Each pack index selects its own coat, markings and size. Head, ears, legs and tail can move separately.",
  ],
  argos: [
    "oldHound",
    "The resting body has separate neck, eye, ear and tail groups. A scene update animates recognition.",
  ],
  cup: [
    "cup",
    "Four cylinders form the base, bowl, rim and opening. Two short segments form each loop handle.",
  ],
  rosette: ["rosette", "Five discs and twelve rounded petals are assembled before the floor is baked."],
  sun: ["", "Four discs and twelve rectangular rays are built inline in the prototype."],
  "broad narrow": [
    "stair",
    "The stair helper derives the step count from the rise and varies tread width. The narrow route also varies its centre line.",
  ],
  "gate room store": [
    "house",
    "The prototype builds stone courses, exposed roof poles and flat reed roofs. An optional opening frames the window.",
  ],
  goddess: ["athena", "Robe, head and owl each form their own geometry group."],
  "pig0 pig1": ["pigs", "The first pig in the group has a paler body with darker spots."],
  gifts: [
    "offering",
    "The chest contains woven goods, gold cups and bronze. The tripod has a separate packed pose.",
  ],
};
export function attach(S, meta, items) {
  let rows = [
    [
      "ID",
      "Study",
      "Source scope",
      "Family",
      "Type",
      "Source",
      "Width",
      "Height",
      "Depth",
      "Triangles",
      "Meshes",
      "Vertex colours",
      "Observation",
      "Selected references",
    ],
  ];
  meta.map = {};
  for (let x of Object.values(items)) {
    let [family, how] = Object.entries(groups).find(([ids]) => ids.split(" ").includes(x.id))?.[1] || [
      "",
      "",
    ];
    const role = x.kind === "Characters" && x.id !== "goddess" ? family || x.id : null;
    const path = "src/" + x.source + ".ts",
      file = x.demo ? "demo/" + path : path;
    let fn = role ? "human" : family;
    let origin = role ? "src/people/actors.ts" : family === "pot" ? "src/world/scenery.ts" : file;
    let m = S.methods
      .filter(
        (b) =>
          b.file === origin &&
          b.name !== "(module)" &&
          (fn ? fn === b.name : b.start <= x.line && b.end >= x.line),
      )
      .sort((a, b) => a.end - a.start - (b.end - b.start))[0];
    if (!how && role)
      how =
        "The human builder selects tunic, hair, headwear and proportions by role. Its head, torso and limbs move independently.";
    let refs = S.calls
      .filter((c) => c.file.startsWith("src/climb/") || c.file.startsWith("demo/src/walk/"))
      .filter((c) =>
        role
          ? ["mk", "human", "worker", "stop"].includes(c.name) && c.code.includes('"' + role + '"')
          : m &&
            c.name === m.name &&
            (c.module === origin ||
              c.module === origin.replace("demo/", "") ||
              (m.name === "farm" && c.module.endsWith("/world/scenery.ts"))),
      );
    let links = refs.map((c) => [c.file, c.line]);
    if (x.id === "court")
      links = refs.filter((c) => c.file === "src/climb/court.ts").map((c) => [c.file, c.line]);
    if (x.id === "rosette")
      links = S.calls
        .filter((c) => c.file === "src/story/court.ts" && c.name === "rosette")
        .map((c) => [c.file, c.line]);
    if (x.id === "cove")
      links = [
        ["src/climb/cove.ts", S.calls.find((c) => c.file === "src/climb/cove.ts" && c.name === "hut").line],
      ];
    meta.map[x.id] = {
      how,
      fn: m?.name || "inline",
      at: m ? [origin, m.start] : null,
      ops: m?.ops || {},
      links,
    };
    const link =
      "https://github.com/petroslafaz/odysseygame/blob/" +
      (x.demo ? S.demo : S.main) +
      "/" +
      path +
      "#L" +
      x.line;
    rows.push([
      x.id,
      x.name,
      x.demo ? "Prototype" : "Main",
      x.kind,
      x.part,
      link,
      ...x.size.map((n) => n.toFixed(3)),
      x.tris,
      x.meshes,
      x.palette.join(" "),
      x.note,
      links.map((z) => z.join(":")).join(" | "),
    ]);
  }
  csv("studies", rows);
}

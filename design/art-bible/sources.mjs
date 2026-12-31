import fs from "node:fs";
import { git } from "./scan.mjs";
// The optional walk never moves. Line ranges here apply ONLY to its pinned version.
function prototype(meta) {
  const src = (p) => git("show", meta.demo + ":src/" + p + ".ts").split("\n");
  const w = src("walk/walk"),
    y = src("world/yard");
  const section = (a, b = a) => w.slice(a - 1, b).join("\n");
  const pieces = {
    gate: [77, 80],
    room: [117],
    spring: [96, 104],
    narrow: [109],
    broad: [125, 127],
    blocked: [121, 124],
    mill: [135],
    store: [138, 140],
    oven: [141],
    sun: [143, 144],
    altar: [145],
    feast: [151, 152],
    hall: [147, 156],
    palace: [69, 159],
    jar: [136],
  };
  const extracted =
    section(10, 68) +
    "\n" +
    Object.entries(pieces)
      .map(([k, [a, b]]) => "export function " + k + "(){\n" + section(a, b) + "\n}")
      .join("\n");
  const cow =
    y.slice(21, 29).join("\n") +
    "\n" +
    y
      .slice(
        y.findIndex((x) => x.startsWith("export function cow")),
        y.findIndex((x) => x.startsWith("function heifer")),
      )
      .join("\n");
  meta.pieces = pieces;
  meta.cow = y.findIndex((x) => x.startsWith("export function cow")) + 1;
  return (
    section(1, 9)
      .replace(/^import \{ cow .*$/m, "")
      .replaceAll('"../', '"./src/') +
    "\n" +
    cow +
    "\n" +
    extracted
  );
}

// Expose details built inside scenes in memory. Fail if a boundary moves out of recognition.
const read = (p) => fs.readFileSync("src/" + p + ".ts", "utf8");
function between(text, from, to) {
  const start = text.indexOf(from),
    end = text.indexOf(to, start + from.length);
  if (start < 0 || end < 0) throw Error("Check the art study between " + from + " and " + to);
  return text.slice(start, end);
}
function number(text, re) {
  const value = Number(text.match(re)?.[1]);
  if (!Number.isFinite(value)) throw Error("Missing scale for " + re);
  return value;
}
export function adapters(meta, S) {
  const fire = read("climb/fireside"),
    court = read("climb/court"),
    hall = read("story/court"),
    town = read("climb/town");
  meta.child = number(town, /child\.root\.scale\.multiplyScalar\(([\d.]+)\)/);
  meta.jug = number(court, /pot\(jug, 0, 0, 0, ([\d.]+)\)/);
  meta.pitcher = number(court, /pot\(pitcher, 0, 0, 0, ([\d.]+)\)/);
  meta.lines = {};
  for (const [id, text, start] of [
    ["melantho", fire, "melantho = human("],
    ["green", fire, "nurse = human("],
    ["child", town, "child.root.scale."],
    ["jug", court, "pot(jug,"],
    ["pitcher", court, "pot(pitcher,"],
    ["stool", court, "const stool = group("],
    ["chair", court, "const chair = group("],
  ]) {
    if (!text.includes(start)) throw Error("Check study " + id);
    meta.lines[id] = text.slice(0, text.indexOf(start)).split("\n").length;
  }
  meta.functions = Object.fromEntries(
    S.methods
      .filter((m) => m.file.startsWith("src/"))
      .map((m) => [m.file.slice(4, -3) + "/" + m.name, m.start]),
  );
  const extra =
    (meta.demo
      ? prototype(meta)
      : 'import {group,bake} from "./src/world/art";import {pot} from "./src/world/scenery";export function cow(){}') +
    "\nexport function variant(human,dressed){" +
    between(fire, 'const queen = human("queen")', "for (const who of [queen") +
    ";return {nurse,melantho}}";
  const scenes =
    between(hall, "import * as T", "const lamps = [")
      .replace('import { guarded, stations, type Palace } from "./palace";', "")
      .replaceAll('"../', '"./src/') +
    "\nreturn env}\nexport function sunStudy(){let env=new T.Group();" +
    between(hall, "function rosette(", "rosette(33.4,") +
    between(hall, "rosette(32.9,", ";") +
    ";bake(env);return env}\nexport function chairs(){" +
    between(court, "const wood =", ";") +
    ";" +
    between(court, "const stool = group(scene);", "chair.position.set(") +
    "\nreturn {chair,stool}}";
  return {
    name: "study",
    resolveId(id) {
      if (id === "study:court") return process.cwd() + "/study-court.ts";
      if (id === "study:pieces") return process.cwd() + "/pieces.ts";
    },
    load(id) {
      // Vite turns a sound into text for the game. Nothing is heard here.
      if (id.endsWith(".mp3?inline")) return { code: 'export default ""', moduleType: "js" };
      if (id.endsWith("/study-court.ts")) return scenes;
      if (id.endsWith("/pieces.ts")) return extra;
      if (id.endsWith("/climb/farmday.ts"))
        return (
          'import * as T from "three";\n' +
          between(read("climb/farmday"), "export function step(", "export function lay(")
        );
      if (id.endsWith("/world/square.ts"))
        return fs
          .readFileSync(id, "utf8")
          .replace('import { watched, type Village } from "../story/village";', "");
      if (id.endsWith("/climb/cove.ts")) return fs.readFileSync(id, "utf8") + "\n export {hut as studyHut}";
    },
  };
}

import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { parsers } from "prettier/plugins/typescript";
import path from "node:path";
// The walk is a separate, optional source study. Never follow a moving feature branch.
export const palaceRevision = "f7fa8760029b5c8b6721699754d83cfab8c879fe";
export const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trimEnd();
export const output = "dist/art-bible";
export function scan(includePalace) {
  const main = git("rev-parse", "HEAD"),
    demo = includePalace ? palaceRevision : null;
  if (git("status", "--porcelain", "--", "src"))
    throw Error(
      "Commit source changes before building the catalogue so its links identify the right revision.",
    );
  const files = git("ls-files", "src")
    .split("\n")
    .filter((f) => f.endsWith(".ts"));
  const prim = new Set(
    "box ball stick cyl faces group bake shade Mesh InstancedMesh Points Sprite Shape Line".split(" "),
  );
  const methods = [],
    calls = [],
    colors = {},
    modules = {},
    edits = [];
  for (const key of [...files, ...(demo ? ["demo/src/walk/walk.ts", "demo/src/world/yard.ts"] : [])]) {
    const file = key.replace(/^demo\//, "");
    const code = key !== file ? git("show", demo + ":" + file) : fs.readFileSync(file, "utf8");
    const ast = parsers.typescript.parse(code);
    const deps = (modules[key] = []),
      at = (n) => n.loc.start.line,
      str = (n) => code.slice(...n.range);
    const names = Object.create(null);
    for (let n of ast.body)
      if (n.type === "ImportDeclaration" && n.importKind !== "type" && n.source.value.startsWith(".")) {
        const p = path.posix.join(path.posix.dirname(file), n.source.value.replace(/\.ts$/, "")) + ".ts";
        deps.push(p);
        for (let s of n.specifiers) names[s.local.name] = [p, s.imported?.name || "*"];
      }
    const root = { name: "(module)", file: key, start: 1, end: code.split("\n").length, ops: {} };
    methods.push(root);
    function visit(n, own = root, par) {
      if (!n?.type) return;
      if (["FunctionDeclaration", "ArrowFunctionExpression", "FunctionExpression"].includes(n.type)) {
        let name = n.id?.name || par?.id?.name || par?.key?.name;
        if (name) {
          own = { name, file: key, start: at(n), end: n.loc.end.line, ops: {} };
          methods.push(own);
        }
      }
      if (n.type === "Literal" && typeof n.value === "string" && /^#[a-f0-9]{6}$/i.test(n.value))
        (colors[n.value.toLowerCase()] ??= []).push([key, at(n)]);
      if (["CallExpression", "NewExpression"].includes(n.type)) {
        let local = n.callee.name || n.callee.property?.name,
          [module, name] = names[local] || [key, local];
        if (prim.has(name)) own.ops[name] = (own.ops[name] || 0) + 1;
        if (name)
          calls.push({
            file: key,
            line: at(n),
            name,
            module,
            owner: own.name,
            code: str(n).replace(/\s+/g, " ").slice(0, 120),
          });
        if (name === "dressed") edits.push([key, at(n), ...n.arguments.map((a) => a.value || a.name)]);
      }
      for (const v of Object.values(n))
        if (Array.isArray(v)) v.forEach((x) => visit(x, own, n));
        else if (v?.type) visit(v, own, n);
    }
    visit(ast);
  }
  const graph = new Set();
  function follow(f) {
    if (graph.has(f) || !modules[f]) return;
    graph.add(f);
    modules[f].forEach(follow);
  }
  follow("src/climb/main.ts");
  const scope = (f) => (f.startsWith("demo/") ? "Prototype" : graph.has(f) ? "Main graph" : "Other source");
  const builders = methods
    .filter((m) => Object.keys(m.ops).length)
    .map((m) => ({
      ...m,
      scope: scope(m.file),
      uses: calls.filter((c) => c.name === m.name && c.module === m.file).map((c) => [c.file, c.line]),
    }));
  let list = [
    [
      "Scope",
      "Module",
      "Function",
      "Start",
      "End",
      "Direct calls in source",
      "Named call sites",
      "Source URL",
    ],
    ...builders.map((m) => [
      m.scope,
      m.file,
      m.name,
      m.start,
      m.end,
      Object.entries(m.ops)
        .map(([k, v]) => k + " × " + v)
        .join(" / "),
      m.uses.map((u) => u.join(":")).join(" | "),
      "https://github.com/petroslafaz/odysseygame/blob/" +
        (m.file.startsWith("demo/") ? demo : main) +
        "/" +
        m.file.replace("demo/", "") +
        "#L" +
        m.start,
    ]),
  ];
  csv("inventory", list);
  csv("colours", [
    ["Hex", "File", "Line", "Scope"],
    ...Object.entries(colors).flatMap(([c, sites]) => sites.map(([f, i]) => [c, f, i, scope(f)])),
  ]);
  csv("calls", [
    ["File", "Line", "Scope", "Owner", "Module", "Name", "Excerpt"],
    ...calls
      .filter(
        (c) =>
          builders.some((b) => b.file === c.module && b.name === c.name) ||
          ["human", "dressed", "mk", "pot"].includes(c.name),
      )
      .map((c) => [c.file, c.line, scope(c.file), c.owner, c.module, c.name, c.code]),
  ]);
  const data = { main, demo, files: files.length, graph: graph.size, builders, edits, modules, colors };
  fs.writeFileSync(output + "/evidence.json", JSON.stringify(data, null, 2));
  return { ...data, methods, calls };
}
export const csv = (name, rows) =>
  fs.writeFileSync(
    output + "/" + name + ".csv",
    "\uFEFF" +
      rows.map((row) => row.map((v) => '"' + String(v).replaceAll('"', '""') + '"').join(",")).join("\r\n"),
  );

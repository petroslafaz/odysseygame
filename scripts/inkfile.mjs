import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { Compiler, CompilerOptions } from "inkjs/full";

/** Compile an .ink file, following INCLUDE lines relative to it. Returns the story JSON. */
export function compileFile(path, { allowWarnings = false } = {}) {
  const dir = dirname(resolve(path));
  const handler = {
    ResolveInkFilename: (name) => resolve(dir, name),
    LoadInkFileContents: (file) => readFileSync(file, "utf8"),
  };
  const compiler = new Compiler(
    readFileSync(path, "utf8"),
    new CompilerOptions(path, [], false, null, handler),
  );
  let story;
  try {
    story = compiler.Compile();
  } finally {
    for (const message of [...compiler.errors, ...compiler.warnings])
      console.error(message);
  }
  if (compiler.errors.length || (!allowWarnings && compiler.warnings.length))
    throw Error("Check Ink errors and warnings in " + path);
  return story.ToJson();
}

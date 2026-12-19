// Builds the story-only files into site/story/:
//   Ithaca-single.ink  one file for Inky (Ithaca.ink with homecoming.ink appended)
//   index.html         a self-contained reader that plays the same story in a browser
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { compileFile } from "./inkfile.mjs";

const read = (p) => readFileSync(p, "utf8");
const main = read("narrative/Ithaca.ink");
if (!/^INCLUDE homecoming\.ink\s*$/m.test(main))
  throw Error("Ithaca.ink no longer includes homecoming.ink");
// The library goes at the end: its knots must not land inside the last function.
const single =
  main.replace(/^INCLUDE homecoming\.ink\s*$/m, "// (homecoming.ink is appended at the end of this file)") +
  "\n\n// ===== homecoming.ink =====\n" +
  read("narrative/homecoming.ink");

mkdirSync("site/story", { recursive: true });
writeFileSync("site/story/Ithaca-single.ink", single);
writeFileSync("site/story/Ithaca-single.json", compileFile("narrative/Ithaca.ink"));

const json = read("site/story/Ithaca-single.json").replace(/^\uFEFF/, "");
const engine = read("node_modules/inkjs/dist/ink.js").replace(/<\/script/gi, "<\\/script").replace(/\n\/\/# sourceMappingURL=.*$/m, "");
const page = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ithaca · story only</title>
<style>
body{margin:0;background:#15120f;color:#e8dfd0;font:18px/1.55 Georgia,serif}
main{max-width:40rem;margin:0 auto;padding:1.5rem 1.2rem 6rem}
p{margin:.55em 0}.thought{font-style:italic;color:#c9bca6}.guide{color:#8f8573;font-size:.85em}
.title{font-variant:small-caps;letter-spacing:.08em;color:#d8b46a;margin-top:1.6em}
button{display:block;width:100%;text-align:left;margin:.5em 0;padding:.7em .9em;background:#2a2319;color:#e8dfd0;border:1px solid #5a4a30;border-radius:6px;font:inherit;cursor:pointer}
button:hover{background:#3a3020}.bar{position:fixed;top:0;right:0;padding:.5rem}
.bar button{display:inline-block;width:auto;font-size:.75em;padding:.3em .6em;margin:0}
</style></head><body>
<div class="bar"><button id="restart">Restart</button></div>
<main id="out"></main>
<script>${engine}</script>
<script>
const data = ${JSON.stringify(json)};
const out = document.getElementById("out");
let story;
function start(){ out.innerHTML=""; story = new inkjs.Story(data); go(); }
function add(text, tags){
  const p = document.createElement("p");
  p.textContent = text;
  if (tags.some(t=>t.startsWith("thought:"))) p.className="thought";
  else if (tags.includes("guidance")) p.className="guide";
  out.appendChild(p);
}
function go(){
  document.querySelectorAll("#out button").forEach(b=>b.remove());
  while (story.canContinue){
    const t = story.Continue().trim();
    if (t) add(t, story.currentTags||[]);
  }
  for (const c of story.currentChoices){
    const b = document.createElement("button");
    b.textContent = c.text;
    b.onclick = () => { story.ChooseChoiceIndex(c.index); b.parentNode.querySelectorAll("button").forEach(x=>x.remove()); go(); };
    out.appendChild(b);
  }
  if (!story.currentChoices.length) add("— end —", ["guidance"]);
  scrollTo(0, document.body.scrollHeight);
}
document.getElementById("restart").onclick = start;
start();
</script></body></html>`;
writeFileSync("site/story/index.html", page);
console.log("Wrote site/story/index.html and Ithaca-single.ink");

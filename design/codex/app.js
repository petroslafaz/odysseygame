const svg = (d, n = 24, v = 24) =>
  '<svg width="' +
  n +
  '" height="' +
  n +
  '" viewBox="0 0 ' +
  v +
  " " +
  v +
  '" stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  d +
  "</svg>";
const back = svg('<path d="M15 5l-7 7 7 7"/>'),
  next = svg('<path d="M9 5l7 7-7 7"/>', 19),
  cross = svg('<path d="M6 6l12 12M18 6L6 18"/>', 22);
const seal = svg(
  '<circle cx="16" cy="16" r="5"/>' +
    Array.from({ length: 12 }, (_, i) => '<path d="M16 3v5" transform="rotate(' + 30 * i + ' 16 16)"/>').join(
      "",
    ),
  29,
  32,
);
const rotate = svg(
  '<path d="M7 8c-3 1-5 2.5-5 4.5s4.5 4 10 4 10-1.6 10-4-1.8-3.5-5-4.5M9 13l4 3.5L9 20"/>',
  23,
);
const icons = {
  xenia: svg(
    '<path d="M7 6h18c0 7-3 13-9 13S7 13 7 6ZM16 19v6m-6 2h12M7 8C1 5 1 15 9 15M25 8c6-3 6 7-2 7M9 10h14"/><path d="m13 13 3 3 3-3"/>',
    34,
    32,
  ),
  homer: svg(
    '<path d="M26 6H10a4 4 0 0 0-4 4v15c0 2-1 3-3 3h16c3 0 4-2 4-4V9a3 3 0 0 1 6 0v3h-6M6 21h13v3c0 2 1 3 2 3M10 11h9M10 15h7"/>',
    34,
    32,
  ),
};
const data = {
  eumaeus: ["Eumaeus", "Your swineherd", "farmer", "People", "farm"],
  athena: ["Athena", "Daughter of Zeus", "goddess", "People", "shore"],
  penelope: ["Penelope", "Your wife", "queen", "People", "hall"],
  palace: ["The palace", "My home on Ithaca", "court", "Places"],
  farm: ["Eumaeus’s hut", "The farm above the bay", "farm", "Places"],
  bread: ["The loaf", "At the farm gate", "bread", "Objects"],
  xenia: ["Xenia", "Guest and host", "xenia", "Customs"],
  homer: ["The swineherd", "Odyssey · Book 14", "homer", "Homer"],
};
const img = (id, cls = "") => '<img alt="" draggable="false" class="' + cls + '" src="' + art[id][0] + '">';
const row = (id, full = false) => {
  const [name, sub, icon, kind] = data[id];
  const title = {
    farm: "Eumaeus’s hut",
    bread: "The loaf of bread",
    xenia: "Xenia · Hospitality",
    homer: "Book 14 · The swineherd",
  };
  return (
    '<button class="row" data-to="' +
    id +
    '"><span class="icon ' +
    icon +
    '">' +
    (icons[icon] || img(icon)) +
    '</span><span class="cap"><small>' +
    (full ? sub : kind) +
    "</small><strong>" +
    (title[id] || name) +
    "</strong></span>" +
    next +
    "</button>"
  );
};
const rule = (t) => '<div class="rule eyebrow">' + t + "</div>";
function links(ids) {
  const visible = ids.filter((id) => available[id]);
  return visible.length ? rule("Explore further") + visible.map((id) => row(id)).join("") : "";
}
const landscape = `<svg class="backdrop" preserveAspectRatio="none" viewBox="0 0 390 260" aria-hidden="true">
<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#72aeae"/><stop offset=".48" stop-color="#ffce87"/><stop offset="1" stop-color="#efa74e"/></linearGradient><radialGradient id="glow"><stop stop-color="#fff5be"/><stop offset="1" stop-color="#ffe4a3" stop-opacity="0"/></radialGradient></defs>
<path fill="url(#sky)" d="M0 0h390v260H0Z"/><circle fill="url(#glow)" cx="105" cy="73" r="89"/><circle fill="#fff3be" cx="105" cy="73" r="29"/>
<g fill="#fff2c5" opacity=".58"><path d="M0 38l55-4 43 4-70 2H0M244 44l61-6 34 3 51-6v8l-75 3zM28 66l65-5 50 4-62-1zM224 59l50-5 22 2 55-1-56 4z"/></g>
<path fill="#ad9c84" d="M0 110V70l40-6 14 15 28 8 18 10 27-9 18-11 38 10 45-18 17 2 37-20 27 6 30 18 51-10v67z"/>
<path fill="#708e82" d="M0 72l40 6 49 24 48-3 31-10 33 4 52-20 30 10 12-4 54-2 41-15v66H0Z"/>
<path fill="#70aaa1" d="M0 105h390v58H0Z"/><path fill="#ffe0a1" opacity=".75" d="M57 107h99l-66 3 52 3-80 2 45-5zM100 121h44l-61 2zM47 119h26l-18 1z"/>
<path fill="#466f65" d="M390 67l-58 5-11 10-64 4-46 17-49 14-24 13H0v69h390z"/>
<path fill="#8a8b48" d="M0 107l77 18 61 10 50-9 105-13 97-15v162H0Z"/>
<path fill="#d2a15c" d="M0 154l70-10 78 7 49-18 97 4 96-3v126H0Z"/>
<path fill="#e2b269" d="M0 183l125-29 102 9 116-21 47 27v91H0Z"/>
<path fill="#ba824a" d="M0 203l97-13 84 14 95-10 114-36v102H0Z"/>
<path fill="#e0a45f" d="M0 222l101-23 27 5 81 1 75 4 106-11v62H0Z"/>
<g fill="none" stroke="#424751" stroke-width="1.5" stroke-linecap="round"><path d="M59 43q5-2 8 3 0-4 6-7M83 29q4-1 6 3 1-4 5-5M245 51q4-2 7 3 1-4 5-4"/></g>
<g fill="#9d7646"><path d="M79 211l7-3 12 4-11 1zm186-21 13-2 8 3-11 1zm25 14 13-3 15 4-23 1zM52 165l12-1 7 2-11 1zM96 148l5-3 10 2-7 2z"/></g></svg>`;
// A place owns the scenery. Portraits only select a place and a model.
const bushes = img("bush", "bush") + img("bush", "bush r");
const hillside = landscape + img("cypress", "cypress") + img("cypress", "cypress second");
const backgrounds = {
  shore: landscape + img("skiff", "skiff") + bushes,
  farm: hillside + img("farm", "house") + img("tree", "tree") + bushes + img("pig0", "pig"),
  hall: img("court", "hall"),
};
function scene(id) {
  const [name, , model, kind, place] = data[id];
  if (kind === "People") {
    return (
      '<div class="scene turn ' +
      place +
      '">' +
      backgrounds[place] +
      '<div class="shadow"></div>' +
      img(model, "figure") +
      '<button aria-label="Turn ' +
      name +
      '" class="rotate">' +
      rotate +
      "Drag to turn</button></div>"
    );
  }
  if (id === "palace") return '<div class="scene hall">' + backgrounds.hall + "</div>";
  const foreground = { farm: "farm", bread: "bread", homer: "seat" }[id];
  return (
    '<div class="scene">' +
    hillside +
    (id === "farm" ? "" : img("farm", "house")) +
    img("tree", "tree") +
    bushes +
    (foreground
      ? img(foreground, "focus " + foreground)
      : img("farmer", "host") + img(facts.disguised ? "beggar" : "king", "guest")) +
    "</div>"
  );
}
const known = facts.known;
const story = {
  eumaeus: known
    ? "I showed him the scar on my leg. He called me his king and promised to keep my secret. He wants me to tell my son myself."
    : facts.doubted
      ? "I told him my name. He has fed too many men who claimed to be his king. He did not believe me."
      : facts.tale
        ? "I told him I came from Crete. He gave me food and asked for no more stories."
        : "He drove the dogs away and offered me bread. " +
          (facts.disguised
            ? "He thinks I’m a stranger. Then he told me about the empty stool."
            : "For a moment he nearly called me by my name."),
  palace:
    "At the stable doors I found Argos. I raised him before I sailed for Troy. He knew me before I spoke.",
  penelope: facts.named
    ? "I told my wife my name. She did not believe me. Even so, she asked the nurse to wash my feet."
    : facts.clasp
      ? "I described the clasp on the cloak she gave me. To her I am a stranger who once met her husband."
      : "I sat with my wife by the fire. She heard my story and asked the nurse to bring warm water for my feet.",
  farm: "Above the bay, among the pens, stands the hut of my swineherd. His dogs know every stranger on the hill. Today that included me.",
  athena:
    "On the shore I took her for a young shepherd. She lifted the mist and showed me Ithaca." +
    (facts.disguised ? " She gave me the face of an old beggar." : ""),
  bread:
    "He offered me bread before he asked my name. In my own house, men I never invited are eating his pigs.",
  xenia: "Zeus protects strangers. A host offers food and shelter. A guest respects the house.",
  homer:
    "Four dogs rush at Odysseus. He drops his staff and sits down. Eumaeus drives them off, leads him inside and makes a seat for him.",
};
const extra = {
  eumaeus: known
    ? "<blockquote>“My king. And my dogs nearly had you!”</blockquote>"
    : !facts.disguised
      ? "<blockquote>“For a moment there, I nearly called you by his name.”</blockquote>"
      : "<blockquote>“Twenty years, and I still set a place for him.”</blockquote>",
  athena: facts.advised ? "<h2>At the shore</h2>She told me where to find Eumaeus, high above the bay." : "",
  bread:
    "<h2>At the gate</h2>The offer tells me something about the man who made it. He has no reason to think I can repay him.",
  xenia:
    "<h2>At the farm</h2>Eumaeus shares his bread. The suitors eat his master’s pigs.<blockquote>“Zeus watches over strangers.”</blockquote>",
  homer:
    "<h2>What the game adds</h2>The empty stool is our invention. In the poem, Eumaeus spreads brushwood and a goatskin for the stranger.",
};
const related = {
  eumaeus: ["farm", "bread", "xenia", "homer"],
  farm: ["eumaeus", "bread", "homer"],
  athena: ["eumaeus", "farm"],
  penelope: ["palace", "xenia"],
  palace: ["penelope", "farm", "xenia"],
  bread: ["xenia", "eumaeus", "homer"],
  xenia: ["bread", "eumaeus", "homer"],
  homer: ["farm", "eumaeus", "xenia"],
};
function entry(id) {
  const [name, sub] = data[id];
  return (
    scene(id) +
    '<div class="text bio article"><div class="center"><h1>' +
    name +
    '</h1><p class="subtitle">' +
    sub +
    '</p></div><p class="story">' +
    story[id] +
    "</p>" +
    (extra[id] || "") +
    links(related[id]) +
    "</div>"
  );
}
function index() {
  const sections = ["People", "Places", "Objects", "Customs", "Homer"]
    .map((kind) => {
      const entries = Object.keys(data).filter((id) => available[id] && data[id][3] === kind);
      return entries.length ? rule(kind) + entries.map((id) => row(id, true)).join("") : "";
    })
    .join("");
  return (
    '<div class="text index"><div class="eyebrow">Odyssey · Ithaca</div><h1>Codex</h1><p class="intro">' +
    (sections
      ? "What I have learned along the way."
      : "My journey has begun. The people and places I discover will appear here.") +
    "</p>" +
    sections +
    "</div>"
  );
}
function journal() {
  return (
    scene("farm") +
    '<div class="text journal bio">' +
    '<div class="eyebrow">My journal · Ithaca</div><h1 style="margin-top:7px">At the farm</h1><p class="thought">' +
    (known
      ? "He knows me now. How will I tell my son?"
      : "He thinks I am a stranger. How much should I tell him?") +
    "</p>" +
    rule("What happened") +
    '<p class="story">I took the road up the hill. When the dogs rushed out, I sat down and dropped my stick. Eumaeus drove them off.' +
    (known ? " Later, I showed him my scar." : "") +
    "</p>" +
    rule("Whom I met") +
    row("eumaeus", true) +
    '<button class="row" data-to="index"><span class="icon">' +
    icons.homer +
    '</span><span class="cap"><strong>Open the Codex</strong><small>Explore my discoveries</small></span>' +
    next +
    '</button><p class="hint">This sample leaves your game save untouched.</p></div>'
  );
}
let path = sample ? ["index", "eumaeus"] : ["index"];
function switcher() {
  const controls = [];
  if (sample) controls.push('<a href="?moment=' + (known ? "gate" : "scar") + '">Try the other moment</a>');
  if (journey.normal && (sample || replay)) controls.push('<a href="./">My journey</a>');
  if (journey.again && (sample || !replay)) controls.push('<a href="?again">My replay</a>');
  if (!sample) controls.push('<a href="../' + (replay ? "?again" : "") + '">Back to game</a>');
  return '<aside class="samples">' + controls.join("") + "</aside>";
}
const label = sample
  ? known
    ? "Sample · After the scar"
    : "Sample · At the gate"
  : replay
    ? "My replay"
    : "My journey";
function draw() {
  const book = document.querySelector("#book"),
    id = path.at(-1),
    prev = path.at(-2);
  const nav =
    id === "journal" || (!sample && id === "index")
      ? ""
      : "<button data-back>" +
        back +
        (data[prev]?.[0] || (prev === "index" ? "Codex" : "Journal")) +
        "</button>";
  book.innerHTML =
    "<nav>" +
    nav +
    '<div class="sun">' +
    seal +
    "</div>" +
    (!sample
      ? '<span class="eyebrow active-slot">' + label + "</span>"
      : id === "journal"
        ? '<span class="eyebrow">Journal</span>'
        : '<button class="close" aria-label="Return to journal" data-to="journal">' + cross + "</button>") +
    "</nav>" +
    (sample ? '<div class="sample-label">' + label + "</div>" : "") +
    "<main>" +
    (id === "journal" ? journal() : id === "index" ? index() : entry(id)) +
    "</main>" +
    switcher();
  book.querySelectorAll("[data-to]").forEach(
    (b) =>
      (b.onclick = () => {
        const to = b.dataset.to;
        if (to === "journal" || to === "index") path = [to];
        else if (path.includes(to)) path = path.slice(0, path.indexOf(to) + 1);
        else path.push(to);
        draw();
      }),
  );
  let b = book.querySelector("[data-back]");
  if (b)
    b.onclick = () => {
      if (path.length > 1) path.pop();
      else path = [sample ? "journal" : "index"];
      draw();
    };
  if (data[id]?.[3] === "People") {
    const frames = art[data[id][2]];
    let angle = 0;
    let el = book.querySelector(".turn"),
      fig = el.querySelector(".figure"),
      drag;
    const turn = (a) => {
      const n = frames.length;
      angle = ((a % n) + n) % n;
      fig.src = frames[angle];
    };
    turn(angle);
    el.onpointerdown = (e) => {
      if (e.target.closest("button")) return;
      el.setPointerCapture(e.pointerId);
      drag = [e.clientX, angle];
    };
    el.onpointermove = (e) => {
      if (drag) turn(drag[1] - Math.round((e.clientX - drag[0]) / 8));
    };
    el.onlostpointercapture = () => (drag = null);
    const button = el.querySelector("button");
    button.onclick = () => turn(angle + 4);
    button.onkeydown = (e) => {
      if (e.key === "ArrowRight") turn(angle + 1);
      if (e.key === "ArrowLeft") turn(angle - 1);
    };
  }
  window.scrollTo(0, 0);
}
document.onkeydown = (e) => {
  if (e.key === "Escape") document.querySelector("[data-back]")?.click();
};
draw();

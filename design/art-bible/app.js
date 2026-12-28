const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)],
  main = $("#main"),
  modal = $("#modal"),
  tabs = ["Collection", "Review", "Standards", "Progress"],
  set = Object.values(THUMBS),
  kinds = ["All", ...new Set(set.map((x) => x.kind))],
  base = "https://github.com/petroslafaz/odysseygame/blob/";
const esc = (t) =>
  String(t)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const link = (file, line, demo = false, label) =>
  '<a class="source" href="' +
  base +
  (demo ? META.demo : META.main) +
  "/src/" +
  file +
  ".ts#L" +
  line +
  '" target="_blank" rel="noopener">' +
  (label || file + ".ts · L" + line) +
  "</a>";
const source = (x) => link(x.source, x.line, x.demo);
$("#rays").innerHTML = Array.from(
  { length: 12 },
  (_, i) => '<path d="M0 -8V-17" transform="rotate(' + 30 * i + ')"/>',
).join("");
let page = 0,
  kind = "All",
  query = "",
  scope = "All sources",
  marked = [],
  filtered = [],
  current = [],
  az,
  el,
  zoom,
  shared,
  anim,
  frame,
  prev = 0,
  dirty = false,
  stored = true,
  notes = {};
const key = "odyssey-art-v1";
try {
  const entries = JSON.parse(localStorage.getItem(key) || "{}");
  for (const [id, v] of Object.entries(entries))
    if (typeof v?.text === "string" && ["", "Keep", "Compare", "Revisit", "Consolidate"].includes(v.status))
      notes[id] = v;
} catch {
  stored = false;
}
const title = (name, sub, extra = "") =>
  '<section class="top"><div><div class="eyebrow">Odyssey &nbsp; / &nbsp; ' +
  tabs[page] +
  "</div><h1>" +
  name +
  "</h1><p>" +
  sub +
  "</p></div>" +
  extra +
  "</section>";
function show(n) {
  page = n;
  $("#nav").innerHTML = tabs
    .map(
      (t, i) => '<button class="' + (i === page ? "on" : "") + '" onclick="go(' + i + ')">' + t + "</button>",
    )
    .join("");
  [gallery, review, standards, progress][page]();
  window.scrollTo(0, 0);
}
function go(n) {
  location.hash = tabs[n].toLowerCase();
  if (page !== n) show(n);
}
function route() {
  let a = tabs.map((x) => x.toLowerCase()).indexOf(location.hash.slice(1));
  show(a < 0 ? 0 : a);
}
onhashchange = route;
function gallery() {
  main.innerHTML =
    title(
      "Asset collection",
      "Inspect the models. Use + to compare two at the same scale.",
      '<div class="tools"><input type="search" aria-label="Search studies" id="search" placeholder="Search collection" value="' +
        esc(query) +
        '"><select id="scope" aria-label="Source and review status">' +
        ["All sources", "Main", ...(META.demo ? ["Prototype"] : []), "With notes", "Unreviewed"]
          .map((n) => "<option " + (n === scope ? "selected" : "") + ">" + n + "</option>")
          .join("") +
        "</select></div>",
    ) +
    '<div class="filters"></div><div class="bar"></div><div class="grid"></div><div id="tray" class="compare" hidden></div>';
  $("#search").oninput = (e) => {
    query = e.target.value;
    grid();
  };
  $("#scope").onchange = (e) => {
    scope = e.target.value;
    grid();
  };
  grid();
}
function grid() {
  let hits = set.filter(
    (x) =>
      (scope === "All sources" ||
        (scope === "Main" && !x.demo) ||
        (scope === "Prototype" && x.demo) ||
        (scope === "With notes" && notes[x.id]?.text) ||
        (scope === "Unreviewed" && !notes[x.id]?.status)) &&
      [x.id, x.name, x.part, x.kind, x.source, x.note, ...x.palette]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  $(".filters").innerHTML = kinds
    .map(
      (k) =>
        '<button class="' +
        (k === kind ? "on" : "") +
        '" onclick="kind=this.dataset.kind;grid()" data-kind="' +
        k +
        '">' +
        k +
        "<span>" +
        hits.filter((x) => k === "All" || k === x.kind).length +
        "</span></button>",
    )
    .join("");
  if ($(".filters .on").offsetLeft > $(".filters").clientWidth)
    $(".filters").scrollLeft = $(".filters .on").offsetLeft - 115;
  filtered = hits.filter((x) => kind === "All" || kind === x.kind);
  $(".bar").innerHTML =
    "<span>" +
    filtered.length +
    " of " +
    set.length +
    ' studies &nbsp; · &nbsp; Fitted thumbnails</span><button onclick="go(3)">View progress</button>';
  $(".grid").innerHTML =
    filtered
      .map(
        (x) =>
          '<article class="card"><button class="open" data-id="' +
          x.id +
          '" onclick="inspect(this.dataset.id)"><span class="plate"><img alt="" src="' +
          x.img +
          '"><span class="num">' +
          String(set.indexOf(x) + 1).padStart(3, "0") +
          "</span>" +
          (x.demo ? '<span class="tag">Prototype</span>' : "") +
          '</span><div class="caption"><strong>' +
          x.name +
          '</strong><div class="row"><span>' +
          (notes[x.id]?.status || x.part) +
          '</span><span class="dots">' +
          x.palette
            .slice(0, 5)
            .map((c) => '<i class="dot" style="--c:' + c + '"></i>')
            .join("") +
          '</span></div></div></button><button class="mark" data-id="' +
          x.id +
          '" aria-label="Compare ' +
          x.name +
          '" onclick="mark(this.dataset.id)">+</button></article>',
      )
      .join("") ||
    "<div class=\"empty\">No matching studies.<br><button class=\"box\" onclick=\"kind='All';scope='All sources';query='';gallery()\">Clear filters</button></div>";
  tray();
}
function mark(id) {
  marked = marked.includes(id) ? marked.filter((x) => x !== id) : [...marked.slice(-1), id];
  tray();
}
function tray() {
  all(".mark").forEach((b) => {
    let on = marked.includes(b.dataset.id);
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", String(on));
    b.textContent = on ? "✓" : "+";
  });
  let t = $("#tray");
  t.hidden = !marked.length;
  t.innerHTML =
    '<button onclick="marked=[];tray()">Clear</button><span>' +
    marked.map((x) => THUMBS[x].name).join(" · ") +
    "</span>" +
    (marked.length === 2
      ? '<button class="box" onclick="inspect(...marked)">Compare</button>'
      : "<span>Pick one more</span>");
}
function head(t, arrows = false) {
  return (
    '<div class="dhead"><div>' +
    t +
    "</div>" +
    (arrows && filtered.length > 1
      ? '<button aria-label="Previous study" onclick="skip(-1)">‹</button><button aria-label="Next study" onclick="skip(1)">›</button>'
      : "") +
    '<button aria-label="Close" onclick="modal.close()">×</button></div>'
  );
}
function skip(d) {
  let i = filtered.indexOf(current[0]);
  inspect(filtered[(i + d + filtered.length) % filtered.length].id);
}
modal.onclose = () => {
  cancelAnimationFrame(frame);
  current = [];
  if (dirty) {
    if (page === 0) grid();
    if (page === 3) progress();
    dirty = false;
  }
};
modal.onclick = (e) => {
  if (
    (e.target === modal && e.clientX < modal.getBoundingClientRect().left) ||
    (e.target === modal && e.clientX > modal.getBoundingClientRect().right)
  )
    modal.close();
};
const controls = () =>
  '<div class="controls"><button onclick="preset(0)">Reset</button><button onclick="preset(1)">Front</button><button onclick="preset(2)">Game angle</button><button onclick="preset(3)">Back</button><button aria-label="Zoom out" onclick="scale(.8)">−</button><button aria-label="Zoom in" onclick="scale(1.25)">+</button></div>';
function panel(x) {
  return '<div class="frame"><img alt="' + x.name + '" src="' + x.img + '"></div>';
}
function construction(x) {
  const r = META.map[x.id],
    fmt = ([file, line]) =>
      link(file.replace(/^(demo\/)?src\//, "").slice(0, -3), line, file.startsWith("demo/"));
  let ops = Object.entries(r.ops)
    .map(([k, n]) => n + " " + k)
    .join(" · ");
  return (
    '<details class="build"><summary>Construction &amp; use</summary>' +
    (r.how ? "<p>" + r.how + "</p>" : "") +
    (r.at
      ? "<p>Builder &nbsp; <b>" + esc(r.fn) + "</b><br>" + fmt(r.at) + "</p>"
      : "<p>The study isolates a section of scene code at the source link above.</p>") +
    (ops ? "<p>Direct calls in the builder<br>" + ops + "</p>" : "") +
    (r.links.length
      ? '<p>Selected references in this family</p><div class="files">' + r.links.map(fmt).join(" ") + "</div>"
      : "") +
    '<small class="note">These are source references. Loops, nested helpers and placement can change the number of objects in a scene.</small></details>'
  );
}

function info(x) {
  return (
    '<div class="info"><span class="mini">' +
    (x.demo ? "Prototype" : "Main") +
    " &nbsp; / &nbsp; " +
    x.part +
    "</span><h2>" +
    x.name +
    "</h2><p>" +
    x.note +
    "</p>" +
    source(x) +
    construction(x) +
    '<div class="stats"><div>' +
    x.size.map((n) => n.toFixed(2)).join(" × ") +
    "<small>Width × height × depth · units</small></div><div>" +
    x.tris.toLocaleString() +
    "<small>Triangles</small></div><div>" +
    x.meshes +
    '<small>Meshes</small></div></div><div class="row"><b class="mini">Vertex colours · ' +
    x.palette.length +
    '</b><code id="hex">' +
    x.palette[0] +
    '</code></div><div class="palette">' +
    x.palette
      .map(
        (c) =>
          '<button class="swatch" aria-label="' +
          c +
          '" title="' +
          c +
          '" data-color="' +
          c +
          '" style="--c:' +
          c +
          '"></button>',
      )
      .join("") +
    '</div><hr><div class="row"><label for="status" class="mini">My review</label><select id="status">' +
    ["", "Keep", "Revisit", "Compare", "Consolidate"]
      .map(
        (t) =>
          '<option value="' +
          t +
          '" ' +
          (notes[x.id]?.status === t ? "selected" : "") +
          ">" +
          (t || "Unreviewed") +
          "</option>",
      )
      .join("") +
    '</select></div><textarea aria-label="Review notes" rows="2" style="margin-top:10px" id="comment" placeholder="Add an observation…">' +
    esc(notes[x.id]?.text || "") +
    '</textarea><small class="note" id="saved">' +
    (stored ? "Notes stay in this browser. Export from Progress." : "Session only. Export before closing.") +
    "</small></div>"
  );
}
function inspect(...ids) {
  cancelAnimationFrame(frame);
  current = ids.map((i) => THUMBS[i]);
  let [a, b] = current;
  shared = !!b;
  zoom = 1;
  anim = "";
  prev = 0;
  const actions =
    a.kind === "Characters" && a.id !== "goddess"
      ? '<div class="controls" id="poses">' +
        ["Still", "Walk", "Speak", "Greet"]
          .map((t, i) => '<button class="' + (!i ? "on" : "") + '">' + t + "</button>")
          .join("") +
        "</div>"
      : "";
  const pick = (x) =>
    '<div><div class="stage">' +
    panel(x) +
    '</div><div class="info"><h3>' +
    x.name +
    '</h3><div class="note">' +
    (x.demo ? "Prototype" : "Main") +
    " · " +
    x.size[1].toFixed(2) +
    " units high</div>" +
    source(x) +
    "</div></div>";
  modal.innerHTML =
    head(
      b ? "Side by side" : a.kind + " &nbsp; / &nbsp; " + String(set.indexOf(a) + 1).padStart(3, "0"),
      !b && page === 0,
    ) +
    (b
      ? '<div class="paired">' +
        pick(a) +
        pick(b) +
        '</div><div class="pad">' +
        controls() +
        '<div class="center note"><label><input id="sync" type="checkbox" checked> Shared scale</label> &nbsp; · &nbsp; <span class="hint">Drag either model to rotate both</span></div></div>'
      : '<div class="detail"><div class="stage">' +
        panel(a) +
        controls() +
        '<div class="center note hint">Drag to rotate · Study lighting</div>' +
        actions +
        "</div>" +
        info(a) +
        "</div>");
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  if (b)
    $("#sync").onchange = (e) => {
      shared = e.target.checked;
      draw();
    };
  else {
    const save = () => {
      let entry = { status: $("#status").value, text: $("#comment").value };
      notes[a.id] = entry;
      dirty = true;
      try {
        localStorage.setItem(key, JSON.stringify(notes));
        $("#saved").textContent = "Saved in this browser. Export from Progress.";
      } catch {
        $("#saved").textContent = "Session only. Export before closing.";
      }
    };
    $("#status").onchange = save;
    $("#comment").oninput = save;
    all(".swatch").forEach(
      (el) => (el.onclick = el.onfocus = () => ($("#hex").textContent = el.dataset.color)),
    );
    all("#poses button").forEach(
      (el) =>
        (el.onclick = () => {
          anim = el.textContent === "Still" ? "" : el.textContent;
          all("#poses button").forEach((b) => b.classList.toggle("on", b === el));
          prev = 0;
          draw();
        }),
    );
  }
  all(".frame").forEach((el) => {
    let last;
    el.onpointerdown = (e) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      last = [e.clientX, e.clientY];
    };
    el.onpointermove = (e) => {
      if (!last) return;
      az -= (e.clientX - last[0]) * 0.014;
      elv((e.clientY - last[1]) * 0.012);
      last = [e.clientX, e.clientY];
      draw();
    };
    el.onpointerup = el.onlostpointercapture = el.onpointercancel = () => (last = null);
  });
  preset(0);
}
function preset(i) {
  [az, el] = [art.angle(current[0].id), [0, 0], [0, Math.atan2(28, 31)], [Math.PI, 0]][i];
  zoom = 1;
  draw();
}
function elv(d) {
  el = Math.min(1.56, Math.max(-1.54, el + d));
}
function scale(k) {
  zoom = Math.max(0.35, Math.min(5, k * zoom));
  draw();
}
function draw() {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame((now) => {
    if (!modal.open || !current.length) return;
    try {
      art.prepare();
      const targets = all(".frame");
      let span = 0;
      const aspect = targets[0].clientWidth / targets[0].clientHeight;
      if (shared)
        for (let {
          size: [w, h, d],
        } of current) {
          let r = Math.abs(w * Math.sin(az)) + Math.abs(d * Math.cos(az));
          span = Math.max(
            span,
            h * Math.cos(el) + r * Math.abs(Math.sin(el)),
            (w * Math.abs(Math.cos(az)) + d * Math.abs(Math.sin(az))) / aspect,
          );
        }
      targets.forEach((f, i) => {
        const ratio = Math.min(2, window.devicePixelRatio || 1),
          w = Math.ceil(f.clientWidth * ratio),
          h = Math.ceil(f.clientHeight * ratio);
        let src = art.render(
          current[i].id,
          w,
          h,
          az,
          el,
          zoom,
          span,
          anim,
          anim ? now / 1000 : 0,
          prev ? Math.min(0.1, (now - prev) / 1000) : 0.6,
        );
        let c = f.querySelector("canvas");
        if (!c) {
          c = document.createElement("canvas");
          c.setAttribute("aria-label", current[i].name);
          f.replaceChildren(c);
        }
        if (c.width !== w || c.height !== h) {
          c.width = w;
          c.height = h;
        }
        let ctx = c.getContext("2d");
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(src, 0, 0);
      });
      prev = anim ? now : 0;
      if (anim) draw();
    } catch (err) {
      console.error(err);
      $(".hint").textContent = "3D unavailable. Showing fitted reference images.";
      all(".controls,#sync").forEach((c) => (c.style.display = "none"));
    }
  });
}
window.addEventListener("resize", () => {
  if (current.length) draw();
});
window.addEventListener("keydown", (e) => {
  if (!modal.open || !current.length || ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    az += e.key === "ArrowLeft" ? -0.21 : 0.21;
    draw();
  }
});
function showCredits() {
  modal.innerHTML =
    head("Credits & method") +
    '<div class="pad"><p>Odyssey • Petros Lafazanidis. Study viewer built with Three.js, DM Sans and Cinzel. Models come from the pinned Odyssey source. The gallery uses fixed lighting, fitted renders and original vertex colours. Dimensions measure axis-aligned bounds, including accessories. Lighting, procedural variation and placement can differ in game.</p><details><summary>Library and typeface licences</summary>' +
    $("#credits").innerHTML +
    "</details></div>";
  modal.showModal();
}
function review() {
  const studies = [
    [
      "town",
      "cove",
      "01 · Consolidation candidate",
      "Two builders repeat a house shell",
      "Both start with a 3.5 × 1.76 × 2.4 wall block. The gable, four corner stones, 0.57 roof scale and tied reeds follow the same recipe in two functions. The net, shutters and bench give the fisher’s hut its own identity.",
      "If the roof or footprint changes, share the shell and let each location dress its frontage. A third house following this recipe would also be a good reason to extract it.",
    ],
    [
      "maid",
      "melantho",
      "02 · Keep continuity",
      "Melantho carries her dress between scenes",
      "The court pourer and fireside Melantho both swap terracotta for wine and carry a pitcher in the game. The nurse changes to green so she stands apart from the blue cloak.",
      "Keep the pitcher and headband as identifying details. Check whether the player recognises Melantho from behind, especially beside Penelope, who wears the same wine colour.",
    ],
    [
      "hand",
      "child",
      "03 · Check recognition",
      "A child shares the farmhand’s hat",
      "The gate child uses the hand model scaled to " +
        Math.round(META.child * 100) +
        "%. Fitted thumbnails hide the difference, while the shared-scale comparison makes it obvious.",
      "Keep the common figure. Check the hat from the game angle when the two figures are seen separately. If players confuse them, try a distinct head covering before building another body.",
    ],
    [
      "rosette",
      "sun",
      "04 · Direction to decide",
      "Two versions of the palace sun",
      "The main court uses five rings and twelve rounded petals. The prototype uses straight rays and three colours. Both organise the court around a gold centre, but they have independent geometry and different palettes.",
      "My preference is the straight rays at a distance. Keep both in the study until the palace direction is chosen. Don’t replace the live court on this evidence alone.",
    ],
    [
      "pot",
      "pitcher",
      "05 · Healthy reuse",
      "One jar serves several purposes",
      "The scan found " +
        META.uses.length +
        " direct pot calls in src/climb. The ×1 jar, ×" +
        META.jug +
        " jug and ×" +
        META.pitcher +
        " pitcher share one builder. These are size variants.",
      "Keep the shared builder. If a carried vessel must be recognisable in a crowd, test a longer neck or one large handle. The shape can stay as it is for scenery.",
    ],
    [
      "tree",
      "olive",
      "06 · Preserve variation",
      "The two olives have different silhouettes",
      "At the same input scale, one has small pale leaf clusters and a forked trunk. The other has a denser green canopy. Position affects both trees, so this pair is a sample.",
      "Keep the distinction for now. Compare several trees at the cove and the farm before defining a planting rule.",
    ],
    [
      "stool",
      "chair",
      "07 · Keep the silhouette",
      "A seat can show a consequence",
      "The stool is low and square. The offered chair has a tall back with a gold edge. They read differently even before the player sees what Antinous does.",
      "Preserve that contrast. Use it as the reference when two objects have different consequences in a scene.",
    ],
    [
      "court",
      "palace",
      "08 · Separate the experiments",
      "The hall and the climb serve different views",
      "The main hall is a dense furnished shell. The prototype stretches across several levels, with the two staircases, a spring and a room over the narrow route. These studies omit the moving cast.",
      "Use the game angle to compare how much of a route is visible at once. Check the window and both stair entrances in context before agreeing sightline standards.",
    ],
  ];
  main.innerHTML =
    title(
      "Art direction review",
      "Observations from the first pass. Each recommendation is open for discussion.",
    ) +
    studies
      .filter(([a, b]) => THUMBS[a] && THUMBS[b])
      .map(
        ([a, b, label, h, body, choice], index) =>
          '<section class="study"><div class="pair">' +
          [a, b].map((id) => '<img alt="' + THUMBS[id].name + '" src="' + THUMBS[id].img + '">').join("") +
          '</div><div><div class="eyebrow">' +
          String(index + 1).padStart(2, "0") +
          label.slice(2) +
          "</div><h2>" +
          h +
          "</h2><p>" +
          body +
          "</p><p><b>Recommendation</b> &nbsp;" +
          choice +
          '</p><div class="row"><button class="cta" data-a="' +
          a +
          '" data-b="' +
          b +
          '">Compare</button>' +
          source(THUMBS[a]) +
          source(THUMBS[b]) +
          "</div></div></section>",
      )
      .join("");
  all("[data-a]").forEach((b) => (b.onclick = () => inspect(b.dataset.a, b.dataset.b)));
}
function standards() {
  const chips = (a) =>
    '<div class="swatches">' +
    a.map((c) => '<span style="--c:' + c + '">' + c + "</span>").join("") +
    "</div>";
  const card = (tag, title, body, other = "") =>
    '<section class="panel"><div class="eyebrow">' +
    tag +
    "</div><h2>" +
    title +
    "</h2><p>" +
    body +
    "</p>" +
    other +
    "</section>";
  main.innerHTML =
    title(
      "Visual standards",
      "Working draft. The swatches and measurements are observations. The rules are proposals.",
    ) +
    '<div class="columns">' +
    card(
      "01 · Architecture",
      "Stone and plaster",
      "Start with the cool limestone family for the climb. Keep warm plaster and ochre paving separate. The same five paving colours appear in multiple places, which makes the palette a candidate for a shared definition.",
      chips(["#e8d6c6", "#dbc5b5", "#f0e1d0", "#cdb5a9", "#e2cbb8", "#d6c0b6"]) +
        "<br>" +
        chips(["#e3ac77", "#f1be83", "#eec391", "#efbe92", "#fbd097"]) +
        "<p>" +
        link("climb/silver", 16) +
        " · " +
        link("story/court", 30) +
        " · " +
        link("climb/court", 99) +
        (META.demo ? " · " + link("walk/walk", 11, true) : "") +
        "</p>",
    ) +
    card(
      "02 · Characters",
      "Identity through dress",
      "Record the base role, clothing, scale and carried object. A change of colour may serve a scene. Compare the recognisable outfit across appearances before removing a colour variation.",
      chips(["#ba5727", "#97295e", "#477d86", "#8fae4a", "#234658", "#4c6b2c"]) +
        "<p>" +
        source(THUMBS.melantho) +
        " · " +
        source(THUMBS.pourer) +
        "</p><p>First pair, maid to wine pourer. Second and third pairs, the two blues changed to greens for the nurse.</p>",
    ) +
    card(
      "03 · Props",
      "Measure at shared scale",
      "Use game units and preserve the original scale when comparing variants. Use fitted images to inspect construction. The small pitcher, jug and full jar are reference sizes.",
      chips(THUMBS.pot.palette) + "<p>" + source(THUMBS.pot) + " · " + source(THUMBS.jug) + "</p>",
    ) +
    (META.demo
      ? card(
          "04 · Court",
          "Keep a record of both suns",
          "Treat the twelve-part radial motif as a family. The top palette belongs to the main game. The second belongs to the palace study. Decide on the intended relationship before choosing a single palette.",
          chips(THUMBS.rosette.palette) +
            "<br>" +
            chips(THUMBS.sun.palette) +
            "<p>" +
            source(THUMBS.rosette) +
            " · " +
            link("walk/walk", 143, true) +
            "</p>",
        )
      : card(
          "04 · Court",
          "The court sun",
          "Preserve the radial motif and test its silhouette at the game angle.",
          chips(THUMBS.rosette.palette) + source(THUMBS.rosette),
        )) +
    card(
      "05 · Landscape",
      "Compare silhouettes across seeds",
      "Record the input scale and position when evaluating procedural trees. Look at several seeds under the same light. Decide where a tree should act as a landmark and where it should recede.",
      chips(THUMBS.tree.palette) + "<p>" + source(THUMBS.tree) + " · " + source(THUMBS.olive) + "</p>",
    ) +
    card(
      "06 · Technical art",
      "Keep the game as the source",
      "Use the original builder for every preview. For scene-local art, isolate the source block during the catalogue build. Keep the revision and source link beside it. Recheck each isolated block when the revision changes.",
      "<p>Inspect a close view, the camera angle and the object in a scene. The gallery measures mesh geometry in isolation. It cannot infer frame rate, historical accuracy or player understanding.</p>" +
        link("climb/camera", 48),
    ) +
    "</div>";
}
function progress() {
  const marks = set.filter((x) => notes[x.id]?.status),
    drafts = set.filter((x) => notes[x.id]?.text);
  const line = (n, name, state, body) =>
    '<div class="panel rail"><strong>0' +
    n +
    '</strong><div><span class="label">' +
    state +
    "</span><h2>" +
    name +
    "</h2><p>" +
    body +
    "</p></div></div>";
  main.innerHTML =
    '<div class="guide">' +
    title(
      "Study progress",
      "Snapshot 01 · The catalogue follows pinned revisions. It updates when a new study is built.",
    ) +
    '<div class="tools">' +
    [
      ["Main", META.main],
      ["Palace prototype", META.demo],
    ]
      .filter(([, sha]) => sha)
      .map(
        ([l, s]) =>
          '<a target="_blank" rel="noopener" class="box" href="https://github.com/petroslafaz/odysseygame/commit/' +
          s +
          '">' +
          l +
          " · " +
          s.slice(0, 7) +
          "</a>",
      )
      .join("") +
    "</div>" +
    line(
      1,
      "Source inventory",
      "Baseline scanned",
      META.files +
        " TypeScript files scanned in this checkout. Candidate builders by scope · " +
        Object.entries(META.counts)
          .map(([k, v]) => k + " " + v)
          .join(" · ") +
        ". The graph includes shared and older code. It does not prove that a model appears on screen.",
    ) +
    line(
      2,
      "Visual catalogue",
      "First collection ready",
      set.length +
        " rendered studies, including " +
        set.filter((x) => x.demo).length +
        " prototype entries. A study may be an individual object, a variant or a scene. " +
        kinds
          .slice(1)
          .map((k) => k + " " + set.filter((x) => x.kind === k).length)
          .join(" · ") +
        ".",
    ) +
    line(
      3,
      "Art direction",
      "Comparisons ready",
      "Review covers reuse, recognition and architectural consistency. Still open are in-scene checks, more procedural samples, historical references and the parts of buildings that are baked together.",
    ) +
    line(
      4,
      "Visual standards",
      "Draft for discussion",
      "Six proposed conventions. No game assets or design rules have changed. The next suggested pass is the town and cove building shell, followed by mobile recognition of the household.",
    ) +
    '<div class="panel"><div class="eyebrow">Your decisions</div><h2>' +
    marks.length +
    " of " +
    set.length +
    " studies marked</h2><p>" +
    drafts.length +
    ' with notes. Decisions are local to this browser. Export to keep a copy. Nothing is sent to GitHub.</p><div class="tools"><button id="export" class="cta">Export review</button><button class="box" id="import">Import review</button><input id="read" type="file" accept=".json" hidden></div><p class="note" role="status" id="result"></p>' +
    set
      .filter((x) => marks.includes(x) || drafts.includes(x))
      .map(
        (x) =>
          '<hr><button data-read="' +
          x.id +
          '"><b>' +
          x.name +
          "</b> · " +
          (notes[x.id].status || "Note") +
          "</button><p>" +
          esc(notes[x.id].text) +
          "</p>",
      )
      .join("") +
    "</div>" +
    '<div class="panel"><h2>Evidence</h2><p><a download href="contact-sheet.jpg">All studies on one sheet</a></p><p>Calls are static references. Aliases, nested functions, reused names, loops and inline scene construction can affect coverage. Colour references include six-digit hex strings in TypeScript, including non-art code. Counts are separate from the model swatches.</p><div class="files">' +
    ["inventory.csv", "calls.csv", "colours.csv", "evidence.json", "studies.csv"]
      .map((f) => '<a download href="' + f + '">' + f + "</a>")
      .join("") +
    '</div><p class="note">Keep the evidence files beside the HTML when using the offline edition.</p><details><summary>How the viewer is built</summary><p>Original Three.js functions build the models. For local details, build-time adapters expose selected source blocks without editing the checkout. The plate images are cached renders. The inspector rebuilds the objects locally. Isolated random sequences, grouping, pose, shadows, dressing and lighting may differ from gameplay. Game angle uses the main camera elevation with fitted framing.</p><p>Study 01 covers visual 3D assets. UI, sound, VFX, full animation coverage and historical verification remain outside the baseline. This independent study makes no commits and runs no background sync.</p></details></div></div>';
  all("[data-read]").forEach((b) => (b.onclick = () => inspect(b.dataset.read)));
  $("#export").onclick = () => {
    let a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify({ key, revision: META.main, notes }, null, 2)], { type: "application/json" }),
    );
    a.download = "odyssey-review-01.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  };
  $("#import").onclick = () => $("#read").click();
  $("#read").onchange = async (e) => {
    try {
      let data = JSON.parse(await e.target.files[0].text());
      if ((data.key !== key && !/^odyssey-art-v1-[0-9a-f]{7}-[0-9a-f]{7}$/.test(data.key)) || !data.notes)
        throw Error();
      let next = { ...notes };
      for (const x of set) {
        let val = data.notes[x.id];
        if (!val) continue;
        if (
          typeof val.text !== "string" ||
          !["", "Keep", "Compare", "Revisit", "Consolidate"].includes(val.status)
        )
          throw Error();
        if (!next[x.id]?.text && !next[x.id]?.status) next[x.id] = { status: val.status, text: val.text };
      }
      notes = next;
      try {
        localStorage.setItem(key, JSON.stringify(notes));
      } catch {
        stored = false;
      }
      progress();
      $("#result").textContent = "Imported matching entries. Existing decisions preserved.";
    } catch {
      $("#result").textContent = "Choose an exported review from this catalogue.";
    }
  };
}
route();

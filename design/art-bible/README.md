# Odyssey Art Bible

Open the **Collection** to inspect a study, or pick two with **+** and compare them at a shared scale. Try the town house and fisher’s hut, or the storage jar and wine pitcher. Rotate either view to turn both. **Construction & use** links back to the source at the recorded commit.

**Review** contains editorial comparisons. **Standards** proposes visual rules. Neither changes the game. **Progress** lists the scanned revisions, provides evidence downloads and lets you export your local decisions. Notes stay in this browser on this origin, keyed by stable study IDs. Export JSON to move between devices or keep a backup. Import fills empty entries only.

## Build from the repository root

Use Node 24, Git, and Chrome or Chromium with WebGL. Use a clean committed version of `src/` so that source links match. The build reuses the lockfile, including Vite’s Rolldown dependency. Skip the install if dependencies are already present.

```sh
npm ci --ignore-scripts
CHROMIUM=/usr/bin/chromium node design/art-bible/build.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [the local page](http://127.0.0.1:8000/art-bible/). Set `CHROMIUM` to your browser executable if it lives elsewhere. Distribute the whole ignored `dist/art-bible/` directory to include the contact sheet, CSVs and JSON. The HTML embeds the viewer, thumbnails, licences and fonts. Browser storage works best over HTTP.

The default build only needs the checkout. To include 16 studies of the earlier palace experiment, fetch its pinned revision once and opt in.

```sh
git fetch --depth=1 origin f7fa8760029b5c8b6721699754d83cfab8c879fe
node design/art-bible/build.mjs --palace
```

## Updating the study

- `scan.mjs` walks TypeScript imports and selected construction calls under `src/`. A candidate builder can be unused, and a single call can make many objects. Counts are evidence for inspection. The collection is curated.
- `studio.ts` registers studies using existing builders. Add a stable ID, source, pose or dimensions as needed and a short description. Keep model definitions in the game. `sources.mjs` isolates scene-local details in memory. Its boundaries need checking when a scene changes. The optional experiments use fixed ranges at their pinned revision with shared helpers from this checkout.
- `evidence.mjs` groups variants and connects the rendered studies to builders and call sites. `app.js` contains the human-authored comparisons and draft standards. Revisit those observations when the art changes.
- `build.mjs` renders the studies in a fresh headless browser, checks geometry and thumbnails, opens the finished page and exercises the comparison and navigation. Only publish after a successful exit. The game never imports this directory or invokes the build.

## Pages

A push to a branch that touches `src/` only checks that the catalogue still builds. After relevant merges to `main`, the separate **Art Bible** workflow refreshes [the published catalogue](https://petroslafaz.github.io/odysseygame/art-bible/). It can also be run manually on `main`. Only the publishing job has write permission. It copies a successful build to the `art-bible/` directory on `gh-pages`. A failed render leaves the previous page in place. Check **Progress** for its revision.

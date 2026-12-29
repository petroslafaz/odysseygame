# Illustrated Codex · standalone journey reader

[Open the Codex](https://petroslafaz.github.io/odysseygame/codex/) in the same browser as the game. It reads the saved journey beside it. My replay opens the separate checkpoint save when available. Choose an entry and drag the portrait to turn it. Use the back arrow to return. The game has no new button yet.

The page follows `ithaca-climb@` plus the parent game path. For example, `/odysseygame/h/example/codex/` looks under `/odysseygame/h/example/` only. Within that path the normal game takes priority over an explicit index.html or legacy climb/ address. The replay uses the same lookup with the `:again` suffix. The page never writes, repairs or migrates storage. It reads completed facts, so a decision in an interrupted scene may appear only once the game saves it. Returning to an earlier moment can remove entries.

An empty journey starts with an empty index. With no readable save, the fallback is a labelled sample. To see the samples explicitly, use `?moment=gate` or `?moment=scar` on the Codex page. Only the examples show a simulated journal. The game’s real journal stays separate. Book 14 gives the welcome. The empty stool and recognition at the farm are game inventions.

Each person uses the same 32-view turntable. Reuse a location from the backgrounds in app.js for new characters. The shore and farm share a landscape with different props.

## Build

From the repository root with Node 24, Git, a clean committed `src/` and Chromium with WebGL available, run

```sh
npm ci --ignore-scripts
CHROMIUM=/usr/bin/chromium node design/codex/build.mjs
```

Set `CHROMIUM` to your browser executable. The build reuses the Art Bible scanner and studio locally, generates images from the game models and checks samples, save isolation and cross-tab updates in a touch viewport. The scanner also writes its usual inventory to `dist/art-bible/`. Only `dist/codex/index.html` is published. It contains the turntable frames, illustrations and fonts, so it works offline.

The Codex workflow publishes the sample branch to `h/codex-illustrated-codex/codex/` and main to `codex/`. Game builds never load it. Connecting the in-game journal remains in #150.

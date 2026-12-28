# Illustrated Codex · farm preview

[Open at the gate](https://petroslafaz.github.io/odysseygame/codex/) or [after the scar reveal](https://petroslafaz.github.io/odysseygame/codex/?moment=scar). Drag Eumaeus or tap the turn button. Choose **Codex** for the index, or **×** for the sample journal. The link below each entry switches journeys.

This preview uses a disguised Odysseus. The line about the empty stool and the line about the dogs come from the farm dialogue in `narrative/climb.ink`. Book 14 gives the welcome. The empty stool and the possibility of recognition at the farm are game inventions. The descriptions are written for this sample.

## Build

From the repository root with Node 24, Git, a clean committed `src/` and Chromium with WebGL available, run

```sh
npm ci --ignore-scripts
CHROMIUM=/usr/bin/chromium node design/codex/build.mjs
```

Set `CHROMIUM` to your browser executable. The build reuses the Art Bible scanner and studio locally, generates images from the game models and tests both journeys in a touch viewport. The scanner also writes its usual inventory to `dist/art-bible/`. Only `dist/codex/index.html` is published. It contains the turntable frames, illustrations and fonts, so it works offline.

The Codex workflow publishes the sample branch to `h/codex-illustrated-codex/codex/` and main to `codex/`. Game builds never load it. Live journal integration and save-based discovery belong to #150.

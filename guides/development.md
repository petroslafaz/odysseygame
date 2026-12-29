# Developing Ithaca

[Project overview](../README.md) · [Design log](../design/design-log.md) · [Playtesting](../design/working-method.md)

## Local builds

Use Node.js 22.12 or newer and a browser with WebGL 2. Run `npm ci` once, then `npm run dev` for the local Vite server.

| Command | Result |
| --- | --- |
| `npm run build` | Type-check the source and build `dist/` for serving at a web root. |
| `npm run preview -- --port 3000` | Serve that production build locally for `npm test`. |
| `npm run standalone` | Build a self-contained `site/index.html` with fonts and licence notices, and put the older game (`site/old/`) and the climb’s former address (`site/climb/`) beside it. The output is not committed; CI publishes it to gh-pages. `dist/` is Vite's own output, so the single file goes to `site/`. |
| `npm run build:old` | Build the older game from its source into `dist-old/index.html`, for its tests. It is never published. |

## Two games

The root `index.html` is the main game: `src/climb/` and `narrative/climb.ink`. The older game is published from `old/frozen.html`, a finished page that is never built again, so no change to shared code reaches it. Its source stays (`old/index.html`, `src/main.ts`, `src/story/`) because what is still missing on the hill, such as the bow, will be rebuilt from it. Its tests run on that source, by hand only ([What CI runs](#what-ci-runs)). A shared change need not mend the older game’s source.

## Tests

`npm test` checks the main game. Run `npm run standalone` first, then serve it with `npx vite preview --outDir site --port 3033`. Name a check to run it alone, such as `npm test -- links`, or run a tenth of them with `npm test -- 1/10`, as CI does. `npm run test:words` plays every route through the hill’s words. Everything below is for the older game. Run `npm run build:old` first. Set `OLD_GAME=old/frozen.html` to check the frozen page instead.

Run `npm run test:story` to check story transitions. The browser tests use Playwright with an installed Chromium executable. Set `CHROMIUM` if yours is outside `/usr/bin/chromium`.

Set variables before the command, such as `GAME_URL`.

| Command | Coverage | Optional settings |
| --- | --- | --- |
| `OFFLINE=1 npm run test:old` | Single-file game with the browser offline | |
| `npm run test:controls` | Encounter, lighting, orientation and pinch gestures | `GAME_URL` for a deployed build |
| `npm run test:farm` | Living farm, The Stranger, The Face of a King and Story desk routes, with save isolation | CI runs it by hand only, as the `farm` suites |
| `npm run test:village` | Kitchen and main gate in landscape and portrait |  |
| `npm run test:palace` | Hall and service passage, replay and reload in both orientations |  |
| `npm run test:night` | Interview, reload, portrait replay and frame rate toggle |  |
| `npm run test:morning` | Both lanes, gate reload and portrait replay | `POEM=1` for the Book 20 route |
| `npm run test:contest` | Mobile layouts, backing out, three endings, reload and the early road to town | |

For tests specific to an experiment, follow the build notes in [The Living Farm](../design/experiments/011-living-farm.md), [The Stranger](../design/experiments/012-the-stranger.md) or [The Face of a King](../design/experiments/013-the-face-of-a-king.md).

## Rendering and sound

The island is laid out by hand. The Three.js scene uses original meshes, seeded scenery details, procedural surf and Web Audio. On software WebGL, the renderer draws fixed scenery once at the exploration angle to reduce GPU load. Foliage stays still in that mode. Actors, wildlife, the camera and ocean remain animated. Cinzel and DM Sans are bundled through Fontsource under the SIL Open Font License. See [licences](../licenses/).

## GitHub Pages

GitHub Pages serves the root of `gh-pages`. A push to `main` that changes only text updates the source and documentation without publishing the game.

**Preserve the live experiments.** `scripts/publish.mjs` replaces only the folder it is given on `gh-pages`, so previews and earlier experiments stay. CI publishes main and previews; `npm run deploy` is the manual root deploy from a clean `main`.

Verify the main game in a fresh browser with `CLIMB_URL="https://petroslafaz.github.io/odysseygame/?check" npm test -- links`. Check the [experiment links](../design/design-log.md) separately on a signed-out mobile browser.

## What CI runs

`scripts/what-to-check.mjs` reads the changed files. A branch is compared with `main` as a whole, and `main` with its last run that passed.

| Change | What runs |
| --- | --- |
| Text only: Markdown, `design/`, `guides/`, issue forms | The wording check. No game tests, no preview, no publishing. The suites are listed as passed within seconds, without running. |
| Anything else | The main game’s suites, `climb-1` to `climb-10`, `words-beggar`, `words-own` and `paths`, and the preview |
| Started by hand from the Actions tab | The same, and the older game’s suites |

The climb checks are dealt out over ten machines. A page takes seconds to open there, so a check that opens many of them holds everyone up: split it, and give a slow one its time in `SECONDS` in `tests/browser/climb.mjs`.

The older game’s suites stopped running on their own on 26 December 2026 (#95). The page people play is frozen, so no change can break it. Its source can stop working without anyone noticing, so run them by hand before rebuilding something from it. If they fail, the source as of that date passed them all.

`tests-passed` is the one check that merging requires. `npm run test:checks` tests the rules.

## Publishing

GitHub Actions (`.github/workflows/ci.yml`) builds, runs the story and browser tests, then publishes. A push to `main` replaces the root game page, `old/` and `climb/` on `gh-pages`. A push to any other branch that changes more than text publishes a preview at `/h/<branch-name>/` (slashes become dashes) and prints the link in the run summary. Closing a pull request deletes that branch's preview. Other folders on `gh-pages`, such as `/awakening/`, are never touched. `npm run deploy` does the same root publish by hand from a clean `main`.

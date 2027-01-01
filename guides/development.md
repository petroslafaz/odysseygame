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

The root `index.html` is the main game: `src/climb/` and `narrative/climb.ink`. The older game is published from `old/frozen.html`, a finished page that is never built again, so no change to shared code reaches it. Its source, its tests and how to play it are in [its guide](older-game.md). A shared change need not mend the older game’s source.

## Where the code is

Read the part you are about to change.

**Scenes, saves and the camera.** The root `index.html` is the main game, the hilly island: `src/climb/`, with its words in `narrative/climb.ink`. What a save holds, and how older saves are mended, is in `src/climb/save.ts`, checked by `npm run test:save`. The camera is in `src/climb/camera.ts`: a scene that wants something seen adds a shot to `shots()` in `src/climb/main.ts`, and the camera itself never asks what is going on in the story. The story of the court and the hall is in `src/climb/scenes/court.ts`: what happens there and in what order, who has something to say and what must be seen. The house and its people are in `src/climb/court.ts`. The fight with Irus is in `src/climb/fight.ts`, which has its own camera, and the crowd’s laughing is in `src/climb/uproar.ts`. Penelope’s window and stair are in `src/climb/upstairs.ts`. The evening with Penelope and the nurse is in `src/climb/scenes/penelope.ts`, and the fire and the three women in `src/climb/fireside.ts`. How people go round each other is in `src/climb/crowd.ts`: anyone made with `human()` before the game starts is in it, and a new animal or god joins with `joins()`. The goal and limits of this splitting are in #127.

**Words.** Each person has one entry in `narrative/climb.ink` (`who_eumaeus` and so on, listed in `person()`): name, role, and what they make of Odysseus now. The name over their head, the words beside it when they speak, the journal’s Who’s who and the story map all read it, so write what is said of someone there and nowhere else. Place names, the prompts over people and things, and the moments to go back to are in the same file (`place()`, `prompt()`, `moment()`), and the code asks for them with `written()`. Both Ink scripts are compiled to JSON by `npm run ink`, which npm runs on install and before each build and check. The JSON is not in the repository, so never commit it.

**The story map.** The story map at `story/` beside the game shows every scene of `narrative/climb.ink` and what each choice changes later. Its words follow the Ink by themselves: a choice shows the game’s own button, and scene titles, choices without a button and the reasons a choice isn’t possible are at the end of the Ink file (`scene_title()`, `deed()`, `did()`, `unless()`). A new scene or answer must be added to `src/ui/storyWalk.ts` by hand, which says where it stands on the map, and `npm run test:map` fails until it is there and has its words.

## Tests

`npm test` checks the main game. Run `npm run standalone` first, then serve it with `npx vite preview --outDir site --port 3033`. Name a check to run it alone, such as `npm test -- links`, or run a share of them, such as the first tenth, with `npm test -- 1/10`, as CI does. The browser tests use an installed Chromium: set `CHROMIUM` if yours is outside `/usr/bin/chromium`. `npm run test:words` plays every route through the hill’s words. `npm run test:save` checks saves and `npm run test:map` the story map. The older game’s tests are in [its guide](older-game.md#its-tests).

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
| Anything else | The main game’s suites, listed in `.github/workflows/ci.yml`, and the preview |
| Started by hand from the Actions tab | The same, and the older game’s suites |

The climb checks are dealt out over several machines. A page takes seconds to open there, so a check that opens many of them holds everyone up: split it, and give a slow one its time in `SECONDS` in `tests/browser/climb.mjs`.

`tests-passed` is the one check that merging requires. `npm run test:checks` tests the rules.

## Publishing

GitHub Actions (`.github/workflows/ci.yml`) builds, runs the story and browser tests, then publishes. A push to `main` replaces the root game page, `old/` and `climb/` on `gh-pages`. A push to any other branch that changes more than text publishes a preview at `/h/<branch-name>/` (slashes become dashes) and prints the link in the run summary. Closing a pull request deletes that branch's preview. Other folders on `gh-pages`, such as `/awakening/`, are never touched. `npm run deploy` does the same root publish by hand from a clean `main`.

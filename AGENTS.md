# Ithaca · rules for agent sessions (all agents)

Petros decides what is fun, what is faithful and what ships. A new Odysseus game: the player comes home to Ithaca and may leave Homer's path, with the poem as the backbone.

## Before any design or story work

1. Read [design/design-principles.md](design/design-principles.md). The short version:
   - Homer is the backbone, not the rails. Consult [design/homeric-backbone.md](design/homeric-backbone.md) before writing or changing a scene, and label each consequence *Homer*, *inference* or *invented*.
   - **No artificial mechanics.** No errands, quests, points, XP, coins, collectables, pressure timers or unlock gates. If you cannot say who in the world notices and why, cut it.
   - **Consequences show in the world** (gossip, clothing, a servant's look). No pop-ups, meters or "suspicion increased" messages.
   - Suspicion, mētis and xenia are hidden variables. Never show numbers or bars to players.
2. Restate the request before starting, in a few lines, using the [craft vocabulary](design/design-principles.md#craft-vocabulary). Petros need not use the terms: translate his plain feedback.
   - **Where:** episode, scene, beat.
   - **What:** the discipline (dialogue, narrative design, mechanics, staging, aesthetics and so on).
   - **Why:** the intended player experience, and any lenses that apply ([design lenses](design/working-method.md#design-lenses)).
   - **How:** the work type below.
   - **Preserve:** what must not change (choices, consequences, timing, who knows what). If the change would alter these, say it is a rule change.
3. Name the [type of work](design/work-types.md): fix, polish, episode, rule change or tooling. Follow its steps.
4. Use the glossary words as defined in [design/design-principles.md](design/design-principles.md#domain-glossary) and [design/work-types.md](design/work-types.md).

Polish and fixes need no experiment file and no principles reading beyond the headline rules.

## How work is run

- Treat each feature as a hypothesis: write it in Ink, play it through, port it to the 3D game in the look of the main game, publish to a new Pages folder, and hand Petros a phone note. See [design/working-method.md](design/working-method.md).
- Work in a branch and open a PR. CI publishes a preview at `h/<branch>/`. Never overwrite an earlier build.
- When a design decision or build changes, update [design/design-log.md](design/design-log.md) in the same change. Keep idea IDs.
- Keep player details private. No tracking, backend, accounts or live AI dialogue without a separate decision from Petros.

## Tracking work

- Every piece of work is a GitHub issue, opened with the Work item form. An open issue is waiting or in progress, and a closed one is done. There is no board to keep up to date.
- An issue labelled `needs-petros` is a design decision. Do not build it until Petros has answered on the issue.
- Open the PR with "Closes #n" so the issue closes on merge. Name the [type of work](design/work-types.md) in the issue and the PR.

## Checks

- `npm run check:principles` rejects banned wording in lines you add. CI runs it, and a Claude Code hook runs it before `git commit`. It catches wording only. Judge the design yourself with the tests in the principles file. Use `principles-ok: reason` on a line for a genuine false hit.
- `npm test` and the `test:*` scripts are the scripted checks. Run only what failed while fixing.
- `npm run paths` prints whole journeys to read. The `read-paths` skill has a model read them for lines that don’t fit what the player did. Run it when Petros asks, or once when new scenes are ready for him, not on every change. Add new scenes to `scripts/paths.mjs`.
- `npm run same-game` is for work that moves code and must change nothing (#127). It plays the same journeys in the game as it was and as it is, and says where they first differ. Add new scenes to `scripts/same-game/routes.mjs`. What it can’t tell is written at the top of `record.mjs`.

## Code reviews

Review in proportion to risk. Protect the player’s experience and development momentum. The purpose of a review is to help decide whether a change is ready to ship. Petros makes the final decision.

### Severity

- **Blocking:** realistic risks of lost progress, broken gameplay, significant regressions, failure to meet the intended purpose, or architectural mistakes that are costly to undo.
- **Recommended:** credible improvements with a clear practical benefit. These can be addressed independently of merging.
- **Optional:** speculative edge cases, stylistic preferences and equivalent alternative implementations. Generally omit these.

### Review discipline

- Review against the intended purpose and scope of the change.
- Explain the practical consequence of every finding.
- Consider likelihood, severity and the cost of correction.
- Trust relevant passing tests unless there is a specific reason to investigate further.
- Respect existing conventions and reasonable implementation choices.
- Give experiments lighter scrutiny than production features.
- Once blockers are resolved, avoid further review cycles unless new material problems emerge.
- Give a clear merge recommendation when asked.
- The author works to the same standard: test and prove a change in proportion to its risk.

A review with no findings is a successful review.

### Architecture

Judge architectural improvements by how much easier and safer they make future development. Prefer incremental changes driven by actual needs. Avoid speculative abstractions, premature optimisation and refactoring for its own sake.

## Known debt

Older text already uses "errand" (`src/story/village.ts`, `src/story/morning.ts`, `src/story/palace.ts`). The check ignores existing lines. Remove them when those scenes are reworked. Do not copy the pattern.

## Where things are

The root `index.html` is the main game, the hilly island: `src/climb/`, with its words in `narrative/climb.ink`. It runs from the beach (Book 13) to the evening with Penelope and the nurse (Book 19). What a save holds, and how older saves are mended, is in `src/climb/save.ts`, checked by `npm run test:save`. The camera is in `src/climb/camera.ts`: a scene that wants something seen adds a shot to `shots()` in `src/climb/main.ts`, and the camera itself never asks what is going on in the story. The story of the court and the hall is in `src/climb/scenes/court.ts`: what happens there and in what order, who has something to say and what must be seen. The house and its people are in `src/climb/court.ts`. The evening with Penelope and the nurse is in `src/climb/scenes/penelope.ts`, and the fire and the three women in `src/climb/fireside.ts`. The goal and limits of this splitting are in #127. The older game, on the small island, is frozen (#61): `old/frozen.html` is published at `old/` and never rebuilt. Don’t change it. Its source, described next, stays as the guide for rebuilding the town, the palace and the bow on the hill.

Each person has one entry in `narrative/climb.ink` (`who_eumaeus` and so on, listed in `person()`): name, role, and what they make of Odysseus now. The name over their head, the words beside it when they speak, the journal’s Who’s who and the story map all read it, so write what is said of someone there and nowhere else. Place names, the prompts over people and things, and the moments to go back to are in the same file (`place()`, `prompt()`, `moment()`), and the code asks for them with `written()`.

The story map at `story/` beside the game shows every scene of `narrative/climb.ink` and what each choice changes later. Its words follow the Ink by themselves: a choice shows the game’s own button, and scene titles, choices without a button and the reasons a choice isn’t possible are at the end of the Ink file (`scene_title()`, `deed()`, `did()`, `unless()`). A new scene or answer must be added to `src/ui/storyWalk.ts` by hand, which says where it stands on the map, and `npm run test:map` fails until it is there and has its words.

`src/` also holds the older game, in four folders that the main game borrows from: `world/` (island, scenery, props), `people/` (characters and routines), `story/` (chapters, scenes, the Ink adapters) and `ui/` (story desk, frame rate), plus `main.ts` and the renderer at the top. Tests are in `tests/` (`logic/` without a browser, `browser/` with Playwright) and tools in `scripts/`. Ink sources are in `narrative/`. `narrative/homecoming.ink` is the one source of the older game’s words for Books 13 to 16 (the beach, the farm and Telemachus, Books 13 to 16). That game reads it through `src/story/script.ts` and `narrative/Ithaca.ink` includes it, so the standalone story and the game share it. Later episodes still live in `src/story/` and in `Ithaca.ink`, kept in step by `npm run test:agree`. Tests compare the Ink against frozen v0.13.3 code in `tests/logic/oracle/`; change a line on purpose and say so in the PR. Both Ink scripts are compiled to JSON by `npm run ink`, which npm runs on install and before each build and check. The JSON is not in the repository, so never commit it. `design/` holds the brief, principles, backbone, log and experiments.

## Blind playtests and reviews

For a blind playtest, use only the assigned motivation, game and neutral visit instructions. Skip all project reading. Independent reviewers use only their assigned materials. Neither role updates the log.

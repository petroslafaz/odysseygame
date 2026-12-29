# Ithaca · Design log

**Since 24 December 2026** · [Play the main game](https://petroslafaz.github.io/odysseygame/) · [The older game](https://petroslafaz.github.io/odysseygame/old/)

**16 December 2026** · [Play v0.10](https://petroslafaz.github.io/odysseygame/old/) · [Try v0.11 at the farm](https://petroslafaz.github.io/odysseygame/living-farm/?v=0.11) · [Mood board](Ithaca-mood-board.pdf)

**Current question** — Can a player explain what they gain by staying anonymous and what they gain by being recognised?

[Game brief](game-brief.md) · [Working method](working-method.md) · [Player attitudes](player-attitudes.md) · [Open ideas](#open-ideas) · [Build history](#build-history) · [How to update](#how-to-update)

## The hill becomes the main game

24 December 2026 · Issue #61 · Rule change

**Decision (Petros).** “What if we make the hill the main and keep the old one as well as reference?” The main address opens the hilly island. The two games are not joined.

- **The main game** covers Books 13 to 16 and ends at the reunion, with “To be continued”. The town, the palace and the bow are rebuilt on the hill one stretch at a time.
- **The older game** is at `old/`, complete through to the bow. The page is frozen, so nobody has to keep it up to date. It differs from the last main game in two small ways: the pause menu says what it is and links back, and it can open on the road to town.
- **The link at the end** opens the older game on the road to town with the same ending, because both games share the same five. That visit has a save of its own.
- **Journeys on the phone.** One begun in the older game stays there. One begun at `climb/` goes on at the main address, and the old link leads there.
- **This settles #26:** Athena leaves for good, and there is no late disguise in the main game.

**Dropped:** leading on into the old town, and one set of story files for both games.

## The road to town on the hill

25 December 2026 · Issue #66 · Episode · [Experiment 017](experiments/017-the-road-to-town.md) · Awaiting Petros’s playthrough

The first stretch past the reunion. On the last card, *Set out for town* starts the next morning with Eumaeus beside him. The road runs east and then up the island’s flank to a spring and a town wall. At the spring Melanthius insults and kicks the beggar (*Homer*, Od. 17), and the player can say nothing or answer quietly (*invented*). What he did reaches the people at the gate by a look, a shut door or a man running ahead. Nothing on screen says so. Preserve: Books 13 to 16 and the five endings. The road past the farm stays shut until the reunion is over. `?from=road` replays it. The town inside the wall and Argos came next ([experiment 018](experiments/018-the-town-and-the-way-up.md)).

## The town and the way up to the palace

25 December 2026 · Issue #71 · Episode · [Experiment 018](experiments/018-the-town-and-the-way-up.md) · Awaiting Petros’s playthrough

The second half of Book 17, up to the stable doors. The wall is no longer the end. A lane climbs through a small town with a square halfway, then steeper under the palace walls to the doors where Argos lies (*Homer*, Od. 17). A weaver, a baker and a boy with goats treat the player by what he did at the spring and earlier: a shutter, a cloth over the loaves, bread held out. Nothing says so (*invented*). Preserve: Books 13 to 17 (road) and the five endings; the court, hall and Penelope are not built. Open questions took the plan’s answers: a small town, quiet reactions with one kind act, the stretch ends at Argos, Eumaeus beside him. `?from=town` and `?from=palace` replay it.

## The court and the hall on the hill

25 December 2026 · Issue #77 · Episode · Awaiting Petros’s playthrough

The rest of Book 17. Past Argos the player walks through the court gate into a court with the kitchen on the west and the wine jars on the east, and up onto the porch of a hall open to the court. Two long tables, a hearth between them, Phemius singing, Telemachus by the door on the west, Antinous on the east, as in the older game. The last wine jug can be taken from the kitchen to Melanthius (*invented*). Medon, Melanthius at the jars and Telemachus react to what the spring and the town saw, by a look or a word, never by a message. Going round the tables for bread, Antinous refusing, the stool at the shoulder, and Telemachus holding still are *Homer* (Od. 17). The maid who carries the beggar’s word up to Penelope is *inference*. Eumaeus stays at the porch (*inference*). The roof goes soft when he is under it. Boxes: only Melanthius (if he knows you) and Antinous. Answers to the issue’s open questions were taken from its plan, and are easy to change. `?from=courtyard` and `?from=hall`. **Not built:** Penelope, the stairs and rooms, the night, the bow.

On Petros’s feedback that the court felt small, and his question why not go back to the old version, the court and hall are now the older game’s own set (`src/story/court.ts`) moved up the hill: painted walls, red columns, runner and rosettes, long tables, the servants’ door and the ash threshold, with the prince, singer, Antinous, herald and jars where they were. The eight things to come upon stay, placed inside it. There is no roof any more.

## Four lines before the shore

26 December 2026 · Issue #84 · Rule change · [Experiment 019](experiments/019-four-lines-before-the-shore.md) · Awaiting Petros’s playthrough

A new journey opens with four lines under the sun of the loading screen: the twenty years, the belief that he is dead, the suitors who feast in his palace, court Penelope and mean to kill Telemachus, and a shore he doesn’t recognise (*Homer*, Od. 1, 4, 13 and 16; the storyteller is *invented*). They can be tapped through or skipped. They never say that the shore is Ithaca. Preserve: everything from the beach on. `?from=shore` always opens a new journey, and `?intro=off` leaves the lines out, to compare players with and without them.

**Three lines (#117, polish, 27 December).** Petros cut the four lines to three, since playtesters found a lot of text: twenty years away and thought dead, 108 men in his palace who want his wife, and a shore he doesn’t recognise.

**A title (#147, polish, 28 December).** The opening screen says *Odyssey: Homecoming*, because the game tells the return and not the voyage. Petros chose it over The Return and The Reckoning. It doesn’t say that the shore is Ithaca.

**The sea (#86, polish).** Before the lines the sun offers *Begin with sound* or *Begin quietly*, because a browser plays nothing until it is touched. With sound, the waves rise before the first word and carry on to the beach.

## Names over people

26 December 2026 · Issue #89 · Rule change · [Experiment 021](experiments/021-names-over-people.md) · Awaiting Petros’s playthrough

**Decision (Petros).** The older game showed who everyone was, and the hill lost that. Names are back on its navy and gold plates. The people who matter are named for a few seconds when they come into view, again when he comes near, and while someone speaks of them. The first time, a second line says who they are to him. Strangers stay strangers until Odysseus knows them, and a name never says whose side anyone is on. Preserve: movement, story, choices, consequences and camera. An Options panel waits until fresh players have been watched.

**Principle 16 (Petros).** The player makes Odysseus’s decisions, and everyone else makes their own.

## The servants’ door

26 December 2026 · Issue #81 · Rule change · [Experiment 020](experiments/020-the-servants-door.md) · Awaiting Petros’s playthrough

**Decision (Petros).** What happened at the farm changes how he gets into the hall. After *a trusted household*, Eumaeus waits at the servants’ door, as he and Telemachus promised, and shows him which maid is the queen’s. After any other ending a kitchen servant sends him round to the front, where every man turns to look, and he learns which suitor is cruel and which is ashamed. Then he needs a maid to carry his word to Penelope, and one of the two in the hall tells Melanthius everything. Either way can be finished, and only people show the difference. The wine jug as a pretext is kept for later. After Petros found the court “too busy”, with “no clarity what to do”, Odysseus says on arrival that he must reach Penelope, Eumaeus goes ahead to show the way, and fewer people stand on the west side. Preserve: the five endings, the stool and the queen’s word. `?from=trusted` and `?from=courtyard` compare the two.

## Recording frame drops

24 December 2026 · Issue #63 · Tooling, on the climb

Petros sees the climb hold 60 frames a second on his iPhone, with occasional drops. The pause menu can now record them: how bad, where, how much was drawn, and what one-off work came just before. “Copy report” gives plain text to paste. The report stays on the phone and nothing is sent. The code is in `src/ui/drops.ts`.

**The first report, 24 December.** Average 58, one stall of 85 ms at the farm. Petros saw 48 as the view turned to the sea and more dips at the farm, which the recorder missed. Found by measuring on a computer, and fixed:

- **Drawn for the first time in the middle of a move.** The ship and its surroundings were first sent to the graphics chip as the view left the fire. Everything is now drawn once behind the loading screen.
- **The walking map** was worked out when someone first needed a way round, during the landing. It is now ready before he is up.
- **Four small lights** were paid for by every pixel, lit or not. There is now one, which goes to the fire nearest the view (`src/climb/lantern.ts`). The farm draws about a fifth faster on the test computer and looks the same.
- **The recorder** now also catches long, shallow slowdowns, and lists the camera’s moves apart from the places.

**The second report, the same day.** Average 60, up from 58, with no drops during the arrival. The longest frame of our own code there was 16 ms. At the farm 0.7% of frames still come late, one or two at a time, with nothing in the game before most of them. They are left alone.

**The third report, the same day, and “jerky movement occasionally” at 60 FPS.** Two kinds of cause, and both are changed. Petros has not yet played the result.

Movement that was uneven although every frame came on time, found by measuring how far things move from one frame to the next:

- **The camera** left at full speed in one frame whenever a talk opened, and at the lookouts. It now gathers speed and loses it. The largest jump is under a third of what it was.
- **His steps** were short at every bend and he bobbed on small slopes. Bends in his way are now rounded where there is room, and his height is smoothed.
- **The shadows** hopped about twice a second on the way up. They now move two or three times on a climb, while a cloud covers the sun and none can be seen (*invented*, staging only).
- **The clock.** Phones round a frame’s time to whole milliseconds, so his steps were long and then short. `src/ui/steady.ts` evens them out.

Real dips in the report:

- **47 FPS on the unknown shore.** Probably the mist: it was painted anew, as large as the screen, at every step. It is now painted once and moved.
- **50 FPS as the view leaves for the ship at night.** All shadows were redrawn in the middle of that move. The sun now comes round while he sleeps, before the view leaves. Whether that is the whole cause needs another report from the phone.

**The fourth report, the same day: “Felt better”.** The dip on the unknown shore is gone. Leaving for the ship fell from 2.8 to 1.0 seconds at 50 FPS. One freeze of 98 ms was left at the farm, as in the first report. It came when the talk at the gate ended and Eumaeus set off on his round. He looked for his way for the first time, and the search went over the whole island. It now stops once the place is found, with the same ways as before in 600 trials, and the first search is made while the page loads.

## Telemachus comes home

23 December 2026 · Issue #60 · [Experiment 016](experiments/016-telemachus-comes-home.md) · Episode, on the climb

**What changed.** The climb now runs to the end of Book 16. While Odysseus sleeps, the player watches Telemachus’s ship pass the suitors in the dark and come into the bay where Odysseus woke. Then Telemachus walks up the same road, and the player can wait for him or go down to meet him. All five endings from the main game can be reached.

**Athena.** She left for good when Odysseus climbed (#56). Homer brings her back here, so she returns for this one scene and gives him his own face before he goes to his son.

**After Petros played, 23 December.** Athena now changes shape on the line that brings her light and sound. The pause menu can show the frame rate, as in the main game. Shadows are redrawn about half as often on the way up.

**The arrival, again.** Petros missed the charm of the main game’s crossing. The three fades to black are gone. One look now goes from the fire to the ship, into the bay as day breaks, and back up the hill ahead of Telemachus.

**Open.** Petros has not said how the reunion landed.

## A day at the farm

23 December 2026 · Issue #59 · [Experiment 015](experiments/015-a-day-at-the-farm.md) · Rule change, on the climb

**Decision.** Petros chose “Explore freely, you choose the night”. The list, the three actions and the rope are gone. Eumaeus, his prayer, the fire and the farmhand stay.

**What changed.** The climb no longer stops at the bread. Where people stand decides who hears: a name said beside the farmhand sets off down the road with him, and the same name under the big tree does not. Night falls only when Odysseus says he will stay by the fire. This also settles #34, because there are no options left to explain.

**Homer, inference, invented.** Labelled beat by beat in the experiment note. The tale, the prayer, the cloak and Eumaeus asleep outside are *Homer*. The farmhand is *invented*.

**Open.** Petros has not played it. Leaving for town early waits for #60.

## The climb from the beach to the farm

21 December 2026 · Issue #56 · [Experiment 014](experiments/014-the-climb.md) · Rule change, tested apart from the game

**Decision.** Petros chose “Build it, Athena leaves”: the disguise can only be taken on the beach, and she goes to Sparta for good once he climbs. This holds for the test. The live game still has the late disguise (#26).

**What changed.** A separate page at `climb/` in each preview (`src/climb/`, `narrative/climb.ink`). The beach, two ways up, the spring under Raven’s Rock, a headland over the suitors’ ship, and Eumaeus’s farm, ending at the bread. Nobody speaks until he walks up to them, and thoughts fade by themselves.

**Homer, inference, invented.** Labelled scene by scene in the experiment note. The second way up, the ledge, the reflection and the sight of the ship are *invented*.

**Evidence.** Scripted walks at phone size only.

**After Petros played it, 22 December.** “Very generic and empty.” The road and the farm were revised first: Homer’s walled yard and twelve sties, the herd outside, the day’s boar going down to the suitors, and terraces gone to ruin. The beach and the goat path are unchanged. He then found it “industrial”, without charm, so the twelve matching sties became five crooked round ones and the paving became worn earth. **Lesson:** accuracy in numbers can cost charm. Handmade, uneven and few comes first.

**The same night.** Evening light that follows his height, Homer’s olive and cave at the harbour, and a new palette. The palette comes from a painted picture Petros shared as “warm”. It is a guide for colour and light, not for detail: the blocky people and the reed roof stay.

**The goal Petros set, 22 December.** The wider world should reach the same charm as the smaller world in the main game. A side by side comparison led to green groves, fewer bare rocks, something handmade on each stretch, and goats, birds and a wordless first view of the palace on the goat path. **Lesson:** the small island is charming because no screen of it is without a tree, a made thing or a living thing. Hold every screen of the wide one to that.

**The same evening.** “Too many flowers, the path feels off and we are still not there.” The path had no edge and the ground was crumpled everywhere. **Lesson:** charm needs quiet ground. Paths with clear edges, stone steps where it climbs, wide meadows, and only a few drifts of flowers.

**Late evening, 22 December.** Petros chose sound by place and people who answer the face he chose at the beach. A king’s face frightens the people it belongs to, since only suitors look like that now. The goat boy carries it to the farm. This is the gossip idea in #28 and #29, tried small. Sound waits for the speaker button, and then plays even on a muted iPhone. The live game’s sound still stays silent there.

**The eighth pass.** Petros put the two beaches side by side and found the main one cosier. It is a small room: rock, steps, boat and water close on every side, and somebody’s roof at the top. The climb’s beach is now a cove like that, with a fisherman’s hut (*invented*) where the two ways part. **Lesson to test:** a wide world needs small sheltered places with open hillside between them.

**Tested with people, 23 December.** Petros had people play both. The climb is the winner: they liked the space and the exploration, and found the look as good or better. Walking felt wrong at times (fixed the same day) and some things looked out of their time. **Decided:** the climb becomes the way forward, Books 13 to 16 first, ending with the reunion (#57 to #61). The town, palace and bow are a later tranche. The look stays as it is until those are in place (#62).

**The pages around it (#58, polish).** The climb has the main game’s loading screen, a journal and a pause menu. The journal holds only what has happened, so it never reads as a list of tasks. From the pause menu he can go back to three earlier moments or start again, and both ask first. The restart button left the top of the screen, where a stray tap could end a journey.

**Open.** Which things looked out of their time, and what to borrow from the film *The Return*.

## A hilly Ithaca, seen in 3D

21 December 2026 · Issue #54 · Concept only

**Question.** Would the game feel less on rails if the island were a hill the player climbs?

**Prompt.** Petros: too many dialogue pop-ups and thoughts, everything too close together, and flat after the farm. The player should go up to see the town, further up to the palace, and up stairs inside it.

**What changed.** A separate page at `hills/` in each preview (`src/ui/hillStudy.ts`, `src/world/hill.ts`). It uses the game's own hut, houses, spring, palace court, Penelope's room, trees and people on one climbing road, with a short steep stair from the town to the palace. The playable island, story and timing are unchanged.

**Homer, inference, invented.** Rugged Ithaca, the spring on the way to town and the upper rooms are *Homer*. The heights are *inference*. The sites of town and palace, and the steep stair, are *invented*.

**Evidence.** Scripted page check at phone size only. The road is about 178 units, or 49 seconds at the playable walking speed.

**Open.** Petros has not seen it yet. How long the climb should be, what is found along it, and which conversations stay are all undecided.

## Thatch or clay on Eumaeus’s hut

**20 December 2026 · Polish · [#48](https://github.com/petroslafaz/odysseygame/issues/48) · Decided: tied reeds (C)**

Homer (Od. 14) gives the farm’s stone walls, thorn hedge, oak palisade, twelve sties and four dogs, but not the hut’s roof, so any roof is *inference*. Fired clay tiles are rare in Mycenaean Greece and become common only from the seventh century BC, on monumental buildings. A swineherd’s hut is more plausibly thatched. Petros chose C, tied reeds, so the playable hut now has that roof. This build also adds a comparison page of the clay roof and three thatch roofs (honey straw, weathered reed, tied reeds), seen from the hut, close to the roof and from the steps, in daylight and afternoon light. The island, story and random sequence are the same in every panel. The pots at the door keep the red. `?roof=tile|a|b` on the game shows another roof in a preview.

Open `roofs/` beside the preview link to compare them. Tied reeds say “humble and well kept”, and the palace should look materially different.

## Olive trees at Phorcys Bay

**20 December 2026 · Polish · [#43](https://github.com/petroslafaz/odysseygame/issues/43) · Awaiting Petros’s playthrough**

The old leaf clusters looked busy beside the limestone. Each of the 21 olives now has five to seven boughs, a different lean and a slightly different crown. Its position determines its shape, so it stays familiar on return. The paths, other plants, lighting and story stay the same.

[Play the original](https://petroslafaz.github.io/odysseygame/?arrival=shore) · [Play with the new olives](https://petroslafaz.github.io/odysseygame/h/polish-43-orchard/?arrival=shore). After the mist lifts, look from the cave up the stairs to the hut. Do the olives feel at home among the rocks?

| Before | New olive trees |
| --- | --- |
| ![Old olives beside the stairs](experiments/043/before.jpg) | ![New olive trees from the same spot](experiments/043/after.jpg) |

**20 December 2026 · Polish · Quieter grass and wild flowers · Awaiting Petros’s playthrough**

Petros found the grass busy beside the rocks, and the flowers along the stairs looked planted. Grass tufts now have four blades instead of seven and about half as many are scattered. The two neat rows beside the stairs are gone, leaving a few stray tufts. Flowers no longer sit in every seventh tuft. They grow in nine loose drifts of one kind, each with a stray or two, and never near the stairs or the path. Olives, paths, lighting and story stay the same. This builds on #43.

![Beach with quieter grass and no flower rows](experiments/044-after.jpg)

## Episode map

19 December 2026. Petros asked what episodes, scenes and beats exist. Added [episode-map.md](episode-map.md): every scene and beat, labelled Homer, inference or invented. Episodes 13 to 16 are read in full; 17 to 21 are a skeleton to expand when those episodes are reworked.

## Craft vocabulary

19 December 2026. Petros noticed that "improve the narrative" leaves too much to interpretation. Proposed and added: story terms, story versus narrative, Schell's Elemental Tetrad and a feedback-to-discipline table in the [glossary](design-principles.md#craft-vocabulary); Emotion, Character Transformation and The Story Machine as optional [lenses](working-method.md#design-lenses); and an intake rule in CLAUDE.md (Where, What, Why, How, Preserve). Beat now means an event within a scene. Open: Petros to confirm after using it.

## Ink becomes the one source (Books 13 to 16 done)

**19 December · Step 1, the beach (preview)** · Hypothesis: if Ink alone writes the story, the headless tests and Petros's story-only playthroughs in Ink use exactly what the 3D game shows. The beach (shore, the mist lifts, hide the gifts, return to Athena, a stranger, the dogs, the gate) now lives in `narrative/homecoming.ink` as tunnels. `src/story/script.ts` copies state in, runs a scene and returns the lines and choices; `story.ts` no longer holds that text. `narrative/Ithaca.ink` includes the same file, so Inky plays the same words. The Eumaeus welcome and first-question pilot moved into the same file (`eumaeus.ink` is gone). Preserve: every word, choice and consequence. Check: `tests/logic/beach.test.mjs` compares 448 states against a snapshot made from the v0.13.3 TypeScript (`scripts/golden-beach.mjs`), and `test:agree`, `test:ink`, `test:story` and the browser suites pass. Next: the farm (step 2), then Telemachus and the journal (step 3). Judged by: Petros plays the preview and says the beach feels the same.

**19 December · Step 2, the farm (preview)** · The farm's opportunities (menu, prompts, hints, choice labels, results), its rules (listening, trust, wariness, proof, ending) and the farmhand rumour are now Ink functions in `narrative/homecoming.ink`. `src/story/farm.ts` and `rumour.ts` are thin calls that copy state in and out; `narrative/rumour.ink` is gone. `Ithaca.ink` runs the farm through the same functions, so its hand-written farm knots are deleted. Preserve: every word, choice and consequence. Check: `tests/logic/farm.test.mjs` walks all 6,089 reachable farm states (109,602 transitions) from six ways of arriving and compares menu, words, result, hidden state and journal with the frozen v0.13.3 code in `tests/logic/oracle/`. Zero differences. Judged by: Petros plays the preview and says the farm feels the same.

**19 December · Step 3, Telemachus and the journal (preview)** · The cloak, the crossing, Telemachus's arrival, the confidence, the vision of Athena, the reveal, the embrace, the missed reunion, the five endings, the farm and Telemachus impressions and the book-by-book comparison with the poem are now Ink in `narrative/homecoming.ink`. The old scene code in `src/story/story.ts` is deleted; it keeps only the stage order, the clock and staging. Chapters 13 to 16 now have one source, read by the 3D game and by `narrative/Ithaca.ink`. Preserve: every word, choice and consequence. Check: `tests/logic/story-ink.test.mjs` takes every farm state at nightfall into each later stage and compares scenes, choices, the journal and the impressions with the frozen v0.13.3 code (38,496 comparisons, zero differences); `test:agree` now plays 20 routes from the beach to the ending in both. Open: the palace, night, morning, audience and contest episodes still live in TypeScript. Judged by: Petros plays the preview and says the first three chapters feel the same.

## One baseline on main

**18 December · v0.13.3 on `main`** · Petros decided that v0.13.3 (`503c37d`, the beach, stairs and farm) is the visual and game baseline, and that The Awakening (v0.14) is shelved. `main` now carries that game together with the process documents, CI and CLAUDE.md, so new work starts from the game we prefer. The Pages builds, including `/awakening/`, stay where they are.

**Changed with it.** Each preview under `/h/<branch>/` keeps its progress in its own save slot, because every build on Pages shares one browser origin. The main game page is published only after all test suites pass. Branch previews still publish right after the build. The old v0.10 farm-clock test no longer matches the farm, so CI now runs the living farm, The Stranger, The Face of a King and Story desk checks instead. The game design lenses from PR 3 are on `main`, in the principles and working method.

**Ink and 3D now checked against each other.** `narrative/Ithaca.ink` is the standalone story of v0.13.4 (from `experiment/ink-player`). `npm run test:agree` plays five beach routes through it and through `src/story.ts` and `src/farm.ts`: climbing at once, climbing with the gifts on the sand, climbing mid-hiding, climbing in your own face after hiding them, and taking Athena's disguise. Each is followed to the farm with the gate scene and farm errands. After every step the hidden state (own face, gifts hidden, suspicion, Athena met, farm consequences) and the words must match. It runs in CI with the `palace` suite, so `main` publishes only if it passes.

**What the check found.** Astra's "Athena disguised you on the steps" came from the old farm study (`?farm`), which had no own-face start. Petros decided Athena never disguises you unasked, so the farm study now climbs in your own face too, and the check treats it like the other modes. Two differences are held on purpose and fail the test if they change: The Stranger (the main page) plays the older gate scene ("Quick thinking, stranger") that Ink does not have, and Ink offers "Climb as I am" after Athena has already changed the face, while the game moves straight on. Decide later whether to align or retire them.

**Still open.** The unseen-gifts Ink and the gifts experiment are not on `main`, so the check does not cover them yet. The gifts experiment is rebuilt on this baseline next.

**18 December · Ink drives the farmhand rumour (preview)** · The first place where Ink, not TypeScript, decides what happens in the farm world. When Odysseus speaks his name aloud, the world says whether the farmhand is in earshot and `narrative/rumour.ink` decides he has overheard. When the action ends, Ink moves the rumour on to town, and the watcher on the road walks toward the gate because `chapter.word` becomes "spread". The journal line "Word in town" is an Ink function. `src/rumour.ts` is the one place that copies state in and out. Hypothesis: Ink can own world-facing consequences while TypeScript keeps positions and movement. Checks: `tests/logic/rumour.test.mjs` compares all 64 combinations with the old TypeScript rules, `npm run test:agree` now also compares the journal line 58 times against `Ithaca.ink`, and the farm browser suites pass. No story text changed. Judged by: Petros plays the preview and says whether the farm feels the same.

## The whole story in one Ink file

**16 December · I15 · v0.13.4** · [Play the story](https://petroslafaz.github.io/odysseygame/story/?v=0.13.4) · [Ithaca.ink](https://petroslafaz.github.io/odysseygame/story/Ithaca.ink) · [Compiled JSON](https://petroslafaz.github.io/odysseygame/story/Ithaca.json) · [Source and checks](https://github.com/petroslafaz/odysseygame/tree/experiment/ink-player/player)

Petros wants to test the story independently in an Ink player. Can you follow the consequences of an early decision without walking through the island again? Start at Phorcys Bay for the full run, or use **Chapters** to compare Eumaeus’s two welcomes. The phone reader saves locally and **Undo** takes back one choice.

**Scope.** This is a standalone copy of the v0.13.3 story at `503c37d` through the Book 21 contest. It follows the game’s jump from Book 17 to 19. Travel and observation become choices. Later starts supply a past. Earlier farm dialogue is separate. Edits, drafts and saves do not sync with the 3D game.

**Scripted checks.** The inkjs compiler produced no warnings. Across 320 seeded runs and targeted routes we reached all 37 chapter outcomes, including eight contest endings. We checked selected farm and contest choices against the simulation. In Chromium on the public page, both downloads matched the build. Reload, undo, Argos, and declaring your name with and without your son’s backing passed at phone size. We also checked the ending on a laptop layout. Review on Petros’s phone and in his own Ink player remains open.

## Story desk on a phone

**16 December · I15 · v0.13.3** · [Open Story desk](https://petroslafaz.github.io/odysseygame/ink/?v=0.13.3&arrival=A&desk=1) · [Arrival A](https://petroslafaz.github.io/odysseygame/ink/?v=0.13.3&arrival=A) · [Arrival B](https://petroslafaz.github.io/odysseygame/ink/?v=0.13.3&arrival=B) · [Beach](https://petroslafaz.github.io/odysseygame/ink/?v=0.13.3&arrival=shore) · [Screens and test record](experiments/013-ink.md)

Petros reviews mainly on a phone. **Pause → Story desk** shows why Eumaeus’s words change, previews the consequences of naming yourself and lets you try a local rewrite. In **First choice**, switch between **No disguise** and **Disguise later** with **Reveal my name** selected.

Ink now supplies the welcome and first yard conversation. In 24 scripted comparisons, the text, choices, journal and game state matched v0.13.2 through the farm ending. This build has separate saves. Drafts stay in this browser. The producer’s review is still open.

## Two places by the fire

**16 December · v0.13.2 fix** · [Arrival A](https://petroslafaz.github.io/odysseygame/reflection/?v=0.13.2&arrival=A) · [Arrival B](https://petroslafaz.github.io/odysseygame/reflection/?v=0.13.2&arrival=B) · [Source](https://github.com/petroslafaz/odysseygame/tree/experiment/fireside)

**Producer report.** Petros saw Eumaeus walk into Odysseus as night fell. Odysseus stopped within reach of the hut. Eumaeus then headed for a fixed spot inside that same area.

**Try it.** Choose **Options → Rest at the hut → Rest until morning**. The close-up now waits for a guest on the left and a host on the right. They hold those places through the cloak exchange. The preview keeps the existing saves, dialogue and action costs.

<details>
<summary>Nightfall before and after, reproduced on an emulated phone</summary>

<img src="experiments/013/nightfall-before.jpg" alt="Eumaeus partly hidden behind Odysseus at nightfall" width="260"> <img src="experiments/013/nightfall.jpg" alt="Odysseus and Eumaeus facing one another beside the fire" width="260">

</details>

**Scripted checks.** The story suite passed. Mobile Chromium passed both a direct rest in portrait and a return from the well in landscape with a checkpoint reload. The test measures the horizontal gap between the characters at the rest prompt, at nightfall and during the cloak exchange. Run it with `FIRESIDE=1 FACE_OUT=/tmp/ithaca node tests/browser/face.mjs` after `FACE_OUT=/tmp/ithaca npm run standalone`. This covers the fireside scenes. Movement elsewhere still needs its own checks.

## Whose thought is it?

**16 December · I14 · v0.13.1 preview** · [At the table](https://petroslafaz.github.io/odysseygame/reflection/0.13.1/?v=0.13.1&arrival=A) · [Other arrival](https://petroslafaz.github.io/odysseygame/reflection/0.13.1/?v=0.13.1&arrival=B) · [From the beach](https://petroslafaz.github.io/odysseygame/reflection/0.13.1/?v=0.13.1&arrival=shore) · [Previous version](https://petroslafaz.github.io/odysseygame/face/?v=0.13&arrival=A) · [Source](https://github.com/petroslafaz/odysseygame/tree/experiment/reflection)

**Producer feedback.** Petros heard “Your son Telemachus” as Eumaeus continuing to speak. That could give away the disguise in the player's mind.

**Try it.** Tap Continue twice. Eumaeus finishes speaking. After a 340 ms pause, a parchment card fades in over 180 ms. Odysseus wonders in his own voice whether he will recognise his son. A divider separates that private thought from the errand limit. No extra tap or turn. Reduced motion skips the transition. This preview has separate saves.

<details>
<summary>Speech and thought on a phone</summary>

<img src="experiments/013/speech.jpg" alt="Eumaeus speaking about his absent master in the dark dialogue box" width="260"> <img src="experiments/013/thought.jpg" alt="Odysseus thinking privately about his son above the errand instructions" width="260">

[Landscape view](experiments/013/thought-wide.jpg)

</details>

**Scripted checks.** Both arrivals reached free exploration with the clock unchanged. The story tests passed. Mobile Chromium covered a rapid second input, reduced motion, narrow portrait and landscape. These checks verify presentation and timing. Ask a fresh player “What did Eumaeus say, and what does he know about his guest?” before explaining the design.

## The Face of a King is playable

**15 December · I11 · [Arrival A](https://petroslafaz.github.io/odysseygame/face/?v=0.13&arrival=A) · [Arrival B](https://petroslafaz.github.io/odysseygame/face/?v=0.13&arrival=B) · [Start on the beach](https://petroslafaz.github.io/odysseygame/face/?v=0.13&arrival=shore) · [Test record](experiments/013-the-face-of-a-king.md)**

Both visitors get bread. The same welcome can now lead to news of Penelope or a chance to prove your identity in private. A later disguise preserves the memory of that meeting. The earlier experiment remains playable.

Scripted tests reached all five farm outcomes across the two arrivals. All ten blind AI readers of the mobile captures said they would approach Eumaeus first. His optional reply now mentions a place where the conversation could continue. Human discovery and replay remain open.

## The Face of a King

**15 December · I11 · [Proposal for v0.13](experiments/013-the-face-of-a-king.md)**

Petros asked what Odysseus loses by giving up anonymity. Try a single welcome over bread. In disguise, a guest might hear a confidence sooner. In his own face, Odysseus might gain a private chance to prove who he is. Can players predict what they would gain and lose on the other path? The v0.12 experiment remains open.

## Experiment costs

**15 December · Working method** · [Model settings and usage](working-method.md#model-settings-and-usage)

After the interrupted v0.12 visits, we could recover the routes but could not verify the models or token spend. Future experiments request High for design and implementation, Medium for expert reviews and Low for blind visits. Each batch records available usage and any gaps. The v0.12 costs remain unknown.

## The Stranger is playable

**15 December · I11 · [Play A](https://petroslafaz.github.io/odysseygame/stranger/?v=0.12&trial=A) · [Play B](https://petroslafaz.github.io/odysseygame/stranger/?v=0.12&trial=B) · [Test record](experiments/012-the-stranger.md)**

Climb without asking the shepherd and you arrive as yourself. Disguise affects who can overhear you. Eumaeus offers bread either way. A return to the shore is free and cannot undo a disclosure. Only B adds a second look from the farmhand. Both shift the portrait camera slightly to keep the listener in frame at the top step.

Scripted checks reached all five farm outcomes. A first disguise protected against the rumour while leaving doubt and the missed reunion possible. Keep the comparison open until fresh human players try it.

In the [ten blind AI visits](experiments/012-the-stranger.md#blind-ai-visits), only two B visitors reached the farm in their own face. Neither mentioned the second look. Still captures could miss a brief gesture. In the human test, listen for what players noticed before they turned back or pressed on.

## What did the player mean to do?

**15 December · I10 and I11 · Design process pilot**

Keep one question per experiment. Record the hypothesis before building, invite three independent reviews and try five blind motivations alongside the existing audience tasks. Petros decides after human playtests.

**[011 · The Living Farm](experiments/011-living-farm.md)** — Two AI players missed the reunion. One chose the cost in Options. One tried to speak to a stranger and walked into town. Two others avoided a witness by listening to the prayer first. Nobody spoke at the well. The three reviews and five visits raised two follow-ups, I12 and I13. Human discovery remains open.

**[012 · The Stranger](experiments/012-the-stranger.md)** — Keep the stairs open. Test whether one visible second look helps a player predict who might recognise them. Record why they turn round or continue. A deliberate risk counts as agency. At the time of this proposal, no gameplay or release had changed.

## The Stranger

**15 December · I11 · Producer feedback and a proposal for v0.12**
Original proposal, followed by the [public experiment](experiments/012-the-stranger.md).

### What Petros noticed

The opening moves too fast. Being able to walk straight to the farm feels good, and the coastal stairs are one of the best parts of the game. Keep them open. Give the player a reason to come back down.

The game explains the consequences of a choice. Would a player feel them before the explanation appears? If Odysseus skips Athena, who sees him? Why would Eumaeus distrust him? Could he disguise himself later, before town or the palace?

### What happened before v0.12

On the [early climb](../src/story.ts), Athena still disguises Odysseus. The gifts stay in view and suspicion rises. The player never gets to experience arriving as himself.

The [farm rules](../src/farm.ts) let the player ease suspicion by hiding the gifts or repairing the pen. Eumaeus trusts a guest who helped him and raised no remaining doubts. Skipping Athena need not cost his friendship.

**To reproduce**, start on the beach in v0.10 and climb without speaking to the shepherd. Check the journal at the farm. The direct v0.11 playtest starts after that choice.

### What to try first

Keep the same stairs, errands and clock. Change what happens when the player climbs before meeting Athena.

| Player choice | What the player might notice |
| --- | --- |
| Accept Athena’s disguise | The farmhand carries on with his work. Eumaeus makes room for a stranger. |
| Climb as yourself | The farmhand sets down his basket and watches. Eumaeus glances at him before speaking. |
| Return to Athena, then climb again | The same man looks up briefly and goes back to work. The player can see what the disguise changed. |

Let the player keep going after either arrival. Show the reaction first and keep a short explanation in the journal for anyone who wants it. Walking, looking and changing one’s mind stay free.

**A trade-off to test** — A familiar face might make it easier to persuade an old friend and harder to pass unnoticed. Keep four questions separate.

| Question | Evidence in the scene |
| --- | --- |
| Will Eumaeus welcome me? | He offers food and shelter even when he doubts the stranger. |
| Does he trust me? | He shares something about the household in confidence. |
| Does he recognise me? | He believes this is Odysseus. |
| Will he help me? | He takes a risk or promises a way into the palace. |

**Still open** — Can Athena meet him again in the grove? Could Eumaeus lend clothes that fool strangers but leave his face familiar? How far can he go undisguised? Does a witness remember the face after the disguise changes? Test the return to the beach first.

**Homer’s account** — Athena disguises Odysseus before he visits the swineherd in Book 13. Eumaeus welcomes the stranger in Book 14. Odysseus shows Eumaeus and Philoetius his scar in Book 21. An undisguised first visit, an early recognition and a later choice of disguise are game inventions. Compare them only after the player reaches the relevant scene.

### How to tell whether it works

Give a fresh player this prompt without mentioning Athena, a disguise or the way back.

> You’ve been away for twenty years. You want to know whether it’s safe to go home. Where would you go first?

Record the first place they choose and the first reaction they notice. Before they open the journal, ask “What do you think just happened?” Then ask what they might do differently. On replay, can they predict who will behave differently and why?

A player who understands the danger and deliberately keeps walking has made a meaningful choice. Count that separately from missing the clue. If returning to Athena feels compulsory, revisit the design.

## The Living Farm

**14 December · I10 · [Published playtest](https://github.com/petroslafaz/odysseygame/commit/f3145b0)**
The regular game remains v0.10. The farm has a separate save.

**Question** — Can the same words land differently because of where you stand?

The farmhand in a straw hat can overhear an early claim in the yard. Beyond the olives, a well offers privacy. The portrait camera keeps the listener visible. Nearby labels, a trail of stones, Eumaeus’s chores and the changing light help the player read the scene.

| Matched run | What happened |
| --- | --- |
| Reveal your name in the yard, then listen in the grove | The farmhand carries the story to town. A suitor comes closer. The run ends in *A dangerous rumour*. |
| Reveal your name at the well, then listen in the grove | Eumaeus still doubts you. The farmhand hears nothing. The run ends in *An uneasy alliance*. |
| Repair the pen, then show the scar by the well | Eumaeus recognises you. Bread for two remains when you return. The run reaches *A trusted household*. |

**Checks** — Scripted simulations reached all five farm endings. A phone-sized browser reached the well with one tap on the stones and all three actions left. Reload restored the discovery. The five scripted persona routes completed. The earlier beach save problem remains open under I02.

**What we still need to learn** — Can someone find privacy unaided and explain who heard them? Several visual changes landed together. We cannot attribute discovery to one cue or infer enjoyment from a scripted run.

**Delivery decision** — Private previews repeatedly required sign-in on the producer’s phone. Use a separate GitHub Pages path for approved playtests. Verify the link in a signed-out mobile browser and preserve the previous build.

## Open ideas

These IDs carry forward the 13 December tracker. The spreadsheet’s version targets were provisional. I10 became the v0.11 experiment. I01 remains a separate question.

| ID | Player need | Next check |
| --- | --- | --- |
| I01 | Niko · Recover after leaving early | Test the village journal clue below. Can players send word unaided and still name another route? |
| I02 | Maya · Resume a short visit | Save after hiding the gifts. Reload at “Return to Athena” without replaying the shore. |
| I03 | Maya · Understand the bay | Offer a short note after the cave. Can the player retell a detail and distinguish the imagined setting from modern Ithaca? |
| I04 | Eleni · Explain a departure from Homer | Offer Book 14 after the dogs. The scripted route found it at tap 61. Keep reading optional. |
| I05 | Alex · Find the old dog | Try a spoiler-free scene index. Argos stays at the palace entrance, too weak to stand, as in Book 17. |
| I06 | Alex · Know what they played | Label supplied history “Story so far”. A palace start currently credits the player with an unplayed reunion. |
| I07 | Sam · Predict who will speak up | Distinguish backing a guest’s turn from vouching for his identity. Ask who will support the claim before replay. |
| I08 | Family · Recognition after the contest | Give Penelope a test of her own. Review Books 22–23, earlier disclosures and classroom suitability. |
| I09 | Island · Restore peace | Review Book 24. Separate recovering the palace from reunion with Laertes and peace on Ithaca. |
| I10 | Farm · Find privacy | Observe fresh players on v0.11. The scripted routes work. Human discovery remains unmeasured. |
| I11 | Opening · Feel the cost of skipping Athena | Compare the two arrivals and a return visit. Preserve the open stairs. |
| I12 | Farm · Know when a walk commits me to leaving | Compare approaching the man by the pen with taking the road from Options. Can a player predict when the reunion will be lost? |
| I13 | Farm · Know whether proof is still possible | After a doubted claim and a repair, reconcile the prayer with the available actions. Decide between a second chance and a clear refusal. |
| I14 | Farm · Tell what others can hear | After the welcome, can a player say whose son is expected and whether Eumaeus mentioned him? |
| I15 | Producer · Review the story on a phone | Can Petros compare two choices and try a line in context without changing his run? |

**I01 study** — In A, the journal mentions an unnamed messenger. In B, change only that line to “The weaver might know who carries messages to Telemachus.” Keep the road notice, map, markers and costs fixed. Try three fresh players per version. Record help given and whether the flock route still feels available.

## Build history

The first eleven rows come from the tracker and Git history. Outcome counts belong to each episode. See the [player guide](../guides/playing.md) for chapter details and the [development guide](../guides/development.md) for release checks.

| Build | Revision | What changed |
| --- | --- | --- |
| First walk | `8675ff5` | Explore the shore and farm, talk and open the journal. |
| Mobile | `bd95838` | Landscape controls and GitHub Pages releases. |
| v0.2 | `8053da0` | Dusk, zoom and a following dog. The Argos placement was corrected in v0.7. |
| v0.3 | `de640e4` | Trust and identity affect a warning for Telemachus. |
| v0.4 | `4031137` | Compare the journey with Books 13–16 in the journal. |
| v0.5 | `aae38d4` | Three farm actions, a rumour and five outcomes. |
| v0.6 | `35a4e2c` | Village loyalties and six palace arrivals. |
| v0.7 | `74f5c28` | Argos at the palace and five feast outcomes. |
| v0.8 | `aa8a510` | Penelope, the scar, six nightfall outcomes and an optional frame counter. |
| v0.9 | `f2f277a` | Seven dawn outcomes shaped by witnesses and omens. |
| v0.10 | `b621137` | Open routes, cast reminders and eight contest outcomes. The story ends before Book 22. |
| v0.11 | `f3145b0` on Pages | The Living Farm playtest runs alongside v0.10. |
| v0.12 | `6685bbb` on Pages | The Stranger tests the same early climb with and without a visible reaction. |
| v0.13 | `be22dbb` on Pages | The Face of a King compares two welcomes and keeps a separate full beach start. |
| v0.13.1 | `a68ece7` on Pages | Private thoughts have a pause and a labelled parchment card. The farm guidance sits separately. |
| v0.13.2 | `039008d` on Pages | Odysseus and Eumaeus stand apart when resting at the hut and asking for the cloak. |
| v0.13.3 | `5c442f4` on Pages | Ink pilot and in-game Story desk for Eumaeus’s welcome and the first yard question. |
| v0.13.4 | `c993fa0` on Pages | Standalone Ink story, compiled download and phone player with undo and resume. |

## How to update

Keep design decisions here. The original tracker remains useful for anonymous session rows. Link findings to the same idea IDs. Keep personal details out of this public log.

For each design discussion or build, add a dated entry above the older ones. Record the player question, what prompted it, what changed or is proposed, what evidence exists and what remains open. Link the playable build and revision when available. Preserve earlier reasoning when a decision changes.

Separate producer observations, scripted checks, AI reviews, blind AI visits and human playtests. For sessions, score **Find**, **Explain** and **Choose** separately. Use 2 for unaided, 1 with a hint, 0 for unable and a blank for unobserved. Summarise the findings here. Petros decides what ships.

### Sounds for taps, speech and thoughts (#39, polish)
**Question.** Does a short cue on every tap, spoken line and thought make the game feel more responsive, and does the inner voice read as different from speech? **Prompt.** Petros asked for a nice sound on clicks and on dialogue and thought popups. **Change.** Made in code in `src/sound.ts`, no audio files, and only when the player has sound on. Buttons give a soft plucked lyre note. The two answers use different notes of one pentatonic scale. A spoken line gets a low wooden tap pitched by speaker, with Athena brighter. A thought gets a quiet breath of air, softer than speech. The Next button makes no tap of its own, because the new line has its cue. Story, choices and timing are unchanged. **Evidence.** Scripted run with sound on: cues fire, no console errors. Petros has not heard it yet. **Open.** Whether it is engaging or tiring after a few minutes. A journal cue (two rising notes) and the order of notes for choices are not built.

### Athena's mist hides Ithaca until she names it (#35, rule change)
**Question.** Why can Odysseus not recognise his own island, and why can he not just leave? **Prompt.** Petros: the mist was a thin tint that vanished at once, and the words never said why. **Change.** Before the reveal the beach reads "An unknown shore". A mist closes in around Odysseus and thickens beyond a few steps. He wakes thinking the Phaeacians have cheated him, and hides his feelings when the shepherd says "Ithaca" (*Homer*, 13.187 onward). The way up is hidden: no "Climb now · Leave the gifts" before the reveal, and walking at the steps says the way is not visible. On Athena's "Look again" the mist thins and the bay is named. She says she covered the land so that he could not know it and she had time to tell him everything, and later that he must tell no one, even Penelope, until the suitors have paid (*Homer*, 13.191 onward). Lifting at the reveal and not after the cave is sealed is an *inference* for agency, decided by Petros. The standalone story drops the same climb choices. **Evidence.** Scripted checks only: the beach golden, the later-scene parity, the 3D and Ink agreement and the story tests were updated on purpose (the earliest climb route is gone, and the Book 13 journal notes mention the mist). Petros has not played it yet. **Open.** Whether the mist should be heavier or lift in stages.

### Ink: the last hard-coded beach strings (step 4)
The skiff label and thought, the other two scenery thoughts and the journal's one-line note lived in `src/main.ts` and were typed again in the standalone story. They now come from `homecoming.ink` (`scenery_label`, `scenery_text`, `journal_note`), and the standalone calls the same functions. Wording is unchanged.

### Story-only reader and one Ink file
`npm run story` writes `site/story/`: `Ithaca-single.ink` (one file Inky opens directly) and `index.html` (a browser reader of the same story, no 3D). CI rebuilds both and publishes them beside the game, so they follow `main` and every preview: `<game url>/story/` and `<game url>/story/Ithaca-single.ink`. Raw `homecoming.ink` is a library and shows "End of story" alone in Inky.

### Story map in place of the reader (#115, tooling)
`story/` beside the game used to play the older game's text, so Petros read words that the main game no longer has, and found plain text hard to follow. It is now a map of the main game from the beach to the word from Penelope. Tapping a scene shows its lines, and another answer marks every later scene that changes. The game doesn't link to it, because it gives the story away. `npm run story` builds it, and still writes `Ithaca-single.ink` of the older game for Inky.

### Words appear one at a time (#67, polish)
**Question.** Does revealing each word in turn invite the eye to read, where a whole box at once invites a tap past it? **Prompt.** Petros: the text appears in one go, which invites the player to move on; one word at a time over 1 to 2 seconds would draw the eye along the line, not letter by letter. **Change.** Speech, asides and sights reveal word by word over 1 to 2 seconds. The pace follows speech: longer words are held a little, and commas and full stops leave a pause, each line eases in and out, and each word fades in softly instead of popping on (Petros found an even pace monotonous). All words are in place from the start, hidden, so nothing reflows. A tap during the reveal shows the rest, and a second tap moves on. Choices appear only when their line has finished. Wording, choices and consequences are unchanged. **Evidence.** Scripted climb checks, updated to wait out the reveal. Petros has not played it yet. **Open.** Whether 1 to 2 seconds is right on a phone.

- Road to town, after Petros's first play: the houses by the road and on the hill now copy the fisherman's hut (rough plaster, tied-reed roof, plain door), set back from the road with doors toward it. No blue shutters or bright laundry. The tree on the road moved off it.

- Road to town, second play: Melanthius's scene is now all tappable boxes (the boot, Odysseus's answer, Eumaeus's prayer, Melanthius's parting), so nothing flashes by as he walks off. The woman and child wait beside the wall, off the road. The little offering table at Arethusa's spring is gone (it had no one who used it).

- Farm, after Petros's play: the red-and-cream striped awning is plain undyed cloth, and the pigs are cut to a handful that barely drift (they stand and root rather than slide).

- Trees that hide Odysseus from the camera now fade smoothly (true transparency) instead of the dotted see-through (src/climb/seen.ts). Petros chose the soft fade on Dec 25.

- Test link `?from=spring` starts the morning of setting out a few steps below Melanthius's spring (src/climb/from.ts).

- Text boxes have two looks (Petros chose, Dec 25): the dark box for other people, with their role under the name (from src/people/people.ts), and the parchment box for what Odysseus thinks or decides. Odysseus's role reads "You · King of Ithaca", or "A beggar on the road" while disguised.

- How a line of text is shown (Petros chose, Dec 25): plain floating text for Odysseus's passing thoughts, a small bubble (aside) for others speaking in passing, the dark box for a real conversation with a choice in it, the parchment box for his decisions. In Book 17 the lines after the choice at the spring (Eumaeus's prayer, Melanthius's parting) and the "marked" branch are bubbles. Earlier books still use boxes for some passing talk; ticket #70 covers the rest.

- The spring, when he left the farm alone (#99, fix): Melanthius spoke to Eumaeus and Eumaeus prayed, though he wasn't there. Now Melanthius turns the same insults on the beggar (*invented*), and Odysseus thinks the prayer to the Nymphs himself (*inference*, from Od. 13). The kick, the two answers and what the town makes of them are unchanged, and so is the road with Eumaeus. `?from=alone` starts a few steps below the spring.

- Shorter boxes and name plates (#103, polish): Petros found four lines of talk too much on a phone. Seven boxes took four lines at 390 wide. All are now three at most, with the same meaning, and `tests/logic/climb.test.mjs` keeps it so. The second line of a name plate is a few words ("Athena / Goddess, your friend").

- Farm or town (#90 and #92, rule change): Athena now says how things stand and gives no orders, and the road to town is open from the beach. Going straight there costs him his strength (he staggers at the stool), his friend and his son (an empty place in the hall). He can turn back until the court. `?from=fork` and `?from=straight`. See [023](experiments/023-farm-or-town.md).

- The hall, after a Codex playtest of PR 106: Antinous now boasts to Eurymachus and names Telemachus, so he no longer seems to answer a thought. If Odysseus walks out while the hall is being told, the rest waits until he comes back in.

- The Phaeacians’ gold (#28, rule change, [experiment 022](experiments/022-gold-on-the-beach.md)): the chest holds gold cups, a dish and folded cloaks with a bronze tripod, and no coins (Petros, Dec 26). Left on the beach, it reaches the hall first: the weaver talks of it, Medon and Melanthius expect a stranger, and Antinous drinks from the cup and links it to the beggar (*invented*; Petros chose this price). Athena says what the gold would give away and no longer orders him to hide it. `?from=gold` and `?from=goldhall` start with it left behind.

- Frame rate on the hill (#121, fix): Petros's iPhone fell from 60 to about 48 FPS on the hill. The soft fade of 25 December had made every tree on the island see-through, which three.js draws twice. Now only the squares of leaves between Odysseus and the camera are, and the rest are solid (src/climb/seen.ts). The fade looks the same.

- The court’s purpose (#90, rule change): he no longer looks for a maid to carry a message to Penelope. He wants to know who in his house is still his, and Penelope sends for him herself, as in Homer. After Petros played it, speaking to the maids came out (this replaces the wrong maid of #81): the stool has the hall to itself, and then the queen’s maid comes to him. Eumaeus says how things stand and gives no orders. See [024](experiments/024-who-is-still-mine.md).

- What people call him fits his face (#112, fix). In the first playtests with fresh players, one was spoken to as a beggar in the palace; we read it as a player who had kept his own face. The court and the hall were written for a beggar only. Now a man with his own face is a stranger who looks like a lord there (*invented*: in Homer he only comes as a beggar), and his answer to Antinous is that his looks are better than his manners, and that he wouldn’t give a guest salt (*Homer*, Od. 17). Choices and consequences are unchanged. Reading whole journeys (an AI reading) found more: Eumaeus now notices when the stranger he left has another face, Telemachus in the hall knows a man he has already met, and he only “was wrong about you” if he doubted you. `npm run paths` prints the journeys, and `tests/logic/paths.test.mjs` walks them all. After a rumour, Telemachus no longer promises another way in, because there is only the main gate: he says the gate is watched, and to let them see only a beggar (*invented*).

- A lord in the hall gets a chair, and loses Penelope (#119, rule change, [experiment 025](experiments/025-a-chair-for-a-lord.md)). Petros, Dec 27: “what is the risk of arriving to palace as Odysseus if I still get to talk to Penelope?”, and the stool was for a beggar, not an equal. He chose “A chair, but no Penelope”. Antinous takes a man with his own face for a rival, seats him, asks who he is and has him watched. His other man stands at the stair, so the queen’s maid turns back (*invented*). The beggar’s hall is unchanged. `?from=lord`.

- A diamond over whoever has something new to say (#120, rule change, [experiment 026](experiments/026-a-diamond-over-whoever-has-news.md)). A fresh player asked for a diamond or an exclamation mark over people, and others didn’t know what to do or what they had missed. On the beach, in the court and in the hall, a small gold diamond stands over people he hasn’t heard yet, two at most, and goes once he has. It says that there is something there, never where to go next. A preview for Petros to judge.

- Warnings that can be read (#111, [experiment 024](experiments/024-warnings-he-can-hear.md)): Petros watched three players. They missed what a choice would cost, because the text came and went, and the stone left the cave half open. A thought used to go 1.4 seconds after it came if he was walking. The few lines that warn now stay until they can be read, are gold, and come with a little owl's call. Athena calls after him at the foot of the steps, while he can still turn round, and not once he has left. The stone fills the mouth of the cave. `?from=beach` starts as the mist lifts.

- A reload in the middle of a scene (#124, fix): the save kept the facts, which a scene changes line by line, but not that the scene was still playing. A page closed at the wrong moment lost the rest of the scene, and in four places the closing card with it. Now an interrupted scene is kept as if it had not begun, so he is put back where it started and it plays again. Words may be repeated, but a decision already made is not asked again: the scene goes on by itself from his answer when the page opens, also with someone he had walked up to, such as Athena (from Codex’s reviews, passed on by Petros, Dec 28). A card that was about to come still comes, and journeys already stuck go on. The journal names the farmhand only once Odysseus has met him. No words, choices or consequences changed.

- The compiled story is no longer stored (#126, tooling): `climb.json` was one long line, so two branches that changed the story always conflicted in it. npm now builds it on install and before each build and check. Nothing changes in the game.

- A way to tell that nothing changed (#127, tooling): before `src/climb/main.ts` is split, `npm run same-game` plays thirteen journeys, some of them interrupted, in the game as it was and as it is. It compares what can be seen and what is saved at every step of the clock (refined in Codex’s review, passed on by Petros, Dec 28). The recordings are thrown away. Nothing changes in the game.

- Saving in a file of its own (#127 step 1, tooling): what a save holds, how a scene that was cut off is kept and how older saves are mended moved from `src/climb/main.ts` to `src/climb/save.ts`, with checks of old saves that need no browser. Nothing changes in the game, and a journey already begun goes on.

- The camera in a file of its own, and a shorter plan (#127, tooling): how the view moves is in `src/climb/camera.ts`. What a scene wants seen (Argos, the two asleep, the stair from the chair) is a short list in `src/climb/main.ts`, so Penelope’s scenes can add theirs without touching the camera. Nothing changes in the game. After Codex’s review of the plan, passed on by Petros (Dec 28), only the court’s story moves as well before Penelope is built, and building her decides the rest.

- The story of the court and the hall in a file of its own (#127, tooling, the last of three steps before Penelope): what happens there, in what order, who has something to say, where Eumaeus stands and what must be seen moved from `src/climb/main.ts` to `src/climb/scenes/court.ts`. Nothing changes in the game. Penelope is built next, and building her decides whether anything else moves.

- Penelope by the fire (#136, episode, [experiment 027](experiments/027-penelope-by-the-fire.md)): after the maid’s word the hall empties, and Penelope comes down and asks the beggar who he is. He can tell the Cretan tale (*Homer*) or say his name. She doubts it, and Melantho carries it to the suitors (*invented*; Petros chose this, Dec 28). The clasp he remembers is not a quiz: he chooses whether she sees that he knows it. It ends as she calls the nurse. A man with his own face still can’t reach her (#119). A tap on anyone with a diamond now does what a tap on the diamond does: Codex found that a tap on Penelope herself walked him to her chair in silence. Petros played it and enjoyed it (Dec 28). `?from=dusk`.

- The nurse and the scar (#138, episode, [experiment 028](experiments/028-the-nurse-and-the-scar.md)): Eurycleia comes with the basin and knows him by the scar (*Homer*). He turns from the fire or stays in its light, and then covers her mouth (*Homer*), whispers, or lets her speak (*invented*; Petros chose this, Dec 28). Penelope doubts her, as in Book 23. If Melantho is still in the hall, she hears it. A gentle word wins the names of the disloyal maids, a rough one doesn’t (*inference*). She kneels nearer to us than he sits, and wears green on the hill, because in blue she blended with his cloak (Petros, Dec 28). `?from=nurse`.

- One prompt instead of two (#141, rule change, [experiment 029](experiments/029-one-prompt-instead-of-two.md)). Petros, Dec 28: the diamond and the box at the foot of the page ask for attention in two places, and a thumb may hide the box. Beside the shepherd, Athena or the gifts, the words now stand on the person or the chest, in place of the diamond, and the box is gone. It began on the beach. Petros liked it there, and on the road and at the farm, and asked for the court and the hall before it goes into the main game. `?from=shore`, `?from=beach`, `?from=fork`, `?from=farm`, `?from=courtyard`, `?from=dusk`.

- One entry per person (#153, polish): the names over people’s heads and the Journal’s Who’s who were two lists in the Ink story, and the second lacked Melanthius, Medon, Antinous, Melantho and Eurycleia. Now each person has one entry, with a line on what they make of Odysseus that follows the story’s facts. It says only what he has seen or been told, never whose side anyone is on. People the story turns on come before those he passes. The Journal’s history now covers the court and the hall, and the story map shows what people know by the end of each scene. The few words beside a speaker’s name come from the same entry, so Penelope is “Your wife” there too, and no longer “Your wife · Queen of Ithaca”. Petros, Dec 29: “I want one definitive place for content”. No scene, choice or consequence changes.

- Places, prompts and the last card’s words in Ink (#155, polish): each is written once, in `narrative/climb.ink`. The top of the page, the Journal and the story map had three lists of places that disagreed. The Journal now says “The hill”, “Eumaeus’s farm” and “Below the palace walls”, as the top of the page does, and the map says “Phorcys Bay” and “The court”. Where he stands is still worked out by the game. The map’s titles for people come from their entries too, and four titles that no longer fitted are new: “The Phaeacians’ gifts” (was “The gold”), “Melanthius at the spring” (he doesn’t kick a lord), “Bread at the tables” (a lord doesn’t beg) and “Word from Penelope” (since #90 she sends for him).

- The story map’s titles and choices in Ink (#157, tooling): the map typed its own scene titles and its own versions of the game’s buttons. Titles are now in `narrative/climb.ink`, and a choice on the map shows the button the player presses, so “Turn from the fire, and cover her mouth” reads “Turn away from the fire · Cover her mouth”. What he does by walking has no button, so it has a line in Ink. The map’s check fails if a scene or choice has no words, or if a line retypes a button. The game, and the scenes and consequences on the map, are the same.

- The Journal in tabs, with faces (#159, polish, part of #150): the Journal was one long page, about seven screens on a phone by the hall. It now has three tabs, as Petros asked on Dec 29: Journey (where he is, what is on his mind, what has happened), People, and Homer. In People everyone he has seen has a face, and a tap opens a page with the whole figure to turn, as in the illustrated Codex (#152). The figures are the game’s own models, drawn when they are looked at, and every word comes from the person’s entry in `narrative/climb.ink`. Someone he has only heard of has an outline, a line saying “Not met yet” or “Not seen since you left”, and no face, so the Journal never shows him his son or his wife before he meets them. Places are left out until Petros decides to bring them in. Open: whether faces help players remember who is who.

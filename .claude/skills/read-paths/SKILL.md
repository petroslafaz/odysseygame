---
name: read-paths
description: Read whole journeys through the story, line by line, and report what doesn't fit the path the player took. Use when Petros asks for it, or once when a pull request that adds or changes a scene is ready for him. Never on every change.
---

# Reading the paths

A script can tell that a word is wrong only if someone has told it which word. This is a reading by a model, for what the script doesn't know: a line that answers something nobody said, a person who forgets what they were just told, a plan that nobody follows.

`npm run test:paths` already walks every journey on every change (`tests/logic/paths.test.mjs`) and checks the words we know about. This reading costs tokens, so it is run at a point, not on every push.

It is not a playtest. It reads words only, so it says nothing about where a player goes, what they notice or how long a line stays up. For that see [playtest](../playtest/SKILL.md).

## How

1. `npm run ink`, then `npm run -s paths > /tmp/paths.txt`. It walks every journey and prints about 25 that between them hold every line, for each face and with or without Eumaeus. `npm run -s paths -- --list` gives their names only. `-- --only "own face, gold hidden, straight to town"` prints up to five journeys whose names contain those words.
2. If only some scenes changed, read the journeys that reach them. Otherwise read them all. A reader who didn't write the lines is better. Say in the report if you wrote them.
3. For every line, ask:
   - Does it fit how he looks now (his own face or the beggar's), and does this person know it?
   - Has this person met him before? Do they act like it?
   - Is everyone who is spoken of, or spoken to, there?
   - Does it agree with what was said earlier on this journey, and with what he does next?
   - Does an answer still make sense when the line before it is the other version?
   - Does he know this yet?
4. Trace each find back to the condition in `narrative/climb.ink`, and check that the game can reach it (`src/climb/main.ts`), since the walk is made by hand in `scripts/paths.mjs`.

## What to do with it

- **A line that is plainly wrong:** fix it, with the choices and consequences as they were. If a pattern of words would catch it, add it to `FITS` in `tests/logic/paths.test.mjs`, so the script knows it from then on.
- **A line that is only right if the story changes:** leave it and put it to Petros.
- Report the journey, the line, and why it doesn't fit. Label it an **AI reading**. What players say takes precedence.

When a new stretch is built, add its scenes to `walk()` in `scripts/paths.mjs` first, or nobody will read them.

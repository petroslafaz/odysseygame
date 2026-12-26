# 019 · Four lines before the shore

26 December 2026 · Issue #84 · Rule change

## Hypothesis

If a new journey opens with four short lines that say who Odysseus is and what is wrong at home, then players who don’t know the poem will reach Athena already caring about the house, because her one line about the suitors will confirm a worry instead of introducing it.

**What the player should feel.** *He has been away far too long, something is wrong at home, and he doesn’t know where he is.*

## How it goes

> Ten years at war. Ten more trying to get home.
>
> At home, many believe Odysseus is dead.
>
> Men feast in his hall. Each wants to marry his wife, Penelope.
>
> He wakes on a shore he doesn’t recognise.

The lines appear under the gold sun of the loading screen, the way dialogue does, with a second between them. A tap brings the rest of a line and then the next. *Skip* goes to the beach. Left alone, it moves on after about 13 seconds.

| Beat | Label |
| --- | --- |
| The years, the belief that he is dead, the suitors in his hall | *Homer*, Od. 1 |
| Waking on a shore he doesn’t know | *Homer*, Od. 13 |
| A storyteller saying it before he wakes | *Invented* |

**Who knows what.** The player knows about the suitors before Odysseus does. That is dramatic irony, as in the poem, which shows the suitors long before he lands. He still hears it from Athena.

## What it must not say

That the shore is Ithaca, that the shepherd is Athena, that Telemachus is in danger, or what to do next.

## When it plays

On a journey with nothing kept, and on *Start again from the shore*. Not on a kept journey, and not on a part played again. It is kept as told once it is over.

- `?from=shore` always opens a new journey, with a save apart from his own.
- `?intro=off` leaves the lines out, so that people who had them can be compared with people who didn’t.

## Decided on the way

- **“He” to the end** (Petros, 26 December). An earlier last line said “You wake on a shore you don’t recognise.” The first person to read it who was not making the game found the turn jarring.
- **A second between lines** (Petros). Almost three felt too long.
- **No landing page.** It adds a tap before the game starts.

## Scripted evidence

`tests/logic/climb.test.mjs` checks what the lines say and keep back. `theIntro` in `tests/browser/climb.mjs` checks when they play, tapping, skipping, and that they fit a small phone.

## Questions for the player

After the beach, before anything is explained: *Who are you, and what is wrong at home?* It works if people can answer, and are still surprised that the shore is Ithaca.

## Decision

Petros to play it.

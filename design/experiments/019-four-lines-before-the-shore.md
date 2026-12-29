# 019 · Four lines before the shore

26 December 2026 · Issue #84 · Rule change

## Hypothesis

If a new journey opens with a few short lines that say who Odysseus is and what is wrong at home, then players who don’t know the poem will reach Athena already caring about the house, because her one line about the suitors will confirm a worry instead of introducing it.

**What the player should feel.** *He has been away far too long, something is wrong at home, and he doesn’t know where he is.*

## How it goes

> Twenty years away from home. Most think Odysseus is dead.
>
> 108 men feast in his palace. They court his wife, Penelope, and want his son Telemachus dead.
>
> He wakes on a shore he doesn’t recognise.

The lines appear under the gold sun of the loading screen, each rising out of the dark as one, with a short pause between them. A tap brings the rest of a line and then the next. *Skip* goes to the beach. Left alone, it moves on after about 12 seconds.

**The sea first (#86, polish).** Petros: “I think a sound of sea during the intro would establish the theme better but we start the game with sound off.” A browser plays nothing until it is touched, so the sun first offers *Begin with sound* and *Begin quietly*. With sound, the waves rise alone for two and a half seconds, then the lines come, and the same sea goes on at the same level on the beach. The choice is kept, as if the speaker button had been pressed. It is asked only when a new journey begins.

| Beat | Label |
| --- | --- |
| The years, the belief that he is dead, the suitors in his hall, who court his wife | *Homer*, Od. 1 |
| The suitors’ plan to kill Telemachus | *Homer*, Od. 4 and 16 |
| Waking on a shore he doesn’t know | *Homer*, Od. 13 |
| A storyteller saying it before he wakes | *Invented* |

**Who knows what.** The player knows about the suitors, and the danger to his son, before Odysseus does. That is dramatic irony, as in the poem, which shows the suitors long before he lands. He still hears of the suitors from Athena, and of the plan against his son later, from the people he meets.

## What it must not say

That the shore is Ithaca, that the shepherd is Athena, how they mean to kill Telemachus, or what to do next.

## When it plays

On a journey with nothing kept, and on *Start again from the shore*. Not on a kept journey, and not on a part played again. It is kept as told once it is over.

- `?from=shore` always opens a new journey, with a save apart from his own.
- `?intro=off` leaves the lines out but still asks about sound, so that people who had them can be compared with people who didn’t.

## Decided on the way

- **Three lines, not four** (Petros, 27 December, #117). Playtesters said the game has a lot of text. The 108 are Homer’s count of the suitors (Od. 16).
- **Telemachus is named, and in danger** (Petros, 28 December, #145). It was held back before. At first the feast made room for it, but without it nothing said that the men are in his house, so that verse has three rows.
- **“Court”, not “want”** (Petros, 28 December). “Want his wife” left him asking what they want with her.
- **“He” to the end** (Petros, 26 December). An earlier last line said “You wake on a shore you don’t recognise.” The first person to read it who was not making the game found the turn jarring.
- **Whole lines, not word by word** (Petros, 27 December, choosing from four versions). Word by word felt mechanical here. The dialogue keeps it.
- **1.5 seconds between lines** (Petros, 27 December). Word by word, almost three seconds and then one felt slow, and 0.4 was tried. Whole lines need more room, so he went up through 0.9 and 1.2 to 1.5.
- **No landing page.** It adds a tap before the game starts.

## Scripted evidence

`tests/logic/climb.test.mjs` checks what the lines say and keep back. `theIntro` in `tests/browser/climb.mjs` checks when they play, tapping, skipping, both answers about sound, that the sea comes before the first word, and that it all fits a small phone.

## Questions for the player

After the beach, before anything is explained: *Who are you, and what is wrong at home?* It works if people can answer, and are still surprised that the shore is Ithaca.

## Decision

Petros merged the lines on 26 December. He merged the sound the same day (PR 87).

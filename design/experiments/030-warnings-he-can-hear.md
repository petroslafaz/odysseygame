# 030 · Warnings he can hear

27 December 2026 · Issue #111 · Rule change (when the warning comes) and polish (sound, look, stone) · Follows [023, Farm or town](023-farm-or-town.md)

## Hypothesis

If the few lines that say what a choice will cost come while he can still change his mind, stay long enough to read and have a sound of their own, then players will know what they are choosing, because they notice the line and still have time to act on it.

**What the player should feel.** *Something just called. What did I forget?* And then: *I know what I’m leaving behind, and I’m going anyway.*

## What Petros saw

Three players, 27 December. All hid the treasure. None took the disguise first. One went to the farm and two to town. The text that warned them came and went too quickly, and one said the rock didn’t hide the whole cave. Petros doesn’t think that taking different routes is wrong.

## Why they missed it

- A thought went 1.4 seconds after it came if he was walking, and its words take 1 to 2 seconds to appear.
- Whoever left without talking to Athena heard about the suitors at the moment she left for good.
- At the fork, the next thought pushed the warning away within a second or two.

## How it goes

| Beat | What happens | Label |
| --- | --- | --- |
| The owl | A little owl calls twice when a line warns him. Nothing else sounds like it. | Athena’s owl is later Greek tradition, not in this scene of Homer. Its call here is *invented* |
| The foot of the steps, without her advice | Athena calls after him that the suitors would know his face. He can turn back until a moment after the words are over, or until he meets someone on the hill. | The suitors are *Homer* (Od. 13). Calling after him is *invented* |
| The foot of the steps, with the gold still out | He thinks of it lying in the open. He can turn back. | *Invented* |
| The fork | One line where there were two: his house and a hundred men, or Eumaeus with bread and a bed. It comes a little earlier. | As in 023 |
| The cave | The stone fills the mouth. | Athena sets the stone in *Homer* (Od. 13) |

## What it must not do

- Nothing stops him, and nothing has to be done first. The order of gold, disguise and leaving stays free.
- No list and no message that something was missed.
- Few warnings. If every line had the owl, nobody would listen for it.

## Playing one part again

`?from=beach` starts as the mist lifts. `?from=fork` starts below the bend.

## Scripted evidence

In `tests/browser/climb.mjs`, `warned` leaves the beach too early twice and turns back each time, and `readAtTheFork` times the words on the way to town.

## Questions for the player

- *What did Athena say as you went up the steps?*
- *What did you think the owl was?*

## Decision

Merged 27 December (PR 114). Petros hasn’t given a verdict yet.

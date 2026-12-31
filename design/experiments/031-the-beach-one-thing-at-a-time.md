# 031 · The beach, one thing at a time

30 December 2026 · Issues #165 and #178 · Rule change · Follows [030, Warnings he can hear](030-warnings-he-can-hear.md) and [022, Gold on the beach](022-gold-on-the-beach.md)

## Hypothesis

If the beach gives the player one thing to take in at a time, and each way up shows him once how his face is taken, then players will understand what the disguise is for, because they have seen it and not only been told.

**What the player should feel.** *I’m home, and somebody could know me.*

It came from a talk with Petros on 29 December about giving the way from the shore to the palace more room. In his playtests all three players hid the gold, which they could see, and none took the disguise first.

## How it goes

| Beat | What happens | Label |
| --- | --- | --- |
| The intro | The 108 men and Penelope stay. That they want his son dead goes, and he hears it on the island. His son was a baby when he left. | *Homer* (Od. 11 for what he has been told, and Od. 16 for the count) |
| He wakes alone | Mist, the treasure and nobody else. Near the chest, or after a few seconds, he thinks: “Gold, bronze, cloaks. The sailors took nothing.” and “But where do I hide it all, in a land I don’t know?” (#178) | *Homer* (Od. 13): he counts it, misses nothing and doesn’t know where to put it. The short lines are ours |
| The shepherd | Only then does Athena come down out of the mist, as a young shepherd. | *Homer* (Od. 13). Coming down the steps is *invented* |
| The mist lifts | Athena says “Look again”, and then nobody speaks. She has more to say after a few seconds. | The silence is *invented* |
| The gold | When he goes near it, now that he knows the land, he thinks: “If anyone finds this gold, they’ll know someone landed. The Nymphs’ cave is close by.” Athena doesn’t raise it. The chest stands open and nearer the steps, so all of it is on a phone’s screen, and the metal catches the sun. | The gifts and the cave are *Homer* (Od. 13). That he thinks of the cave himself is *invented* |
| Athena’s offer | Who is still his: Penelope, Eumaeus and his son. Then: “Someone will know you sooner or later. Shall I hide you?” | Penelope and the son’s search are *Homer* (Od. 13). Asking him is *invented* |
| Her warning | If he takes the disguise: “Even those who love you could give you away. Joy is hard to hide.” It is no order. | From *Homer*: she keeps it from Eumaeus so that the news can’t reach Penelope (Od. 16). That she says so on the beach is *invented* |
| She goes | “He has sailed away to look for news of you. I’ll bring him home.” With the gold hidden and the offer answered she leaves at once. | *Homer* (Od. 13), without the word Sparta, which meant nothing to a player |
| The road | Eumaeus’s man waits with the boar where the road parts for the farm and the town, just past the woman at the well. He calls to whoever comes by: “You there! Another suitor, are you?” or, to a beggar, “Mind the boar, old man!” He says more if he is asked, and then goes on to town. | The daily boar is *Homer* (Od. 14). Meeting it here is *invented* |
| The goat path | The goat boy, as before. | *Invented* |

**Why he wakes alone.** Petros, 31 December, from reading Book 13: “rather than have both the treasure and Athena, maybe we introduce just the treasure. He says a few things, so Athena doesn’t have to say it.”

**Why the fork.** In the first version the man called down to the beach. Petros, 31 December: “The new beach has the farmhand recognise you whilst talking to Athena I prefer if it’s in the fork where the lady with the fountain is so you don’t miss it if you choose to go to town.” So his face is seen after the offer and not before it. Going back to her after a warning is #179.

**Who knows what.** The herdsman has seen a man who looks like a lord and doesn’t know who he is. If they ask him, he met no one. Odysseus doesn’t know about the ship lying in wait until the farmhand tells him, or Antinous boasts of it.

## What it must not do

- Every choice stays: the gold, the face, the two ways up, farm or town. So do the warnings at the foot of the steps and all that follows from the farm on.
- Nothing has to be done first. He can climb as soon as the mist has lifted.
- Athena doesn’t wait about, because his son is in danger.

## Playing one part again

`?from=shore` opens a new journey with the intro. `?from=beach` starts as the mist lifts. `?from=well` starts on the road in his own face, just before the woman and the fork.

## Scripted evidence

`tests/logic/climb.test.mjs` checks what is said and that nobody speaks of the danger to his son on the beach. In `tests/browser/climb.mjs`, `wakesAlone` checks that nobody is there until he has thought of the gold, `beachInTurn` plays the rest in order, and `manAtTheFork` takes the road to the farm, to town and round by the spring, and hears the man each time.

## Questions for the player

- What did you do when the mist lifted?
- Why did you take the disguise, or refuse it?
- What was the ship under the headland waiting for?

## Decision

Merged 31 December (PR 166). Petros hasn’t given a verdict yet on the beach as it is now.

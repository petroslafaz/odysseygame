# 031 · The beach, one thing at a time

30 December 2026 · Issue #165 · Rule change · Follows [030, Warnings he can hear](030-warnings-he-can-hear.md) and [022, Gold on the beach](022-gold-on-the-beach.md)

## Hypothesis

If the beach gives the player one thing to take in at a time, and shows how people treat his own face before Athena offers to hide it, then players will understand what they are choosing, because they have seen it and not only been told.

**What the player should feel.** *I’m home, and somebody could know me.*

It came from a talk with Petros on 29 December about giving the way from the shore to the palace more room. In his playtests all three players hid the gold, which they could see, and none took the disguise first.

## How it goes

| Beat | What happens | Label |
| --- | --- | --- |
| The intro | The 108 men and Penelope stay. That they want his son dead goes, and he hears it on the island. His son was a baby when he left. | *Homer* (Od. 11 for what he has been told, and Od. 16 for the count) |
| The mist lifts | Athena says “Look again”, and then nobody speaks. She speaks again once the herdsman has gone by, or after a quarter of a minute. | The silence is *invented* |
| The gold | She warns him when he goes near it. The chest stands open and nearer the steps, so all of it is on a phone’s screen, and the metal catches the sun. | The gifts are *Homer* (Od. 13) |
| The boar | Eumaeus’s man goes by above the beach on his way to town. “You there! Another suitor, are you?” He sees a stranger, not his king | The daily boar is *Homer* (Od. 14). That he sees it from the beach is *invented* |
| Athena’s offer | Who is still his: Penelope, Eumaeus and his son. Then: “Someone will know you sooner or later. Shall I hide you?” | Penelope and the son’s search are *Homer* (Od. 13). Asking him is *invented* |
| She goes | “He has sailed away to look for news of you. I’ll bring him home.” With the gold hidden and the offer answered she leaves at once. | *Homer* (Od. 13), without the word Sparta, which meant nothing to a player |
| The road | If he took the disguise, the man who took him for a suitor sees an old beggar. | *Invented* |

**Who knows what.** The herdsman has seen a man who looks like a lord and doesn’t know who he is. If they ask him, he met no one. Odysseus doesn’t know about the ship lying in wait until the farmhand tells him, or Antinous boasts of it.

## What it must not do

- Every choice stays: the gold, the face, the two ways up, farm or town. So do the warnings at the foot of the steps and all that follows from the farm on.
- Nothing has to be done first. He can climb as soon as the mist has lifted, and then he meets the herdsman on his way down from the farm, as before.
- Athena doesn’t wait about, because his son is in danger.

## Playing one part again

`?from=shore` opens a new journey with the intro. `?from=beach` starts as the mist lifts.

## Scripted evidence

`tests/logic/climb.test.mjs` checks what is said and that nobody speaks of the danger to his son on the beach. In `tests/browser/climb.mjs`, `beachInTurn` plays it in order and meets the herdsman again, and `straightOffTheBeach` climbs at once.

## Questions for the player

- What did you do when the mist lifted?
- Why did you take the disguise, or refuse it?
- What was the ship under the headland waiting for?

## Decision

Waiting for Petros.

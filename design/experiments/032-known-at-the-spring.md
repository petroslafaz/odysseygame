# 032 · Known at the spring

31 December 2026 · Issue #179 · Rule change · Builds on [031, The beach, one thing at a time](031-the-beach-one-thing-at-a-time.md) · Replaces [025, A chair for a lord](025-a-chair-for-a-lord.md)

## Hypothesis

If going to town in his own face ends in failure, after one warning and with a short way back, then players will see what the disguise is for, and the way from the shore to the palace will be shorter and hang together.

**What the player should feel.** *I was warned, I went anyway, and I can put it right.*

Petros, 31 December: “not being disguised should result in a fail. We should limit the options now so that we can develop something end-to-end that feels coherent.” He also wants the player warned on the way, with “the opportunity to reconsider and return back”.

## What failing means

The suitors learn that Odysseus is home before he is ready.

## How it goes

| Beat | What happens | Label |
| --- | --- | --- |
| The warning | The herdsman at the fork, or the goat boy on the goat path, takes him for a suitor. Neither knows him. | *Invented* |
| The road to town | “One of them will know this face. Athena could still hide it.” | *Invented* |
| Turning back | Athena is still on the beach and offers again. Hidden, he is a new man to everyone who saw him before. She waits until Eumaeus has let him in. | The disguise is *Homer* (Od. 13). That she waits is *invented* |
| The spring | Melanthius looks at him, says nothing, leaves his goats and runs for the town. | *Invented*. In Homer he meets only a beggar (Od. 17) |
| The gate | Melanthius points him out. Antinous has come with three men with spears. | *Inference*: they would kill him if they knew |
| The dark | He thinks of Agamemnon, killed at his welcome feast. Nothing of the killing is shown. | *Homer* (Od. 13): without Athena he would have died as Agamemnon did |
| The card | Who gave him away, and what he can still do. “Go back to the fork” or “Play again”. | *Invented* |

If he turns back after the spring, the men come down the road after him.

**Who knows what.** Until the spring nobody knows that he is home. Melanthius tells Antinous. Going back to the fork undoes it all.

## What changed with it

- The town, the court and the hall in his own face are gone, with the chair for a lord (#119). Only a beggar gets that far.
- A journey saved past the fork in his own face opens at the fork. The beach, the farm and his son are as he left them.
- Whoever leaves the farm for the town in his own face can’t go back to Athena, because she has gone for his son. He can go back to the farm.

## What it must not do

- The farm in his own face stays as it is. So does everything a beggar meets.
- Athena never hides him unasked.
- Whether someone at the farm could give him away is left for later.

## Playing one part again

`?from=well` starts on the road in his own face, just before the herdsman. `?from=ownface` starts at the fork, after him. `?from=known` starts a few steps before Melanthius.

## Scripted evidence

`npm run test:paths` reads every whole journey, with the failure and with turning back. In `tests/browser/climb.mjs`, `caughtAtTheGate` plays it to the card and back to the fork, `caughtOnTheRoad` turns back too late, and `backForTheDisguise` goes down to Athena after the herdsman’s warning. `tests/logic/save.test.mjs` opens older saves.

## Questions for the player

- When did you first think that your face could be a problem?
- Why did it end, and what did you do next?

## Decision

Merged 31 December (PR 184). Petros played it: “This is so good they even run after him if he tries to return to farm”.

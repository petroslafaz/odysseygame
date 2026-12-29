# 016 · Telemachus comes home

23 December 2026 · Issue #60 · Episode · Follows [015, a day at the farm](015-a-day-at-the-farm.md)

## Hypothesis

If the player sees the ship come in, and then has the length of the road to wait, they will feel the danger to Telemachus and the relief when he arrives. If they carry their own face back across the yard to him, the reunion will feel like something they did.

**From Petros, 23 December:** “Let’s do Telemachus, are we going to be able to see him arrive as we did before?” Yes. The main game shows his ship sailing in, and so does this.

## How it goes

1. **The crossing.** Odysseus sleeps, and the view leaves the fire and goes out over the cliffs to the sea. Under the headland the suitors sit by their lamp. A ship with no lamp passes behind the rocks, and the view goes with it down the coast. A tap hurries it.
2. **The bay.** Day comes up as the ship sails into the cove where Odysseus woke. Telemachus is at the bow. He goes ashore and the ship sails on to town.
3. **The road.** The view follows his first steps, then goes on ahead of him, up the hill to the fire. Odysseus wakes and is free to walk. His son is on his way up. Wait by the fire, or go down and be wished good morning by a son who doesn’t know him.
4. **The yard.** The dogs run to him and don’t bark. Eumaeus holds him.
5. **The fire.** Sit down with them. How warm Telemachus is depends on the day before. Eumaeus leaves for the palace.
6. **Athena.** The dogs back away from the gate. She offers Odysseus his own face, or he can let his son go.
7. **Father and son.** He walks back to the fire himself. Evening comes, the beggar’s face is back, and Eumaeus has news.

| Beat | Label |
| --- | --- |
| Athena’s warning, the night crossing, landing away from the town, the ship sent on | *Homer*, Od. 15 |
| That the ambush lies under this headland, and that he lands in the same bay | *Invented* |
| The dogs that don’t bark, Eumaeus’s welcome, the seat by the fire, Eumaeus sent to Penelope | *Homer*, Od. 16 |
| Meeting on the road | *Invented* |
| Telemachus warm or wary, by what Eumaeus says of the stranger | *Inference* |
| Telling him about the ship or the weaving | *Invented*, from the main game |
| Athena seen only by Odysseus and the dogs, his own face given back, taken for a god, the weeping, the beggar’s face again | *Homer*, Od. 16 |
| Eumaeus seeing a ship full of spears come in | *Homer*, Od. 16 |
| Letting him go, and going to town alone | *Invented* |
| Four of the five endings | *Invented*, from the main game. The secret reunion is Homer’s |

## What the day before does

| At the farm | With Telemachus |
| --- | --- |
| Nobody stopped the farmhand | He is wary, and the suitors watch the gate: *A dangerous rumour* |
| Eumaeus was given reasons to doubt | He is wary: *An uneasy alliance*, unless the stranger tells him something worth hearing |
| Two reasons to doubt, and nothing to tell him | He won’t stay alone with the stranger: *A missed reunion* |
| Eumaeus has seen the scar | *A trusted household* |
| None of these | *The secret reunion* |

Going to town alone, or letting him leave, also ends in *A missed reunion*.

## Playing one part again

Add `?from=hill`, `?from=farm`, `?from=ship` or `?from=reunion` to the climb’s address to start there. A link keeps its own save, so the player’s journey is left alone. The moments are in `src/climb/from.ts`.

## Scripted evidence

`tests/logic/climb.test.mjs` plays every meeting after every possible night, reaches all five endings, and checks that the day before still decides which. `npm run test:climb` plays three of them at phone size: the beggar who gets his face back, the stranger met on the road and doubted, and the road to town.

Nobody has played it yet.

## What changed after the first visit

Petros, 23 December: the arrival “doesn’t have the charm of the previous version”. There the view turned from the fire to the ship and back. Here it faded to black three times. Now it is one unbroken look, which also shows how far apart father and son are.

## Questions for the player

- Did the ship passing in the dark feel dangerous?
- What did he do while his son was on the road?
- Did he know to go to Athena, with nobody telling him?
- Did the reunion land?

## Decision

Merged 24 December (PR 55). Petros hasn’t given a verdict yet.

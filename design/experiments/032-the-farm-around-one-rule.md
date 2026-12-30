# 032 · The farm around one rule

30 December 2026 · Issue #171 · Rule change · Follows [015, The day at the farm](015-a-day-at-the-farm.md) and [016, Telemachus comes](016-telemachus-comes-home.md)

## Hypothesis

If a friend who knows him makes him stronger and also makes the secret harder to keep, then players will want to play the farm a second time and differently, because whatever they do has a price they can see in the people around them.

**What the player should feel.** *I have a friend. He’s going to get me caught.*

## Why

At the farm that is live, one answer is nearly always better. Showing Eumaeus the scar where nobody hears costs nothing. Petros, 30 December: the environment charms, and the mechanics don’t engage yet.

## How it goes

For a man with the beggar’s face only.

| Beat | What happens | Label |
| --- | --- | --- |
| The ledge | He can watch first. Ossa, who sells baskets, stops weaving when Eumaeus speaks, and Eumaeus catches her at it. | The empty stool is *inference*. The girl is *invented*, her name is *Homer* (see below) |
| The dogs | No menu. If he stays where he is, he sits down. If he walks on, Eumaeus has to drag them off and Ossa laughs. | Sitting down is *Homer* (Od. 14). Walking on is *invented* |
| The stool | He sits on the goatskin, or on the stool Eumaeus keeps for his master. | The skin is *Homer* (Od. 14), the choice *invented* |
| What Ossa carries | She wants news for the town. He can be a Cretan, say that the king has landed on the north shore, or say nothing, and then she makes something up. She comes back with what the town did. | *Invented*. The Cretan tale is *Homer* (Od. 14) |
| Her question | If he made up the ship, she asks how he knew. While her basket is on the ground she sees through another lie. If he admits it, she likes it and keeps it going. | *Invented* |
| Eumaeus | He asks if there is any hope. The scar, a promise he won’t believe, or silence. | His question and his disbelief are *Homer* (Od. 14). The scar this early is a *departure* |
| What his joy gives away | The stool, the good wine, and “my king” across the yard. Odysseus takes it, plays the beggar, goes to Ossa, or walks off. | That Eumaeus couldn’t keep the secret is Athena’s reason in *Homer* (Od. 16). The three slips are *invented* |
| The road | If Ossa has seen enough, she sets off for town, and can be caught. | *Invented* |
| The next morning in town | The suitors’ men are at the gate, gone north, bowing for a joke, or walking behind him, by what she brought there. | *Invented* |

What Ossa thinks is never written on the page. She weaves, sits up and turns, puts the basket on the ground, and gets up.

### Ossa

She took the farmhand’s place after Petros’s first visit. He called the farmhand “the physical internet”, noted that there are other farmhands to tell him from, and asked whether this could be a feminine character. In Homer, Ossa is Rumour: Zeus’s messenger (Il. 2.93), and the one who runs through the town with news of the suitors’ deaths (Od. 24.412). It is Hesiod who calls Rumour a goddess (Works and Days 760). The game never explains the name. She is sharp and trades in news. She is not a silly gossip.

## What it must not do

- Change the farm that is live. It runs only from its own link.
- Slip more than three times, or twice after he chose the stool himself.
- Hurry him. A slip waits until he does something.

## Playing it

`?from=newfarm` starts on the ledge and ends in the town the next morning, below the palace. `?from=newtown` starts at the town gate that morning, with the suitors’ men sent north.

## Scripted evidence

`theNewFarm` in `tests/browser/climb.mjs` plays one visit to the end, and `ossaAndTheShip` the made-up ship. `npm run test:paths` goes through every order of dogs, seat, story, question, scar and slips, and reads the next morning in town for each. They show that it works, not that it is fun.

## Questions for the player

- *When was Ossa listening? How did you know?*
- *Did the town change because of what you gave her?*
- *Was covering for Eumaeus play, or a chore?*
- *Do you want to go back and do it differently?*

If the last answer is no, there is one round of changes. After a second no, the rule is dropped.

## Decision

Open. After the first visit, 30 December, Petros said: “I kinda like this … it feels more Dynamic”. He agreed to Ossa, and to choosing what she carries. He plays that next.

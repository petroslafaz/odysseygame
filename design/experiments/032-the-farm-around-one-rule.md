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
| Her question | If he made up the ship, she asks how he knew. If she has left her basket to come and ask, she sees through another lie. If he admits it, she likes it and keeps it going. | *Invented* |
| Eumaeus | He asks if there is any hope. The scar, a promise he won’t believe, or silence. | His question and his disbelief are *Homer* (Od. 14). The scar this early is a *departure* |
| What his joy gives away | The stool, the good wine, and “my king” across the yard. Each comes from what he does: he sits down, he walks off, he goes to bed. Odysseus takes it, plays the beggar, goes to Ossa, or walks off. There is always a last cup before bed. | That Eumaeus couldn’t keep the secret is Athena’s reason in *Homer* (Od. 16). The three slips are *invented* |
| The road | If Ossa has seen enough, she sets off for town, and can be caught. | *Invented* |
| The ship | Telemachus comes home before dawn while his father sleeps. If the men were sent north, their ship is gone from the headland and their torches are on the north shore. | The ship that slips past the ambush is *Homer* (Od. 15). The torches are *invented* |
| His son by the fire | “Don’t get up, stranger.” He has met Ossa on the road, and asks about what she carries. Told of a landing, he means to go north and look for his father there. | The seat is *Homer* (Od. 16). The question is *invented* |
| Eumaeus can’t bear it | If he knows, he starts to say it. Odysseus stays where he is and it passes, or he gets up and it is said for him. | *Invented* |
| Tell him or let him go | Athena at the gate: his son can’t hide what he feels, and will have to stand by while they hit his father. | Athena and the dogs, and that he must bear it, are *Homer* (Od. 16). Letting him go is *invented* |
| The gate of the town | The suitors’ men stop him, and what gets him by depends on what Ossa told them. After a wrong answer whoever knows him speaks up. Eumaeus does it badly, and the man remembers the face. Telemachus does it well, and Antinous hears of it. With nobody who knows him, he is kept out. | *Invented* |
| In the town | The men are gone north, bowing for a joke, or walking behind him, by what she brought there. | *Invented* |

What Ossa thinks is never written on the page. All of her shows it, also while she waits for his answer. She weaves and hardly looks up. She stops and turns to him. She leaves the basket where it is and comes after him. She sets off for town.

### Ossa

She took the farmhand’s place after Petros’s first visit. He called the farmhand “the physical internet”, noted that there are other farmhands to tell him from, and asked whether this could be a feminine character. In Homer, Ossa is Rumour: Zeus’s messenger (Il. 2.93), and the one who runs through the town with news of the suitors’ deaths (Od. 24.412). It is Hesiod who calls Rumour a goddess (Works and Days 760). The game never explains the name. She is sharp and trades in news. She is not a silly gossip.

## What it must not do

- Change the farm that is live. It runs only from its own link.
- Slip more than three times, or twice after he chose the stool himself.
- Hurry him. A slip waits until he does something about it.
- Leave him waiting for Eumaeus, or let him go to bed to be safe from him.

## Playing it

`?from=newfarm` starts on the ledge and ends in the town the next morning, below the palace. `?from=newson` starts in the night before his son comes, with Eumaeus told and the men sent north. `?from=newtown` starts at the town gate that morning, with the suitors’ men sent north.

## Scripted evidence

`theNewFarm` in `tests/browser/climb.mjs` plays one visit to the end, `ossaAndTheShip` the made-up ship, `noWayPastTheCup` the scar shown at bedtime, `hisSonOnTrial` the morning and `theGateOfTheTown` the two ways the gate goes wrong. `npm run test:paths` goes through every order of dogs, seat, story, question, scar and slips, and reads his son’s morning and the town for each. They show that it works, not that it is fun.

## Questions for the player

- *When was Ossa listening? How did you know?*
- *Did the town change because of what you gave her?*
- *Was covering for Eumaeus play, or a chore?*
- *Was telling your son a hard choice? What did you think it would cost?*
- *Do you want to go back and do it differently?*

If the last answer is no, there is one round of changes. After a second no, the rule is dropped.

## Decision

Open. After the first visit, 30 December, Petros said: “I kinda like this … it feels more Dynamic”. He agreed to Ossa, and to choosing what she carries. A review by Codex, which Petros passed on, found that going to bed got round Eumaeus, that Ossa put her basket down for any talk, and that the gate let everyone in. All three are changed. Petros, 30 December, on fixing them and then building his son’s morning: “Ok let’s try it out”. He plays that next.

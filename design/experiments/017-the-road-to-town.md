# 017 · The road to town

25 December 2026 · Issue #66 · Episode · Follows [016, Telemachus comes home](016-telemachus-comes-home.md)

## Hypothesis

If the walk from the farm to the town wall is one long climb the player steers, with a spring and a goatherd on the way and nothing steering them, the road will have weight. If what the goatherd saw reaches the people at the gate only as a look, a shut door or a man running ahead, the player will feel the town knows something without being told.

## How it goes

1. **Setting out.** On the last card of the reunion there is now *Set out for town*. It is morning. Eumaeus is beside him, and asks for no more than a staff. If he left for town alone earlier, nobody is beside him. The old card, with the link to the older game, comes back at the wall.
2. **The road.** From the fork below the farm the low track now goes on, east and then north up the island’s flank, about 40 seconds of walking at the game’s pace. Houses, a wall of dry stones and tended olives replace wild hillside as it nears the town.
3. **The spring.** Melanthius waters his goats there. A beggar is called a glutton and kicked on the hip. Odysseus can say nothing or answer quietly, and Eumaeus prays to the Nymphs aloud either way. A man who still has a lord’s face is only looked over, and told a place is being kept for him in the hall. Then Melanthius drives his goats on ahead.
4. **The wall.** The gate in the town’s east wall. What the goatherd saw has got there first: a woman draws her child back and a man spits (he answered), a man runs ahead to say a stranger is coming (a lord’s face), or an old man nods him through (he endured it). A farmhand’s word from the day before adds two women who stop talking. The card says “to be continued” with a link to the older game.

| Beat | Label |
| --- | --- |
| Telemachus sends Eumaeus to take the stranger to town; the beggar asks for a staff | *Homer*, Od. 17 |
| The spring, Melanthius’s insult, the kick on the hip, holding back, Eumaeus’s prayer, Melanthius going on to the hall | *Homer*, Od. 17 |
| The east road, the spring’s place on it, the town’s wall and gate | *Invented*, from the town under the palace in `home.ts` |
| Answering him | *Invented* |
| A lord’s face looked over rather than kicked | *Inference* |
| What the people at the gate do | *Invented*. The hidden variable is `bore`, and the farmhand’s word is `word`. |

## What it must not do

- No meter, no message that anything was noticed. The gate people are the only sign.
- The road past the farm stays shut until the reunion is over, so nothing earlier changes.
- No new point lights. The people are the climb’s own figures.

## Playing one part again

`?from=road` starts at the farm gate on the morning, with the beggar’s face and Eumaeus beside him. It has its own save.

## Scripted evidence

`tests/logic/climb.test.mjs` plays the road after every ending, with every answer, and checks the card and the journal. `npm run test:climb` walks the road at phone size (`roadUpToTown`), plays what the spring saw for a beggar and for a lord (`whatTheSpringSaw`) and sets out from the last card (`settingOut`).

Nobody has played it yet.

## Questions for the player

- Did the climb to the town feel like a climb, or a walk?
- Did you notice what the gate did, and did you know why?
- Did you answer Melanthius? Would you have wanted a third choice?
- Did Eumaeus walking beside you help, or get in the way?

## Decision

Merged 25 December (PR 69). Petros hasn’t given a verdict yet.

# 015 · A day at the farm

23 December 2026 · Issue #59 · Rule change · Follows [014, the climb](014-the-climb.md)

## Hypothesis

If the day at the farm happens by walking up to people and things, with no list and no count of actions, players will explore it the way testers explored the hill, and still learn who Eumaeus is.

**Decided by Petros, 23 December:** “Explore freely, you choose the night.” No list and no count. Eumaeus, his prayer, the fire and the farmhand stay. Fetching rope goes. Night falls when he settles by the fire.

## How it works

- **Where he is decides who hears.** Eumaeus goes round his work: the near sties, the fire, the big tree. The farmhand mends a basket by the sties. Spoken there, a name is overheard. Under the tree it is not. Odysseus can wait for Eumaeus to move on, or ask him to talk somewhere else.
- **A name travels at walking pace.** If the farmhand hears it he gets up and sets off for town. He rests a little way down the road for as long as the day lasts, so he can be caught, and nobody is hurried. By morning, if nobody stopped him, the town knows.
- **Trust comes from what Odysseus has learnt.** In his own face he can show the scar at once, in private. As a beggar he first has to hear Eumaeus pray for his master, or hear him talk about Penelope.
- **Eumaeus shows what he thinks.** He turns to face a man he likes and turns his back on one he doubts. After a question too many, he stops talking about the queen until he hears an apology.
- **The night is a choice.** The light goes down a little when he sits, and night falls only when he says he will stay. Then the cloak, then morning.

| Beat | Label |
| --- | --- |
| The Cretan tale, and that Eumaeus won’t believe his master is alive | *Homer*, Od. 14 |
| His prayer at the fire for his master’s return | *Homer*, Od. 14 |
| The cloak at Troy, and Eumaeus asleep outside with the pigs | *Homer*, Od. 14 |
| Penelope’s weaving, undone every night for three years | *Homer*, Od. 2 and 19. That Eumaeus tells it is *inference* |
| The scar from the boar | *Homer*, Od. 19 and 21. Showing it to Eumaeus this early is *inference* |
| The ship waiting for Telemachus | *Homer*, Od. 4. That a farmhand tells it is *invented* |
| Eumaeus going quiet when asked who is loyal | *Inference* |
| The farmhand, the name on the road, the silver | *Invented*, from the main game |

## What changed from the main game

- **Gone:** the list of options, three actions and then night, the rope, mending the pen, the well as a separate place. The big tree does the well’s work.
- **The same:** who knows what, and what each choice will do to Telemachus’s trust. The hidden facts keep the names they have in `homecoming.ink`, so Book 16 can read them.
- **New:** the ship he may have seen from the headland is the one the farmhand talks about. The farmhand takes a man with a king’s face for one of the suitors’ friends.
- **Left for #60:** leaving for town before Telemachus comes, which leads to one of the five endings.

## Scripted evidence

`tests/logic/climb.test.mjs` plays the day in every order from both faces, and checks that the scar is only ever shown in private, that only a farmhand in earshot can hear a name, and that a name nobody stopped has reached town by morning. `npm run test:climb` plays both faces at phone size: a name said in the yard, bought back on the road, and the scar shown after the prayer; and a quiet word under the tree. Ninety seconds of standing about brings no night.

Nobody has played it yet.

## Questions for the player

- Did he find his own way round the yard, or did he feel lost without a list?
- Did he notice who could hear him before he said his name?
- Did he know that sitting by the fire would bring the night, and was he ready for it?

## Decision

Merged 24 December (PR 55). Petros hasn’t given a verdict yet. The story goes on in [016, Telemachus comes home](016-telemachus-comes-home.md).

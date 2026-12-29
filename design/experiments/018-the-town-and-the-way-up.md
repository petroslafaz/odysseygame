# 018 · The town and the way up to the palace

25 December 2026 · Issue #71 · Episode · Follows [017, The road to town](017-the-road-to-town.md)

## Hypothesis

If the town is a lane you climb through, with a small square halfway and a steeper way above the roofs to the stable doors, and if what the player did at the spring and earlier shows only in how three people at their work treat him, then he will reach Argos feeling he earned the approach and knowing who has noticed him. Nothing needs to announce it.

## How it goes

1. **Through the gate.** The wall is no longer the end. Passing it shows two lines of thought, then the lane goes on. Nobody stops him.
2. **The town.** The lane runs west along the foot of seven low houses with reed roofs, to a small square with an old olive and a baker’s clay oven. The ground climbs as it goes, a few steps at a time. About 30 seconds of walking to the square.
3. **Who saw.** The same facts the spring and the farm left behind change what three people do, and no line says so.
   - **The weaver** sits at her loom by her door. If he answered Melanthius, or wears a lord’s face, or the farmhand’s word reached town, she goes in and her shutter closes as he comes up. Otherwise she warns him about a worn step. If he left the gifts on the sand she adds that the hall has new gold.
   - **The baker** hands a beggar who bore the kick yesterday’s bread. If he answered, she covers her loaves with a cloth. A lord gets a bow too low and bread before he asks.
   - **The boy** minds two of Melanthius’s goats. To a beggar he says whose they are. To a lord he offers one.
4. **The way up.** Past the square the lane turns and climbs in steps under the palace walls. Smoke over the court and a lyre, louder the nearer he gets. Eumaeus, if he is there, tells him not to stare.
5. **Argos.** At the stable doors the older game's hound lies on the heap, with his eyes shut. Walking past does nothing. The player looks at him, by standing near or pressing *Look at the old hound*, and the view comes in close (Petros: the older Argos was better, perhaps for his size and the camera, and nothing happened here). On the first words he lifts his head, wags his tail once and dies. Eumaeus tells how he was reared, and goes in ahead. The card follows: *To be continued*, with the older game for the rest.

| Beat | Label |
| --- | --- |
| Argos on the dung heap outside the doors, his head, his tail, his death; Eumaeus’s account of him; the tear Odysseus hides | *Homer*, Od. 17 |
| The hall up the hill, loud with feasting; smoke and a lyre | *Inference* |
| The town’s lane, its square, its houses, the weaver, baker and boy, what each does | *Invented* |
| The hall’s new gold, when the gifts were left | *Inference* from the design log: unhidden gifts reach the suitors |
| Odysseus taking bread on the way, a beggar’s first kindness since Eumaeus | *Invented* |

## What it must not do

- No meter, no pop-up, no message that anything was noticed. People, a shutter and a cloth are the only signs.
- No new point lights. The lyre is sound only.
- No dark box. Every line in the town is a floating thought or a small bubble, because none of it is a conversation with a choice.
- No change to what Books 13 to 17 (road) decide. This only reads them.
- The court and house behind the wall are not enterable. The gate stands open and the walk stops at it.

## Playing one part again

- `?from=town` starts just inside the wall, after the spring.
- `?from=palace` starts in the lane a few paces below the stable doors.
- Both start on the morning of the road, with Eumaeus beside him, and each has a save of its own. Both are in the pause menu’s list of starts.

## Scripted evidence

`tests/logic/climb.test.mjs` plays the town scenes after every ending and every answer at the spring, checking there is no dark box, Argos’s cues come in order (lift, wag, dies) and the journal has a line for each scene. `npm run test:climb` walks the lane at phone size (`upTheTown`), checks the shutter and the bread after each answer at the spring (`whatTheLaneSaw`), and checks the wall no longer ends the stretch (`roadUpToTown`).

Drawn on the test machine, the town costs less than the farm: about 100 draw calls and 140,000 triangles against 150 and 255,000. The real frame rate on a phone has to be recorded with the pause menu’s frame-drop recorder.

Nobody has played it yet.

## Questions for the player

- Did the lane feel like a climb, and the square like a place to pause rather than a stop?
- Did you notice the shutter, the cloth or the bread, and did you know why?
- Did Argos land? Was the pause before the card long enough, or too long?
- Is the town small enough, or is it now too small to feel lived in?

## Decision

Merged 25 December (PR 74). Petros hasn’t given a verdict yet.

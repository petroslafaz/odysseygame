# The climb · Beach to Eumaeus’s farm

**21 December 2026 · Rule change, tested apart · [#56](https://github.com/petroslafaz/odysseygame/issues/56)** · [Play the preview](https://petroslafaz.github.io/odysseygame/h/claude-project-thread-kqlald/climb/) · [Design log](../design-log.md)

## Question

Does the walk from the beach to Eumaeus’s farm feel free when the player chooses the way up and nobody speaks until approached?

## A short visit

1. Hold a thumb where you want to go, or tap a spot. Speak to the shepherd, then decide what to do about the gifts and your face.
2. Go up the way you like. The road winds to the right. The goat path goes straight up from the sand.
3. The test stops at Eumaeus’s bread.

**Ask afterwards:** Did you leave the way you were on? Why did you go the way you went? Did anything stop you when you didn’t want to stop?

**It works if** he leaves the road without being told to, and can say why. **It fails if** he walks straight up and the hill feels like a longer wait.

## What changed from the game

- The island rises from the shore to the farm, 13 units up. The road is about 76 units, 21 seconds of steady walking. The concept in #54 had about 30.
- Conversations start only when he walks up to someone. The dogs, and Eumaeus calling them off, are the one exception.
- Thoughts appear only when he stops to look. They fade without a tap, and walking on lets go of them.
- There are 11 boxes to tap from the shore to the bread, against 23 for the same stretch in the game.
- Athena leaves for good once he climbs. Her disguise can only be taken on the beach, and only by asking for it. Gifts can only be hidden before he climbs.

What Athena and Eumaeus tell him, and who knows what, is unchanged. The live game and `narrative/homecoming.ink` are untouched.

## Homer, inference, invented

| In the scene | Label |
| --- | --- |
| The mist, the shepherd, the Cretan lie, the cave, Athena’s advice and her leaving for Sparta | *Homer*, Od. 13 |
| A rough path up from the harbour, the dogs, the bread | *Homer*, Od. 14 |
| The spring Arethusa and the pigs under Raven’s Rock | *Homer*, Od. 13 |
| The suitors’ ship lying in wait | *Homer*, Od. 4. Their island Asteris is moved in close to the shore, which is *invented* |
| The empty place Eumaeus still sets | *Inference* |
| Two ways up, the ledge over the yard, his reflection, seeing the ship from the headland | *Invented* |

## Scripted evidence

`npm run test:climb` walks the page at phone size: up the road in disguise with the gifts hidden, up the goat path in his own face with the gifts left, and straight up without her advice. It checks that no box opens on the hill, that the mist keeps him on the beach, that a held thumb steers and letting go stops him, and that closing the page halfway up keeps his place and his story. `tests/logic/climb.test.mjs` plays 48 routes through the Ink.

Nobody has played it on a real phone yet. Whether it feels free is for Petros to judge.

## Open

- From the upper goat path he can cut across to the road and miss the ledge. That is left open on purpose.
- The hidden or abandoned gifts have no consequence here. That belongs to #28.

## Decision

Keep, revise or discard: waiting for Petros.

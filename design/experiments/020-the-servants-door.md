# 020 · The servants’ door

26 December 2026 · Issue #81 · Rule change · Follows [018, The town and the way up](018-the-town-and-the-way-up.md) and the court and hall (#77)

## Hypothesis

If the man you trusted at the farm is waiting for you at the servants’ door, and what he tells you there helps you minutes later in the hall, then players who came in by the front will want to go back and handle the farm differently, because they can see what trust would have given them.

**What the player should feel.** With a friend: *I’m not alone in my own house.* Without one: *everyone in here is looking at me, and I don’t know who is safe.*

## How it goes

Trusted means the *trusted household* ending, where Eumaeus and Telemachus both know him. The farm already promised that player a friend at the servants’ door.

| Beat | By the servants’ door, with a friend | By the front | Label |
| --- | --- | --- | --- |
| The court | Eumaeus says he will be at the servants’ door, left of the porch, and waits beside it. | He says the hall is straight ahead, goes in front and waits by the way in. | Going ahead of the beggar is *Homer* (Od. 17). The rest is *inference* |
| The servants’ door | He draws Odysseus in, and shows him two maids: the queen’s, and Melantho, who tells Melanthius everything. | A kitchen servant has the doorway, and sends beggars round to the front. | *Invented* |
| Coming in | No one turns round. | Every man turns and the talk stops. Eurymachus mocks him. Amphinomus tells him to stop. | The two men’s manners are *Homer* (Od. 18), met a book early (*inference*) |
| The bread | One of the men gives it, without looking. | Amphinomus gives it, and wishes him better luck. | *Homer* (Od. 18), moved |
| After the stool | He knows which maid is the queen’s. | Two maids are looking at him. Either could take the queen a word. | *Invented* |
| The wrong maid | She goes straight to Melanthius, who looks round. The queen’s maid then comes to him herself. | The same. | *Invented*. Penelope hearing the blow herself is *Homer* (Od. 17) |

**Each way shows something the other doesn’t.** The servants’ door shows who can be trusted among the servants. The front shows who is cruel and who is ashamed among the suitors. A trusted player may still go in by the front.

**Another way to the same thing.** Anyone can see Melantho laughing with Melanthius, by going near them before speaking to her.

**Who knows what.** Eumaeus and Telemachus know him. The kitchen servant, the maids, Melanthius and the suitors don’t, and neither way in changes that. If he speaks to the wrong maid, Melanthius knows that the beggar sent the queen a word, and nothing more. Later books can use that.

## Decided on the way

Petros, 26 December, on the issue’s open questions:

- Eumaeus tells him which maid to trust, because it pays off within minutes.
- Only the *trusted household* ending counts.
- Carrying the wine jug in as a pretext is kept for a later experiment.
- The servants’ door has no extra cost. The front has a reward of its own instead, so that neither way is simply right.

Antinous no longer calls him “the one who crept in by the servants’ door”.

## What it must not do

- No message that trust was won or lost, or that there was another way.
- No new place. Four more people stand in the court and hall.
- No change to what the farm decides. This reads the ending it already reaches.

## Playing one part again

- `?from=trusted` starts in the court on a morning when Eumaeus and Telemachus both know him.
- `?from=courtyard` starts in the same place when only Telemachus does.

Both are in the pause menu’s list, and neither touches the real journey.

## Scripted evidence

`tests/logic/climb.test.mjs` plays the court and hall after all five endings, by each way in, with the right maid and the wrong one. In `tests/browser/climb.mjs`, `theServantsDoor` walks in with Eumaeus, and `theFrontAndTheWrongMaid` is sent round, stared at, and speaks to Melantho.

Petros played it on his phone on 26 December: “Feels too busy”, with “no clarity what to do”. So:

- Odysseus now says why he is going in as soon as he is in the court, and Eumaeus says where to go. Before, his reason only came up at the tables.
- After the bread, he notices that only Antinous hasn’t given, and where he sits (*Homer*, Od. 17).
- He then said that with so much happening in the court, “having a clear goal helps”. The goal is Penelope: Odysseus says on arrival that he must reach her as a stranger with news. That she sees such wanderers is *Homer* (Od. 14). That he sets out to reach her is *inference*, because in Homer she sends for him. Eumaeus says to beg at the tables, look for one of her maids and mind Antinous. If he goes to her maid too soon, she tells him to go round the tables first (*invented*). The journal’s thought keeps up with where he is.
- One woman is left at the mill (*Homer*, Od. 20), a little further from the kitchen, and one goat is tied up.

## Questions for the player

The five questions on the issue, and then: *If you played again, what would you do differently?* It works if someone who came in by the front brings up the farm unprompted.

## Decision

Merged 26 December (PR 88). Petros hasn’t given a verdict yet. A few people play the game without it first, so that there is something to compare.

# 023 · Farm or town

27 December 2026 · Issues #90 and #92 · Rule change · Follows [014, The climb](014-the-climb.md) and [020, The servants’ door](020-the-servants-door.md)

## Hypothesis

If Athena only says how things stand, and the road to town is really open, then players will feel that going to Eumaeus or straight home is their own decision, because the world answers either one.

**What the player should feel.** *She has made me angry enough to go there now.* And then, on the road or in the hall: *I chose this, and I can see what it is costing me.*

Petros, 26 December, about Athena: “She tells me I don’t choose this is the issue.” And: “If I need to rest and make allies then I go to him, otherwise I go directly to town, but I need to lose something if I do this.” Going straight there is the impatient way, not the clever one.

## How it goes

| Beat | What happens | Label |
| --- | --- | --- |
| Athena on the beach | Three years of suitors, Penelope’s tears, how many men, where Eumaeus is, which way the house is. No orders. | The facts are *Homer* (Od. 13 and 16). In Homer she sends him to Eumaeus first and tells him to tell no one. Leaving that out is *invented*. |
| The fork | He thinks once of what lies each way. No box. The road is open. | *Invented* |
| Past the bend | He is on the road alone. If he turns round, the farm goes on where he left it, until he enters the court. | *Invented* |
| By Eumaeus’s fire | Eumaeus says the queen sends for him, and that nobody in the hall looks twice at a swineherd. | That she sends for him is *Homer* (Od. 14). That it makes him the way in is *invented*. |

What going straight there costs:

| | After a night at the farm | Straight to town | Label |
| --- | --- | --- | --- |
| **Strength** | He stands like a rock when the stool hits him. | He staggers, and the hall laughs. | The rock is *Homer* (Od. 17). The stagger is *invented*. |
| **A friend** | Eumaeus brings him, or waits at the servants’ door. | Nobody speaks for him or shows him the safe maid. | *Homer* and #81. Going alone is *invented*. |
| **His son** | Telemachus is in the hall. | His place is empty. Antinous boasts of the ship sent to meet him. | The ship is *Homer* (Od. 4). The empty place on this day is *inference*: his father hasn’t waited for him. |

**Who knows what.** He learns of the ambush from Antinous, unless he has heard it. Nobody in town or the hall knows him. Telemachus is at sea and doesn’t know his father is alive.

**Not a dead end.** He can still beg, bear the stool and get his word to Penelope.

## What it must not do

- No message that he has missed something, and no card or box at the fork.
- No change to the farm, the reunion or the road with Eumaeus.
- The court’s goal, reaching Penelope, is unchanged. Whether it should be finding out who is loyal is for later (#90).

## Playing one part again

- `?from=fork` starts below the bend, where the two roads part.
- `?from=straight` starts at the foot of the hall, for a man who came straight there.

Both are in the pause menu’s list, and neither touches the real journey.

## Scripted evidence

`tests/logic/climb.test.mjs` plays both ways from the beach to the end of the court, in both faces. In `tests/browser/climb.mjs`, `farmOrTown` walks out, turns back, eats at the farm and leaves again, and `straightToTheHall` finds the empty place and staggers.

## Open

- When Telemachus comes home, if his father never waited for him.

## Decision

Merged 26 December (PR 106). Petros hasn’t given a verdict yet.

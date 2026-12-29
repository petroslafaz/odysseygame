# 022 · Gold on the beach

26 December 2026 · Issue #28 · Rule change · Follows [020, The servants’ door](020-the-servants-door.md)

## Hypothesis

If the gold you leave on the beach reaches the hall before you do, and the people there treat you as the stranger they were expecting, then players will understand why Odysseus hides it, because they see who noticed and what it cost.

**What the player should feel.** On the beach: *this could give me away.* In the hall: *that’s my cup.*

## How it goes

| Beat | If he left the gold | Label |
| --- | --- | --- |
| The beach | Gold cups, a dish, folded cloaks and a bronze tripod. No coins. | *Homer* (Od. 13): tripods, cauldrons, gold and clothing |
| Athena | She says the gold is foreign, what it will tell whoever finds it, and where the cave is. She gives no order. | *Invented*. In Homer she tells him to hide it |
| The weaver | She talks of foreign gold found on the beach, and no ship. | *Invented* |
| The court | A man at the stones says something behind his hand. Medon says they were told a stranger was coming. Melanthius stops him. | *Invented*. The same scenes as for a man who was talked about at the spring |
| The hall | Antinous drinks from his gold cup, and links the gold to the beggar. | *Invented* |

This happens however quiet he was on the road. He can still win: bringing Melanthius the wine still makes him forget, the servants’ door still opens for a trusted man, and the queen still hears of him.

**Who knows what.** The house knows that a foreigner landed with gold, and Antinous suspects this beggar. Nobody knows that he is Odysseus.

If he hides the gold, nothing in the town or the hall changes.

## Decided on the way

Petros, 26 December: the treasure should be gold, but not coins. He asked why he should hide it and what happens if he doesn’t. From three prices he chose “The hall expects a stranger”, over only seeing the cup, and over also losing the servants’ door.

## Playing one part again

- `?from=shore` starts at the beach with the new gold.
- `?from=gold` starts inside the town wall, with the gold left on the beach.
- `?from=goldhall` starts at the foot of the hall, with the gold left on the beach.

## Scripted evidence

`tests/logic/climb.test.mjs` plays the town and hall with the gold hidden and left, after bearing the kick and after answering it. In `tests/browser/climb.mjs`, `goldLeftBehind` sees the cup and hears Antinous.

## Questions for the player

- *Why did you hide the gold, or leave it?*
- *Whose cup was Antinous drinking from?*

## Decision

Merged 26 December (PR 107). Petros hasn’t given a verdict yet.

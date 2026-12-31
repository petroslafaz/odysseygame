# The Odyssey, the whole poem

[Homeric backbone](../homeric-backbone.md) · [Design principles](../design-principles.md)

Homer’s *Odyssey*, translated by A. T. Murray (London: William Heinemann; New York: G. P. Putnam’s Sons, 1919). One file for each book. The game doesn’t load it.

Use it to check what Homer says, in context, before you label something *Homer*. Cite the book and line, such as Od. 16.71. The number in brackets is a line of the Greek, given about every five lines. To find someone everywhere in the poem: `git grep -n Melanthius design/homer`.

Murray’s English is old-fashioned. Don’t copy it into the game: write fresh words. Petros reads E. V. Rieu’s translation, so his quotes will be worded differently. Rieu is in copyright, so none of it belongs in this public repository.

| Book | The story in the game |
| --- | --- |
| [13](book-13.md) | The beach |
| [14](book-14.md) | Eumaeus’s farm |
| [15](book-15.md) · [16](book-16.md) | Telemachus comes home, and the reunion |
| [17](book-17.md) | The road, the town, the old hound and the hall |
| [18](book-18.md) | The hall in the evening |
| [19](book-19.md) | Penelope by the fire, and the nurse |
| [20](book-20.md) · [21](book-21.md) · [22](book-22.md) · [23](book-23.md) | The last morning, the bow, the fight, and Penelope |

## Source and terms

- **The translation is free to use.** It was first published in 1919 and Murray died in 1940, so it is out of copyright in the United States, and where copyright lasts for the author’s life and 70 years, as in the United Kingdom. The revision of 1995 is still in copyright, and isn’t used here.
- **The digital text** comes from the [Perseus Digital Library](https://www.perseus.tufts.edu/), Tufts University: [`tlg0012.tlg002.perseus-eng3.xml`](https://github.com/PerseusDL/canonical-greekLit/blob/master/data/tlg0012/tlg002/tlg0012.tlg002.perseus-eng3.xml). Perseus offers it under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), so the files in this folder are shared under the same licence. It covers this folder only, not the game.
- **What we changed.** The markup and the empty footnote marks are gone, each book has a heading, and some missing spaces are back. Two line numbers that were wrong in the source are put right: 6.325 (was 320) and 16.280 (was 580). Line 4.145 has no number in the source.

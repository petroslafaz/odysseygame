// THE CLIMB · from the beach to Eumaeus's bread (issue #56, experiment 014)
// A test beside the game. homecoming.ink stays the one source for the game
// itself until Petros keeps or discards this.
//
// Scenes are tunnels. The 3D test starts one at "play" with "scene" set.
//  # speaker:Name   a line in a conversation. The player taps to go on.
//  # aside:Name     a line spoken aloud in the world. It fades without a tap.
//  # sight          something Odysseus sees when he stops to look. It fades too.
//  # reveal         the mist lifts on this line.
// Play the text version in Inky from the top: -> the_shore.
//
// Homer: Athena's mist, the shepherd, the Cretan lie, the cave, her advice, the
// dogs, the bread, the spring under Raven's Rock, the ambush. Inference: the
// swineherd's empty stool. Invented: the goat path, the reflection, seeing the
// ship from the headland, meeting the herdsman on the road, the woman at the well
// and the goat boy. That a boar goes down
// to the suitors every day is Homer (Od. 14).

VAR scene = ""            // the 3D test sets this before "play"
VAR revealed = false      // Athena has named Ithaca and the mist is gone
VAR gifts_hidden = false
VAR saw_cave = false
VAR advised = false       // Athena has given her advice
VAR disguised = false
VAR climbed = false       // he has left the beach, so Athena is on her way to Sparta
VAR way = ""              // "road" or "goat": how he reached the farm
VAR saw_face = false
VAR saw_ship = false
VAR saw_town = false
VAR met_herdsman = false
VAR met_woman = false
VAR met_boy = false       // to a man with a king's face he runs off and tells Eumaeus
VAR watched = false       // he saw Eumaeus lay the empty place
VAR met_dogs = false
VAR called = false
VAR welcomed = false

-> the_shore

=== play ===
{ scene:
- "shepherd": -> shepherd ->
- "gifts": -> gifts ->
- "cave": -> cave ->
- "athena": -> athena ->
- "leave_beach": -> leave_beach ->
- "lost_in_mist": -> lost_in_mist ->
- "spring": -> spring ->
- "headland": -> headland ->
- "ledge": -> ledge ->
- "town_road": -> town_road ->
- "herdsman": -> herdsman ->
- "well": -> well ->
- "goat_boy": -> goat_boy ->
- "dogs": -> dogs ->
- "gate": -> gate ->
}
-> DONE

// ───────────── Book 13 · the beach

=== shepherd ===
The Phaeacians left me sleeping on this shore. Friend, what land is this? # speaker:Odysseus
You must come from very far away. Even in Troy they know the name of Ithaca. # speaker:Shepherd
Ithaca! I heard of it in Crete, before I fled … # speaker:Odysseus
A Cretan now? Even at home you can’t resist a good lie. Look again. # speaker:Athena # reveal
~ revealed = true
I covered the land in mist, so that you couldn’t know it. Now hide your gifts in the cave of the Nymphs, and come to me. # speaker:Athena
->->

=== gifts ===
{ climbed:
    I can’t roll that stone alone. # sight
    ->->
}
~ gifts_hidden = true
The stone will hold. No one will find them. # aside:Athena
->->

// Homer: he made offerings to the Nymphs here, before Troy (Od. 13).
=== cave ===
~ saw_cave = true
I burned offerings to the Nymphs in here, before Troy. The bees never left. # sight
->->

=== athena ===
Suitors feast in your halls, and Penelope puts them off. Tell no one who you are until they have paid. Not even her. # speaker:Athena
~ advised = true
Go first to your swineherd, Eumaeus. He loves you still. I’ll go to Sparta for your son. # speaker:Athena
+ [Give me a face no one knows]
    ~ disguised = true
    Then not even your own son will know you. # aside:Athena
+ [I’ll go as I am]
    Then be careful who sees you. # aside:Athena
-
->->

// He sets foot on the hill. She leaves for good.
=== leave_beach ===
~ climbed = true
{ not advised:
    Then go. Your swineherd Eumaeus is up there. I’m needed in Sparta. # aside:Athena
}
->->

=== lost_in_mist ===
I can’t make out a way up in this mist. # sight
->->

// ───────────── The hill

=== spring ===
~ saw_face = true
{ disguised:
    An old man looks up at me from the water. My own son would pass him by. # sight
- else:
    Twenty years older. But anyone who knew me would know that face. # sight
}
->->

=== headland ===
~ saw_ship = true
A ship close in under the rocks, with her sail down. What is she waiting for? # sight
->->

=== ledge ===
~ watched = true
Eat, my beauties. Better you grow fat than those men in his hall. # aside:Eumaeus
There. Your place, master, same as every day. # aside:Eumaeus
->->

=== town_road ===
~ saw_town = true
That way is the town, and the men in my house. Eumaeus first. # sight
->->

// He is driving the day's boar down. He says nothing unless he is spoken to.
=== herdsman ===
~ met_herdsman = true
{ disguised:
    Mind the boar, old man. He’s our fattest, so he’s for the suitors. They want another every day. # speaker:Herdsman
    Go on up to Eumaeus. He’s never turned a hungry man away. # speaker:Herdsman
- else:
    My lord! I took you for one of the suitors. This boar’s for them. They want our fattest, every day. # speaker:Herdsman
    You’re not one of them, are you? Then go up to Eumaeus. If they ask me, I met no one. # speaker:Herdsman
}
->->

// The same two people for both faces. Lords in this country take things.
=== well ===
~ met_woman = true
{ disguised:
    You’ve come a long way, old man. Drink. Nobody pays for water here. # aside:Woman at the well
- else:
    My lord. The jars are empty. Your friends had the last of the oil. # aside:Woman at the well
}
->->

=== goat_boy ===
~ met_boy = true
{ disguised:
    Mind the brown one, grandfather. He butts. # aside:Goat boy
- else:
    They’re all we have left! You took the others! # aside:Goat boy
}
->->

// ───────────── Book 14 · the farm

=== dogs ===
~ met_dogs = true
Four dogs rush out barking. # speaker:The farm
+ [{disguised:Crouch & drop staff|Crouch low}]
+ [Call for help]
    ~ called = true
-
->->

=== gate ===
{ called:
    Back! Away with you! Lucky I heard you shout, {stranger()}. # speaker:Eumaeus
- else:
    Back! Away with you! Quick thinking, {stranger()}. They nearly tore you to pieces. # speaker:Eumaeus
}
{ met_boy and not disguised:
    The goat boy ran in here shouting that a suitor was coming. You don’t talk like one. There’s bread for you. Zeus watches over strangers. # speaker:Eumaeus
- else:
    The suitors eat my master’s pigs. Still, there’s bread for you. Zeus watches over strangers. # speaker:Eumaeus
}
{
- not disguised:
    For a moment there, I nearly called you by his name. # speaker:Eumaeus
- watched:
    You’re looking at the empty stool. It’s his. Twenty years, and I still set a place for him. # speaker:Eumaeus
- else:
    Twenty years, and I still set a place for him. # speaker:Eumaeus
}
~ welcomed = true
->->

=== function stranger()
{ disguised:
    ~ return "old man"
}
~ return "stranger"

// ───────────── The text version

=== the_shore ===
You wake beside a chest of gold. Mist on every side. A shepherd stands near the water.
+ [Go to the shepherd]
    -> shepherd -> beach
+ [Look for a way up]
    -> lost_in_mist -> the_shore

=== beach ===
+ {not gifts_hidden} [Carry the gifts to the cave]
    -> gifts -> beach
+ {not saw_cave} [Look round the cave]
    -> cave -> beach
+ {not advised} [Go to Athena]
    -> athena -> beach
+ [Climb]
    -> leave_beach -> hill

=== hill ===
The road bends away to the right. A goat path goes straight up.
+ [Take the road]
    ~ way = "road"
    -> road
+ [Take the goat path]
    ~ way = "goat"
    -> goat_path

=== road ===
+ {not saw_face} [Turn off to the spring]
    -> spring -> road
+ {not met_woman} [Stop at the well]
    -> well -> road
+ {not met_herdsman} [Speak to the man driving a boar]
    -> herdsman -> road
+ {not saw_town} [Look along the road to town]
    -> town_road -> road
+ [Go on to the farm]
    -> farm

=== goat_path ===
+ {not met_boy} [Pass the boy with the goats]
    -> goat_boy -> goat_path
+ {not saw_ship} [Walk out on the headland]
    -> headland -> goat_path
+ {not watched} [Stop on the ledge above the yard]
    -> ledge -> goat_path
+ [Go down to the farm]
    -> farm

=== farm ===
-> dogs -> gate -> END

// ───────────── The journal
// It keeps what has happened and whom he has met. It never says what to do.
// The game asks for one line at a time. An empty line means there is nothing yet.

=== function journal_place()
{
- welcomed: ~ return "At Eumaeus’s farm"
- climbed: ~ return "On the hill"
- revealed: ~ return "Phorcys Bay"
}
~ return "An unknown shore"

=== function journal_face()
{
- disguised: ~ return "Odysseus, with an old beggar’s face"
- climbed: ~ return "Odysseus, in his own face"
}
~ return "Odysseus, King of Ithaca"

=== function journal_thought()
{
- welcomed and disguised: ~ return "He feeds a beggar better than they feed on me."
- welcomed: ~ return "He nearly said my name. How long before someone does?"
- climbed: ~ return "Twenty years. The hill is steeper than I remember."
- advised: ~ return "Not even Penelope may know."
- revealed: ~ return "Twenty years away. What has become of my house?"
}
~ return "Where have they left me? I know nothing of this shore."

// What the journal says about a scene he has lived through.
=== function journal_line(name)
{ name:
- "shepherd": ~ return "You woke on a shore you didn’t know. A young shepherd told you it was Ithaca. You told him you were a Cretan, and he turned out to be Athena."
- "cave": ~ return "You stood in the cave where you once burned offerings to the Nymphs."
- "gifts":
    { gifts_hidden:
        ~ return "You carried the Phaeacians’ gifts into the cave. Athena shut it with a stone."
    }
    ~ return ""
- "athena":
    { disguised:
        ~ return "Athena told you about the suitors in your house. You asked her for a face no one knows, and she made you an old beggar. Then she went to Sparta for your son."
    }
    ~ return "Athena told you about the suitors in your house. You chose to go in your own face. Then she went to Sparta for your son."
- "leave_beach":
    { not gifts_hidden:
        ~ return "You left the bay with the gifts still lying on the sand."
    }
    ~ return ""
- "well":
    { disguised:
        ~ return "A woman at the well gave you water, and asked for nothing."
    }
    ~ return "A woman at the well took you for one of the suitors’ friends."
- "goat_boy":
    { disguised:
        ~ return "A boy with goats warned you about the brown one."
    }
    ~ return "A boy with goats took you for a suitor and ran."
- "herdsman": ~ return "One of Eumaeus’s men was driving a boar to the suitors. They want the fattest every day."
- "spring":
    { disguised:
        ~ return "You saw your new face in the spring."
    }
    ~ return "You saw your face in the spring, twenty years older."
- "headland": ~ return "A ship lay close in under the headland with her sail down."
- "town_road": ~ return "You looked along the road to town, and turned back."
- "ledge": ~ return "From the ledge you watched Eumaeus lay a place for a man who wasn’t there."
- "dogs":
    { called:
        ~ return "Four dogs rushed you at the farm. You called for help."
    }
    ~ return "Four dogs rushed you at the farm. You crouched, and they held off."
- "gate": ~ return "Eumaeus drove the dogs away and gave you bread. He does not know who you are."
}
~ return ""

// People, in the order he hears of them: "Name / who they are to him".
=== function journal_person(i)
{ i:
- 0: ~ return "Penelope / Your wife, Queen of Ithaca"
- 1: ~ return "Telemachus / Your son. He was a baby when you left."
- 2:
    { revealed:
        ~ return "Athena / The goddess who looks after you"
    }
- 3:
    { advised or climbed:
        ~ return "Eumaeus / Your swineherd. He lives up the hill."
    }
- 4:
    { advised or climbed:
        ~ return "The suitors / Men who want to marry Penelope. They live off your house while you are away."
    }
- 5:
    { met_woman:
        ~ return "The woman at the well / She draws water by the road."
    }
- 6:
    { met_boy:
        ~ return "The goat boy / He minds the last of the goats."
    }
- 7:
    { met_herdsman:
        ~ return "The herdsman / One of Eumaeus’s men"
    }
}
~ return ""

// Each book beside the poem, once he has lived through it.
// "Title / In the poem / What we changed / Your journey"
=== function journal_book(i)
{ i:
- 0:
    { climbed:
        ~ return "13 · The mist lifts / Athena hides Ithaca in mist so that Odysseus does not know his own land. She comes to him as a young shepherd, and he tells her he is a Cretan. They hide his gifts in the cave of the Nymphs. Then she makes him an old beggar and leaves for Sparta. / The mist lifts sooner here. You can climb in your own face, or leave the gifts behind. The fisherman’s hut is invented. / " + book_thirteen()
    }
- 1:
    { welcomed:
        ~ return "14 · The swineherd / Odysseus takes a rough path up through the woods. Four dogs rush him. He sits down and lets go of his stick, and Eumaeus drives them off. Eumaeus feeds him and speaks of the master he misses. / The choice of two ways, the woman at the well, the goat boy and the empty stool are invented. The daily boar for the suitors is Homer’s. / " + book_fourteen()
    }
}
~ return ""

=== function book_thirteen()
{
- gifts_hidden and disguised: ~ return "You hid the gifts and took the beggar’s face, as in Homer."
- gifts_hidden: ~ return "You hid the gifts, as in Homer, but kept your own face."
- disguised: ~ return "You took the beggar’s face, as in Homer, but left the gifts on the sand."
}
~ return "You kept your own face and left the gifts on the sand. Homer’s Odysseus does neither."

=== function book_fourteen()
{ way == "goat":
    { called:
        ~ return "You came up the goat path and called for help when the dogs ran at you."
    }
    ~ return "You came up the goat path and crouched when the dogs ran at you."
}
{ called:
    ~ return "You came up by the road and called for help when the dogs ran at you."
}
~ return "You came up by the road and crouched when the dogs ran at you."

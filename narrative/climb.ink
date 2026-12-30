// THE CLIMB · from the beach to the reunion with Telemachus
// (issues #56, #59 and #60, experiments 014 to 016)
// A test beside the game. homecoming.ink stays the one source for the game
// itself until Petros keeps or discards this.
//
// Scenes are tunnels. The 3D test starts one at "play" with "scene" set.
//  # speaker:Name   a line in a conversation. The player taps to go on.
//  # aside:Name     a line spoken aloud in the world. It fades without a tap.
//  # sight          something Odysseus sees when he stops to look. It fades too.
//  # reveal         the mist lifts on this line.
//  # warning        with one of the others: what a choice will cost him. An owl
//                   calls, and the line stays until it can be read, even if he
//                   walks on. Keep these few, or nobody will listen for the owl.
// Play the text version in Inky from the top: -> the_shore.
//
// Homer: Athena's mist, the shepherd, the Cretan lie, the cave, her advice, the
// dogs, the bread, the spring under Raven's Rock, the ambush. Inference: the
// swineherd's empty stool. Invented: the goat path, the reflection, seeing the
// ship from the headland, meeting the herdsman on the road, the woman at the well
// and the goat boy. That a boar goes down to the suitors every day is Homer
// (Od. 14). The day at the farm has its own labels, further down.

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

// The day at the farm. What people know and think of him. Never shown.
VAR earshot = false       // the game says so: the farmhand is near enough to hear
VAR apart = false         // he asked Eumaeus to talk somewhere else
VAR tale = false
VAR kept = 0              // times he has kept his secret alone with Eumaeus, since he last told him anything
VAR hushed = false        // Eumaeus has warned him about the lad
VAR claim = "none"        // none, doubted or known: what Eumaeus makes of his name
VAR word = "quiet"        // quiet, overheard, stopped or spread: his name on its way to town
VAR suspicion = 0
VAR observed = false      // he heard Eumaeus pray for his master
VAR weaving = false       // he heard how Penelope holds out
VAR pressed = false       // he asked who is loyal
VAR apologised = false
VAR met_farmhand = false
VAR heard = false         // he knows the suitors are waiting for Telemachus
VAR sat = false
VAR staying = false       // he chose the night
VAR slept = false

// Telemachus, and how it ends.
VAR son = ""              // "", ashore, greeted, alone, chosen, known or gone
VAR passed = false        // they met on the road, and he didn't know his father
VAR spoke_with_son = false // Telemachus has talked to the stranger at the farm
VAR confided = false      // the stranger told him something worth hearing
VAR shown = false         // Athena has given Odysseus his own face back
VAR aged = false          // and then a beggar's face, for the road to town
VAR early = false         // he is on the road to town alone, before his son knows him
VAR turned_back = false   // he set out alone, and came back to the farm's side of the hill
VAR away = false          // his son isn't home yet, and his place in the hall is empty
VAR ended = ""            // secret, household, rumour, uneasy or missed

// The road to town (issue #66). What the town makes of him comes from here.
VAR set_out = false       // he is on the road to town, or beyond it
VAR met_goatherd = false
VAR bore = ""             // endured, answered or marked: what Melanthius saw of him at the spring
VAR at_town = false       // he has come to the wall
VAR met_weaver = false    // the weaver at her loom, in the town
VAR met_baker = false
VAR met_lad = false       // the boy with two goats
VAR saw_hall = false      // he has seen the palace walls above the roofs
VAR at_palace = false     // he has come to the stable doors and Argos

// The court and the hall (issue #77). Who has seen him, and what he did there.
VAR in_court = false      // he has come through the gate
VAR jug = ""              // "", carried or given: the last jug of wine, from the kitchen to the jars
VAR met_medon = false
VAR met_jars = false      // Melanthius at the wine jars
VAR vouched = false       // he said Eumaeus brought him, so his name is on the swineherd's
VAR in_hall = false
VAR met_prince = false
VAR fed = false           // he went round the tables with his wallet open
VAR stood = ""            // answered or silent: what he did when the stool came
VAR struck = false        // Antinous's stool
VAR word_sent = false     // the queen’s maid has told him that Penelope asks for him
VAR saw_altar = false     // what there is to come upon in the court
VAR saw_game = false
VAR saw_discus = false
VAR saw_beasts = false
VAR saw_quern = false
VAR saw_window = false
VAR saw_store = false
VAR by_passage = false    // he has been to the servants' door
VAR guarded = false       // a man with his own face has a chair from Antinous, and is watched
VAR told = false          // Eumaeus has shown him which maid is the queen's
VAR came = "front"        // the game says so as he comes into the hall: front, or door for the servants' door
VAR saw_pourer = false    // he saw the maid with the wine laughing with Melanthius

// The evening with Penelope (issue #136).
VAR dusk = false          // the men have gone home, and he waits in the hall
VAR queen_down = false    // she has come down, and asked him to sit with her
VAR gave = ""             // cretan or name: who he told her he was. If name, Melantho heard it
VAR clasp = ""            // told or kept: whether he let her see that he knew it
VAR met_queen = false     // they have talked

// The nurse and the scar (issue #138).
VAR lit = ""              // dark or light: whether he turned from the fire before she washed his feet
VAR nurse = ""            // held, hushed or spoke: what he did when she knew him
VAR met_nurse = false     // she has gone for more water

// The farm on trial (issue #171, experiment 032). Only its own start link sets
// "trial", so nobody else meets any of it.
VAR trial = false
VAR noticed = 0           // what Ossa makes of him: 0 nothing, 3 a story worth taking to town
VAR sat_on = ""           // ground, stool or given: where he sat first. Given: Eumaeus led him to the stool
VAR story = ""            // cretan, landed or silent: what Ossa has to tell in town. Later home, or caught: she knows he lied
VAR ossa_at = "yard"       // yard, town, back or leaving: where Ossa is
VAR wants_news = false    // Ossa has asked for a story
VAR doubts = false        // she has a question about the ship he told her of
VAR deal = false          // she knows the ship was a lie, and keeps it going
VAR asked = false         // Eumaeus has asked him about his master
VAR hoped = false         // he told Eumaeus that his king is coming home
VAR slip = ""             // stool, cup or name: how Eumaeus is giving him away now
VAR slips = 0             // how many times he has
VAR slipped = ""          // which of them he has, each with a space after it
VAR north = false         // his son is off to the north shore, to look for him there
VAR let_in = ""           // in, friend, son or shut: how he got past the gate of the town
VAR late = false          // Eumaeus has asked him to stay the night

-> opening

=== play ===
{ scene:
- "shepherd": -> shepherd ->
- "gifts": -> gifts ->
- "cave": -> cave ->
- "athena": -> athena ->
- "call_back": -> call_back ->
- "gold_left": -> gold_left ->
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
- "farmer": -> farmer ->
- "prayer": -> prayer ->
- "fire": -> fire ->
- "farmhand": -> farmhand ->
- "night": -> night ->
- "voyage": -> voyage ->
- "morning": -> morning ->
- "passing": -> passing ->
- "footsteps": -> footsteps ->
- "message": -> message ->
- "visit": -> visit ->
- "leaves": -> leaves ->
- "reveal": -> reveal ->
- "embrace": -> embrace ->
- "homeward": -> homeward ->
- "east_road": -> east_road ->
- "go_alone": -> go_alone ->
- "setout": -> setout ->
- "melanthius": -> melanthius ->
- "town_edge": -> town_edge ->
- "weaver": -> weaver ->
- "baker": -> baker ->
- "lad": -> lad ->
- "upper": -> upper ->
- "argos": -> argos ->
- "court": -> court ->
- "jug": -> jug_taken ->
- "medon": -> medon ->
- "jars": -> jars ->
- "hall": -> hall ->
- "prince": -> prince ->
- "bread": -> bread ->
- "footstool": -> footstool ->
- "word": -> maid_word ->
- "dusk": -> dusk_falls ->
- "queen": -> by_the_queen ->
- "nurse": -> by_the_nurse ->
- "chair": -> chair ->
- "altar": -> altar_seen ->
- "draughts": -> draughts_seen ->
- "discus": -> discus_seen ->
- "beasts": -> beasts_seen ->
- "quern": -> quern_seen ->
- "window": -> window_seen ->
- "store": -> store_seen ->
- "passage": -> passage_seen ->
- "pourer": -> pourer_seen ->
- "yard_ledge": -> yard_ledge ->
- "yard_dogs": -> yard_dogs ->
- "yard_down": -> yard_down ->
- "yard_through": -> yard_through ->
- "yard_welcome": -> yard_welcome ->
- "yard_sits": -> yard_sits ->
- "yard_call": -> yard_call ->
- "yard_news": -> yard_news ->
- "yard_back": -> yard_back ->
- "yard_proof": -> yard_proof ->
- "yard_hope": -> yard_hope ->
- "yard_slip": -> yard_slip ->
- "yard_covers": -> yard_covers ->
- "yard_gives": -> yard_gives ->
- "yard_away": -> yard_away ->
- "yard_joins": -> yard_joins ->
- "yard_name": -> yard_name ->
- "yard_leaves": -> yard_leaves ->
- "yard_catch": -> yard_catch ->
- "yard_late": -> yard_late ->
- "yard_night": -> yard_night ->
- "yard_meets": -> yard_meets ->
- "yard_blurts": -> yard_blurts ->
- "yard_swallows": -> yard_swallows ->
- "yard_rises": -> yard_rises ->
- "yard_sends": -> yard_sends ->
- "yard_road": -> yard_road ->
- "yard_gate": -> yard_gate ->
- "yard_square": -> yard_square ->
- "yard_above": -> yard_above ->
}
-> DONE

// ───────────── Before the beach

// What a new journey opens with (issue #84), under the sun of the loading
// screen. A storyteller speaks, so it stays "he" to the end: we know about the
// suitors, and he doesn’t yet. It never says that the shore is Ithaca.
// Homer: all of it (Od. 1 and 13, and the 108 are counted in Od. 16). Invented: telling it before he wakes.
=== function intro(i)
{ i:
- 0: ~ return "Twenty years away from home. Most think Odysseus is dead."
- 1: ~ return "108 men feast in his palace. They court his wife, Penelope, and want his son Telemachus dead."
- 2: ~ return "He wakes on a shore he doesn’t recognise."
}
~ return ""

// ───────────── Book 13 · the beach

=== shepherd ===
The Phaeacians left me sleeping on this shore. Friend, what land is this? # speaker:Odysseus
You must come from very far away. Even in Troy they know the name of Ithaca. # speaker:Shepherd
Ithaca! I heard of it in Crete, before I fled … # speaker:Odysseus
// Before her line, not after it: the light, the sound and her true shape come together.
~ revealed = true
A Cretan now? You can’t resist a good lie. I hid Ithaca in mist, so you wouldn’t know it. Look again. # speaker:Athena # reveal
// She says what is so, and he decides (issue #28). Homer: he hides the gifts because
// she tells him to (Od. 13). Invented: that she leaves it to him.
That gold isn’t from Ithaca. Whoever finds it will know someone has landed. The cave of the Nymphs is close by. # speaker:Athena # warning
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

// Farm or town (issues #90 and #92). She says what is so, and leaves it to him.
// Homer: three years of suitors, Penelope's tears, how many there are, Eumaeus
// with the pigs, Sparta (Od. 13 and 16). In Homer she also tells him what to do:
// go to Eumaeus first, and tell no one. Invented: that she doesn't.
=== athena ===
For three years suitors have feasted in your hall and courted your wife. She still weeps for you. # speaker:Athena
~ advised = true
There are more than a hundred of them. Eumaeus keeps your pigs up the hill. The other road goes to your house. # speaker:Athena
I’ll go to Sparta for your son. What face will you wear? # speaker:Athena
+ [Give me a face no one knows]
    ~ disguised = true
    Then not even your own son will know you. # aside:Athena
+ [I’ll go as I am]
    Then be careful who sees you. # aside:Athena # warning
-
->->

// At the foot of the steps, while he can still turn round. Each is said once, and
// only if it is so. Neither stops him. Invented: that she calls after him, and
// that he looks back at the gold.
=== call_back ===
Wait. Suitors fill your house, courting your wife. They’d know that face. # aside:Athena # warning
->->

=== gold_left ===
The gold is still in the open. Someone will find it. # sight # warning
->->

// He sets foot on the hill. She leaves for good.
=== leave_beach ===
~ climbed = true
{
- advised and not gifts_hidden:
    // He has just thought of the gold. One warning at a time.
- advised:
    I could be at my own door by nightfall. Alone, and hungry. # sight # warning
- else:
    Then go. Eumaeus keeps your pigs, up there. I’m needed in Sparta. # aside:Athena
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
That way is my house, and a hundred men. Back up the hill, Eumaeus has bread and a bed. # sight # warning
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
    The goat boy took you for a suitor. You don’t talk like one. There’s bread for you. Zeus watches over strangers. # speaker:Eumaeus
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
Look round, if you like. When you’re tired, there’s room by my fire. # aside:Eumaeus
{ disguised:
    He keeps a place for me. Do I tell him? # sight
- else:
    He nearly said my name. Do I tell him he’s right? # sight
}
->->

=== function stranger()
{ disguised:
    ~ return "old man"
}
~ return "stranger"

// ───────────── Book 14 · the day at the farm
// He walks up to people, or he doesn't. Nothing is counted. Night comes when he
// chooses to stay by the fire.
//
// Homer (Od. 14): the Cretan tale and that Eumaeus won't believe news of his
// master, the prayer for his return, the cloak at Troy, Eumaeus asleep outside
// with the pigs. Homer elsewhere: the scar (Od. 19 and 21), the weaving (Od. 2
// and 19), the ship in wait for Telemachus (Od. 4). Inference: showing Eumaeus
// the scar this early, and that he hides the queen's business from a man who
// asks too much. Invented: the farmhand, and the name on its way to town.

=== function wary()
~ return pressed and not apologised

// He shows the scar only where nobody else can see it, and only a man Eumaeus
// is ready to look at twice gets that far: one with his master's face, or one
// who has heard him pray for his master or talk about the queen.
=== function can_prove()
~ return not earshot and claim != "known" and not wary() and (not disguised or observed or weaving)

// Has he anything to say to Eumaeus? "anywhere", "apart" or "".
=== function to_say()
{ claim == "known":
    ~ return ""
}
{ claim == "none" and not tale:
    ~ return "anywhere"
}
{ claim == "none" or (not wary() and (not disguised or observed or weaving)):
    ~ return "apart"
}
~ return ""

// Eumaeus asks once. After that he only listens, so coming back is never the
// same talk again. Homer: he feeds a guest before he asks. Invented: the words.
=== farmer ===
{
- earshot and hushed:
    The lad can still hear us, {stranger()}. # speaker:Eumaeus
- earshot:
    ~ hushed = true
    Mind your words. That lad carries every story to town. Now, who are you, {stranger()}? # speaker:Eumaeus
- kept == 1:
    I said I wouldn’t ask again, {stranger()}. But I’m listening. # speaker:Eumaeus
- kept > 1:
    Still here, {stranger()}. Take your time. # speaker:Eumaeus
- claim == "doubted":
    No one can hear us now. My king had a scar on his leg, from a boar. A name isn’t enough. # speaker:Eumaeus
- tale:
    No one can hear us now. Was there more to that story of yours? # speaker:Eumaeus
- else:
    No one can hear us now. So, who are you, {stranger()}? # speaker:Eumaeus
}
+ {not tale and claim == "none"} [Tell him I’m from Crete]
    ~ tale = true
    ~ kept = 0
    I’m a Cretan. I fought at Troy, and I’ve heard that your king is alive. # speaker:Odysseus
    Every wanderer tells me that, and hopes for a cloak. Eat. You owe me no stories. # speaker:Eumaeus
+ {can_prove()} [Show him my scar]
    -> show_scar ->
+ {claim == "none" and not can_prove()} [Tell him my name]
    -> give_name ->
+ {earshot and not apart} [Ask to talk somewhere else]
    ~ apart = true
    Under the big tree, then. I have to see to the old sow. The lad never goes near her. # aside:Eumaeus
+ [{tale:Keep my secret|Say nothing}]
    -> keep_quiet ->
-
->->

=== keep_quiet ===
{ not earshot:
    ~ kept = MIN(2, kept + 1)
    { kept == 1:
        Keep it to yourself, then. I won’t ask again. # aside:Eumaeus
    }
}
->->

=== give_name ===
I’m Odysseus. I’ve come home. # speaker:Odysseus
~ claim = "doubted"
~ kept = 0
~ suspicion += 1
{ earshot:
    ~ word = "overheard"
    Another one! I’ve fed too many false kings. Eat your bread, and leave my master’s name alone. # speaker:Eumaeus
    The king? He says he’s the king! Wait till they hear this in town! # aside:Farmhand
    There he goes. The whole town will have it by morning. # aside:Eumaeus
- else:
    I’ve fed too many men who told me that. Leave my master’s name alone. # speaker:Eumaeus
}
->->

=== show_scar ===
Look at my leg. A boar gave me that when I was a boy. # speaker:Odysseus
{ claim == "doubted":
    ~ suspicion = MAX(0, suspicion - 1)
}
~ claim = "known"
My king. And my dogs nearly had you! # speaker:Eumaeus
I won’t tell a soul. But your son must hear it from you, not from me. # speaker:Eumaeus
->->

=== prayer ===
~ observed = true
{ claim == "known":
    Zeus, you’ve brought him home. Now bring his boy home safe. # aside:Eumaeus
- else:
    The first piece is for the gods. Zeus, send my master home. # aside:Eumaeus
    { disguised:
        He means it. If we were alone, he might believe my scar. # sight
    - else:
        He means it. Twenty years, and he still asks. # sight
    }
}
->->

=== fire ===
{
- wary():
    There’s room at my fire. But I keep the queen’s business to myself. # speaker:Eumaeus
- claim == "known":
    Sit down, my king. If the lad asks, you’re a traveller with cold feet. # speaker:Eumaeus
- sat:
    There’s always room. The nights are cold up here. # speaker:Eumaeus
- else:
    Sit down. My master used to sit there. His wife still keeps his place, too. # speaker:Eumaeus
}
// Homer: he goes to the palace only when Penelope sends for him (Od. 14).
// Invented: that this makes him the way in.
{ not sat and not wary():
    The queen sends for me when there’s news. Nobody in that hall looks twice at a swineherd. # speaker:Eumaeus
}
~ sat = true
-> by_the_fire ->
->->

=== by_the_fire ===
+ {not weaving and not wary()} [Ask about Penelope]
    ~ weaving = true
    She told them she’d marry once her weaving was done. Every night she undid it. It fooled them for three years. # speaker:Eumaeus
    -> by_the_fire
+ {not pressed and claim != "known"} [Ask who is loyal to her]
    ~ pressed = true
    ~ suspicion += 1
    Who sent you to ask me that? I’ll give you bread, but I won’t give you names. # speaker:Eumaeus
    -> by_the_fire
+ {wary()} [Say I’m sorry]
    ~ apologised = true
    ~ suspicion = MAX(0, suspicion - 1)
    We’ve both had hard years. Let’s say no more about it. # speaker:Eumaeus
    -> by_the_fire
+ [Stay here for the night]
    ~ staying = true
+ [Get up again]
-
->->

// He knows the ship under the headland, and he tells everyone everything.
=== farmhand ===
~ met_farmhand = true
{ word == "overheard":
    -> to_town ->
- else:
    ~ heard = true
    { disguised:
        Heard the news, grandfather? The suitors sent a ship out. They mean to kill the prince on his way home. # speaker:Farmhand
    - else:
        You’ll know more than I do, my lord. Your friends sent a ship out to catch the prince on his way home. # speaker:Farmhand
    }
    { saw_ship:
        The ship under the headland. So that’s who she’s waiting for. # sight
    - else:
        My son. And Athena has gone to fetch him. # sight
    }
}
->->

=== to_town ===
They’ll give me supper for this! The king, up at the pig farm! # speaker:Farmhand
+ [Give him my silver to keep quiet]
    ~ word = "stopped"
    { disguised:
        For me? Then all I saw was an old beggar. I’ll go back up. # speaker:Farmhand
    - else:
        For me? Then all I saw was a traveller. I’ll go back up. # speaker:Farmhand
    }
+ [Let him go]
    ~ word = "spread"
    I’ll be there before dark! # aside:Farmhand
-
->->

=== night ===
{ claim == "known":
    I have no bed fit for a king. Take my thick cloak, at least. # speaker:Eumaeus
    Call me {stranger()}, as you did this morning. But I’ll take the cloak. # speaker:Odysseus
- else:
    One cold night at Troy I had no cloak. Odysseus sent a man off to the ships, and I slept in the cloak he left. # speaker:Odysseus
    That’s a clever way to ask. Here, take mine for the night. # speaker:Eumaeus
}
He’s gone out to sleep beside the pigs, in the wind. No one told him to. # sight
{ word == "overheard":
    ~ word = "spread"
}
~ staying = false
~ slept = true
->->

// ───────────── Book 14 · the farm on trial (issue #171, experiment 032)
// One rule: every friend who knows him makes him stronger, and makes the secret
// harder to keep. All of Ossa shows how it is going: she weaves while she has no
// interest, stops and turns to him, then leaves the basket and comes after him.
// No line says so. For a man with the beggar's face only.
//
// Homer (Od. 14): he sits down for the dogs and lets his staff fall, the skin of
// a wild goat to sit on, the wine in Eumaeus's own cup, that Eumaeus asks for
// news and believes none of it. Homer elsewhere: the scar (Od. 19 and 21), that
// Eumaeus was stolen from home as a child (Od. 15), and that Athena doesn't trust
// him to keep the secret (Od. 16). Invented: the farmhand, the stool, telling
// Eumaeus this early, and all that his joy gives away.

=== yard_ledge ===
~ watched = true
Eat, my beauties. Better you grow fat than those men in his hall. # aside:Eumaeus
Are you weaving, Ossa, or listening? # aside:Eumaeus
Both. # aside:Ossa
There. Your place, master, same as every day. # aside:Eumaeus
->->

=== yard_dogs ===
Four of them. Dogs go for a man on his feet. # sight
->->

=== yard_down ===
~ met_dogs = true
Down! Get back! You knew what to do, old man. # aside:Eumaeus
->->

=== yard_through ===
~ met_dogs = true
~ called = true
~ noticed += 1
Back! Away with you! They could have torn you to pieces, old man! # aside:Eumaeus
Straight into them! I’d pay to see that again. # aside:Ossa
->->

=== yard_welcome ===
~ welcomed = true
Come and eat. There’s bread, and a goatskin by the fire. # aside:Eumaeus
->->

=== yard_sits ===
{ sat_on:
- "stool":
    ~ noticed += 1
    Nobody sits there. # aside:Eumaeus
    No. Stay. Eat your bread. You sat down as if you’d done it before. # aside:Eumaeus
- else:
    That skin is off my own bed. My master would have given you a better one. # aside:Eumaeus
    That’s his stool. Twenty years, and I still put it out. # aside:Eumaeus
}
->->

=== yard_call ===
~ wants_news = true
You there, grandfather. I’m off to town soon, and I don’t like to go with nothing to tell. # aside:Ossa
->->

=== yard_news ===
~ met_farmhand = true
The baskets cost money. News I take for nothing. So what have you got? # speaker:Ossa
+ [“I’m a Cretan, on my way home”]
    ~ story = "cretan"
    ~ noticed = MAX(0, noticed - 1)
    A Cretan! Every Cretan I’ve met was a good liar. They’ll like you. # speaker:Ossa
+ [“Your king has landed, on the north shore”]
    ~ story = "landed"
    The king? On the north shore? Oh, that’s good. That’s worth the walk. # speaker:Ossa
+ [Say nothing]
    ~ story = "silent"
    ~ noticed += 1
    Then I’ll make something up. I usually do. # speaker:Ossa
-
{ noticed < 3 and ossa_at == "yard":
    ~ ossa_at = "town"
}
->->

=== yard_back ===
~ ossa_at = "back"
{ story:
- "cretan":
    They liked your Cretan, grandfather. The baker’s keeping a loaf for you. # aside:Ossa
- "landed":
    ~ doubts = true
    I said twenty ships. One sounded thin. # aside:Ossa
    And off they ran, all of Antinous’s men! They’re halfway to the north shore. # aside:Ossa
- else:
    I told them you jumped off a pirate ship. They’re locking their doors! # aside:Ossa
}
->->

// She has thought about it on the way back. While her basket is on the ground she
// is looking for a lie, and she finds this one.
=== yard_proof ===
~ doubts = false
One thing, grandfather. You came up from the south. So who told you about the north shore? # speaker:Ossa
+ [“A sailor I met on the way”]
    { noticed >= 2:
        ~ noticed += 1
        ~ story = "caught"
        What was he called? You see, you had to think. There’s no sailor. There’s no ship! # speaker:Ossa
    - else:
        Sailors. They always hear it first. # speaker:Ossa
    }
+ [“Nobody. I made it up”]
    ~ deal = true
    ~ noticed = MAX(0, noticed - 1)
    I knew it! And they ran! Don’t you dare tell anyone. I want to see how long it lasts. # speaker:Ossa
+ [Say nothing]
    ~ noticed += 1
    People only do that when the answer’s good. # speaker:Ossa
-
->->

=== yard_hope ===
{
- asked:
    I’m still listening, old man. # speaker:Eumaeus
- sat_on == "stool":
    You sat on that stool as if you knew it. Who are you, old man? # speaker:Eumaeus
- else:
    You’ve been on the roads, old man. Have you heard anything of my master? Is there any hope? # speaker:Eumaeus
}
~ asked = true
+ [Show him my scar]
    -> yard_scar ->
+ {not hoped} [Tell him his king is coming home]
    ~ hoped = true
    He’s coming, friend. Before this moon is out. # speaker:Odysseus
    They all tell me that, and I give them all a cloak. He’s dead, old man. Eat. # speaker:Eumaeus
    He’s gone to see to the pigs, so that I won’t see his face. # sight
+ [Say nothing]
    { hoped:
        Rest, then. # speaker:Eumaeus
    - else:
        No. I didn’t think so. # speaker:Eumaeus
    }
-
->->

=== yard_scar ===
~ claim = "known"
Look at my leg. A boar gave me that when I was a boy. # speaker:Odysseus
{ sat_on:
- "stool":
    I knew it! I knew it when you sat down! # speaker:Eumaeus
- "ground":
    My king! And I sat you on the ground! # speaker:Eumaeus
- else:
    My king! And my dogs nearly had you! # speaker:Eumaeus
}
{ earshot:
    ~ noticed += 1
    What was that? What did he say? # aside:Ossa
}
I won’t tell a soul. # speaker:Eumaeus
He can’t stop smiling. # sight
->->

// He means every word of his promise. This is what his joy does with it.
=== yard_slip ===
{ slip:
- "stool":
    Sit, my… old man. Not there. Here, take the stool. # aside:Eumaeus
- "cup":
    Here. It’s the good wine. I’ve been keeping it for… for guests. # aside:Eumaeus
- "name":
    My king! Where are you going? Come and see the piglets! # aside:Eumaeus
}
->->

// Odysseus plays the beggar.
=== yard_covers ===
{ slip:
- "stool":
    I’m fine on the ground. A stool like that isn’t for beggars. # aside:Odysseus
    See? Even he knows. You’ve never let me sit there. # aside:Ossa
- "cup":
    For me? In the master’s cup? What are we celebrating? # aside:Ossa
    Baskets! We’re celebrating… baskets! # aside:Eumaeus
}
-> slip_over ->
->->

// Odysseus takes what is offered.
=== yard_gives ===
{ slip:
- "stool":
    It still fits you. # aside:Eumaeus
    You told me nobody sits there. # aside:Ossa
- "cup":
    From your own vines. Twenty years I’ve kept it. # aside:Eumaeus
    Three years I’ve been coming here, and he gives me water. # aside:Ossa
}
~ noticed += 1
-> slip_over ->
->->

// He gets up and goes, and there is nobody left to make a fuss of.
=== yard_away ===
{ slip:
- "name":
    ~ noticed += 1
    Who’s he calling king? And why is the old man running? # aside:Ossa
- else:
    Yes. Go and stretch your legs, old man. I’ll… feed the pigs. # aside:Eumaeus
}
-> slip_over ->
->->

// He goes over to Ossa, who looks at him instead.
=== yard_joins ===
{ slip:
- "stool":
    What are you making? # speaker:Odysseus
    A basket. You’ve seen a basket before, grandfather. What are you hiding? # speaker:Ossa
- "cup":
    Your master’s generous today. # speaker:Odysseus
    He’s not my master. He buys a basket a month, and I’ve never had wine for it. # speaker:Ossa
}
-> slip_over ->
->->

=== slip_over ===
~ slipped = slipped + slip + " "
~ slip = ""
~ slips += 1
->->

=== yard_name ===
He called you “my king”. I heard him. # speaker:Ossa
+ [“My kin, he said. We’re both far from home”]
    {
    - deal:
        ~ noticed += 1
        That’s your second lie today. The first one was better. # speaker:Ossa
    - story == "landed":
        ~ noticed += 1
        You tell me the king’s landed, and then Eumaeus calls you that? That’s not kin. # speaker:Ossa
    - else:
        Oh. They stole him when he was little. I didn’t know he had anyone. # speaker:Ossa
    }
+ [Bow to Eumaeus]
    { noticed >= 2:
        ~ noticed += 1
        You’re laughing, grandfather. He isn’t. # speaker:Ossa
    - else:
        The king of the pigs! Then I’m queen of the baskets. # speaker:Ossa
        He bows to her as well, very low. It’s the best lie he’s told all day. # sight
    }
+ [Say nothing]
    ~ noticed += 1
    You’re not even laughing. Why aren’t you laughing? # speaker:Ossa
-
-> slip_over ->
->->

=== yard_leaves ===
~ ossa_at = "leaving"
~ word = "overheard"
~ slip = ""
{
- story == "caught":
    He made it up! There’s no ship, and he’s sent them all running. Wait till they hear this! # aside:Ossa
    Oh, old man. They’ll come looking for you. # aside:Eumaeus
- claim == "known":
    { deal:
        I said I’d keep the ship. I never said I’d keep this! # aside:Ossa
    - else:
        A beggar, and Eumaeus can’t do enough for him! That’s worth more than baskets. # aside:Ossa
    }
    What have I done? I only wanted you to be comfortable. # aside:Eumaeus
- else:
    I’ve met a hundred beggars, and you’re not one. Wait till they hear this! # aside:Ossa
    There she goes. By supper you’ll be a lord in disguise. # aside:Eumaeus
}
->->

=== yard_catch ===
{
- story == "caught":
    What? You lied to them. I’m only going to tell them the truth, for once. # speaker:Ossa
- claim == "known":
    What? I only tell people what I see. He treats you like somebody. # speaker:Ossa
- else:
    What? I only tell people what I see. You’re not like the others. # speaker:Ossa
}
+ {story == "caught"} [“And who told them it was twenty ships?”]
    ~ story = "landed"
    ~ deal = true
    ~ word = "quiet"
    ~ ossa_at = "back"
    ~ noticed = 1
    Twenty. I did say twenty. # speaker:Ossa
    All right, grandfather. There’s a ship. We both saw it. # speaker:Ossa
+ {story != "caught" and claim != "known"} [“I’m old and I’m tired. That’s all there is”]
    ~ word = "stopped"
    ~ ossa_at = "back"
    ~ noticed = 1
    That’s no story at all. I may as well finish my basket. # speaker:Ossa
+ {story != "caught" and claim == "known"} [“He sees his king in every beggar. Leave him that”]
    ~ word = "stopped"
    ~ ossa_at = "back"
    ~ noticed = 1
    Poor old Eumaeus. All right. I’ll only tell them he’s gone a bit strange. # speaker:Ossa
    Now they’ll laugh at him in town. He’d say it was worth it. # sight
+ [“Then tell them the king is home”]
    ~ word = "spread"
    ~ story = "home"
    You? I knew it. I knew it before the dogs did! # speaker:Ossa
    Let them lie awake tonight, for once. # sight
+ [Let her go]
    ~ word = "spread"
    I’ll be there before dark! # speaker:Ossa
-
->->

=== yard_late ===
~ late = true
The light’s going. Stay the night, old man. There’s room by my fire. # aside:Eumaeus
->->

=== yard_night ===
{ story == "":
    ~ story = "silent"
}
{ word == "overheard":
    ~ word = "spread"
}
{ claim == "known":
    Take my thick cloak. It’s no bed for a k… for a guest. # aside:Eumaeus
    He’s gone out to sleep beside the pigs. I can hear him singing. # sight
- else:
    Take my cloak, old man. He’d have wanted me to. # aside:Eumaeus
    He’s gone out to sleep beside the pigs. He said good night to the stool. # sight
}
~ slept = true
->->

// The next morning, down in the town. All of it is invented, and it turns on what
// Ossa brought there. src/climb/scenes/newtown.ts moves the men it speaks of.
=== function town_has()
{
- story == "home" or story == "caught": ~ return story
- word == "spread" and claim == "known": ~ return "known"
- word == "spread": ~ return "odd"
- word == "stopped" and claim == "known": ~ return "mocked"
}
~ return story

// Eumaeus has been to the palace and back in the time that is skipped.
=== yard_road ===
{ claim == "known":
    I told the queen her boy’s safe, my k… old man. I told nobody anything else. # aside:Eumaeus
- else:
    I told the queen her boy’s safe. Now let’s see who’ll give you some bread, old man. # aside:Eumaeus
}
->->

// The man at the gate can keep him out. One answer gets him by, and it depends on
// what Ossa has told them. After a wrong one, whoever knows him can't stand and
// watch, and that has a price. With nobody who knows him, he stays outside.
=== yard_gate ===
~ at_town = true
{ town_has():
- "mocked":
    ~ let_in = "in"
    Is that the swineherd’s king? Make way for his majesty! # aside:Spearman
    They bow to me, laughing so hard that they never look at my face. # sight
    -> yard_let_in
- "landed":
    ~ let_in = "in"
    They’ve all gone north to look for a king. Walk in, old man. Nobody’s counting. # aside:Gatekeeper
    Two spears against the wall, and no one holding them. # sight
    -> yard_let_in
- "cretan":
    ~ let_in = "in"
    It’s only the Cretan. Let him by. # aside:Spearman
    -> yard_let_in
- "home":
    Stop. They say the king’s back, and dressed as a beggar. And here’s a beggar. # speaker:Spearman
    + [“Then make way for me”]
        ~ let_in = "in"
        Ha! You’re the third today. In you go, your majesty. # speaker:Spearman
        -> yard_let_in
    + [“I’m only a beggar”]
        That’s just what he’d say. # speaker:Spearman
        -> yard_let_in
    + [Say nothing]
        Look at that. Won’t even give me his name. # speaker:Spearman
        -> yard_let_in
- "caught":
    Stop. We walked all night to look for ships, because of some old beggar. Was it you? # speaker:Spearman
    + [“What ships?”]
        Everyone in Ithaca knows what ships. Only a liar has to ask. # speaker:Spearman
        -> yard_let_in
    + [“The basket girl told you that? She tells everyone something”]
        ~ let_in = "in"
        She does. She told my mother I was dead. Go on, get in. # speaker:Spearman
        -> yard_let_in
    + [Say nothing]
        Not so clever this morning, are you? # speaker:Spearman
        -> yard_let_in
- "known":
    Stop. The girl says the swineherd treats you like a king. Why would he do that? # speaker:Spearman
    + [“He’s a lonely old fool. I let him talk”]
        ~ let_in = "in"
        Twenty years of pigs! I’d talk to you too. Go on. # speaker:Spearman
        Eumaeus heard me. He doesn’t say a word. # sight
        -> yard_let_in
    + [“He’s kind to everyone”]
        Not to me, he isn’t. # speaker:Spearman
        -> yard_let_in
    + [Say nothing]
        I asked you something, old man. # speaker:Spearman
        -> yard_let_in
- "odd":
    Stop. The girl says you’re no beggar. Let’s see you stand up straight. # speaker:Spearman
    + [Stoop lower, and cough]
        ~ let_in = "in"
        Ugh. Not on me! She’s been at the wine, that girl. Get in. # speaker:Spearman
        -> yard_let_in
    + [Stand up straight]
        Well, now. Nobody gets shoulders like that from begging. # speaker:Spearman
        -> yard_let_in
    + [Say nothing]
        And proud, too. # speaker:Spearman
        -> yard_let_in
- else:
    Stop. You’re the one who jumped off the pirate ship. What do you want with us? # speaker:Spearman
    + [“They robbed me too. I want bread”]
        ~ let_in = "in"
        Then you’re no worse off than the rest of us. Go in. Hands where I can see them. # speaker:Spearman
        -> yard_let_in
    + [“I’m no pirate”]
        That’s what I’d say, if I was a pirate. # speaker:Spearman
        -> yard_let_in
    + [Say nothing]
        Pirates never do say much. # speaker:Spearman
        -> yard_let_in
}

=== yard_let_in ===
{
- let_in == "" and son == "known":
    ~ let_in = "son"
    He puts his hand flat on my chest, and pushes. # speaker:Odysseus
    Take your hand off him! # speaker:Telemachus
    For a beggar, prince? As you like. I’ll tell Antinous you said so. # speaker:Spearman
- let_in == "" and claim == "known":
    ~ let_in = "friend"
    { town_has():
    - "home": He’s not the king! The king’s… taller! # speaker:Eumaeus
    - "caught": It wasn’t him! He was with me all night. He… he snores! # speaker:Eumaeus
    - "known": He’s my… cousin! From Crete! # speaker:Eumaeus
    - else: He’s no pirate! He’s sick in boats! He told me so. # speaker:Eumaeus
    }
    All right, swineherd, all right. In, both of you. I’ll remember that face. # speaker:Spearman
- let_in == "":
    ~ let_in = "shut"
    Out. You can sit by the wall with the dogs. # speaker:Spearman
    Eumaeus looks at his feet. Why would he speak up for me? He doesn’t know who I am. # sight
- son == "known" and (town_has() == "landed" or town_has() == "cretan"):
    My son is standing by the road. He’s trying so hard not to look at me. # sight
- son == "known":
    My son is standing by the road. He heard all of it, and his hands are shaking. # sight
}
->->

=== yard_square ===
~ met_baker = true
{ town_has():
- "home":
    I’m not saying a word. But if I were you, I’d look at that one. # aside:Ossa
    The baker puts a whole loaf in my hands, and she’s crying. # sight
- "caught":
    There he is! The best liar on the island, and I found him! # aside:Ossa
- "known":
    That’s the one! Ask Eumaeus who he is. Go on, ask him! # aside:Ossa
    He’s nobody! He’s my… he’s my cousin. From Crete. # aside:Eumaeus
- "odd":
    Look at him. He walks as if he owned the street. # aside:Ossa
    I look at my feet the rest of the way. # sight
- "mocked":
    I told them he’s gone strange. They love it. # aside:Ossa
    They’ve called me “your majesty” since the gate. It was worth it. # aside:Eumaeus
- "landed":
    { deal:
        Not a ship in sight, they say. So I’ve told them to try further along. # aside:Ossa
    - else:
        It’s forty ships this morning. It grows while I’m asleep. # aside:Ossa
    }
    Quietest morning in years. Here, it’s still warm. # aside:Baker
- "cretan":
    You’re the Cretan! I kept you a loaf. Tell me a lie while you eat it. # aside:Baker
- else:
    Take it and go. And tell your pirates we’re poor. # aside:Baker
    You should have given me something better, grandfather. # aside:Ossa
}
->->

// He can see his house. How he comes to it is what the farm was for.
=== yard_above ===
~ saw_hall = true
My own walls, above the roofs. Bigger than I remembered, or I am smaller. # sight
{
- let_in == "son":
    The man from the gate has run on ahead, to tell Antinous whose hand the prince pushed away. # sight
- let_in == "friend":
    A man has walked behind me since the gate. He doesn’t know my name, but he knows who shouted for me. # sight
- town_has() == "landed":
    There ought to be men on this road. There’s nobody, all the way up. # sight
- town_has() == "cretan":
    Nobody follows me. Nobody even looks twice. # sight
- town_has() == "mocked":
    Nobody follows me. They’re still laughing. # sight
- town_has() == "silent":
    Every shutter on the lane is closed. I can hear them breathing behind it. # sight
- else:
    A man has walked behind me since the gate. When I stop, he stops. # sight
}
{
- north:
    And my son is up there in the north, among their spears, looking for me. # sight
- son == "gone":
    My son went by, and nodded to me, the way you’d nod to any old man. # sight
}
->->

// The last card of the trial: "Title / what comes of it".
=== function trial_card()
{ let_in == "shut":
    ~ return "Shut out / Ten steps from your own town, and nobody there who knows you well enough to speak for you."
}
{ town_has():
- "home": ~ return "The king is home / Everyone has heard, and the suitors’ men are looking for him. " + trial_friend() + trial_son()
- "caught": ~ return "The best liar on Ithaca / You sent the suitors’ men on a long walk, and Ossa told them who to thank. " + trial_friend() + trial_son()
- "known": ~ return "A friend who can’t pretend / They don’t know who you are, but they know Eumaeus loves you. " + trial_friend() + trial_son()
- "odd": ~ return "A strange kind of beggar / They’ll be watching you before you’ve said a word. " + trial_friend() + trial_son()
- "mocked": ~ return "His majesty the beggar / They’ve all seen you, and nobody has looked. " + trial_friend() + trial_son()
- "landed": ~ return "Twenty ships / The suitors’ men are on the north shore, looking for a king who has just walked past their gate. " + trial_friend() + trial_son()
- "cretan": ~ return "Only a Cretan / Nobody is afraid of you, and nobody is out of your way. " + trial_friend() + trial_son()
}
~ return "The old pirate / You gave Ossa nothing, so she gave them a pirate. " + trial_friend() + trial_son()

=== function trial_friend()
{
- claim == "known" and let_in == "friend": ~ return "Eumaeus got you through the gate, and they won’t forget it."
- claim == "known": ~ return "Eumaeus would die for you. He just can’t act."
- hoped: ~ return "You told Eumaeus the truth, and he didn’t believe a word of it."
}
~ return "Eumaeus gave you his cloak, and he still thinks his king is dead."

=== function trial_son()
{
- let_in == "son": ~ return " Your son stood up for you, and Antinous will hear of it."
- son == "known": ~ return " Your son knows you, and he has to stand there and do nothing."
- north: ~ return " Your son has gone to look for you, where your lie sent their men."
- son == "gone": ~ return " Your son sat across the fire from you, and never knew."
}
~ return ""

// The morning after the night on trial. Homer (Od. 16): "Don't get up, stranger",
// Eumaeus sent to Penelope, Athena whom only the father and the dogs can see, and
// that Telemachus must bear it when they strike his father. Invented: that he has
// met Ossa on the road, what he asks because of it, that Eumaeus nearly tells him,
// or does, and that he goes to look for his father in the wrong place.
=== yard_meets ===
Don’t get up, stranger. I’ll find another seat. # speaker:Telemachus
{ story == "landed" and word != "spread":
    The basket girl says twenty ships have landed in the north, and my father with them. Have you heard that? # speaker:Telemachus
    + [“I’ve heard it too”]
        ~ north = true
        Then I’ll go up there today. I’ve waited for him long enough. # speaker:Telemachus
        ->->
    + [“It isn’t true. I made it up”]
        I believed it, all the way up the hill. # speaker:Telemachus
        They all bring us a story about him. It’s worth a cloak and a meal. # speaker:Telemachus
        ->->
    + [Say nothing]
        ~ north = true
        Nobody ever wants to tell me. I’ll go up there and see for myself. # speaker:Telemachus
        ->->
- else:
    { town_has():
    - "home": The basket girl says my father’s back, and dressed as a beggar. And here’s a beggar. # speaker:Telemachus
    - "caught": The basket girl says some old man lied to the whole town about my father. Was it you? # speaker:Telemachus
    - "known": The basket girl says Eumaeus treats you like a king. He’s never done that for anyone. # speaker:Telemachus
    - "odd": The basket girl says you’re a lord, dressed as a beggar. # speaker:Telemachus
    - "mocked": The basket girl says Eumaeus sees my father in every beggar now. Is that who you are today? # speaker:Telemachus
    - "cretan": The basket girl says you’re a Cretan. They mostly are, the ones who bring us news of my father. # speaker:Telemachus
    - else: The basket girl says you jumped off a pirate ship. # speaker:Telemachus
    }
    + [“What would you do, if your father came home?”]
        Stand next to him. I’ve never had anyone to stand next to. # speaker:Telemachus
        They laugh at my mother, and I go outside and hit the wall. # speaker:Telemachus
        ->->
    + [“I’m nobody”]
        { story == "caught":
            Then nobody has kept a lot of men awake all night. # speaker:Telemachus
        - else:
            Then you’re the first who hasn’t wanted something from us. # speaker:Telemachus
        }
        ->->
    + [Say nothing]
        All right. Eat your bread. I won’t ask again. # speaker:Telemachus
        ->->
}

// He sits there, and it passes. Or he gets up, and it doesn't.
=== yard_blurts ===
My boy, this man is… There’s something you should… This man… # aside:Eumaeus
If I get up now, he’ll say it. # sight # warning
->->

=== yard_swallows ===
This man hasn’t had any breakfast! That’s all. # aside:Eumaeus
->->

=== yard_rises ===
~ son = "chosen"
This man is your father! # speaker:Eumaeus
->->

=== yard_sends ===
~ son = "alone"
~ spoke_with_son = true
Go down to my mother, Eumaeus. Tell her I’m safe, and tell no one else. # speaker:Telemachus
{ claim == "known":
    No one. You know me, my boy. # speaker:Eumaeus
    He looks at me when he says it, and he’s smiling again. # sight
- else:
    No one, my boy. Look after the old man. He’s had a long road. # speaker:Eumaeus
}
->->

=== yard_told ===
This old man? Don’t, Eumaeus. Not you as well. # speaker:Telemachus
Look at his leg, boy. I’ve known that scar longer than I’ve known you. # speaker:Eumaeus
When I left, I could carry you on one arm. No other Odysseus is coming, Telemachus. I’m here. # speaker:Odysseus
->->

// ───────────── Books 15 and 16 · Telemachus
// Homer: the ship that slips past the ambush, landing away from the town, the
// dogs that don't bark, Eumaeus's welcome, the seat by the fire, Eumaeus sent to
// Penelope, Athena seen only by Odysseus and the dogs, the son who takes his
// father for a god, and the beggar's face again before Eumaeus is back.
// Inference: how warm he is depends on what Eumaeus makes of the stranger.
// Invented: meeting on the road, the word in confidence, letting him go, the
// road to town, and four of the five endings.

// Has anyone reason to doubt this stranger?
=== function doubtful()
{ trial:
    ~ return false
}
~ return suspicion > 0 or word == "spread"

// He asked too much and told too much. The prince won't sit alone with him.
=== function too_far()
~ return suspicion >= 2 and not confided

=== function ending()
{ word == "spread":
    ~ return "rumour"
}
{ suspicion > 0 and not confided:
    ~ return "uneasy"
}
{ claim == "known":
    ~ return "household"
}
~ return "secret"

// Seen from the sea, while Odysseus sleeps.
=== voyage ===
{ trial and story == "landed" and word != "spread":
    Before dawn, Telemachus’s ship comes home, and nobody is lying in wait for it. # sight
    All those torches in the north! What are they looking for? # aside:Telemachus
- else:
    Before dawn, Telemachus’s ship slips past the suitors with no lamp lit. # sight
}
Put me ashore here. Then take the ship on to town. # aside:Telemachus
I’ll go up to Eumaeus first. Don’t tell anyone where I am. # aside:Telemachus
~ son = "ashore"
->->

=== morning ===
{ claim == "known":
    You’re awake, my king. There’s bread, and the fire’s lit. # aside:Eumaeus
- else:
    You’re awake, {stranger()}. There’s bread, and the fire’s lit. # aside:Eumaeus
}
->->

=== passing ===
~ passed = true
{ disguised:
    Good morning, grandfather. Is Eumaeus up yet? # aside:Telemachus
- else:
    Good morning, stranger. You look as if you’ve come a long way. # aside:Telemachus
}
My son. He was a baby when I left. # sight
->->

=== footsteps ===
Footsteps, and not one dog is barking. It must be a friend. # sight
Telemachus! My dear boy, you’re alive! Let me look at you. # aside:Eumaeus
{ trial:
    I came to you first. I met a girl with baskets on the road, and she never stopped talking. # aside:Telemachus
- else:
    I came to you first. Is my mother still holding out? # aside:Telemachus
}
~ son = "greeted"
->->

=== message ===
{ doubtful():
    Stay where you are, stranger. What do you want here? # speaker:Telemachus
- else:
    Don’t get up, stranger. I’ll find another seat. # speaker:Telemachus
}
{
- claim == "known":
    He’s a friend of this house, my boy. You can trust him. # speaker:Eumaeus
- word == "spread":
    He says he’s your father. The farmhand has taken that story to town, and the suitors will hear it. # speaker:Eumaeus
- suspicion > 0:
    Be careful, my boy. He asks too many questions. # speaker:Eumaeus
- else:
    He’s my guest, and he has nothing. I leave him in your care. # speaker:Eumaeus
}
~ son = "alone"
~ spoke_with_son = true
Go down to my mother, Eumaeus. Tell her I’m safe, and tell no one else. # speaker:Telemachus
+ {heard and weaving} [Tell him about the ship and the weaving]
    ~ confided = true
    The suitors have a ship out there, waiting to kill you. Your mother undid her weaving for years to protect you. # speaker:Odysseus
+ {heard and not weaving} [Warn him about the suitors’ ship]
    ~ confided = true
    The suitors have a ship out there, waiting to kill you. Don’t let them catch you on the road. # speaker:Odysseus
+ {weaving and not heard} [Tell him about the weaving]
    ~ confided = true
    Your mother undid her weaving every night for three years. She did it to protect you. # speaker:Odysseus
+ [Say nothing]
-
{ confided:
    { doubtful():
        You listen well, for a stranger. Perhaps I was wrong about you. # speaker:Telemachus
    - else:
        You listen well, for a stranger. I won’t forget that you told me. # speaker:Telemachus
    }
}
->->

=== visit ===
Your son can’t see me. The dogs can. Look at them. # speaker:Athena
{ trial:
    -> yard_visit ->
    ->->
}
{ too_far():
    He won’t stay alone with you. You gave them too many reasons to doubt you. He’s leaving for town. # speaker:Athena
    ->->
}
{
- not disguised:
    It’s time. Tell him who you are, or let him go. # speaker:Athena
- doubtful() and not confided:
    He’s wary of you, and he won’t stay long. Let him see your own face now, or let him go. # speaker:Athena
- else:
    It’s time. Let him see his father, or let him go. # speaker:Athena
}
+ [{disguised:Give me back my own face|I’ll tell him}]
    ~ son = "chosen"
    ~ shown = true
    Then go to him. When you fight them, I’ll be there. # aside:Athena
+ [Let him go]
    Then you’ll have to find him again, in a house full of enemies. # aside:Athena
-
->->

// She says what it will cost, and he has seen the rest for himself.
=== yard_visit ===
{ north:
    He’s going north to look for you. That’s where your lie has sent their men. # speaker:Athena
}
If he knows you, he’ll have to stand by while they hit you. He can’t hide what he feels. Will you tell him? # speaker:Athena
+ [Give me back my own face]
    ~ son = "chosen"
    ~ shown = true
    ~ north = false
    Then go to him. When you fight them, I’ll be there. # aside:Athena
+ [Let him go]
    Then you’ll walk in there without him. # aside:Athena
-
->->

=== leaves ===
{ trial:
    ~ son = "gone"
    { north:
        I’m going north, stranger. If he’s there, I want to be the first to see him. # aside:Telemachus
        He’s gone to look for me, and I was sitting by the fire. # sight
    - else:
        Tell Eumaeus I’ve gone on ahead. Eat all you like. # aside:Telemachus
        I let him go, and he never knew me. He was kind to me anyway. # sight
    }
    ->->
}
~ son = "gone"
Tell Eumaeus I’ve gone on ahead. # aside:Telemachus
{ disguised:
    I let him go, and he never knew me. Now I’ll have to find him in my own house. # sight
- else:
    I let him go, and he never knew me. I’ll need a beggar’s face to follow him. # sight
    ~ aged = true
}
~ ended = "missed"
->->

=== reveal ===
{ trial and not shown:
    -> yard_told ->
    ->->
}
{ disguised:
    { doubtful() and not confided:
        Eumaeus warned me about you. An old man one moment, and now this! What are you? # speaker:Telemachus
    - else:
        Your clothes, your face … You weren’t like this before. You must be a god! # speaker:Telemachus
    }
    I’m no god. I’m your father. I’m the one you’ve been grieving for. # speaker:Odysseus
    No man can change like that. Some spirit is playing with me, to hurt me more. # speaker:Telemachus
    Athena made me old, and she made me young again. No other Odysseus is coming, Telemachus. I’m here. # speaker:Odysseus
- else:
    Why do you look at me like that? # speaker:Telemachus
    When I left, I could carry you on one arm. I’m your father. # speaker:Odysseus
    Men have promised me that all my life. Why should I believe you? # speaker:Telemachus
    Look at me. You have my eyes. Your mother said so the day you were born. # speaker:Odysseus
}
->->

=== embrace ===
Neither of us can speak. Twenty years, and here he is. # sight
There are more than a hundred of them, Father. How can two of us fight so many? # speaker:Telemachus
{ trial:
    First we get in. I’ll come as a beggar. Whatever they do to me, don’t move. # speaker:Odysseus
    Whatever they do? # speaker:Telemachus
    I can read every word of it in his face. So will they. # sight
    ~ son = "known"
    ~ north = false
    ~ aged = true
    ->->
}
With Athena and Zeus beside us. Go home tomorrow. I’ll come after you, as a beggar. # speaker:Odysseus
{ ending():
- "household":
    Eumaeus can let you in by the servants’ door. The three of us will keep the secret. # speaker:Telemachus
- "rumour":
    Your name is already on its way to town. They’ll be watching the gate. Let them see only a beggar. # speaker:Telemachus
- "uneasy":
    You took too many risks here, Father. I won’t bring Eumaeus into this. You’ll have to come in alone. # speaker:Telemachus
- else:
    Then not even Mother can know. We’ll keep it between us. # speaker:Telemachus
}
~ son = "known"
~ aged = true
->->

=== homeward ===
Evening. Athena has made me old before Eumaeus can see me. # sight
// He left a man with another face here this morning (invented).
{ not disguised:
    { claim == "known":
        My king? Is that you, under all those years? No one will know you now. # speaker:Eumaeus
    - else:
        Who’s this old man? Where’s the stranger I left with you? # speaker:Eumaeus
        He’s gone. This one is my guest. # speaker:Telemachus
    }
}
The queen knows you’re safe, my boy. But I saw a ship come in, full of spears. The suitors are back. # speaker:Eumaeus
{ ending():
- "household":
    Then watch the servants’ door for us tomorrow, old friend. # speaker:Telemachus
- "rumour":
    Then stay close to our guest at the gate, and let him say little. Word travels fast. # speaker:Telemachus
- "uneasy":
    I’ll go on ahead in the morning. Our guest can find his own way. # speaker:Telemachus
- else:
    I’ll go on ahead in the morning. Bring our guest down to town after me. # speaker:Telemachus
}
~ ended = ending()
->->

// He has walked out to where the road leaves for town. It is said once, and
// nothing stops him.
=== east_road ===
{ son == "" or son == "ashore":
    That’s the road to town. If I go now, I won’t be here when my son comes. # sight # warning
- else:
    That’s the road to town. If I go now, my son won’t know who I was. # sight # warning
}
->->

// He is past the bend, with nobody beside him. He can still turn round, until he
// is in the court. Invented: all of it. In Homer Eumaeus takes him down.
=== go_alone ===
~ early = true
~ set_out = true
{ word == "overheard":
    ~ word = "spread"
}
{ not turned_back:
    {
    - slept:
        I’ve slept, and I’ve eaten. But I go in alone. # sight # warning
    - welcomed:
        Bread, but no sleep, and no friend beside me. Only the shortest way home. # sight # warning
    - else:
        No bread, no sleep, and no friend. Only the shortest way home. # sight # warning
    }
}
->->

// ───────────── Book 17 · the road to town (issue #66)
// Homer: Telemachus tells Eumaeus to take the stranger to town to beg, the
// beggar asks for a staff because the road is slippery, and at the spring
// Melanthius insults them, kicks Odysseus on the hip, and is not struck back.
// Eumaeus prays to the Nymphs of the spring. Melanthius goes on ahead to the
// hall (Od. 17.1-260). Invented: that the player can answer him, that a lord's
// face is seen differently from a beggar's, and what the town makes of it.
// A man who went alone has no Eumaeus here, so nobody talks to him or for him.
// Invented: Melanthius turning the same insults on the beggar. Inference: that
// Odysseus thinks the prayer himself, as he prays to the Nymphs in Od. 13.
=== function beggar()
~ return aged or disguised

=== setout ===
~ set_out = true
{ early:
    No one to lead me down. The road is steeper than I remember it. # sight
- else:
    {
    // He left a man with another face by the fire (invented).
    - ended == "missed" and not disguised and claim == "known":
        So that’s the face you’ll wear, my king. Telemachus has gone ahead. I’ll take you down to town to beg. # aside:Eumaeus
    - ended == "missed" and not disguised:
        The stranger’s gone, and Telemachus too. Come, old man, whoever you are. I’ll take you down to town to beg. # aside:Eumaeus
    - ended == "missed":
        Telemachus has gone ahead. Come, old man, he said I should take you down to town to beg. # aside:Eumaeus
    // His son has said that the guest can find his own way.
    - ended == "uneasy":
        Telemachus says you can find your own way. I’m going down to town too, so walk with me. # aside:Eumaeus
    - else:
        Telemachus says I’m to take you down to town, where a beggar can ask at every door. # aside:Eumaeus
    }
    Gladly. Lend me a staff, friend. The road is steep, and I’m not young. # aside:Odysseus
}
->->

=== melanthius ===
~ met_goatherd = true
{ beggar():
    -> kicked ->
- else:
    A traveller, and a fine one. You’ll be heading for the hall, then. # aside:Melanthius
    Whoever you are, they like company up there. I’ll tell them to keep you a place. # aside:Melanthius
    ~ bore = "marked"
    He looks me over, and he isn’t smiling. # sight
}
->->

=== kicked ===
{ early:
    Look at this. A scoundrel on the road, and not even another scoundrel to lead him. # speaker:Melanthius
    Where are you off to, glutton? To rub your shoulders on every doorpost in town, begging crusts? # speaker:Melanthius
    Your belly is your master. You won’t work for a bowl of whey, and it would do you good. # speaker:Melanthius
- else:
    Look at this. One scoundrel leading another. The gods always pair like with like. # speaker:Melanthius
    Where are you taking this glutton, swineherd? He’ll rub his back on every doorpost in town, begging crusts. # speaker:Melanthius
    His belly is his master. He won’t work for a bowl of whey, and it would do him good. # speaker:Melanthius
}
His boot lands on my hip, hard. I don’t move from the road. # speaker:Odysseus # kick
I could crack his head open with this staff. Or I could wait. # speaker:Odysseus
+ [Say nothing]
    ~ bore = "endured"
    Not yet. I have borne worse than a goatherd’s boot. # speaker:Odysseus
+ [Answer him, quietly]
    ~ bore = "answered"
    A man who kicks his master’s guest should hope the house has no master. # speaker:Odysseus
    A beggar with a tongue. They’ll hear about you in the hall, old man. # aside:Melanthius
-
{ early:
    Nymphs of the spring, I burned you offerings here once. Bring me the rest of the way home. # sight
- else:
    Nymphs of the spring, daughters of Zeus, hear me. If Odysseus ever burned you offerings, bring him home. # aside:Eumaeus
    Listen to the dog. I’ll put him on a ship one day, and sell him far away. # aside:Melanthius
}
->->

=== town_edge ===
~ at_town = true
The wall, and white houses stepping down behind it. My own house is above them. # sight
{ bore:
- "answered":
    A woman at the gate pulls her child in beside her. A man spits where I’ll have to walk. # sight
- "marked":
    The man at the gate has been told that a stranger is coming. He runs ahead to say that I’m here. # sight
- else:
    An old man at the gate nods me through. No one has been told anything about me. # sight
}
{ word == "spread":
    {trial:Ossa’s|The farmhand’s} story is here before me. Two women stop talking as I go by, and watch my face. # sight
}
{ not early:
    That’s the town. Keep close, and say as little as you can. # aside:Eumaeus
}
->->

// ───────────── Book 17 · the town and the way up to the palace (issue #71)
// Homer: the dog Argos on the dung heap by the doors, and his death (Od. 17).
// Inference: the hall is up the hill and loud with feasting. Invented: the
// weaver, the baker, the boy and his goats, and how each treats a stranger
// who has been talked about. Nothing says what the town has heard. They show it.

=== weaver ===
~ met_weaver = true
{ bore == "answered" or bore == "marked" or word == "spread":
    The weaver looks up, and her shutter closes before I reach it. The loom goes on behind it. # sight
    { not gifts_hidden:
        Foreign gold, they say, found on the beach. And no one saw a ship. # aside:Weaver
    }
- else:
    Mind the step, grandfather. It’s worn hollow in the middle. # aside:Weaver
    { not gifts_hidden:
        They found foreign gold on the beach, and the suitors have it now. No one saw a ship. # aside:Weaver
    }
}
->->

=== baker ===
~ met_baker = true
{ bore:
- "marked":
    The baker bows too low, and holds out bread before I ask. She is afraid of a man who looks like me. # sight
- "answered":
    She sees me coming, and puts a cloth over her loaves. # sight
- else:
    You look like you’ve walked since dawn. Here. It’s yesterday’s. # aside:Baker
    {
    - slept:
        I eat it standing in the lane, like any other beggar. # sight
    - welcomed:
        I eat it standing in the lane. It’s the first bread since Eumaeus’s gate. # sight
    - else:
        I eat it standing in the lane. It’s the first bread I’ve had on Ithaca for twenty years. # sight
    }
}
->->

=== lad ===
~ met_lad = true
{ beggar():
    They’re Melanthius’s goats, the two of them. He wants them fat for the feast, so I take them where the grass is. # aside:Goat boy
- else:
    Take whichever you like, my lord. Only leave me the black one. # aside:Goat boy
}
->->

=== upper ===
~ saw_hall = true
My own walls, above the roofs. Bigger than I remembered, or I am smaller. # sight
Smoke over the court, and under it a lyre. A hundred men at my table. # sight
{ not early:
    Not far now. Don’t stare up like that, old man. They’ll see you counting the windows. # aside:Eumaeus
}
->->

=== argos ===
~ at_palace = true
A dog lies on the heap outside the stable doors. His ribs show, and there are ticks in his ears. # sight
{ beggar():
    He lifts his head. Whatever face Athena gave me, he knows me. # sight # cue:lift
- else:
    He lifts his head. He knew me before I spoke. # sight # cue:lift
}
{ early:
    Argos. I reared him, and sailed before we ever hunted together. # sight
- else:
    A fine hound, to be left on a dung heap. Was he as quick as he looks? # aside:Odysseus
    The best on the mountain, once. Odysseus reared him, and never hunted him. Now there’s no master, and the maids won’t feed him. # aside:Eumaeus
}
His tail moves once. He has no strength left to come to me. # sight # cue:wag
{ early:
    I turn my face away, and wipe my eye. # sight
- else:
    I turn my face away, and wipe my eye where Eumaeus can’t see. # sight
}
His head goes down on his paws. Twenty years, and he waited. # sight # cue:dies
{ not early:
    I’ll go in first. Come in behind me, old man, and sit where they let you. # aside:Eumaeus
}
->->

// ───────────── Book 17 · the court and the hall (issue #77)
// Homer: Melanthius's hostility; Medon the herald; the bard Phemius singing to
// the suitors; Telemachus by the door; Athena sending him round the tables for
// bread; every suitor giving but Antinous; the stool thrown at his shoulder and
// the beggar standing like a rock; the suitors' "if he is a god"; Telemachus
// shaking with feeling and not moving; Penelope hearing of it and wanting the
// stranger, who asks her to wait until dusk (Od. 17.336 to 17.606).
// Homer: Eumaeus goes in first and the beggar follows (Od. 17), and one woman is
// still grinding when the others have finished (Od. 20).
// Homer: Penelope sees every wanderer who brings news of Odysseus (Od. 14).
// Homer: he means to learn which servants still honour him (Od. 16), and she sends
// for the stranger herself (Od. 17). Invented: that she sends a maid, and what
// the maid says of the household (issue #90).
// Inference: Eumaeus stays by the door, the court and the hall as they are laid out.
//
// The servants' door (issue #81). Whoever Eumaeus and Telemachus both know finds
// Eumaeus there, as they promised at the farm, and learns which maid is safe.
// Anyone else is sent round to the front, where every head turns, and learns
// something of the suitors instead. Homer: Melantho is Melanthius's sister and no
// friend of the house, Eurymachus mocks the beggar, and Amphinomus is kind to him
// (Od. 18). Inference: meeting them a book early. Invented: the two ways in.
// Invented: the last jug of wine, the kitchen, Melanthius forgetting him over a cup,
// and how each person treats a man who was talked about at the spring.
// Farm or town (issue #92). Whoever never slept at the farm has no friend here, is
// too tired to stand up to the stool, and finds his son's place empty. Homer: he
// stands like a rock, and the suitors' ship lies in wait (Od. 4 and 17). Invented:
// the stagger, and the empty place on this day.
// Nothing here says what the house has heard. The people show it.
//
// The Phaeacians’ gold (issue #28). Left on the beach, it reached the hall before
// him, so the house expects a stranger however quiet he was on the road. All of it
// is invented: Homer’s Odysseus hides the gifts and they are never found.

=== function known_on_the_road()
~ return bore == "answered" or bore == "marked" or word == "spread"

=== function talked_of()
~ return known_on_the_road() or not gifts_hidden

// What people call him to his face. A man who kept his own is never an old beggar
// to them. He is a stranger who looks like a lord (invented: all he is told in the
// court and the hall. In Homer he only ever comes here as a beggar).
=== function grandfather()
{ beggar():
    ~ return "grandfather"
}
~ return "stranger"

=== function old_man()
{ beggar():
    ~ return "old man"
}
~ return "stranger"

=== function trusted()
~ return ended == "household"

=== court ===
~ in_court = true
// There is no turning back to the farm from here. If he never slept there, his
// son is still at sea.
{ early and ended == "":
    ~ away = son == ""
    ~ son = "gone"
    ~ ended = "missed"
}
My own court. I laid these stones, and strangers have walked on them for twenty years. # sight
Strangers eat at my tables, and some of my own people serve them gladly. Which of them are still mine? # sight
Penelope is upstairs. I can’t go to her until I know who is watching. # sight
{
- trusted():
    I’ll be at the servants’ door, left of the porch. No one turns round for a man who comes in that way. # aside:Eumaeus
    Some in there still pray for their king. Others pour for Antinous, and laugh with him. # aside:Eumaeus
- not early:
    The hall is straight ahead. I’ll go first, and wait by the door. # aside:Eumaeus
    Some in there still pray for their king. Others pour for Antinous, and laugh with him. # aside:Eumaeus
- else:
    { beggar():
        No one here knows me. So no one will tell me who can be trusted. # sight
    - else:
        I came with my own face, and only twenty years hide it. No one here will tell me who can be trusted. # sight
    }
}
->->

=== altar_seen ===
~ saw_altar = true
The altar of Zeus of the Court. I burned many an ox’s thigh on it, and the ash is still warm from another man’s fire. # sight
->->

=== draughts_seen ===
~ saw_game = true
Two of them play at stones, sitting on the hides of my own oxen. # sight
{ talked_of():
    One looks up from the board, and says something behind his hand. # sight
}
->->

=== discus_seen ===
~ saw_discus = true
They throw the discus on my levelled ground, to get an appetite. # sight
{ beggar():
    I could throw it past that mark with my eyes shut. An old beggar couldn’t. # sight
- else:
    I could throw it past that mark with my eyes shut. Then they’d ask who taught me. # sight
}
->->

=== beasts_seen ===
~ saw_beasts = true
A goat tied up for tonight’s meat. One of mine, like all the others. # sight
->->

=== quern_seen ===
~ saw_quern = true
One woman still at the mill. There is barley to grind for more than a hundred men. # sight
Zeus, let this be the last meal they eat in this house. # aside:Grinding woman
->->

=== window_seen ===
~ saw_window = true
Over the back wall, a shutter half open. Those were our rooms. I make myself look away. # sight
->->

=== store_seen ===
~ saw_store = true
The storeroom. My bow hung in there when I left, if no one has had it down. # sight
->->

=== passage_seen ===
~ by_passage = true
{ trusted():
    -> friend_at_the_door ->
- else:
    Not this way, {grandfather()}, it’s all hot pots in here. Go in by the front. No one will stop you. # aside:Kitchen servant
}
->->

=== friend_at_the_door ===
Quick, while no one’s looking. Come close a moment. # aside:Eumaeus
~ told = true
See the maid by the stair? She’s the queen’s, and she still prays for you. # aside:Eumaeus
The one pouring wine is Melantho. Whatever she hears, Melanthius hears. # aside:Eumaeus
Twenty years, and someone in this house has kept a door for me. # sight
->->

=== jug_taken ===
~ jug = "carried"
{beggar():Grandfather|Stranger}, would you? Melanthius has shouted for this twice, and my pot will burn. # aside:Servant
It is heavier than it looks. I carry it across my own yard like a servant. # sight
->->

=== medon ===
~ met_medon = true
{ talked_of():
    The herald watches me come, and steps in front of the porch. # sight
    They have been told a stranger was coming. Keep to the wall, and say nothing to anyone. # aside:Medon
- else:
    { ended == "secret" or ended == "household":
        Keep to the edge of the room, stranger, and eat what you’re given. # aside:Medon
        The prince sits by the door. Speak to him while Phemius sings, and I’ll look the other way. # aside:Medon
    - else:
        Keep to the edge of the room, stranger, and eat what you’re given. # aside:Medon
    }
}
->->

=== jars ===
~ met_jars = true
{ jug == "carried":
    ~ jug = "given"
    Wine at last! Put it down, {old_man()}, and get out of my light. # aside:Melanthius
    { beggar():
        He takes the jug to the tables. He has forgotten whose hip he kicked. # sight
    - else:
        He takes the jug to the tables. He has forgotten the traveller he looked over at the spring. # sight
    }
    ->->
}
{ talked_of():
    -> recognised ->
- else:
    He looks me over as he would a stray, and then through me. # sight
}
->->

=== recognised ===
{
- known_on_the_road() and not beggar():
    You. The fine traveller from the spring. Who let you through the gate? # speaker:Melanthius
- known_on_the_road():
    You. The beggar from the spring. Who let you through the gate? # speaker:Melanthius
- else:
    Foreign gold turns up on the beach, and now you turn up here. Who let you through the gate? # speaker:Melanthius
}
+ {not early} [Say that Eumaeus brought you]
    ~ vouched = true
    The swineherd’s stray, then. Let the swineherd answer for you. # speaker:Melanthius
+ {early} [Say that you came alone]
    ~ vouched = false
    Then nobody will miss you. # speaker:Melanthius
+ [Say nothing, and keep walking]
    ~ vouched = false
    {beggar():Dumb as well as dirty.|Too proud to answer. They’ll ask you again inside.} # speaker:Melanthius
-
->->

=== hall ===
~ in_hall = true
{ came == "door":
    The hall. My grandfather’s beams, my father’s tables, and strangers eating at them. # sight
    Phemius sings of the Achaeans’ homecoming, and of the storms that scattered them. No one turns round. # sight
- else:
    The hall. My grandfather’s beams, my father’s tables, and every man at them has turned to look at me. # sight
    { beggar():
        Look what’s crawled in! Throw it a bone, and see if it can catch. # aside:Eurymachus
        Leave him be, Eurymachus. The man is hungry. # aside:Amphinomus
    - else:
        Who’s this? Another one come to court her? He’s twenty years too late! # aside:Eurymachus
        Leave him be, Eurymachus. The man is a guest. # aside:Amphinomus
    }
    They laugh, all but that one. Then Phemius takes up his song of the Achaeans’ homecoming, and they forget me. # sight
}
{
- away:
    The place by the door is empty. My son should be sitting there. # sight
    Save your wine, Eurymachus. Our ship will reach Telemachus before he reaches home. # aside:Antinous
    { not heard:
        ~ heard = true
        My son. They have sent a ship to kill him, and I’m the last to know. # sight
    }
- ended == "missed":
    Telemachus sits by the door with a cup he isn’t drinking. He doesn’t know me. # sight
- else:
    Telemachus sits by the door with a cup he isn’t drinking. He doesn’t look up. # sight
}
->->

=== prince ===
~ met_prince = true
{
// To his son, one more lord at the tables is one more suitor (invented).
- not beggar():
    {
    - spoke_with_son:
        You’re the stranger from Eumaeus’s farm. So you came for my mother too. # aside:Telemachus
    - passed:
        You’re the man I passed on the road. So you came for my mother too. # aside:Telemachus
    - else:
        I don’t know you, stranger. If you’ve come for my mother, sit with the others. # aside:Telemachus
    }
- (ended == "missed" or ended == "") and (spoke_with_son or passed) and not aged:
    { spoke_with_son:
        You’re the stranger from Eumaeus’s farm. If you want bread, ask at the tables. # aside:Telemachus
    - else:
        You’re the man I passed on the road. If you want bread, ask at the tables. # aside:Telemachus
    }
- ended == "missed" or ended == "":
    I don’t know you, stranger. If you want bread, ask at the tables. # aside:Telemachus
- else:
    Not a word of it. Eat what they give you, and watch Antinous’s hands. # aside:Telemachus
}
->->

=== bread ===
~ fed = true
{ not beggar():
    -> no_welcome ->
    ->->
}
Round the tables with my wallet open, then, to find out which of them has any shame. # sight
{ came == "door":
    Bread, and a lump of meat. Give the old man something, it costs us nothing. # aside:Suitor
- else:
    Here, father. I hope your luck turns. # aside:Amphinomus
}
The wallet fills. They give with an easy hand, from what is mine. # sight
{ away:
    Only one hasn’t given: Antinous, at the far end of the table, across from the empty place. # sight
- else:
    Only one hasn’t given: Antinous, at the far end of the table across from my son. # sight
}
{ not gifts_hidden:
    That gold cup in his hand is mine. I left it on the beach. # sight
}
->->

// A lord in the hall (issue #119). Antinous throws the stool at a beggar. A man who
// looks like his equal he takes for one more rival, so he gives him a chair, asks
// who he is, and has him watched. The price is Penelope: with a man at the stair,
// no maid can bring her word. Homer: a guest is seated and fed before he is asked
// his name (Od. 1 and 3), and the lie about Crete and Egypt (Od. 14 and 17).
// Invented: all the rest. In Homer he only ever comes here as a beggar.
=== no_welcome ===
No one gets up to offer me a place. In this house, a guest was seated and fed before anyone asked his name. # sight
Take some bread, stranger. You’ve come a long way. # aside:Amphinomus
{ away:
    Antinous hasn’t taken his eyes off me. He sits at the far end of the table, across from the empty place. # sight
- else:
    Antinous hasn’t taken his eyes off me. He sits at the far end of the table, across from my son. # sight
}
{ not gifts_hidden:
    That gold cup in his hand is mine. I left it on the beach. # sight
}
->->

=== chair ===
{ gifts_hidden:
    A guest, and nobody told me? A chair for him, and wine. Sit down, stranger. # speaker:Antinous
- else:
    Foreign gold on the beach, and now a foreign lord. I think they came on the same ship. A chair for him! # speaker:Antinous
}
{ slept:
    My own chair, and my own wine. He gives them away as if they were his. # sight # cue:chair
- else:
    My own chair, and my own wine. I haven’t slept, and he sees how glad I am to sit. # sight # cue:chair
}
Every man here wants the same woman. So who are you, and what have you brought her? # speaker:Antinous
+ [Say I’m a Cretan, on my way home]
    ~ stood = "cretan"
    I’m a Cretan, on my way home from Egypt. I want one night’s rest, and no man’s wife. # speaker:Odysseus
    A face like that, and no wife in mind? Then you won’t mind some company. # speaker:Antinous
+ [Refuse to give my name]
    ~ stood = "refused"
    You ask a guest his name before he has eaten. Whose house is this? # speaker:Odysseus
    Mine, soon enough. Until I know your name, you won’t be left alone. # speaker:Antinous
-
~ guarded = true
He nods, and two of his men get up. One comes to stand beside me. The other goes to the stair. # sight # cue:guards
{ not away:
    My son looks at me the way he looks at all of them. # sight
}
A maid was coming to me. She sees the man at the stair, and turns back. Penelope can’t reach me tonight. # sight # cue:turns
->->

=== footstool ===
{
- not gifts_hidden:
    Foreign gold on the beach, and now a foreign beggar at my table. I think they came on the same ship. # speaker:Antinous
    { vouched:
        And the swineherd brought you? Then we’ll watch you both. Get away from me. # speaker:Antinous
    - else:
        Get away from me, old man. We’ll be watching you. # speaker:Antinous
    }
- vouched:
    Look, a swineherd’s stray, and the swineherd brings him to eat at our table. Get away from me, old man. # speaker:Antinous
- else:
    Another beggar at the feast? Get away from my table before I give you something to remember. # speaker:Antinous
}
+ [Answer him, quietly]
    ~ stood = "answered"
    Give, friend. You don’t look the stingiest here. I think you’d give away another man’s bread and not miss it. # speaker:Odysseus
    ~ struck = true
+ [Say nothing]
    ~ stood = "silent"
    ~ struck = true
    I lower my eyes, and wait. # speaker:Odysseus
-
The stool comes before I have lifted my head. # sight # cue:stool
{ slept:
    It strikes my shoulder, and I stand like a rock. I shake my head once, and say nothing. # sight
- else:
    It strikes my shoulder, and I stagger. A night’s sleep would have held me up. The whole hall laughs. # sight # cue:stagger
}
{ away:
    No one tells him to stop. There’s no son of mine here to want to. # sight
- else:
    Telemachus’s hand closes on his cup. He keeps his seat. He will not look at me, or at the stool. # sight
}
{ came == "door":
    If a god is walking in a stranger’s shape, Antinous, you have done a bad thing. # aside:Suitor
- else:
    If a god is walking in a stranger’s shape, Antinous, you have done a bad thing. # aside:Amphinomus
}
->->

// He can see it for himself, if he goes near enough to look.
=== pourer_seen ===
~ saw_pourer = true
{ told:
    There she is, laughing with Melanthius, as Eumaeus said. # sight
- else:
    The maid with the wine bends to Melanthius’s ear. They look at me, and they laugh. # sight
}
->->

// Nobody is asked for this. She comes to him once the stool is over (issue #90).
=== maid_word ===
~ word_sent = true
Not all of us pour for Antinous, old man. Some of us still pray for our king. # aside:Maid
The queen heard the stool fall. She wants to see you when the men are gone. # aside:Maid
Tell her I’ll come at dusk, when the fire is low. She won’t want it seen that she sent for me. # aside:Odysseus
->->

// ───────────── Book 19 · Penelope by the fire (issue #136)
// Homer: the suitors go home to sleep (Od. 18). Telemachus goes up by torchlight,
// Melantho tells the beggar to get out, and Penelope hears her and has a seat
// brought for him. She asks who he is, tells him of the shroud and of the maids who
// gave her away, and tests his Cretan tale by asking what her husband wore. He
// describes the clasp with the hound and the fawn, she weeps, and he keeps his eyes
// still. She calls Eurycleia to wash his feet (Od. 19). She has heard many false
// tales of him (Od. 14 and 23), and knows of the ship that waits for her son (Od. 4).
// Inference: that she tells the guest about the ship and about the bow so soon.
// Invented: Melantho staying to listen, his giving his own name and what comes of
// that, his keeping the clasp to himself, and Antinous's cup.
// Petros, 28 December: he may say his name, she doubts him, and Melantho hears.

=== dusk_falls ===
The men have gone home to sleep. Until morning, the hall is mine again. # sight
{ son == "known":
    Telemachus goes up with a torch. He doesn’t look back at me, and he’s right not to. # sight
}
Still here, {old_man()}? Get out, before someone throws a torch at you too. # aside:Melantho
I heard that, Melantho. He’s my guest. Clear the cups, and hold your tongue. # aside:Penelope # cue:comes
Penelope. Twenty years, and I’d still know her step in the dark. # sight
~ queen_down = true
Come and sit by the fire, stranger. I want to ask you something. # aside:Penelope
->->

=== by_the_queen ===
A man threw a stool at you in my house today. I heard it fall, and I was ashamed. # speaker:Penelope
{
- told:
    By the wall, Melantho has stopped clearing the cups. Whatever she hears, Melanthius hears. # sight # warning
- saw_pourer:
    By the wall, Melantho has stopped clearing the cups. She was laughing with Melanthius today. # sight # warning
- else:
    By the wall, Melantho has stopped clearing the cups. She’s listening, and she’s no friend of mine. # sight # warning
}
Now tell me who you are, and where you come from. # speaker:Penelope
+ [Say I’m a Cretan]
    ~ gave = "cretan"
    I’m a Cretan. Odysseus stayed in my house, on his way to Troy. # speaker:Odysseus
    Many men have sat there and told me that. I cried for every one of them. # speaker:Penelope
    -> her_years ->
    If he was your guest, you saw him. Tell me what he was wearing. # speaker:Penelope
+ [Tell her I’m Odysseus]
    ~ gave = "name"
    Penelope. It’s me. I’ve come home. # speaker:Odysseus
    Melantho puts down the cups, and goes out by the servants’ door. She isn’t walking slowly. # sight # cue:leaves
    Other men have sat there and said that. One of them had even learned to weep. # speaker:Penelope
    -> her_troubles ->
    My husband would know what he wore on the day he sailed. Do you? # speaker:Penelope
-
A gold clasp: a hound, with a fawn between its paws. She pinned it on me herself, and her hands shook. # sight
You’ve gone quiet, stranger. # speaker:Penelope
+ [Describe the clasp]
    ~ clasp = "told"
    A purple cloak, and a gold clasp. A hound held a fawn in its paws, and the fawn was still kicking. # speaker:Odysseus
    -> she_knows_it ->
+ [Say it was too long ago]
    ~ clasp = "kept"
    It was twenty years ago. I don’t remember what he wore. # speaker:Odysseus
    { gave == "name":
        My husband would remember. Don’t use that name in this house again. # speaker:Penelope
    - else:
        No. No one ever does. Thank you for the story, stranger. # speaker:Penelope
        I had one true thing to give her, and I kept it. # sight
    }
-
~ met_queen = true
{ gave == "name":
    Whoever you are, you’re still a guest. Eurycleia! Bring warm water, and wash this man’s feet. # speaker:Penelope
- else:
    Eurycleia! Bring warm water, and wash our guest’s feet. He must be my husband’s age. # speaker:Penelope
}
Eurycleia nursed me when I was a baby. She knows every mark on me. # sight
->->

// What the years have been like. She tells a guest, and not a man who claims to be her husband.
=== her_years ===
I kept these men waiting for three years. I wove a shroud by day, and unpicked it every night. # speaker:Penelope
Then my own maids gave me away. Now I have nothing left to put them off with. # speaker:Penelope
{ weaving:
    Eumaeus told me about the shroud. He didn’t say what it had cost her. # sight
- else:
    Three years, with a thread. And I’m the one they call cunning. # sight
}
-> her_troubles ->
->->

// What she has heard today that he could have a part in.
=== her_troubles ===
{ away:
    My son has gone to look for his father. They’ve sent a ship to kill him, and I can only wait. # speaker:Penelope
    She knows. She has been carrying that alone. # sight
}
{ not gifts_hidden:
    Antinous drank from a gold cup today. They say it was lying on the beach. Did it come with you? # speaker:Penelope
    { gave == "name":
        It was a gift from the men who brought me home. # speaker:Odysseus
        There’s always gold in a good story. # speaker:Penelope
    - else:
        I came with nothing but this cloak. # speaker:Odysseus
    }
}
->->

=== she_knows_it ===
{ gave == "name":
    Her hand goes to her own shoulder, where she would have pinned it. # sight # cue:weeps
    Then you’ve met him. Anyone who stood near him that day could tell me that. # speaker:Penelope
    There are things only he would know. When I’m ready, I’ll ask you one of them. # speaker:Penelope
    ->->
}
I folded that cloak for him. I pinned the clasp on it myself. # speaker:Penelope # cue:weeps
She is crying for me, and I’m sitting beside her. I look at the fire. # sight
I pitied you before. Now you’re a friend in this house. Leave us, Melantho. # speaker:Penelope # cue:leaves
I’m going to bring out his bow. Whoever can string it may marry me. I don’t think any of them can. # speaker:Penelope
->->

// ───────────── Book 19 · The nurse and the scar (issue #138)
// Homer: Eurycleia brings a bronze basin, and says that no guest has looked so like
// Odysseus. He says that others have told him so. He remembers the scar and turns
// from the fire, but her hands find it, his foot drops and the water spills. She
// looks across at Penelope, whose mind Athena has turned elsewhere. He takes her by
// the throat and threatens her. She says she will be like stone or iron, offers to
// name the maids who shame the house, and goes for more water (Od. 19). When she
// does tell Penelope, Penelope doesn't believe her, and speaks of signs that only
// she and her husband know (Od. 23).
// Inference: that a gentler word wins the names of the maids, and a rough one doesn't.
// Invented: staying in the light, the whisper, letting her speak that night, and
// Melantho hearing it.
// Petros, 28 December: he may let her speak, and Penelope doubts her.

=== function melantho_near()
// She has neither gone with his name nor been sent out.
~ return gave == "cretan" and clasp == "kept"

=== by_the_nurse ===
Many strangers have come to this house. None of them looked so much like Odysseus. # speaker:Eurycleia
Everyone who has met us both says that. # speaker:Odysseus
The scar. A boar tore my leg open when I was a boy, and she’d know that mark anywhere. # sight # warning
Give me your foot, while the water’s warm. # speaker:Eurycleia
+ [Turn away from the fire]
    ~ lit = "dark"
    I turn my back to the fire. Now my leg is in the dark, and so is my face. # sight # cue:turns
+ [Stay in the light]
    ~ lit = "light"
    If I turn away now, she’ll wonder why. I stay where I am. # sight
-
Her hands move down my leg, and stop. # sight
My foot drops. The basin rings on the stone, and the water runs across the floor. # sight # cue:spills
It’s you. My child, it’s you, and I didn’t know you until I touched you. # speaker:Eurycleia
{ melantho_near():
    By the wall, Melantho still has a cup in her hand. She’d hear it too. # sight # warning
}
My queen… # speaker:Eurycleia
+ [Cover her mouth]
    ~ nurse = "held"
    My hand is over her mouth before I know it. # sight # cue:holds
    { gave == "name":
        She doesn’t believe me, and tonight that keeps me alive. Not a word, to anyone. # speaker:Odysseus
    - else:
        Do you want to get me killed? Not a word, to anyone in this house. # speaker:Odysseus
    }
    You didn’t have to do that, child. You only had to ask. # speaker:Eurycleia
    -> what_she_saw ->
+ [Whisper to her]
    ~ nurse = "hushed"
    Nurse. If they find out tonight, they’ll kill me in my sleep. # speaker:Odysseus
    Then I’m stone. I’m iron. No one will get it out of me. # speaker:Eurycleia
    Some of the maids here belong to the suitors now. When you want their names, ask me. # speaker:Eurycleia
    -> what_she_saw ->
+ [Let her speak]
    ~ nurse = "spoke"
    I could stop her. I don’t. # sight # cue:speaks
    It’s Odysseus, my queen! It’s him. I’ve had his scar under my hands. # speaker:Eurycleia
    { melantho_near():
        Melantho puts down the cup, and goes out by the servants’ door. She isn’t walking slowly. # sight # cue:leaves
    }
    -> she_wont_have_it ->
-
~ met_nurse = true
The water’s all gone. I’ll bring some more. # speaker:Eurycleia
{ nurse:
- "held": She carried me before I could walk. Now she’s afraid of my hands. # sight # cue:fetches
- "hushed": She’s crying, and she’s trying not to smile. Someone in this house is glad I’m home. # sight # cue:fetches
- "spoke": It has been said out loud in my own house, and she doesn’t believe it. # sight # cue:fetches
}
->->

// Homer has Athena turn Penelope's mind away. A man in the light has no such luck.
=== what_she_saw ===
{ lit == "dark":
    Penelope is staring into the fire. She heard nothing. I think I know who turned her head. # sight
    ->->
}
Nurse? Why are you crying? # speaker:Penelope
He’s old, my queen, and his feet are cold. That’s all it is. # speaker:Eurycleia
The nurse has never lied to her before. Penelope looks at me a little too long. # sight
->->

=== she_wont_have_it ===
{ lit == "light":
    My husband had a scar there. So do many men who hunt boar. # speaker:Penelope
- else:
    You felt a scar in the dark, dear nurse. You’ve wanted it to be him for twenty years. # speaker:Penelope
}
{ gave == "name":
    First he says it, and now you. I want it to be true, and that’s why I can’t trust it. # speaker:Penelope
- else:
    He told me he was a Cretan. If he’s Odysseus, then he has lied to me all evening. # speaker:Penelope
}
There are signs that only my husband and I know. A scar isn’t one of them. # speaker:Penelope
->->

// The last card: "Title / what comes of it".
=== function ending_card()
{ ended:
- "secret": ~ return "The secret reunion / Your son will go ahead. Eumaeus will bring a beggar to the palace. Only Telemachus knows who the beggar is."
- "household": ~ return "A trusted household / Eumaeus and Telemachus both know you. The servants’ door will be open, with a friend beside it."
- "uneasy": ~ return "An uneasy alliance / Your son believes you, but he doesn’t trust your judgement. You’ll have to get into the palace alone."
- "rumour": ~ return "A dangerous rumour / The farmhand took your name to town, and the suitors are watching the gate. They must see only a beggar there."
- "missed":
    { early:
        ~ return "A missed reunion / You took the road to town alone. Your son came to the farm and found only a story about you."
    }
    ~ return "A missed reunion / Telemachus has gone to town without knowing his father. You’ll have to find another way to speak to him."
}
~ return ""

// ───────────── The story map (issue #157)
// The map at story/ shows these, and the game doesn't. A scene goes by its name on
// the map, which is not always the name of a knot: some have several.

=== function scene_title(box)
{ box:
- "wake": ~ return "Wake on the shore"
- "mist": ~ return "Lost in the mist"
- "shepherd": ~ return "The shepherd is Athena"
- "gifts": ~ return "The Phaeacians’ gifts"
- "cave": ~ return "The Nymphs’ cave"
- "athena": ~ return "Athena’s advice"
- "climb": ~ return "Leave the beach"
- "goat_boy": ~ return person("goat_boy", "title")
- "well": ~ return person("woman", "title")
- "headland": ~ return "The headland"
- "spring": ~ return "Your face in the spring"
- "ledge": ~ return "Ledge over the farm"
- "herdsman": ~ return person("herdsman", "title")
- "fork": ~ return "Farm or town?"
- "dogs": ~ return "The dogs"
- "gate": ~ return "Eumaeus at the gate"
- "prayer": ~ return "Eumaeus prays"
- "farmer": ~ return "“Who are you?”"
- "farmhand": ~ return person("farmhand", "title")
- "fire": ~ return "By the fire"
- "again": ~ return "Back to Eumaeus"
- "evening": ~ return "Evening"
- "night": ~ return "Night at the farm"
- "voyage": ~ return "Telemachus lands"
- "passing": ~ return "Your son on the road"
- "footsteps": ~ return "Telemachus arrives"
- "message": ~ return "Alone with your son"
- "visit": ~ return "Athena comes back"
- "leaves": ~ return "He leaves for town"
- "reveal": ~ return "Father and son"
- "homeward": ~ return "Eumaeus returns"
- "ended": ~ return "How the farm ends"
- "setout": ~ return "Down with Eumaeus"
- "alone": ~ return "Down alone"
- "melanthius": ~ return "Melanthius at the spring"
- "edge": ~ return "The town gate"
- "weaver": ~ return person("weaver", "title")
- "baker": ~ return person("baker", "title")
- "lad": ~ return person("lad", "title")
- "upper": ~ return "Your own walls"
- "argos": ~ return "Argos"
- "court": ~ return "Your own court"
- "yard": ~ return "Look round the court"
- "jug": ~ return "The jug of wine"
- "medon": ~ return "Medon the herald"
- "jars": ~ return "Melanthius again"
- "passage": ~ return "Which door?"
- "hall": ~ return "Into the hall"
- "prince": ~ return "Telemachus in the hall"
- "bread": ~ return "Bread at the tables"
- "pourer": ~ return "Maid with the wine"
- "footstool": ~ return "Antinous’s stool"
- "chair": ~ return "A chair from Antinous"
- "word": ~ return "Word from Penelope"
- "dusk": ~ return "Penelope comes down"
- "queen": ~ return "“Tell me who you are”"
- "nurse": ~ return "The nurse finds the scar"
- "end": ~ return "What comes next"
}
~ return ""

// What he does there, only where the game has no button for it. The map takes the
// words of a button from the button, so never write them here.
=== function deed(box, choice)
~ temp what = box + " " + choice
{ what:
- "mist stop": ~ return "Look for a way up first"
- "mist pass": ~ return "Go straight to the shepherd"
- "gifts hide": ~ return "Carry them to the cave"
- "gifts leave": ~ return "Leave them on the beach"
- "cave stop": ~ return "Look round the cave"
- "athena none": ~ return "Leave without talking to her"
- "climb goat": ~ return "Take the goat path"
- "climb road": ~ return "Take the road"
- "goat_boy stop": ~ return "Pass close to him"
- "goat_boy pass": ~ return "Keep away from him"
- "well stop": ~ return "Stop at the well"
- "headland stop": ~ return "Walk out and look at the sea"
- "spring stop": ~ return "Look into the water"
- "ledge stop": ~ return "Stop and watch Eumaeus"
- "herdsman stop": ~ return prompt("herdsman")
- "fork farm": ~ return "Go up to Eumaeus’s farm"
- "fork town": ~ return "Go straight to town, alone"
- "prayer stop": ~ return "Stand near while he prays"
- "farmhand hear": ~ return prompt("farmhand")
- "fire sit": ~ return "Sit, and ask nothing"
- "again pass": ~ return "Don’t talk to him again"
- "evening go": ~ return "Take the road to town alone"
- "passing stop": ~ return "Walk out and pass him"
- "passing pass": ~ return "Wait at the farm"
- "footsteps sit": ~ return prompt("join")
- "footsteps go": ~ return "Take the road to town alone"
- "weaver stop": ~ return "Go by her door"
- "baker stop": ~ return "Go by her door"
- "lad stop": ~ return "Go near him"
- "yard stop": ~ return "Look at everything"
- "yard pass": ~ return "Go straight on"
- "jug pass": ~ return "Leave it"
- "jug stop": ~ return prompt("jug")
- "passage front": ~ return "Go in by the front"
- "passage door": ~ return "Go in by the servants’ door"
- "prince stop": ~ return "Go near him"
- "prince pass": ~ return "Keep away from him"
- "pourer stop": ~ return "Watch her"
}
{ choice == "pass":
    ~ return "Walk past"
}
~ return ""

// Said after the button, where one button is two choices on the map.
=== function manner(box, choice)
~ temp what = box + " " + choice
{ what:
- "farmer lad": ~ return ", while the farmhand can hear"
- "farmer alone": ~ return ", away from the farmhand"
- "farmer scar": ~ return ", away from the farmhand"
}
~ return ""

// What he did, in a few words under the title.
=== function did(box, choice)
~ temp what = box + " " + choice
{ what:
- "gifts hide": ~ return "Hidden in the cave"
- "gifts leave": ~ return "Left on the beach"
- "athena beggar": ~ return "An old beggar’s face"
- "athena own": ~ return "Your own face"
- "athena none": ~ return "You don’t ask her"
- "climb goat": ~ return "By the goat path"
- "climb road": ~ return "By the road"
- "fork farm": ~ return "On to the farm"
- "fork town": ~ return "Straight to town"
- "dogs crouch": ~ return "You crouch"
- "dogs call": ~ return "You call for help"
- "farmer silent": ~ return "You say nothing"
- "farmer crete": ~ return "“I’m from Crete”"
- "farmer lad": ~ return "Your name, overheard"
- "farmer alone": ~ return "Your name, alone"
- "farmer scar": ~ return "You show the scar"
- "farmhand let": ~ return "You let him go"
- "farmhand pay": ~ return "You pay for silence"
- "farmhand hear": ~ return "He tells you the news"
- "fire queen": ~ return "About Penelope"
- "fire loyal": ~ return "Who is loyal?"
- "fire both": ~ return "Penelope, then loyalty"
- "fire sorry": ~ return "You ask, then apologise"
- "fire sit": ~ return "You just sit"
- "again pass": ~ return "You don’t go back"
- "again scar": ~ return "You show the scar"
- "evening stay": ~ return "You stay the night"
- "evening go": ~ return "You leave alone"
- "footsteps sit": ~ return "You sit with them"
- "footsteps go": ~ return "You leave alone"
- "message tell": ~ return "You tell what you know"
- "message hush": ~ return "You say nothing"
- "visit tell": ~ return "You’ll tell him"
- "visit let": ~ return "You let him go"
- "melanthius quiet": ~ return "You take it"
- "melanthius answer": ~ return "You answer him"
- "jug pass": ~ return "Not carried"
- "jug stop": ~ return "You carry it"
- "jars vouch": ~ return "You name who brought you"
- "jars quiet": ~ return "You keep walking"
- "passage front": ~ return "By the front"
- "passage door": ~ return "By the servants’ door"
- "footstool quiet": ~ return "You say nothing"
- "footstool answer": ~ return "You answer him"
- "chair cretan": ~ return "“I’m a Cretan”"
- "chair refuse": ~ return "You refuse your name"
- "queen clasp": ~ return "A Cretan, and the clasp"
- "queen cretan": ~ return "A Cretan who forgets"
- "queen name": ~ return "Your name"
- "queen both": ~ return "Your name, and the clasp"
- "nurse hold": ~ return "A hand over her mouth"
- "nurse whisper": ~ return "A whisper"
- "nurse speak": ~ return "She tells Penelope"
- "nurse caught": ~ return "A whisper, in the light"
- "nurse shown": ~ return "She tells her, in the light"
}
{
- choice == "pass": ~ return "Not visited"
- choice == "none": ~ return "Nothing to answer"
}
~ return ""

// When nothing is said there.
=== function silent(box)
{ box:
- "gifts": ~ return "Nothing is said. You leave the gifts where they lie."
- "athena": ~ return "Nothing is said. You never hear her advice, and keep your own face."
}
~ return "Nothing is said. You walk past."

// Why he can't.
=== function unless(box, choice)
~ temp what = box + " " + choice
{ what:
- "farmer alone": ~ return "In your own face, or once you have heard him pray, you show the scar instead."
- "farmer scar": ~ return "He isn’t ready yet. First hear him pray, or go in your own face."
- "farmhand let": ~ return "He only runs to town if he has overheard your name."
- "farmhand pay": ~ return "He only needs paying if he has overheard your name."
- "farmhand hear": ~ return "He has overheard your name, and he is off to town with it."
- "fire loyal": ~ return "Once he knows you, there is no need to ask."
- "fire both": ~ return "Once he knows you, there is no need to ask."
- "fire sorry": ~ return "Once he knows you, there is no need to ask."
- "again scar": ~ return "Not now. Either he knows already, or he isn’t ready to look."
- "message tell": ~ return "You have learned nothing he needs. The farmhand and the fire have news."
- "visit tell": ~ return "He won’t stay. You gave them too many reasons to doubt you."
- "melanthius quiet": ~ return "He doesn’t kick a man who looks like a lord."
- "melanthius answer": ~ return "He doesn’t kick a man who looks like a lord."
- "jars vouch": ~ return "He doesn’t stop you this time."
- "jars quiet": ~ return "He doesn’t stop you this time."
- "passage door": ~ return "Only if Eumaeus and Telemachus both know you, and trust you."
}
~ return "Not possible here."

// ───────────── The text version

=== opening ===
{intro(0)}
{intro(1)}
{intro(2)}
-> the_shore

=== the_shore ===
You wake beside a chest of gold cups and folded cloaks, and a bronze tripod. Mist on every side. A shepherd stands near the water.
+ [Go to the shepherd]
    -> shepherd -> beach
+ [Look for a way up]
    -> lost_in_mist -> the_shore

=== beach ===
+ {not gifts_hidden} [Carry the gifts to the cave]
    -> gifts -> beach
+ {not saw_cave} [{deed("cave", "stop")}]
    -> cave -> beach
+ {not advised} [Go to Athena]
    -> athena -> beach
+ [Climb]
    { not advised:
        -> call_back ->
    }
    { advised and not gifts_hidden:
        -> gold_left ->
    }
    -> leave_beach -> hill

=== hill ===
The road bends away to the right. A goat path goes straight up.
+ [{deed("climb", "road")}]
    ~ way = "road"
    -> road
+ [{deed("climb", "goat")}]
    ~ way = "goat"
    -> goat_path

=== road ===
+ {not saw_face} [Turn off to the spring]
    -> spring -> road
+ {not met_woman} [{deed("well", "stop")}]
    -> well -> road
+ {not met_herdsman} [Speak to the man driving a boar]
    -> herdsman -> road
+ {not saw_town} [Look along the road to town]
    -> town_road -> road
+ [Go straight to town]
    -> alone_to_town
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
-> dogs -> gate -> yard

=== yard ===
{ word != "overheard" and word != "spread" and not slept:
    The farmhand sits mending a basket. Eumaeus goes to and fro between the pens, the fire and the big tree.
}
+ {to_say() == "anywhere" and word != "overheard" and word != "spread"} [Speak to Eumaeus by the pens]
    ~ earshot = true
    -> farmer -> yard
+ {to_say() != ""} [Speak to Eumaeus under the big tree]
    ~ earshot = false
    -> farmer -> yard
+ {not observed} [Stand near the fire while he eats]
    -> prayer -> yard
+ {(not heard and word != "spread") or word == "overheard"} [{word == "overheard":Go after the farmhand|Speak to the farmhand}]
    -> farmhand -> yard
+ [Sit by the fire]
    -> fire ->
    { staying:
        -> night -> dawn
    }
    -> yard

=== dawn ===
-> voyage -> morning -> footsteps -> before_him

=== before_him ===
+ [Sit down with them by the fire]
    -> message ->
    { too_far():
        -> visit -> leaves -> the_end
    }
    -> visit ->
    { son == "chosen":
        -> reveal -> embrace -> homeward -> the_end
    }
    -> leaves -> the_end
+ [Walk out to the road to town]
    -> east_road ->
    ++ [Go to town alone]
        -> alone_to_town
    ++ [Go back to the farm]
        -> before_him

=== alone_to_town ===
-> go_alone -> melanthius -> town_edge -> weaver -> baker -> upper -> argos -> court -> hall -> bread ->
{ beggar():
    -> footstool -> maid_word -> dusk_falls -> by_the_queen -> by_the_nurse ->
- else:
    -> chair ->
}
{town_card()}
-> END

=== the_end ===
{ending_card()}
-> END

// The card after the hall: "Title / what comes next".
=== function town_card()
{ guarded:
    ~ return "A chair in your own hall / Antinous took you for a rival. You have a seat, wine and a man to watch you, and another stands by the stair. " + no_word()
}
{ met_queen:
    ~ return evening_card()
}
{ stood == "answered":
    ~ return "The queen’s word / You answered Antinous, and the stool came anyway. " + at_dusk()
}
~ return "The queen’s word / You took the stool in silence. " + at_dusk()

=== function evening_card()
{ nurse:
- "held": ~ return "A hand over her mouth / Eurycleia knows you. She’ll keep quiet, but you frightened her. " + what_got_out() + son_at_sea()
- "hushed": ~ return "As quiet as stone / Eurycleia knows you, and she’ll tell you which maids belong to the suitors. " + what_got_out() + son_at_sea()
}
~ return "The nurse’s word / Eurycleia told Penelope who you are, and Penelope doesn’t believe it. " + what_got_out() + son_at_sea()

// Who else has something of him by the end of the night.
=== function what_got_out()
~ temp out = ""
{ lit == "light" and nurse != "spoke":
    ~ out = "Penelope saw her crying, and wonders why. "
}
{
- gave == "name" or (melantho_near() and nurse == "spoke"):
    ~ out = out + "Melantho heard your name. By morning the suitors will have heard it too. "
- clasp == "told":
    ~ out = out + "Penelope has told you about the bow. "
}
~ return out

=== function son_at_sea()
{ away:
    ~ return "Your son is still at sea."
}
~ return ""

=== function no_word()
{ away:
    ~ return "Penelope can’t send for you. Your son isn’t home, and the suitors’ ship is still out there. You’ll need another way to reach her."
}
~ return "Penelope can’t send for you, and your son takes you for a suitor. You’ll need another way to reach her."

=== function at_dusk()
{ away:
    ~ return "Penelope will see the beggar at dusk. Your son isn’t home, and the suitors’ ship is still out there. The night and the bow come next."
}
~ return "Penelope will see the beggar at dusk. The night and the bow come next."

// ───────────── Places, prompts and moments (issue #155)
// Each is written once, here. They depend on no fact, so the game asks for each
// only once. Another place, prompt or moment is another line here and in the
// lists in src/climb/journey.ts.

// The top of the page, the journal and the story map all name places by this.
=== function place(id)
{ id:
- "unknown": ~ return "An unknown shore"
- "sea": ~ return "At sea"
- "bay": ~ return "Phorcys Bay"
- "cave": ~ return "The cave of the Nymphs"
- "hill": ~ return "The hill"
- "headland": ~ return "The headland"
- "pool": ~ return "Arethusa’s spring"
- "farm": ~ return "Eumaeus’s farm"
- "farm_dawn": ~ return place("farm") + " at dawn"
- "road": ~ return "The road to town"
- "road_spring": ~ return "The spring on the road"
- "town_wall": ~ return "The wall of the town"
- "town": ~ return "The town"
- "below_palace": ~ return "Below the palace walls"
- "stable_doors": ~ return "The stable doors"
- "court": ~ return "The court"
- "hall": ~ return "The hall"
- "hall_dusk": ~ return place("hall") + " at dusk"
}
~ return ""

// The words over what he stands beside. Whoever has a name has it from his entry.
=== function prompt(id)
{ id:
- "shepherd": ~ return "Speak to the shepherd"
- "athena": ~ return "Speak to " + person("athena", "name")
- "gifts": ~ return "Take up the gifts"
- "herdsman": ~ return "Speak to the herdsman"
- "eumaeus": ~ return "Speak to " + person("eumaeus", "name")
- "farmhand": ~ return "Speak to the farmhand"
- "stop_farmhand": ~ return "Stop the farmhand"
- "fire": ~ return "Sit by the fire"
- "join": ~ return "Sit down with them"
- "telemachus": ~ return "Speak to " + person("telemachus", "title")
- "hound": ~ return "Look at the old hound"
- "jug": ~ return "Take the jug"
- "penelope": ~ return "Sit with " + person("penelope", "name")
- "goatskin": ~ return "Sit on the goatskin"
- "stool": ~ return "Sit on the stool"
- "stay_down": ~ return "Stay on the ground"
- "take_cup": ~ return "Drink the wine"
- "give_cup": ~ return "Pass her the wine"
- "ossa": ~ return "Speak to " + person("ossa", "name")
- "stop_ossa": ~ return "Stop " + person("ossa", "name")
- "answer_ossa": ~ return "Answer " + person("ossa", "name")
- "lie_down": ~ return "Stay the night"
}
~ return ""

// The moments he can go back to, in the pause menu.
=== function moment(id)
{ id:
- "mist": ~ return "When the mist lifted"
- "hill": ~ return "At the foot of the hill"
- "gate": ~ return "Outside Eumaeus’s gate"
- "evening": ~ return "Before nightfall at the farm"
- "morning": ~ return "The morning your son came home"
- "alone": ~ return "Alone with your son"
- "road": ~ return "Setting out for town"
- "dusk": ~ return "Waiting for Penelope"
}
~ return ""

// Under the last card: "Heading / words".
=== function what_next()
{
- trial and slept and not at_palace: ~ return "This is as far as the new farm goes. / Play it again, and give Ossa something else to carry."
- not at_palace: ~ return "Morning. / The road to town is open."
- met_nurse: ~ return "To be continued. / The morning and the bow aren’t built on the hill yet. " + older_game()
}
~ return "To be continued. / A way to Penelope past the guards isn’t built on the hill yet. " + older_game()

=== function older_game()
~ return "An older game, on a smaller island, goes on to the bow."

// ───────────── The journal
// It keeps what has happened and whom he has met. It never says what to do.
// The game asks for one line at a time. An empty line means there is nothing yet.

// Where he has got to in the story. The top of the page says where he stands.
=== function journal_place()
{
- set_out and in_hall: ~ return place("hall")
- set_out and in_court: ~ return place("court")
- set_out and at_palace: ~ return place("stable_doors")
- set_out and saw_hall: ~ return place("below_palace")
- set_out and at_town: ~ return place("town")
- set_out: ~ return place("road")
- welcomed: ~ return place("farm")
- climbed: ~ return place("hill")
- revealed: ~ return place("bay")
}
~ return place("unknown")

=== function journal_face()
{
- aged or (disguised and not shown): ~ return "Odysseus, with an old beggar’s face"
- climbed: ~ return "Odysseus, in his own face"
}
~ return "Odysseus, King of Ithaca"

=== function journal_thought()
{
- guarded: ~ return "A chair, wine, and a man to watch me. How do I reach Penelope now?"
- met_nurse and nurse == "spoke" and gave == "name": ~ return "Two of us have told her now. What would make her believe it?"
- met_nurse and nurse == "spoke": ~ return "Eurycleia told her, and she doesn’t believe it. She thinks I’m a Cretan, because I said so."
- met_nurse and nurse == "held": ~ return "Eurycleia knows me. I wish I had only asked her."
- met_nurse: ~ return "Eurycleia knows me. That makes one more person I can trust."
- met_queen and gave == "name": ~ return "I told her, and she has heard it before. What would make her believe me?"
- met_queen and clasp == "told": ~ return "She cried for me, and I let her. How long can I keep this up?"
- met_queen: ~ return "She asked me for one true thing, and I kept it."
- dusk: ~ return "She’s here. How close to the truth can I come?"
- word_sent: ~ return "One of them is still mine, and Penelope has asked for me. I’ll go at dusk."
- struck: ~ return "Who in this hall was sorry to see that?"
- fed and not beggar(): ~ return "Antinous hasn’t taken his eyes off me. I want to look him in the face."
- fed: ~ return "Antinous is the only one who hasn’t given. I want to look him in the face."
- in_court: ~ return "Who in this house is still mine?"
- early and ended == "": ~ return "No one knows I’m coming. No one is there to help me, either."
- ended == "missed": ~ return "My son is somewhere down there, and he doesn’t know I’m alive."
- son == "known": ~ return "My son knows me. Now for the others."
- son == "chosen": ~ return "What do I say to him, after twenty years?"
- son == "alone": ~ return "He’s a grown man. I missed all of it."
- son == "greeted": ~ return "He runs to Eumaeus the way he should run to me."
- slept: ~ return "Athena promised to bring my son home."
- claim == "known": ~ return "One man on this island knows me now."
- word == "overheard": ~ return "That lad has my name, and he’s on his way to town with it."
- welcomed and disguised: ~ return "He keeps a place for me. Do I tell him?"
- welcomed: ~ return "He nearly said my name. Do I tell him he’s right?"
- climbed: ~ return "Up to Eumaeus, or straight to my own door?"
- advised: ~ return "A hundred men in my hall. I could be there by nightfall."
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
- "town_road": ~ return "You looked along the road to town. It goes to your own house."
- "ledge": ~ return "From the ledge you watched Eumaeus lay a place for a man who wasn’t there."
- "dogs":
    { called:
        ~ return "Four dogs rushed you at the farm. You called for help."
    }
    ~ return "Four dogs rushed you at the farm. You crouched, and they held off."
- "gate": ~ return "Eumaeus drove the dogs away and gave you bread. He didn’t know who you were."
- "farmer":
    { claim == "known":
        ~ return "You showed Eumaeus the scar on your leg. He knows his king."
    }
    { claim == "doubted":
        ~ return "You told Eumaeus your name. He has fed too many false kings to believe it."
    }
    { tale:
        ~ return "You told Eumaeus you were a Cretan. He has heard too many tales from wanderers."
    }
    ~ return "Eumaeus asked who you were. You kept it to yourself."
- "prayer": ~ return "You heard Eumaeus pray for his master."
- "fire":
    { weaving and wary():
        ~ return "By the fire, Eumaeus told you how Penelope undid her weaving every night. Then you asked who was loyal, and he stopped talking."
    }
    { weaving:
        ~ return "By the fire, Eumaeus told you how Penelope undid her weaving every night."
    }
    { wary():
        ~ return "By the fire, you asked Eumaeus who was loyal, and he stopped talking."
    }
    ~ return "You sat by Eumaeus’s fire, where his master used to sit."
- "farmhand":
    { heard:
        ~ return "The farmhand told you the suitors have a ship waiting for your son." + farmhand_silence()
    }
    ~ return "The farmhand heard your name and ran for the town." + farmhand_silence()
- "yard_ledge": ~ return journal_line("ledge")
- "yard_through": ~ return "Four dogs rushed you at the farm. You walked straight on, and Eumaeus had to drag them off."
- "yard_down": ~ return "Four dogs rushed you at the farm. You sat down, and they held off."
- "yard_sits":
    { sat_on == "stool":
        ~ return "You sat on the stool that Eumaeus keeps for his master."
    }
    ~ return "You sat on the goatskin from Eumaeus’s own bed."
- "yard_news":
    { story:
    - "cretan": ~ return "You told Ossa, who sells baskets, that you were a Cretan."
    - "silent": ~ return "Ossa, who sells baskets, asked you for news. You gave her none."
    }
    ~ return "You told Ossa, who sells baskets, that the king had landed on the north shore."
- "yard_proof":
    {
    - story == "caught": ~ return "Ossa asked how you knew about the ship, and saw that you had made it up."
    - deal: ~ return "You told Ossa that there was no ship. She’s keeping the story going."
    }
    ~ return "Ossa asked how you knew about the ship."
- "yard_hope":
    { claim == "known":
        ~ return journal_line("farmer")
    }
    { hoped:
        ~ return "You told Eumaeus his king was coming home. He didn’t believe you."
    }
    ~ return "Eumaeus asked if there was any hope for his master. You didn’t answer."
- "yard_leaves": ~ return "Ossa set off for town with a story about you."
- "yard_night": ~ return "Eumaeus lent you his cloak, and slept outside with the pigs."
- "yard_meets":
    { north:
        ~ return "Your son asked you about the ships in the north, and made up his mind to go there."
    }
    ~ return "Your son gave you his seat by the fire, and asked you what Ossa had told him."
- "yard_rises": ~ return "You got up, and Eumaeus told your son who you are."
- "yard_gate":
    { let_in:
    - "friend": ~ return "They stopped you at the gate of the town, and Eumaeus spoke up for you."
    - "son": ~ return "They stopped you at the gate of the town, and your son couldn’t bear it."
    - "shut": ~ return "They kept you out of the town."
    }
    ~ return "You came in through the gate of the town."
- "yard_square": ~ return "In the town, you saw what Ossa had made of you."
- "night":
    { claim == "known":
        ~ return "You slept by the fire in Eumaeus’s cloak. He slept outside with the pigs."
    }
    ~ return "You told a story about a cold night at Troy, and Eumaeus lent you his cloak. He slept outside with the pigs."
- "voyage": ~ return "Before dawn, Telemachus’s ship slipped past the suitors. He came ashore in the bay where you woke."
- "passing": ~ return "You met your son on the road. He wished you good morning and walked on."
- "footsteps": ~ return "Telemachus came to the farm, and the dogs ran to meet him. Eumaeus wept over him like a father."
- "message":
    { confided:
        ~ return "Telemachus sent Eumaeus to tell Penelope he was safe. You told him what you had learnt, and he thought better of you."
    }
    ~ return "Telemachus sent Eumaeus to tell Penelope he was safe. You were left alone with your son."
- "visit": ~ return "Athena came into the yard. Only you and the dogs could see her."
- "leaves": ~ return "Telemachus left for town. You didn’t tell him who you were."
- "reveal":
    { disguised:
        ~ return "Your son saw you with your own face and took you for a god."
    }
    ~ return "You told your son who you were. He has heard that promise all his life."
- "embrace": ~ return "He believed you. You held each other and wept."
- "homeward": ~ return "Eumaeus came back at dusk. He had seen the suitors’ ship come in."
- "east_road": ~ return "You stood on the road to town, and thought of your son."
- "go_alone":
    { turned_back and not early:
        ~ return "You set out for town alone, and turned back."
    }
    ~ return "You took the road to town alone."
- "setout": ~ return "You left the farm for town."
- "melanthius":
    { bore == "answered":
        ~ return "At the spring Melanthius kicked you and called you a glutton. You answered, and he went ahead to the hall."
    }
    { bore == "endured":
        ~ return "At the spring Melanthius kicked you and called you a glutton. You said nothing."
    }
    ~ return "At the spring a goatherd looked you over. He went ahead to the hall."
- "town_edge": ~ return "You came to the wall of the town."
- "weaver":
    { not gifts_hidden:
        ~ return "A weaver was talking about foreign gold found on the beach. It was yours."
    }
    { bore == "answered" or bore == "marked" or word == "spread":
        ~ return "A weaver shut her shutter as you came up the lane."
    }
    ~ return "A weaver warned you about the worn step."
- "baker":
    { bore:
    - "marked": ~ return "A baker bowed too low and offered you bread before you asked."
    - "answered": ~ return "A baker covered her loaves when she saw you."
    }
    ~ return "A baker gave you yesterday’s bread, and asked for nothing."
- "lad": ~ return "A boy was minding two of Melanthius’s goats."
- "upper": ~ return "Above the roofs you saw your own walls, with smoke over the court and a lyre under it."
- "argos": ~ return "Argos lay on the dung heap at the stable doors. He knew you, and died."
- "court": ~ return "You came into your own court. Strangers eat at your tables there, and your own people serve them."
- "jug":
    { jug == "given":
        ~ return "You carried a jug of wine to Melanthius, and he didn’t know you."
    }
    ~ return "A servant gave you a jug of wine to carry to Melanthius."
- "medon":
    { talked_of():
        ~ return "Medon the herald stopped you at the porch. They had been told a stranger was coming."
    }
    ~ return "Medon the herald told you to keep to the edge of the room."
- "jars":
    { not talked_of() or jug == "given":
        ~ return ""
    }
    { vouched:
        ~ return "Melanthius asked who had let you in. You said Eumaeus had brought you."
    }
    ~ return "Melanthius asked who had let you in. You gave him no one’s name."
- "passage":
    { told:
        ~ return "Eumaeus met you at the servants’ door, and showed you the queen’s maid and Melantho."
    }
    ~ return ""
- "hall":
    { came == "door":
        ~ return "You came into the hall by the servants’ door, and no one turned round." + empty_place()
    }
    ~ return "You came into the hall. Eurymachus mocked you, and Amphinomus told him to leave you alone." + empty_place()
- "prince":
    { son == "known":
        ~ return "Telemachus told you to eat, and to watch Antinous’s hands."
    }
    { beggar():
        ~ return "Your son didn’t know you. He sent you to beg at the tables."
    }
    ~ return "Your son took you for one more suitor."
- "bread":
    { beggar():
        ~ return "You begged for bread round the tables. Only Antinous gave you nothing." + gold_cup()
    }
    ~ return "No one offered you a place. Amphinomus gave you bread, and Antinous never took his eyes off you." + gold_cup()
- "footstool":
    { stood == "answered":
        ~ return "You answered Antinous, and he threw a stool at you." + how_he_stood()
    }
    ~ return "You said nothing to Antinous, and he threw a stool at you." + how_he_stood()
- "chair":
    { stood == "refused":
        ~ return "Antinous gave you a chair and asked who you were. You wouldn’t say, so he has you watched."
    }
    ~ return "Antinous gave you a chair and asked who you were. You said you were a Cretan. He has you watched."
- "word": ~ return "A maid brought you word that Penelope wants to see you at dusk."
- "dusk": ~ return "The men went home, and Penelope came down and asked you to sit by the fire."
- "queen":
    { gave == "name":
        ~ return "You told Penelope who you were. She has heard other men say it, and she didn’t believe you." + clasp_line()
    }
    ~ return "You told Penelope you were a Cretan who had once sheltered her husband." + clasp_line()
- "nurse":
    { nurse:
    - "held": ~ return "Eurycleia washed your feet and found the scar. You put a hand over her mouth."
    - "hushed": ~ return "Eurycleia washed your feet and found the scar. You asked her to keep it to herself."
    }
    ~ return "Eurycleia washed your feet and found the scar. She told Penelope, who didn’t believe her."
}
~ return ""

=== function empty_place()
{ away:
    ~ return " Your son’s place was empty. The suitors have sent a ship to kill him."
}
~ return ""

=== function gold_cup()
{ gifts_hidden:
    ~ return ""
}
~ return " He was drinking from a gold cup you left on the beach."

=== function how_he_stood()
{ slept:
    ~ return " You stood like a rock."
}
~ return " You staggered, and the whole hall laughed."

=== function clasp_line()
{ clasp == "told":
    ~ return " You described the clasp she had pinned on him."
}
~ return " You said you had forgotten what he wore."

=== function farmhand_silence()
{ word:
- "stopped": ~ return " You gave him your silver, and he kept your name to himself."
- "spread": ~ return " By morning the town had your name."
}
~ return ""

// ───────────── The people (issue #153)
// One entry for each person. The name over someone's head, the journal's Who's who
// and the story map all read it, so what is said of anyone is said once, here.
//   name   over his head. A stranger is "A shepherd" until he has a name.
//   role   the few words under it, shown the first time, and beside his name when he speaks
//   title  in the journal, if that is not the name
//   met    whether he is in the journal yet
//   about  who that is
//   knows  what he makes of Odysseus now. Empty if there is nothing to say.
// An entry says only what Odysseus has seen or been told. It never says whose
// side anyone is on, and never what the game knows and he doesn't.
// To add someone: an entry, a line in person(), and one in people() if the
// journal should have him.

=== function who_odysseus(part)
{ part:
- "name": ~ return "Odysseus"
- "role":
    // His son sees him without the beggar's face.
    { (aged and son != "chosen") or (not aged and disguised and not shown):
        ~ return "A beggar on the road"
    }
    ~ return "You · King of Ithaca"
}
~ return ""

=== function who_penelope(part)
{ part:
- "name": ~ return "Penelope"
- "role": ~ return "Your wife"
- "met": ~ return true
- "about": ~ return "Your wife, Queen of Ithaca."
- "knows":
    {
    - gave == "name" and nurse == "spoke": ~ return "You told her your name, and so did Eurycleia. She doesn’t believe you’re her husband."
    - gave == "name": ~ return "She doesn’t believe you’re her husband."
    - nurse == "spoke": ~ return "Eurycleia told her who you are. She doesn’t believe it."
    - met_queen and clasp == "told": ~ return "To her, you’re a stranger who once met her husband."
    - met_queen: ~ return "To her, you’re one more stranger with a story."
    - word_sent: ~ return "She has asked to see the beggar from the hall. She doesn’t know it’s you."
    }
}
~ return ""

=== function who_telemachus(part)
{ part:
- "name":
    { passed or (son != "" and son != "ashore") or set_out:
        ~ return "Telemachus"
    }
    ~ return "A young man"
- "role":
    { person("telemachus", "name") == "Telemachus":
        ~ return "Your son"
    }
- "title": ~ return "Telemachus"
- "met": ~ return true
- "about":
    { son_has_seen_him():
        ~ return "Your son."
    }
    ~ return "Your son. He was a baby when you left."
- "knows":
    {
    - son == "known": ~ return "He knows you now."
    - met_prince and not beggar(): ~ return "To him, you’re one more suitor."
    - son_has_seen_him(): ~ return "To him, you’re a stranger."
    }
}
~ return ""

=== function son_has_seen_him()
// The court takes a man who came down alone past his son's landing, so there
// "gone" says nothing about whether they have met.
~ return passed or spoke_with_son or met_prince or (son != "" and son != "ashore" and not early)

=== function who_athena(part)
{ part:
- "name": ~ return "Athena"
- "role": ~ return "Goddess, your friend"
- "met": ~ return revealed
- "about": ~ return "The goddess who looks after you."
- "knows": ~ return "She has known you from the start."
}
~ return ""

=== function who_eumaeus(part)
{ part:
- "name": ~ return "Eumaeus"
- "role": ~ return "Your swineherd"
- "met": ~ return advised or climbed
- "about":
    { welcomed:
        ~ return "Your swineherd."
    }
    ~ return "Your swineherd. He lives up the hill."
- "knows":
    {
    - claim == "known": ~ return "He has seen your scar. He knows his king."
    // He came back to another face by the fire.
    - aged and not disguised and not early and (set_out or (ended != "" and ended != "missed")): ~ return "To him, you’re an old beggar. He doesn’t know you’re the stranger he took in."
    - claim == "doubted": ~ return "You told him your name. He didn’t believe you."
    - tale: ~ return "You told him you were a Cretan. To him, you’re one more wanderer."
    - welcomed and not disguised: ~ return "To him, you’re a stranger. He nearly called you by your name."
    - welcomed: ~ return "To him, you’re a stranger."
    }
}
~ return ""

=== function who_suitors(part)
{ part:
- "name": ~ return "The suitors"
- "met": ~ return advised or climbed
- "about": ~ return "Men who want to marry Penelope. They live off your house while you are away."
}
~ return ""

=== function who_melanthius(part)
{ part:
- "name":
    { met_goatherd:
        ~ return "Melanthius"
    }
    ~ return "A goatherd"
- "role":
    { met_goatherd:
        ~ return "Goatherd"
    }
- "met": ~ return met_goatherd
- "about": ~ return "A goatherd. You met him at the spring."
- "knows":
    {
    - jug == "given" and bore == "marked": ~ return "He looked you over. When you brought him wine, he didn’t know you."
    - jug == "given": ~ return "He kicked you. When you brought him wine, he didn’t know you."
    - bore == "marked": ~ return "To him, you’re a fine traveller he doesn’t trust."
    - bore == "answered": ~ return "To him, you’re the beggar who answered him back."
    - bore == "endured": ~ return "To him, you’re a beggar to kick."
    }
}
~ return ""

=== function who_medon(part)
{ part:
- "name": ~ return "Medon"
- "role": ~ return "Herald"
- "met": ~ return met_medon
- "about": ~ return "The herald in your house."
- "knows":
    { talked_of():
        ~ return "He had been told a stranger was coming, and he warned you to say nothing."
    }
    ~ return "To him, you’re a stranger. He told you to keep to the edge of the room."
}
~ return ""

=== function who_antinous(part)
{ part:
- "name": ~ return "Antinous"
- "role": ~ return "Leads the suitors"
- "met": ~ return in_hall
- "about": ~ return "He leads the suitors."
- "knows":
    {
    - guarded: ~ return "He takes you for a rival, and he has you watched."
    - struck and not gifts_hidden: ~ return "He thinks you came with the gold from the beach. He threw a stool at you."
    - struck: ~ return "To him, you’re a beggar. He threw a stool at you."
    }
}
~ return ""

// He has her name from Eumaeus, or from Penelope at dusk. Until then she is a maid.
=== function who_melantho(part)
{ part:
- "name":
    { told or dusk:
        ~ return "Melantho"
    }
    ~ return "A maid"
- "role":
    {
    - dusk: ~ return "A maid"
    - told: ~ return "Pours the wine"
    }
- "met": ~ return told or queen_down
- "about":
    {
    - told: ~ return "A maid in your house. Eumaeus says Melanthius hears whatever she hears."
    - saw_pourer: ~ return "A maid in your house. You saw her laughing with Melanthius."
    }
    ~ return "A maid in your house."
- "knows":
    {
    - gave == "name": ~ return "She heard you tell Penelope your name."
    - melantho_near() and nurse == "spoke": ~ return "She heard Eurycleia say your name."
    - queen_down: ~ return "To her, you’re an old beggar."
    }
}
~ return ""

=== function who_nurse(part)
{ part:
- "name": ~ return "Eurycleia"
- "role": ~ return "Your childhood nurse"
- "met": ~ return met_queen
- "about": ~ return "She nursed you when you were a baby."
- "knows":
    { nurse:
    - "held": ~ return "She has felt your scar, and she knows you. You frightened her into keeping quiet."
    - "hushed": ~ return "She has felt your scar, and she knows you. She promised to keep quiet."
    - "spoke": ~ return "She has felt your scar, and she knows you. She told Penelope."
    }
}
~ return ""

=== function who_argos(part)
{ part:
- "name": ~ return "Argos"
- "met": ~ return at_palace
- "about": ~ return "Your hound. He was a puppy when you left."
- "knows": ~ return "He knew you, and died."
}
~ return ""

=== function who_farmhand(part)
{ part:
- "name": ~ return "A farmhand"
- "title": ~ return "The farmhand"
- "met": ~ return not trial and (met_farmhand or word != "quiet")
- "about": ~ return "He helps Eumaeus, and tells the town everything he hears."
- "knows":
    { word:
    - "overheard": ~ return "He heard you say your name."
    - "stopped": ~ return "He heard you say your name. You paid him to keep quiet."
    - "spread": ~ return "He heard you say your name, and took it to town."
    }
}
~ return ""

// Only on the farm on trial. Ossa is Rumour's name in Homer, where she runs through
// the town with news (Od. 24). Nothing here says so. The girl is invented.
=== function who_ossa(part)
{ part:
- "name": ~ return "Ossa"
- "role": ~ return "Sells baskets"
- "met": ~ return trial and (watched or met_farmhand or wants_news)
- "about": ~ return "She walks from farm to farm with her baskets, and brings the town its news."
- "knows":
    {
    - story == "home": ~ return "You told her the king is home."
    - story == "caught": ~ return "She knows you made up the ship."
    - deal: ~ return "She knows you made up the ship, and she’s keeping it going."
    }
}
~ return ""

=== function who_herdsman(part)
{ part:
- "name": ~ return "A herdsman"
- "title": ~ return "The herdsman"
- "met": ~ return met_herdsman
- "about": ~ return "One of Eumaeus’s men."
}
~ return ""

=== function who_woman(part)
{ part:
- "name": ~ return "A woman at the well"
- "title": ~ return "The woman at the well"
- "met": ~ return met_woman
- "about": ~ return "She draws water by the road."
}
~ return ""

=== function who_goat_boy(part)
{ part:
- "name": ~ return "A goat boy"
- "title": ~ return "The goat boy"
- "met": ~ return met_boy
- "about": ~ return "He minds the last of the goats."
}
~ return ""

=== function who_weaver(part)
{ part:
- "name": ~ return "A weaver"
- "title": ~ return "The weaver"
- "met": ~ return met_weaver
- "about": ~ return "She works at her loom in the town."
}
~ return ""

=== function who_baker(part)
{ part:
- "name": ~ return "A baker"
- "title": ~ return "The baker"
- "met": ~ return met_baker
- "about": ~ return "She bakes in the square, under the old olive."
}
~ return ""

=== function who_lad(part)
{ part:
- "name": ~ return "A boy with goats"
- "title": ~ return "The boy with goats"
- "met": ~ return met_lad
- "about": ~ return "He minds Melanthius’s goats above the lane."
}
~ return ""

// These have a name over their heads, and no place in the journal.
=== function who_maid(part)
{ part == "name":
    { told:
        ~ return "The queen’s maid"
    }
    ~ return "A maid"
}
~ return ""

=== function named_only(part, name, role)
{ part:
- "name": ~ return name
- "role": ~ return role
}
~ return ""

=== function person(who, part)
{ who:
- "odysseus": ~ return who_odysseus(part)
- "penelope": ~ return who_penelope(part)
- "telemachus": ~ return who_telemachus(part)
- "athena": ~ return who_athena(part)
- "eumaeus": ~ return who_eumaeus(part)
- "suitors": ~ return who_suitors(part)
- "melanthius": ~ return who_melanthius(part)
- "medon": ~ return who_medon(part)
- "antinous": ~ return who_antinous(part)
// She pours the wine by day, and clears the cups at dusk.
- "pourer": ~ return who_melantho(part)
- "melantho": ~ return who_melantho(part)
- "nurse": ~ return who_nurse(part)
- "argos": ~ return who_argos(part)
- "farmhand": ~ return who_farmhand(part)
- "ossa": ~ return who_ossa(part)
- "herdsman": ~ return who_herdsman(part)
- "woman": ~ return who_woman(part)
- "goat_boy": ~ return who_goat_boy(part)
- "weaver": ~ return who_weaver(part)
- "baker": ~ return who_baker(part)
- "lad": ~ return who_lad(part)
- "maid": ~ return who_maid(part)
- "shepherd": ~ return named_only(part, "A shepherd", "")
- "servant": ~ return named_only(part, "A servant", "")
- "spearman": ~ return named_only(part, "A spearman", "Suitors’ man")
- "cook": ~ return named_only(part, "A kitchen servant", "")
- "phemius": ~ return named_only(part, "Phemius", "Palace bard")
- "eurymachus": ~ return named_only(part, "Eurymachus", "Suitor")
- "amphinomus": ~ return named_only(part, "Amphinomus", "Suitor")
}
~ return ""

// Who can be in the journal: first those the story turns on, in the order he
// hears of them, then those he passes.
=== function people(i)
{ i:
- 0: ~ return "penelope"
- 1: ~ return "telemachus"
- 2: ~ return "athena"
- 3: ~ return "eumaeus"
- 4: ~ return "suitors"
- 5: ~ return "melanthius"
- 6: ~ return "argos"
- 7: ~ return "medon"
- 8: ~ return "antinous"
- 9: ~ return "melantho"
- 10: ~ return "nurse"
- 11: ~ return "farmhand"
- 12: ~ return "herdsman"
- 13: ~ return "woman"
- 14: ~ return "goat_boy"
- 15: ~ return "weaver"
- 16: ~ return "baker"
- 17: ~ return "lad"
- 18: ~ return "ossa"
}
~ return ""

// The name over someone's head (issue #89): "Name / who that is to him". The
// second part is shown the first time.
=== function name_of(who)
~ temp role = person(who, "role")
{ role != "":
    ~ return person(who, "name") + " / " + role
}
~ return person(who, "name")

// Whose entry goes with the name on a line of talk. The farm has none.
=== function speaking(speaker)
{ speaker:
- "Odysseus": ~ return "odysseus"
- "Shepherd": ~ return "shepherd"
- "Athena": ~ return "athena"
- "Eumaeus": ~ return "eumaeus"
- "Farmhand": ~ return "farmhand"
- "Ossa": ~ return "ossa"
- "Spearman": ~ return "spearman"
- "Herdsman": ~ return "herdsman"
- "Telemachus": ~ return "telemachus"
- "Melanthius": ~ return "melanthius"
- "Antinous": ~ return "antinous"
- "Penelope": ~ return "penelope"
- "Eurycleia": ~ return "nurse"
}
~ return ""

// The few words beside a speaker's name in the box.
=== function role_of(speaker)
~ return person(speaking(speaker), "role")

// Whether he has set eyes on them in this journey, so the journal can show a face.
// It never shows him his son or his wife before he has seen them for himself.
=== function seen(who)
{ who:
- "penelope": ~ return queen_down or met_queen
- "telemachus": ~ return son_has_seen_him()
- "eumaeus": ~ return watched or welcomed
- "suitors": ~ return in_court
}
~ return true

// What the journal says under someone who has no face yet.
=== function not_seen(who)
{ seen(who):
    ~ return ""
}
{ who == "penelope" or who == "eumaeus":
    ~ return "Not seen since you left"
}
~ return "Not met yet"

// Whether the journal draws them in the hall, or out on the island.
=== function indoors(who)
{ who:
- "penelope": ~ return true
- "suitors": ~ return true
- "medon": ~ return true
- "antinous": ~ return true
- "melantho": ~ return true
- "nurse": ~ return true
}
~ return false

// Someone in the journal: "Name / who that is / what he makes of Odysseus now".
=== function journal_person(who)
{ not person(who, "met"):
    ~ return ""
}
~ temp name = person(who, "title")
{ name == "":
    ~ name = person(who, "name")
}
~ return name + " / " + person(who, "about") + " / " + person(who, "knows")

// Each book beside the poem, once he has lived through it.
// "Title / In the poem / What we changed / Your journey"
=== function journal_book(i)
{ i:
- 0:
    { climbed:
        ~ return "13 · The mist lifts / Athena hides Ithaca in mist so that Odysseus does not know his own land. She comes to him as a young shepherd, and he tells her he is a Cretan. They hide his gifts in the cave of the Nymphs. Then she makes him an old beggar and leaves for Sparta. / The mist lifts sooner here. You can climb in your own face, or leave the gifts behind. In Homer Athena sends him to Eumaeus first and tells him to trust no one. Here she leaves that to you. The fisherman’s hut is invented. / " + book_thirteen()
    }
- 1:
    { welcomed:
        ~ return "14 · The swineherd / Odysseus takes a rough path up through the woods. Four dogs rush him. He sits down and lets go of his stick, and Eumaeus drives them off. Eumaeus feeds him and speaks of the master he misses." + night_in_homer() + " / The choice of two ways, the woman at the well, the goat boy and the empty stool are invented. The daily boar for the suitors is Homer’s." + day_we_changed() + " / " + book_fourteen() + day_at_the_farm()
    }
- 2:
    { son != "" and son != "ashore" and not early:
        ~ return "15 · The ship before dawn / Athena finds Telemachus in Sparta and warns him that the suitors are waiting for him at sea. He sails home by night, lands far from the town, sends his ship on and walks up to the swineherd’s. / His ship comes into the same bay where you woke. In Homer nobody sees it pass. / " + book_fifteen()
    }
- 4:
    { met_goatherd:
        ~ return "17 · The spring / Telemachus tells Eumaeus to take the stranger to town. At the spring Melanthius insults them and kicks Odysseus, who holds back. Eumaeus prays to the Nymphs. Melanthius goes ahead to the hall. / The goatherd’s answer and what the gate makes of it are invented. / " + book_seventeen()
    }
- 5:
    { met_queen:
        ~ return "19 · The stranger by the fire / When the suitors have gone home, Penelope sends for the beggar and asks who he is. He says he is a Cretan who once sheltered Odysseus. She asks what her husband wore. He describes the clasp, and she weeps while he keeps his eyes still. Then she has the old nurse wash his feet." + scar_in_homer() + " / In Homer he never tells her his name that night. Her doubt and the maid who listens are invented, and so is keeping the clasp to yourself. In Homer she speaks of the bow later the same evening." + nurse_we_changed() + " / " + book_nineteen() + book_nurse()
    }
- 3:
    { ended != "" and not away:
        ~ return "16 · Father and son / The dogs run to Telemachus without barking, and Eumaeus kisses him like a lost son. Telemachus sends him to Penelope. Athena comes to the door, and only Odysseus and the dogs see her. She gives him back his own looks. Telemachus takes him for a god, and then they weep together. She makes him a beggar again before Eumaeus returns. / In Homer, Odysseus never lets his son go. Leaving for town alone is invented, and so is the warning you could give him. / " + book_sixteen()
    }
}
~ return ""

=== function scar_in_homer()
{ met_nurse:
    ~ return " Eurycleia knows him by the scar on his leg, and the basin spills. Athena turns Penelope’s mind away. He takes the nurse by the throat and makes her swear to keep quiet."
}
~ return ""

=== function nurse_we_changed()
{ met_nurse:
    ~ return " Whispering to the nurse and letting her speak are invented. In Homer she tells Penelope only after the suitors are dead, and Penelope doesn’t believe her then either."
}
~ return ""

=== function book_nurse()
{ nurse:
- "held": ~ return " You silenced the nurse by force, as in Homer."
- "hushed": ~ return " You asked the nurse to keep quiet, and she did."
- "spoke": ~ return " You let the nurse tell her, and she didn’t believe it."
}
~ return ""

=== function book_nineteen()
{
- gave == "name" and clasp == "told": ~ return "You told her your name, and described the clasp. She thinks you met her husband."
- gave == "name": ~ return "You told her your name, and she didn’t believe you."
- clasp == "told": ~ return "You told the Cretan tale and described the clasp, as in Homer."
}
~ return "You told the Cretan tale, as in Homer, but kept the clasp to yourself."

=== function book_seventeen()
{ bore:
- "answered": ~ return "You answered Melanthius, which Homer’s Odysseus does not." + argos_in_homer() + hall_in_homer()
- "endured": ~ return "You bore the kick, as in Homer." + argos_in_homer() + hall_in_homer()
}
~ return "The goatherd saw a lord, not a beggar. In Homer he never does." + argos_in_homer() + hall_in_homer()

=== function hall_in_homer()
{ guarded:
    ~ return " In the hall Antinous gave you a chair and had you watched, so Penelope couldn’t send for you. In Homer he throws a footstool at a beggar, and Penelope sends for the beggar that same evening." + gold_in_homer()
}
{ struck:
    { not slept:
        ~ return " In the hall Antinous threw a footstool at your shoulder, and you staggered. Homer’s Odysseus had slept at the farm, and stood like a rock. The empty place by the door, the jug of wine and what the household makes of a stranger are invented." + gold_in_homer()
    }
    ~ return " In the hall Antinous threw a footstool at your shoulder, and you stood like a rock, as in Homer. The jug of wine, the servants’ door and what the household makes of a stranger are invented." + gold_in_homer()
}
~ return ""

=== function gold_in_homer()
{ gifts_hidden:
    ~ return ""
}
~ return " So is the gold cup. In Homer no one ever finds the Phaeacians’ gifts."

=== function argos_in_homer()
{ at_palace:
    ~ return " At the stable doors Argos lifted his head and wagged his tail once, as in Homer, and died. The town between the wall and the doors is invented."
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

// The rest of Book 14 waits until he has slept, so that it gives nothing away.
=== function night_in_homer()
{ slept:
    ~ return " Odysseus tells him a long Cretan tale. Eumaeus believes all of it except that his master is alive. At night Odysseus hints that he is cold, with a story about a cloak at Troy. Eumaeus lends him one and goes out to sleep beside the pigs."
}
~ return ""

=== function day_we_changed()
{ slept:
    ~ return " So is the farmhand. In Homer, Eumaeus only sees the scar in Book 21, just before the fight."
}
~ return ""

=== function day_at_the_farm()
{ not slept:
    ~ return ""
}
{ claim:
- "known": ~ return " You trusted Eumaeus with the truth, long before Homer’s Odysseus does."
- "doubted": ~ return " You told Eumaeus your name, and he didn’t believe you."
}
{ tale:
    ~ return " You told him a Cretan tale and kept your secret, as in Homer."
}
~ return " You kept your secret, as in Homer."

=== function book_fifteen()
{ passed:
    ~ return "You met him on the road, and he took you for a stranger."
}
~ return "You waited for him at the farm, as in Homer."

=== function book_sixteen()
{
- early: ~ return "You went to town alone, before he knew you."
- ended == "missed": ~ return "You let him go, and he never knew you."
- disguised: ~ return "You showed him his father’s face, as in Homer."
}
~ return "He had seen your own face from the start. You told him whose it was."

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
VAR counted = false       // he has looked over what the Phaeacians left him
VAR gold_told = false     // Athena has said what the gold would give away
VAR gifts_hidden = false
VAR saw_cave = false
VAR advised = false       // Athena has offered to hide him
VAR hailed = ""           // "lord" or "beggar": what the herdsman took him for, at the fork
VAR disguised = false
VAR climbed = false       // he has left the beach
VAR athena_gone = false   // the game says so: she has gone for his son, once he is hidden or Eumaeus has let him in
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
VAR bore = ""             // endured, answered or knew: what Melanthius saw of him at the spring
VAR caught = false        // he came to town in his own face, and the suitors were told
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
VAR stood = ""            // answered or silent: what he did once the stool had hit him
VAR struck = false        // Antinous's stool
VAR word_sent = false     // the queen’s maid has told him that Penelope asks for him
VAR queen_heard = false   // Penelope has asked for him, from her window over the hall
VAR dared = false         // Irus has come to the door, and told him to get out of it
VAR irus = ""             // light or hard: how he hit Irus. Hard: Antinous has him watched
VAR rebuked = false       // Penelope has come down, and told the men how a guest is treated
VAR saw_altar = false     // what there is to come upon in the court
VAR saw_game = false
VAR saw_discus = false
VAR saw_beasts = false
VAR saw_quern = false
VAR saw_window = false
VAR saw_store = false
VAR by_passage = false    // he has been to the servants' door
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

// Ossa's farm (issue #171, experiment 033). Every new journey has "trial" set. Only
// a journey saved at the farmhand's farm, before 2027, goes on without it.
VAR trial = false
VAR noticed = 0           // what Ossa makes of him: 0 nothing, 3 a story worth taking to town
VAR sat_on = ""           // ground, stool or given: where he sat first. Given: Eumaeus led him to the stool
VAR story = ""            // cretan, landed or silent: what Ossa has to tell in town. lord: he has his own face. Later home, or caught: she knows he lied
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
VAR let_in = ""           // in, friend, son or followed: how he got past the gate of the town
VAR late = false          // Eumaeus has asked him to stay the night

-> opening

=== play ===
{ scene:
- "treasure": -> treasure ->
- "shepherd": -> shepherd ->
- "gifts": -> gifts ->
- "cave": -> cave ->
- "gold": -> gold ->
- "hail": -> hail ->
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
- "caught": -> suitors_know ->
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
- "listens": -> at_her_window ->
- "word": -> maid_word ->
- "irus": -> irus_comes ->
- "bout": -> bout ->
- "measure": -> measure ->
- "bout_soft": -> bout_soft ->
- "bout_won": -> bout_won ->
- "bout_hard": -> bout_hard ->
- "rebuke": -> rebuke ->
- "dusk": -> dusk_falls ->
- "queen": -> by_the_queen ->
- "nurse": -> by_the_nurse ->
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
// Nor does it say that they want his son dead (issue #165): he learns that on the
// island, so the ship under the headland is a question until someone answers it.
// Homer: all of it (Od. 1, 11 and 13, and the 108 are counted in Od. 16). Invented: telling it before he wakes.
=== function intro(i)
{ i:
- 0: ~ return "Twenty years away from home. Most think Odysseus is dead."
- 1: ~ return "108 men feast in his palace and court his wife, Penelope. His son Telemachus was a baby when he left."
- 2: ~ return "He wakes on a shore he doesn’t recognise."
}
~ return ""

// ───────────── Book 13 · the beach

// He wakes alone, and the treasure is the first thing on his mind (issue #178).
// Homer: he counts it, misses nothing, and doesn’t know where to put it, and only
// then does Athena come (Od. 13).
=== treasure ===
~ counted = true
Gold, bronze, cloaks. The sailors took nothing. # sight
But where do I hide it all, in a land I don’t know? # sight
->->

=== shepherd ===
The Phaeacians left me sleeping on this shore. Friend, what land is this? # speaker:Odysseus
You must come from very far away. Even in Troy they know the name of Ithaca. # speaker:Shepherd
Ithaca! I heard of it in Crete, before I fled … # speaker:Odysseus
// Before her line, not after it: the light, the sound and her true shape come together.
~ revealed = true
A Cretan now? You can’t resist a good lie. I hid Ithaca in mist, so you wouldn’t know it. Look again. # speaker:Athena # reveal
// Then nobody speaks. He has his island back, and time to look at it (issue #165).
->->

// When he comes near the gold, now that he knows the land. Nobody tells him what to
// do with it (issues #28 and #178). Homer: he knows the cave, and Athena tells him to
// hide the gifts there (Od. 13). Invented: that he thinks of it himself.
=== gold ===
~ gold_told = true
If anyone finds this gold, they’ll know someone landed. The Nymphs’ cave is close by. # sight # warning
->->

=== gifts ===
{ athena_gone:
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
// Since issue #165 she says only what the intro hasn’t: who is still his. Homer:
// Penelope holds out and weeps, Eumaeus is with the pigs, and his son has gone to
// ask for news of him (Od. 13 and 15). In Homer she also tells him what to do: go
// to Eumaeus first, and tell no one. Invented: that she doesn't, and that she
// offers the disguise and he can refuse it.
// Since issue #179 she waits on the beach while he goes about in his own face, so
// he can come back down for it until Eumaeus has let him in. Invented.
=== athena ===
~ temp again = advised
{
- not again:
    Penelope has refused every suitor. She still weeps for you. And Eumaeus still keeps your pigs, up the hill. # speaker:Athena
    ~ advised = true
    Someone will know you sooner or later. Shall I hide you? # speaker:Athena
- climbed:
    You came back down. Did someone look too long at that face? Shall I hide it? # speaker:Athena
- else:
    Have you thought again? Someone will know you sooner or later. Shall I hide you? # speaker:Athena
}
+ [Yes, make me an old beggar]
    ~ disguised = true
    { climbed:
        // Whoever saw his own face sees another man now.
        ~ met_woman = false
        ~ met_boy = false
        ~ met_herdsman = false
        ~ hailed = ""
        ~ saw_face = false
        ~ saw_town = false
    }
    Then not even your own son will know you. # aside:Athena
    // Homer: she keeps it from Eumaeus, so that the news can’t reach Penelope (Od. 16).
    // Invented: that she says so here. It is a warning, and never an order.
    Even those who love you could give you away. Joy is hard to hide. # aside:Athena # warning
    { again:
        Now I’ll go and bring him home. # aside:Athena
    - else:
        Your son has sailed away to look for news of you. I’ll bring him home. # aside:Athena
    }
+ [No, I’ll go as I am]
    { again:
        Then be careful who sees you. # aside:Athena # warning
    - else:
        Then be careful who sees you. I’ll wait here. # aside:Athena # warning
        Your son has sailed away to look for news of you. I’ll bring him home. # aside:Athena
    }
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

// He sets foot on the hill. If he is hidden, she leaves for good.
=== leave_beach ===
~ climbed = true
{
- advised and not gifts_hidden:
    // He has just thought of the gold. One warning at a time.
- advised:
    I could be at my own door by nightfall. Alone, and hungry. # sight # warning
- else:
    Then go. Eumaeus keeps your pigs, up there. I’ll wait here. # aside:Athena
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
{ disguised:
    That way is my house, and a hundred men. Back up the hill, Eumaeus has bread and a bed. # sight # warning
- else:
    That way is my house, and a hundred men. One of them will know this face. Athena could still hide it. # sight # warning
}
->->

// Eumaeus’s man waits at the fork with the day’s boar, so whoever takes the road
// sees what his face does (issue #165). Homer: a boar goes down to the suitors
// every day (Od. 14). That he meets it here is invented. He sees a stranger, never
// his king: “my lord” sounded as if he knew him.
=== hail ===
{ disguised:
    ~ hailed = "beggar"
    Mind the boar, old man! He’s for the suitors. # aside:Herdsman
- else:
    ~ hailed = "lord"
    You there! Another suitor, are you? This boar’s for your table. # aside:Herdsman
}
->->

// He says more only if he is asked.
=== herdsman ===
~ met_herdsman = true
He’s our fattest. They want another like him every day. # speaker:Herdsman
{ disguised:
    Go on up to Eumaeus. He’s never turned a hungry man away. # speaker:Herdsman
- else:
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

// ───────────── Book 14 · Ossa’s farm (issue #171, experiment 033)
// One rule: every friend who knows him makes him stronger, and makes the secret
// harder to keep. All of Ossa shows how it is going: she weaves while she has no
// interest, stops and turns to him, then leaves the basket and comes after him.
// No line says so.
//
// A man in his own face meets her too. She is too young to know the king, so she
// takes him for a rich stranger, and that is the only news she has of him.
//
// Homer (Od. 14): he sits down for the dogs and lets his staff fall, the skin of
// a wild goat to sit on, the wine in Eumaeus's own cup, that Eumaeus asks for
// news and believes none of it. Homer elsewhere: the scar (Od. 19 and 21), that
// Eumaeus was stolen from home as a child (Od. 15), and that Athena doesn't trust
// him to keep the secret (Od. 16). Invented: Ossa herself, the stool, telling
// Eumaeus this early, and all that his joy gives away.

// What Ossa calls him.
=== function grandfather()
{ disguised:
    ~ return "grandfather"
}
~ return "my lord"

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
Down! Get back! You knew what to do, {stranger()}. # aside:Eumaeus
->->

=== yard_through ===
~ met_dogs = true
~ called = true
~ noticed += 1
Back! Away with you! They could have torn you to pieces, {stranger()}! # aside:Eumaeus
Straight into them! I’d pay to see that again. # aside:Ossa
->->

=== yard_welcome ===
~ welcomed = true
{ not disguised:
    For a moment there, I nearly called you by his name. # aside:Eumaeus
}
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
{ disguised:
    You there, grandfather. I’m off to town soon, and I don’t like to go with nothing to tell. # aside:Ossa
- else:
    My lord! A lord, at a pig farm! Come and talk to me before I go to town. # aside:Ossa
}
->->

=== yard_news ===
~ met_farmhand = true
~ heard = true
{ not disguised:
    -> yard_lord ->
    ->->
}
I’ll go first. The suitors have a ship out by the headland. They mean to kill the prince on his way home. # speaker:Ossa
Now you. What have you got for me to take to town? # speaker:Ossa
+ [“I’m a Cretan, on my way home”]
    ~ story = "cretan"
    ~ noticed = MAX(0, noticed - 1)
    A Cretan! Every Cretan I’ve met was a good liar. They’ll like you. # speaker:Ossa
+ [“Your king has landed, on the north shore”]
    ~ story = "landed"
    The king? Then they’ll need that ship back. Oh, that’s good. That’s worth the walk. # speaker:Ossa
+ [Say nothing]
    ~ story = "silent"
    ~ noticed += 1
    Then I’ll make something up. I usually do. # speaker:Ossa
-
{ noticed < 3 and ossa_at == "yard":
    ~ ossa_at = "town"
}
->->

// She has never seen the king. To her he is one more rich man, so she takes him for
// a friend of the suitors, as the herdsman and the goat boy do.
=== yard_lord ===
~ story = "lord"
You’ll know about the ship, my lord. Your friends mean to kill the prince on his way home. # speaker:Ossa
+ [“They’re no friends of mine”]
    ~ noticed += 1
    Then whose friend are you? Oh, they’ll love this in town. A lord nobody knows! # speaker:Ossa
+ [Say nothing]
    I wouldn’t say, either. But I’ll have to tell them there’s a lord up here. # speaker:Ossa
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
    And off they went, Antinous’s men and their ship! They’re halfway to the north shore. # aside:Ossa
- "lord":
    The whole town wants to know about the lord at the pig farm. Antinous most of all. # aside:Ossa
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
        What was he called? You see, you had to think. There’s no sailor. There’s no king! # speaker:Ossa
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
    I’m still listening, {stranger()}. # speaker:Eumaeus
- sat_on == "stool":
    You sat on that stool as if you knew it. Who are you, {stranger()}? # speaker:Eumaeus
- else:
    You’ve been on the roads, {stranger()}. Have you heard anything of my master? Is there any hope? # speaker:Eumaeus
}
~ asked = true
+ [Show him my scar]
    -> yard_scar ->
+ {not hoped} [Tell him his king is coming home]
    ~ hoped = true
    He’s coming, friend. Before this moon is out. # speaker:Odysseus
    They all tell me that, and I give them all a cloak. He’s dead, {stranger()}. Eat. # speaker:Eumaeus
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
    Sit, my… {stranger()}. Not there. Here, take the stool. # aside:Eumaeus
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
    { disguised:
        I’m fine on the ground. A stool like that isn’t for beggars. # aside:Odysseus
    - else:
        I’m fine on the ground. That one is your master’s. # aside:Odysseus
    }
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
    Who’s he calling king? And why is {disguised:the old man|that lord} running? # aside:Ossa
- else:
    Yes. Go and stretch your legs, {stranger()}. I’ll… feed the pigs. # aside:Eumaeus
}
-> slip_over ->
->->

// He goes over to Ossa, who looks at him instead.
=== yard_joins ===
{ slip:
- "stool":
    What are you making? # speaker:Odysseus
    A basket. You’ve seen a basket before, {grandfather()}. What are you hiding? # speaker:Ossa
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
        You’re laughing, {grandfather()}. He isn’t. # speaker:Ossa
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
    He made it all up, and sent them all running! So who is he? Wait till they hear this! # aside:Ossa
    Oh, old man. They’ll come looking for you. # aside:Eumaeus
- claim == "known":
    {
    - deal:
        I said I’d keep the ship. I never said I’d keep this! # aside:Ossa
    - not disguised:
        A lord, and Eumaeus follows him about like a puppy! That’s worth more than baskets. # aside:Ossa
    - else:
        A beggar, and Eumaeus can’t do enough for him! That’s worth more than baskets. # aside:Ossa
    }
    What have I done? I only wanted you to be comfortable. # aside:Eumaeus
- not disguised:
    He’s no suitor. They never say thank you. Wait till they hear this! # aside:Ossa
    There she goes. By supper you’ll be a god. # aside:Eumaeus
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
+ {story != "caught" and claim != "known"} [“I’m {disguised:old and I’m tired|only a traveller}. That’s all there is”]
    ~ word = "stopped"
    ~ ossa_at = "back"
    ~ noticed = 1
    That’s no story at all. I may as well finish my basket. # speaker:Ossa
+ {story != "caught" and claim == "known"} [“He sees his king in every {disguised:beggar|stranger}. Leave him that”]
    ~ word = "stopped"
    ~ ossa_at = "back"
    ~ noticed = 1
    Poor old Eumaeus. All right. I heard nothing. That’s hard for me, you know. # speaker:Ossa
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
The light’s going. Stay the night, {stranger()}. There’s room by my fire. # aside:Eumaeus
->->

=== yard_night ===
{
- story == "" and disguised:
    ~ story = "silent"
- story == "":
    ~ story = "lord"
}
{ word == "overheard":
    ~ word = "spread"
}
{ claim == "known":
    Take my thick cloak. It’s no bed for a k… for a guest. # aside:Eumaeus
    He’s gone out to sleep beside the pigs. I can hear him singing. # sight
- else:
    Take my cloak, {stranger()}. He’d have wanted me to. # aside:Eumaeus
    He’s gone out to sleep beside the pigs. He said good night to the stool. # sight
}
~ slept = true
->->

// The next morning, down in the town. All of it is invented, and it turns on what
// Ossa brought there. A rumour makes them look at him, and never ends his journey.
// Only someone who knows his face does that (issue #179). src/climb/scenes/newtown.ts moves the men it speaks of.
=== function town_has()
{
// They look for the man she saw. He comes down with another face.
- not disguised: ~ return "lord"
- word == "spread" or story == "home" or story == "caught": ~ return "watched"
}
~ return story

// Eumaeus has been to the palace and back in the time that is skipped. What the
// farm comes to is settled here, for the town and the palace.
=== yard_road ===
{ son == "known":
    ~ ended = ending()
- else:
    ~ ended = "missed"
    ~ away = north
}
{ not disguised:
    // They talk about the lord she saw, and an old beggar comes down the road.
    ~ word = "quiet"
}
{
// He left a man with another face here (invented).
- not disguised and claim == "known":
    So that’s the face you’ll wear, my k… old man. The queen knows her boy’s safe. # aside:Eumaeus
- not disguised:
    The stranger’s gone, and I’ve told the queen her boy’s safe. Come, old man, whoever you are. # aside:Eumaeus
- claim == "known":
    I told the queen her boy’s safe, my k… old man. I told nobody anything else. # aside:Eumaeus
- else:
    I told the queen her boy’s safe. Now let’s see who’ll give you some bread, old man. # aside:Eumaeus
}
Gladly. Lend me a staff, friend. The road is steep, and I’m not young. # aside:Odysseus
->->

// They stop him only if Ossa has made them curious, and one answer gets him by.
// After a wrong one, whoever knows him can't stand and watch, and that has a price.
// With nobody who knows him, the man with the spear comes along.
=== yard_gate ===
~ at_town = true
{ town_has():
- "landed":
    ~ let_in = "in"
    They’ve all gone north to look for a king. Walk in, old man. Nobody’s counting. # aside:Gatekeeper
    Two spears against the wall, and no one holding them. # sight
    -> yard_let_in
- "cretan":
    ~ let_in = "in"
    It’s only the Cretan. Let him by. # aside:Spearman
    -> yard_let_in
- "lord":
    ~ let_in = "in"
    We’re looking for a tall man in good clothes. Not you, old man. Get in. # aside:Spearman
    He looks over my head, up the road, for me. # sight
    -> yard_let_in
- "watched":
    Stop. The basket girl says you’re no beggar. So who are you? # speaker:Spearman
    + [“The basket girl? She tells everyone something”]
        ~ let_in = "in"
        She does. She told my mother I was dead. Go on. But I’ve got my eye on you. # speaker:Spearman
        -> yard_let_in
    + [“I’m only a beggar”]
        That’s what she said you’d say. # speaker:Spearman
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
- let_in == "" and claim == "known" and not early:
    ~ let_in = "friend"
    { town_has() == "watched":
        He’s my… cousin! From Crete! # speaker:Eumaeus
    - else:
        He’s no pirate! He’s sick in boats! He told me so. # speaker:Eumaeus
    }
    All right, swineherd, all right. In, both of you. I’ll remember that face. # speaker:Spearman
- let_in == "":
    ~ let_in = "followed"
    Then I’ll walk behind you, and see where you go. # speaker:Spearman
    { early:
        There’s nobody here to speak up for me. # sight
    - else:
        Eumaeus looks at his feet. Why would he speak up for me? He doesn’t know who I am. # sight
    }
- son == "known" and (town_has() == "landed" or town_has() == "cretan" or town_has() == "lord"):
    My son is standing by the road. He’s trying so hard not to look at me. # sight
- son == "known":
    My son is standing by the road. He heard all of it, and his hands are shaking. # sight
}
->->

// She may still be up at the farm, if he came down without waiting for the night.
=== function ossa_in_town()
~ return slept or ossa_at == "town" or ossa_at == "leaving"

=== yard_square ===
~ met_baker = true
{ town_has():
- "watched":
    { ossa_in_town():
        Look at him. He walks as if he owned the street. # aside:Ossa
    }
    I look at my feet the rest of the way. # sight
- "lord":
    He was taller than you, grandfather. And a lot cleaner. # aside:Ossa
    She looks straight at me, and tells me all about myself. # sight
- "landed":
    {
    - ossa_in_town() and deal:
        Not a ship in sight, they say. So I’ve told them to try further along. # aside:Ossa
    - ossa_in_town():
        It’s forty ships this morning. It grows while I’m asleep. # aside:Ossa
    }
    { bore == "answered":
        She sees me coming, and puts a cloth over her loaves. # sight
    - else:
        Quietest morning in years. Here, it’s still warm. # aside:Baker
    }
- "cretan":
    { bore == "answered":
        The Cretan? They say you’ve got a tongue. No bread for that here. # aside:Baker
    - else:
        You’re the Cretan! I kept you a loaf. Tell me a lie while you eat it. # aside:Baker
    }
- else:
    { bore == "answered":
        She sees a pirate coming, and puts a cloth over her loaves. # sight
    - else:
        Take it and go. And tell your pirates we’re poor. # aside:Baker
    }
    { ossa_in_town():
        You should have given me something better, grandfather. # aside:Ossa
    }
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
- let_in == "followed":
    The man with the spear is still behind me. When I stop, he stops. # sight
- town_has() == "landed":
    There ought to be men on this road. There’s nobody, all the way up. # sight
- town_has() == "cretan":
    Nobody follows me. Nobody even looks twice. # sight
- town_has() == "lord":
    The whole town is looking for me, and nobody follows me. # sight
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

// The morning after the night at Ossa’s farm. Homer (Od. 16): "Don't get up, stranger",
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
    {
    - story == "home" and disguised:
        The basket girl says my father’s back, and dressed as a beggar. And here’s a beggar. # speaker:Telemachus
    - story == "home":
        The basket girl says my father’s back, and sitting by Eumaeus’s fire. And here you are. # speaker:Telemachus
    - town_has() == "lord":
        The basket girl says there’s a lord up here. I thought one of the suitors had come for me. # speaker:Telemachus
    - town_has() == "watched":
        The basket girl says you’re a lord, dressed as a beggar. # speaker:Telemachus
    - town_has() == "cretan":
        The basket girl says you’re a Cretan. They mostly are, the ones who bring us news of my father. # speaker:Telemachus
    - else:
        The basket girl says you jumped off a pirate ship. # speaker:Telemachus
    }
    + [“What would you do, if your father came home?”]
        Stand next to him. I’ve never had anyone to stand next to. # speaker:Telemachus
        They laugh at my mother, and I go outside and hit the wall. # speaker:Telemachus
        ->->
    + [“I’m nobody”]
        Then you’re the first who hasn’t wanted something from us. # speaker:Telemachus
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
    No one, my boy. Look after our guest. He’s had a long road. # speaker:Eumaeus
}
->->

=== yard_told ===
This {stranger()}? Don’t, Eumaeus. Not you as well. # speaker:Telemachus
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
// What Ossa saw reaches the suitors. If she saw a lord, it isn't about this beggar.
{ word == "spread" and trial and not disguised and claim == "known":
    ~ return "household"
}
{ word == "spread" and not (trial and not disguised):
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
+ [{disguised:Give me back my own face|I’ll tell him}]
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
    { not disguised:
        I’ll need a beggar’s face to follow him. # sight
        ~ aged = true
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
{
- not beggar():
    That’s the road to town. Eumaeus nearly knew this face. Someone down there will. # sight # warning
- son == "" or son == "ashore":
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
// hall (Od. 17.1-260). Invented: that the player can answer him, and what the
// town makes of it.
// A man who went alone has no Eumaeus here, so nobody talks to him or for him.
// Invented: Melanthius turning the same insults on the beggar. Inference: that
// Odysseus thinks the prayer himself, as he prays to the Nymphs in Od. 13.
=== function beggar()
~ return aged or disguised

=== setout ===
~ set_out = true
{ trial and not early:
    -> yard_road ->
    ->->
}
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
    My own goatherd, Melanthius. He looks at my face, and he doesn’t look away. # sight
    ~ bore = "knew"
    Not a word. He leaves his goats and runs for the town. He knows who I am. # sight # warning # cue:runs
}
->->

// Going to town in his own face ends here (issue #179, Petros, 31 December). The
// goatherd has told them, and they are waiting for him, or come after him if he
// turns back. Homer: the mist is there so that nobody knows him before the suitors
// have paid, and he says that without her warning he would have died in his halls
// like Agamemnon (Od. 13). Inference: that they would kill him if they knew.
// Invented: Melanthius knowing him, and the men on the road.
=== suitors_know ===
~ caught = true
That’s him. Twenty years older, but I kept his goats. I’d know that face anywhere. # speaker:Melanthius
Odysseus himself, and all alone. If you had hidden your face, we’d never have known you. # speaker:Antinous
Agamemnon came home from Troy in his own face too. They killed him at his welcome feast. # sight # cue:dark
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
// Ossa has told them that he jumped off a pirate ship.
{ bore == "answered" or word == "spread" or story == "silent":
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
They’re Melanthius’s goats, the two of them. He wants them fat for the feast, so I take them where the grass is. # aside:Goat boy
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
He lifts his head. Whatever face Athena gave me, he knows me. # sight # cue:lift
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
// that he goes down, and the empty place on this day.
// Nothing here says what the house has heard. The people show it.
//
// The Phaeacians’ gold (issue #28). Left on the beach, it reached the hall before
// him, so the house expects a stranger however quiet he was on the road. All of it
// is invented: Homer’s Odysseus hides the gifts and they are never found.

=== function known_on_the_road()
~ return bore == "answered" or word == "spread" or let_in == "friend" or let_in == "followed"

=== function talked_of()
~ return known_on_the_road() or not gifts_hidden

=== function trusted()
~ return ended == "household"

=== court ===
~ in_court = true
// There is no turning back to the farm from here. If he never slept there, his
// son is still at sea.
{ early and ended == "":
    // Or he went north to look for his father, before his father came down here.
    ~ away = son == "" or north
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
    No one here knows me. So no one will tell me who can be trusted. # sight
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
I could throw it past that mark with my eyes shut. An old beggar couldn’t. # sight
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
There’s a lamp behind the screen up there. Those were our rooms, and they’re hers now. # sight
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
    Not this way, grandfather, it’s all hot pots in here. Go in by the front. No one will stop you. # aside:Kitchen servant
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
Grandfather, would you? Melanthius has shouted for this twice, and my pot will burn. # aside:Servant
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
    Wine at last! Put it down, old man, and get out of my light. # aside:Melanthius
    He takes the jug to the tables. He has forgotten whose hip he kicked. # sight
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
    Dumb as well as dirty. # speaker:Melanthius
-
->->

=== hall ===
~ in_hall = true
{ came == "door":
    The hall. My grandfather’s beams, my father’s tables, and strangers eating at them. # sight
    Phemius sings of the Achaeans’ homecoming, and of the storms that scattered them. No one turns round. # sight
- else:
    The hall. My grandfather’s beams, my father’s tables, and every man at them has turned to look at me. # sight
    Look what’s crawled in! Throw it a bone, and see if it can catch. # aside:Eurymachus
    Leave him be, Eurymachus. The man is hungry. # aside:Amphinomus
    They laugh, all but that one. Then Phemius takes up his song of the Achaeans’ homecoming, and they forget me. # sight
}
{
- north:
    The place by the door is empty. My son is in the north, looking for me. # sight
    Twenty ships, and my men can’t find one. When they’re back, someone will pay for it. # aside:Antinous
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
    // What it cost him to speak up at the gate of the town (invented).
    { let_in == "son":
        So the prince lays hands on my men now, for a beggar. I’d like to see that beggar. # aside:Antinous
    }
}
->->

=== prince ===
~ met_prince = true
{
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

// ───────────── Books 17 and 18 · The stool, the fight and the queen (issues #181 to #183)
// Homer: Antinous throws the stool and the beggar stands like a rock. He shakes his
// head and says nothing, and later he calls down a beggar's curse. The others tell
// Antinous that a stranger may be a god. Penelope hears it from her room, hopes
// Apollo strikes Antinous, and sends for the stranger, who will come at dusk (Od. 17).
// The beggar Irus wants him out of his own doorway. Antinous makes a fight of it, and
// the winner gets the meat. Odysseus could kill him, and hits him lightly so that
// nobody looks at him twice. Later Penelope comes down and shames them (Od. 18).
// Inference: that the blow drives back a man who hasn't slept.
// Invented: the men stepping away from him, the laughter, answering at once, being
// followed for it, hitting Irus too softly or too hard, and what each brings. So are
// the screen, the stair, and that she says it to the whole hall.
// Petros, 1 January: she listens from above, comes down once, and he goes to her.

=== footstool ===
{
- not gifts_hidden:
    Foreign gold on the beach, and now a foreigner in rags. I think they came on the same ship. # speaker:Antinous
- vouched:
    Look at those rags! Did the swineherd find you in with his pigs? Get away from my table. # speaker:Antinous
- else:
    Look at those rags! The dogs here sleep on better. Get away from my table. # speaker:Antinous
}
~ struck = true
{ slept:
    His footstool flies across the hall, and hits my shoulder. It drives me back, but I don’t fall. # sight # cue:stool
- else:
    His footstool flies across the hall, and I go down. A night’s sleep would have held me up. # sight # cue:stool
}
Well, old man? Have you nothing to say? # speaker:Antinous
+ [Answer him]
    ~ stood = "answered"
    If beggars have gods, Antinous, you’ll be dead before your wedding day. # speaker:Odysseus
    The laughing stops. # sight # cue:hush
    No beggar talks like that. Keep an eye on him. # aside:Antinous
    One of his men puts down his cup. Where I go now, he goes. # sight
+ [Say nothing]
    ~ stood = "silent"
    { away:
        I shake my head, and say nothing. There’s no son of mine here to see it. # sight
    - else:
        I shake my head, and say nothing. Telemachus has seen it all, and he won’t look at me. # sight
    }
    { came == "door":
        If a god is walking in a stranger’s shape, Antinous, you have done a bad thing. # aside:Suitor
    - else:
        If a god is walking in a stranger’s shape, Antinous, you have done a bad thing. # aside:Amphinomus
    }
    They go back to their wine. To them I’m a beggar, and nothing more. # sight
-
->->

// Antinous has set a man on him, for how he speaks or for how he hits.
=== function shadowed()
~ return stood == "answered" or irus == "hard"

// She asks for him. He never asks for her.
=== at_her_window ===
~ queen_heard = true
Above the hall, behind the screen, someone has come to the window. She has heard it all. # sight
I hope a god strikes Antinous, as he struck that man. Go down, and ask the stranger to come to me. # aside:Penelope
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

// Nobody is asked for this. The maid comes to him (issue #90).
=== maid_word ===
~ word_sent = true
Some of us still pray for our king, old man. My queen wants to see you, when the men have gone. # aside:Maid
Tell her I’ll come at dusk, when they can’t see me go to her. # aside:Odysseus
->->

=== irus_comes ===
~ dared = true
Who’s that eating my bread? I’m the beggar at this door. Get out, or I’ll drag you out by the foot. # aside:Irus
->->

=== bout ===
This door is mine, old man. Put up your fists, or crawl away. # speaker:Irus
A fight, at our own door! The winner gets the best of the meat, and no other beggar eats here again. # speaker:Antinous
->->

=== measure ===
One blow could kill him. Then they’d know I’m no beggar. Hard enough to drop him, and no harder. # sight # warning
->->

=== bout_soft ===
Is that all you’ve got, old man? # aside:Irus
->->

=== bout_won ===
~ irus = "light"
The old man wins! Give him the best of the meat. # aside:Antinous
He’ll live. They saw one beggar beat another, and nothing more. # sight
->->

=== bout_hard ===
~ irus = "hard"
No beggar hits like that. Watch him. # aside:Antinous
Too hard. Now they’re all looking at me. # sight
->->

// The one time she comes down by day.
=== rebuke ===
Penelope is on the stair, and every man in the hall gets to his feet. # sight # cue:down
Twenty years. She’s ten steps away, and I can’t go to her. # sight
A guest came to my door hungry, and one of you threw a stool at him. Not in my house. # aside:Penelope
~ rebuked = true
No one answers her. No one sits down until she has gone. # sight # cue:up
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
{ shadowed():
    One of Antinous’s men hasn’t gone with them. He sits by the door, and he watches me. # sight
}
Still here, old man? Get out, before someone throws a torch at you too. # aside:Melantho
I heard that, Melantho. He’s my guest. Clear the cups, and hold your tongue. # aside:Penelope # cue:comes
{ rebuked:
    She’s coming down again, and this time it’s to me. # sight
- else:
    Penelope. Twenty years, and I’d still know her step in the dark. # sight
}
~ queen_down = true
Come and sit by the fire, stranger. I want to ask you something. # aside:Penelope
->->

=== by_the_queen ===
{ irus == "":
    A man threw a stool at you in my house today. I heard it fall, and I was ashamed. # speaker:Penelope
- else:
    They threw a stool at you in my house today, and then they made you fight for your supper. I’m ashamed. # speaker:Penelope
}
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
{
- north:
    My son has gone north to look for his father. The suitors’ men are up there too, and I can only wait. # speaker:Penelope
    I sent him there. A girl with baskets carried it for me. # sight
- away:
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
- else:
    {
    - shadowed() and gave == "name":
        By the door, Antinous’s man lifts his head. He thinks I lied. He’d believe the nurse. # sight # warning
    - shadowed():
        By the door, Antinous’s man lifts his head. If she says it out loud, he’ll hear it. # sight # warning
    }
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
    - else:
        { shadowed():
            By the door, Antinous’s man gets up, and goes out into the dark. # sight # cue:tells
        }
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
- "hail": ~ return "The boar at the fork"
- "athena": ~ return "Athena’s offer"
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
- "caught": ~ return "The suitors know"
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
- "listens": ~ return "Penelope at her window"
- "word": ~ return "Word from Penelope"
- "irus": ~ return "The fight with Irus"
- "rebuke": ~ return "Penelope on the stair"
- "dusk": ~ return "Penelope comes to you"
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
- "irus light": ~ return "Hit him just hard enough"
- "irus hard": ~ return "Hit him with all you have"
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
- "irus light": ~ return "You drop him, and they laugh"
- "irus hard": ~ return "You hit too hard, and they stop"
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
- "melanthius quiet": ~ return "He knows you in your own face, and he runs to tell the suitors."
- "melanthius answer": ~ return "He knows you in your own face, and he runs to tell the suitors."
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
You wake beside a chest of gold cups and folded cloaks, and a bronze tripod. Mist on every side.
{ not counted:
    -> treasure ->
}
A young shepherd comes out of the mist.
+ [Go to the shepherd]
    -> shepherd -> beach
+ [Look for a way up]
    -> lost_in_mist -> the_shore

=== beach ===
{ not gold_told:
    -> gold ->
}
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
{ hailed == "":
    -> hail ->
}
+ {not saw_face} [Turn off to the spring]
    -> spring -> road
+ {not met_woman} [{deed("well", "stop")}]
    -> well -> road
+ {not met_herdsman} [Speak to the man with the boar]
    -> herdsman -> road
+ {not saw_town} [Look along the road to town]
    -> town_road -> road
+ {not disguised} [Go back down to Athena]
    -> athena -> road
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
{ not beggar():
    -> go_alone -> melanthius -> suitors_know -> caught_out
}
-> go_alone -> melanthius -> town_edge -> weaver -> baker -> upper -> argos -> court -> hall -> bread -> footstool -> at_her_window -> maid_word -> irus_comes -> bout -> the_blow -> rebuke -> dusk_falls -> by_the_queen -> by_the_nurse ->
{town_card()}
-> END

=== the_blow ===
-> measure ->
+ [{deed("irus", "light")}]
    -> bout_won ->
+ [{deed("irus", "hard")}]
    -> bout_hard ->
+ [Hit him as a tired old man would]
    -> bout_soft -> the_blow
-
->->

=== caught_out ===
{caught_card()}
{what_next()}
+ [Go back to the fork]
    ~ caught = false
    ~ early = false
    ~ set_out = false
    ~ met_goatherd = false
    ~ bore = ""
    { welcomed:
        -> yard
    }
    -> road

=== the_end ===
{ending_card()}
-> END

// The card after the hall: "Title / what comes next".
=== function town_card()
{ met_queen:
    ~ return evening_card()
}
{ stood == "answered":
    ~ return "The queen’s word / You answered Antinous, and now one of his men watches you. " + at_dusk()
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
- shadowed() and nurse == "spoke":
    ~ out = out + "Antinous’s man heard your name. By morning the suitors will have heard it too. "
- clasp == "told":
    ~ out = out + "Penelope has told you about the bow. "
}
~ return out

=== function son_at_sea()
{
- north:
    ~ return "Your son is in the north, looking for you."
- away:
    ~ return "Your son is still at sea."
}
~ return ""

// The card when the suitors know him: who gave him away, and what came of it.
=== function caught_card()
~ return "The suitors know you’re home / Melanthius knew your face at the spring, and ran to tell them. They killed you before you reached your own door."

=== function at_dusk()
{
- north:
    ~ return "Penelope will see the beggar at dusk. Your son is in the north, looking for you. The night and the bow come next."
- away:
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
- "irus": ~ return "Face " + person("irus", "name")
- "strike": ~ return "Hold to draw back. Let go to strike."
- "strike_longer": ~ return "Hold a little longer this time."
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
- "fork": ~ return "At the fork, before you went to town"
- "irus": ~ return "Before you fought Irus"
- "dusk": ~ return "Waiting for Penelope"
}
~ return ""

// Under the last card: "Heading / words".
=== function what_next()
{
- caught and not welcomed: ~ return "You can go back. / Athena is still on the beach, and she can hide your face."
- caught and (son == "" or son == "ashore"): ~ return "You can go back. / Eumaeus has a place for you by his fire, and your son is on his way home."
- caught: ~ return "You can go back. / Your son is at the farm, and he doesn’t know who you are."
- not at_palace: ~ return "Morning. / The road to town is open."
}
~ return "To be continued. / The morning and the bow aren’t built on the hill yet. " + older_game()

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
- bore == "knew": ~ return "Melanthius knows me, and he has run to tell the suitors."
- met_nurse and nurse == "spoke" and gave == "name": ~ return "Two of us have told her now. What would make her believe it?"
- met_nurse and nurse == "spoke": ~ return "Eurycleia told her, and she doesn’t believe it. She thinks I’m a Cretan, because I said so."
- met_nurse and nurse == "held": ~ return "Eurycleia knows me. I wish I had only asked her."
- met_nurse: ~ return "Eurycleia knows me. That makes one more person I can trust."
- met_queen and gave == "name": ~ return "I told her, and she has heard it before. What would make her believe me?"
- met_queen and clasp == "told": ~ return "She cried for me, and I let her. How long can I keep this up?"
- met_queen: ~ return "She asked me for one true thing, and I kept it."
- dusk: ~ return "She’s here. How close to the truth can I come?"
- rebuked: ~ return "She told them how to treat a guest, in front of all of them. I’ll go to her at dusk."
- irus == "hard": ~ return "I hit him too hard. Antinous won’t take his eyes off me now."
- irus == "light": ~ return "They fed me for it. Let them go on thinking I’m a beggar."
- dared: ~ return "One more beggar, and he wants my own doorway."
- word_sent: ~ return "One of them is still mine, and Penelope has asked for me. I’ll go at dusk."
- queen_heard: ~ return "She’s up there, behind the screen. She heard them laugh at me."
- struck: ~ return "Who in this hall was sorry to see that?"
- fed: ~ return "Antinous is the only one who hasn’t given. I want to look him in the face."
- in_court: ~ return "Who in this house is still mine?"
- early and ended == "": ~ return "No one knows I’m coming. No one is there to help me, either."
- ended == "missed" and north: ~ return "My son is in the north, looking for me. I sent him there."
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
- "treasure": ~ return "You woke alone on a shore you didn’t know, beside the Phaeacians’ gifts. Nothing was missing."
- "shepherd": ~ return "A young shepherd told you that the shore was Ithaca. You told him you were a Cretan, and he turned out to be Athena."
- "cave": ~ return "You stood in the cave where you once burned offerings to the Nymphs."
- "gifts":
    { gifts_hidden:
        ~ return "You carried the Phaeacians’ gifts into the cave. Athena shut it with a stone."
    }
    ~ return ""
- "athena":
    { disguised:
        ~ return "Athena told you that Penelope has refused every suitor. You let her hide you, and she made you an old beggar. Then she went to bring your son home."
    }
    ~ return "Athena told you that Penelope has refused every suitor. She offered to hide you, and you kept your own face. Then she went to bring your son home."
- "hail":
    { hailed == "lord":
        ~ return "One of Eumaeus’s men was driving a boar to the suitors, and took you for one of them."
    }
    ~ return "One of Eumaeus’s men was driving a boar to the suitors."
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
- "herdsman": ~ return "The herdsman told you that the suitors want the fattest boar every day."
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
    - "lord": ~ return "Ossa, who sells baskets, took you for a friend of the suitors, and told you about their ship."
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
    - "followed": ~ return "They stopped you at the gate of the town, and a man with a spear walked in behind you."
    }
    ~ return "You came in through the gate of the town."
- "yard_square": ~ return "In the town, you saw what Ossa had made of you."
- "yard_above": ~ return journal_line("upper")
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
    ~ return "At the spring Melanthius knew your face. He said nothing, and ran for the town."
- "caught": ~ return "Melanthius told the suitors who you were, and they were waiting for you."
- "town_edge": ~ return "You came to the wall of the town."
- "weaver":
    { not gifts_hidden:
        ~ return "A weaver was talking about foreign gold found on the beach. It was yours."
    }
    { bore == "answered" or word == "spread" or story == "silent":
        ~ return "A weaver shut her shutter as you came up the lane."
    }
    ~ return "A weaver warned you about the worn step."
- "baker":
    { bore == "answered":
        ~ return "A baker covered her loaves when she saw you."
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
    ~ return "Your son didn’t know you. He sent you to beg at the tables."
- "bread":
    ~ return "You begged for bread round the tables. Only Antinous gave you nothing." + gold_cup()
- "footstool":
    { stood == "answered":
        ~ return "Antinous threw a footstool at you." + how_he_stood() + " You cursed him for it, and he set a man to watch you."
    }
    ~ return "Antinous threw a footstool at you." + how_he_stood() + " You said nothing."
- "listens": ~ return "Penelope heard it from her window, and asked for the stranger."
- "word": ~ return "A maid brought you word that Penelope wants to see you at dusk."
- "irus": ~ return "Irus, the beggar at your door, told you to get out of it."
- "bout_won": ~ return "You fought Irus at your own door, and hit him just hard enough. The men laughed, and fed you."
- "bout_hard": ~ return "You fought Irus at your own door, and hit him too hard. The laughing stopped, and Antinous told his men to watch you."
- "rebuke": ~ return "Penelope came down, and told the men that no one throws a stool at a guest in her house."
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
{
- north:
    ~ return " Your son’s place was empty. He is in the north, looking for you."
- away:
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
    ~ return " It drove you back, and the whole hall laughed."
}
~ return " You went down, and the whole hall laughed."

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
    - rebuked: ~ return "She spoke up for the beggar in front of the whole hall. She doesn’t know it’s you."
    - queen_heard or word_sent: ~ return "She has asked to see the beggar from the hall. She doesn’t know it’s you."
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
- "about":
    { bore == "knew":
        ~ return "Your goatherd. He belongs to the suitors now."
    }
    ~ return "A goatherd. You met him at the spring."
- "knows":
    {
    - jug == "given": ~ return "He kicked you. When you brought him wine, he didn’t know you."
    - bore == "knew": ~ return "He knows your face, and he told the suitors."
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
- "met": ~ return in_hall or caught
- "about": ~ return "He leads the suitors."
- "knows":
    {
    - caught: ~ return "He knows that you’re Odysseus."
    - shadowed(): ~ return "He isn’t sure you’re a beggar. He has you watched."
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

// Ossa is Rumour's name in Homer, where she runs through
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
    - story == "lord": ~ return "To her, you’re a rich stranger."
    - story == "caught": ~ return "She knows you made up the ship."
    - deal: ~ return "She knows you made up the ship, and she’s keeping it going."
    }
}
~ return ""

=== function who_herdsman(part)
{ part:
- "name": ~ return "A herdsman"
- "title": ~ return "The herdsman"
- "met": ~ return hailed != ""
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

=== function who_irus(part)
{ part:
- "name": ~ return "Irus"
- "role": ~ return "Beggar"
- "met": ~ return dared
- "about": ~ return "The beggar at your door. He eats with the suitors, and carries their messages."
- "knows":
    { irus:
    - "light": ~ return "You knocked him down, and he thinks you were lucky."
    - "hard": ~ return "You knocked him down. He won’t come near you again."
    }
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
- "irus": ~ return who_irus(part)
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
- 19: ~ return "irus"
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
- "Irus": ~ return "irus"
}
~ return ""

// The few words beside a speaker's name in the box.
=== function role_of(speaker)
~ return person(speaking(speaker), "role")

// Whether he has set eyes on them in this journey, so the journal can show a face.
// It never shows him his son or his wife before he has seen them for himself.
=== function seen(who)
{ who:
- "penelope": ~ return rebuked or queen_down or met_queen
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
- "irus": ~ return true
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
        ~ return "13 · The mist lifts / Athena hides Ithaca in mist so that Odysseus does not know his own land. He counts the treasure and worries where to hide it. She comes to him as a young shepherd, and he tells her he is a Cretan. They hide his gifts in the cave of the Nymphs. Then she makes him an old beggar and leaves for Sparta. / The mist lifts sooner here. You can climb in your own face, or leave the gifts behind. In Homer Athena sends him to Eumaeus first and tells him to trust no one. Here she leaves that to you. Here he thinks of the cave himself, and she hides it because he brings it there. The fisherman’s hut is invented, and so is the herdsman at the fork. / " + book_thirteen()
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
    { ended != "" and (north or not away):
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
~ return "You came in your own face, and Melanthius knew it. In Homer Athena hides him, and he says that without her he would have died in his own house, as Agamemnon did."

=== function hall_in_homer()
{ struck:
    ~ return " " + stool_in_homer() + irus_in_homer() + " The jug of wine and what the household makes of a stranger are invented." + gold_in_homer()
}
~ return ""

=== function stool_in_homer()
~ temp held = "In the hall Antinous threw a footstool at your shoulder, and it drove you back. In Homer he stands like a rock."
{ not slept:
    ~ held = "In the hall Antinous threw a footstool at your shoulder, and you went down. Homer’s Odysseus had slept at the farm, and stood like a rock."
}
{ stood == "answered":
    ~ return held + " The curse you gave him is Homer’s, and being watched for it is invented."
}
~ return held + " You said nothing, as he does."

=== function irus_in_homer()
{ irus:
- "light": ~ return " You held back your blow against Irus, as in Homer." + queen_in_homer()
- "hard": ~ return " You hit Irus with all you had. Homer’s Odysseus thinks of it, and holds back." + queen_in_homer()
}
~ return ""

=== function queen_in_homer()
{ rebuked:
    ~ return " Penelope comes down to the men in Book 18 too, and tells them that a guest must not be hurt in her house."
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
{ trial and called:
    ~ return "You walked on when the dogs ran at you, and Eumaeus had to drag them off."
}
{ trial:
    ~ return "You sat down when the dogs ran at you, as in Homer."
}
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
{ slept and trial:
    ~ return " So is the girl with the baskets, but Rumour runs through Homer’s town too, and her name there is Ossa. In Homer, Eumaeus only sees the scar in Book 21, just before the fight."
}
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
- trial and not shown: ~ return "Eumaeus told him who you were, before you could."
- disguised: ~ return "You showed him his father’s face, as in Homer."
}
~ return "He had seen your own face from the start. You told him whose it was."

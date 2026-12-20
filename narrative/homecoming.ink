// ITHACA · Books 13–16 · The homecoming, as the game and the standalone story share it.
// This file is the only place the words of the beach (and, as each step lands,
// the farm and Telemachus) are written. The 3D game reads it through
// src/story/script.ts. narrative/Ithaca.ink includes it.
//
// Rules for this file
//  - Scenes are tunnels (=== scene_x ===, ending ->->). The game starts at
//    "scene" with the variable "stage" set. The standalone story calls the
//    same tunnels with -> scene_x ->.
//  - A spoken line starts with {who("Name")}. In the game that prints nothing
//    and the tag # speaker:Name carries it. In the standalone it prints
//    "Name · ". A thought uses {thinks()} and # thought:Name.
//  - Keep the # id: tags. Editorial notes refer to them.
//  - The farm rules (options, results, the farmhand's rumour) are functions
//    below. They change the variables and return the words. The game calls
//    them with EvaluateFunction and copies the variables back.
//  - The game copies its state into the variables below before every run and
//    reads them back. It never keeps an Ink cursor, so saves cannot go stale.

VAR in_game = false
VAR stage = ""
VAR guise = ""            // "", "bare", "masked" or "late"
VAR called = false        // the player called for help at the dogs
VAR welcomeAs = ""        // "", "pending", "bare" or "masked": who sat down to bread
VAR suppliedArrival = false
VAR giftsHidden = false

// Book 14 · what the farm remembers. These are the hidden variables. Nothing
// here is ever shown to the player as a number, a bar or a message.
VAR turn = 0              // actions spent so far (three before nightfall)
VAR foundWell = false
VAR privateClaim = false  // Odysseus gave his name at the well
VAR rushed = false
VAR metAthena = false
VAR rope = false
VAR helped = false
VAR observed = false
VAR asked = false
VAR weaving = false
VAR pressed = false
VAR heard = false
VAR tale = false
VAR claim = "none"        // none, doubted or known
VAR suspicion = 0
VAR word = "quiet"        // quiet, overheard, stopped or spread
VAR helpedSon = false
VAR waiting = false
VAR met = false
VAR result = ""
VAR earlyRoad = false     // the player took the road before the reunion

=== function who(name)
{ in_game:
    ~ return ""
}
~ return name + " · "

=== function thinks()
{ in_game:
    ~ return ""
}
~ return "Odysseus thinks · "

// What the journal records when the player climbs before the beach is done.
=== function climb_note()
{ giftsHidden:
    ~ return "You climbed in your own face."
}
~ return "You climbed in your own face. The gifts still lie on the shore."

// The game asks for these when it builds a scene.
=== function title()
{ stage:
- "shore": ~ return "Ask the shepherd"
- "smile": ~ return "The mist lifts"
- "gifts": ~ return "Hide the gifts"
- "disguise": ~ return "Return to Athena"
- "beggar": ~ return "A stranger"
- "dogs": ~ return "Climb to the farm"
- "rescue": ~ return "At the gate"
- "farm": ~ return "Explore the farm"
- "cloak": ~ return "Seek shelter at the hut"
- "voyage": ~ return "The crossing"
- "welcome": ~ return "Footsteps at dawn"
- "message": ~ return "Join Telemachus"
- "bond": ~ return "A confidence"
- "visit": ~ return "Follow the dogs’ gaze"
- "missed": ~ return "A missed reunion"
- "reveal": ~ return "Return to your son"
- "embrace": ~ return "Father and son"
- "return":
    { guise == "bare":
        ~ return "A beggar’s face"
    }
    ~ return "The disguise returns"
- "end":
    { result != "":
        ~ return ending_title(result)
    }
    ~ return "Journal"
}
~ return ""

=== scene ===
{ stage:
- "shore": -> scene_shore ->
- "smile": -> scene_smile ->
- "gifts": -> scene_gifts ->
- "disguise": -> scene_disguise ->
- "beggar": -> scene_beggar ->
- "dogs": -> scene_dogs ->
- "rescue": -> scene_rescue ->
- "cloak": -> scene_cloak ->
- "voyage": -> scene_voyage ->
- "welcome": -> scene_welcome ->
- "message": -> scene_message ->
- "bond": -> scene_bond ->
- "visit": -> scene_visit ->
- "missed": -> scene_missed ->
- "reveal": -> scene_reveal ->
- "embrace": -> scene_embrace ->
- "return": -> scene_return ->
}
-> DONE

// BOOK 13 · Phorcys Bay

=== scene_shore ===
{thinks()}Mist on every side. The paths, the long bay, the rocks: nothing is as I remember it. Have the Phaeacians cheated me and left me in a stranger’s land? # thought:Odysseus # id:waking
{who("Odysseus")}The Phaeacians left me sleeping on this shore. Friend, what land is this? # speaker:Odysseus
{who("Shepherd")}You must come from very far away. Even in Troy they know the name of Ithaca. # speaker:Shepherd
{thinks()}Ithaca … home. But I know no one here, so I must not show it. # thought:Odysseus # id:ithaca
{who("Odysseus")}Ithaca! I heard of it in Crete, before I fled … # speaker:Odysseus
->->

=== scene_smile ===
{who("Athena")}A Cretan now? Even at home you can’t resist a good lie. # speaker:Athena
{who("Odysseus")}Athena! Is it truly home? # speaker:Odysseus
{who("Athena")}Look again. # speaker:Athena
{who("Athena")}I covered the land in mist, so that you couldn’t know it. I needed time to tell you everything. # speaker:Athena # id:mist
{who("Athena")}The olive tree, the bay of Phorcys, the cave of the Nymphs. Let’s hide your gifts there. # speaker:Athena
->->

// The line of scene_smile at which the mist begins to clear: Athena’s "Look again."
=== function mist_clears_at()
~ return 2

=== scene_gifts ===
{who("Odysseus")}Every piece of gold, every cloak. The Phaeacians left it all. # speaker:Odysseus
{who("Athena")}Help me roll the stone across the entrance. No one will find them. # speaker:Athena
->->

=== scene_disguise ===
{who("Athena")}Suitors feast in your halls. Penelope puts them off, but they’re eating through your wealth. # speaker:Athena
{who("Athena")}Tell no one who you are. Not your friends, not the town, not even Penelope, until the suitors have paid. # speaker:Athena # id:silence
{who("Athena")}Go first to your swineherd, Eumaeus. He loves you still. I’ll go to Sparta for your son. # speaker:Athena
{who("Odysseus")}Then give me a face that no one knows. # speaker:Odysseus
->->

=== scene_beggar ===
{thinks()}My hands … an old man’s hands. Even my own son would pass me by. # thought:Odysseus
->->

// BOOK 14 · Eumaeus's farm

=== scene_dogs ===
{who("The farm")}Four dogs rush out barking. The swineherd looks up from his work. # speaker:The farm
+ [{guise == "bare":Crouch low|Crouch & drop staff}]
    ->->
+ [Call for help]
    ~ called = true
    ->->

=== scene_rescue ===
{ welcomeAs != "":
    { not suppliedArrival:
        {who("Eumaeus")}Back! Away with you! # speaker:Eumaeus
    }
    -> bread_lines(guise == "bare") ->
- else:
    {who("Eumaeus")}Back! Away with you! # speaker:Eumaeus
    { called:
        {who("Eumaeus")}I heard you shout just in time. Give them a wide berth. # speaker:Eumaeus
    - else:
        { guise == "bare":
            {who("Eumaeus")}Quick thinking, stranger. They nearly tore you to pieces. # speaker:Eumaeus
        - else:
            {who("Eumaeus")}Quick thinking, old man. They nearly tore you to pieces. # speaker:Eumaeus
        }
    }
    {who("Eumaeus")}The suitors eat my master’s pigs. Still, there’s bread for you. Zeus watches over strangers. # speaker:Eumaeus
    -> dawn_lines ->
}
->->

// The bread at Eumaeus's table, told once for the gate and for the pilot below.
=== bread_lines(isBare) ===
{who("Eumaeus")}Here, stranger. Share my bread. Zeus watches over every guest. # speaker:Eumaeus # id:bread
{ isBare:
    {who("Eumaeus")}For a moment there, I nearly called you by his name. # speaker:Eumaeus # id:familiar
- else:
    {who("Eumaeus")}Twenty years, and I still set a place for him. # speaker:Eumaeus # id:place
}
-> dawn_lines ->
->->

=== dawn_lines ===
{thinks()}My son Telemachus is due at dawn. Will I know him when I see him? # thought:Odysseus # id:dawn
Up to three errands before nightfall. Take the east road to leave without him. # guidance # id:errands // principles-ok: v0.13.3 wording predates the principles; remove when the farm is reworked
->->

// ───────────────────────────── Book 14 · Eumaeus's farm ─────────────────────────────
// Ids of the actions: shoreline, shepherd, rope, pen, grove, farmer, well,
// hearth, rest. The game asks menu() which are open, then asks each for its words.

=== function listening()
~ return turn == 0 and (guise == "" or guise == "bare")

=== function trusted()
~ return helped and suspicion == 0

=== function wary()
~ return suspicion > 0 or word == "spread"

=== function confidant()
~ return claim == "known"

=== function remembersFace()
~ return welcomeAs == "bare"

=== function emptyPlace()
~ return welcomeAs == "masked" and claim == "none" and suspicion == 0

=== function canConfide()
~ return emptyPlace() or trusted() or observed

=== function proof(byWell)
~ return (byWell and remembersFace()) or (trusted() and (observed or byWell))

=== function confidence()
~ return heard or weaving

// How the story ends once Telemachus has been met or missed.
=== function ending()
{ waiting:
    ~ return "missed"
}
{ word == "spread":
    ~ return "rumour"
}
{ suspicion > 0 and not helpedSon:
    ~ return "uneasy"
}
{ confidant():
    ~ return "household"
}
~ return "secret"

// The first question in the yard is asked early when Eumaeus has already
// shared bread, and it depends on what he remembers of the face.
=== function opening()
~ return welcomeAs != "" and guise != "" and turn == 0 and not proof(false)

=== function opening_visit()
{ listening():
    ~ return "bare"
}
{ remembersFace():
    ~ return "late"
}
{ emptyPlace():
    ~ return "masked"
}
~ return "guarded"

=== function opening_id()
{ opening_visit():
- "masked":
    ~ return "fire"
- "bare":
    ~ return "olives"
- "late":
    ~ return "voice"
}
~ return "bay"

=== function opening_prompt()
{ opening_visit():
- "masked":
    ~ return "I could tell you about him by the fire. But who are you, stranger?"
- "bare":
    ~ return "Who are you? Careful, that lad hears everything. Beyond the olives, I draw water alone."
- "late":
    ~ return "There’s something familiar about you. I draw water alone beyond the olives. Who are you, stranger?"
- else:
    ~ return "The lad’s gone down to the bay. Just us now. Who are you, stranger?"
}

// Which actions are open, in the order they are listed.
=== function menu()
{ turn >= 3:
    ~ return ""
}
~ temp open = ""
{ offered("shoreline"):
    ~ open += "shoreline,"
}
{ offered("shepherd"):
    ~ open += "shepherd,"
}
{ offered("rope"):
    ~ open += "rope,"
}
{ offered("pen"):
    ~ open += "pen,"
}
{ offered("grove"):
    ~ open += "grove,"
}
{ offered("farmer"):
    ~ open += "farmer,"
}
{ offered("well"):
    ~ open += "well,"
}
{ offered("hearth"):
    ~ open += "hearth,"
}
~ open += "rest,"
~ return open

=== function offered(id)
{ id:
- "shoreline":
    ~ return word == "overheard" or (turn < 2 and not heard)
- "shepherd":
    ~ return guise == "bare"
- "rope":
    ~ return not helped and not rope
- "pen":
    ~ return not helped
- "grove":
    ~ return not observed
- "farmer":
    ~ return claim == "none" and (not tale or proof(false))
- "well":
    ~ return foundWell and not confidant() and (remembersFace() or (claim == "none" and (not tale or trusted())))
- "hearth":
    ~ return not asked and not pressed
- "rest":
    ~ return true
}
~ return false

// A second choice leads to a bolder act: a name, a scar, a pressed question.
=== function second(id)
{ id:
- "farmer":
    ~ return true
- "well":
    ~ return true
- "hearth":
    ~ return not confidant()
}
~ return false

// Only the standalone story shows these. The game shows the hint instead.
=== function free(id)
~ return id == "shepherd" or id == "rope" or (id == "pen" and rope)

// Who speaks the prompt in the standalone story.
=== function voice(id)
{ id:
- "shepherd":
    ~ return "Athena · "
- "rope":
    ~ return "Odysseus thinks · "
- "pen":
    ~ return "Odysseus thinks · "
- "grove":
    ~ return "Odysseus thinks · "
- "rest":
    ~ return "Odysseus thinks · "
- "farmer":
    ~ return "Eumaeus · "
- "well":
    ~ return "Eumaeus · "
- "hearth":
    ~ return "Eumaeus · "
}
~ return ""

=== function label(id)
{ id:
- "shoreline":
    { word == "overheard":
        ~ return "Stop the farmhand"
    }
    { listening():
        ~ return "Meet the farmhand"
    }
    ~ return "Visit the skiff"
- "shepherd":
    { metAthena:
        ~ return "Speak to Athena"
    }
    ~ return "Speak to the shepherd"
- "rope":
    ~ return "Search the beach"
- "pen":
    ~ return "Mend the pen"
- "grove":
    ~ return "Watch from the olives"
- "farmer":
    ~ return "Speak to Eumaeus"
- "well":
    ~ return "Speak by the well"
- "hearth":
    ~ return "Sit by the fire"
- "rest":
    ~ return "Rest at the hut"
}
~ return ""

=== function hint(id)
{ id:
- "shoreline":
    { word == "overheard":
        ~ return "Last chance before he leaves"
    }
    ~ return "Ask about the crossing before dusk"
- "shepherd":
    ~ return "Down on the shore · Free"
- "rope":
    ~ return "Look around the old cave · Free"
- "pen":
    { rope:
        ~ return "Use the rope · Free"
    }
    ~ return "A spare rope would save time"
- "grove":
    ~ return "Find out where his loyalty lies"
- "farmer":
    { proof(false):
        ~ return "You can show your scar in private"
    }
    { listening():
        ~ return "The farmhand can hear you"
    }
    ~ return "Decide how much to tell him"
- "well":
    { proof(true):
        ~ return "Show your scar away from the yard"
    }
    ~ return "Only Eumaeus can hear you"
- "hearth":
    { suspicion > 0:
        ~ return "He’s wary of questions"
    }
    { emptyPlace():
        ~ return "A place set for someone absent"
    }
    { canConfide():
        ~ return "Ask in confidence about Penelope"
    }
    ~ return "He may need a reason to trust you"
- "rest":
    ~ return "Skip the remaining daylight"
}
~ return ""

=== function prompt(id)
{ id:
- "shoreline":
    { word == "overheard":
        ~ return "He’s untying the skiff. Give him your last silver to keep the story out of town?"
    }
    ~ return "The lad knows every sailor in the bay. Ask him why the harbour is so quiet?"
- "shepherd":
    { metAthena:
        ~ return "A familiar face draws eyes. Shall I give you the face of an old beggar?"
    }
    ~ return "You walked past a goddess, Odysseus. Shall I give you a face no one here will know?"
- "rope":
    { rushed and not giftsHidden:
        ~ return "The gifts still glint in the open. Hide them and bring the rope back for the pen?"
    }
    ~ return "A coil of good rope lies beside the cave. I could put it to use at the pen."
- "pen":
    { rope:
        ~ return "The rope I found fits the gate. I can mend it in minutes."
    }
    ~ return "The latch is fraying. Splicing it takes time. Perhaps there’s spare rope by the cave."
- "grove":
    ~ return "From here I can hear Eumaeus at his evening prayers. Should I stay a while?"
- "farmer":
    { opening():
        ~ return opening_prompt()
    }
    { proof(false):
        ~ return "I’d know my king by the old scar on his leg. We’re alone. You can speak freely."
    }
    { listening():
        ~ return "Who are you, stranger? Mind your words. The lad in the straw hat carries every story to town."
    }
    { guise != "" and turn == 0:
        ~ return "The lad’s gone down to the bay. Just us now. Who are you, stranger?"
    }
    ~ return "You ask after Odysseus like a friend. Who are you, stranger?"
- "well":
    { remembersFace():
        { guise == "late":
            ~ return "You have a different face, but I know that voice. My king carried a scar from a boar."
        }
        ~ return "I’d still stand by my king. A boar left a scar on his leg. Could you be him?"
    }
    { proof(true):
        ~ return "You mended my gate. I’ll hear you out. My king had a scar from a boar. Do you?"
    }
    { turn == 0:
        ~ return "Even that lad can’t hear us here. Now, stranger, who are you?"
    }
    ~ return "Only the olives are listening. Who are you, stranger?"
- "hearth":
    { suspicion > 0:
        ~ return "I’ll share my bread. I won’t share the queen’s business with someone I can’t trust."
    }
    { emptyPlace():
        ~ return "My master sat there. His wife still keeps his place, too."
    }
    { canConfide():
        ~ return "Come closer. What do you want to know of the queen?"
    }
    ~ return "The queen has troubles enough. Why would a stranger ask about her?"
- "rest":
    ~ return "If I take my place by the hearth now, the day’s opportunities will pass."
}
~ return ""

// The first answer.
=== function yes(id)
{ id:
- "shoreline":
    { word == "overheard":
        ~ return "Buy his silence"
    }
    ~ return "Ask about ships"
- "shepherd":
    ~ return "Take the disguise"
- "rope":
    ~ return "Take the rope"
- "pen":
    { rope:
        ~ return "Use the rope"
    }
    ~ return "Splice the latch"
- "grove":
    ~ return "Listen quietly"
- "farmer":
    { opening():
        ~ return "Tell a Cretan tale"
    }
    { tale:
        ~ return "Keep my secret"
    }
    ~ return "Tell a Cretan tale"
- "well":
    { claim == "doubted":
        ~ return "Leave it"
    }
    { tale:
        ~ return "Keep my secret"
    }
    ~ return "Tell a Cretan tale"
- "hearth":
    { suspicion > 0:
        ~ return "Offer an apology"
    }
    { emptyPlace():
        ~ return "Ask about his wife"
    }
    { observed:
        ~ return "Mention his prayer"
    }
    ~ return "Ask about Penelope"
- "rest":
    ~ return "Rest until morning"
}
~ return ""

// The second answer, or the way to decline.
=== function no(id)
{ id:
- "shepherd":
    ~ return "Stay as I am"
- "farmer":
    { proof(false):
        ~ return "Show my scar"
    }
    ~ return "Reveal my name"
- "well":
    { proof(true):
        ~ return "Show my scar"
    }
    ~ return "Reveal my name"
- "hearth":
    { confidant():
        ~ return "Leave it"
    }
    ~ return "Press for names"
- "rest":
    ~ return "Keep exploring"
}
~ return "Leave it"

// The farmhand and the road to town. These decide what the world says.
=== function name_spoken(inEarshot)
{ inEarshot:
    ~ word = "overheard"
}
~ return inEarshot

=== function action_done()
{ turn >= 2 and word == "overheard":
    ~ word = "spread"
    ~ return "Too late. The lad took your name to town. A suitor watches the road."
}
{ turn == 2 and word != "stopped":
    ~ return "The farmhand has left for town."
}
~ return ""

=== function road_taken()
{ word == "overheard":
    ~ word = "spread"
}
~ return ""

// The journal line under "Word in town".
=== function town_note()
{ word:
- "spread":
    ~ return "The suitors have heard a rumour of your return."
- "overheard":
    ~ return "The lad knows your name. Reach the skiff before dusk."
- "stopped":
    ~ return "The farmhand agreed to keep quiet."
}
{ privateClaim:
    ~ return "Only Eumaeus heard you at the well. The road is quiet."
}
~ return "No word of your return has reached town."

=== function well_found()
~ return "A well behind the olives. From here I can barely hear the yard."

// Does the farm's first stage (the bread) leave a line in the journal?
=== function bread_note()
{ welcomeAs == "bare":
    ~ return "Over bread, Eumaeus almost called me by another name."
}
~ return "Eumaeus still sets a place for his absent master."

// Do one action. Returns the words, or "" if it cannot be done now.
// "listeningNow" is the world's answer to: is the farmhand close enough to hear?
=== function resolve(id, isSecond)
{ turn >= 3 or not offered(id):
    ~ return ""
}
{ isSecond and not second(id):
    ~ return ""
}
~ temp text = ""
{ id:
- "shepherd":
    ~ guise = "late"
    ~ metAthena = true
    { word == "quiet":
        ~ text = "Athena brushes your cheek. Your back bends. A beggar’s staff rests in your hand."
    - else:
        ~ text = "Athena changes your face. The farmhand still remembers the name you gave."
    }
    ~ return text
- "rope":
    ~ rope = true
    { rushed and not giftsHidden:
        ~ giftsHidden = true
        ~ suspicion = MAX(0, suspicion - 1)
        ~ text = "You hide the gifts in the cave and take the rope. No riches left to give you away."
    - else:
        ~ text = "You take the coil. Mending the pen will cost no daylight."
    }
- "pen":
    ~ helped = true
    ~ suspicion = MAX(0, suspicion - 1)
    { suspicion > 0:
        ~ text = "The gate holds. Eumaeus nods, but keeps watching you."
    - else:
        ~ text = "Eumaeus tests the knot and smiles. He beckons you closer to the fire."
    }
- "grove":
    ~ observed = true
    { welcomeAs != "" and claim == "doubted":
        ~ text = "“Zeus, send my master home.” He still hopes, even though he doubted me."
    - else:
        { confidant():
            ~ text = "Eumaeus sets aside the finest cut. “Zeus, let his son come home safely too.”"
        - else:
            ~ text = "“Zeus, send my master home.” He’s loyal. If I earn his trust, my scar could prove my name."
        }
    }
- "well":
    ~ text = claim_words(id, isSecond)
- "farmer":
    ~ text = claim_words(id, isSecond)
- "hearth":
    { isSecond:
        ~ pressed = true
        ~ suspicion += 1
        ~ text = "“Who sent you to ask which servants are loyal?” Eumaeus turns away. He’ll keep you away from the prince."
    - else:
        { suspicion > 0:
            ~ suspicion -= 1
            ~ asked = true
            ~ text = "You apologise. “We’ve both known hard days,” he says. “I’ll speak more gently of you.”"
        - else:
            { canConfide():
                ~ asked = true
                ~ weaving = true
                { emptyPlace():
                    ~ text = "“Penelope unpicked her weaving each night to keep the suitors waiting. She bought her son time.”"
                - else:
                    ~ text = "“The queen still weeps for him. She unpicked her weaving each night to keep the suitors waiting.” Your son might listen if you speak of her."
                }
            - else:
                ~ pressed = true
                ~ suspicion += 1
                ~ text = "“What business is she of yours?” Eumaeus draws the door shut. He suspects you’re here for the suitors."
            }
        }
    }
- "shoreline":
    { word == "overheard":
        ~ word = "stopped"
        { guise == "bare":
            ~ text = "The lad pockets your silver. “I saw a traveller. That’s all.” Your name is safe. Eumaeus still has doubts."
        - else:
            ~ text = "The lad pockets your silver. “One old beggar on the hill. That’s all I saw.” Your name is safe. Eumaeus still has his doubts."
        }
    - else:
        ~ heard = true
        ~ text = "“The suitors took a ship to lie in wait for the prince.” You can warn Telemachus that his enemies may follow him home."
    }
- "rest":
    ~ turn = 2
    ~ text = "You settle by the fire and let the last of the daylight slip away."
}
{ text == "":
    ~ return ""
}
// Taking the rope, or mending the pen with it, costs no daylight.
{ id == "rope" or (id == "pen" and rope):
    ~ return text
}
~ turn += 1
~ temp after = action_done()
{ after != "":
    ~ text = text + " " + after
}
~ return text

// What Eumaeus says to a name or a tale, in the yard or by the well.
=== function claim_words(id, isSecond)
{ not isSecond:
    { tale or claim != "none":
        ~ return ""
    }
    ~ tale = true
    ~ return "You tell a tale of Crete and a king still alive. Eumaeus shakes his head. “Eat. You owe me no stories.”"
}
{ proof(id == "well"):
    ~ privateClaim = id == "well"
    // A scar can settle a doubt, but never recall a public disclosure.
    { claim == "doubted":
        ~ suspicion = MAX(0, suspicion - 1)
    }
    ~ claim = "known"
    { welcomeAs != "" and privateClaim:
        ~ return "He traces the scar and embraces you. “My king. Let the boy hear it from you.”"
    }
    { privateClaim:
        ~ return "He touches the scar. “My king.” He sets out bread for two. “Let the boy hear it from you.”"
    }
    ~ return "He traces the scar. “My king!” He embraces you. “Your son must hear it from you.”"
}
~ claim = "doubted"
~ suspicion += 1
{ id == "well":
    ~ privateClaim = true
    { guise != "":
        ~ return "“I’ve heard too many tales of my master.” Eumaeus draws back. No one else heard your name."
    }
    ~ return "“I’ve fed too many false kings.” Eumaeus draws back. No one else heard your name."
}
{ name_spoken(listening()):
    { guise != "":
        ~ return "“I’ve heard too many tales of my master.” The farmhand heard you. Catch him at the skiff before your next errand." // principles-ok: v0.13.3 wording predates the principles; remove when the farm is reworked
    }
    ~ return "“Another false king!” The farmhand heard you. Catch him at the skiff before your next errand." // principles-ok: v0.13.3 wording predates the principles; remove when the farm is reworked
}
{ guise != "" and turn == 0:
    ~ return "“I’ve heard too many tales of my master.” Eumaeus draws back. No one else heard your name."
}
~ return "“Don’t trade on a dead man’s name.” Eumaeus steps back. “I’ll warn the boy.”"

// ──────────────────── Books 14 to 16 · the night, the crossing and Telemachus ────────────────────

=== scene_cloak ===
{who("Odysseus")}One cold night outside Troy I had no cloak. Odysseus sent a man off on an errand so I could use the cloak he left behind. # speaker:Odysseus // principles-ok: v0.13.3 wording predates the principles; remove when the farm is reworked
{who("Eumaeus")}A clever way to ask. Here, take my spare cloak for the night. # speaker:Eumaeus
->->

=== scene_voyage ===
{who("At sea")}In Sparta, Athena warned Telemachus of the suitors’ ambush. His ship slips past them in the night. # speaker:At sea
{who("Telemachus")}Put me ashore here at first light. Take the ship on to town. I’ll go to the swineherd. # speaker:Telemachus
->->

=== scene_welcome ===
{who("Odysseus")}Listen. Footsteps, yet not a bark. Look at their tails! A friend is coming. # speaker:Odysseus
{who("Eumaeus")}Telemachus! My sweet boy, you’re alive. Let me look at you. # speaker:Eumaeus
->->

=== scene_message ===
{ wary():
    {who("Telemachus")}Stay there, stranger. What do you want with me? # speaker:Telemachus
- else:
    {who("Telemachus")}Stay seated, stranger. We’ll find room. # speaker:Telemachus
}
{ confidant():
    {who("Eumaeus")}A friend of our house, my boy. You can trust him. # speaker:Eumaeus
- else:
    { word == "spread":
        {who("Eumaeus")}The farmhand’s taken this man’s claim to town. The suitors will hear. # speaker:Eumaeus
    - else:
        { suspicion > 0:
            {who("Eumaeus")}Be careful, my boy. I don’t trust his questions. # speaker:Eumaeus
        - else:
            { helped:
                {who("Eumaeus")}He mended my gate without asking for a thing. # speaker:Eumaeus
            - else:
                {who("Eumaeus")}A guest under my roof. I leave him in your care. # speaker:Eumaeus
            }
        }
    }
}
{who("Telemachus")}Go quickly, Eumaeus. Tell my mother I’m safe. Tell her alone. # speaker:Telemachus
->->

=== function both()
~ return welcomeAs != "" and heard and weaving

=== scene_bond ===
{ both():
    {who("Odysseus")}Your mother undid the weaving to protect you. Now the suitors have a ship watching for you. # speaker:Odysseus
- else:
    { heard:
        {who("Odysseus")}Those men at sea will be coming back. Don’t let them catch you on the road. # speaker:Odysseus
    - else:
        {who("Odysseus")}Your mother undid the web at night. She’s been protecting your place here. # speaker:Odysseus
    }
}
{who("Telemachus")}You’ve been listening. Perhaps I was too quick to judge you. # speaker:Telemachus
->->

=== scene_visit ===
{who("Athena")}Your son can’t see me. But the dogs can. See how they shrink away? # speaker:Athena
{ suspicion >= 2 and not helpedSon:
    {who("Athena")}He won’t stay alone with you. You gave him too many reasons for doubt. He’s leaving for town. # speaker:Athena
- else:
    { guise == "bare":
        {who("Athena")}He was a baby when you left. Tell him who you are now, or let him go. # speaker:Athena
    - else:
        { wary() and not helpedSon:
            {who("Athena")}Your son is wary. Show him your face now or he’ll leave without you. # speaker:Athena
        - else:
            {who("Athena")}It’s time. Let him see his father. If you wait, he’ll leave for town. # speaker:Athena
        }
    }
}
->->

=== scene_missed ===
{who("Telemachus")}Tell Eumaeus I’ve gone ahead. # speaker:Telemachus
{ guise == "bare":
    {who("Odysseus")}I watched him go. Athena, give me a beggar’s face. I’ll find my son in the palace. # speaker:Odysseus
- else:
    {thinks()}I watched him go. Now I’ll have to find my son in a palace full of enemies. # thought:Odysseus
}
->->

=== scene_reveal ===
{ guise == "bare":
    {who("Telemachus")}Why do you look at me like that? # speaker:Telemachus
    {who("Odysseus")}You were small enough to carry in one arm. I’m your father. # speaker:Odysseus
    {who("Telemachus")}Strangers have promised his return all my life. How can I believe you? # speaker:Telemachus
    {who("Odysseus")}Look at me, Telemachus. You have my eyes. Your mother always said so. # speaker:Odysseus
- else:
    { wary() and not helpedSon:
        {who("Telemachus")}Eumaeus warned me about you. An old man one moment, a god the next! # speaker:Telemachus
    - else:
        {who("Telemachus")}Your clothes, your face … you must be a god! # speaker:Telemachus
    }
    {who("Odysseus")}No god. I’m your father, the man you grieve for. # speaker:Odysseus
    {who("Telemachus")}No mortal could change like this. Some spirit is playing with me. # speaker:Telemachus
    {who("Odysseus")}Athena made me old and made me young again. After twenty years, my son, I’m home. # speaker:Odysseus
}
->->

=== scene_embrace ===
{who("The farm")}They hold each other and weep. For a long time neither can speak. # speaker:The farm
{who("Telemachus")}There are more than a hundred of them. How can the two of us stand against so many? # speaker:Telemachus
{who("Odysseus")}Athena and Zeus stand with us. Go on to the palace tomorrow. I’ll come later, as a beggar. # speaker:Odysseus
{ ending():
- "household":
    {who("Telemachus")}Eumaeus can let you in by the servants’ door. The three of us will keep the secret. # speaker:Telemachus
- "rumour":
    {who("Telemachus")}Your name’s already on the road to town. They’ll watch the gate. I’ll look for another way in. # speaker:Telemachus
- "uneasy":
    {who("Telemachus")}Father, you risked too much. I won’t bring the servants into this. You’ll have to enter alone. # speaker:Telemachus
- else:
    {who("Telemachus")}Even Mother must wait. We’ll keep this between us. # speaker:Telemachus
}
->->

=== scene_return ===
{ guise == "bare":
    {who("Dusk")}Before Eumaeus returns, Athena gives you a beggar’s face for the road to town. # speaker:Dusk
- else:
    {who("Dusk")}Athena makes you old again before Eumaeus returns. # speaker:Dusk
}
{who("Eumaeus")}The queen knows you’re safe. I saw another ship coming in. The suitors are back. # speaker:Eumaeus
{ ending():
- "household":
    {who("Telemachus")}Watch the servants’ door for us tomorrow, old friend. # speaker:Telemachus
- "rumour":
    {who("Telemachus")}Keep him clear of the main gate. Word travels fast. # speaker:Telemachus
- "uneasy":
    {who("Telemachus")}I’ll go ahead. Let the stranger find his own way. # speaker:Telemachus
- else:
    {who("Telemachus")}Tomorrow, bring our guest to town. I’ll go ahead. # speaker:Telemachus
}
->->

// The choices a scene offers, as two labels. An empty first label means none.
=== function choice1()
{ stage:
- "dogs":
    { guise == "bare":
        ~ return "Crouch low"
    }
    ~ return "Crouch & drop staff"
- "message":
    { not confidence():
        ~ return ""
    }
    { both():
        ~ return "Tell of loom and ambush"
    }
    { heard:
        ~ return "Warn of the ambush"
    }
    ~ return "Speak of the loom"
- "visit":
    { suspicion >= 2 and not helpedSon:
        ~ return ""
    }
    { guise == "bare":
        ~ return "Tell him my name"
    }
    ~ return "Show my face"
}
~ return ""

=== function choice2()
{ stage:
- "dogs":
    ~ return "Call for help"
- "message":
    { confidence():
        ~ return "Say nothing"
    }
- "visit":
    { suspicion >= 2 and not helpedSon:
        ~ return ""
    }
    { guise == "bare":
        ~ return "Say nothing"
    }
    ~ return "Stay hidden"
}
~ return ""

// ─────────────────────────── The ending and the journal ───────────────────────────

=== function ending_title(r)
{ r:
- "secret":
    ~ return "The secret reunion"
- "household":
    ~ return "A trusted household"
- "uneasy":
    ~ return "An uneasy alliance"
- "rumour":
    ~ return "A dangerous rumour"
- "missed":
    ~ return "A missed reunion"
}
~ return ""

=== function ending_text(r)
{ r:
- "secret":
    ~ return "Your son goes ahead. Eumaeus will escort a stranger through the palace gates. Only Telemachus knows your face."
- "household":
    ~ return "Eumaeus and Telemachus both know you. The swineherd will admit you through the servants’ entrance and keep watch."
- "uneasy":
    ~ return "Your son believes you but refuses to bring the household into your plans. You must approach the palace without his escort."
- "rumour":
    ~ return "A farmhand carried your name to town. The suitors are watching the main gate. Your son must find another way in for you."
- "missed":
    ~ return "Telemachus left for town without recognising you. You must find another chance to speak to him in private."
}
~ return ""

// What each person thinks of you, for the journal.
=== function impression_farmer()
{ confidant():
    ~ return "He knows your name and has pledged his help."
}
{ suspicion > 0:
    ~ return "He’s wary of you and protective of the prince."
}
{ claim == "doubted":
    ~ return "He doubts your claim but won’t turn you away."
}
{ trusted():
    ~ return "He trusts you as a guest. Your name is still safe."
}
~ return "He offers shelter to a stranger. His confidence must be earned."

=== function impression_son()
{ waiting:
    ~ return "He left without learning who you are."
}
{ met:
    { ending() == "uneasy":
        ~ return "He knows you but doubts your judgement."
    }
    ~ return "He knows you and will help."
}
{ wary():
    ~ return "Eumaeus fears for his safety. Expect a wary welcome."
}
{ guise == "bare":
    ~ return "He was a baby when you left. Will he know you?"
}
~ return "He hasn’t seen through your disguise."

// The comparison with the poem, one entry per book (0 is Book 13).
=== function account_title(i)
{ i:
- 0:
    ~ return "13 · The mist lifts"
- 1:
    ~ return "14 · The swineherd"
- 2:
    ~ return "15 · The crossing"
- 3:
    ~ return "16 · Father and son"
}
~ return ""

=== function account_homer(i)
{ i:
- 0:
    ~ return "Athena veils Ithaca in mist, so that Odysseus does not know his own land and has time to hear her plan. She appears as a young shepherd. Odysseus invents a Cretan past. They hide his gifts in the cave of the Nymphs before she disguises him."
- 1:
    ~ return "Odysseus sits down and drops his stick. Eumaeus drives off four dogs, feeds him and hears a long Cretan tale. He lends him a cloak."
- 2:
    ~ return "Athena warns Telemachus in Sparta. He avoids the ambush, lands away from town and sends his ship ahead."
- 3:
    ~ return "The dogs welcome Telemachus. He sends Eumaeus to Penelope. Only Odysseus and the dogs see Athena. Father and son reunite and plan in secret."
}
~ return ""

=== function account_adaptation(i)
{ i:
- 0:
    { guise != "" and rushed:
        ~ return "The mist clears when Athena names the island, earlier than in Homer. After that the game lets you climb in your own face and seek her help later. The farmhand is invented."
    }
    ~ return "The mist clears when Athena names the island, earlier than in Homer, so you can see the cave as she points to it. The game compresses the coastline. Athena’s owl is a visual clue. All dialogue is newly written."
- 1:
    { welcomeAs != "":
        ~ return "The empty stool and the early chance to prove your name are inventions. In Homer, Eumaeus sees the scar in Book 21."
    }
    ~ return "The well meeting, farm tasks, farmhand, lookout and deadline are inventions. Argos appears at the palace in Book 17."
- 2:
    ~ return "We reuse Phorcys Bay to show a landing elsewhere on Ithaca. The game skips his companions’ stories and the prophet Theoclymenus."
- 3:
    ~ return "The farmyard stands in for the hut and its surroundings. The conversation and the suitors’ return are condensed."
}
~ return ""

=== function account_journey(i)
~ temp t = ""
{ i:
- 0:
    { suppliedArrival:
        ~ t = "Story so far · The gifts were hidden. "
        { welcomeAs == "bare":
            ~ t += "Odysseus reached the farm in his own face."
        - else:
            ~ t += "Athena disguised Odysseus before the climb."
        }
        { guise == "late":
            ~ t += " You returned for a disguise."
        }
        ~ return t
    }
    { guise != "" and rushed:
        ~ t = "You climbed without a disguise. "
        { guise == "late":
            ~ t += "You went back to Athena for one. "
        }
        { giftsHidden:
            ~ t += "The gifts are safe."
        - else:
            ~ t += "You left the gifts in sight."
        }
        ~ return t
    }
    { rushed:
        ~ t = "You climbed straight to the farm. Athena disguised you on the steps. "
        { rope:
            ~ t += "You hid the gifts later."
        - else:
            ~ t += "Your gifts remained on the shore."
        }
        ~ return t
    }
    ~ return "You hid the gifts and took the disguise, as in Homer."
- 1:
    { suppliedArrival:
        ~ t = "Story so far · Eumaeus drove off the dogs. "
    - else:
        { called:
            ~ t = "You called for help instead of crouching. "
        - else:
            { rushed and guise != "":
                ~ t = "You crouched without a staff. "
            - else:
                ~ t = "You dropped the staff. "
            }
        }
    }
    { claim != "none":
        { welcomeAs != "" and word != "quiet" and privateClaim:
            ~ t += "You gave your name in the yard, then proved it by the well. "
        - else:
            { privateClaim:
                ~ t += "Only Eumaeus heard your claim at the well. "
            - else:
                ~ t += "You spoke your name early. "
            }
        }
        ~ t += "In Homer, Eumaeus recognises the scar in Book 21."
    - else:
        { tale:
            ~ t += "You told the Cretan story."
        - else:
            ~ t += "You kept your name secret without the Cretan story."
        }
    }
    ~ return t
- 2:
    { earlyRoad:
        ~ return "You took the road alone. Your son made his own way to town."
    }
    ~ return "Your son came home under Athena’s guidance. He needed no signal from shore."
- 3:
    { earlyRoad:
        ~ return "You left without telling Telemachus who you are. He still thinks his father is missing."
    }
    { result != "":
        ~ return ending_text(result)
    }
}
~ return ""

// True when the journey left the poem's path.
=== function account_alternate(i)
~ return (i == 0 and rushed) or (earlyRoad and i >= 1) or (i == 1 and (called or claim != "none" or not tale)) or (i == 3 and (result != "secret" or helpedSon))

// The log line the game keeps when the player takes the road to town early.
=== function road_note()
~ return "You chose the road before the reunion. The weaver in town might help you reach your son."


// What the mist does to the beach before Athena names the island.
=== function place_name()
{ metAthena:
    ~ return "Phorcys Bay"
}
~ return "An unknown shore"

=== function mist_blocks()
~ return "You can’t make out the way up in this mist."

// Small story strings the 3D game shows outside a scene: the labels and thoughts
// for things you can look at, and the journal's one-line note.
=== function scenery_label(id) ===
{ id:
- "skiff": ~ return "Inspect the skiff"
- "house": ~ return "Look inside"
- "pen": ~ return "Watch the pigs"
}
~ return ""

=== function scenery_text(id) ===
{ id:
- "skiff": ~ return "A little fishing boat. The Phaeacian ship is long gone."
- "house": ~ return "A bed of brushwood. The smoke smells of olive wood."
- "pen": ~ return "He keeps the pen in good repair. Whom does he expect to come home?"
}
~ return ""

=== function journal_note(book, isFree) ===
{ book == 13 and not metAthena:
    ~ return "Where have they left me? I know nothing of this shore."
}
{ book == 13:
    ~ return "Twenty years away. What has become of my house?"
}
{ isFree:
    ~ return "Who can I trust before nightfall?"
}
~ return "My son’s safety depends on secrecy."

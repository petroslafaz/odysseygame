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
VAR earlyRoad = false     // standalone only: the game keeps this in the chapter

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
}
-> DONE

// BOOK 13 · Phorcys Bay

=== scene_shore ===
{who("Odysseus")}The Phaeacians left me sleeping on this shore. Friend, what land is this? # speaker:Odysseus
{who("Shepherd")}You must come from very far away. Even in Troy they know the name of Ithaca. # speaker:Shepherd
{who("Odysseus")}Ithaca! I heard of it in Crete, before I fled … # speaker:Odysseus
->->

=== scene_smile ===
{who("Athena")}A Cretan now? Even at home you can’t resist a good lie. # speaker:Athena
{who("Odysseus")}Athena! Is it truly home? # speaker:Odysseus
{who("Athena")}Look again. The olive tree, the bay of Phorcys, the cave of the Nymphs. Let’s hide your gifts there. # speaker:Athena
->->

=== scene_gifts ===
{who("Odysseus")}Every piece of gold, every cloak. The Phaeacians left it all. # speaker:Odysseus
{who("Athena")}Help me roll the stone across the entrance. No one will find them. # speaker:Athena
->->

=== scene_disguise ===
{who("Athena")}Suitors feast in your halls. Penelope puts them off, but they’re eating through your wealth. # speaker:Athena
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

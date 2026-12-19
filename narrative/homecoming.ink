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
//  - The game copies its state into the variables below before every run and
//    reads them back. It never keeps an Ink cursor, so saves cannot go stale.

VAR in_game = false
VAR stage = ""
VAR guise = ""            // "", "bare", "masked" or "late"
VAR called = false        // the player called for help at the dogs
VAR welcomeAs = ""        // "", "pending", "bare" or "masked": who sat down to bread
VAR suppliedArrival = false
VAR giftsHidden = false

// Pilot variables, used by welcome and yard below.
VAR pilot_arrival = "masked"
VAR pilot_visit = "masked"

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

// ─── Pilot: Eumaeus's welcome and the first question in the yard ───
// To play it in Inky, put "-> pilot" as the first line of Ithaca.ink. Edit the words
// before each #. Keep the tags and the text inside quotes in conditions intact.

=== pilot ===
+ [Arrive in Athena’s disguise]
    -> pilot_welcome
+ [Arrive in my own face]
    ~ pilot_arrival = "bare"
    ~ pilot_visit = "bare"
    -> pilot_welcome
+ [Arrive openly, then return in disguise before speaking]
    ~ pilot_arrival = "bare"
    ~ pilot_visit = "late"
    -> pilot_welcome

=== pilot_welcome ===
-> bread_lines(pilot_arrival == "bare") ->
// The game gives control back to the player here.
{ in_game: -> END }
+ [Speak to Eumaeus] -> pilot_yard
+ [Keep exploring] -> END

=== pilot_yard ===
{ pilot_visit:
- "masked":
    I could tell you about him by the fire. But who are you, stranger? # speaker:Eumaeus # id:fire
- "bare":
    Who are you? Careful, that lad hears everything. Beyond the olives, I draw water alone. # speaker:Eumaeus # id:olives
- "late":
    There’s something familiar about you. I draw water alone beyond the olives. Who are you, stranger? # speaker:Eumaeus # id:voice
- else:
    The lad’s gone down to the bay. Just us now. Who are you, stranger? # speaker:Eumaeus # id:bay
}

+ [Tell a Cretan tale # action:tale]
    You tell a tale of Crete and a king still alive. Eumaeus shakes his head. “Eat. You owe me no stories.” # result # id:crete
    -> END
+ [Reveal my name # action:reveal]
    { pilot_visit == "bare":
        “I’ve heard too many tales of my master.” The farmhand heard you. Catch him at the skiff before your next errand. # result # id:heard // principles-ok: v0.13.3 wording predates the principles; remove when the farm is reworked
    - else:
        “I’ve heard too many tales of my master.” Eumaeus draws back. No one else heard your name. # result # id:private
    }
    -> END
+ [Keep exploring # action:leave]
    -> END

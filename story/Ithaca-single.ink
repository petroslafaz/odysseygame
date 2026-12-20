// ITHACA   •   The homecoming   •   Books 13–21
// Standalone story edition 0.13.4, based on the 0.13.3 game.
// Open this file in an Ink player, from the narrative folder. It includes
// homecoming.ink, which the 3D game reads too: Books 13 to 16 are written there.
// Start at the bay for a continuous run. Later starts supply a possible past.
// Repeatable choices replace walking. A thought belongs to Odysseus alone.
// Each chapter ends with an optional comparison with the poem.
// Restart the player for a clean run. Search for === to find scenes.

// (homecoming.ink is appended at the end of this file)
VAR v_escort = false
VAR v_response = ""
VAR v_used = 0
VAR v_water = false
VAR v_help = false
VAR v_bread = false
VAR v_heard = false
VAR v_calmed = false
VAR v_message = false
VAR v_arrival = ""
VAR v_watched = false
VAR v_ally = false
VAR p_companion = false
VAR p_attention = 0
VAR p_wine = "none"
VAR p_herald = false
VAR p_side = false
VAR p_uninvited = false
VAR p_song = true
VAR p_verse = false
VAR p_prince = false
VAR p_meeting = false
VAR p_support = false
VAR p_alms = false
VAR p_heard = false
VAR p_knows = true
VAR p_fate = "dusk"
VAR p_serving = false
VAR p_invited = false
VAR a_left = 2
VAR a_clue = false
VAR a_maidGone = false
VAR a_son = true
VAR a_visited = false
VAR a_claim = false
VAR a_proof = false
VAR a_told = false
VAR a_leak = false
VAR a_known = false
VAR a_result = "dawn"
VAR a_spokeLate = false
VAR a_delay = false
VAR m_left = 3
VAR m_used = 0
VAR m_grain = false
VAR m_milled = false
VAR m_prayer = false
VAR m_red = false
VAR m_helped = false
VAR m_loyal = false
VAR m_recognised = false
VAR m_plot = false
VAR m_spoke = false
VAR m_cover = false
VAR m_exposed = false
VAR m_result = "omen"
VAR c_son = true
VAR c_seen = false
VAR c_people = false
VAR c_friend = false
VAR c_trust = false
VAR c_away = false
VAR c_sign = false
VAR c_met = false
VAR c_herds = false
VAR c_queen = false
VAR c_asked = false
VAR c_heard = false
VAR c_turn = 0
VAR c_result = "denied"
VAR c_hearing = false

-> contents

=== contents ===
ITHACA
The homecoming of Odysseus
+ [Begin at Phorcys Bay] -> shore
+ [Start at a chapter] -> chapters

=== chapters ===
These starts supply a previous journey. Begin at the bay to make every choice yourself.
+ [14 · Eumaeus’s welcome · disguised]
    ~ guise = "masked"
    -> supplied_farm
+ [14 · Eumaeus’s welcome · undisguised]
    ~ guise = "bare"
    -> supplied_farm
+ [15–16 · The crossing and the reunion]
    ~ guise = "masked"
    ~ welcomeAs = "masked"
    ~ giftsHidden = true
    ~ metAthena = true
    ~ tale = true
    ~ turn = 3
    Story so far · A disguised guest has told Eumaeus a Cretan tale.
    -> crossing
+ [17 · The village] -> sample_village
+ [17 · Argos and the palace] -> sample_palace
+ [19 · Penelope and the scar] -> sample_night
+ [20 · Dawn] -> sample_dawn
+ [21 · The bow contest] -> sample_contest
+ [Compare earlier farm dialogue] -> earlier
+ [Back] -> contents

// For script review only. These older variants are not part of the current run.
=== earlier ===
Earlier versions · The welcome before the bread scene
+ [Call to Eumaeus]
    Eumaeus · I heard you shout just in time. Give them a wide berth.
    -> older_bread
+ [Crouch without a disguise]
    Eumaeus · Quick thinking, stranger. They nearly tore you to pieces.
    -> older_bread
+ [Crouch in disguise]
    Eumaeus · Quick thinking, old man. They nearly tore you to pieces.
    -> older_bread
+ [Other early responses]
    In the yard · Who are you, stranger? Mind your words. The lad in the straw hat carries every story to town.
    Overheard · “Another false king!” The farmhand heard you. Catch him at the skiff before your next errand.
    At the well · “I’ve fed too many false kings.” Eumaeus draws back. No one else heard your name.
    With proof · He touches the scar. “My king.” He sets out bread for two. “Let the boy hear it from you.”
    -> compare_done
+ [Back] -> chapters

=== older_bread ===
Eumaeus · The suitors eat my master’s pigs. Still, there’s bread for you. Zeus watches over strangers.
Odysseus thinks · My son Telemachus is due at dawn. Will I know him when I see him?
Up to three errands before nightfall. Take the east road to leave without him.
-> compare_done

=== compare_done ===
+ [Compare another line] -> earlier
+ [Back to chapters] -> chapters

=== supplied_farm ===
~ giftsHidden = true
~ metAthena = true
~ suppliedArrival = true
~ welcomeAs = guise
Story so far · Eumaeus drove off the dogs.
-> rescue

// BOOK 13   •   Phorcys Bay

=== shore ===
13 · Phorcys Bay
Odysseus thinks · {journal_note(13, false)}
+ [Ask the shepherd] -> shepherd
+ [{scenery_label("skiff")}]
    Odysseus thinks · {scenery_text("skiff")}
    -> shore

=== shepherd ===
-> scene_shore ->
+ [The mist lifts]
    ~ metAthena = true
    -> scene_smile ->
    -> cave

=== cave ===
+ [Hide the gifts]
    -> scene_gifts ->
    -> stone
+ [Climb now · Leave the gifts]
    ~ rushed = true
    -> climb

=== stone ===
+ [Roll the stone]
    ~ giftsHidden = true
    You roll the stone across the entrance.
    -> disguise
+ [Climb now · Leave the gifts]
    ~ rushed = true
    -> climb

=== disguise ===
+ [Return to Athena]
    -> scene_disguise ->
    -> accept
+ [Climb as I am]
    ~ rushed = true
    -> climb

=== accept ===
+ [Accept disguise]
    ~ guise = "masked"
    -> scene_beggar ->
    -> climb
+ [Climb as I am]
    ~ rushed = true
    -> climb

=== climb ===
// Athena never disguises you unasked. Climbing early is climbing as you are.
{ guise == "":
    ~ guise = "bare"
}
{not giftsHidden:
    ~ suspicion += 1
}
{(guise == "bare"): {climb_note()}}
+ [Climb to the farm] -> dogs
+ [Homer’s account · Book 13]
    {account_homer(0)}
    Your journey · {(guise == "bare"):You climbed without a disguise. {giftsHidden:The gifts are safe.|You left the gifts in sight.}|You hid the gifts and took the disguise, as in Homer.}
    Our adaptation · {account_adaptation(0)}
    -> to_farm

=== to_farm ===
+ [Climb to the farm] -> dogs

// BOOK 14   •   Eumaeus's farm

=== dogs ===
~ welcomeAs = guise
14 · The swineherd
-> scene_dogs ->
-> rescue

=== rescue ===
-> scene_rescue ->
+ [Explore the farm] -> farm

=== farm ===
Eumaeus’s farm · {3 - turn} {turn == 2:errand|errands} left // principles-ok: v0.13.3 wording predates the principles; remove when the farm is reworked
+ {offered("shoreline")} [{label("shoreline")}] -> act("shoreline")
+ {offered("shepherd")} [{label("shepherd")} · Free] -> act("shepherd")
+ {offered("rope")} [{label("rope")} · Free] -> act("rope")
+ {offered("pen")} [{label("pen")}{free("pen"): · Free}] -> act("pen")
+ {offered("grove")} [{label("grove")}] -> act("grove")
+ {offered("farmer")} [{label("farmer")}] -> act("farmer")
+ {not foundWell} [Follow the stepping stones · Free]
    ~ foundWell = true
    {well_found()}
    Behind the wall, the voices in the yard fade.
    -> farm
+ {offered("well")} [{label("well")}] -> act("well")
+ {offered("hearth")} [{label("hearth")}] -> act("hearth")
+ [{label("rest")}] -> act("rest")
+ [Look around · Free] -> farm_notes
+ [Leave for town · Miss the reunion] -> leave_farm

// Every farm opportunity runs the same way. The words and the rules are in
// homecoming.ink, which the 3D game uses too.
=== act(id) ===
{voice(id)}{prompt(id)}
+ [{yes(id)}] -> do(id, false)
+ {second(id)} [{no(id)}] -> do(id, true)
+ {second(id)} [Keep exploring] -> farm
+ {not second(id)} [{no(id)}] -> farm

=== do(id, isSecond) ===
~ temp said = resolve(id, isSecond)
{ said == "":
    -> farm
}
{said}
{ turn >= 3:
    -> cloak
}
-> farm

=== farm_notes ===
Odysseus thinks · {journal_note(14, true)}
{suppliedArrival:Story so far · The gifts were hidden. {(welcomeAs == "bare"):Odysseus reached the farm in his own face.|Athena disguised Odysseus before the climb.}{(guise == "late"): You returned for a disguise.}}
{(welcomeAs == "bare"):Over bread, Eumaeus almost called me by another name.|Eumaeus still sets a place for his absent master.}
{(welcomeAs == "bare") and not suppliedArrival:You climbed without a disguise. {(guise == "late"):You went back to Athena for one. }{giftsHidden:The gifts are safe.|You left the gifts in sight.}}
{word == "overheard":The farmhand leaves with your name after the next action.|Walk and inspect freely. Each commitment uses one action unless marked free.}
Eumaeus · {impression_farmer()}
Telemachus · {impression_son()}
Word in town · {town_note()}
+ [Look inside]
    Odysseus thinks · A bed of brushwood. The smoke smells of olive wood.
    -> farm
+ [Watch the pigs]
    Odysseus thinks · He keeps the pen in good repair. Whom does he expect to come home?
    -> farm
+ [Keep exploring] -> farm

=== cloak ===
Nightfall
+ [Seek shelter at the hut]
    -> scene_cloak ->
    -> next_sea
+ [Leave for town · Miss the reunion] -> leave_farm

=== next_sea ===
+ [The crossing] -> crossing
+ [Homer’s account · Book 14]
    -> account(1)
    -> crossing

// Homer's account of one book, as the game's journal tells it. i = 0 is Book 13.
=== account(i) ===
{account_homer(i)}
Your journey · {account_journey(i)}
Our adaptation · {account_adaptation(i)}
->->

// BOOKS 15–16   •   The return of Telemachus

=== crossing ===
15 · The crossing
-> scene_voyage ->
+ [Footsteps at dawn] -> dawn
+ [Homer’s account · Book 15]
    -> account(2)
    -> dawn

=== dawn ===
16 · Footsteps at dawn
-> scene_welcome ->
+ [Join Telemachus] -> message
+ [Leave for town · Miss the reunion] -> leave_farm

=== message ===
~ stage = "message"
-> scene_message ->
+ {choice1() != ""} [{choice1()}]
    ~ helpedSon = true
    -> scene_bond ->
    -> visit
+ [{confidence():{choice2()}|Follow the dogs’ gaze}] -> visit
+ [Leave for town · Miss the reunion] -> leave_farm

=== visit ===
~ stage = "visit"
-> scene_visit ->
+ {choice1() != ""} [{choice1()}] -> reveal
+ [{choice2() != "":{choice2()}|Stay hidden}]
    -> scene_missed ->
    ~ waiting = true
    ~ result = ending()
    -> farm_end
+ [Leave for town · Miss the reunion] -> leave_farm

=== reveal ===
~ met = true
~ result = ending()
-> scene_reveal ->
+ [Father and son] -> embrace

=== embrace ===
-> scene_embrace ->
+ [{(guise == "bare"):A beggar’s face|The disguise returns}]
    -> scene_return ->
    -> farm_end

=== leave_farm ===
~ earlyRoad = true
~ result = "missed"
{word == "overheard":
    ~ word = "spread"
}
{(guise == "bare"):Athena masks you for town. You missed your son. The weaver may help.|You left before the reunion. The weaver may help you reach your son.}
-> farm_end

=== farm_end ===
{ending_title(result)}
{ending_text(result)}
+ [Take the road to town] -> village
+ [Journal · Your son]
    {earlyRoad:{road_note()}}
    Telemachus · {impression_son()}
    -> farm_end
+ {not earlyRoad} [Homer’s account · Book 16]
    -> account(3)
    -> village

// BOOK 17   •   The road and the market

=== sample_village ===
~ met = true
~ tale = true
Story so far · Telemachus knows your name. Eumaeus walks beside you.
-> village

=== village ===
~ v_escort = result == "secret" or result == "household" or result == "rumour"
17 · The road to town
{result:
- "secret": Telemachus has gone ahead. Eumaeus walks beside you, keeping his promise to shelter a stranger.
- "household": Eumaeus knows you. He’s arranged for the servants to open the kitchen door.
- "uneasy": Telemachus doubts your judgement. You’re travelling alone. The villagers may know another way in.
- "rumour": Word of your return reached the palace overnight. The main gate is watched.
- "missed": Your son is already in town. Someone here might carry a private message to him.
}
+ [Stop at the fountain]
    Melanthius · {v_escort:Where are you taking that beggar, swineherd? To eat the scraps from our tables?|A beggar bound for the king’s house? Even my goats would turn their noses up at you.}
    Odysseus thinks · He kicks my hip as he passes. I hold my ground. The whole square is listening.
    -> spring
+ [Walk past the goatherd] -> walk_past

=== spring ===
+ [Endure in silence]
    ~ v_response = "quiet"
    {v_escort:Eumaeus rebukes Melanthius and prays to the nymphs for your return. The goatherd strides off.|You let him pass. Melanthius hurries toward the palace without a second glance.}
    -> market
+ [Call out his cruelty]
    ~ v_response = "challenge"
    The villagers applaud your courage. Melanthius hurries ahead to report you to the suitors.
    -> market
+ [Walk past the goatherd] -> walk_past

=== walk_past ===
~ v_response = "passed"
~ v_heard = true
You skirted Melanthius and spotted the flock. Follow it before the market closes, or spend time earning the neighbours’ trust.
-> market

=== market ===
~ v_watched = not v_calmed and (word == "spread" or result == "rumour" or v_response == "challenge")
~ v_ally = v_help or v_response == "challenge"
Market square · {2 - v_used} {v_used == 1:action|actions} left
+ {v_used < 2 and not v_water and not v_help} [Fill a water jar · Free] -> water
+ {v_used < 2 and not v_help} [Visit the weaver] -> loom
+ {v_used < 2 and not v_bread} [Help the baker] -> baker
+ {v_used < 2 and (not v_heard or (v_response == "passed" and v_help and not v_message and not v_calmed))} [Listen in the square] -> crowd
+ {v_used < 2 and v_heard and v_response != "challenge"} [Follow the shepherds] -> flock
+ {v_bread or result == "household"} [Take the servants’ door] -> kitchen
+ [Approach the main gate] -> gate
+ [Journal · Market square]
    Odysseus thinks · The feast is approaching. How will I reach the palace?
    In the square · {v_message:A messenger has gone to Telemachus.|{v_ally or v_calmed:The neighbours are on your side.|The villagers are weighing you up.}}
    At the palace · {v_watched:The suitors are watching for you.|{v_calmed:The neighbours have vouched for you.|Your arrival is still a secret.}}
    Carrying · {v_water:A full water jar{v_bread: · } }{v_bread:The baker’s basket}{not v_water and not v_bread:A traveller’s staff.}
    -> market

=== water ===
A woman at the loom is calling for fresh water. A jar stands empty by the spring.
+ [Fill the jar]
    ~ v_water = true
    The jar is full. Look for the blue cloth by the weaver’s doorway.
    -> market
+ [Keep exploring] -> market

=== loom ===
Weaver · {v_water:My dye pot’s dry. Is that water for me? I’ll remember what you’ve done.|Can you bring me water from the fountain? I can’t leave the loom while the wool is wet.}
+ [{v_water:Give her the jar|I’ll fetch it}]
    {not v_water:
        Fill a jar at the fountain, then return to the loom. No time has passed.
        -> market
    }
    ~ v_water = false
    ~ v_help = true
    ~ v_used += 1
    The weaver calls across the square. “Take care of this stranger. He helped me when no one else would.”
    -> market
+ [Keep exploring] -> market

=== baker ===
Baker · The suitors want their bread. Will you take this basket to the servants’ door? They’ll let you through with it.
+ [Carry the bread]
    ~ v_bread = true
    ~ v_used += 1
    You take the basket. Look for the small green door beside the palace.
    -> market
+ [Keep exploring] -> market

=== crowd ===
{v_ally:Neighbours · We’ve seen what sort of man you are. Shall we put in a word or tell you how the flocks get in?|You catch the names of two men in the crowd. Melanthius and Eurymachus. Stay and listen?}
+ [Listen quietly]
    ~ v_heard = true
    {v_response == "quiet" and v_used == 0:Melanthius eats with Eurymachus. His shepherds are still outside. Follow them now, before the feast.|The goatherd sits beside Eurymachus. The servants will believe anything he tells them.}
    ~ v_used += 1
    -> market
+ {v_ally} [{result == "missed":Send word to my son|{v_watched:Dispel the rumour|Ask for an escort}}]
    ~ v_heard = true
    ~ v_used += 1
    {result == "missed":
        ~ v_message = true
        A neighbour runs ahead. Your son will hear that a stranger from the farm asks for a private audience.
    - else:
        ~ v_calmed = true
        The neighbours put their names behind yours. “He’s a guest of ours. Leave him be.”
    }
    -> market
+ [Keep exploring] -> market

=== flock ===
The last goats are passing. Melanthius has gone to dine with Eurymachus. Follow the shepherds?
+ [Join the flock]
    ~ v_arrival = "shadow"
    -> village_end
+ [Keep exploring] -> market

=== kitchen ===
{v_bread:They’re expecting the bread. Carry it inside?|Eumaeus taps twice. A familiar voice answers. Take the quiet way in?}
+ [Use this door]
    ~ v_arrival = "bread"
    -> village_end
+ [Keep exploring] -> market

=== gate ===
{v_watched:The suitors have someone looking for you. Go forward under their eyes?|The court is just ahead. You can hear Phemius tuning his lyre. Leave the village?}
+ [Go to the gate]
    {
    - v_watched:
        ~ v_arrival = "seen"
    - v_calmed or v_help or v_message:
        ~ v_arrival = "welcome"
    - v_escort:
        ~ v_arrival = "guest"
    - else:
        ~ v_arrival = "alone"
    }
    -> village_end
+ [Keep exploring] -> market

=== village_end ===
{v_arrival:
- "guest":
    A guest at the gate
    Eumaeus asks you to wait while he goes ahead. Beyond the doors, a lyre begins to play.
- "shadow":
    Among the flocks
    You slip behind the shepherds as the last goats pass. The servants take you for a hired hand.
- "bread":
    The servants’ door
    The kitchen door opens. You have a place among the servants before the feast begins.
- "welcome":
    The village stands with you
    The neighbours make room for you in their company. Their word gets you past the curious faces at the gate.
- "alone":
    A stranger at the door
    You reach the palace alone, one more hungry traveller asking for bread.
- "seen":
    A watched arrival
    A servant points you out to the suitors. You reach the threshold with their eyes already on you.
}
+ [Enter the palace grounds] -> palace
+ [Homer’s account · The fountain]
    Melanthius insults and kicks Odysseus at the fountain. Odysseus stands firm. Eumaeus prays to the nymphs. The two continue to the palace together.
    Your journey · {v_response == "passed":You avoided Melanthius and found the flock. |{v_response == "quiet":You held your tongue. |You answered Melanthius. }}
    Our adaptation · The weaver, baker, town gossip, errands and alternate entrances are inventions. The village compresses the road to the palace. Argos waits at the palace entrance.
    -> palace

// BOOK 17   •   Argos, the courtyard and the feast

=== sample_palace ===
~ v_arrival = "guest"
~ v_escort = true
Story so far · Your son knows you. You enter as a guest with Eumaeus.
-> palace

=== palace ===
~ p_companion = v_escort and v_arrival != "shadow" and v_arrival != "bread"
~ p_knows = result != "missed"
{v_arrival == "seen":
    ~ p_attention = 2
- else:
    {v_arrival == "alone":
        ~ p_attention = 1
    }
}
17 · The stable doors
+ [Look by the stables · Argos] -> argos
+ [Walk straight into the hall]
    At the stables Argos knew you. Too weak to rise, he wagged his tail once and died.
    -> enter_door
+ [Walk straight through the kitchen]
    At the stables Argos knew you. Too weak to rise, he wagged his tail once and died.
    ~ p_serving = v_arrival == "bread" or v_arrival == "shadow"
    -> enter_side

=== argos ===
An old hound lies on the manure heap. At the sound of your voice, his head lifts.
Odysseus thinks · Argos.
His ears fall back. His tail brushes the straw. He hasn’t the strength to come to you.
{p_companion:
    Odysseus · What a fine hound, Eumaeus. Was he as swift as he looks?
    Eumaeus · He belonged to my master. Nothing escaped him on the trail. Now no one looks after him.
- else:
    You turn away before anyone can see the tear on your cheek.
    Odysseus · Once you could follow any trail. You knew me even in these rags.
}
After twenty years, Argos has seen his master again. His head comes to rest. He breathes his last.
+ [Enter the courtyard] -> courtyard

=== courtyard ===
~ p_serving = v_arrival == "bread" or v_arrival == "shadow" or p_wine == "gift"
The courtyard
+ {p_wine == "none" and (not p_herald or not p_heard)} [Take the last wine jug] -> jug
+ {not p_herald} [Speak to Medon] -> medon
+ {not p_heard} [Approach Melanthius] -> jars
+ [Use the service passage] -> side
+ [Take the ash threshold] -> door
+ [Journal · Courtyard]
    Odysseus thinks · Can I slip through my own doors unnoticed?
    There’s just one jug of wine. Go straight inside or use the jug to win a friend first.
    -> palace_notes ->
    -> courtyard

=== jug ===
The kitchen · A servant is struggling to finish the meal. Across the yard, Melanthius calls for wine.
+ [Carry the jug]
    ~ p_wine = "held"
    {p_herald:Melanthius is calling for more wine.|{p_heard:The servants need this. Medon is by the door.|The jug is heavy. Medon needs it for the household. Melanthius wants it for himself.}}
    -> yard_return
+ [Keep exploring] -> courtyard

=== medon ===
Medon · {p_wine == "held":Our tables are empty. Leave the wine here and I’ll put you on kitchen duty.|I once warned the queen about a plot against her son. Is the prince in danger again?}
+ {p_wine == "held"} [Leave the wine]
    ~ p_wine = "gift"
    ~ p_herald = true
    Medon takes the wine and waves you towards the servants’ passage. You have a friend in the kitchen.
    -> yard_return
+ [Ask about the prince]
    ~ p_herald = true
    “Speak to the prince while Phemius sings,” Medon whispers. “I’ll let him know you’re coming.”
    -> yard_return
+ [Keep exploring] -> courtyard

=== jars ===
Melanthius · {p_wine == "held":Wine at last! Is that for me, stranger?|I’ve seen you at the fountain. Who brought you into this house?}
+ [{p_wine == "held":Offer the jug|Claim hospitality}]
    ~ p_heard = true
    {
    - p_wine == "held":
        ~ p_wine = "decoy"
        ~ p_attention = 0
        Melanthius takes the wine to Eurymachus. He’s forgotten all about you.
    - v_arrival == "welcome":
        A neighbour speaks up for you. Melanthius lets you pass.
    - else:
        ~ p_attention += 1
        He calls out to the suitors. “The beggar from the spring is here!” Heads turn.
    }
    -> yard_return
+ [Keep exploring] -> courtyard

=== yard_return ===
{p_attention >= 2: The suitors are watching you.}
-> courtyard

=== side ===
The servants · {p_serving:The last dishes are going in. Come with us if you mean to help.|No basket? No invitation? They’ll all see you slip inside.}
+ [{p_serving:Join the servants|Risk being seen}] -> enter_side
+ [Keep exploring] -> courtyard

=== enter_side ===
~ p_side = true
{p_serving:
    ~ p_attention = MAX(0,p_attention - 1)
    You enter among the servants. Phemius is singing. A quiet word might go unheard.
- else:
    ~ p_uninvited = true
    ~ p_attention += 2
    The servants call after you. Antinous turns to watch the passage.
}
-> hall_return

=== door ===
The threshold · A seat lies empty beside the cypress post. From there you can see every face in the hall.
+ [Enter the hall] -> enter_door
+ [Keep exploring] -> courtyard

=== enter_door ===
Eumaeus brings you bread and meat from Telemachus. “The prince says to go round the tables. A beggar mustn’t be shy.”
-> hall_return

=== hall_return ===
{p_attention >= 2: The suitors are watching you.}
-> hall

=== hall ===
~ p_invited = p_herald or v_message or v_arrival == "welcome"
The great hall · {p_song:Music covers your words|The song has ended}
+ {not p_prince} [Approach Telemachus] -> prince
+ {p_song} [Hear the last verse] -> singer
+ {not p_alms} [Test the suitors] -> guests
+ {(p_side and not p_uninvited and (p_herald or p_verse)) or (p_support and p_invited)} [Send a private message] -> passage
+ [Face Antinous] -> chief
+ [Journal · The hall]
    Odysseus thinks · Who will share my bread with a stranger?
    {p_song:Speak under cover of the music. Begging at the tables or waiting ends the song.|Every voice carries. Choose whether to risk being heard.}
    -> palace_notes ->
    -> hall

=== palace_notes ===
Your arrival · {v_arrival == "guest":A guest at the gate|{v_arrival == "bread":The servants’ door|{v_arrival == "shadow":Among the flocks|{v_arrival == "welcome":The village stands with you|{v_arrival == "seen":A watched arrival|A stranger at the door}}}}}
The household · {p_herald:Medon has spoken for you.|{p_serving:The servants will let you through.|Medon knows the household’s secrets.}}
The suitors · {p_attention >= 2:The suitors are watching you.|{p_attention > 0:A few curious glances follow you.|Your disguise is holding.}}
Telemachus · {p_meeting:He’ll meet you in private.|{p_knows:He knows you and must hide it.|{v_message:He expects a messenger.|He still sees a stranger.}}}
->->

=== prince ===
Telemachus · {p_knows:We must look like strangers. Do you need me to speak for you?|{p_invited:I was told you have a message for me. Can it wait until we’re alone?|I don’t know you. What would you have of me?}}
+ [{p_knows:Ask for his help|Ask to meet privately}]
    ~ p_prince = true
    {
    - not p_song:
        ~ p_attention += 1
        A dozen men hear you ask for a private word. The prince turns away.
    - p_knows or p_invited:
        ~ p_support = true
        ~ p_meeting = not p_knows
        ~ p_attention = MAX(0,p_attention - 1)
        {p_knows:“Let my guest eat in peace.” The prince draws their attention away from you.|“Later, at the stair.” Your son will hear you in private.}
    - else:
        ~ p_attention += 1
        “I’ve never met this man.” A suitor leans in to listen.
    }
    -> hall_return
+ [Keep exploring] -> hall

=== singer ===
Phemius · The bard sings of the long road home. The men stop talking. Wait for the last note?
+ [Stay and listen]
    ~ p_song = false
    ~ p_verse = true
    {p_side:At the last note, the servants slip away. One beckons from the passage. She can carry a message upstairs.|As the last notes fade, Melanthius takes his place beside Eurymachus. He can see the tables from there.}
    -> hall
+ [Keep exploring] -> hall

=== guests ===
Odysseus thinks · Athena urges me to ask each man for bread. Who will give a stranger something from my own table?
+ [Go round begging]
    ~ p_song = false
    ~ p_alms = true
    {not p_heard and v_arrival != "welcome" and not p_side and not p_verse:
        ~ p_attention += 1
    }
    ~ p_heard = true
    Hands fill your wallet with bread and meat. Only Antinous gives nothing. The room falls silent.
    -> hall_return
+ [Keep exploring] -> hall

=== passage ===
A servant · I can pass a few words upstairs. Once you leave, there’s no coming back to the tables.
+ [Send word]
    {
    - p_attention >= 2:
        ~ p_fate = "danger"
    - p_meeting:
        ~ p_fate = "family"
    - else:
        ~ p_fate = "quiet"
    }
    -> palace_end
+ [Keep exploring] -> hall

=== chief ===
Antinous · Another beggar at the feast? Get out before I give you something to remember.
+ [Answer him]
    {not p_alms:
        ~ p_attention += 1
    }
    ~ p_song = false
    Odysseus · You would not spare a pinch of salt from your own house. Yet here you sit, eating another man’s bread.
    The hall · Antinous hurls his footstool. It strikes your shoulder. You hold your ground.
    A young suitor · What if he’s a god in disguise? You’ve done wrong, Antinous.
    The hall · {p_knows:Your son lowers his eyes. His hands are shaking with anger.|Telemachus falls silent. He still knows you only as a stranger.}
    -> summoned
+ [Keep exploring] -> hall

=== summoned ===
+ [Return to the threshold] -> reply

=== reply ===
Eumaeus · The queen heard what happened. She wants to know if you have news of her husband.
Eumaeus · {p_attention >= 2:{p_herald:Medon can draw them away if we wait. Go now and they’ll see us on the stairs.|They’re watching the stairs. I fear the queen will have to put off the visit.}|Shall I take you to her now, or ask her to wait until dark?}
+ [Wait until dark]
    {p_attention >= 2 and p_herald:
        Medon calls the suitors back to their cups. The stairs are clear.
        ~ p_attention = 1
    }
    ~ p_fate = "dusk"
    -> stairs
+ [Go to her now]
    ~ p_fate = "now"
    -> stairs

=== stairs ===
{p_attention >= 2:
    ~ p_fate = "danger"
}
-> palace_end

=== palace_end ===
{p_fate:
- "dusk":
    An audience at dusk
    Penelope agrees to wait for darkness. You have a private audience ahead and your disguise is intact.
- "now":
    In full view
    You follow Eumaeus at once. The queen will hear your story, but the suitors have seen where you went.
- "danger":
    The price of attention
    The suitors have taken too much interest in you. Penelope postpones the meeting while they watch the stairs.
- "quiet":
    A servant’s invitation
    A kitchen servant carries your story upstairs. Penelope will send for you privately after the feast.
- "family":
    A second chance
    Your son agrees to meet the stranger in private. You have a chance to tell him the truth before you face the queen.
}
+ [Go upstairs] -> night
+ [Homer’s account · Argos and the feast]
    Argos recognises his master, lowers his ears and wags his tail. He cannot rise. Odysseus hides a tear. Argos dies as Eumaeus enters. At the feast, Antinous strikes the stranger with a stool. Odysseus asks to see Penelope after dark.
    Your journey · {p_uninvited:You slipped through the kitchen in full view. |{p_side:You joined the kitchen staff. |You crossed the ash threshold. }}
    {p_fate == "quiet" or p_fate == "family":You slipped away before facing Antinous. |Antinous struck me in front of the whole hall.}
    Our adaptation · The layout, wine errand, timing of the song and private routes are inventions. In Homer, Medon has already warned Penelope of the plot in Book 4. The game lets you change whom the suitors notice. The farewell to Argos is fixed.
    -> night

// BOOK 19   •   The interview

=== sample_night ===
Story so far · Telemachus knows you. You have asked to see Penelope after dark.
-> night

=== night ===
19 · The hearth
~ a_son = p_knows
~ a_maidGone = p_fate == "quiet"
{p_fate == "danger" or p_fate == "now":
    ~ a_left = 1
}
{p_fate:
- "dusk": The suitors have gone. The queen comes down to the fire. A maid lingers by the door.
- "now": They saw you follow Eumaeus. Melantho is listening for a name to carry back to the feast.
- "danger": Hours pass before Penelope sends for you again. Melantho has been told to report every word.
- "quiet": A servant has found you a quiet corner. Melantho is busy clearing the last cups.
- "family": Your son is waiting by the stair. This may be your last chance to speak to him alone.
}
-> prepare

=== prepare ===
{a_left > 0:Before the interview · {a_left} left|The time for preparations has passed. The queen is waiting.}
+ {a_left > 0 and not a_clue} [Inspect the weaving] -> thread
+ {a_left > 0 and not a_maidGone} [Confront the maid] -> maid
+ {a_left > 0 and p_fate == "family" and not a_visited} [Keep your promise] -> kinsman
+ [Sit with Penelope] -> queen
+ [Journal · The stair]
    {a_maidGone:You have privacy now.|{a_visited:Your son has left the stair.| Walking is free. Speaking to the queen ends your preparations.}}
    -> night_notes ->
    -> prepare

=== night_notes ===
The stair · {a_leak:A listener has heard your name.|{a_maidGone:No one is listening.|{p_fate == "now" or p_fate == "danger":Melantho is watching the hearth.|Melantho lingers near the queen.}}}
Telemachus · {a_son:Your son knows you.|He still sees a stranger.}
Penelope · {a_claim or a_told:She’s heard your claim.|{a_proof:She believes you met her husband.|She awaits proof.}}
{a_clue:The clasp · A hound and a spotted fawn, worked in gold.}
->->

=== thread ===
Odysseus thinks · A fold of purple wool. My wife wove a cloak like this before I sailed. What held it at my shoulder?
+ [Follow the thread]
    ~ a_clue = true
    ~ a_left -= 1
    A memory · A gold clasp with two catches. A hound held a spotted fawn between its paws. Penelope pinned it there herself.
    -> prepare
+ [Keep exploring] -> prepare

=== maid ===
Melantho · Still here, beggar? I could tell Eurymachus how you creep about the house at night.
+ [Call the queen’s attention]
    ~ a_maidGone = true
    ~ a_left -= 1
    The doorway · “That man is my guest,” Penelope says. “Go, Melantho.” The maid slips out through the curtain.
    -> prepare
+ [Keep exploring] -> prepare

=== kinsman ===
Telemachus · No one can hear us now. What did you come all this way to tell me?
+ [I’m your father]
    ~ a_son = true
    -> stair_answer
+ [Keep my disguise]
    ~ a_son = false
    -> stair_answer
+ [Keep exploring] -> prepare

=== stair_answer ===
~ a_visited = true
~ a_left -= 1
The stair · {a_son:You tell him of Athena’s disguise and the farm. His arms close about you. “Father. This time I’ll stay close.”|Your son walks away, still a stranger to you.}
-> prepare

=== queen ===
Penelope · Stranger, I kept these men waiting for three years. Each night I undid the shroud I wove by day. Now tell me, who are you?
+ [Aethon of Crete] -> test
+ [I am Odysseus]
    ~ a_claim = true
    ~ a_leak = not a_maidGone
    -> test
+ [Keep exploring] -> prepare

=== test ===
Odysseus · {a_claim:Twenty years, Penelope. I have come home.|I gave your husband shelter in Crete. The wind held his ships there for twelve days.}
Penelope · {a_claim:Others have lied to me. Tell me what I fastened to my husband’s cloak.|Then tell me what he wore. What was worked in gold on the clasp of his cloak?}
+ [An eagle and geese]
    Penelope · No. There was a hound on that clasp. Have the years dulled your memory? Nurse, wash our guest’s feet.
    -> basin
+ [A hound and fawn]
    ~ a_proof = true
    Penelope · A hound holding a spotted fawn. I pinned it to his purple cloak myself. Nurse, bring warm water for our guest.
    -> basin

=== basin ===
+ [Visit Eurycleia] -> scar

=== scar ===
Eurycleia · Give me your foot, stranger. I nursed the king when he was a baby. You have his hands. His voice, too.
The bronze basin · Her fingers find the old scar above your knee. Your foot drops. Bronze rings against stone and water spills.
Eurycleia · The boar on Parnassus… My child! It is you!
The hearth · {a_claim:Penelope turns at the sound. Eurycleia looks to you for permission to speak.|Athena draws Penelope’s gaze to the fire. The nurse is about to call out.}
+ [Ask for silence]
    Eurycleia · “I can be as silent as stone,” she whispers. “Trust me.”
    -> after_bath
+ [Let her tell Penelope]
    ~ a_told = true
    {not a_maidGone:
        ~ a_leak = true
    }
    Eurycleia · “My queen, I know the scar he brought home from Parnassus. Your husband has returned.”
    -> after_bath

=== after_bath ===
{a_leak: Footsteps fade on the stairs.}
+ [Return to Penelope] -> dream

=== dream ===
~ a_known = a_claim or a_told
Penelope · {a_told:The nurse swears she knows that scar. Sit with me once more.|{a_claim:I will weigh your claim in my own time. First, hear my dream.|Listen, stranger. I dreamed an eagle swept down upon my twenty geese.}}
Penelope · {a_known:An eagle took my twenty geese. It spoke with my husband’s voice.|I grieved for them. Then the eagle spoke. He was my husband, he said. The geese were my suitors.}
Penelope · True dreams pass through horn, false ones through ivory. Tomorrow I shall hold the contest. Must I give up this house?
+ [Trust the dream]
    I urged her to trust the dream.
    -> night_end
+ [{a_known:Ask her to wait|Reveal my name}]
    ~ a_delay = a_known
    ~ a_spokeLate = not a_known
    {not a_known:
        ~ a_claim = true
        ~ a_leak = not a_maidGone and (p_fate == "now" or p_fate == "danger")
    }
    {a_known:I asked her to wait.|I asked her to believe me.}
    -> night_end
+ [Journal · By the hearth]
    -> night_notes ->
    Eurycleia · {a_told:She has spoken to Penelope.|She guards your secret.}
    -> dream

=== night_end ===
{
- a_leak:
    ~ a_result = "exposed"
    A whisper on the stairs
    Melantho slips away with your name. By morning the suitors will know who came to the hearth.
- (a_claim or a_told) and not a_son:
    ~ a_result = "divided"
    The son left behind
    Penelope hears your true name before your son does. She sends you away until you have earned his trust.
- not a_proof and not a_told:
    ~ a_result = "doubt"
    A doubtful guest
    Penelope remembers the clasp too well to believe you. She leaves the hearth unconvinced. Eurycleia still guards your secret.
- a_delay:
    ~ a_result = "delay"
    One more night
    Penelope grants you one night to convince her. The contest is postponed, giving the suitors another day in the palace.
- a_claim or a_told:
    ~ a_result = "pact"
    The queen’s confidence
    Penelope agrees to help you in secret. She will test your claim herself when the hall is safe.
- else:
    A promise at dawn
    Penelope will hold the contest. She trusts the stranger’s story. Eurycleia keeps your name to herself.
}
+ [Continue to dawn] -> morning
+ [Homer’s account · Book 19]
    After the feast, Odysseus tells Penelope a Cretan tale and describes his gold clasp. Eurycleia recognises the scar. Athena distracts Penelope. The nurse keeps silent. Penelope tells her dream and announces the contest.
    Your journey · {a_known and a_claim and not a_spokeLate:I spoke my name to Penelope.|I told Penelope I was Aethon of Crete.}
    {a_proof:Penelope recognised the gold clasp.|I described the wrong clasp.}
    {a_told:Eurycleia told the queen about the scar.|The nurse knows me and has sworn silence.}
    {a_spokeLate:I spoke my name after the dream.}
    Our adaptation · We skip the events of Book 18. The weaving clue, errands and eavesdropping are inventions. Odysseus asks gently for silence here. In the poem he restrains and threatens the nurse. Penelope’s recognition comes in Book 23.
    -> morning

// BOOK 20   •   The yard, the feast and the seer

=== sample_dawn ===
Story so far · Your son knows you. The nurse has kept her silence. Penelope trusts the stranger’s story.
-> morning

=== morning ===
20 · Dawn
~ m_grain = a_result == "pact"
~ m_exposed = a_result == "exposed"
{a_result == "delay":
    ~ m_left = 4
}
{a_result:
- "dawn": Penelope has called the contest. The miller is still at work and the feast is almost ready.
- "delay": Penelope has bought one more day. The extra time gives you a fourth errand.
- "pact": Penelope has sent barley for the cattle. You can lead the heifer straight away.
- "doubt": Penelope doubts your tale. Your son needs the miller or cowherd to vouch for you.
- "exposed": Melantho has spread your name. Your son needs someone who can give you a cover story.
- "divided": Penelope has sent you to make things right with your son. Find out what the suitors are planning.
}
-> morning_yard

=== morning_yard ===
{m_left > 0:Dawn · {m_left} left|The servants are calling everyone to the feast.}
+ {m_left > 0 and not m_milled and not m_prayer} [Visit the last miller] -> mill
+ {m_left > 0 and not m_loyal} [Test the cowherd] -> drover
+ {m_left > 0 and not m_loyal and (not m_prayer or m_grain)} [Lead the heifer] -> heifer
+ {m_left > 0 and not m_plot and m_used < 2} [Listen at the arcade] -> listeners
+ {m_left > 0 and not m_spoke} [Speak to Telemachus] -> heir
+ [Take your seat] -> banquet
+ [Journal · The household]
    Telemachus · {a_son:{m_cover:He has promised to speak for you.|He knows who you are.}|He knows you only as a guest.}
    Philoetius · {m_recognised:He knows his king.|{m_loyal:He is loyal to his absent master.|He is weighing whether to leave.}}
    The household · {m_exposed:The suitors are watching you.|{m_milled:The miller will vouch for you.|Your disguise is holding.}}
    The yard · {m_plot:You discovered a plot against your son.|{m_grain:You have barley.|{m_prayer:You heard the miller’s prayer.|{m_loyal:The herdsman has gone ahead.|The heifer likes barley.}}}}
    {m_exposed:Your name is circulating. Can your son quiet the rumour?}
    -> morning_yard

=== spend_morning ===
~ m_used += 1
~ m_left -= 1
-> morning_yard

=== mill ===
The miller · Eleven women have put down their stones. I’m the last. Will you take a turn before the suitors come?
+ [Grind the barley]
    ~ m_milled = true
    ~ m_grain = true
    The miller · Thunder from a clear sky! Zeus, let this be the last meal I grind for those men.
    The miller · Here, take some barley. That heifer will follow you anywhere. If they ask, you work with me.
    -> spend_morning
+ [Listen for a sign]
    ~ m_prayer = true
    The miller · Thunder in a cloudless sky! Father Zeus, let this be the last time I grind wheat for the suitors.
    Odysseus thinks · A sign from Zeus and a voice to confirm it. I can remind the suitors of this omen.
    -> spend_morning
+ [Keep exploring] -> morning_yard

=== drover ===
Philoetius · My master put me in charge of his cattle when I was a boy. Now I bring his best stock for these men. Should I stay?
+ [Swear the king will return]
    ~ m_loyal = true
    “If only Zeus would bring him back! You’d see what these hands could do for him.” Philoetius will stand by the king.
    -> spend_morning
+ [Tell him your name]
    ~ m_loyal = true
    ~ m_recognised = true
    ~ m_exposed = true
    The cowherd bows. Too late, you see Melanthius watching him.
    -> spend_morning
+ [Keep exploring] -> morning_yard

=== heifer ===
Philoetius · {m_grain:She’ll follow the barley. Blue tiles pass under the olives. Red tiles run past men who know every face.|She won’t budge. The woman by the millstone may spare us a handful of barley.}
+ {not m_grain} [Look for barley]
    Odysseus thinks · The mill is on the left, by the wheat sacks.
    -> morning_yard
+ {m_grain} [Take the lead]
    ~ m_grain = false
    She’s following you. Choose a lane.
    -> lanes
+ [Keep exploring] -> morning_yard

=== lanes ===
Follow the blue tiles for privacy or the red for news.
+ [Blue lane · Under the olives]
    We passed unseen through the olive trees.
    -> fold
+ [Red lane · Past the arcade]
    ~ m_red = true
    ~ m_plot = true
    By the red tiles I heard them plotting against Telemachus. Melanthius saw us pass.
    -> fold

=== fold ===
~ m_helped = true
~ m_loyal = true
Philoetius · {m_red:I heard their plot too. Melanthius has eyes on us. Choose your words carefully.|No one followed us under the olives. Tell me, stranger, is my master still alive?}
Philoetius · I’ve thought of leaving. Every day I watch these men eat through his herds.
+ [Promise his return]
    Philoetius · “If my master returns, he’ll find me ready.” The cowherd offers you his hand.
    -> spend_morning
+ [Show him the scar]
    ~ m_recognised = true
    {m_red:
        ~ m_exposed = true
    }
    Philoetius · {m_red:The cowherd recognises the scar. So does the listener behind him.|He grips your hand. “My king. I’ll keep your secret.”}
    -> spend_morning

=== listeners ===
Amphinomus · Keep your voices down. The prince is back from the assembly. The others want him dead before he comes of age.
+ [Stay in the shadows]
    ~ m_plot = true
    They mean to take your son’s life. Amphinomus keeps looking up at the sky.
    -> spend_morning
+ [Keep exploring] -> morning_yard

=== heir ===
Telemachus · {not a_son:{m_plot:You heard them planning my death? Who would take such a risk for me?|I’ve heard enough stories. Tell me something I can believe.}|{m_exposed:They say the king has returned. Give me a reason for a stranger to be here.|I can give you a place at the table. Shall I speak for you if they insult you?}}
+ [{not a_son:{m_plot:I’m your father|Ask for his trust}|{m_exposed:Give him your story|Ask for his help}}]
    ~ m_spoke = true
    {
    - not a_son and not m_plot:
        “I can offer you bread, stranger. No more.” Without news of the plot he won’t hear your claim.
    - a_result == "doubt" and not m_milled and not m_helped:
        “My mother doubts you. Before I speak for you, I need someone from the household to vouch for you.”
    - else:
        {a_son:“Whatever they say, let me answer for you.”|You warn him and tell him about Athena. “Father,” he whispers. “Leave the talking to me.”}
        ~ a_son = true
        ~ m_cover = true
        {m_exposed:
            ~ m_exposed = not (m_milled or m_helped)
            {m_exposed: No one can account for you. The rumour persists.| Your work in the yard gives him a story the servants can confirm.}
        }
    }
    -> spend_morning
+ [Keep exploring] -> morning_yard

=== banquet ===
Telemachus · Sit here on the stone pavement. A guest in my father’s house has the right to eat in peace.
+ [Join the feast] -> feast
+ [Keep exploring] -> morning_yard

=== feast ===
The portico · An eagle passes on the left, a dove in its talons. The suitors fall silent.
Amphinomus · The gods are against our plot. Leave Telemachus alone. Come and eat.
Ctesippus · A guest deserves a gift. Here, beggar!
The portico · A heifer’s hoof flies past your head. You turn aside. It strikes the wall.
Telemachus · {m_cover:We agreed. Let me answer him.|That’s my guest, Ctesippus!}
+ [Keep your silence]
    Telemachus rebukes Ctesippus. The suitors break into strange, helpless laughter.
    -> vision
+ [{m_prayer:Invoke the omen|Demand an apology}]
    {
    - m_prayer:
        You repeat the miller’s prayer. Even Ctesippus looks up at the cloudless sky. Then the laughter begins.
    - m_cover:
        Your son backs you. Ctesippus looks away.
    - else:
        ~ m_exposed = true
        “Who does this beggar think he is?” The whole table studies your face.
    }
    -> vision

=== vision ===
+ [Find the seer] -> seer

=== seer ===
Theoclymenus · Why are they laughing? There are tears on their faces. The sun has gone out. The court is full of shadows.
Eurymachus · Show the prophet to the door. He needs more light!
Theoclymenus · {m_loyal:I can find my own way out. Your friend the cowherd can keep your place if you walk with me.|I’m going into town. Come with me, if you can afford to give up your seat.}
+ [Stay in the hall]
    {
    - m_exposed:
        ~ m_result = "watched"
    - not a_son:
        ~ m_result = "stranger"
    - not m_loyal:
        ~ m_result = "alone"
    - m_recognised:
        ~ m_result = "oath"
    }
    -> dawn_end
+ [Walk out with him]
    {m_loyal and not m_exposed:
        ~ m_result = "witness"
    - else:
        ~ m_result = "outside"
    }
    -> dawn_end

=== dawn_end ===
{m_result:
- "omen":
    A place at the table
    Telemachus keeps your seat beside him. Philoetius will stand by the king, though he has yet to recognise you. The suitors still see a beggar.
- "oath":
    An oath in secret
    Philoetius knows his king and promises his help. Your son has the household’s support before the contest.
- "watched":
    The hall on watch
    The suitors have heard enough to question your disguise. They surround your place at the feast. You lose your chance to speak freely.
- "stranger":
    A stranger to your son
    Your son protects a guest out of duty. He still has no reason to follow your lead when the contest begins.
- "outside":
    Beyond the portico
    You leave with Theoclymenus. He will carry word to the townspeople, but your place in the hall goes to another guest.
- "alone":
    An empty bench
    The suitors turn back to their wine. Your son knows you, but the herdsmen have made no promises. You face the contest with only family beside you.
- "witness":
    A witness in town
    Theoclymenus goes ahead to speak for you in town. Philoetius keeps your place at the feast while you see the seer out.
}
+ [Enter the bow contest] -> contest
+ [Homer’s account · Book 20]
    Zeus thunders and the last miller prays. Philoetius brings a heifer and pledges support if the king returns. An eagle carrying a dove turns the suitors from their plot. Odysseus dodges the hoof. Telemachus speaks up. Theoclymenus sees darkness and leaves alone.
    {m_prayer:Zeus thundered. The miller prayed for an end to the feasts. I can invoke the omen at the table.}
    {m_milled:I heard the miller’s prayer. She will vouch for me.}
    Our adaptation · Invoking the omen at the table, the mill work, leading the heifer, the two lanes and walking out with the seer are inventions. The portico combines the court and hall. In Homer the cowherd learns the king’s identity in Book 21.
    -> contest

// BOOK 21   •   The contest

=== sample_contest ===
~ m_loyal = true
Story so far · Your son knows you. Penelope trusts the stranger. Philoetius has pledged his loyalty.
-> contest

=== contest ===
~ c_son = a_son
~ c_seen = m_exposed
~ c_people = m_result == "outside" or m_result == "witness" or v_arrival == "welcome"
~ c_friend = m_loyal or claim == "known"
~ c_trust = a_result == "pact" or a_result == "dawn"
~ c_away = m_result == "outside"
21 · The bow contest
{c_away:The seer has gone ahead to town. You must ask for your place back.|Penelope offers her hand to the winner of Odysseus’s bow contest. Even a stranger can ask for a turn.}
-> contest_floor

=== contest_floor ===
~ c_hearing = c_queen or c_sign or c_herds or (not c_away and (m_cover or (c_son and not c_seen)))
{
- c_turn == 0: Penelope will marry the winner. Take a turn now or look around. Your son looks up only once. The queen leaves after three commitments.
- c_turn == 1: Two more commitments before Penelope leaves. You can still step forward now.
- c_turn == 2: One more commitment before Penelope leaves. Walking and looking cost nothing.
- else: Penelope has gone upstairs. The floor is still yours if you can get a hearing.
}
+ [Ask for a turn] -> dais
+ {c_turn == 0} [Meet your son’s eyes] -> signal
+ {not c_asked and c_turn < 3} [Appeal to Penelope] -> appeal
+ {not c_met} [Meet the herdsmen] -> herds
+ {not c_heard} [Hear Antinous out] -> delay
+ [Go to the people] -> town
+ [Look around · Free] -> contest_notes

=== contest_notes ===
Telemachus · Your son · {c_sign:He has promised you a turn.|{c_son:He knows you.|He sees a stranger.}}
Eumaeus & Philoetius · {c_herds:The herdsmen stand with you.|{c_met:They turned away.|{c_friend:An old friend waits in the courtyard.|You have yet to earn their trust.}}}
The hall · {c_seen:The suitors suspect you.|Your disguise still holds.}
The village · {c_people:You have a witness in the square.|Nobody has agreed to vouch for you.}
+ [Return to the contest] -> contest_floor

=== dais ===
Odysseus thinks · Penelope has offered her hand to the winner. I can ask as a guest or tell the whole hall who I am. Who will believe me?
{c_hearing:Someone will speak for you|Risk being shouted down}
+ [As a stranger]
    {not c_hearing:
        {c_away:You gave up your seat to walk the seer out. Nobody will give it back.|{c_seen:The suitors already suspect you. Your request brings the whole table to its feet.|Your son has no reason to insist on a stranger’s turn.}}
        -> outcome
    }
    {c_queen:Penelope insists that a guest deserves a turn.|{c_herds:Eumaeus comes forward for you. Thunder rolls over the hall.|Telemachus silences the table and calls you forward.}}
    {
    - c_herds and c_son and not c_seen:
        ~ c_result = "secret"
    - c_seen:
        ~ c_result = "open"
    - else:
        ~ c_result = "lone"
    }
    -> outcome
+ [Name myself]
    {c_herds or c_sign or (c_queen and c_trust):
        ~ c_result = "open"
        You speak your name. A familiar voice answers, “I know this man.”
    - else:
        You declare yourself king. No one steps forward to confirm your name.
    }
    -> outcome
+ [Keep exploring] -> contest_floor

=== signal ===
Telemachus · {c_son:Father, three times I’ve fallen short. One more try and I could keep Mother here. Give me a sign.|Stranger, why do you look at me like that? My father alone could ask me to stand aside.}
+ [{c_son:Ask him to stop|Show him the scar}]
    {not c_son:
        ~ c_seen = true
    }
    {c_son:Your son steps back. “I’ll see that you get your turn.”|Your son recognises the scar and backs you. A suitor catches his startled whisper.}
    ~ c_son = true
    ~ c_sign = true
    -> commitment
+ [Let him win]
    You hold his gaze and nod. The room falls silent as he tries again.
    ~ c_result = "heir"
    -> outcome
+ [Keep exploring] -> contest_floor

=== appeal ===
Penelope · They fear a stranger might shame them. What would you have me tell them?
+ [Invoke hospitality]
    ~ c_asked = true
    ~ c_queen = not c_seen or c_heard
    {c_queen:“They won’t refuse my guest.” Penelope gives you her word.|The suitors shout you down. Penelope can’t make herself heard.}
    -> commitment
+ [Trust my story]
    ~ c_asked = true
    ~ c_queen = c_trust
    {c_queen:
        ~ c_people = true
        “They won’t refuse my guest.” Penelope gives you her word.
         She sends a witness to the square.
    - else:
        She still doubts the story you told by the fire.
    }
    -> commitment
+ [Keep exploring] -> contest_floor

=== herds ===
Eumaeus · {c_friend:We’d give anything to see our king. The cowherd and I are listening.|Philoetius and I still pray for our master. But how do we know you’re his friend?}
+ [Show the scar]
    ~ c_met = true
    ~ c_herds = true
    {not c_friend:
        ~ c_seen = true
    }
    {c_friend:They know the old scar. You embrace in the courtyard and promise them homes beside your own.|They recognise the scar and cry out for joy. Antinous hears your name.}
    -> commitment
+ [Promise them homes]
    ~ c_met = true
    ~ c_herds = c_friend
    {c_friend:Your old friends accept the promise of homes beside yours. They will speak for you.|“Promises are cheap.” Both men withdraw. You offered no proof.}
    -> commitment
+ [Keep exploring] -> contest_floor

=== delay ===
Antinous · Today is sacred to Apollo. Let’s put the contest off until tomorrow. No one need go home ashamed.
+ [Listen in silence]
    ~ c_heard = true
    Antinous is afraid of losing face. His excuse gives Penelope a way to ask for a guest’s turn without shaming him.
    -> commitment
+ [Agree to wait]
    ~ c_result = "truce"
    You add your voice to Antinous’s plea for a delay.
    -> outcome
+ [Keep exploring] -> contest_floor

=== town ===
Odysseus thinks · {c_people:Someone in the square will speak for me. Shall I take the question of my house to the people?|I have no witness in town. Will the neighbours listen to me if I leave the contest now?}
+ [Call an assembly]
    {c_people:
        ~ c_result = "assembly"
        Your earlier friends have kept their word. A voice in the square calls for silence.
    - else:
        ~ c_result = "exile"
        You leave the hall without anyone to vouch for you.
    }
    -> outcome
+ [Keep exploring] -> contest_floor

=== commitment ===
~ c_turn += 1
{c_turn == 1 and not c_sign: Your son steps away from the contest.}
{c_turn == 3: Penelope retires upstairs.}
-> contest_floor

=== outcome ===
{c_result:
- "secret":
    A sign between us
    The stranger wins. Your son catches your glance. Both herdsmen stand with you, and the suitors still have no idea who you are.
- "lone":
    The stranger wins
    Your claim to a turn held. You win the contest, but the household is divided. Some still see only a beggar.
- "open":
    ~ c_seen = true
    The king in daylight
    Those who know you speak up. The hall accepts the result, but everyone knows your name. The suitors close ranks.
- "denied":
    Shouted down
    Antinous drowns you out. No one with the authority to insist on your turn speaks up. The suitors put off the contest.
- "heir":
    The prince’s turn
    You let Telemachus finish. He wins in his own right and keeps his mother at home. You remain a guest in your own hall.
- "truce":
    Apollo’s day
    You let Antinous claim the festival as a reason to wait. Penelope gains a night. The suitors keep their places.
- "assembly":
    The square answers
    Your witnesses call the neighbours together. The contest stops. For the first time, the people of Ithaca have a voice in who rules.
- "exile":
    An empty square
    Nobody in town will speak for a stranger. By the time you return, the hall is closed to you.
}
+ [Homer’s account · Book 21]
    Penelope offers her hand to the victor. Odysseus signals his son to stop, shows the herdsmen his scar and promises them homes. Penelope and Telemachus defend the guest’s right to compete. The stranger wins.
    Our adaptation · Twelve gold circles stand for the trial. The order of the appeals is yours. The prince’s victory, postponement, public recognition and village assembly are alternate histories.
    -> finish
+ [Finish this journey] -> finish

=== finish ===
End of the current story · Book 21
-> END


// ===== homecoming.ink =====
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

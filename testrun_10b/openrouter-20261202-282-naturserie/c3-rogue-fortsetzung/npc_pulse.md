# NPC/PULSE-Auswertung – 20261202-052858Z-npc_pulse_test

> Automatisch aus den gespeicherten Chatrecords, Events und Requests, ohne Modellaufruf. Regelverletzungen nur, wo die Records sie sicher tragen; semantische Zweifelsfälle stehen mit Originalstelle unter „Zum Review“. Nicht erreichte Testziele sind **fehlende Abdeckung**, weder bestanden noch fehlgeschlagen.

## Abdeckung

| Testziel | Bedeutung | Anzahl | Status |
|---|---|---:|---|
| npc_first_meetings | people met for the first time | 21 | beobachtet |
| npc_returns | a known person present again in a later presence (E2-A) | 17 | beobachtet |
| npc_return_met | a return the extractor reported as met and the engine took | 0 | **nicht abgedeckt** |
| npc_met_refused | a reported presence the engine refused (met_*) | 0 | **nicht abgedeckt** |
| arrival_cards | turns with an arrival card NOT YET SHOWN (E2-B R6) | 11 | beobachtet |
| desk_handler | a Guild desk handler who learned his acceptance or turn-in (E2-A) | 0 | **nicht abgedeckt** |
| multi_npc_scenes | replies with two or more people present | 61 | beobachtet |
| shared_travel | people who travelled along with him | 14 | beobachtet |
| agreement_personal | agreements with Alaric as a party (E2-B R7) | 4 | beobachtet |
| agreement_taken_up | an agreement updated or settled in a later turn | 2 | beobachtet |
| agreement_settled | an agreement of his settled | 1 | beobachtet |
| agreement_npc_only | agreements between other people only | 1 | beobachtet |
| agreement_unbound | promise/debt threads stored without parties | 0 | **nicht abgedeckt** |
| agreement_on_card | an open agreement shown whole on a later narrator card (partial: only cut by the card cap) | 0 (4 ?) | **nicht abgedeckt** |
| anchor_stored | a personality anchor stored (E3 R10) | 11 | beobachtet |
| anchor_changed | an anchor changed in a later presence | 6 | beobachtet |
| anchor_refused_first_contact | a trait refused at a first contact | 6 | beobachtet |
| anchor_refused_mood | a mood refused as a trait | 0 | **nicht abgedeckt** |
| anchor_on_card | a stored anchor shown whole on a later narrator card (partial: only cut by the card cap) | 0 (10 ?) | **nicht abgedeckt** |
| pulse_travel | PULSE draws on the road | 20 | beobachtet |
| pulse_pause | PULSE draws while resting or waiting | 8 | beobachtet |
| pulse_scene | PULSE draws in a town or the wild | 88 | beobachtet |
| pulse_dungeon | PULSE draws in a dungeon | 0 | **nicht abgedeckt** |
| pulse_open | open PULSE windows | 15 | beobachtet |
| pulse_interrupt | a rest cut short by PULSE | 2 | beobachtet |
| pulse_wanderer | a dungeon wanderer bound by PULSE | 0 | **nicht abgedeckt** |
| pulse_threat_refused | a new threat the engine refused (pulse/road/envelope/dungeon rules) | 18 | beobachtet |
| quest_completed | Guild contracts completed | 4 | beobachtet |

## Regelverletzungen (automatisch, belastbar)

- **agreement_pc_without_presence** (Zug 162, Nachricht 324): thread.t144.1: Alaric bound as a party while none of its other parties was present — „"Two things!" Whitlow shouted, working his slicker over his head as he went. "The pen gate's hurdle's only dropped in — hold that, or the high flock's out into the rain and the low grass with it! And the yard gate — the wind's for pulling i…“

## NPC

Personen: 21 · Wiederbegegnungen: 17 · gemeinsame Reisen: 14 · Antworten mit ≥ 2 Personen: 61 (höchstens 4) · Ankunftskarten: 11 · Gildenbearbeiter: 0/0

| Person | erster Zug | Spannen | Rückkehr | Anker |
|---|---:|---:|---:|---:|
| clerk (npc.clerkglassmere) | 4 | 4 | 3 | 2 |
| Corren (npc.corren) | 4 | 15 | 3 | 3 |
| miller (npc.miller_glassmere) | 8 | 1 | 0 | 0 |
| Dorn (npc.dorn) | 17 | 1 | 0 | 0 |
| innkeeper (npc.cormorants_keeper) | 27 | 1 | 0 | 0 |
| Marta (npc.marta) | 28 | 2 | 1 | 0 |
| camp man (npc.thin_thief) | 28 | 1 | 0 | 0 |
| healer (npc.healer_cracked_mortar) | 41 | 1 | 0 | 0 |
| shopkeeper (npc.lamp_oil_shop_keeper) | 47 | 1 | 0 | 0 |
| apprentice (npc.apprentice_chalk_boy) | 47 | 1 | 0 | 0 |
| Rook (npc.rook) | 52 | 1 | 0 | 0 |
| Dunmore (npc.dunmore) | 52 | 2 | 1 | 0 |
| patron (npc.thin_man) | 56 | 1 | 0 | 0 |
| Whitlow (npc.whitlow) | 59 | 9 | 4 | 6 |
| healer (npc.apothecary_woman) | 98 | 1 | 0 | 0 |
| shepherd (npc.shepherd) | 115 | 2 | 1 | 0 |
| clerk (npc.desk_clerkglassmereh2x) | 135 | 4 | 3 | 0 |
| Merra (npc.merra) | 152 | 2 | 1 | 0 |
| shepherd (npc.wallwoman) | 154 | 1 | 0 | 0 |
| villager (npc.shrine_lad) | 163 | 0 | 0 | 0 |
| Hedley (npc.hedley) | 208 | 2 | 0 | 0 |

**Wiederbegegnungen**

- Zug 38: Sela — Eintritt ohne `met` — „…p by the hearth, a boy sweeping blood off the flagstones near the trophy racks. Sela was at the desk, ledger in front of her, ink on two fingers. She looked up, then looked at his sleeve, then at him. "You're back early. And—" She was alrea…“
- Zug 50: Sela — Eintritt ohne `met` — „…hearth-side table arguing about a map, and behind the counter, in Guild livery, Sela was stamping something with the concentration of a woman who did not want to be interrupted — until she looked up and was. "The eel man," she said, sealing…“
- Zug 53: Corren — Eintritt ohne `met` — „…chalk was a stub tied to a string beside the slate. Alaric wrote his line under Corren's — *Alaric, Novice — Thin the Downs Wolves, out the north gate at first light. Split the seventy if you're in* — blew the dust off, and took the bench b…“
- Zug 56: Marta — Eintritt ohne `met` — „…wasn't the one who owned the question. He glanced down the counter and called, "Marta — lodging," and went back to his cloth. Marta came out of the kitchen passage wiping her hands, a broad woman with flour to the elbows and the same unhurr…“
- Zug 58: Corren — Eintritt ohne `met` — „…ver a brown-green stream. Mist stood in the hollows, thinning in the first sun. Corren was there before him. The man had a patchwork of leather-scale over quilted wool and a billhook on his downs-work belt, and he came up the track from the…“
- Zug 80: Whitlow — Eintritt ohne `met` — „They went out the way the ridge wanted them to — bent low in the fold, boot by boot along the sheep-cropped turf, the wind still at their backs and the hollow dropping away behind. Corren kept his blade sheathed now and his voice still, mov…“
- Zug 102: Sela — Eintritt ohne `met` — „…and Dunmore sat at it with a bowl of something, boots stretched out, but it was Sela at the front desk who looked up, slow and appraising as ever, her quill still moving as she finished a line. "You again," she said. "That was quick for dow…“
- Zug 103: Dunmore — Eintritt ohne `met` — „…under it," he said, slow as ever. "Fella's particular, is Rook." At the hearth, Dunmore set his bowl down at last. "Particular," he agreed, to nobody, and went back to it. Sela returned behind her desk and looked at Alaric over the slip sti…“
- Zug 115: Whitlow — Eintritt ohne `met` — „…ek. Mind that for tomorrow — a pack short two hands eats more often, not less." Whitlow's steadings showed the peat-smoke window again, and Whitlow himself was in the yard, of a size with the place, turning a whetstone along a scythe blade …“
- Zug 141: clerk — Eintritt ohne `met` — „The coin found no one to land on. Corren was already three streets gone, the meal's account left open behind him, and the woman at the hatch took what was owed with a nod and no arithmetic — the price chalked over the lintel, bread and two …“
- Zug 142: Corren — Eintritt ohne `met` — „…nterest, and went back in with a stack of contract slips. At four by the light, Corren came up the street at his unhurried pace, the bound forearm still in its crook, a fresh shine of camphor fat worked into the bandage. He stopped in the d…“
- Zug 148: clerk — Eintritt ohne `met` — „The hundred paces went through the tail of the evening traffic — a porter with a yoke of water pails, the turnip woman's basket catching Alaric's hip as she swung past, tallow smoke drifting from a chandler's open shutter. Then theGuild doo…“

**Absprachen**

| Thread | Art | Parteien | eröffnet | Verlauf | später aufgegriffen | auf späterer Karte |
|---|---|---|---:|---|---|---|
| Whitlow will keep the flock off the low side and send word to a hedge-priest Glassmere-way | promise | npc.whitlow | 130 | 130:open → 156:open → 160:open | – | – |
| Agreed dawn hunt: Alaric and Whitlow will take the yearling at the funnel mouth at first l | promise | pc, npc.whitlow | 159 | 159:open → 162:open → 183:open | ja | ? |
| Whitlow will ask the shrine lad to carry word now, storm or none; if the lad refuses, he w | promise | pc, npc.whitlow | 162 | 162:open | nein | ? |
| Whitlow names his price for the stitching: "Pay me in yearling" — the dawn hunt at the fun | promise | npc.whitlow, pc | 177 | 177:open | nein | ? |
| Hedley promises Alaric a penny for a witnessed word and a walk fee if he swears the knocki | promise | pc, npc.hedley | 209 | 209:open → 210:resolved | ja | ? |

**Persönlichkeitsanker**

| Zug | Person | Merkmal | Wert | ersetzt | spätere Karte |
|---:|---|---|---|---|---|
| 52 | Sela | voice | slow, appraising, blunt practical advice | nein | nein |
| 77 | Corren | voice | quiet, unhurried speech; reads a fight out loud as a lesson | nein | ? |
| 102 | Sela | voice | plain, unapologetic honesty at the desk; pays on turn-in, not good intentions | ja | ? |
| 117 | Whitlow | manner | speaks slow and plain, like a man reading out a tally at market | nein | ? |
| 119 | Whitlow | voice | slow, deliberate speech | nein | ? |
| 127 | Corren | voice | slow, careful in all his movements, unhurried | ja | ? |
| 131 | Corren | manner | reads sign unhurriedly without stopping, few words | nein | ? |
| 156 | Whitlow | voice | slow, plain, one fact at a time | ja | ? |
| 157 | Whitlow | manner | slow, one fact at a time; judges light like coin | ja | ? |
| 172 | Whitlow | voice | flat, slow speech, one fact at a time | ja | ? |
| 176 | Whitlow | manner | blunt, sure-handed and unhurried at wound work | ja | ? |

**Abgelehnte NPC-Meldungen** (Regel: Anzahl)

anchor_first_contact: 6 · anchor_scope: 8 · anchor_value: 1 · ambient: 2 · npc_presence: 1

## PULSE

Entscheidungen: 116 · offen: 15 · offene je 10 Eingaben: 0.7 · je 8 Spielstunden: 0.9 · Pausen-Folgezüge: 0 · Rast-Unterbrechungen (Korrektur): 0 · gleiche Art kurz hintereinander: 0

| Exposition/Rahmen | Würfe | offen | Arten | Buchungssignal (likely/none; Heuristik) | Weltfolgen / v2-Abdeckung |
|---|---:|---:|---|---|---|
| scene/street | 3 | 0 | – | 0/0 | threads: 0 (3/3 Antworten erfasst), npc_reentries: 1 (3/3 Antworten erfasst) |
| scene/inside | 49 | 2 | trouble 1, life 1 | 2/0 | persons 7, objects 1, places 11, threads: 14 (49/49 Antworten erfasst), npc_reentries: 7 (49/49 Antworten erfasst) |
| travel/travel | 20 | 3 | meeting 2, strange 1 | 3/0 | persons 8, creatures 2, objects 1, places 2, threads: 7 (20/20 Antworten erfasst), npc_reentries: 6 (20/20 Antworten erfasst) |
| pause/wild | 5 | 2 | obstacle 1, danger 1 | 1/1 | persons 1, creatures 4, threads: 2 (5/5 Antworten erfasst), npc_reentries: 1 (5/5 Antworten erfasst) |
| pause/inside | 3 | 0 | – | 0/0 | threads: 1 (3/3 Antworten erfasst), npc_reentries: 0 (3/3 Antworten erfasst) |
| scene/wild | 36 | 8 | strange 3, danger 1, obstacle 1, trace 2, meeting 1 | 6/2 | persons 2, creatures 7, features 1, objects 3, places 4, threads: 45 (36/36 Antworten erfasst), npc_reentries: 2 (36/36 Antworten erfasst) |

**Abgelehnte neue Bedrohungen** (Regel: Anzahl)

attack_commitment: 2 · creature_continuity: 11 · population: 5

## Integration

Extraktion: none 1, applied 182 · Foldfehler: 0 · Verträge aktiv/abgeschlossen: 1/4

Abgelehnte Deltas je Regel: scene_context 53, time_authority 30, schema 22, world_rule 16, no_go 16, standpoint_evidence 14, thread_change 13, regard_evidence 12, offer 12, creature_continuity 11, knowledge_source 10, party_decision 9, anchor_scope 8, anchor_first_contact 6, group_unclear 6

## Zum Review (semantische Zweifelsfälle mit Originalstelle)

**new_world_content_in_closed_window** (15)

- Zug 8 (Nachricht 16): closed window, yet 1 new person(s) (may be his own doing) — „The west gate let him out into morning traffic — carts of turn greens, a boy driving geese, the smell of woodsmoke thinning into wet grass. The water sound grew under the wall: a low, constant chuckle that split off from the town's ditch an…“
- Zug 9 (Nachricht 18): closed window, yet 1 new creature(s) (may be his own doing) — „The wait was long and ordinary. He found a seat of sorts where the bramble thinned against the north bank, close enough to the third leat to hear the water comb through the slats, and the morning went by in birdsong and the far groan of the…“
- Zug 17 (Nachricht 34): closed window, yet 1 new person(s) (may be his own doing) — „The blank slip went into his pouch beside the stamped one, and the Guild's door let the night in — cold, lamplit, smelling of woodsmoke from the supper fires. Anchor Lane turned off the north road between a cooper's yard and a shuttered bak…“
- Zug 47 (Nachricht 94): closed window, yet 2 new person(s) (may be his own doing) — „The keeper uncrossed his arms slowly, like a man deciding whether the question cost him anything. "Delivery marks," he said. "Oil tally." He nodded at the boards as if that explained it, and then, because Alaric had said the work was clean,…“
- Zug 52 (Nachricht 104): closed window, yet 2 new person(s) (may be his own doing) — „Sela glanced past his shoulder at the hall, slow, appraising. "Rook and Dunmore there just came down off a Grotto run — see the crystal dust still on them? — but they're Elite, you're Novice, and the Wolves slip wouldn't be worth their fee …“
- Zug 56 (Nachricht 112): closed window, yet 1 new person(s) (may be his own doing) — „The barman wasn't the one who owned the question. He glanced down the counter and called, "Marta — lodging," and went back to his cloth. Marta came out of the kitchen passage wiping her hands, a broad woman with flour to the elbows and the …“
- Zug 59 (Nachricht 118): closed window, yet 1 new person(s), 2 new creature(s) (may be his own doing) — „"Half each, then." Corren didn't put it to a second vote; the terms were already chalked on the board in Alaric's own hand. He folded the knife away, wiped his mouth, and nodded up the track. "Mist won't hold past midmorning on the ridge. W…“
- Zug 60 (Nachricht 120): closed window, yet 2 new creature(s) (may be his own doing) — „"Guild." Whitlow said it like a weight coming off a rope. He cuffed the deep-voiced dog once, not hard, and both of them sat, though the thin one kept a rumble going in its chest. "I'm Whitlow. Come in the yard, then." The dogs snuffed at t…“
- Zug 62 (Nachricht 124): closed window, yet 1 new creature(s) (may be his own doing) — „"Downstream it is." Corren slipped off to his right along the rim of the hollow, low against the furze, and was soon just a darker patch in the mist above and behind. The stream ran shin-deep over brown pebbles, cold rising off it, and the …“
- Zug 98 (Nachricht 196): closed window, yet 1 new person(s) (may be his own doing) — „The table was trestle-rough and scarred with old heel-marks, and Corren swung up onto it with his good arm and a grunt, legs left hanging while the dogs settled in the doorway behind them, whining at the smell of the shop. The apron-woman r…“
- Zug 135 (Nachricht 270): closed window, yet 1 new person(s) (may be his own doing) — „The skinning took the better part of an hour, working against the day's warmth with the dagger and Corren's knife both. Corren managed his part one-handed, the scored forearm stiffening fast; Alaric did most of the second pelt side while Co…“
- Zug 154 (Nachricht 308): closed window, yet 1 new person(s) (may be his own doing) — „"Kitchen's selling," Merra said, nodding toward the hearth. "Two copper a bowl to non-players of the hall. Porridge, butter if you're quick." The kitchen woman ladled it out without looking up from her own morning loaf — grey porridge, a kn…“
- … 3 weitere in npc-pulse.json

**arrival_named_not_present** (2)

- Zug 11 (Nachricht 22): Sela was on an arrival card and is named in the story, yet did not enter the scene — „…th the day's wet on him and a faint copper smell that followed him to the desk. Sela looked up from a ledger, pen still in hand. Behind her, the board had not grown lonely — two new slips hung where the wolf had been. "Back already?" She sa…“
- Zug 200 (Nachricht 400): Merra was on an arrival card and is named in the story, yet did not enter the scene — „…ow woman with ink to the second knuckle — the same clerk as the day before, not Merra. She looked up from a stack of slips. He laid the contract slip on the counter. The Guild seal on it had turned READY overnight, the enchantment settling …“

**open_window_not_narrated** (3)

- Zug 85 (Nachricht 170): an open strange window with no captured booking signal; manual review required (not an assessment of narration) — „Corren topped up both bottles at the tack-shed trough, thanked Whitlow with a nod that was mostly a tilt of the head, and they went out past the hay cart and left, down the track toward the ridge road with the wind sliding past them down to…“
- Zug 86 (Nachricht 172): an open danger window with no captured booking signal; manual review required (not an assessment of narration) — „Corren read the tilt of the head and fell in behind without a word, and they went down off the skyline the long way — cutting back south through the shallow folds of the turf, using every dip, boots quiet on the springy grass. It cost them …“
- Zug 161 (Nachricht 322): an open obstacle window with no captured booking signal; manual review required (not an assessment of narration) — „Whitlow nodded at the shrine lad errand like a man settling a debt he'd already owed. "I'll find him before the light goes. If he'll carry it, he carries it tonight." As for Corren, he only shook his head. "Haven't seen hide nor hair of him…“

**anchor_use** (11)

- Zug 53 (Nachricht 106): stored voice "slow, appraising, blunt practical advice" (turn 52); narrator card did NOT show it: does the story fit it? — „The chalk was a stub tied to a string beside the slate. Alaric wrote his line under Corren's — *Alaric, Novice — Thin the Downs Wolves, out the north gate at first light. Split the seventy if you're in* — blew the dust off, and took the ben…“
- Zug 78 (Nachricht 156): stored voice "quiet, unhurried speech; reads a fight out loud as a lesson" (turn 77); narrator card not checked (requests missing): does the story fit it? — „Corren didn't answer straight away. He turned his head along the shelf, reading the ground the way he'd read the wolves — the long open slope, the fold of land below, the furze still dark and thick along the stream's far cutting. "Contract …“
- Zug 103 (Nachricht 206): stored voice "plain, unapologetic honesty at the desk; pays on turn-in, not good intentions" (turn 102); narrator card not checked (requests missing): does the story fit it? — „Sela took up the chalk, weighed it a moment, and didn't move. "There's already a line under the downs notice in your hand," she said. "Day before yesterday. 'Alaric, Novice — out the north gate at first light.'" She read it off the board wi…“
- Zug 118 (Nachricht 236): stored manner "speaks slow and plain, like a man reading out a tally at market" (turn 117); narrator card not checked (requests missing): does the story fit it? — „Whitlow looked at the hand waiting on the coin, then at the man it belonged to, and gave the tally one last time with the coin word in it, slow as a bell counting. "Four copper," he said. "Four copper the lot — the loft above the barn for t…“
- Zug 122 (Nachricht 244): stored voice "slow, deliberate speech" (turn 119); narrator card not checked (requests missing): does the story fit it? — „…rs, pressed square into the callused palm before it could draw back again — and Whitlow's fingers closed over them. He looked at his own fist for a moment, the way a man looks at a stone he meant to skip and didn't. Then, slow as ever, he n…“
- Zug 128 (Nachricht 256): stored voice "slow, careful in all his movements, unhurried" (turn 127); narrator card not checked (requests missing): does the story fit it? — „…made it had come down the den-road and stopped at the bowl's low point and sat. Corren tossed a pebble. It landed just short of the boundary and lay there, and nothing happened, and somehow that was less settling than the alternative. "See …“
- Zug 132 (Nachricht 264): stored manner "reads sign unhurriedly without stopping, few words" (turn 131); narrator card not checked (requests missing): does the story fit it? — „Corren split from him without a word, dropping along the shelf edge the way a man walks when he means to be the last thing heard — heel first, reading each step. At the top of the south brake he found his ground: a wind-bent hawthorn for a …“
- Zug 157 (Nachricht 314): stored voice "slow, plain, one fact at a time" (turn 156); narrator card not checked (requests missing): does the story fit it? — „"Terms after, then. I'll not haggle a man on an empty stomach in his own yard." Whitlow said it the way he said everything, slow and one fact at a time, and then he was moving. He went back into the byre and came out with a crook of his own…“
- Zug 158 (Nachricht 316): stored manner "slow, one fact at a time; judges light like coin" (turn 157); narrator card not checked (requests missing): does the story fit it? — „The climb to the west rim was twenty minutes of wind and sheep-cropped turf, Whitlow setting the pace with his crook and saying nothing until they reached the shelf edge and the ground opened below them. Then he stopped and did not come fur…“
- Zug 173 (Nachricht 346): stored voice "flat, slow speech, one fact at a time" (turn 172); narrator card not checked (requests missing): does the story fit it? — „…othing filled it now but the mud where the digger lay. Out past the rail's end, Whitlow's staff rang off something in the dark — a hard iron crack, once, then the sound of a big body turning — and rain and the dogs' hammering filled the pen…“
- Zug 177 (Nachricht 354): stored manner "blunt, sure-handed and unhurried at wound work" (turn 176); narrator card not checked (requests missing): does the story fit it? — „Whitlow grunted at the thanks without looking up from the needle, threading it back into a spool by the fire. "Save the words," he said. "Pay me in yearling." The stool held Alaric through the small hours in fits — the stitches pulling each…“

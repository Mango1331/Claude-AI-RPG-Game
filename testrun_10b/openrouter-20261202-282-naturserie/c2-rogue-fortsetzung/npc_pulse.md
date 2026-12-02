# NPC/PULSE-Auswertung – 20261202-035459Z-npc_pulse_test

> Automatisch aus den gespeicherten Chatrecords, Events und Requests, ohne Modellaufruf. Regelverletzungen nur, wo die Records sie sicher tragen; semantische Zweifelsfälle stehen mit Originalstelle unter „Zum Review“. Nicht erreichte Testziele sind **fehlende Abdeckung**, weder bestanden noch fehlgeschlagen.

## Abdeckung

| Testziel | Bedeutung | Anzahl | Status |
|---|---|---:|---|
| npc_first_meetings | people met for the first time | 17 | beobachtet |
| npc_returns | a known person present again in a later presence (E2-A) | 9 | beobachtet |
| npc_return_met | a return the extractor reported as met and the engine took | 0 | **nicht abgedeckt** |
| npc_met_refused | a reported presence the engine refused (met_*) | 0 | **nicht abgedeckt** |
| arrival_cards | turns with an arrival card NOT YET SHOWN (E2-B R6) | 5 | beobachtet |
| desk_handler | a Guild desk handler who learned his acceptance or turn-in (E2-A) | 0 | **nicht abgedeckt** |
| multi_npc_scenes | replies with two or more people present | 53 | beobachtet |
| shared_travel | people who travelled along with him | 11 | beobachtet |
| agreement_personal | agreements with Alaric as a party (E2-B R7) | 0 | **nicht abgedeckt** |
| agreement_taken_up | an agreement updated or settled in a later turn | 0 | **nicht abgedeckt** |
| agreement_settled | an agreement of his settled | 0 | **nicht abgedeckt** |
| agreement_npc_only | agreements between other people only | 1 | beobachtet |
| agreement_unbound | promise/debt threads stored without parties | 0 | **nicht abgedeckt** |
| agreement_on_card | an open agreement shown whole on a later narrator card (partial: only cut by the card cap) | 0 | **nicht abgedeckt** |
| anchor_stored | a personality anchor stored (E3 R10) | 7 | beobachtet |
| anchor_changed | an anchor changed in a later presence | 2 | beobachtet |
| anchor_refused_first_contact | a trait refused at a first contact | 5 | beobachtet |
| anchor_refused_mood | a mood refused as a trait | 0 | **nicht abgedeckt** |
| anchor_on_card | a stored anchor shown whole on a later narrator card (partial: only cut by the card cap) | 0 (6 ?) | **nicht abgedeckt** |
| pulse_travel | PULSE draws on the road | 15 | beobachtet |
| pulse_pause | PULSE draws while resting or waiting | 4 | beobachtet |
| pulse_scene | PULSE draws in a town or the wild | 60 | beobachtet |
| pulse_dungeon | PULSE draws in a dungeon | 0 | **nicht abgedeckt** |
| pulse_open | open PULSE windows | 10 | beobachtet |
| pulse_interrupt | a rest cut short by PULSE | 0 | **nicht abgedeckt** |
| pulse_wanderer | a dungeon wanderer bound by PULSE | 0 | **nicht abgedeckt** |
| pulse_threat_refused | a new threat the engine refused (pulse/road/envelope/dungeon rules) | 15 | beobachtet |
| quest_completed | Guild contracts completed | 3 | beobachtet |

## Regelverletzungen (automatisch, belastbar)

Keine gefunden.

## NPC

Personen: 17 · Wiederbegegnungen: 9 · gemeinsame Reisen: 11 · Antworten mit ≥ 2 Personen: 53 (höchstens 4) · Ankunftskarten: 5 · Gildenbearbeiter: 0/0

| Person | erster Zug | Spannen | Rückkehr | Anker |
|---|---:|---:|---:|---:|
| clerk (npc.clerkglassmere) | 4 | 4 | 3 | 2 |
| Corren (npc.corren) | 4 | 14 | 2 | 3 |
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
| Whitlow (npc.whitlow) | 59 | 5 | 2 | 2 |
| healer (npc.apothecary_woman) | 98 | 1 | 0 | 0 |
| shepherd (npc.shepherd) | 115 | 0 | 0 | 0 |
| clerk (npc.desk_clerkglassmereh2x) | 135 | 1 | 0 | 0 |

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

**Absprachen**

| Thread | Art | Parteien | eröffnet | Verlauf | später aufgegriffen | auf späterer Karte |
|---|---|---|---:|---|---|---|
| Whitlow will keep the flock off the low side and send word to a hedge-priest Glassmere-way | promise | npc.whitlow | 130 | 130:open | – | – |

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

**Abgelehnte NPC-Meldungen** (Regel: Anzahl)

anchor_first_contact: 5 · anchor_scope: 5 · ambient: 1 · npc_presence: 1

## PULSE

Entscheidungen: 79 · offen: 10 · offene je 10 Eingaben: 0.7 · je 8 Spielstunden: 0.9 · Pausen-Folgezüge: 0 · Rast-Unterbrechungen (Korrektur): 0 · gleiche Art kurz hintereinander: 0

| Exposition/Rahmen | Würfe | offen | Arten | Buchungssignal (likely/none; Heuristik) | Weltfolgen / v2-Abdeckung |
|---|---:|---:|---|---|---|
| scene/street | 1 | 0 | – | 0/0 | threads: 0 (1/1 Antworten erfasst), npc_reentries: 0 (1/1 Antworten erfasst) |
| scene/inside | 38 | 2 | trouble 1, life 1 | 2/0 | persons 7, places 10, threads: 8 (38/38 Antworten erfasst), npc_reentries: 4 (38/38 Antworten erfasst) |
| travel/travel | 15 | 3 | meeting 2, strange 1 | 3/0 | persons 7, creatures 2, places 1, threads: 3 (15/15 Antworten erfasst), npc_reentries: 3 (15/15 Antworten erfasst) |
| pause/wild | 2 | 0 | – | 0/0 | creatures 1, threads: 0 (2/2 Antworten erfasst), npc_reentries: 0 (2/2 Antworten erfasst) |
| pause/inside | 2 | 0 | – | 0/0 | threads: 1 (2/2 Antworten erfasst), npc_reentries: 0 (2/2 Antworten erfasst) |
| scene/wild | 21 | 5 | strange 2, danger 1, obstacle 1, trace 1 | 3/2 | persons 1, creatures 5, features 1, objects 2, places 1, threads: 20 (21/21 Antworten erfasst), npc_reentries: 1 (21/21 Antworten erfasst) |

**Abgelehnte neue Bedrohungen** (Regel: Anzahl)

attack_commitment: 2 · creature_continuity: 10 · population: 3

## Integration

Extraktion: none 1, applied 120 · Foldfehler: 0 · Verträge aktiv/abgeschlossen: 0/3

Abgelehnte Deltas je Regel: scene_context 42, time_authority 19, schema 18, offer 12, world_rule 11, regard_evidence 10, creature_continuity 10, no_go 9, standpoint_evidence 8, thread_change 6, party_decision 6, knowledge_source 5, anchor_first_contact 5, anchor_scope 5, group_unclear 4

## Zum Review (semantische Zweifelsfälle mit Originalstelle)

**new_world_content_in_closed_window** (11)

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

**arrival_named_not_present** (1)

- Zug 11 (Nachricht 22): Sela was on an arrival card and is named in the story, yet did not enter the scene — „…th the day's wet on him and a faint copper smell that followed him to the desk. Sela looked up from a ledger, pen still in hand. Behind her, the board had not grown lonely — two new slips hung where the wolf had been. "Back already?" She sa…“

**open_window_not_narrated** (2)

- Zug 85 (Nachricht 170): an open strange window with no captured booking signal; manual review required (not an assessment of narration) — „Corren topped up both bottles at the tack-shed trough, thanked Whitlow with a nod that was mostly a tilt of the head, and they went out past the hay cart and left, down the track toward the ridge road with the wind sliding past them down to…“
- Zug 86 (Nachricht 172): an open danger window with no captured booking signal; manual review required (not an assessment of narration) — „Corren read the tilt of the head and fell in behind without a word, and they went down off the skyline the long way — cutting back south through the shallow folds of the turf, using every dip, boots quiet on the springy grass. It cost them …“

**anchor_use** (7)

- Zug 53 (Nachricht 106): stored voice "slow, appraising, blunt practical advice" (turn 52); narrator card did NOT show it: does the story fit it? — „The chalk was a stub tied to a string beside the slate. Alaric wrote his line under Corren's — *Alaric, Novice — Thin the Downs Wolves, out the north gate at first light. Split the seventy if you're in* — blew the dust off, and took the ben…“
- Zug 78 (Nachricht 156): stored voice "quiet, unhurried speech; reads a fight out loud as a lesson" (turn 77); narrator card not checked (requests missing): does the story fit it? — „Corren didn't answer straight away. He turned his head along the shelf, reading the ground the way he'd read the wolves — the long open slope, the fold of land below, the furze still dark and thick along the stream's far cutting. "Contract …“
- Zug 103 (Nachricht 206): stored voice "plain, unapologetic honesty at the desk; pays on turn-in, not good intentions" (turn 102); narrator card not checked (requests missing): does the story fit it? — „Sela took up the chalk, weighed it a moment, and didn't move. "There's already a line under the downs notice in your hand," she said. "Day before yesterday. 'Alaric, Novice — out the north gate at first light.'" She read it off the board wi…“
- Zug 118 (Nachricht 236): stored manner "speaks slow and plain, like a man reading out a tally at market" (turn 117); narrator card not checked (requests missing): does the story fit it? — „Whitlow looked at the hand waiting on the coin, then at the man it belonged to, and gave the tally one last time with the coin word in it, slow as a bell counting. "Four copper," he said. "Four copper the lot — the loft above the barn for t…“
- Zug 122 (Nachricht 244): stored voice "slow, deliberate speech" (turn 119); narrator card not checked (requests missing): does the story fit it? — „…rs, pressed square into the callused palm before it could draw back again — and Whitlow's fingers closed over them. He looked at his own fist for a moment, the way a man looks at a stone he meant to skip and didn't. Then, slow as ever, he n…“
- Zug 128 (Nachricht 256): stored voice "slow, careful in all his movements, unhurried" (turn 127); narrator card not checked (requests missing): does the story fit it? — „…made it had come down the den-road and stopped at the bowl's low point and sat. Corren tossed a pebble. It landed just short of the boundary and lay there, and nothing happened, and somehow that was less settling than the alternative. "See …“
- Zug 132 (Nachricht 264): stored manner "reads sign unhurriedly without stopping, few words" (turn 131); narrator card not checked (requests missing): does the story fit it? — „Corren split from him without a word, dropping along the shelf edge the way a man walks when he means to be the last thing heard — heel first, reading each step. At the top of the south brake he found his ground: a wind-bent hawthorn for a …“

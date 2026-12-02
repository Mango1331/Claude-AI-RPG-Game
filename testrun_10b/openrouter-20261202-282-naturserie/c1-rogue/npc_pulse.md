# NPC/PULSE-Auswertung – 20261202-023600Z-npc_pulse_test

> Automatisch aus den gespeicherten Chatrecords, Events und Requests, ohne Modellaufruf. Regelverletzungen nur, wo die Records sie sicher tragen; semantische Zweifelsfälle stehen mit Originalstelle unter „Zum Review“. Nicht erreichte Testziele sind **fehlende Abdeckung**, weder bestanden noch fehlgeschlagen.

## Abdeckung

| Testziel | Bedeutung | Anzahl | Status |
|---|---|---:|---|
| npc_first_meetings | people met for the first time | 14 | beobachtet |
| npc_returns | a known person present again in a later presence (E2-A) | 5 | beobachtet |
| npc_return_met | a return the extractor reported as met and the engine took | 0 | **nicht abgedeckt** |
| npc_met_refused | a reported presence the engine refused (met_*) | 0 | **nicht abgedeckt** |
| arrival_cards | turns with an arrival card NOT YET SHOWN (E2-B R6) | 3 | beobachtet |
| desk_handler | a Guild desk handler who learned his acceptance or turn-in (E2-A) | 0 | **nicht abgedeckt** |
| multi_npc_scenes | replies with two or more people present | 16 | beobachtet |
| shared_travel | people who travelled along with him | 2 | beobachtet |
| agreement_personal | agreements with Alaric as a party (E2-B R7) | 0 | **nicht abgedeckt** |
| agreement_taken_up | an agreement updated or settled in a later turn | 0 | **nicht abgedeckt** |
| agreement_settled | an agreement of his settled | 0 | **nicht abgedeckt** |
| agreement_npc_only | agreements between other people only | 0 | **nicht abgedeckt** |
| agreement_unbound | promise/debt threads stored without parties | 0 | **nicht abgedeckt** |
| agreement_on_card | an open agreement shown whole on a later narrator card (partial: only cut by the card cap) | 0 | **nicht abgedeckt** |
| anchor_stored | a personality anchor stored (E3 R10) | 1 | beobachtet |
| anchor_changed | an anchor changed in a later presence | 0 | **nicht abgedeckt** |
| anchor_refused_first_contact | a trait refused at a first contact | 3 | beobachtet |
| anchor_refused_mood | a mood refused as a trait | 0 | **nicht abgedeckt** |
| anchor_on_card | a stored anchor shown whole on a later narrator card (partial: only cut by the card cap) | 1 | beobachtet |
| pulse_travel | PULSE draws on the road | 9 | beobachtet |
| pulse_pause | PULSE draws while resting or waiting | 3 | beobachtet |
| pulse_scene | PULSE draws in a town or the wild | 29 | beobachtet |
| pulse_dungeon | PULSE draws in a dungeon | 0 | **nicht abgedeckt** |
| pulse_open | open PULSE windows | 4 | beobachtet |
| pulse_interrupt | a rest cut short by PULSE | 0 | **nicht abgedeckt** |
| pulse_wanderer | a dungeon wanderer bound by PULSE | 0 | **nicht abgedeckt** |
| pulse_threat_refused | a new threat the engine refused (pulse/road/envelope/dungeon rules) | 4 | beobachtet |
| quest_completed | Guild contracts completed | 2 | beobachtet |

## Regelverletzungen (automatisch, belastbar)

Keine gefunden.

## NPC

Personen: 14 · Wiederbegegnungen: 5 · gemeinsame Reisen: 2 · Antworten mit ≥ 2 Personen: 16 (höchstens 4) · Ankunftskarten: 3 · Gildenbearbeiter: 0/0

| Person | erster Zug | Spannen | Rückkehr | Anker |
|---|---:|---:|---:|---:|
| clerk (npc.clerkglassmere) | 4 | 3 | 2 | 1 |
| Corren (npc.corren) | 4 | 5 | 2 | 0 |
| miller (npc.miller_glassmere) | 8 | 1 | 0 | 0 |
| Dorn (npc.dorn) | 17 | 1 | 0 | 0 |
| innkeeper (npc.cormorants_keeper) | 27 | 1 | 0 | 0 |
| Marta (npc.marta) | 28 | 2 | 1 | 0 |
| camp man (npc.thin_thief) | 28 | 1 | 0 | 0 |
| healer (npc.healer_cracked_mortar) | 41 | 1 | 0 | 0 |
| shopkeeper (npc.lamp_oil_shop_keeper) | 47 | 1 | 0 | 0 |
| apprentice (npc.apprentice_chalk_boy) | 47 | 1 | 0 | 0 |
| Rook (npc.rook) | 52 | 1 | 0 | 0 |
| Dunmore (npc.dunmore) | 52 | 1 | 0 | 0 |
| patron (npc.thin_man) | 56 | 1 | 0 | 0 |
| Whitlow (npc.whitlow) | 59 | 1 | 0 | 0 |

**Wiederbegegnungen**

- Zug 38: Sela — Eintritt ohne `met` — „…p by the hearth, a boy sweeping blood off the flagstones near the trophy racks. Sela was at the desk, ledger in front of her, ink on two fingers. She looked up, then looked at his sleeve, then at him. "You're back early. And—" She was alrea…“
- Zug 50: Sela — Eintritt ohne `met` — „…hearth-side table arguing about a map, and behind the counter, in Guild livery, Sela was stamping something with the concentration of a woman who did not want to be interrupted — until she looked up and was. "The eel man," she said, sealing…“
- Zug 53: Corren — Eintritt ohne `met` — „…chalk was a stub tied to a string beside the slate. Alaric wrote his line under Corren's — *Alaric, Novice — Thin the Downs Wolves, out the north gate at first light. Split the seventy if you're in* — blew the dust off, and took the bench b…“
- Zug 56: Marta — Eintritt ohne `met` — „…wasn't the one who owned the question. He glanced down the counter and called, "Marta — lodging," and went back to his cloth. Marta came out of the kitchen passage wiping her hands, a broad woman with flour to the elbows and the same unhurr…“
- Zug 58: Corren — Eintritt ohne `met` — „…ver a brown-green stream. Mist stood in the hollows, thinning in the first sun. Corren was there before him. The man had a patchwork of leather-scale over quilted wool and a billhook on his downs-work belt, and he came up the track from the…“

**Persönlichkeitsanker**

| Zug | Person | Merkmal | Wert | ersetzt | spätere Karte |
|---:|---|---|---|---|---|
| 52 | Sela | voice | slow, appraising, blunt practical advice | nein | voll (Zug 53) |

**Abgelehnte NPC-Meldungen** (Regel: Anzahl)

anchor_first_contact: 3 · ambient: 1

## PULSE

Entscheidungen: 41 · offen: 4 · offene je 10 Eingaben: 0.6 · je 8 Spielstunden: 0.5 · Pausen-Folgezüge: 0 · Rast-Unterbrechungen (Korrektur): 0 · gleiche Art kurz hintereinander: 0

| Exposition/Rahmen | Würfe | offen | Arten | Buchungssignal (likely/none; Heuristik) | Weltfolgen / v2-Abdeckung |
|---|---:|---:|---|---|---|
| scene/street | 1 | 0 | – | 0/0 | threads: 0 (1/1 Antworten erfasst), npc_reentries: 0 (1/1 Antworten erfasst) |
| scene/inside | 26 | 2 | trouble 1, life 1 | 2/0 | persons 7, places 8, threads: 6 (26/26 Antworten erfasst), npc_reentries: 3 (26/26 Antworten erfasst) |
| travel/travel | 9 | 2 | meeting 1, strange 1 | 2/0 | persons 5, creatures 2, threads: 2 (9/9 Antworten erfasst), npc_reentries: 1 (9/9 Antworten erfasst) |
| pause/wild | 1 | 0 | – | 0/0 | creatures 1, threads: 0 (1/1 Antworten erfasst), npc_reentries: 0 (1/1 Antworten erfasst) |
| pause/inside | 2 | 0 | – | 0/0 | threads: 1 (2/2 Antworten erfasst), npc_reentries: 0 (2/2 Antworten erfasst) |
| scene/wild | 2 | 0 | – | 0/0 | creatures 3, places 1, threads: 4 (2/2 Antworten erfasst), npc_reentries: 1 (2/2 Antworten erfasst) |

**Abgelehnte neue Bedrohungen** (Regel: Anzahl)

attack_commitment: 1 · creature_continuity: 3

## Integration

Extraktion: none 1, applied 60 · Foldfehler: 0 · Verträge aktiv/abgeschlossen: 1/2

Abgelehnte Deltas je Regel: scene_context 8, offer 5, world_rule 4, regard_evidence 4, anchor_first_contact 3, time_authority 3, thread_change 3, party_decision 3, schema 3, creature_continuity 3, standpoint_evidence 2, knowledge_source 2, gear_offer 2, pc_inventory 2, group_unclear 2

## Zum Review (semantische Zweifelsfälle mit Originalstelle)

**new_world_content_in_closed_window** (9)

- Zug 8 (Nachricht 16): closed window, yet 1 new person(s) (may be his own doing) — „The west gate let him out into morning traffic — carts of turn greens, a boy driving geese, the smell of woodsmoke thinning into wet grass. The water sound grew under the wall: a low, constant chuckle that split off from the town's ditch an…“
- Zug 9 (Nachricht 18): closed window, yet 1 new creature(s) (may be his own doing) — „The wait was long and ordinary. He found a seat of sorts where the bramble thinned against the north bank, close enough to the third leat to hear the water comb through the slats, and the morning went by in birdsong and the far groan of the…“
- Zug 17 (Nachricht 34): closed window, yet 1 new person(s) (may be his own doing) — „The blank slip went into his pouch beside the stamped one, and the Guild's door let the night in — cold, lamplit, smelling of woodsmoke from the supper fires. Anchor Lane turned off the north road between a cooper's yard and a shuttered bak…“
- Zug 47 (Nachricht 94): closed window, yet 2 new person(s) (may be his own doing) — „The keeper uncrossed his arms slowly, like a man deciding whether the question cost him anything. "Delivery marks," he said. "Oil tally." He nodded at the boards as if that explained it, and then, because Alaric had said the work was clean,…“
- Zug 52 (Nachricht 104): closed window, yet 2 new person(s) (may be his own doing) — „Sela glanced past his shoulder at the hall, slow, appraising. "Rook and Dunmore there just came down off a Grotto run — see the crystal dust still on them? — but they're Elite, you're Novice, and the Wolves slip wouldn't be worth their fee …“
- Zug 56 (Nachricht 112): closed window, yet 1 new person(s) (may be his own doing) — „The barman wasn't the one who owned the question. He glanced down the counter and called, "Marta — lodging," and went back to his cloth. Marta came out of the kitchen passage wiping her hands, a broad woman with flour to the elbows and the …“
- Zug 59 (Nachricht 118): closed window, yet 1 new person(s), 2 new creature(s) (may be his own doing) — „"Half each, then." Corren didn't put it to a second vote; the terms were already chalked on the board in Alaric's own hand. He folded the knife away, wiped his mouth, and nodded up the track. "Mist won't hold past midmorning on the ridge. W…“
- Zug 60 (Nachricht 120): closed window, yet 2 new creature(s) (may be his own doing) — „"Guild." Whitlow said it like a weight coming off a rope. He cuffed the deep-voiced dog once, not hard, and both of them sat, though the thin one kept a rumble going in its chest. "I'm Whitlow. Come in the yard, then." The dogs snuffed at t…“
- Zug 62 (Nachricht 124): closed window, yet 1 new creature(s) (may be his own doing) — „"Downstream it is." Corren slipped off to his right along the rim of the hollow, low against the furze, and was soon just a darker patch in the mist above and behind. The stream ran shin-deep over brown pebbles, cold rising off it, and the …“

**arrival_named_not_present** (1)

- Zug 11 (Nachricht 22): Sela was on an arrival card and is named in the story, yet did not enter the scene — „…th the day's wet on him and a faint copper smell that followed him to the desk. Sela looked up from a ledger, pen still in hand. Behind her, the board had not grown lonely — two new slips hung where the wolf had been. "Back already?" She sa…“

**anchor_use** (1)

- Zug 53 (Nachricht 106): stored voice "slow, appraising, blunt practical advice" (turn 52); narrator card showed it whole (turn 53): does the story fit it? — „The chalk was a stub tied to a string beside the slate. Alaric wrote his line under Corren's — *Alaric, Novice — Thin the Downs Wolves, out the north gate at first light. Split the seventy if you're in* — blew the dust off, and took the ben…“

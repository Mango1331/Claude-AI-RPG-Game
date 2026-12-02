# NPC/PULSE-Auswertung – 20261202-021040Z-npc_pulse_test

> Automatisch aus den gespeicherten Chatrecords, Events und Requests, ohne Modellaufruf. Regelverletzungen nur, wo die Records sie sicher tragen; semantische Zweifelsfälle stehen mit Originalstelle unter „Zum Review“. Nicht erreichte Testziele sind **fehlende Abdeckung**, weder bestanden noch fehlgeschlagen.

## Abdeckung

| Testziel | Bedeutung | Anzahl | Status |
|---|---|---:|---|
| npc_first_meetings | people met for the first time | 12 | beobachtet |
| npc_returns | a known person present again in a later presence (E2-A) | 4 | beobachtet |
| npc_return_met | a return the extractor reported as met and the engine took | 0 | **nicht abgedeckt** |
| npc_met_refused | a reported presence the engine refused (met_*) | 0 | **nicht abgedeckt** |
| arrival_cards | turns with an arrival card NOT YET SHOWN (E2-B R6) | 4 | beobachtet |
| desk_handler | a Guild desk handler who learned his acceptance or turn-in (E2-A) | 0 | **nicht abgedeckt** |
| multi_npc_scenes | replies with two or more people present | 17 | beobachtet |
| shared_travel | people who travelled along with him | 13 | beobachtet |
| agreement_personal | agreements with Alaric as a party (E2-B R7) | 3 | beobachtet |
| agreement_taken_up | an agreement updated or settled in a later turn | 2 | beobachtet |
| agreement_settled | an agreement of his settled | 1 | beobachtet |
| agreement_npc_only | agreements between other people only | 0 | **nicht abgedeckt** |
| agreement_unbound | promise/debt threads stored without parties | 0 | **nicht abgedeckt** |
| agreement_on_card | an open agreement shown whole on a later narrator card (partial: only cut by the card cap) | 2 (+1 nur gekürzt) | beobachtet |
| anchor_stored | a personality anchor stored (E3 R10) | 1 | beobachtet |
| anchor_changed | an anchor changed in a later presence | 0 | **nicht abgedeckt** |
| anchor_refused_first_contact | a trait refused at a first contact | 2 | beobachtet |
| anchor_refused_mood | a mood refused as a trait | 0 | **nicht abgedeckt** |
| anchor_on_card | a stored anchor shown whole on a later narrator card (partial: only cut by the card cap) | 0 | **nicht abgedeckt** |
| pulse_travel | PULSE draws on the road | 2 | beobachtet |
| pulse_pause | PULSE draws while resting or waiting | 1 | beobachtet |
| pulse_scene | PULSE draws in a town or the wild | 33 | beobachtet |
| pulse_dungeon | PULSE draws in a dungeon | 2 | beobachtet |
| pulse_open | open PULSE windows | 5 | beobachtet |
| pulse_interrupt | a rest cut short by PULSE | 0 | **nicht abgedeckt** |
| pulse_wanderer | a dungeon wanderer bound by PULSE | 0 | **nicht abgedeckt** |
| pulse_threat_refused | a new threat the engine refused (pulse/road/envelope/dungeon rules) | 1 | beobachtet |
| quest_completed | Guild contracts completed | 2 | beobachtet |

## Regelverletzungen (automatisch, belastbar)

Keine gefunden.

## NPC

Personen: 12 · Wiederbegegnungen: 4 · gemeinsame Reisen: 13 · Antworten mit ≥ 2 Personen: 17 (höchstens 3) · Ankunftskarten: 4 · Gildenbearbeiter: 0/0

| Person | erster Zug | Spannen | Rückkehr | Anker |
|---|---:|---:|---:|---:|
| driver (npc.gate_driver) | 3 | 1 | 0 | 0 |
| guard (npc.watchman_gate) | 8 | 1 | 0 | 0 |
| clerk (npc.glassmere_clerk) | 9 | 1 | 0 | 0 |
| villager (npc.villager) | 17 | 0 | 0 | 0 |
| butcher (npc.butcher) | 17 | 2 | 1 | 0 |
| guard (npc.watchman_verge) | 23 | 6 | 2 | 1 |
| miller (npc.miller_fenmill) | 36 | 1 | 0 | 0 |
| Dervin (npc.dervin) | 42 | 13 | 0 | 0 |
| rack-keeper (npc.rack_keeper) | 44 | 0 | 0 | 0 |
| guard (npc.grotto_warden) | 44 | 1 | 0 | 0 |
| warden (npc.warden) | 60 | 2 | 1 | 0 |
| miller (npc.miller) | 61 | 1 | 0 | 0 |

**Wiederbegegnungen**

- Zug 32: butcher — Eintritt ohne `met` — „The walk back was easy enough, though the drizzle thickened as he went, beading on the staff's head and running down the wood. The bite on his forearm throbbed with every step, the teeth marks stiffening as the morning warmed, and by the ti…“
- Zug 36: Osric — Eintritt ohne `met` — „…guess since the flood." She wiped her hands on her apron and came to the gate. "Osric's my husband — he'll be the one to sign your slip. He's up on the gatehouse now, having a look himself." She pointed, and there was a man on the scaffoldi…“
- Zug 61: Osric — Eintritt ohne `met` — „…f the doorway before either of them knocked — a wide man floured to the elbows, Osric somewhere behind him saying something about the morning's grind. "Ha!" the Miller said, before any greeting. He had the warden's trick of counting people …“
- Zug 68: warden — Eintritt ohne `met` — „The mill road climbed out of the mist a half-mile up, and by the time the sun found it the fields were steaming on either side and the Grotto hill sat ahead of them with its cleft a dark line under the morning — daylight doing exactly what …“

**Absprachen**

| Thread | Art | Parteien | eröffnet | Verlauf | später aufgegriffen | auf späterer Karte |
|---|---|---|---:|---|---|---|
| Osric agrees to walk out to the flooded crossing with Alaric once the dog cull is done: he | promise | pc, npc.watchman_verge | 28 | 28:open → 29:open | ja | voll (Zug 31) |
| The Miller offers Alaric dinner whenever he passes this way — 'you've earned your dinner w | promise | npc.miller_fenmill, pc | 38 | 38:open | nein | voll (Zug 39) |
| Osric agreed to walk the tailrace with Alaric at first light to look at the lit water; the | promise | pc, npc.watchman_verge | 63 | 63:open → 65:resolved | ja | gekürzt (Zug 64) |

**Persönlichkeitsanker**

| Zug | Person | Merkmal | Wert | ersetzt | spätere Karte |
|---:|---|---|---|---|---|
| 64 | Osric | manner | closes a thing like a ledger and states terms plainly, with times and conditions | nein | nein |

**Abgelehnte NPC-Meldungen** (Regel: Anzahl)

anchor_first_contact: 2 · ambient: 1

## PULSE

Entscheidungen: 38 · offen: 5 · offene je 10 Eingaben: 0.7 · je 8 Spielstunden: 1.3 · Pausen-Folgezüge: 0 · Rast-Unterbrechungen (Korrektur): 0 · gleiche Art kurz hintereinander: 0

| Exposition/Rahmen | Würfe | offen | Arten | Buchungssignal (likely/none; Heuristik) | Weltfolgen / v2-Abdeckung |
|---|---:|---:|---|---|---|
| scene/street | 10 | 2 | trace 1, life 1 | 2/0 | persons 3, creatures 1, objects 1, places 2, threads: 6 (10/10 Antworten erfasst), npc_reentries: 1 (10/10 Antworten erfasst) |
| scene/inside | 15 | 0 | – | 0/0 | persons 1, objects 1, places 1, threads: 13 (15/15 Antworten erfasst), npc_reentries: 0 (15/15 Antworten erfasst) |
| travel/travel | 2 | 0 | – | 0/0 | persons 3, threads: 1 (2/2 Antworten erfasst), npc_reentries: 1 (2/2 Antworten erfasst) |
| scene/dungeon | 2 | 0 | – | 0/0 | threads: 0 (2/2 Antworten erfasst), npc_reentries: 1 (2/2 Antworten erfasst) |
| scene/wild | 8 | 3 | strange 1, trace 1, meeting 1 | 3/0 | persons 1, threads: 8 (8/8 Antworten erfasst), npc_reentries: 1 (8/8 Antworten erfasst) |
| pause/wild | 1 | 0 | – | 0/0 | threads: 2 (1/1 Antworten erfasst), npc_reentries: 0 (1/1 Antworten erfasst) |

**Abgelehnte neue Bedrohungen** (Regel: Anzahl)

attack_commitment: 1

## Integration

Extraktion: none 1, applied 61 · Foldfehler: 0 · Verträge aktiv/abgeschlossen: 1/2

Abgelehnte Deltas je Regel: thread_change 10, schema 10, world_rule 8, regard_evidence 7, scene_context 5, time_authority 3, travel_time 2, knowledge_source 2, anchor_first_contact 2, engine_owned_memory 2, engine_owned_fact 2, dungeon_way 2, ambient 1, guild_canon_price 1, standpoint_evidence 1

## Zum Review (semantische Zweifelsfälle mit Originalstelle)

**new_world_content_in_closed_window** (5)

- Zug 9 (Nachricht 18): closed window, yet 1 new person(s) (may be his own doing) — „The cup wasn't there to receive it — or rather, it was, but Alaric's fingers found no loose copper at his belt where he'd thought it pinched; the coin sat still inside his pouch, and the toll table slid past on his left with its empty cup a…“
- Zug 36 (Nachricht 72): closed window, yet 1 new person(s) (may be his own doing) — „The road downriver from Glassmere followed the water the whole way, a cart-track worn to mud at the edges with the flood's aftermath. Twice he passed farm carts loaded with fence rails for repair, and once a boy driving geese who gave the s…“
- Zug 42 (Nachricht 84): closed window, yet 1 new person(s) (may be his own doing) — „Maren carried the slip back to the counter, wrote his name against the line, and stamped it — the thump twice, same as before. "Glimmerdeep Grotto, level one, active." She handed it over: plain paper, Guild seal at the foot, the ink still s…“
- Zug 44 (Nachricht 88): closed window, yet 2 new person(s) (may be his own doing) — „The shake was quick and dry, and Dervin said, "Dervin," again, as if the name had to be earned twice. They collected the boathook's business first — the rack-keeper by the race took the hook back, turned it, and pushed a copper across the c…“
- Zug 60 (Nachricht 120): closed window, yet 1 new person(s) (may be his own doing) — „The chalk on the warden's slate stopped. "A queen," she said, flat, the way a person repeats a word to check it against something. "In the flooded deep end of a Rank F outer grotto." She looked at the cleft, then at Dervin, then back at Ala…“

**arrival_named_not_present** (2)

- Zug 32 (Nachricht 64): Maren was on an arrival card and is named in the story, yet did not enter the scene — „… wrapped in the same cloth. Inside was warmer and smelled of ink and old paper. Maren was at the desk, ink-stained cuffs and the ledger open before her, sorting slips into their place. She looked up as the door closed, and there it was — th…“
- Zug 39 (Nachricht 78): Maren was on an arrival card and is named in the story, yet did not enter the scene — „…t the board, arguing in low voices over a posting, and no queue at the counter. Maren was at the counter, exactly as before — ink to the cuffs, a ledger open, a wedge of contract slips squared at her elbow. She looked up when the door moved…“

**anchor_use** (1)

- Zug 65 (Nachricht 130): stored manner "closes a thing like a ledger and states terms plainly, with times and conditions" (turn 64); narrator card did NOT show it: does the story fit it? — „…rds up, clear-headed, the Grotto's dirt and the day's walking wrung out of him. Osric was already up. Of course he was. He stood in the yard in the blue half-dark with his watch-house coat on and the half-pike across his shoulder, watching …“

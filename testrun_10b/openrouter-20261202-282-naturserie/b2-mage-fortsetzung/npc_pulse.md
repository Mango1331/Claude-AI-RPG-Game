# NPC/PULSE-Auswertung – 20261202-032237Z-npc_pulse_test

> Automatisch aus den gespeicherten Chatrecords, Events und Requests, ohne Modellaufruf. Regelverletzungen nur, wo die Records sie sicher tragen; semantische Zweifelsfälle stehen mit Originalstelle unter „Zum Review“. Nicht erreichte Testziele sind **fehlende Abdeckung**, weder bestanden noch fehlgeschlagen.

## Abdeckung

| Testziel | Bedeutung | Anzahl | Status |
|---|---|---:|---|
| npc_first_meetings | people met for the first time | 24 | beobachtet |
| npc_returns | a known person present again in a later presence (E2-A) | 10 | beobachtet |
| npc_return_met | a return the extractor reported as met and the engine took | 0 | **nicht abgedeckt** |
| npc_met_refused | a reported presence the engine refused (met_*) | 0 | **nicht abgedeckt** |
| arrival_cards | turns with an arrival card NOT YET SHOWN (E2-B R6) | 16 | beobachtet |
| desk_handler | a Guild desk handler who learned his acceptance or turn-in (E2-A) | 0 | **nicht abgedeckt** |
| multi_npc_scenes | replies with two or more people present | 69 | beobachtet |
| shared_travel | people who travelled along with him | 36 | beobachtet |
| agreement_personal | agreements with Alaric as a party (E2-B R7) | 5 | beobachtet |
| agreement_taken_up | an agreement updated or settled in a later turn | 3 | beobachtet |
| agreement_settled | an agreement of his settled | 2 | beobachtet |
| agreement_npc_only | agreements between other people only | 0 | **nicht abgedeckt** |
| agreement_unbound | promise/debt threads stored without parties | 0 | **nicht abgedeckt** |
| agreement_on_card | an open agreement shown whole on a later narrator card (partial: only cut by the card cap) | 1 (2 ?) | beobachtet |
| anchor_stored | a personality anchor stored (E3 R10) | 3 | beobachtet |
| anchor_changed | an anchor changed in a later presence | 1 | beobachtet |
| anchor_refused_first_contact | a trait refused at a first contact | 2 | beobachtet |
| anchor_refused_mood | a mood refused as a trait | 0 | **nicht abgedeckt** |
| anchor_on_card | a stored anchor shown whole on a later narrator card (partial: only cut by the card cap) | 0 (3 ?) | **nicht abgedeckt** |
| pulse_travel | PULSE draws on the road | 7 | beobachtet |
| pulse_pause | PULSE draws while resting or waiting | 1 | beobachtet |
| pulse_scene | PULSE draws in a town or the wild | 61 | beobachtet |
| pulse_dungeon | PULSE draws in a dungeon | 22 | beobachtet |
| pulse_open | open PULSE windows | 11 | beobachtet |
| pulse_interrupt | a rest cut short by PULSE | 0 | **nicht abgedeckt** |
| pulse_wanderer | a dungeon wanderer bound by PULSE | 0 | **nicht abgedeckt** |
| pulse_threat_refused | a new threat the engine refused (pulse/road/envelope/dungeon rules) | 3 | beobachtet |
| quest_completed | Guild contracts completed | 2 | beobachtet |

## Regelverletzungen (automatisch, belastbar)

Keine gefunden.

## NPC

Personen: 24 · Wiederbegegnungen: 10 · gemeinsame Reisen: 36 · Antworten mit ≥ 2 Personen: 69 (höchstens 5) · Ankunftskarten: 16 · Gildenbearbeiter: 0/0

| Person | erster Zug | Spannen | Rückkehr | Anker |
|---|---:|---:|---:|---:|
| driver (npc.gate_driver) | 3 | 1 | 0 | 0 |
| guard (npc.watchman_gate) | 8 | 1 | 0 | 0 |
| clerk (npc.glassmere_clerk) | 9 | 2 | 1 | 0 |
| villager (npc.villager) | 17 | 0 | 0 | 0 |
| butcher (npc.butcher) | 17 | 2 | 1 | 0 |
| guard (npc.watchman_verge) | 23 | 12 | 4 | 3 |
| miller (npc.miller_fenmill) | 36 | 1 | 0 | 0 |
| Dervin (npc.dervin) | 42 | 36 | 0 | 0 |
| rack-keeper (npc.rack_keeper) | 44 | 0 | 0 | 0 |
| guard (npc.grotto_warden) | 44 | 3 | 2 | 0 |
| warden (npc.warden) | 60 | 2 | 1 | 0 |
| miller (npc.miller) | 61 | 1 | 0 | 0 |
| warden (npc.academy_warden) | 87 | 1 | 0 | 0 |
| Merroc (npc.merroc) | 87 | 0 | 0 | 0 |
| Brannoc (npc.party_ashen_hands) | 87 | 0 | 0 | 0 |
| Margit (npc.margit) | 91 | 1 | 0 | 0 |
| Renny (npc.renny) | 94 | 2 | 1 | 0 |
| Coram (npc.coram) | 97 | 2 | 0 | 0 |
| Nell (npc.nell) | 97 | 0 | 0 | 0 |
| villager (npc.tam) | 104 | 0 | 0 | 0 |
| servant (npc.magistrate_servant) | 122 | 1 | 0 | 0 |
| magistrate (npc.first_magistrate) | 123 | 1 | 0 | 0 |
| clerk (npc.hall_clerk) | 128 | 1 | 0 | 0 |
| Halt (npc.halt) | 130 | 1 | 0 | 0 |

**Wiederbegegnungen**

- Zug 32: butcher — Eintritt ohne `met` — „The walk back was easy enough, though the drizzle thickened as he went, beading on the staff's head and running down the wood. The bite on his forearm throbbed with every step, the teeth marks stiffening as the morning warmed, and by the ti…“
- Zug 36: Osric — Eintritt ohne `met` — „…guess since the flood." She wiped her hands on her apron and came to the gate. "Osric's my husband — he'll be the one to sign your slip. He's up on the gatehouse now, having a look himself." She pointed, and there was a man on the scaffoldi…“
- Zug 61: Osric — Eintritt ohne `met` — „…f the doorway before either of them knocked — a wide man floured to the elbows, Osric somewhere behind him saying something about the morning's grind. "Ha!" the Miller said, before any greeting. He had the warden's trick of counting people …“
- Zug 68: warden — Eintritt ohne `met` — „The mill road climbed out of the mist a half-mile up, and by the time the sun found it the fields were steaming on either side and the Grotto hill sat ahead of them with its cleft a dark line under the morning — daylight doing exactly what …“
- Zug 100: Renny — Eintritt ohne `met` — „…agger loosened in its sheath without being drawn — a man's habit, not a threat. Renny's lad met them at the bend, out of breath, eight or nine years old with a fish-pricker too big for him. "Past her nets," he panted, pointing. "Floating sl…“
- Zug 106: Maren — Eintritt ohne `met` — „…front damp with morning. Inside smelled of ink and old rope. Behind the counter Maren sat sorting slips into her ledger, cuffs stained dark to the wrist, and she looked up at the three of them — the miller with an axe still on his belt, the…“
- Zug 110: Osric — Eintritt ohne `met` — „…same quiet face that had crouched with him over the glowing eel at first light. Osric looked at him the way he looked at water levels — measuring. "You," he said. Not unfriendly. "The canal bridge, then the door. Maren's a fast ledger when …“
- Zug 119: guard — Eintritt ohne `met` — „Part 2 gave them up easily by the light of its fat glowing shelves, and the track they had beaten yesterday carried them down through the tall spires into part 1 without a sound to answer them — no chitin on stone, no shine moving in the da…“
- Zug 122: Osric — Eintritt ohne `met` — „… said, a lesser track peeling off through the wet grass toward the willows, and Osric took the fallen ash in with one long look as they passed it. "Wood-warden will have that by sundown," he said. "Somebody on the high road will see it and …“
- Zug 131: guard — Eintritt ohne `met` — „"Then we go in ignorant," Alaric said. "Watch the water ahead, not your boots." He took up his staff and stepped through. Behind them Halt called something last to his spears — lamps, the ledge, first light — and then the rain was gone, shu…“

**Absprachen**

| Thread | Art | Parteien | eröffnet | Verlauf | später aufgegriffen | auf späterer Karte |
|---|---|---|---:|---|---|---|
| Osric agrees to walk out to the flooded crossing with Alaric once the dog cull is done: he | promise | pc, npc.watchman_verge | 28 | 28:open → 29:open | ja | voll (Zug 29) |
| The Miller offers Alaric dinner whenever he passes this way — 'you've earned your dinner w | promise | npc.miller_fenmill, pc | 38 | 38:open | nein | nein |
| Osric agreed to walk the tailrace with Alaric at first light to look at the lit water; the | promise | pc, npc.watchman_verge | 63 | 63:open → 65:resolved | ja | nein |
| Renny promises that if anything goes belly-up before midday, she will send the lad up the  | promise | pc, npc.renny | 96 | 96:open | nein | ? |
| Coram will carry Alaric's account to the hall afterward, with Alaric's name on it and his  | promise | npc.coram, pc | 103 | 103:open → 107:resolved | ja | ? |

**Persönlichkeitsanker**

| Zug | Person | Merkmal | Wert | ersetzt | spätere Karte |
|---:|---|---|---|---|---|
| 64 | Osric | manner | closes a thing like a ledger and states terms plainly, with times and conditions | nein | ? |
| 71 | Osric | voice | quiet, measures everything against his father's say of the hill | nein | ? |
| 122 | Osric | voice | watchman's talk, reading notices without sharing them | ja | ? |

**Abgelehnte NPC-Meldungen** (Regel: Anzahl)

anchor_first_contact: 2 · anchor_development: 3 · anchor_scope: 3 · anchor_absent: 1 · anchor_value: 1 · ambient: 1

## PULSE

Entscheidungen: 91 · offen: 11 · offene je 10 Eingaben: 0.8 · je 8 Spielstunden: 1.9 · Pausen-Folgezüge: 0 · Rast-Unterbrechungen (Korrektur): 0 · gleiche Art kurz hintereinander: 0

| Exposition/Rahmen | Würfe | offen | Arten | Buchungssignal (likely/none; Heuristik) | Weltfolgen / v2-Abdeckung |
|---|---:|---:|---|---|---|
| scene/street | 10 | 2 | trace 1, life 1 | 2/0 | persons 3, creatures 1, objects 1, places 2, threads: 6 (10/10 Antworten erfasst), npc_reentries: 1 (10/10 Antworten erfasst) |
| scene/inside | 39 | 0 | – | 0/0 | persons 8, creatures 1, objects 4, places 7, threads: 35 (39/39 Antworten erfasst), npc_reentries: 3 (39/39 Antworten erfasst) |
| travel/travel | 7 | 1 | obstacle 1 | 1/0 | persons 4, places 3, threads: 2 (7/7 Antworten erfasst), npc_reentries: 3 (7/7 Antworten erfasst) |
| scene/dungeon | 22 | 5 | trace 3, strange 2 | 4/1 | places 1, threads: 18 (22/22 Antworten erfasst), npc_reentries: 1 (22/22 Antworten erfasst) |
| scene/wild | 12 | 3 | strange 1, trace 1, meeting 1 | 3/0 | persons 4, places 1, threads: 10 (12/12 Antworten erfasst), npc_reentries: 1 (12/12 Antworten erfasst) |
| pause/wild | 1 | 0 | – | 0/0 | threads: 2 (1/1 Antworten erfasst), npc_reentries: 0 (1/1 Antworten erfasst) |

**Abgelehnte neue Bedrohungen** (Regel: Anzahl)

attack_commitment: 1 · creature_continuity: 2

## Integration

Extraktion: none 1, applied 131 · Foldfehler: 0 · Verträge aktiv/abgeschlossen: 1/2

Abgelehnte Deltas je Regel: scene_context 24, thread_change 21, schema 19, regard_evidence 12, world_rule 12, time_authority 7, knowledge_source 6, travel_time 4, engine_owned_fact 4, thread_source 4, party_decision 4, standpoint_evidence 3, dungeon_sight 3, plan_evidence 3, anchor_development 3

## Zum Review (semantische Zweifelsfälle mit Originalstelle)

**new_world_content_in_closed_window** (14)

- Zug 9 (Nachricht 18): closed window, yet 1 new person(s) (may be his own doing) — „The cup wasn't there to receive it — or rather, it was, but Alaric's fingers found no loose copper at his belt where he'd thought it pinched; the coin sat still inside his pouch, and the toll table slid past on his left with its empty cup a…“
- Zug 36 (Nachricht 72): closed window, yet 1 new person(s) (may be his own doing) — „The road downriver from Glassmere followed the water the whole way, a cart-track worn to mud at the edges with the flood's aftermath. Twice he passed farm carts loaded with fence rails for repair, and once a boy driving geese who gave the s…“
- Zug 42 (Nachricht 84): closed window, yet 1 new person(s) (may be his own doing) — „Maren carried the slip back to the counter, wrote his name against the line, and stamped it — the thump twice, same as before. "Glimmerdeep Grotto, level one, active." She handed it over: plain paper, Guild seal at the foot, the ink still s…“
- Zug 44 (Nachricht 88): closed window, yet 2 new person(s) (may be his own doing) — „The shake was quick and dry, and Dervin said, "Dervin," again, as if the name had to be earned twice. They collected the boathook's business first — the rack-keeper by the race took the hook back, turned it, and pushed a copper across the c…“
- Zug 60 (Nachricht 120): closed window, yet 1 new person(s) (may be his own doing) — „The chalk on the warden's slate stopped. "A queen," she said, flat, the way a person repeats a word to check it against something. "In the flooded deep end of a Rank F outer grotto." She looked at the cleft, then at Dervin, then back at Ala…“
- Zug 87 (Nachricht 174): closed window, yet 3 new person(s) (may be his own doing) — „The last stretch of gravel took them past a low drill-yard where the hazel wands stood in rows, and the warden let them come the whole way to the arch before he moved — only turning, arms still folded, weighing the three of them as they cam…“
- Zug 91 (Nachricht 182): closed window, yet 1 new person(s) (may be his own doing) — „The counting stopped. The woman behind the long pine counter was past middle age, sleeves rolled to the elbow, a pencil stub over one ear and a ledger open under her hands. She looked Alaric over — the staff, the clothes, Dervin behind him …“
- Zug 94 (Nachricht 188): closed window, yet 1 new person(s) (may be his own doing) — „The lane ran downhill between net-drying frames, ropes strung sagging between poles, and the smell of the sheds reached them before the sheds did — wet hemp, scale, river mud drying in the morning sun. Glassmere's rooftops fell away behind …“
- Zug 97 (Nachricht 194): closed window, yet 2 new person(s) (may be his own doing) — „Renny touched two fingers to her brow in something between a wave and a benediction, and the yard let them go. The lane to the mill followed the race upstream, water running beside them the whole way, lower in its channel than its green-sta…“
- Zug 100 (Nachricht 200): closed window, yet 1 new creature(s) (may be his own doing) — „"Promise kept or promise overflowed — either way, we'll see it wet," Coram said, and was already moving, ledger left on the table, pencil behind his ear. "Nell! Mind the office. Nobody writes in my book." They went down the lane together, m…“
- Zug 122 (Nachricht 244): closed window, yet 1 new person(s) (may be his own doing) — „The fork showed itself just where Dervin had said, a lesser track peeling off through the wet grass toward the willows, and Osric took the fallen ash in with one long look as they passed it. "Wood-warden will have that by sundown," he said.…“
- Zug 123 (Nachricht 246): closed window, yet 1 new person(s) (may be his own doing) — „The servant took the chew out of his mouth and looked the three of them over — the watch-house coat, the scarred adventurer, Alaric with the road dust of the meadows still on his boots — and something in the sum of it moved him off the door…“
- … 2 weitere in npc-pulse.json

**arrival_named_not_present** (5)

- Zug 32 (Nachricht 64): Maren was on an arrival card and is named in the story, yet did not enter the scene — „… wrapped in the same cloth. Inside was warmer and smelled of ink and old paper. Maren was at the desk, ink-stained cuffs and the ledger open before her, sorting slips into their place. She looked up as the door closed, and there it was — th…“
- Zug 39 (Nachricht 78): Maren was on an arrival card and is named in the story, yet did not enter the scene — „…t the board, arguing in low voices over a posting, and no queue at the counter. Maren was at the counter, exactly as before — ink to the cuffs, a ledger open, a wedge of contract slips squared at her elbow. She looked up when the door moved…“
- Zug 118 (Nachricht 236): Osric was on an arrival card and is named in the story, yet did not enter the scene — „…ye. Bar's older than either of us, but timber's timber." He spat thoughtfully. "Osric'll want it one word or the other — barred, and the gnawing with it. That's worth the walk up to the verge." He paused at the mouth of the onward way, glan…“
- Zug 119 (Nachricht 238): Osric was on an arrival card and is named in the story, yet did not enter the scene — „…ive down the throat, gnawing away," Alaric told him. "We're off to report it to Osric and the magistrates first-hand." The warden's pencil stopped over the page. He wrote anyway — *D.2 afternoon, out, men two, level quiet* — and then sat ba…“
- Zug 120 (Nachricht 240): Osric was on an arrival card and is named in the story, yet did not enter the scene — „… only, "Still high," and nothing else until the verge's first cart-ruts showed. Osric was at the roadside verge where they had first met him, and this time plainly there: lean man in his watch-house coat, half-pike slung, a stool dragged ou…“

**open_window_not_narrated** (1)

- Zug 76 (Nachricht 152): an open trace window with no captured booking signal; manual review required (not an assessment of narration) — „Osric took his time answering, eyes never leaving the track. "That's watchman's patience and I'll grant it," he breathed. "But we go at the wall's side, true, and we go quiet — and if the sweet comes up stronger while we're down there, we c…“

**anchor_use** (3)

- Zug 65 (Nachricht 130): stored manner "closes a thing like a ledger and states terms plainly, with times and conditions" (turn 64); narrator card not checked (requests missing): does the story fit it? — „…rds up, clear-headed, the Grotto's dirt and the day's walking wrung out of him. Osric was already up. Of course he was. He stood in the yard in the blue half-dark with his watch-house coat on and the half-pike across his shoulder, watching …“
- Zug 72 (Nachricht 144): stored voice "quiet, measures everything against his father's say of the hill" (turn 71); narrator card not checked (requests missing): does the story fit it? — „…ng wasted on it, hooding the wick until the light barely cleared his boots, and Osric slid the pike out of his belt and led with it, point forward, butt dragging the stream so the least change in the bottom came up the shaft into his hands.…“
- Zug 123 (Nachricht 246): stored voice "watchman's talk, reading notices without sharing them" (turn 122); narrator card not checked (requests missing): does the story fit it? — „…hamber without ceremony. "Watchman. You said awake, and chewing." She looked at Osric, then to the other two. "Which of you saw it?" Osric put his hand out flat toward Alaric. "He did. This afternoon, at the barred door itself. Dust untouch…“

# NPC/PULSE-Auswertung – 20261202-045345Z-npc_pulse_test

> Automatisch aus den gespeicherten Chatrecords, Events und Requests, ohne Modellaufruf. Regelverletzungen nur, wo die Records sie sicher tragen; semantische Zweifelsfälle stehen mit Originalstelle unter „Zum Review“. Nicht erreichte Testziele sind **fehlende Abdeckung**, weder bestanden noch fehlgeschlagen.

## Abdeckung

| Testziel | Bedeutung | Anzahl | Status |
|---|---|---:|---|
| npc_first_meetings | people met for the first time | 24 | beobachtet |
| npc_returns | a known person present again in a later presence (E2-A) | 15 | beobachtet |
| npc_return_met | a return the extractor reported as met and the engine took | 0 | **nicht abgedeckt** |
| npc_met_refused | a reported presence the engine refused (met_*) | 0 | **nicht abgedeckt** |
| arrival_cards | turns with an arrival card NOT YET SHOWN (E2-B R6) | 28 | beobachtet |
| desk_handler | a Guild desk handler who learned his acceptance or turn-in (E2-A) | 0 | **nicht abgedeckt** |
| multi_npc_scenes | replies with two or more people present | 92 | beobachtet |
| shared_travel | people who travelled along with him | 53 | beobachtet |
| agreement_personal | agreements with Alaric as a party (E2-B R7) | 6 | beobachtet |
| agreement_taken_up | an agreement updated or settled in a later turn | 3 | beobachtet |
| agreement_settled | an agreement of his settled | 2 | beobachtet |
| agreement_npc_only | agreements between other people only | 3 | beobachtet |
| agreement_unbound | promise/debt threads stored without parties | 0 | **nicht abgedeckt** |
| agreement_on_card | an open agreement shown whole on a later narrator card (partial: only cut by the card cap) | 1 (3 ?) | beobachtet |
| anchor_stored | a personality anchor stored (E3 R10) | 9 | beobachtet |
| anchor_changed | an anchor changed in a later presence | 4 | beobachtet |
| anchor_refused_first_contact | a trait refused at a first contact | 2 | beobachtet |
| anchor_refused_mood | a mood refused as a trait | 0 | **nicht abgedeckt** |
| anchor_on_card | a stored anchor shown whole on a later narrator card (partial: only cut by the card cap) | 0 (8 ?) | **nicht abgedeckt** |
| pulse_travel | PULSE draws on the road | 9 | beobachtet |
| pulse_pause | PULSE draws while resting or waiting | 2 | beobachtet |
| pulse_scene | PULSE draws in a town or the wild | 79 | beobachtet |
| pulse_dungeon | PULSE draws in a dungeon | 36 | beobachtet |
| pulse_open | open PULSE windows | 17 | beobachtet |
| pulse_interrupt | a rest cut short by PULSE | 0 | **nicht abgedeckt** |
| pulse_wanderer | a dungeon wanderer bound by PULSE | 0 | **nicht abgedeckt** |
| pulse_threat_refused | a new threat the engine refused (pulse/road/envelope/dungeon rules) | 6 | beobachtet |
| quest_completed | Guild contracts completed | 2 | beobachtet |

## Regelverletzungen (automatisch, belastbar)

- **anchor_without_earlier_encounter** (Zug 156, Nachricht 312): npc.watchman_verge voice: "plain-spoken and practical about what his gear can and cannot do" stored without a shared moment before this presence — „…t's written. Soft, at dawn, with the man who signed back at her." She looked at Osric. "The sand goes with him." Osric had already taken the bucket back up from the wall by its handle. "It comes with him, and I do too — to the water's edge,…“
- **anchor_without_earlier_encounter** (Zug 160, Nachricht 320): npc.grotto_warden voice: "speaks to the slate as much as to people; gives warden's advice unprompted" stored without a shared moment before this presence — „"Done," Osric said, and meant it the way he meant figures in a ledger. He put two fingers in his mouth and whistled the far bank awake — men shifting, one standing — then picked up the bucket and set it where the gravel met the green water,…“

## NPC

Personen: 24 · Wiederbegegnungen: 15 · gemeinsame Reisen: 53 · Antworten mit ≥ 2 Personen: 92 (höchstens 5) · Ankunftskarten: 28 · Gildenbearbeiter: 0/0

| Person | erster Zug | Spannen | Rückkehr | Anker |
|---|---:|---:|---:|---:|
| driver (npc.gate_driver) | 3 | 1 | 0 | 0 |
| guard (npc.watchman_gate) | 8 | 1 | 0 | 0 |
| clerk (npc.glassmere_clerk) | 9 | 2 | 1 | 0 |
| villager (npc.villager) | 17 | 0 | 0 | 0 |
| butcher (npc.butcher) | 17 | 2 | 1 | 0 |
| guard (npc.watchman_verge) | 23 | 17 | 8 | 7 |
| miller (npc.miller_fenmill) | 36 | 1 | 0 | 0 |
| Dervin (npc.dervin) | 42 | 53 | 0 | 1 |
| rack-keeper (npc.rack_keeper) | 44 | 0 | 0 | 0 |
| guard (npc.grotto_warden) | 44 | 3 | 2 | 1 |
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
| magistrate (npc.first_magistrate) | 123 | 2 | 1 | 0 |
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
- Zug 155: Osric — Eintritt ohne `met` — „…cross his back, trouser boots dark to the knee with the crossing still on them. Osric shut the door himself and stood a moment dripping on the mat, taking the room in: the map, the magistrate, the two cups already down, Dervin's mud. "Osric…“
- Zug 156: Verren — Eintritt ohne `met` — „Verren took the choice as she took everything, with a short nod and the jug set back down. "Then it's decided and it's written. Soft, at dawn, with the man who signed back at her." She looked at Osric. "The sand goes with him." Osric had al…“

**Absprachen**

| Thread | Art | Parteien | eröffnet | Verlauf | später aufgegriffen | auf späterer Karte |
|---|---|---|---:|---|---|---|
| Osric agrees to walk out to the flooded crossing with Alaric once the dog cull is done: he | promise | pc, npc.watchman_verge | 28 | 28:open → 29:open | ja | voll (Zug 31) |
| The Miller offers Alaric dinner whenever he passes this way — 'you've earned your dinner w | promise | npc.miller_fenmill, pc | 38 | 38:open | nein | nein |
| Osric agreed to walk the tailrace with Alaric at first light to look at the lit water; the | promise | pc, npc.watchman_verge | 63 | 63:open → 65:resolved | ja | nein |
| Renny promises that if anything goes belly-up before midday, she will send the lad up the  | promise | pc, npc.renny | 96 | 96:open | nein | ? |
| Coram will carry Alaric's account to the hall afterward, with Alaric's name on it and his  | promise | npc.coram, pc | 103 | 103:open → 107:resolved | ja | ? |
| Verren commits that when Osric comes up from the crossing, Alaric will hear Osric's readin | promise | npc.first_magistrate, npc.watchman_verge | 154 | 154:open | – | – |
| Osric offers to serve at the crossing as Alaric directs: 'Say how you want it and I'm your | promise | npc.watchman_verge | 159 | 159:open | – | – |
| Osric can be relieved proper at the next watch change; if Alaric gives him the word and th | promise | npc.watchman_verge, pc | 187 | 187:open | nein | ? |
| Osric agrees to come to the deep shaft above the Queen's roof with his horn, but won't wai | promise | npc.watchman_verge | 188 | 188:open | – | – |

**Persönlichkeitsanker**

| Zug | Person | Merkmal | Wert | ersetzt | spätere Karte |
|---:|---|---|---|---|---|
| 64 | Osric | manner | closes a thing like a ledger and states terms plainly, with times and conditions | nein | ? |
| 71 | Osric | voice | quiet, measures everything against his father's say of the hill | nein | ? |
| 122 | Osric | voice | watchman's talk, reading notices without sharing them | ja | ? |
| 156 | Osric | voice | plain-spoken and practical about what his gear can and cannot do | ja | ? |
| 160 | guard | voice | speaks to the slate as much as to people; gives warden's advice unprompted | nein | – |
| 168 | Dervin | voice | quiet, watchful at doors; reads far stone-sounds by feel | nein | ? |
| 196 | Osric | interest | has read every academy notice about the queen's kind | nein | ? |
| 197 | Osric | voice | deliberate, weighing what to signal; thirty years on watch | ja | ? |
| 208 | Osric | manner | measured tactical coaching, hands held open to read as calm | ja | ? |

**Abgelehnte NPC-Meldungen** (Regel: Anzahl)

anchor_first_contact: 2 · anchor_development: 3 · anchor_scope: 7 · anchor_absent: 1 · anchor_value: 2 · ambient: 1

## PULSE

Entscheidungen: 126 · offen: 17 · offene je 10 Eingaben: 0.8 · je 8 Spielstunden: 2.1 · Pausen-Folgezüge: 0 · Rast-Unterbrechungen (Korrektur): 0 · gleiche Art kurz hintereinander: 0

| Exposition/Rahmen | Würfe | offen | Arten | Buchungssignal (likely/none; Heuristik) | Weltfolgen / v2-Abdeckung |
|---|---:|---:|---|---|---|
| scene/street | 10 | 2 | trace 1, life 1 | 2/0 | persons 3, creatures 1, objects 1, places 2, threads: 6 (10/10 Antworten erfasst), npc_reentries: 1 (10/10 Antworten erfasst) |
| scene/inside | 43 | 0 | – | 0/0 | persons 8, creatures 1, objects 4, places 9, threads: 38 (43/43 Antworten erfasst), npc_reentries: 5 (43/43 Antworten erfasst) |
| travel/travel | 9 | 1 | obstacle 1 | 1/0 | persons 4, places 3, threads: 3 (9/9 Antworten erfasst), npc_reentries: 4 (9/9 Antworten erfasst) |
| scene/dungeon | 36 | 9 | trace 5, strange 4 | 7/2 | objects 1, places 1, threads: 35 (36/36 Antworten erfasst), npc_reentries: 1 (36/36 Antworten erfasst) |
| scene/wild | 26 | 4 | strange 1, trace 1, meeting 1, danger 1 | 4/0 | persons 4, creatures 3, places 1, threads: 30 (26/26 Antworten erfasst), npc_reentries: 1 (26/26 Antworten erfasst) |
| pause/wild | 1 | 0 | – | 0/0 | threads: 2 (1/1 Antworten erfasst), npc_reentries: 0 (1/1 Antworten erfasst) |
| pause/inside | 1 | 1 | meeting 1 | 0/1 | threads: 0 (1/1 Antworten erfasst), npc_reentries: 0 (1/1 Antworten erfasst) |

**Abgelehnte neue Bedrohungen** (Regel: Anzahl)

attack_commitment: 1 · creature_continuity: 5

## Integration

Extraktion: none 1, applied 198 · Foldfehler: 0 · Verträge aktiv/abgeschlossen: 1/2

Abgelehnte Deltas je Regel: scene_context 44, thread_change 35, schema 35, time_authority 16, regard_evidence 13, world_rule 12, knowledge_source 10, no_go 9, standpoint_evidence 8, engine_owned_fact 7, anchor_scope 7, travel_time 6, thread_source 5, party_decision 5, dungeon_sight 5

## Zum Review (semantische Zweifelsfälle mit Originalstelle)

**new_world_content_in_closed_window** (16)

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
- … 4 weitere in npc-pulse.json

**arrival_named_not_present** (8)

- Zug 32 (Nachricht 64): Maren was on an arrival card and is named in the story, yet did not enter the scene — „… wrapped in the same cloth. Inside was warmer and smelled of ink and old paper. Maren was at the desk, ink-stained cuffs and the ledger open before her, sorting slips into their place. She looked up as the door closed, and there it was — th…“
- Zug 39 (Nachricht 78): Maren was on an arrival card and is named in the story, yet did not enter the scene — „…t the board, arguing in low voices over a posting, and no queue at the counter. Maren was at the counter, exactly as before — ink to the cuffs, a ledger open, a wedge of contract slips squared at her elbow. She looked up when the door moved…“
- Zug 118 (Nachricht 236): Osric was on an arrival card and is named in the story, yet did not enter the scene — „…ye. Bar's older than either of us, but timber's timber." He spat thoughtfully. "Osric'll want it one word or the other — barred, and the gnawing with it. That's worth the walk up to the verge." He paused at the mouth of the onward way, glan…“
- Zug 119 (Nachricht 238): Osric was on an arrival card and is named in the story, yet did not enter the scene — „…ive down the throat, gnawing away," Alaric told him. "We're off to report it to Osric and the magistrates first-hand." The warden's pencil stopped over the page. He wrote anyway — *D.2 afternoon, out, men two, level quiet* — and then sat ba…“
- Zug 120 (Nachricht 240): Osric was on an arrival card and is named in the story, yet did not enter the scene — „… only, "Still high," and nothing else until the verge's first cart-ruts showed. Osric was at the roadside verge where they had first met him, and this time plainly there: lean man in his watch-house coat, half-pike slung, a stool dragged ou…“
- Zug 153 (Nachricht 306): Osric was on an arrival card and is named in the story, yet did not enter the scene — „…r," she said, and then, taking in Dervin, "and the other one. Sit, both of you. Osric's not come up from the crossing yet, so you'll speak first, and you'll speak plainly." She pushed a cup along the table without asking whether anyone want…“
- Zug 184 (Nachricht 368): Osric was on an arrival card and is named in the story, yet did not enter the scene — „… Then fetch your watchman." A pause at the water's edge, one boot already wet. "Osric. He reads water better than the two of us together, and he'll want to see this. Whether his academy likes it or not." The climb went easier than the desce…“
- Zug 185 (Nachricht 370): Osric was on an arrival card and is named in the story, yet did not enter the scene — „…ng where the flood had left its fingers. At the public verge outside the walls, Osric was where watchmen are when the morning watch turns — coming up the road with his bucket on a shoulder pole and his coat misted with dew, and the sight of…“

**open_window_not_narrated** (3)

- Zug 76 (Nachricht 152): an open trace window with no captured booking signal; manual review required (not an assessment of narration) — „Osric took his time answering, eyes never leaving the track. "That's watchman's patience and I'll grant it," he breathed. "But we go at the wall's side, true, and we go quiet — and if the sweet comes up stronger while we're down there, we c…“
- Zug 158 (Nachricht 316): an open meeting window with no captured booking signal; manual review required (not an assessment of narration) — „Sleep took him somewhere in the middle of the mill wheel's turning and gave him back at a grey window. Dervin's bed was empty and made — badly made, blanket folded to one side, but off the floor. His boots were gone from beside it. The cand…“
- Zug 174 (Nachricht 348): an open trace window with no captured booking signal; manual review required (not an assessment of narration) — „The cold-water smell grew as they went, threading the mineral clean of the crystal with willow and wet mud, and the draught strengthened with it until the shutter's thread leaned steadily toward it. The grit underfoot changed character by d…“

**anchor_use** (8)

- Zug 65 (Nachricht 130): stored manner "closes a thing like a ledger and states terms plainly, with times and conditions" (turn 64); narrator card not checked (requests missing): does the story fit it? — „…rds up, clear-headed, the Grotto's dirt and the day's walking wrung out of him. Osric was already up. Of course he was. He stood in the yard in the blue half-dark with his watch-house coat on and the half-pike across his shoulder, watching …“
- Zug 72 (Nachricht 144): stored voice "quiet, measures everything against his father's say of the hill" (turn 71); narrator card not checked (requests missing): does the story fit it? — „…ng wasted on it, hooding the wick until the light barely cleared his boots, and Osric slid the pike out of his belt and led with it, point forward, butt dragging the stream so the least change in the bottom came up the shaft into his hands.…“
- Zug 123 (Nachricht 246): stored voice "watchman's talk, reading notices without sharing them" (turn 122); narrator card not checked (requests missing): does the story fit it? — „…hamber without ceremony. "Watchman. You said awake, and chewing." She looked at Osric, then to the other two. "Which of you saw it?" Osric put his hand out flat toward Alaric. "He did. This afternoon, at the barred door itself. Dust untouch…“
- Zug 160 (Nachricht 320): stored voice "plain-spoken and practical about what his gear can and cannot do" (turn 156); narrator card not checked (requests missing): does the story fit it? — „"Done," Osric said, and meant it the way he meant figures in a ledger. He put two fingers in his mouth and whistled the far bank awake — men shifting, one standing — then picked up the bucket and set it where the gravel met the green water,…“
- Zug 169 (Nachricht 338): stored voice "quiet, watchful at doors; reads far stone-sounds by feel" (turn 168); narrator card not checked (requests missing): does the story fit it? — „Dervin gave the knife a pat through the pouch as if to swear it to the errand, shutter down to a shade, and followed Alaric's boots through the gap. The passage took them bent double, close and mineral, wall-hand first on Dervin's side. The…“
- Zug 197 (Nachricht 394): stored interest "has read every academy notice about the queen's kind" (turn 196); narrator card not checked (requests missing): does the story fit it? — „Osric nodded slowly, turning the idea over. "New note, low. Aye — that's the test." He wet the mouthpiece again, then paused with the horn half-raised. "Low as I can push it without the note breaking. If it answers that, it's no echo. Echoe…“
- Zug 198 (Nachricht 396): stored voice "deliberate, weighing what to signal; thirty years on watch" (turn 197); narrator card not checked (requests missing): does the story fit it? — „… sound. Dervin crouched closer to the lip, head tipped, one ear near the stone. Osric didn't move at all. The wind came over the crest and the breathing in the shaft went on, out and in, out and in, as if the thing below had noticed nothing…“
- Zug 209 (Nachricht 418): stored manner "measured tactical coaching, hands held open to read as calm" (turn 208); narrator card not checked (requests missing): does the story fit it? — „…ouched the stones, and rapped them. Once. Twice. A pause, and the light flared. Osric's breath went out slow through his teeth. "Same measure. By the keepers' bones, it's the *same measure*." It was. Tap, tap, flare — the cadence Tailring h…“

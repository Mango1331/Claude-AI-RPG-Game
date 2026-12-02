# NPC/PULSE-Auswertung – 20261202-042338Z-npc_pulse_test

> Automatisch aus den gespeicherten Chatrecords, Events und Requests, ohne Modellaufruf. Regelverletzungen nur, wo die Records sie sicher tragen; semantische Zweifelsfälle stehen mit Originalstelle unter „Zum Review“. Nicht erreichte Testziele sind **fehlende Abdeckung**, weder bestanden noch fehlgeschlagen.

## Abdeckung

| Testziel | Bedeutung | Anzahl | Status |
|---|---|---:|---|
| npc_first_meetings | people met for the first time | 14 | beobachtet |
| npc_returns | a known person present again in a later presence (E2-A) | 7 | beobachtet |
| npc_return_met | a return the extractor reported as met and the engine took | 0 | **nicht abgedeckt** |
| npc_met_refused | a reported presence the engine refused (met_*) | 0 | **nicht abgedeckt** |
| arrival_cards | turns with an arrival card NOT YET SHOWN (E2-B R6) | 4 | beobachtet |
| desk_handler | a Guild desk handler who learned his acceptance or turn-in (E2-A) | 0 | **nicht abgedeckt** |
| multi_npc_scenes | replies with two or more people present | 93 | beobachtet |
| shared_travel | people who travelled along with him | 3 | beobachtet |
| agreement_personal | agreements with Alaric as a party (E2-B R7) | 6 | beobachtet |
| agreement_taken_up | an agreement updated or settled in a later turn | 1 | beobachtet |
| agreement_settled | an agreement of his settled | 0 | **nicht abgedeckt** |
| agreement_npc_only | agreements between other people only | 0 | **nicht abgedeckt** |
| agreement_unbound | promise/debt threads stored without parties | 0 | **nicht abgedeckt** |
| agreement_on_card | an open agreement shown whole on a later narrator card (partial: only cut by the card cap) | 1 (5 ?) | beobachtet |
| anchor_stored | a personality anchor stored (E3 R10) | 13 | beobachtet |
| anchor_changed | an anchor changed in a later presence | 3 | beobachtet |
| anchor_refused_first_contact | a trait refused at a first contact | 6 | beobachtet |
| anchor_refused_mood | a mood refused as a trait | 0 | **nicht abgedeckt** |
| anchor_on_card | a stored anchor shown whole on a later narrator card (partial: only cut by the card cap) | 0 (10 ?) | **nicht abgedeckt** |
| pulse_travel | PULSE draws on the road | 11 | beobachtet |
| pulse_pause | PULSE draws while resting or waiting | 2 | beobachtet |
| pulse_scene | PULSE draws in a town or the wild | 39 | beobachtet |
| pulse_dungeon | PULSE draws in a dungeon | 0 | **nicht abgedeckt** |
| pulse_open | open PULSE windows | 7 | beobachtet |
| pulse_interrupt | a rest cut short by PULSE | 0 | **nicht abgedeckt** |
| pulse_wanderer | a dungeon wanderer bound by PULSE | 0 | **nicht abgedeckt** |
| pulse_threat_refused | a new threat the engine refused (pulse/road/envelope/dungeon rules) | 5 | beobachtet |
| quest_completed | Guild contracts completed | 2 | beobachtet |

## Regelverletzungen (automatisch, belastbar)

- **agreement_pc_without_presence** (Zug 19, Nachricht 38): thread.t19.1: Alaric bound as a party while none of its other parties was present — „"I'll come cut reed with you on the next dry day, Denner — I'll hold you to the day's wage and supper." "Done," Denner said, and had the bowl out of his hands before it could be declined a second time. "Don't wear gloves if you've got good …“

## NPC

Personen: 14 · Wiederbegegnungen: 7 · gemeinsame Reisen: 3 · Antworten mit ≥ 2 Personen: 93 (höchstens 5) · Ankunftskarten: 4 · Gildenbearbeiter: 0/0

| Person | erster Zug | Spannen | Rückkehr | Anker |
|---|---:|---:|---:|---:|
| clerk (npc.glassmere_clerk) | 3 | 0 | 0 | 0 |
| clerk (npc.glassmereclerk) | 4 | 2 | 1 | 3 |
| villager (npc.bakerwoman) | 5 | 1 | 0 | 0 |
| reed-cutter (npc.saeth_reed_cutter) | 17 | 2 | 1 | 3 |
| reed-cutter (npc.boy_boathook) | 17 | 2 | 1 | 0 |
| reed-cutter (npc.broad_reed_cutter) | 17 | 2 | 1 | 4 |
| drover (npc.drover) | 24 | 1 | 0 | 0 |
| Marla (npc.marla) | 24 | 2 | 1 | 0 |
| clerk (npc.clerk) | 54 | 2 | 1 | 0 |
| merchant (npc.broker) | 58 | 1 | 0 | 0 |
| Therane (npc.therane) | 80 | 1 | 0 | 0 |
| cook (npc.cook_redforearms) | 83 | 1 | 0 | 0 |
| Owain (npc.owain) | 86 | 3 | 1 | 1 |
| Wynn (npc.wynn) | 86 | 4 | 0 | 2 |

**Wiederbegegnungen**

- Zug 19: clerk — Eintritt ohne `met` — „"I'll come cut reed with you on the next dry day, Denner — I'll hold you to the day's wage and supper." "Done," Denner said, and had the bowl out of his hands before it could be declined a second time. "Don't wear gloves if you've got good …“
- Zug 61: Marla — Eintritt ohne `met` — „…f them interesting; a fire was catching up out of damp wood, and behind the bar Marla was stacking bowls with a cloth over her shoulder and forearms that had lifted heavier things than bowls. She saw him come in and didn't stop stacking. "I…“
- Zug 85: clerk — Eintritt ohne `met` — „"Go on with you, then." Nesta was already reaching for the next stack of bowls, but she gave him a nod over them. "And eat before you fight next time. Look at you." The climb back up through the afternoon streets put the warmth of the meal …“
- Zug 90: Owain — Eintritt ohne `met` — „…void it because the footing's bad." "And the vipers know the cutters avoid it," Owain said. He had unslung the pack-frame and set it down at the track's edge, and now he worked his sword loose in its sheath once, a small dry sound. "So that…“
- Zug 96: Denner — Eintritt ohne `met` — „…ngth of half-split stem, Herren turning something on a stick, and the broad man Denner rising from his bale with a stack of cut reed still in his arms. He looked at the three of them coming up the causeway, and then past them, along the way…“
- Zug 96: Saeth — Eintritt ohne `met` — „…, and the fire itself burning in a ring of stones with three figures about it — Saeth seated with her knife and a length of half-split stem, Herren turning something on a stick, and the broad man Denner rising from his bale with a stack of …“
- Zug 96: Herren — Eintritt ohne `met` — „…figures about it — Saeth seated with her knife and a length of half-split stem, Herren turning something on a stick, and the broad man Denner rising from his bale with a stack of cut reed still in his arms. He looked at the three of them co…“

**Absprachen**

| Thread | Art | Parteien | eröffnet | Verlauf | später aufgegriffen | auf späterer Karte |
|---|---|---|---:|---|---|---|
| Denner agreed to a day of paid reed-cutting with the cutters plus supper, on the next dry  | promise | pc, npc.broad_reed_cutter | 19 | 19:open → 97:open → 157:open | ja | voll (Zug 21) |
| Therane promises to look at the thigh free of charge if it goes hot instead of settling. | promise | npc.therane, pc | 81 | 81:open | nein | ? |
| Denner states plainly that if the count proves two great reed serpents truly, contract tal | promise | npc.broad_reed_cutter, pc | 131 | 131:open | nein | ? |
| Denner's watch rule, made to Alaric: the next time the serpent touches the bank he wakes t | promise | npc.broad_reed_cutter, pc | 134 | 134:open | nein | ? |
| Saeth promises food from the camp pot to anyone who kills a second one of those things — ' | promise | pc, npc.saeth_reed_cutter | 157 | 157:open | nein | ? |
| Denner fixes the night hinge: small slow fire, camp lies down light behind the bale rows a | promise | pc, npc.broad_reed_cutter | 164 | 164:open | nein | ? |

**Persönlichkeitsanker**

| Zug | Person | Merkmal | Wert | ersetzt | spätere Karte |
|---:|---|---|---|---|---|
| 21 | clerk | manner | dry, brisk clerk; 'I don't sell the notices, I keep them dry' | nein | nein |
| 21 | clerk | interest | advises novices freely on which board jobs suit a new sword | nein | nein |
| 23 | clerk | voice | terse, dry practical advice, barely looking up from the ledger | nein | nein |
| 99 | Denner | voice | flat and unyielding, giving orders of his own | nein | ? |
| 136 | Saeth | voice | deliberate, teacherly; makes the child show his work first | nein | ? |
| 141 | Denner | manner | gives little warmth — a brief hard forearm grip is as much as the man ever gives | nein | ? |
| 141 | Saeth | manner | speaks her marsh-lore to nobody in particular while she works the pot | nein | ? |
| 151 | Denner | voice | flat, low-breathed talk by the water, plain and unhurried | ja | ? |
| 152 | Denner | manner | unhurried even on watch, worrying at the pole's wood while he speaks | ja | ? |
| 163 | Owain | manner | thinks things through out loud, in pieces | nein | ? |
| 167 | Wynn | voice | breath-height voice, reads crossings and smells in low quiet words | nein | ? |
| 168 | Wynn | manner | settles into old-watcher stillness on a long watch, blade flat across her knees | nein | ? |

**Abgelehnte NPC-Meldungen** (Regel: Anzahl)

anchor_scope: 10 · anchor_absent: 2 · anchor_first_contact: 6 · anchor_development: 1 · anchor_value: 3

## PULSE

Entscheidungen: 52 · offen: 7 · offene je 10 Eingaben: 0.4 · je 8 Spielstunden: 0.5 · Pausen-Folgezüge: 0 · Rast-Unterbrechungen (Korrektur): 0 · gleiche Art kurz hintereinander: 0

| Exposition/Rahmen | Würfe | offen | Arten | Buchungssignal (likely/none; Heuristik) | Weltfolgen / v2-Abdeckung |
|---|---:|---:|---|---|---|
| scene/street | 1 | 0 | – | 0/0 | persons 1, threads: 0 (1/1 Antworten erfasst), npc_reentries: 0 (1/1 Antworten erfasst) |
| scene/inside | 17 | 1 | trouble 1 | 1/0 | persons 3, objects 1, places 7, threads: 4 (17/17 Antworten erfasst), npc_reentries: 2 (17/17 Antworten erfasst) |
| travel/travel | 11 | 3 | meeting 1, obstacle 2 | 2/1 | persons 8, objects 2, threads: 6 (11/11 Antworten erfasst), npc_reentries: 1 (11/11 Antworten erfasst) |
| scene/wild | 21 | 3 | trace 1, strange 1, danger 1 | 3/0 | creatures 6, objects 2, places 2, fights 1, threads: 17 (21/21 Antworten erfasst), npc_reentries: 1 (21/21 Antworten erfasst) |
| pause/inside | 2 | 0 | – | 0/0 | threads: 1 (2/2 Antworten erfasst), npc_reentries: 0 (2/2 Antworten erfasst) |

**Abgelehnte neue Bedrohungen** (Regel: Anzahl)

attack_commitment: 3 · creature_continuity: 2

## Integration

Extraktion: none 1, applied 156 · Foldfehler: 0 · Verträge aktiv/abgeschlossen: 1/2

Abgelehnte Deltas je Regel: schema 34, time_authority 19, thread_change 16, anchor_scope 10, scene_context 7, standpoint_evidence 7, knowledge_source 7, regard_evidence 7, anchor_first_contact 6, party_decision 6, no_go 5, plan_evidence 4, engine_owned_fact 3, attack_commitment 3, anchor_value 3

## Zum Review (semantische Zweifelsfälle mit Originalstelle)

**new_world_content_in_closed_window** (10)

- Zug 3 (Nachricht 6): closed window, yet 1 new person(s) (may be his own doing) — „The gates of Glassmere took his measure in shadow first — a cool band across the cobbles — and then he was through, into the noise. Cart wheels on stone, a woman arguing cheerfully with a fishmonger, the sour-sweet smell of tanning leather …“
- Zug 12 (Nachricht 24): closed window, yet 1 new creature(s) (may be his own doing) — „He found his spot with care: a tussock clump within easy view of the punt, with the water's edge in sight below it and the reeds at his back. He got his boots settled before the settling mattered, drew the sword across his knees where the s…“
- Zug 17 (Nachricht 34): closed window, yet 3 new person(s) (may be his own doing) — „The way upstream kept him on the cutter's old track, the mud firmer here, the reeds tall on both sides and rattling dryly against each other as the light failed. Once something slipped into the water off to his left — a plain splash and rip…“
- Zug 32 (Nachricht 64): closed window, yet 1 new creature(s) (may be his own doing) — „The oak gave him his cover for the taking: the trunk leaned, and its root-plate on the uphill side made a knee-high wall of root and thrown earth, and he settled into the corner where trunk met root with the sword across his knee. Downwind …“
- Zug 43 (Nachricht 86): closed window, yet 1 new creature(s) (may be his own doing) — „The long-strided line left the hollow climbing, and it left it plainly — the stride even longer on the rise, each print carried further than the others, an animal that had taken the slope the way other wolves took flat ground. It went up th…“
- Zug 58 (Nachricht 116): closed window, yet 1 new person(s) (may be his own doing) — „The window bell gave a small cracked ring, half of it lost in the hall's noise. Beyond the grille a bald head bent lower over a scale that was set into the counter itself — brass pans worn to the colour of old honey — and a hand the size of…“
- Zug 80 (Nachricht 160): closed window, yet 1 new person(s) (may be his own doing) — „The way up Pump-and-Candle Lane climbed past ropewalks and a chandler's yard, the smell of tallow giving the street its name, and the brass hand above the low green door had been polished bright by a sleeve or a rag — someone touched it eve…“
- Zug 83 (Nachricht 166): closed window, yet 1 new person(s) (may be his own doing) — „The bread was dense and good for its age, and Therane had not exaggerated the rule she kept for herself; she still worked her roots while he ate, and gave a nod at the empty crock that held more approval than words. "Aye. That'll carry you.…“
- Zug 94 (Nachricht 188): closed window, yet 1 new creature(s), a fight (may be his own doing) — „The dry bank gave them a way in. It was old levee ground, firm and rising a little above the water, and Alaric took it at a slow walk — sword drawn now, point low, the last bars of sun coming across the water into their faces. The oxbow str…“
- Zug 108 (Nachricht 216): closed window, yet 1 new creature(s) (may be his own doing) — „The cry brought the camp up out of sleep and half-sleep at once — wood smoke and cold air, the fire low to embers, and out in the left water a wake running straight at the causeway. Not a lap this time, not a lean of reeds: a bowed line of …“

**open_window_not_narrated** (1)

- Zug 88 (Nachricht 176): an open obstacle window with no captured booking signal; manual review required (not an assessment of narration) — „"Done, then." Wynn said it before Owain could, and pushed off from the map table. "Light holds and the ford's two hours at a walk, less if we cut the ditch path." Owain stood a moment longer, working at it. "Twenty each," he said at last, s…“

**anchor_use** (13)

- Zug 22 (Nachricht 44): stored manner "dry, brisk clerk; 'I don't sell the notices, I keep them dry'" (turn 21); narrator card did NOT show it: does the story fit it? — „"The wolf cull for the morning — mark me down for it, please." The clerk came off her stool for it, took the green-stamped paper off the nail, and laid it flat on the desk between them. "Brush, mark, then stamp." The brush was hers, the mar…“
- Zug 22 (Nachricht 44): stored interest "advises novices freely on which board jobs suit a new sword" (turn 21); narrator card did NOT show it: does the story fit it? — „"The wolf cull for the morning — mark me down for it, please." The clerk came off her stool for it, took the green-stamped paper off the nail, and laid it flat on the desk between them. "Brush, mark, then stamp." The brush was hers, the mar…“
- Zug 24 (Nachricht 48): stored voice "terse, dry practical advice, barely looking up from the ledger" (turn 23); narrator card did NOT show it: does the story fit it? — „The lane between the Guild and the Rest held two lamps and a drunk, and the drunk was the meeting: a drover grown gray in the beard, sitting on the Rest's own step because it was warmer than anywhere else, who looked up at the young sword a…“
- Zug 100 (Nachricht 200): stored voice "flat and unyielding, giving orders of his own" (turn 99); narrator card not checked (requests missing): does the story fit it? — „… Herren on the wood pile with the boat-hook across it now instead of beside it, Denner standing where the causeway met the stones. The cold came up out of the water faster after that. Alaric's breath showed faintly between them and the reed…“
- Zug 137 (Nachricht 274): stored voice "deliberate, teacherly; makes the child show his work first" (turn 136); narrator card not checked (requests missing): does the story fit it? — „Owain unfolded his arms at last and considered it the way he considered everything, from the heels up. "Full light and low water," he agreed. "That's the right half of the day for it. Mud doesn't lie long — a night's rain or a morning wind …“
- Zug 142 (Nachricht 284): stored manner "gives little warmth — a brief hard forearm grip is as much as the man ever gives" (turn 141); narrator card not checked (requests missing): does the story fit it? — „…he camp went on with its own readying — Herren's boat-hook clattered somewhere, Denner's voice gave orders at the stones, the torches stood in a crock by the fire dripping their second coat. The reed bundle he built at the fire's edge: a do…“
- Zug 142 (Nachricht 284): stored manner "speaks her marsh-lore to nobody in particular while she works the pot" (turn 141); narrator card not checked (requests missing): does the story fit it? — „The broth was thick with marsh-beans and a strip of smoked eel, and Saeth ladled it without ceremony into whoever held out a bowl. Alaric ate his by the fire among the cutters, the warmth of it settling into the day's weariness; nobody talk…“
- Zug 152 (Nachricht 304): stored voice "flat, low-breathed talk by the water, plain and unhurried" (turn 151); narrator card not checked (requests missing): does the story fit it? — „Denner took his time answering, eyes never leaving the gap. "I know my own rule," he breathed. "Bank's the word. If it touches, you'll hear me before you see me move — I'll have the camp on its feet before its head's out of the water." A pa…“
- Zug 153 (Nachricht 306): stored manner "unhurried even on watch, worrying at the pole's wood while he speaks" (turn 152); narrator card not checked (requests missing): does the story fit it? — „Denner answered with the smallest dip of his chin, eyes still south. "Then hold your sill and hold your tongue. I'll say when." So the watch went on. The smell thinned by degrees, the way a wet cloak dries — never all at once, just less at …“
- Zug 164 (Nachricht 328): stored manner "thinks things through out loud, in pieces" (turn 163); narrator card not checked (requests missing): does the story fit it? — „…ff is not a touch of bank at the sill. So: mud side moves, we lie still and let Owain and you read it. Mud side crosses the waterline, or anything shows on your shingle, I wake the camp loud enough to raise the dead." He shrugged, a big slo…“
- Zug 168 (Nachricht 336): stored voice "breath-height voice, reads crossings and smells in low quiet words" (turn 167); narrator card not checked (requests missing): does the story fit it? — „…econd hour wore itself out the way the first one had: water, fire-tick, breath. Wynn stopped shifting her weight somewhere in the middle of it, settling into stillness the way old watchers do, her blade flat across her knees and one thumb r…“
- Zug 169 (Nachricht 338): stored manner "settles into old-watcher stillness on a long watch, blade flat across her knees" (turn 168); narrator card not checked (requests missing): does the story fit it? — „… black mouth between the reed stands, wide as a punt is long, holding its cold. Wynn read it the way he did, in silence, her bare edge resting along her thigh. The fire behind them was down to grey ash and one red ember-eye. Nothing moved i…“
- … 1 weitere in npc-pulse.json

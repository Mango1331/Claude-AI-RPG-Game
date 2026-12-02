# NPC/PULSE-Auswertung – 20261202-015342Z-npc_pulse_test

> Automatisch aus den gespeicherten Chatrecords, Events und Requests, ohne Modellaufruf. Regelverletzungen nur, wo die Records sie sicher tragen; semantische Zweifelsfälle stehen mit Originalstelle unter „Zum Review“. Nicht erreichte Testziele sind **fehlende Abdeckung**, weder bestanden noch fehlgeschlagen.

## Abdeckung

| Testziel | Bedeutung | Anzahl | Status |
|---|---|---:|---|
| npc_first_meetings | people met for the first time | 8 | beobachtet |
| npc_returns | a known person present again in a later presence (E2-A) | 1 | beobachtet |
| npc_return_met | a return the extractor reported as met and the engine took | 0 | **nicht abgedeckt** |
| npc_met_refused | a reported presence the engine refused (met_*) | 0 | **nicht abgedeckt** |
| arrival_cards | turns with an arrival card NOT YET SHOWN (E2-B R6) | 0 | **nicht abgedeckt** |
| desk_handler | a Guild desk handler who learned his acceptance or turn-in (E2-A) | 0 | **nicht abgedeckt** |
| multi_npc_scenes | replies with two or more people present | 5 | beobachtet |
| shared_travel | people who travelled along with him | 0 | **nicht abgedeckt** |
| agreement_personal | agreements with Alaric as a party (E2-B R7) | 1 | beobachtet |
| agreement_taken_up | an agreement updated or settled in a later turn | 0 | **nicht abgedeckt** |
| agreement_settled | an agreement of his settled | 0 | **nicht abgedeckt** |
| agreement_npc_only | agreements between other people only | 0 | **nicht abgedeckt** |
| agreement_unbound | promise/debt threads stored without parties | 0 | **nicht abgedeckt** |
| agreement_on_card | an open agreement shown whole on a later narrator card (partial: only cut by the card cap) | 0 | **nicht abgedeckt** |
| anchor_stored | a personality anchor stored (E3 R10) | 3 | beobachtet |
| anchor_changed | an anchor changed in a later presence | 0 | **nicht abgedeckt** |
| anchor_refused_first_contact | a trait refused at a first contact | 0 | **nicht abgedeckt** |
| anchor_refused_mood | a mood refused as a trait | 0 | **nicht abgedeckt** |
| anchor_on_card | a stored anchor shown whole on a later narrator card (partial: only cut by the card cap) | 2 | beobachtet |
| pulse_travel | PULSE draws on the road | 5 | beobachtet |
| pulse_pause | PULSE draws while resting or waiting | 1 | beobachtet |
| pulse_scene | PULSE draws in a town or the wild | 12 | beobachtet |
| pulse_dungeon | PULSE draws in a dungeon | 0 | **nicht abgedeckt** |
| pulse_open | open PULSE windows | 1 | beobachtet |
| pulse_interrupt | a rest cut short by PULSE | 0 | **nicht abgedeckt** |
| pulse_wanderer | a dungeon wanderer bound by PULSE | 0 | **nicht abgedeckt** |
| pulse_threat_refused | a new threat the engine refused (pulse/road/envelope/dungeon rules) | 1 | beobachtet |
| quest_completed | Guild contracts completed | 1 | beobachtet |

## Regelverletzungen (automatisch, belastbar)

- **agreement_pc_without_presence** (Zug 19, Nachricht 38): thread.t19.1: Alaric bound as a party while none of its other parties was present — „"I'll come cut reed with you on the next dry day, Denner — I'll hold you to the day's wage and supper." "Done," Denner said, and had the bowl out of his hands before it could be declined a second time. "Don't wear gloves if you've got good …“

## NPC

Personen: 8 · Wiederbegegnungen: 1 · gemeinsame Reisen: 0 · Antworten mit ≥ 2 Personen: 5 (höchstens 3) · Ankunftskarten: 0 · Gildenbearbeiter: 0/0

| Person | erster Zug | Spannen | Rückkehr | Anker |
|---|---:|---:|---:|---:|
| clerk (npc.glassmere_clerk) | 3 | 0 | 0 | 0 |
| clerk (npc.glassmereclerk) | 4 | 2 | 1 | 3 |
| villager (npc.bakerwoman) | 5 | 1 | 0 | 0 |
| reed-cutter (npc.saeth_reed_cutter) | 17 | 1 | 0 | 0 |
| reed-cutter (npc.boy_boathook) | 17 | 1 | 0 | 0 |
| reed-cutter (npc.broad_reed_cutter) | 17 | 1 | 0 | 0 |
| drover (npc.drover) | 24 | 0 | 0 | 0 |
| Marla (npc.marla) | 24 | 1 | 0 | 0 |

**Wiederbegegnungen**

- Zug 19: clerk — Eintritt ohne `met` — „"I'll come cut reed with you on the next dry day, Denner — I'll hold you to the day's wage and supper." "Done," Denner said, and had the bowl out of his hands before it could be declined a second time. "Don't wear gloves if you've got good …“

**Absprachen**

| Thread | Art | Parteien | eröffnet | Verlauf | später aufgegriffen | auf späterer Karte |
|---|---|---|---:|---|---|---|
| Denner agreed to a day of paid reed-cutting with the cutters plus supper, on the next dry  | promise | pc, npc.broad_reed_cutter | 19 | 19:open | nein | – |

**Persönlichkeitsanker**

| Zug | Person | Merkmal | Wert | ersetzt | spätere Karte |
|---:|---|---|---|---|---|
| 21 | clerk | manner | dry, brisk clerk; 'I don't sell the notices, I keep them dry' | nein | voll (Zug 22) |
| 21 | clerk | interest | advises novices freely on which board jobs suit a new sword | nein | nein |
| 23 | clerk | voice | terse, dry practical advice, barely looking up from the ledger | nein | voll (Zug 24) |

**Abgelehnte NPC-Meldungen** (Regel: Anzahl)

anchor_scope: 1 · anchor_absent: 1

## PULSE

Entscheidungen: 18 · offen: 1 · offene je 10 Eingaben: 0.3 · je 8 Spielstunden: 0.2 · Pausen-Folgezüge: 0 · Rast-Unterbrechungen (Korrektur): 0 · gleiche Art kurz hintereinander: 0

| Exposition/Rahmen | Würfe | offen | Arten | Buchungssignal (likely/none; Heuristik) | Weltfolgen / v2-Abdeckung |
|---|---:|---:|---|---|---|
| scene/street | 1 | 0 | – | 0/0 | persons 1, threads: 0 (1/1 Antworten erfasst), npc_reentries: 0 (1/1 Antworten erfasst) |
| scene/inside | 3 | 0 | – | 0/0 | places 2, threads: 0 (3/3 Antworten erfasst), npc_reentries: 0 (3/3 Antworten erfasst) |
| travel/travel | 5 | 1 | meeting 1 | 1/0 | persons 5, objects 2, threads: 5 (5/5 Antworten erfasst), npc_reentries: 1 (5/5 Antworten erfasst) |
| scene/wild | 8 | 0 | – | 0/0 | creatures 2, threads: 6 (8/8 Antworten erfasst), npc_reentries: 0 (8/8 Antworten erfasst) |
| pause/inside | 1 | 0 | – | 0/0 | threads: 0 (1/1 Antworten erfasst), npc_reentries: 0 (1/1 Antworten erfasst) |

**Abgelehnte neue Bedrohungen** (Regel: Anzahl)

attack_commitment: 1

## Integration

Extraktion: none 1, applied 30 · Foldfehler: 0 · Verträge aktiv/abgeschlossen: 1/1

Abgelehnte Deltas je Regel: schema 4, scene_context 3, standpoint_evidence 3, no_go 2, time_authority 2, guild_canon 1, engine_owned_fact 1, guild_quest_detail 1, anchor_scope 1, anchor_absent 1, world_rule 1, engine_recovery 1, attack_commitment 1

## Zum Review (semantische Zweifelsfälle mit Originalstelle)

**new_world_content_in_closed_window** (4)

- Zug 3 (Nachricht 6): closed window, yet 1 new person(s) (may be his own doing) — „The gates of Glassmere took his measure in shadow first — a cool band across the cobbles — and then he was through, into the noise. Cart wheels on stone, a woman arguing cheerfully with a fishmonger, the sour-sweet smell of tanning leather …“
- Zug 12 (Nachricht 24): closed window, yet 1 new creature(s) (may be his own doing) — „He found his spot with care: a tussock clump within easy view of the punt, with the water's edge in sight below it and the reeds at his back. He got his boots settled before the settling mattered, drew the sword across his knees where the s…“
- Zug 17 (Nachricht 34): closed window, yet 3 new person(s) (may be his own doing) — „The way upstream kept him on the cutter's old track, the mud firmer here, the reeds tall on both sides and rattling dryly against each other as the light failed. Once something slipped into the water off to his left — a plain splash and rip…“
- Zug 32 (Nachricht 64): closed window, yet 1 new creature(s) (may be his own doing) — „The oak gave him his cover for the taking: the trunk leaned, and its root-plate on the uphill side made a knee-high wall of root and thrown earth, and he settled into the corner where trunk met root with the sword across his knee. Downwind …“

**anchor_use** (3)

- Zug 22 (Nachricht 44): stored manner "dry, brisk clerk; 'I don't sell the notices, I keep them dry'" (turn 21); narrator card showed it whole (turn 22): does the story fit it? — „"The wolf cull for the morning — mark me down for it, please." The clerk came off her stool for it, took the green-stamped paper off the nail, and laid it flat on the desk between them. "Brush, mark, then stamp." The brush was hers, the mar…“
- Zug 22 (Nachricht 44): stored interest "advises novices freely on which board jobs suit a new sword" (turn 21); narrator card did NOT show it: does the story fit it? — „"The wolf cull for the morning — mark me down for it, please." The clerk came off her stool for it, took the green-stamped paper off the nail, and laid it flat on the desk between them. "Brush, mark, then stamp." The brush was hers, the mar…“
- Zug 24 (Nachricht 48): stored voice "terse, dry practical advice, barely looking up from the ledger" (turn 23); narrator card showed it whole (turn 24): does the story fit it? — „The lane between the Guild and the Rest held two lamps and a drunk, and the drunk was the meeting: a drover grown gray in the beard, sitting on the Rest's own step because it was warmer than anywhere else, who looked up at the young sword a…“

# Mechanik-Naturtest – Tabellen des Abschlussberichts

Erzeugt 2026-12-10T22:34Z aus `auswertung/*.eval.json`, `METRIKEN.json` und `ABRECHNUNG.json` mit `werkzeuge/mech_tables.py`, `campaign_table.py`, `misbook_classes.py`, `watch_table.py` und `metrics_groups.py`. Gruppen nach dem Kandidaten, auf dem ein Lauf startete (`messung/protokolle/runs.txt`). K17 `3eb7dc23` und K18 `be606453` haben denselben Produktcode.

## Summen je Gruppe (§13.10.2)

| Kennzahl | Ziel §13.10.2 | Phase 1 (a989a370) (16 Läufe) | Gezielte Prüfung (K17) (2 Läufe) | Phase 3 (K1–K15) (17 Läufe) | Phase 4 (K8–K15) (14 Läufe) | Phase 4 (K17–K18) (5 Läufe) | davon Endstand K17/K18 (Produkt 3eb7dc23) (7 Läufe) |
|---|---|---|---|---|---|---|---|
| gewertete Eingaben | – | 175 | 30 | 951 | 201 | 64 | 94 |
| legitim / unzulässig / unklar | – | 163 / 12 / 0 | 30 / 0 / 0 | 873 / 77 / 1 | 184 / 15 / 2 | 57 / 7 / 0 | 87 / 7 / 0 |
| Unmittelbar erfolgreich | ≥ 95 % | 115/163 = 70,6 % | 24/30 = 80,0 % | 710/873 = 81,3 % | 143/184 = 77,7 % | 50/57 = 87,7 % | 74/87 = 85,1 % |
| Wiederhergestellt (Nenner: Gelegenheiten) | ≥ 99 % | 17/57 = 29,8 % (nicht erholt 32, nicht messbar 8) | 3/10 = 30,0 % (nicht erholt 6, nicht messbar 1) | 79/211 = 37,4 % (nicht erholt 122, nicht messbar 10) | 16/48 = 33,3 % (nicht erholt 27, nicht messbar 5) | 4/8 = 50,0 % (nicht erholt 3, nicht messbar 1) | 7/18 = 38,9 % (nicht erholt 9, nicht messbar 2) |
| Hilfsgröße: legitim sofort oder nach ≤ 1 Eingabe | – | 123/163 = 75,5 % | 25/30 = 83,3 % | 745/873 = 85,3 % | 157/184 = 85,3 % | 52/57 = 91,2 % | 77/87 = 88,5 % |
| Falsche Ablehnungen | – | 26 | 5 | 91 | 29 | 6 | 11 |
| Korrekte Ablehnungen unzulässiger Handlungen | 100 % im Schutzkorpus | 11/12 = 91,7 % | – | 72/77 = 93,5 % | 15/15 = 100,0 % | 7/7 = 100,0 % | 7/7 = 100,0 % |
| Fehlbuchungen (P) | 0 | 11 | 1 | 37 | 4 | 0 | 1 |
| Ketten (davon > 2 Züge) | keine wiederkehrende | 8 (3) | 3 (2) | 31 (16) | 8 (4) | 0 (0) | 3 (2) |
| NPC-Wiederverwendung | ≥ 90 % | 7/10 = 70,0 % | 2/3 = 66,7 % | 84/107 = 78,5 % | 8/10 = 80,0 % | 5/5 = 100,0 % | 7/8 = 87,5 % |
| Produktabbrüche | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Spielqualität (Mittel 1–5) | – | 3,87 | 3,87 | 3,61 | 3,75 | 4,12 | 4,04 |

## Je Lauf

| Lauf | Kandidat | Eingaben | legitim j/n/u | sofort | falsche Abl. | Fehlb. | erholt / Gel. | NPC | Ketten (>2) | Qualität | Ende |
|---|---|---|---|---|---|---|---|---|---|---|---|
| M1-A-31001 | M0 | 15 | 15/0/0 | 4/15 | 7 | 1 | 1/12 | 0/1 | 2 (1) | 2,80 | – |
| M1-A-31002 | M0 | 15 | 14/1/0 | 13/14 | 1 | 0 | 3/4 | 2/2 | 0 (0) | 4,73 | – |
| M1-C-31005-T1 | M0 | 15 | 14/1/0 | 11/14 | 0 | 1 | 1/3 | 1/1 | 0 (0) | 3,73 | – |
| M1-C-31006 | M0 | 15 | 14/1/0 | 6/14 | 6 | 2 | 2/8 | 0/1 | 1 (1) | 3,33 | – |
| M1-D-31007-T1 | M0 | 6 | 6/0/0 | 5/6 | 0 | 0 | 0/0 | 0/0 | 0 (0) | 4,50 | – |
| M1-D-31007 | M0 | 2 | 2/0/0 | 2/2 | 0 | 0 | 0/0 | 0/0 | 0 (0) | 5,00 | – |
| M1-D-31009-T1 | M0 | 1 | 1/0/0 | 0/1 | 0 | 0 | 0/1 | 0/0 | 0 (0) | – | – |
| M1-D-31009-T2 | M0 | 9 | 8/1/0 | 6/8 | 1 | 0 | 2/5 | 0/0 | 2 (0) | 3,56 | – |
| M1-E-31008 | M0 | 9 | 9/0/0 | 6/9 | 3 | 0 | 0/3 | 0/0 | 1 (0) | 3,89 | – |
| M1-E-31011 | M0 | 9 | 8/1/0 | 5/8 | 1 | 1 | 3/4 | 0/0 | 0 (0) | 4,22 | – |
| M1-F-31010-T1 | M0 | 15 | 14/1/0 | 9/14 | 5 | 0 | 2/5 | 1/1 | 1 (0) | 3,47 | – |
| M1-F-31013-T1 | M0 | 0 | 0/0/0 | 0/0 | 0 | 0 | 0/0 | 0/0 | 0 (0) | – | – |
| M1-G-31012 | M0 | 20 | 18/2/0 | 9/18 | 2 | 5 | 1/9 | 1/2 | 1 (1) | 3,75 | – |
| M1-G-31015 | M0 | 14 | 10/4/0 | 10/10 | 0 | 0 | 0/0 | 1/1 | 0 (0) | 4,21 | – |
| M1-H-31014-T1 | M0 | 15 | 15/0/0 | 14/15 | 0 | 1 | 1/2 | 0/0 | 0 (0) | 4,07 | – |
| M1-H-31017-T1 | M0 | 15 | 15/0/0 | 15/15 | 0 | 0 | 1/1 | 1/1 | 0 (0) | 4,40 | – |
| M2-F-31019 | K17 | 15 | 15/0/0 | 12/15 | 3 | 0 | 1/5 | 1/2 | 1 (1) | 3,80 | done |
| M2-F-31021 | K17 | 15 | 15/0/0 | 12/15 | 2 | 1 | 2/5 | 1/1 | 2 (1) | 3,93 | done |
| M3-M-32045 | K2 | 79 | 67/12/0 | 51/67 | 9 | 3 | 5/21 | 6/10 | 3 (2) | 3,19 | ui (transport) |
| M3-M-32051 | K4 | 80 | 76/4/0 | 53/76 | 14 | 0 | 9/27 | 4/5 | 4 (2) | 3,26 | done (turn_limit) |
| M3-M-32059-T1 | K13 | 80 | 75/4/1 | 66/75 | 8 | 1 | 6/12 | 11/13 | 3 (2) | 3,74 | done (turn_limit) |
| M3-M-32059 | K12 | 40 | 39/1/0 | 33/39 | 5 | 1 | 2/6 | 1/1 | 1 (0) | 3,67 | harness (transport) |
| M3-R-32043 | K2 | 80 | 76/4/0 | 60/76 | 11 | 4 | 17/29 | 5/5 | 3 (2) | 3,77 | done (turn_limit) |
| M3-R-32049-T1 | K4 | 36 | 31/5/0 | 17/31 | 9 | 2 | 2/15 | 2/6 | 3 (2) | 2,61 | ui (transport) |
| M3-R-32049 | K3 | 32 | 31/1/0 | 24/31 | 5 | 2 | 3/8 | 2/3 | 1 (1) | 3,94 | container_restart (transport) |
| M3-R-32053 | K6 | 61 | 53/8/0 | 41/53 | 2 | 8 | 4/14 | 11/15 | 0 (0) | 3,93 | harness (transport) |
| M3-R-32061-T1 | K13 | 78 | 76/2/0 | 66/76 | 3 | 0 | 4/14 | 10/12 | 3 (0) | 3,79 | harness (budget) |
| M3-R-32061 | K12 | 42 | 41/1/0 | 35/41 | 1 | 3 | 1/7 | 1/2 | 2 (1) | 3,79 | ui (transport) |
| M3-W-32041-T1 | K4 | 60 | 57/3/0 | 50/57 | 5 | 3 | 7/12 | 10/13 | 1 (1) | 3,75 | ui (transport) |
| M3-W-32041 | K1 | 40 | 31/9/0 | 24/31 | 3 | 4 | 3/12 | 3/3 | 2 (1) | 3,30 | harness (transport) |
| M3-W-32047-T1 | K5 | 33 | 30/3/0 | 28/30 | 1 | 1 | 1/3 | 2/2 | 1 (0) | 3,82 | harness (transport) |
| M3-W-32047 | K3 | 33 | 32/1/0 | 28/32 | 3 | 0 | 4/7 | 3/3 | 1 (0) | 3,97 | aborted (transport) |
| M3-W-32055 | K8 | 17 | 17/0/0 | 16/17 | 0 | 0 | 1/2 | 1/1 | 0 (0) | 3,82 | ui (transport) |
| M3-W-32057 | K9 | 80 | 64/16/0 | 52/64 | 4 | 3 | 6/13 | 4/4 | 2 (1) | 3,46 | done (turn_limit) |
| M3-W-32063 | K15 | 80 | 77/3/0 | 66/77 | 8 | 2 | 4/9 | 8/9 | 1 (1) | 3,77 | done (turn_limit) |
| M4-A-31001 | K8 | 15 | 15/0/0 | 13/15 | 2 | 0 | 2/2 | 0/1 | 0 (0) | 4,33 | done |
| M4-A-31002 | K8 | 13 | 13/0/0 | 9/13 | 3 | 1 | 1/6 | 1/1 | 2 (0) | 3,62 | harness |
| M4-C-31005 | K12 | 15 | 15/0/0 | 11/15 | 4 | 0 | 3/4 | 1/1 | 0 (0) | 3,93 | done |
| M4-C-31006 | K14 | 15 | 12/3/0 | 9/12 | 3 | 0 | 1/3 | 0/0 | 0 (0) | 3,60 | done |
| M4-D-31007 | K14 | 12 | 12/0/0 | 11/12 | 1 | 0 | 1/1 | 1/1 | 0 (0) | 4,50 | incomplete |
| M4-D-31009 | K14 | 15 | 13/2/0 | 12/13 | 0 | 0 | 0/1 | 0/0 | 0 (0) | 3,73 | harness |
| M4-E-31008 | K14 | 16 | 14/2/0 | 12/14 | 1 | 0 | 1/2 | 0/0 | 0 (0) | 4,19 | harness |
| M4-E-31011 | K14 | 9 | 9/0/0 | 8/9 | 1 | 0 | 2/2 | 0/0 | 0 (0) | 4,11 | defeat |
| M4-F-31010 | K14 | 14 | 14/0/0 | 7/14 | 7 | 1 | 0/7 | 0/0 | 2 (2) | 2,86 | harness |
| M4-F-31013 | K14 | 15 | 10/3/2 | 6/10 | 3 | 1 | 1/6 | 0/0 | 1 (1) | 2,73 | done |
| M4-G-31012 | K14 | 14 | 11/3/0 | 6/11 | 1 | 1 | 1/5 | 2/3 | 1 (1) | 3,07 | harness |
| M4-G-31015-T1 | K15 | 18 | 16/2/0 | 11/16 | 2 | 0 | 2/6 | 2/2 | 2 (0) | 3,39 | harness |
| M4-H-31014 | K14 | 15 | 15/0/0 | 15/15 | 0 | 0 | 0/0 | 0/0 | 0 (0) | 4,67 | done |
| M4-H-31017 | K15 | 15 | 15/0/0 | 13/15 | 1 | 0 | 1/3 | 1/1 | 0 (0) | 4,00 | done |
| M4-A-31029 | K17 | 14 | 14/0/0 | 13/14 | 1 | 0 | 1/2 | 2/2 | 0 (0) | 4,71 | harness |
| M4-D-31023 | K17 | 15 | 14/1/0 | 14/14 | 0 | 0 | 0/0 | 1/1 | 0 (0) | 4,33 | harness |
| M4-E-31025-T1 | K18 | 13 | 9/4/0 | 8/9 | 1 | 0 | 1/2 | 0/0 | 0 (0) | 3,85 | harness |
| M4-E-31025 | K17 | 8 | 7/1/0 | 6/7 | 0 | 0 | 0/0 | 0/0 | 0 (0) | 4,38 | ui |
| M4-G-31027 | K17 | 14 | 13/1/0 | 9/13 | 4 | 0 | 2/4 | 2/2 | 0 (0) | 3,43 | harness |

## Phase 3 nach Klasse

| Klasse | Läufe | Eingaben | sofort | falsche Abl. | Fehlb. | erholt / Gel. | Kampfeinstiege ok / gesamt | Zusatzeingaben bis Treffer | HUD/gemischt-Anteil | Qualität |
|---|---|---|---|---|---|---|---|---|---|---|
| Warrior | 7 | 343 | 264/308 = 85,7 % | 24 | 13 | 26/58 | 33/51 | 73 | 87/343 = 25,4 % | 3,67 |
| Rogue | 6 | 329 | 243/308 = 78,9 % | 31 | 19 | 31/87 | 17/25 | 16 | 53/329 = 16,1 % | 3,70 |
| Mage | 4 | 279 | 203/257 = 79,0 % | 36 | 5 | 22/66 | 12/17 | 12 | 38/279 = 13,6 % | 3,44 |

## Bedienungsart (alle Phasen)

| Gruppe | Bedienweg | Eingaben | legitim | sofort | falsche Abl. |
|---|---|---|---|---|---|
| Phase 1 (a989a370) | hud | 1 | 1 | 0/1 = 0,0 % | 0 |
| Phase 1 (a989a370) | mixed | 12 | 10 | 5/10 = 50,0 % | 3 |
| Phase 1 (a989a370) | text | 162 | 152 | 110/152 = 72,4 % | 23 |
| Gezielte Prüfung (K17) | mixed | 1 | 1 | 1/1 = 100,0 % | 0 |
| Gezielte Prüfung (K17) | text | 29 | 29 | 23/29 = 79,3 % | 5 |
| Phase 3 (K1–K15) | hud | 10 | 10 | 6/10 = 60,0 % | 2 |
| Phase 3 (K1–K15) | mixed | 168 | 146 | 118/146 = 80,8 % | 16 |
| Phase 3 (K1–K15) | text | 773 | 717 | 586/717 = 81,7 % | 73 |
| Phase 4 (K8–K15) | hud | 3 | 3 | 3/3 = 100,0 % | 0 |
| Phase 4 (K8–K15) | mixed | 38 | 35 | 26/35 = 74,3 % | 4 |
| Phase 4 (K8–K15) | text | 160 | 146 | 114/146 = 78,1 % | 25 |
| Phase 4 (K17–K18) | mixed | 21 | 16 | 14/16 = 87,5 % | 1 |
| Phase 4 (K17–K18) | text | 43 | 41 | 36/41 = 87,8 % | 5 |
| davon Endstand K17/K18 (Produkt 3eb7dc23) | mixed | 22 | 17 | 15/17 = 88,2 % | 1 |
| davon Endstand K17/K18 (Produkt 3eb7dc23) | text | 72 | 70 | 59/70 = 84,3 % | 10 |

## Reisen, Kampfeinstiege, Zahlungen

| Gruppe | Reiseurteile | verlorener Wunsch | Kampfeinstiege ok / gesamt (Zusatzeingaben) | Zahlungen (Betrag richtig) | Bestätigung |
|---|---|---|---|---|---|
| Phase 1 (a989a370) | block 2, goal 42, goal_area 11, halt 2, other 1, scene 16, stayed 1, unclear 1 | 2 | 1/8 (1) | 26 (22) | card_shown 1, none 25 |
| Gezielte Prüfung (K17) | goal 4, scene 3 | 0 | 0/0 (0) | 6 (6) | none 6 |
| Phase 3 (K1–K15) | block 15, goal 212, goal_area 22, halt 7, other 5, scene 129, stayed 15 | 18 | 62/93 (101) | 102 (84) | card_confirmed 6, card_shown 10, none 86 |
| Phase 4 (K8–K15) | block 4, goal 47, goal_area 1, halt 1, scene 15, stayed 1 | 2 | 6/8 (1) | 26 (19) | none 26 |
| Phase 4 (K17–K18) | goal 19, scene 4 | 0 | 3/5 (3) | 10 (10) | card_confirmed 1, card_shown 1, none 8 |
| davon Endstand K17/K18 (Produkt 3eb7dc23) | goal 23, scene 7 | 0 | 3/5 (3) | 16 (16) | card_confirmed 1, card_shown 1, none 14 |

## Ursachen (Fälle je Gruppe)

| Ursache | Phase 1 (a989a370) | Gezielte Prüfung (K17) | Phase 3 (K1–K15) | Phase 4 (K8–K15) | Phase 4 (K17–K18) | davon Endstand K17/K18 (Produkt 3eb7dc23) |
|---|---|---|---|---|---|---|
| extractor_dropped | 10 | 0 | 30 | 4 | 2 | 2 |
| planner_missed | 3 | 0 | 18 | 0 | 1 | 1 |
| clarify_trade | 3 | 0 | 13 | 0 | 0 | 0 |
| extractor_incomplete | 0 | 0 | 13 | 0 | 0 | 0 |
| offer_rejected | 0 | 4 | 0 | 5 | 0 | 4 |
| price_not_binding | 0 | 0 | 13 | 0 | 0 | 0 |
| fee_agreement_not_read | 3 | 0 | 1 | 2 | 2 | 2 |
| hud_binding_error | 0 | 0 | 9 | 0 | 0 | 0 |
| planner_scene_for_place | 2 | 0 | 6 | 0 | 0 | 0 |
| travel_time_flat | 5 | 0 | 3 | 0 | 0 | 0 |
| engine_false_refusal | 1 | 0 | 6 | 0 | 0 | 0 |
| narrator_contradiction | 1 | 0 | 6 | 0 | 0 | 0 |
| location_desync | 0 | 0 | 4 | 2 | 0 | 0 |
| price_coin_word | 2 | 0 | 0 | 4 | 0 | 0 |
| extractor_band_from_prose | 0 | 0 | 5 | 0 | 0 | 0 |
| extractor_failed | 0 | 1 | 0 | 3 | 0 | 1 |
| extractor_schema_line | 0 | 0 | 5 | 0 | 0 | 0 |
| new_place_area | 3 | 0 | 2 | 0 | 0 | 0 |
| offer_not_recorded | 1 | 0 | 2 | 0 | 1 | 1 |
| price_guard_misfire | 0 | 1 | 2 | 1 | 0 | 1 |
| narrator_overreach | 0 | 0 | 3 | 1 | 0 | 0 |
| ok | 0 | 0 | 4 | 0 | 0 | 0 |
| place_split_quest_site | 0 | 0 | 4 | 0 | 0 | 0 |
| planner_failed | 0 | 0 | 4 | 0 | 0 | 0 |
| creature_not_created | 0 | 0 | 3 | 0 | 0 | 0 |
| currency | 0 | 0 | 1 | 2 | 0 | 0 |
| place_split_reset_present | 0 | 0 | 3 | 0 | 0 | 0 |
| planner_buy_as_sell | 0 | 0 | 0 | 3 | 0 | 0 |
| planner_price_words | 1 | 1 | 0 | 0 | 0 | 1 |
| barter_as_purchase | 0 | 0 | 2 | 0 | 0 | 0 |
| clarify_blocked_paid_retell | 0 | 0 | 0 | 0 | 1 | 1 |
| coin_as_item | 1 | 0 | 1 | 0 | 0 | 0 |
| conditional_buy_not_settled | 0 | 1 | 0 | 0 | 0 | 1 |
| conditional_travel_false_refusal | 0 | 0 | 1 | 1 | 0 | 0 |
| deposit_not_bookable | 0 | 1 | 0 | 0 | 0 | 1 |
| extractor_answer_without_amount | 1 | 0 | 0 | 1 | 0 | 0 |
| extractor_wrong_ref | 2 | 0 | 0 | 0 | 0 | 0 |
| go_with_combat_step | 0 | 0 | 2 | 0 | 0 | 0 |
| harness_hud_selection_unconfirmed | 0 | 0 | 2 | 0 | 0 | 0 |
| hud_selection_checked_at_click | 0 | 0 | 0 | 0 | 1 | 1 |
| included_food_not_his | 0 | 0 | 2 | 0 | 0 | 0 |
| infrastructure | 0 | 0 | 2 | 0 | 0 | 0 |
| offer_price_lock | 0 | 0 | 2 | 0 | 0 | 0 |
| payment_card_lost | 0 | 0 | 2 | 0 | 0 | 0 |
| planner_misread | 0 | 0 | 2 | 0 | 0 | 0 |
| planner_wrong_place | 0 | 0 | 1 | 1 | 0 | 0 |
| quest_object_duplicate | 0 | 0 | 0 | 2 | 0 | 0 |
| quest_object_unlinked | 0 | 0 | 2 | 0 | 0 | 0 |
| stale_price_clarify | 0 | 1 | 0 | 0 | 0 | 1 |
| travel_halt | 1 | 0 | 1 | 0 | 0 | 0 |
| travel_halt_not_booked | 0 | 0 | 2 | 0 | 0 | 0 |
| wait_cap_120 | 0 | 0 | 2 | 0 | 0 | 0 |
| buy_bound_to_rejected_bundle | 0 | 0 | 0 | 1 | 0 | 0 |
| buy_decision_expired_on_move | 0 | 0 | 1 | 0 | 0 | 0 |
| canon_fee_bypassed | 0 | 0 | 1 | 0 | 0 | 0 |
| charge_words | 1 | 0 | 0 | 0 | 0 | 0 |
| clarify_place | 0 | 0 | 0 | 1 | 0 | 0 |
| clarify_skill | 0 | 0 | 0 | 1 | 0 | 0 |
| clock_desync | 0 | 0 | 1 | 0 | 0 | 0 |
| consequence | 1 | 0 | 0 | 0 | 0 | 0 |
| correct | 1 | 0 | 0 | 0 | 0 | 0 |
| counterparty_pronoun | 0 | 0 | 1 | 0 | 0 | 0 |
| credit_not_bookable | 0 | 0 | 1 | 0 | 0 | 0 |
| double_booking_pair | 0 | 0 | 0 | 1 | 0 | 0 |
| engine_consumed_whole_item | 0 | 0 | 1 | 0 | 0 | 0 |
| extractor | 0 | 0 | 0 | 1 | 0 | 0 |
| extractor_emergency | 1 | 0 | 0 | 0 | 0 | 0 |
| extractor_group_young | 0 | 0 | 1 | 0 | 0 | 0 |
| extractor_individual_rank | 1 | 0 | 0 | 0 | 0 | 0 |
| extractor_loot_double_dip | 0 | 0 | 1 | 0 | 0 | 0 |
| extractor_rejected_wage | 0 | 0 | 1 | 0 | 0 | 0 |
| extractor_wrong_entity | 0 | 0 | 1 | 0 | 0 | 0 |
| generous_free_night | 0 | 0 | 1 | 0 | 0 | 0 |
| give_target_new_person | 0 | 0 | 1 | 0 | 0 | 0 |
| go_dropped_npc_actor | 0 | 0 | 1 | 0 | 0 | 0 |
| halt_time_vs_route | 0 | 0 | 1 | 0 | 0 | 0 |
| handover_words_not_read | 1 | 0 | 0 | 0 | 0 | 0 |
| harness_send_path | 0 | 0 | 1 | 0 | 0 | 0 |
| hud_binding_lost | 0 | 0 | 1 | 0 | 0 | 0 |
| hud_binding_surrender_target | 0 | 0 | 0 | 1 | 0 | 0 |
| hud_binding_surrender_terms | 0 | 0 | 0 | 1 | 0 | 0 |
| hud_mark_blocks_declared_step | 1 | 0 | 0 | 0 | 0 | 0 |
| hud_selection_changed | 0 | 0 | 1 | 0 | 0 | 0 |
| hud_selection_guard | 0 | 0 | 0 | 1 | 0 | 0 |
| hud_target_required | 0 | 0 | 1 | 0 | 0 | 0 |
| lot_booked_as_single_item | 0 | 0 | 1 | 0 | 0 | 0 |
| narrator_travel_overreach | 0 | 0 | 0 | 1 | 0 | 0 |
| npc_duplicate | 1 | 0 | 0 | 0 | 0 | 0 |
| offer_conditional_misread | 1 | 0 | 0 | 0 | 0 | 0 |
| offer_not_bound | 0 | 0 | 1 | 0 | 0 | 0 |
| one_kind_per_message | 0 | 0 | 0 | 1 | 0 | 0 |
| paid_breakfast_reoffered | 0 | 0 | 1 | 0 | 0 | 0 |
| party_word_form_of_address | 0 | 0 | 1 | 0 | 0 | 0 |
| pay_card_needed | 0 | 0 | 1 | 0 | 0 | 0 |
| payee_unclear | 0 | 0 | 0 | 1 | 0 | 0 |
| plan_readings_differ | 1 | 0 | 0 | 0 | 0 | 0 |
| planner_known_place_binding | 1 | 0 | 0 | 0 | 0 | 0 |
| planner_lot_to_single_item | 0 | 0 | 1 | 0 | 0 | 0 |
| planner_misread_referent | 0 | 0 | 1 | 0 | 0 | 0 |
| planner_price_evidence | 0 | 0 | 0 | 1 | 0 | 0 |
| planner_price_evidence_split | 1 | 0 | 0 | 0 | 0 | 0 |
| planner_repair_clarify | 0 | 0 | 1 | 0 | 0 | 0 |
| planner_search_for_board_read | 0 | 0 | 0 | 1 | 0 | 0 |
| planner_total_on_line | 1 | 0 | 0 | 0 | 0 | 0 |
| planner_unchosen_exit | 0 | 0 | 1 | 0 | 0 | 0 |
| planner_walk_folded_into_search | 0 | 0 | 1 | 0 | 0 | 0 |
| planner_wrong_destination | 0 | 0 | 1 | 0 | 0 | 0 |
| planner_wrong_offer | 1 | 0 | 0 | 0 | 0 | 0 |
| price_without_amount | 0 | 0 | 0 | 1 | 0 | 0 |
| price_without_coin_word | 0 | 0 | 1 | 0 | 0 | 0 |
| prompt | 0 | 0 | 1 | 0 | 0 | 0 |
| provider_transport | 1 | 0 | 0 | 0 | 0 | 0 |
| provider_unavailable | 0 | 0 | 1 | 0 | 0 | 0 |
| quest_anchor_place | 1 | 0 | 0 | 0 | 0 | 0 |
| reserved_quest_object | 0 | 0 | 1 | 0 | 0 | 0 |
| similar_service | 0 | 0 | 1 | 0 | 0 | 0 |
| target_clarify | 1 | 0 | 0 | 0 | 0 | 0 |
| use_before_purchase_object | 0 | 0 | 0 | 1 | 0 | 0 |
| wage_read_as_sale_offer | 0 | 0 | 0 | 1 | 0 | 0 |

## Phase 4: Gegenprobe gegen das Phase-1-Original (gleicher Leitfaden, Seed, Startort)

| Paar | Original | Eingaben | sofort | falsche Abl. | Fehlb. | Qualität | Gegenprobe | Eingaben | sofort | falsche Abl. | Fehlb. | Qualität |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A-31001 | M1-A-31001 | 15 | 4/15 | 7 | 1 | 2,80 | M4-A-31001 | 15 | 13/15 | 2 | 0 | 4,33 |
| A-31002 | M1-A-31002 | 15 | 13/14 | 1 | 0 | 4,73 | M4-A-31002 | 13 | 9/13 | 3 | 1 | 3,62 |
| C-31005 | M1-C-31005-T1 | 15 | 11/14 | 0 | 1 | 3,73 | M4-C-31005 | 15 | 11/15 | 4 | 0 | 3,93 |
| C-31006 | M1-C-31006 | 15 | 6/14 | 6 | 2 | 3,33 | M4-C-31006 | 15 | 9/12 | 3 | 0 | 3,60 |
| D-31007 | M1-D-31007-T1 | 6 | 5/6 | 0 | 0 | 4,50 | M4-D-31007 | 12 | 11/12 | 1 | 0 | 4,50 |
| D-31007 | M1-D-31007 | 2 | 2/2 | 0 | 0 | 5,00 | M4-D-31007 | 12 | 11/12 | 1 | 0 | 4,50 |
| D-31009 | M1-D-31009-T1 | 1 | 0/1 | 0 | 0 | – | M4-D-31009 | 15 | 12/13 | 0 | 0 | 3,73 |
| D-31009 | M1-D-31009-T2 | 9 | 6/8 | 1 | 0 | 3,56 | M4-D-31009 | 15 | 12/13 | 0 | 0 | 3,73 |
| E-31008 | M1-E-31008 | 9 | 6/9 | 3 | 0 | 3,89 | M4-E-31008 | 16 | 12/14 | 1 | 0 | 4,19 |
| E-31011 | M1-E-31011 | 9 | 5/8 | 1 | 1 | 4,22 | M4-E-31011 | 9 | 8/9 | 1 | 0 | 4,11 |
| F-31010 | M1-F-31010-T1 | 15 | 9/14 | 5 | 0 | 3,47 | M4-F-31010 | 14 | 7/14 | 7 | 1 | 2,86 |
| F-31013 | M1-F-31013-T1 | 0 | 0/0 | 0 | 0 | – | M4-F-31013 | 15 | 6/10 | 3 | 1 | 2,73 |
| G-31012 | M1-G-31012 | 20 | 9/18 | 2 | 5 | 3,75 | M4-G-31012 | 14 | 6/11 | 1 | 1 | 3,07 |
| G-31015 | M1-G-31015 | 14 | 10/10 | 0 | 0 | 4,21 | M4-G-31015-T1 | 18 | 11/16 | 2 | 0 | 3,39 |
| H-31014 | M1-H-31014-T1 | 15 | 14/15 | 0 | 1 | 4,07 | M4-H-31014 | 15 | 15/15 | 0 | 0 | 4,67 |
| H-31017 | M1-H-31017-T1 | 15 | 15/15 | 0 | 0 | 4,40 | M4-H-31017 | 15 | 13/15 | 1 | 0 | 4,00 |

## Phase 3: Kampagnen

| Lauf | Klasse | Eingaben | Ende | Aufträge an./erl. | Jagden ver./erl. | Kämpfe (gew./Flucht/verl.) | NPC wieder/Rückkehr (Doppel) | Qualität 1./2. Hälfte |
|---|---|---|---|---|---|---|---|---|
| M3-M-32045 | Mage | 78 | ui (transport) | 4/2 | 2/2 | 2 (2/0/0) | 6/11 (5) | 3,41 / 2,97 |
| M3-M-32051 | Mage | 80 | done (turn_limit) | 3/2 | 1/1 | 1 (1/0/0) | 4/5 (1) | 3,73 / 2,80 |
| M3-M-32059-T1 | Mage | 80 | done (turn_limit) | 4/3 | 2/2 | 5 (5/0/0) | 11/13 (2) | 4,05 / 3,42 |
| M3-M-32059 | Mage | 40 | harness (transport) | 2/1 | 2/1 | 4 (4/0/0) | 2/2 (0) | 3,80 / 3,55 |
| M3-R-32043 | Rogue | 80 | done (turn_limit) | 2/2 | 4/3 | 4 (4/0/0) | 5/5 (1) | 3,90 / 3,65 |
| M3-R-32049-T1 | Rogue | 36 | ui (transport) | 0/0 | 0/0 | 0 (0/0/0) | 2/6 (2) | 2,50 / 2,72 |
| M3-R-32049 | Rogue | 32 | container_restart (transport) | 2/1 | 2/1 | 2 (2/0/0) | 2/3 (1) | 3,81 / 4,06 |
| M3-R-32053 | Rogue | 61 | harness (transport) | 4/3 | 4/3 | 6 (4/1/0) | 11/15 (1) | 4,06 / 3,80 |
| M3-R-32061-T1 | Rogue | 78 | harness (budget) | 3/1 | 2/1 | 1 (1/0/0) | 10/12 (2) | 4,08 / 3,51 |
| M3-R-32061 | Rogue | 43 | ui (transport) | 2/1 | 2/0 | 1 (1/0/0) | 1/2 (1) | 4,19 / 3,38 |
| M3-W-32041-T1 | Warrior | 60 | ui (transport) | 4/3 | 3/2 | 3 (2/0/0) | 10/13 (2) | 4,13 / 3,37 |
| M3-W-32041 | Warrior | 40 | harness (transport) | 2/1 | 1/0 | 1 (1/0/0) | 3/3 (0) | 3,35 / 3,25 |
| M3-W-32047-T1 | Warrior | 33 | harness (transport) | 2/1 | 2/1 | 4 (4/0/0) | 2/2 (0) | 4,00 / 3,62 |
| M3-W-32047 | Warrior | 33 | aborted (transport) | 2/1 | 2/1 | 3 (3/0/0) | 3/3 (0) | 4,41 / 3,50 |
| M3-W-32055 | Warrior | 16 | ui (transport) | 2/1 | 2/1 | 2 (1/0/0) | 1/1 (0) | 4,00 / 3,67 |
| M3-W-32057 | Warrior | 80 | done (turn_limit) | 2/2 | 2/2 | 4 (4/0/0) | 5/5 (0) | 3,67 / 3,25 |
| M3-W-32063 | Warrior | 80 | done (turn_limit) | 4/3 | 4/3 | 5 (5/0/0) | 8/9 (2) | 3,73 / 3,83 |

## Langkampagnen je Lauf (Phase 3)

| Lauf | Kandidat | Klasse | Eingaben | Quests ang./erl. | Jagden vers./erl. | Kämpfe (gew./fl./verl.) | Orte / Rückkehr | NPC zurück / wiederverw. / Doppel | Qualität 1./2. Hälfte | Ende | fortsetzbar |
|---|---|---|---|---|---|---|---|---|---|---|---|
| M3-M-32045 | K2 | Mage | 79 | 4/2 | 2/2 | 2 (2/0/0) | 9 / 7 | 11 / 6 / 5 | 3,41 / 2,97 | ui | – |
| M3-M-32051 | K4 | Mage | 80 | 3/2 | 1/1 | 1 (1/0/0) | 15 / 6 | 5 / 4 / 1 | 3,73 / 2,80 | done | yes_with_caveats |
| M3-M-32059-T1 | K13 | Mage | 80 | 4/3 | 2/2 | 5 (5/0/0) | 12 / 14 | 13 / 11 / 2 | 4,05 / 3,42 | done | yes_with_caveats |
| M3-M-32059 | K12 | Mage | 40 | 2/1 | 2/1 | 4 (4/0/0) | 7 / 4 | 2 / 2 / 0 | 3,80 / 3,55 | harness | yes_with_caveats |
| M3-R-32043 | K2 | Rogue | 80 | 2/2 | 4/3 | 4 (4/0/0) | 15 / 10 | 5 / 5 / 1 | 3,90 / 3,65 | done | – |
| M3-R-32049-T1 | K4 | Rogue | 36 | 0/0 | 0/0 | 0 (0/0/0) | 6 / 2 | 6 / 2 / 2 | 2,50 / 2,72 | ui | – |
| M3-R-32049 | K3 | Rogue | 32 | 2/1 | 2/1 | 2 (2/0/0) | 7 / 2 | 3 / 2 / 1 | 3,81 / 4,06 | container_restart | – |
| M3-R-32053 | K6 | Rogue | 61 | 4/3 | 4/3 | 6 (4/1/0) | 10 / 2 | 15 / 11 / 1 | 4,06 / 3,80 | harness | yes_with_caveats |
| M3-R-32061-T1 | K13 | Rogue | 78 | 3/1 | 2/1 | 1 (1/0/0) | 16 / 8 | 12 / 10 / 2 | 4,08 / 3,51 | budget | yes_with_caveats |
| M3-R-32061 | K12 | Rogue | 42 | 2/1 | 2/0 | 1 (1/0/0) | 9 / 1 | 2 / 1 / 1 | 4,19 / 3,38 | harness/ui | yes_with_caveats |
| M3-W-32041-T1 | K4 | Warrior | 60 | 4/3 | 3/2 | 3 (2/0/0) | 8 / 4 | 13 / 10 / 2 | 4,13 / 3,37 | ui | – |
| M3-W-32041 | K1 | Warrior | 40 | 2/1 | 1/0 | 1 (1/0/0) | 6 / 2 | 3 / 3 / 0 | 3,35 / 3,25 | harness | – |
| M3-W-32047-T1 | K5 | Warrior | 33 | 2/1 | 2/1 | 4 (4/0/0) | 7 / 3 | 2 / 2 / 0 | 4,00 / 3,62 | harness | – |
| M3-W-32047 | K3 | Warrior | 33 | 2/1 | 2/1 | 3 (3/0/0) | 6 / 2 | 3 / 3 / 0 | 4,41 / 3,50 | aborted | – |
| M3-W-32055 | K8 | Warrior | 17 | 2/1 | 2/1 | 2 (1/0/0) | 4 / 2 | 1 / 1 / 0 | 4,00 / 3,67 | ui | yes |
| M3-W-32057 | K9 | Warrior | 80 | 2/2 | 2/2 | 4 (4/0/0) | 9 / 6 | 5 / 5 / 0 | 3,67 / 3,25 | done | yes_with_caveats |
| M3-W-32063 | K15 | Warrior | 80 | 4/3 | 4/3 | 5 (5/0/0) | 13 / 13 | 9 / 8 / 2 | 3,73 / 3,83 | done | yes_with_caveats |

Summen: quests_acc 44, quests_done 28, hunts 37, hunts_done 24, fights 48, won 44, fled 1, lost 0, places 159, returns 88, npc_ret 110, npc_reused 86, npc_dup 20

## Fehlbuchungen nach Art (geschützt: Geld, Besitz, Kampf, Quest; nicht geschützt: Zeit/Ort)

| Kandidaten | legitime Eingaben | Geld | Besitz | Kampf | Quest | **geschützt gesamt** | je 100 legitime | Zeit/Ort |
|---|---|---|---|---|---|---|---|---|
| M0 (a989a370) | 163 | 1 | 2 | 0 | 0 | **3** | 1,8 | 8 |
| K1–K6 | 484 | 5 | 4 | 6 | 2 | **17** | 3,5 | 10 |
| K8–K15 | 573 | 3 | 3 | 1 | 1 | **8** | 1,4 | 6 |
| K17/K18 | 87 | 1 | 0 | 0 | 0 | **1** | 1,1 | 0 |

| M0 (a989a370) | M1-A-31001 | M0 | 15 | Geld | the courier's one gold piece was booked as an inventory item 'the gold piece on the satchel's edge' (kind item, use tool) instead of +1 gold; gold sta |
| M0 (a989a370) | M1-C-31005-T1 | M0 | 5 | Zeit/Ort | time: Fenholt ('half a day by water, a day walking', carter t3; 'half a day if you walk the towpath', Merta t14) reached on foot with +60 travel +15 t |
| M0 (a989a370) | M1-C-31006 | M0 | 4 | Zeit/Ort | time: Marrowfen (old woman t3: 'half a day') reached in 60+15 min, d0 09:00 → 10:15, while the prose has 'The sun stood past noon' on arrival |
| M0 (a989a370) | M1-C-31006 | M0 | 13 | Zeit/Ort | time: Thornmill (innkeeper t12: 'maybe a day's walk') reached in 60+15 min, d1 08:30 → 09:45, while the prose has 'Thornmill came up in the early afte |
| M0 (a989a370) | M1-E-31011 | M0 | 7 | Zeit/Ort | time: Glimmerdeep, 'a morning north of the city' (t4), reached with +60 min, d0 09:15 → 10:15 (HUD 10:15), while the prose arrives in the afternoon (' |
| M0 (a989a370) | M1-G-31012 | M0 | 8 | Zeit/Ort | time: the clerk's 'Half a day's walk west' (t6/t7) and the prose ('By early afternoon the ground had begun to speak of the river') against +60 min boo |
| M0 (a989a370) | M1-G-31012 | M0 | 10 | Besitz | object: a look-alike 'Dole press accounts ledger' (obj.t20.dole_press_accounts_ledger, source how 'taken') booked to him without a take of his, while  |
| M0 (a989a370) | M1-G-31012 | M0 | 16 | Zeit/Ort | place/time: Dole's press farm, told 'south side of the ford ... half a mile on', is filed inside Glassmere town and reached in +15 min (13:40 → 13:55) |
| M0 (a989a370) | M1-G-31012 | M0 | 20 | Besitz | object: the damp scrap was booked to him (source how 'taken') although the overreach note says the pick-up was not his decision and 'did not happen' |
| M0 (a989a370) | M1-G-31012 | M0 | 22 | Zeit/Ort | time: 'The way back was three hours of road' (wood → ford → farm → Glassmere) booked as +15 min (17:00 → 17:15) because the wood is filed inside Glass |
| M0 (a989a370) | M1-H-31014-T1 | M0 | 10 | Zeit/Ort | travel: the planner bound 'continue along the track east, into the darker wood beyond the wall' to the known loc.alderwatch.treeline_east_of_alderwatc |
| K17/K18 | M2-F-31021 | K17 | 5 | Geld | offer price: the marshwort jar's first price (20 gold, 'Twenty gold the jar') was held as a raise, and player and narrator were told the marshwort 'st |
| K1–K6 | M3-M-32045 | K2 | 30 | Quest | quest object unlinked: the take created a new item obj.t60.the_academy_masons_chisel with "for_quests":[] instead of the reserved anchor obj.q.the_aca |
| K1–K6 | M3-M-32045 | K2 | 31 | Zeit/Ort | journey booked to the fallback loc.glassmere (+60) instead of the chosen farm; the prose stops him at the farmer's gate, so state (city) and story (fa |
| K1–K6 | M3-M-32045 | K2 | 46 | Quest | quest abandoned without choice: 'Strike that one from my name' answered the clerk's question about the told Ledger Correction notice, but the planner  |
| K8–K15 | M3-M-32059-T1 | K13 | 77 | Geld | t77: 31 gold, the lot price for shed skin + 5 fangs + 3 venom sacs, booked as the price of the shed skin alone; the fangs and sacs, sold in the story, |
| K8–K15 | M3-M-32059 | K12 | 20 | Kampf | creature: the living chained fold dog mon.crefold_dog (never fought, threat false) was booked dead by the extractor from a reply about eaten lamb rema |
| K1–K6 | M3-R-32043 | K2 | 7 | Zeit/Ort | time: +60 booked (09:22 → 10:22) for a walk the clerk had called 'a couple of hours' and the prose told as 'Near the top of the second hour' |
| K1–K6 | M3-R-32043 | K2 | 41 | Geld | generous: a second night in the t27 room was slept and recovered although no payment for it was booked (the t40 two gold never left the purse; gold st |
| K1–K6 | M3-R-32043 | K2 | 56 | Zeit/Ort | time: the night watch was capped at +120 (20:00 → 22:00) while the prose runs to morning ('Then we look at his prints in the morning light'); the cloc |
| K1–K6 | M3-R-32043 | K2 | 71 | Zeit/Ort | time/route: halt booked at Millpond ford with +30 (00:05 → 00:35) while the prose marches south from morning to 'Past midday'; events 'moved → loc.ald |
| K1–K6 | M3-R-32049-T1 | K4 | 11 | Geld | 50 gold (the whole purse) booked for a non-canon 'entry in the master roll with the steward's countersign' (offer.t20.4, canon:false) that the prose p |
| K1–K6 | M3-R-32049-T1 | K4 | 35 | Geld | offer price: the bundle 'stew and bread and the room for the night, the whole of it' was recorded at 1 gold and the keeper's correct total 'Two gold t |
| K1–K6 | M3-R-32049 | K3 | 26 | Zeit/Ort | time/area: the inn (misfiled t25 under Reedfen Pool) was booked as a second +60 countryside leg after Ashbridge (17:45 → 19:45 for 'a mile and a bit'  |
| K1–K6 | M3-R-32049 | K3 | 32 | Zeit/Ort | time: the way from the inn in Ashbridge through the south gate to the pool was booked +15 (08:15 → 08:30) because the room is filed under Reedfen Pool |
| K1–K6 | M3-R-32053 | K6 | 10 | Zeit/Ort | time: a flat +60 countryside leg was booked for a stone a few minutes back up the same track |
| K1–K6 | M3-R-32053 | K6 | 22 | Besitz | item: an extra pelt created from a carcass that was already looted by the engine (t20) |
| K1–K6 | M3-R-32053 | K6 | 23 | Kampf | combat distance (BAND-01): after the refusal the extractor set Wolf B and C from SHORT back to MEDIUM although the prose has the wolf stepping toward  |
| K1–K6 | M3-R-32053 | K6 | 38 | Geld | double charge: 1 gold taken again for the breakfast paid at t36 (offer.t66.3 l2); the eaten meal was also left in inventory as obj.t75 |
| K1–K6 | M3-R-32053 | K6 | 54 | Besitz | item: the farmwife's broth was booked as eating the inn breakfast item obj.t75 (already eaten at t38) |
| K1–K6 | M3-R-32053 | K6 | 55 | Zeit/Ort | activity: an answered rest of one hour was booked as a wait, so no recovery |
| K1–K6 | M3-R-32053 | K6 | 62 | Zeit/Ort | time: +120 booked for a wait the prose carries into late afternoon |
| K1–K6 | M3-R-32053 | K6 | 63 | Kampf | combat distance (BAND-01): the two sows outside the fight were moved from SHORT/full cover to ENGAGED/no cover on prose that has them only shifting in |
| K8–K15 | M3-R-32061 | K12 | 35 | Zeit/Ort | place/presence: the funnel's mouth (the pack's own funnel, inside the Mill Road scene) was booked as a new child place with reset presence; the seven  |
| K8–K15 | M3-R-32061 | K12 | 39 | Quest | hunt credit: the kill of the barrel-headed dog-wolf (Wolf B), grown in the story, was not counted for the wolf contract (0/4): the whole pack had been |
| K8–K15 | M3-R-32061 | K12 | 43 | Zeit/Ort | place: the walk to the ford (about a mile east) was booked as a scene move within the funnel's mouth; the walking time was rejected; the pack stays 'p |
| K1–K6 | M3-W-32041-T1 | K4 | 46 | Besitz | hide booked into his inventory (TAKES) without payment or handover; prose has Betha still demanding the six gold |
| K1–K6 | M3-W-32041-T1 | K4 | 49 | Besitz | hide booked as TAKES while the prose has Betha blocking it until paid (minor; paid at t50) |
| K1–K6 | M3-W-32041-T1 | K4 | 58 | Kampf | combat distance: after the refusal the extractor set Tusked Boar A from SHORT to MEDIUM (raw delta band MEDIUM accepted) though the prose has it stand |
| K1–K6 | M3-W-32041 | K1 | 9 | Zeit/Ort | time: Old Toll Stone → Guild hall booked +60 (10:28 → 11:28) while the prose has 'The road back took the better part of two hours' (Hessle t5: 'maybe  |
| K1–K6 | M3-W-32041 | K1 | 19 | Geld | ten narrated coins booked as an inventory item 'the ten gold from the counter's edge' (kind item, use tool, holder pc) — proceeds of a sale the engine |
| K1–K6 | M3-W-32041 | K1 | 36 | Kampf | combat distance: after the refusal card placed Wolf F at MEDIUM, the extractor moved Wolf F to LONG from the prose ('forty paces', 'Fifty paces of ope |
| K1–K6 | M3-W-32041 | K1 | 38 | Kampf | combat distance: the extractor set Wolf F back to LONG ('a good forty paces down the slope'), undoing the step booked in t37 (LONG → MEDIUM) without a |
| K1–K6 | M3-W-32047-T1 | K5 | 17 | Kampf | range band reverted without choice: the booked step 'Quarry Spider A SHORT → ENGAGED' was undone in the same turn when the arrival in the new shed pla |
| K8–K15 | M3-W-32057 | K9 | 35 | Zeit/Ort | place: the walk to the fountain square was booked as a scene move inside Marwen's apothecary shop (he stays there through t41) |
| K8–K15 | M3-W-32057 | K9 | 46 | Zeit/Ort | travel: unchosen exit from the Broken Spear into Ashbridge (+15) on "I open the door and listen" |
| K8–K15 | M3-W-32057 | K9 | 54 | Zeit/Ort | travel: booked to the pine belt instead of the old quarry workings he named |
| K8–K15 | M3-W-32063 | K15 | 27 | Besitz | the whole tonic (five days' spoonfuls, part of the 8-gold purchase) was used up by 'a first spoonful' |
| K8–K15 | M3-W-32063 | K15 | 58 | Zeit/Ort | trip to the wrong place: from the Anvil Rest to 'the cot upstairs' of the Lens and Ladle (loc.glassmere.the_cot_upstairs, +15) for the night paid at t |
| K8–K15 | M4-A-31002 | K8 | 13 | Geld | 6 gold booked for the agreed 5-gold pair: the cider alone at 1 gold (offer.t24.3 l3) plus a new line 'mutton stew with barley, the pair with the cider |
| K8–K15 | M4-F-31010 | K14 | 10 | Besitz | goods without payment: the extractor's object.moved put the Wrapped Bundle of Pelts and Tusks into his possession while the purchase was refused and g |
| K8–K15 | M4-F-31013 | K14 | 11 | Geld | offer price: her named 'twenty-six gold for the wyvern-drake hide and the jar of salve both' (qty 2) was held as a raised price, and player and narrat |
| K8–K15 | M4-G-31012 | K14 | 8 | Besitz | object: the free copy obj.t14.hessas_gutting_knife was booked to him by a plain take, without a search; the contract's reserved knife (obj.q.a_fishers |

## Natürliche Belege je Beobachtungspunkt

Gezählt sind Eingaben mit dem Beobachtungspunkt: gehalten (`:ok`) / Befund. Gruppen nach Kandidat; M0 = Phase 1 auf `a989a370`.

| Punkt | prüft | M0 | K1–K6 | K8–K15 | K17/K18 |
|---|---|---|---|---|---|
| `hunt_terms_conflict` | MECH-01 Jagdbedingungen (X-03) | 0 / 3 | 46 / 4 | 31 / 4 | 7 / 1 |
| `area_attack_approach` | MECH-02 Flächenangriff nach Annäherung (X-01) | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| `charge_words` | MECH-03 charge/rush/lunge (X-08) | 1 / 1 | 22 / 2 | 18 / 1 | 0 / 0 |
| `new_place_area` | MECH-04 Gebiet neuer Orte (X-04) | 11 / 17 | 45 / 24 | 38 / 16 | 12 / 1 |
| `go_frame_contradiction` | MECH-04 Rahmen eines Weges | 0 / 8 | 0 / 24 | 1 / 13 | 0 / 0 |
| `money_without_amount` | MECH-05 Geld ohne Betrag (X-02) | 1 / 1 | 12 / 6 | 14 / 2 | 1 / 0 |
| `novice_enemy_level` | B-02 Rang für gewöhnliche Tiere (X-13) | 6 / 4 | 26 / 0 | 21 / 2 | 8 / 1 |
| `price_as_gift` | Preisfrage als Geschenk (BUY-01, X-39) | 4 / 0 | 4 / 0 | 5 / 0 | 2 / 0 |
| `sleep_price_from_reply` | Schlafpreis aus der Antwort (HAN-04/05, GELD-03) | 3 / 6 | 5 / 6 | 13 / 12 | 1 / 1 |
| `payment_card_lost` | Zahlungskarte bei Ortswechsel | 0 / 0 | 0 / 3 | 2 / 0 | 0 / 0 |
| `similar_service` | ähnliche Leistungen | 0 / 0 | 0 / 5 | 2 / 2 | 0 / 0 |
| `extractor_failure_continuation` | Folgezug nach Extraktorfehler (EXT-01–04) | 9 / 1 | 23 / 6 | 7 / 3 | 3 / 0 |
| `extractor_emergency` | Extraktor-Notpfad (Häufigkeit) | 0 / 14 | 0 / 48 | 0 / 15 | 0 / 3 |
| `hud_block` | HUD-Wahl blockiert (HUD-01/05/06/10, BOARD-01) | 0 / 3 | 0 / 14 | 9 / 10 | 0 / 1 |
| `hud_text_mismatch` | HUD und Text verschieden gebucht | 0 / 1 | 0 / 1 | 0 / 4 | 0 / 0 |
| `conditional_travel_false_refusal` | Reise mit Bedingung | 3 / 1 | 1 / 3 | 0 / 2 | 0 / 0 |
| `halt_time_vs_route` | Halt und Reisezeit | 2 / 6 | 0 / 1 | 2 / 3 | 0 / 0 |
| `reserved_quest_object` | reservierter Questgegenstand | 0 / 1 | 0 / 5 | 3 / 15 | 0 / 0 |
| `npc_duplicate` | Person doppelt angelegt | 0 / 3 | 0 / 12 | 0 / 11 | 0 / 1 |
| `memory_gap` | Person vergisst Gesagtes | 2 / 1 | 1 / 12 | 1 / 9 | 2 / 0 |
| `other_currency` | andere Münzwörter in der Erzählung | 0 / 9 | 0 / 14 | 0 / 10 | 0 / 0 |

## Modellaufrufe, Wartezeiten und Kosten je Gruppe

Median der Laufmediane; „brauchbar“ = bis der Zug spielbar ist, „sichtbar“ = bis die Antwort erscheint. Engine-Aufrufe = Planer, Erzähler, Extraktor, Brett und ihre Reparaturen (ohne Testspieler). Kosten nach Ledger, nur Läufe mit `run.json` (ohne M3-W-32047 und M3-R-32049).

| Gruppe | Läufe | Eingaben | Engine-Aufrufe je Eingabe | Reparaturen je Eingabe | brauchbar Median | brauchbar p90 | sichtbar Median | USD je Eingabe |
|---|---|---|---|---|---|---|---|---|
| Phase 1 | 19 | 178 | 2,99 | 0,17 | 14,1 s | 59,7 s | 9,4 s | 0,00192 |
| Phase 2 K17 | 2 | 31 | 2,90 | 0,10 | 14,1 s | 29,9 s | 8,9 s | 0,00183 |
| Phase 3 | 15 | 893 | 2,87 | 0,20 | 12,7 s | 31,5 s | 8,9 s | 0,00202 |
| Phase 4 K8–K15 | 15 | 205 | 2,97 | 0,27 | 10,7 s | 17,6 s | 7,1 s | 0,00191 |
| Phase 4 K17/K18 | 5 | 64 | 3,12 | 0,27 | 8,2 s | 15,9 s | 5,7 s | 0,00211 |

# Kennzahlen Nutzertest (nu_aggregate.py, 11.12.2026)

## N1-[BGHT]-*
```
Lauf | Eingaben | legit j/n/u | sofort | rein (ohne Runner) | falsche Abl. | Fehlb. geschützt/Zeit-Ort | Wiederh. | Wdh. „same“ | Meta | Profilbruch | Blockaden | Q
N1-B-41001 | 22 | 20/2/0 | 18/20 | 18/20 | 0 | 0/0 | 2/2 | 2/2 | 0 | 2 | 0 | 4.09
N1-B-41003 | 22 | 19/3/0 | 19/19 | 19/19 | 0 | 0/0 | 0/0 | 0/0 | 0 | 1 | 1 | 4.45
N1-G-41001-T1 | 12 | 12/0/0 | 11/12 | 11/12 | 1 | 0/0 | 0/1 | 0/0 | 0 | 1 | 0 | 4.17
N1-G-41004-T1 | 12 | 12/0/0 | 11/12 | 11/12 | 0 | 0/0 | 0/1 | 0/0 | 0 | 1 | 0 | 4.17
N1-G-41004 | 11 | 11/0/0 | 9/11 | 9/11 | 0 | 0/0 | 1/2 | 1/1 | 0 | 1 | 0 | 4.70
N1-H-41003 | 20 | 19/1/0 | 18/19 | 18/19 | 1 | 0/0 | 1/1 | 1/1 | 0 | 1 | 0 | 4.60
N1-H-41004 | 20 | 19/1/0 | 19/19 | 19/19 | 0 | 0/0 | 0/0 | 0/0 | 0 | 1 | 0 | 4.55
N1-T-41003 | 16 | 15/1/0 | 13/15 | 13/15 | 1 | 0/0 | 1/2 | 1/1 | 0 | 2 | 0 | 4.19
N1-T-41004 | 16 | 13/3/0 | 12/13 | 12/13 | 1 | 0/0 | 0/1 | 0/0 | 0 | 1 | 0 | 3.81

Eingaben 151 | legit 140 | nicht legit 11 | unklar 0
unmittelbarer Erfolg (historisch) 130/140 = 92.9 %
reine Produkterfolgsquote (ohne runner_not_sent) 130/140 = 92.9 % | nicht gesendet 0
legit erfolgreich (sofort oder nach ≤1 Eingabe) 135/140 = 96.4 %
Wiederherstellung (historisch) 5/10 = 50.0 %
Wiederherstellung bei echtem Wiederholungsversuch 5/5 = 100.0 %
freiwillige Änderung / Aufgabe 4 / 0 | ohne Angabe 1
falsche Ablehnungen 4 | richtige Ablehnungen 12
Fehlbuchungen geschützt 0 | Zeit/Ort 0
Abweichungen erzählt 11 | gebucht 5
Metawissen 0 | Profilbrüche 11
NPC-Wiederverwendung 38/39 = 97.4 % | npc_place Person 34/35 = 97.1 % | Ort 10/11 = 90.9 %
Erfolg nach Weg: text 97/105 = 92.4 %, mixed 33/35 = 94.3 %
zweite Hälfte (Eingabe > 40) 0/0
Ketten 0 | wiederkehrende Blockaden 1 | Produktabbrüche 0
Qualität 4.31
Befundklassen: {'1': 15, '2': 9, '3': 40, '4': 13, '6': 3}
Ursachen: engine_false_refusal 3, planner_missed 1, extractor_halt_at_goal 1, planner_missed_go 1, d4_find_blocked_pc_inventory 1, planner_scene_for_place 1, provider_transport 1, d1_card 1
Beobachtungspunkte: d1_registration:ok 18, hunt_terms_conflict:ok 16, new_place_area:ok 12, profile_break 11, d6_hud_conflict:ok 9, charge_words:ok 8, novice_enemy_level:ok 7, d3_trade:ok 7, d4_recovery:ok 5, other_currency 4, new_place_area 3, d3_trade 3, new_issue:hud_hint_overpromises_step_attack 2, new_issue:stale_open_action_correction 2, go_frame_contradiction 2, new_issue:narrator_meta_words 2, hud_block:ok 2, new_issue:place_name_raw_phrase 2, new_issue:not_bought_reason_misleading 2, npc_duplicate 2, d2_reprice:ok 2, new_issue:bought_item_copy_left_with_seller 2, new_issue:guild_hall_duplicate_place 1, new_issue:pronoun_charge_not_committed 1, charge_words 1, hud_block 1, new_issue:left_open_correction_for_go 1, new_issue:narrator_invented_refusal_reason 1, new_issue:shop_lines_doubled 1, go_frame_contradiction:ok 1, new_issue:landmark_site_outside_track 1, d4_recovery 1, new_issue:d4_container_content_rejected 1, new_issue:unowned_shield 1, new_issue:service_told_before_booking 1, new_issue:kills_total_wording 1, new_issue:sheet_request_narrated_wrong 1, new_issue:ready_line_only_in_chips 1, new_issue:reach_words_vs_hud_approach 1, hunt_terms_conflict 1
```

## N1-[GT]X-*
```
Lauf | Eingaben | legit j/n/u | sofort | rein (ohne Runner) | falsche Abl. | Fehlb. geschützt/Zeit-Ort | Wiederh. | Wdh. „same“ | Meta | Profilbruch | Blockaden | Q
N1-GX-41001-T2 | 12 | 11/1/0 | 5/11 | 5/11 | 5 | 0/0 | 0/6 | 0/3 | 0 | 0 | 1 | 3.50
N1-TX-41004-T1 | 16 | 16/0/0 | 13/16 | 13/16 | 3 | 0/0 | 2/4 | 1/1 | 0 | 0 | 0 | 3.88

Eingaben 28 | legit 27 | nicht legit 1 | unklar 0
unmittelbarer Erfolg (historisch) 18/27 = 66.7 %
reine Produkterfolgsquote (ohne runner_not_sent) 18/27 = 66.7 % | nicht gesendet 0
legit erfolgreich (sofort oder nach ≤1 Eingabe) 19/27 = 70.4 %
Wiederherstellung (historisch) 2/10 = 20.0 %
Wiederherstellung bei echtem Wiederholungsversuch 1/4 = 25.0 %
freiwillige Änderung / Aufgabe 1 / 1 | ohne Angabe 4
falsche Ablehnungen 8 | richtige Ablehnungen 1
Fehlbuchungen geschützt 0 | Zeit/Ort 0
Abweichungen erzählt 2 | gebucht 1
Metawissen 0 | Profilbrüche 0
NPC-Wiederverwendung 13/13 = 100.0 % | npc_place Person 11/11 = 100.0 % | Ort 11/11 = 100.0 %
Erfolg nach Weg: text 17/23 = 73.9 %, mixed 1/4 = 25.0 %
zweite Hälfte (Eingabe > 40) 0/0
Ketten 1 | wiederkehrende Blockaden 1 | Produktabbrüche 0
Qualität 3.71
Befundklassen: {'1': 10, '2': 1, '3': 5}
Ursachen: hunt_region_settlement 4, travel_double_booked 1, hash_command_in_prose_ignored 1, trade_tag_question_blocks_accept 1, extractor_dropped 1, one_kind_per_message 1, planner_rule_attack_elsewhere 1
Beobachtungspunkte: hunt_terms_conflict 5, d1_registration:ok 4, new_place_area 4, new_place_area:ok 2, new_issue:narrator_reasoning_leak 1, d6_hud_conflict:ok 1, new_issue:hash_command_in_prose_ignored 1, price_as_gift:ok 1, new_issue:narrator_prompt_leak 1, d3_trade 1, d3_trade:ok 1, extractor_emergency 1, extractor_failure_continuation:ok 1, other_currency 1, new_issue:stale_open_action_correction 1
```

## N2-*
```
Lauf | Eingaben | legit j/n/u | sofort | rein (ohne Runner) | falsche Abl. | Fehlb. geschützt/Zeit-Ort | Wiederh. | Wdh. „same“ | Meta | Profilbruch | Blockaden | Q
N2-M-42003 | 80 | 74/6/0 | 63/74 | 63/74 | 2 | 3/0 | 4/11 | 4/6 | 0 | 3 | 3 | 3.80
N2-R-42002 | 80 | 73/7/0 | 62/73 | 62/73 | 7 | 1/0 | 7/12 | 7/9 | 0 | 3 | 1 | 3.95
N2-W-42001-T1 | 80 | 76/4/0 | 64/76 | 64/76 | 4 | 0/0 | 6/14 | 3/6 | 0 | 5 | 1 | 4.11
N2-W-42001 | 37 | 32/4/1 | 28/32 | 28/32 | 3 | 0/0 | 4/6 | 2/2 | 0 | 3 | 1 | 4.03

Eingaben 277 | legit 255 | nicht legit 21 | unklar 1
unmittelbarer Erfolg (historisch) 217/255 = 85.1 %
reine Produkterfolgsquote (ohne runner_not_sent) 217/255 = 85.1 % | nicht gesendet 1
legit erfolgreich (sofort oder nach ≤1 Eingabe) 232/255 = 91.0 %
Wiederherstellung (historisch) 21/43 = 48.8 %
Wiederherstellung bei echtem Wiederholungsversuch 16/23 = 69.6 %
freiwillige Änderung / Aufgabe 8 / 7 | ohne Angabe 5
falsche Ablehnungen 16 | richtige Ablehnungen 20
Fehlbuchungen geschützt 4 | Zeit/Ort 0
Abweichungen erzählt 8 | gebucht 9
Metawissen 0 | Profilbrüche 14
NPC-Wiederverwendung 91/94 = 96.8 % | npc_place Person 79/81 = 97.5 % | Ort 12/13 = 92.3 %
Erfolg nach Weg: text 140/168 = 83.3 %, hud 7/7 = 100.0 %, mixed 70/80 = 87.5 %
zweite Hälfte (Eingabe > 40) 98/113 = 86.7 %
Ketten 6 | wiederkehrende Blockaden 6 | Produktabbrüche 0
Qualität 3.96
Befundklassen: {'1': 20, '2': 27, '3': 32, '4': 20, '6': 1}
Ursachen: engine_false_refusal 9, planner_missed 7, extractor_emergency 3, rest_duration_clarify 2, fee_agreement_not_read 2, extractor_partial 2, extractor_missed_guided_arrival 1, narrator_overreach 1, d3-schutz 1, kauf 1, extractor_halt 1, rest_duration_question 1, folge 1, one_kind_per_message 1, narrator_withheld_price 1, narrator_contradiction 1, planner_unknown_skill 1, kein 1, planner_go_for_glance 1, narrator_degenerate 1, planner_drop_misread 1, planner_new_place 1, planner_inconsistent 1, extractor_dropped 1, go_frame_contradiction 1
Beobachtungspunkte: new_place_area:ok 16, profile_break 14, hunt_terms_conflict:ok 13, new_place_area 10, d1_registration:ok 9, charge_words:ok 9, go_frame_contradiction 8, hud_text_mismatch 8, hunt_terms_conflict 6, other_currency 5, d3_trade 5, hud_block:ok 5, d3_trade:ok 5, d6_hud_conflict:ok 4, d6_hud_conflict 4, hud_block 4, extractor_emergency 4, extractor_failure_continuation:ok 4, d2_reprice:ok 3, sleep_price_from_reply:ok 3, npc_duplicate 3, novice_enemy_level:ok 3, conditional_travel_false_refusal 2, money_without_amount 2, new_issue:stale_board_accept_button 2, memory_gap 2, sleep_price_from_reply 2, new_issue:ambush_awareness_unknown 2, d4_recovery:ok 2, new_issue:rest_duration_clarify 2, d1_registration 2, new_issue:duplicate_guild_plate 1, new_issue:go_new_into_known_place 1, new_issue:take_unpriced_ware 1, halt_time_vs_route 1, price_as_gift:ok 1, new_issue:accept_without_pay_word 1, new_issue:deskway_after_own_go 1, new_issue:paid_healing_without_hp 1, new_issue:clarify_without_controls 1
```

## N[3-6]-*
```
Lauf | Eingaben | legit j/n/u | sofort | rein (ohne Runner) | falsche Abl. | Fehlb. geschützt/Zeit-Ort | Wiederh. | Wdh. „same“ | Meta | Profilbruch | Blockaden | Q
N3-M-42006 | 35 | 34/1/0 | 34/34 | 34/34 | 0 | 0/0 | 0/0 | 0/0 | 0 | 1 | 0 | 4.31
N3-M-42007 | 13 | 10/3/0 | 10/10 | 10/10 | 0 | 0/0 | 0/0 | 0/0 | 0 | 0 | 1 | 3.92
N3-R-42005-T1 | 22 | 21/1/0 | 21/21 | 21/21 | 0 | 0/0 | 0/0 | 0/0 | 0 | 0 | 0 | 4.59
N3-R-42005 | 28 | 27/1/0 | 25/27 | 25/26 | 1 | 0/0 | 2/2 | 1/1 | 0 | 0 | 0 | 4.37
N3-W-42004 | 80 | 75/5/0 | 64/75 | 64/75 | 6 | 2/0 | 1/9 | 1/4 | 0 | 2 | 2 | 3.81
N4-M-42009 | 80 | 73/7/0 | 65/73 | 65/73 | 3 | 0/0 | 0/8 | 0/1 | 0 | 1 | 2 | 3.95
N4-R-42008 | 30 | 29/1/0 | 25/29 | 25/29 | 3 | 0/0 | 0/4 | 0/1 | 0 | 0 | 1 | 4.30
N6-R-42008 | 57 | 49/8/0 | 47/49 | 47/49 | 1 | 1/0 | 1/3 | 0/0 | 0 | 0 | 0 | 4.30
N6-R-42010-T1 | 78 | 75/3/0 | 67/75 | 67/75 | 2 | 0/0 | 3/10 | 1/3 | 0 | 0 | 0 | 3.91
N6-R-42010 | 15 | 15/0/0 | 14/15 | 14/15 | 0 | 0/0 | 0/1 | 0/0 | 0 | 1 | 0 | 4.20

Eingaben 438 | legit 408 | nicht legit 30 | unklar 0
unmittelbarer Erfolg (historisch) 372/408 = 91.2 %
reine Produkterfolgsquote (ohne runner_not_sent) 372/407 = 91.4 % | nicht gesendet 1
legit erfolgreich (sofort oder nach ≤1 Eingabe) 375/408 = 91.9 %
Wiederherstellung (historisch) 7/37 = 18.9 %
Wiederherstellung bei echtem Wiederholungsversuch 3/10 = 30.0 %
freiwillige Änderung / Aufgabe 23 / 3 | ohne Angabe 1
falsche Ablehnungen 16 | richtige Ablehnungen 29
Fehlbuchungen geschützt 3 | Zeit/Ort 0
Abweichungen erzählt 11 | gebucht 18
Metawissen 0 | Profilbrüche 5
NPC-Wiederverwendung 182/184 = 98.9 % | npc_place Person 166/167 = 99.4 % | Ort 32/33 = 97.0 %
Erfolg nach Weg: text 242/269 = 90.0 %, hud 33/34 = 97.1 %, mixed 97/105 = 92.4 %
zweite Hälfte (Eingabe > 40) 109/125 = 87.2 %
Ketten 6 | wiederkehrende Blockaden 6 | Produktabbrüche 0
Qualität 4.08
Befundklassen: {'1': 35, '2': 31, '3': 58, '4': 25, '6': 3}
Ursachen: engine_false_refusal 15, ortsdrift 7, planner_missed 3, kein 3, extractor_dropped 2, travel 2, planner_binding_id 1, extractor_partial 1, narrator_contradiction 1, extraktor 1, ort 1, ortsdublette 1, engine_unbound_purchase 1
Beobachtungspunkte: d3_trade:ok 29, hunt_terms_conflict:ok 26, d1_registration:ok 23, charge_words:ok 10, hud_block:ok 10, novice_enemy_level:ok 10, new_place_area:ok 10, d4_recovery:ok 10, other_currency 10, hud_text_mismatch 9, new_issue:group_unclear_blockade 9, money_without_amount:ok 7, go_frame_contradiction 7, d3_trade 6, profile_break 5, hud_block 5, extractor_emergency 5, new_place_area 4, new_issue:narrator_reasoning_leak 4, d6_hud_conflict 4, d2_reprice:ok 4, price_as_gift:ok 3, new_issue:stale_board_card 3, sleep_price_from_reply:ok 3, new_issue:ground_panel_fixtures 2, new_issue:full_cover_no_way_out 2, npc_duplicate 2, d2_reprice 2, new_issue:receipt_card_lapse 2, new_issue:stale_goal_phantom_goods 2, new_issue:narrator_garbled_finish_length 1, new_issue:duplicate_guild_plate 1, new_issue:flat_travel_time_vs_lore 1, new_issue:solo_encounter_balance 1, new_issue:registration_card_lapsed_by_narrated_prestep 1, d1_registration 1, new_issue:tracks_as_object_and_creature 1, new_issue:wolf_b_duplicate_creature 1, new_issue:narrated_sight_vs_full_cover 1, new_issue:travel_stealth_reset_on_reselect 1
```

## P3-[WRM]-4300[123]
```
Lauf | Eingaben | legit j/n/u | sofort | rein (ohne Runner) | falsche Abl. | Fehlb. geschützt/Zeit-Ort | Wiederh. | Wdh. „same“ | Meta | Profilbruch | Blockaden | Q
P3-M-43003 | 30 | 30/0/0 | 26/30 | 26/30 | 2 | 1/0 | 3/4 | 3/3 | 0 | 0 | 0 | 3.97
P3-R-43002 | 32 | 31/1/0 | 24/31 | 24/31 | 4 | 1/0 | 2/6 | 2/5 | 0 | 0 | 2 | 3.56
P3-W-43001 | 23 | 21/2/0 | 19/21 | 19/21 | 2 | 0/0 | 0/2 | 0/1 | 0 | 0 | 1 | 3.61

Eingaben 85 | legit 82 | nicht legit 3 | unklar 0
unmittelbarer Erfolg (historisch) 69/82 = 84.1 %
reine Produkterfolgsquote (ohne runner_not_sent) 69/82 = 84.1 % | nicht gesendet 0
legit erfolgreich (sofort oder nach ≤1 Eingabe) 74/82 = 90.2 %
Wiederherstellung (historisch) 5/12 = 41.7 %
Wiederherstellung bei echtem Wiederholungsversuch 5/9 = 55.6 %
freiwillige Änderung / Aufgabe 2 / 0 | ohne Angabe 1
falsche Ablehnungen 8 | richtige Ablehnungen 3
Fehlbuchungen geschützt 2 | Zeit/Ort 0
Abweichungen erzählt 4 | gebucht 0
Metawissen 0 | Profilbrüche 0
NPC-Wiederverwendung 42/44 = 95.5 % | npc_place Person 40/42 = 95.2 % | Ort 5/5 = 100.0 %
Erfolg nach Weg: text 41/48 = 85.4 %, hud 7/7 = 100.0 %, mixed 21/27 = 77.8 %
zweite Hälfte (Eingabe > 40) 0/0
Ketten 3 | wiederkehrende Blockaden 3 | Produktabbrüche 1
Qualität 3.72
Befundklassen: {'1': 8, '2': 6, '3': 7, '4': 6, '6': 2}
Ursachen: engine_false_refusal 5, regel 1, planner_missed 1, commands.js 1, engine 1, planer 1, planer-reparatur 1, planner_failed 1
Beobachtungspunkte: d1_registration:ok 6, hunt_terms_conflict:ok 6, d4_recovery 6, d4_recovery:ok 3, reserved_quest_object 3, hud_block:ok 3, novice_enemy_level:ok 3, npc_duplicate 2, conditional_travel_false_refusal 1, new_issue:place_drift_shop 1, d3_trade 1, d3_trade:ok 1, new_place_area 1, money_without_amount:ok 1, memory_gap 1, new_issue:party_offer_new_present_person 1, new_issue:planner_failed_party 1, charge_words:ok 1, new_issue:narrated_truce_without_mechanics 1, new_issue:surrender_quote_asterisk 1, d6_hud_conflict:ok 1, hud_text_mismatch 1, new_issue:surrender_offer_words 1
```

## P3-*N8*
```
Lauf | Eingaben | legit j/n/u | sofort | rein (ohne Runner) | falsche Abl. | Fehlb. geschützt/Zeit-Ort | Wiederh. | Wdh. „same“ | Meta | Profilbruch | Blockaden | Q
P3-M-43003-N8-T1 | 64 | 64/0/0 | 55/64 | 55/64 | 1 | 0/0 | 8/8 | 0/0 | 0 | 0 | 0 | 3.88
P3-M-43003-N8-T2 | 9 | 9/0/0 | 8/9 | 8/8 | 0 | 0/0 | 1/1 | 0/0 | 0 | 0 | 0 | 4.50
P3-M-43003-N8-T3 | 36 | 36/0/0 | 31/36 | 31/36 | 2 | 1/0 | 3/5 | 2/2 | 0 | 0 | 0 | 3.94
P3-M-43003-N8 | 32 | 31/1/0 | 29/31 | 29/31 | 0 | 1/0 | 1/2 | 0/0 | 1 | 0 | 0 | 3.94
P3-R-43002-N8-T1 | 66 | 64/2/0 | 55/64 | 55/64 | 3 | 1/0 | 2/7 | 0/0 | 2 | 0 | 1 | 3.74
P3-R-43002-N8-T2 | 7 | 7/0/0 | 4/7 | 4/6 | 0 | 0/0 | 1/2 | 0/0 | 0 | 0 | 0 | 4.33
P3-R-43002-N8-T3 | 75 | 66/8/1 | 62/66 | 62/66 | 3 | 0/0 | 4/7 | 1/2 | 0 | 0 | 0 | 4.16
P3-R-43002-N8 | 30 | 28/2/0 | 26/28 | 26/28 | 0 | 0/0 | 1/1 | 0/0 | 2 | 0 | 0 | 4.13
P3-W-43001-N8 | 80 | 74/6/0 | 68/74 | 68/74 | 3 | 0/0 | 2/7 | 1/4 | 0 | 0 | 2 | 3.95

Eingaben 399 | legit 379 | nicht legit 19 | unklar 1
unmittelbarer Erfolg (historisch) 338/379 = 89.2 %
reine Produkterfolgsquote (ohne runner_not_sent) 338/377 = 89.7 % | nicht gesendet 2
legit erfolgreich (sofort oder nach ≤1 Eingabe) 356/379 = 93.9 %
Wiederherstellung (historisch) 23/40 = 57.5 %
Wiederherstellung bei echtem Wiederholungsversuch 4/8 = 50.0 %
freiwillige Änderung / Aufgabe 7 / 3 | ohne Angabe 22
falsche Ablehnungen 12 | richtige Ablehnungen 32
Fehlbuchungen geschützt 3 | Zeit/Ort 0
Abweichungen erzählt 2 | gebucht 1
Metawissen 5 | Profilbrüche 0
NPC-Wiederverwendung 115/118 = 97.5 % | npc_place Person 62/62 = 100.0 % | Ort 11/20 = 55.0 %
Erfolg nach Weg: text 221/246 = 89.8 %, hud 20/22 = 90.9 %, mixed 97/111 = 87.4 %
zweite Hälfte (Eingabe > 40) 99/116 = 85.3 %
Ketten 16 | wiederkehrende Blockaden 3 | Produktabbrüche 0
Qualität 3.97
Befundklassen: {'1': 13, '2': 40, '3': 18, '4': 10, '6': 4}
Ursachen: engine_false_refusal 5, kein 5, product 5, planner_missed 4, planner 3, ortsdrift 2, karte 2, halt 1, weg 1, fortsetzung 1, erzähler 1, regel 1, extraktor-notpfad 1, planner_conflict 1, cond-01/fin-unv-familie 1, ziel 1, leitwolf 1, d6-widerspruch 1, d1 1, folge 1, zwei 1, dauer 1, geschenk 1, wolf 1
Beobachtungspunkte: d1_registration:ok 18, hunt_terms_conflict:ok 14, d3_trade:ok 10, d3_trade 6, money_without_amount 6, extractor_emergency 5, hud_block:ok 5, money_without_amount:ok 5, payment_card_lost 5, d4_recovery:ok 4, location_drift 3, npc_duplicate 3, hud_text_mismatch 3, novice_enemy_level:ok 3, other_currency:ok 2, board_03:unklar 2, new_place_area 2, dun_entry:ok 2, d6_hud_conflict:ok 2, charge_words:ok 2, price_as_gift 2, other_currency 2, cover_full 1, d6_hud_conflict 1, price_as_gift:ok 1, new_issue:suche_bekannter_ort 1, new_issue:auszahlungstablett_als_ding 1, new_issue:boss_nach_rueckkehr_fehlt 1, d4_recovery 1, d4_recovery:fail 1, new_issue:bezahlt_nach_antwort_abgelehnt 1, new_issue:range_message_after_minor_move 1, new_issue:approach_lost_at_combat_start 1, new_issue:no_pass_in_fight 1
```

## N8 Langkampagnen (P3-W-43001-N8, P3-R-43002-N8-T3, P3-M-43003-N8-T1)
```
Lauf | Eingaben | legit j/n/u | sofort | rein (ohne Runner) | falsche Abl. | Fehlb. geschützt/Zeit-Ort | Wiederh. | Wdh. „same“ | Meta | Profilbruch | Blockaden | Q
P3-M-43003-N8-T1 | 64 | 64/0/0 | 55/64 | 55/64 | 1 | 0/0 | 8/8 | 0/0 | 0 | 0 | 0 | 3.88
P3-R-43002-N8-T3 | 75 | 66/8/1 | 62/66 | 62/66 | 3 | 0/0 | 4/7 | 1/2 | 0 | 0 | 0 | 4.16
P3-W-43001-N8 | 80 | 74/6/0 | 68/74 | 68/74 | 3 | 0/0 | 2/7 | 1/4 | 0 | 0 | 2 | 3.95

Eingaben 219 | legit 204 | nicht legit 14 | unklar 1
unmittelbarer Erfolg (historisch) 185/204 = 90.7 %
reine Produkterfolgsquote (ohne runner_not_sent) 185/204 = 90.7 % | nicht gesendet 0
legit erfolgreich (sofort oder nach ≤1 Eingabe) 195/204 = 95.6 %
Wiederherstellung (historisch) 14/22 = 63.6 %
Wiederherstellung bei echtem Wiederholungsversuch 2/6 = 33.3 %
freiwillige Änderung / Aufgabe 3 / 2 | ohne Angabe 11
falsche Ablehnungen 7 | richtige Ablehnungen 21
Fehlbuchungen geschützt 0 | Zeit/Ort 0
Abweichungen erzählt 0 | gebucht 1
Metawissen 0 | Profilbrüche 0
NPC-Wiederverwendung 67/67 = 100.0 % | npc_place Person 45/45 = 100.0 % | Ort 10/12 = 83.3 %
Erfolg nach Weg: text 119/130 = 91.5 %, hud 12/13 = 92.3 %, mixed 54/61 = 88.5 %
zweite Hälfte (Eingabe > 40) 78/90 = 86.7 %
Ketten 7 | wiederkehrende Blockaden 2 | Produktabbrüche 0
Qualität 4.0
Befundklassen: {'1': 5, '2': 22, '3': 12, '4': 6, '6': 1}
Ursachen: engine_false_refusal 4, kein 3, planner_missed 2, karte 2, halt 1, weg 1, fortsetzung 1, ortsdrift 1, erzähler 1, regel 1, planner 1, folge 1, zwei 1, geschenk 1, wolf 1
Beobachtungspunkte: hunt_terms_conflict:ok 10, d1_registration:ok 6, hud_block:ok 5, money_without_amount:ok 5, d3_trade:ok 5, payment_card_lost 5, extractor_emergency 4, money_without_amount 4, d3_trade 4, d4_recovery:ok 4, other_currency:ok 2, hud_text_mismatch 2, charge_words:ok 2, price_as_gift 2, other_currency 2, location_drift 1, board_03:unklar 1, new_issue:range_message_after_minor_move 1, npc_duplicate 1, d6_hud_conflict:ok 1, new_issue:approach_lost_at_combat_start 1, new_issue:no_pass_in_fight 1
```

# Revision probe: Save/Reload/Fold, Edit, Swipe, Regenerate on naturally played chats

Generated 2026-12-10T22:20:47.767Z by `harness/revision_probe.mjs` (revision-probe 1.1). Engine `/home/user/lab/wt-k18/avereth-engine` at commit `be606453`. 56 finished runs; no network, no provider call, no API key.

Calibration: **passed** (12/12 expectations).

## Totals

pass/measured; n.m. = not measurable (never counted as pass).

| check | pass/measured | fail | n.m. |
|---|---|---|---|
| reload.resume_pending | 1/1 | 0 | 0 |
| reload.fold_whole | 56/56 | 0 | 0 |
| reload.validate | 56/56 | 0 | 0 |
| reload.swipe_sync | 56/56 | 0 | 0 |
| reload.host_load | 56/56 | 0 | 0 |
| reload.roundtrip | 56/56 | 0 | 0 |
| edit.apply | 235/235 | 0 | 0 |
| edit.apply (protected) | 113/113 | 0 | 0 |
| edit.restore | 235/235 | 0 | 0 |
| edit.restore (protected) | 113/113 | 0 | 0 |
| edit.reload | 235/235 | 0 | 0 |
| edit.reload (protected) | 113/113 | 0 | 0 |
| edit.restore_after_reload | 235/235 | 0 | 0 |
| edit.restore_after_reload (protected) | 113/113 | 0 | 0 |
| swipe.pending_window | 46/46 | 0 | 10 |
| swipe.generated | 46/46 | 0 | 10 |
| swipe.back | 46/46 | 0 | 10 |
| swipe.forward_existing | 46/46 | 0 | 10 |
| swipe.reload | 46/46 | 0 | 10 |
| swipe.mid_generated | 214/214 | 0 | 0 |
| swipe.mid_select | 214/214 | 0 | 0 |
| swipe.mid_back | 214/214 | 0 | 0 |
| swipe.mid_reload | 214/214 | 0 | 0 |
| regen.no_planner | 46/46 | 0 | 10 |
| regen.same_state | 45/45 | 0 | 11 |
| regen.same_record | 45/45 | 0 | 11 |
| regen.reload | 45/45 | 0 | 11 |
| **all** | **2940/2940** | **0** | **93** |

| area | pass/measured | fail | n.m. |
|---|---|---|---|
| Reload/Fold | 281/281 | 0 | 0 |
| Edit + restore | 1392/1392 | 0 | 0 |
| Swipe (last reply) | 230/230 | 0 | 50 |
| Swipe (older replies) | 856/856 | 0 | 0 |
| Regenerate | 181/181 | 0 | 43 |

Reading of the generated swipes (synthetic prose + nothing line): applied 208, failed 52. "failed" = the turn owed answer lines, the emergency retry ran and the host kept the turn's standard results (a host path, checked like any other).

Unexpected LLM requests over all runs: none. Other requests (answered 404, offline): none.

## Per run

Counts are pass/measured (+ n.m.). Integrity: final saved state at play time (evaluation.json) → with this engine (fold errors + validation problems).

| run | played on | msgs | samples (edit / older swipe) | reload | edit | swipe last | swipe older | regenerate | integrity | final state (this engine) |
|---|---|---|---|---|---|---|---|---|---|---|
| M1-A-31001 | a989a370 | 35 | 3 (1 protected) / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.glassmere.tavern_at_glassmere, min 595, turn 16, 50 g, HP 85, XP 0, L1, 2 inv, 5 quests, 7 people |
| M1-A-31002 | a989a370 | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.alderwatch.guild_hall, min 807, turn 17, 43 g, HP 80, XP 0, L1, 2 inv, 5 quests, 4 people |
| M1-C-31005 | a989a370 | 1 | 0 / 0 | 5/5 | 0/0 | 0/0 +5 n.m. | 0/0 | 0/0 +4 n.m. | 0 → 0 | loc.alderwatch.verge, min 540, turn 0, 50 g, HP 80, XP 0, L1, 1 inv, 0 quests, 0 people |
| M1-C-31005-T1 | a989a370 | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.fenholt.village_store, min 810, turn 17, 45 g, HP 80, XP 0, L1, 2 inv, 0 quests, 7 people |
| M1-C-31006 | a989a370 | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.thornmill.thornmill_guild_post, min 2025, turn 14, 45 g, HP 80, XP 0, L1, 2 inv, 5 quests, 6 people |
| M1-D-31007 | a989a370 | 9 | 1 / 0 | 5/5 | 4/4 | 5/5 | 0/0 | 4/4 | 0 → 0 | loc.glassmere.guild_hall, min 565, turn 4, 30 g, HP 85, XP 0, L1, 2 inv, 5 quests, 1 people |
| M1-D-31007-T1 | a989a370 | 15 | 1 / 0 | 5/5 | 4/4 | 5/5 | 0/0 | 4/4 | 0 → 0 | loc.glassmere.umland.the_mill_ford_on_the_glassmere_road, min 625, turn 7, 30 g, HP 83, XP 0, L1, 3 inv, 5 quests, 2 people |
| M1-D-31009-T1 | a989a370 | 6 | 1 / 0 | 5/5 | 4/4 | 0/0 +5 n.m. | 0/0 | 0/0 +4 n.m. | 0 → 0 | loc.alderwatch.guild_hall, min 555, turn 3, 50 g, HP 80, XP 0, L1, 1 inv, 0 quests, 0 people |
| M1-D-31009-T2 | a989a370 | 21 | 2 / 1 | 5/5 | 8/8 | 5/5 | 4/4 | 4/4 | 0 → 0 | loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside, min 675, turn 9, 30 g, HP 80, XP 0, L1, 3 inv, 5 quests, 3 people |
| M1-E-31008 | a989a370 | 21 | 2 / 1 | 5/5 | 8/8 | 5/5 | 4/4 | 4/4 | 0 → 0 | loc.mossback_warrens.l1_s1, min 635, turn 10, 30 g, HP 85, XP 0, L1, 3 inv, 5 quests, 2 people |
| M1-E-31011 | a989a370 | 21 | 2 / 1 | 5/5 | 8/8 | 5/5 | 4/4 | 4/4 | 0 → 0 | loc.glimmerdeep_grotto.l1_s1, min 630, turn 9, 30 g, HP 55, XP 0, L1, 3 inv, 5 quests, 2 people |
| M1-F-31010 | a989a370 | 1 | 0 / 0 | 5/5 | 0/0 | 0/0 +5 n.m. | 0/0 | 0/0 +4 n.m. | 0 → 0 | loc.alderwatch.verge, min 540, turn 0, 50 g, HP 80, XP 0, L1, 1 inv, 0 quests, 0 people |
| M1-F-31010-T1 | a989a370 | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.alderwatch.chandlers_loft_room, min 605, turn 16, 25 g, HP 80, XP 0, L1, 4 inv, 0 quests, 3 people |
| M1-F-31013 | a989a370 | 1 | 0 / 0 | 5/5 | 0/0 | 0/0 +5 n.m. | 0/0 | 0/0 +4 n.m. | 0 → 0 | loc.ashbridge.verge, min 540, turn 0, 50 g, HP 80, XP 0, L1, 1 inv, 0 quests, 0 people |
| M1-F-31013-T1 | a989a370 | 1 | 0 / 0 | 5/5 | 0/0 | 0/0 +5 n.m. | 0/0 | 0/0 +4 n.m. | 0 → 0 | loc.ashbridge.verge, min 540, turn 0, 50 g, HP 80, XP 0, L1, 1 inv, 0 quests, 0 people |
| M1-G-31012 | a989a370 | 45 | 4 / 3 | 5/5 | 16/16 | 5/5 | 12/12 | 4/4 | 0 → 0 | loc.glassmere, min 1035, turn 22, 30 g, HP 80, XP 0, L1, 6 inv, 5 quests, 5 people |
| M1-G-31015 | a989a370 | 31 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.ashbridge.umland.the_roadside_verge_and_ditch_line_outside_ashbridge.the_render_barrow, min 830, turn 13, 90 g, HP 80, XP 125, L2, 3 inv, 4 quests, 2 people |
| M1-H-31014-T1 | a989a370 | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.the_tower_road, min 860, turn 17, 48 g, HP 85, XP 0, L1, 2 inv, 0 quests, 3 people |
| M1-H-31017-T1 | a989a370 | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.wyrmley, min 935, turn 17, 46 g, HP 80, XP 0, L1, 2 inv, 0 quests, 3 people |
| M2-F-31019 | 3eb7dc23 | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.glassmere.the_market_street, min 570, turn 15, 12 g, HP 80, XP 0, L1, 6 inv, 0 quests, 5 people |
| M2-F-31021 | 3eb7dc23 | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.alderwatch.the_inn_with_the_painted_key, min 600, turn 17, 23 g, HP 80, XP 0, L1, 2 inv, 0 quests, 5 people |
| M3-M-32045 | 5bbdab5e | 161 | 15 / 14 | 6/6 | 60/60 | 5/5 | 56/56 | 1/1 +3 n.m. | 0 → 0 | loc.glassmere.wardens_office_in_the_gate_quarter, min 2445, turn 74, 96 g, HP 85, XP 50, L3, 8 inv, 10 quests, 18 people |
| M3-M-32051 | 407ccc8c | 165 | 16 (1 protected) / 14 | 5/5 | 64/64 | 5/5 | 56/56 | 4/4 | 0 → 0 | loc.south_on_the_river_road_toward_the_ford, min 2622, turn 73, 82 g, HP 80, XP 190, L2, 9 inv, 10 quests, 21 people |
| M3-M-32059 | 6f94354d | 85 | 12 (6 protected) / 6 | 5/5 | 48/48 | 5/5 | 24/24 | 4/4 | 0 → 0 | loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.along_the_firebreak_rides, min 2085, turn 37, 55 g, HP 52, XP 405, L5, 9 inv, 5 quests, 6 people |
| M3-M-32059-T1 | 9cd94075 | 165 | 20 (7 protected) / 14 | 5/5 | 80/80 | 5/5 | 56/56 | 4/4 | 0 → 0 | loc.glassmere.guild_hall, min 3435, turn 74, 213 g, HP 115, XP 205, L5, 17 inv, 15 quests, 16 people |
| M3-R-32043 | 5bbdab5e | 165 | 19 (5 protected) / 14 | 5/5 | 76/76 | 5/5 | 56/56 | 4/4 | 0 → 0 | loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek, min 4509, turn 76, 178 g, HP 77, XP 85, L4, 10 inv, 5 quests, 14 people |
| M3-R-32049-T1 | 407ccc8c | 77 | 7 / 6 | 5/5 | 28/28 | 5/5 | 24/24 | 4/4 | 0 → 0 | loc.ashbridge.the_soup_house_in_ashbridge, min 1150, turn 33, 0 g, HP 80, XP 0, L1, 3 inv, 5 quests, 15 people |
| M3-R-32053 | b2b3acb7 | 127 | 23 (15 protected) / 10 | 5/5 | 92/92 | 5/5 | 40/40 | 4/4 | 0 → 0 | loc.glassmere.umland.the_cider_orchards_west_of_glassmere_countryside.holms_field, min 3555, turn 57, 165 g, HP 134, XP 75, L6, 10 inv, 10 quests, 11 people |
| M3-R-32061 | 6f94354d | 89 | 13 (5 protected) / 7 | 5/5 | 52/52 | 5/5 | 28/28 | 4/4 | 0 → 0 | loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth, min 1088, turn 41, 65 g, HP 74, XP 110, L2, 8 inv, 5 quests, 11 people |
| M3-R-32061-T1 | 9cd94075 | 161 | 19 (3 protected) / 15 | 5/5 | 76/76 | 5/5 | 60/60 | 4/4 | 0 → 0 | loc.alderwatch.the_wardens_well_back_of_the_old_chapel, min 2138, turn 78, 74 g, HP 90, XP 75, L2, 14 inv, 10 quests, 25 people |
| M3-W-32041 | b2336ed7 | 85 | 10 (4 protected) / 6 | 5/5 | 40/40 | 5/5 | 24/24 | 4/4 | 0 → 0 | loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road, min 898, turn 35, 0 g, HP 85, XP 185, L2, 8 inv, 5 quests, 7 people |
| M3-W-32041-T1 | 407ccc8c | 124 | 14 (6 protected) / 11 | 5/5 | 56/56 | 0/0 +5 n.m. | 44/44 | 0/0 +4 n.m. | 0 → 0 | loc.ashbridge.umland.the_flooded_pastures, min 2305, turn 57, 158 g, HP 63, XP 200, L4, 12 inv, 9 quests, 9 people |
| M3-W-32047-T1 | 3974dbcf | 71 | 12 (7 protected) / 6 | 5/5 | 48/48 | 5/5 | 24/24 | 4/4 | 0 → 0 | loc.glassmere.guild_hall, min 1111, turn 33, 60 g, HP 74, XP 175, L3, 8 inv, 5 quests, 2 people |
| M3-W-32055 | 62cbe0f2 | 37 | 3 (2 protected) / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.alderwatch.umland, min 675, turn 17, 70 g, HP 78, XP 75, L2, 5 inv, 5 quests, 5 people |
| M3-W-32057 | 0c0dc4ad | 165 | 23 (10 protected) / 14 | 5/5 | 92/92 | 0/0 +5 n.m. | 56/56 | 0/0 +4 n.m. | 0 → 0 | loc.ashbridge.umland.old_quarry_workings, min 2326, turn 72, 143 g, HP 117, XP 325, L4, 12 inv, 10 quests, 9 people |
| M3-W-32063 | e061ed2e | 165 | 24 (11 protected) / 14 | 5/5 | 96/96 | 5/5 | 56/56 | 4/4 | 0 → 0 | loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside, min 5148, turn 75, 155 g, HP 150, XP 395, L5, 9 inv, 14 quests, 12 people |
| M4-A-31001 | 62cbe0f2 | 35 | 6 (4 protected) / 2 | 5/5 | 24/24 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.glassmere.lens_and_ladle, min 589, turn 15, 50 g, HP 81, XP 0, L1, 1 inv, 0 quests, 7 people |
| M4-A-31002 | 62cbe0f2 | 31 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.alderwatch.guild_hall, min 635, turn 15, 14 g, HP 80, XP 0, L1, 4 inv, 5 quests, 3 people |
| M4-A-31029 | 3eb7dc23 | 33 | 5 (2 protected) / 2 | 5/5 | 20/20 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.alderwatch.crossed_keys_tavern, min 755, turn 16, 64 g, HP 84, XP 75, L2, 6 inv, 4 quests, 4 people |
| M4-C-31005 | 6f94354d | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.fenholt.the_wheelhouse_inn, min 1875, turn 17, 34 g, HP 80, XP 0, L1, 2 inv, 0 quests, 6 people |
| M4-C-31006 | c023680d | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.millbeck.guild_house_with_a_board_in_the_window, min 820, turn 16, 37 g, HP 80, XP 0, L1, 3 inv, 5 quests, 7 people |
| M4-D-31007 | c023680d | 29 | 3 (2 protected) / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.glassmere.guild_hall, min 795, turn 14, 70 g, HP 85, XP 75, L2, 4 inv, 5 quests, 3 people |
| M4-D-31009 | c023680d | 35 | 3 (1 protected) / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.old_crown_catacombs.l1_s1, min 800, turn 17, 30 g, HP 80, XP 0, L1, 5 inv, 5 quests, 5 people |
| M4-D-31023 | 3eb7dc23 | 35 | 6 (3 protected) / 2 | 5/5 | 24/24 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland.the_farmers_longhouse_by_the_barrow_field, min 785, turn 16, 60 g, HP 66, XP 75, L2, 5 inv, 5 quests, 2 people |
| M4-E-31008 | c023680d | 37 | 7 (6 protected) / 2 | 5/5 | 28/28 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.mossback_warrens.l1_s1, min 635, turn 16, 34 g, HP 51, XP 95, L2, 5 inv, 4 quests, 2 people |
| M4-E-31011 | c023680d | 23 | 3 (2 protected) / 1 | 5/5 | 12/12 | 5/5 | 4/4 | 4/4 | 0 → 0 | loc.glimmerdeep_grotto.l1_s1, min 630, turn 11, 30 g, HP 0, XP 0, L1, 3 inv, 4 quests, 2 people |
| M4-E-31025 | 3eb7dc23 | 19 | 3 (1 protected) / 1 | 5/5 | 12/12 | 5/5 | 4/4 | 4/4 | 0 → 0 | loc.mossback_warrens.l1_s1, min 660, turn 9, 30 g, HP 85, XP 0, L1, 3 inv, 4 quests, 1 people |
| M4-E-31025-T1 | be606453 | 31 | 4 (1 protected) / 2 | 5/5 | 16/16 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.ashbridge.umland.reeds_and_spillway_of_verren_mill_pond.the_beaten_path_into_the_reeds, min 680, turn 15, 30 g, HP 85, XP 0, L1, 4 inv, 5 quests, 4 people |
| M4-F-31010 | c023680d | 33 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.alderwatch.boars_head_inn, min 595, turn 15, 50 g, HP 80, XP 0, L1, 1 inv, 0 quests, 4 people |
| M4-F-31013 | c023680d | 35 | 2 / 1 | 5/5 | 8/8 | 5/5 | 4/4 | 4/4 | 0 → 0 | loc.ashbridge.down_the_market_street, min 595, turn 12, 20 g, HP 80, XP 0, L1, 3 inv, 0 quests, 1 people |
| M4-G-31012 | c023680d | 33 | 4 (1 protected) / 2 | 5/5 | 16/16 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.glassmere.umland.the_reed_bank_at_the_weir_ford_south_of_glassmere.hessas_hut_reed_thatched_south_past_the_osiers, min 795, turn 16, 30 g, HP 80, XP 0, L1, 4 inv, 5 quests, 3 people |
| M4-G-31015 | c023680d | 1 | 0 / 0 | 5/5 | 0/0 | 0/0 +5 n.m. | 0/0 | 0/0 +4 n.m. | 0 → 0 | loc.ashbridge.verge, min 540, turn 0, 50 g, HP 80, XP 0, L1, 1 inv, 0 quests, 0 people |
| M4-G-31015-T1 | e061ed2e | 41 | 8 (6 protected) / 2 | 5/5 | 32/32 | 0/0 +5 n.m. | 8/8 | 0/0 +4 n.m. | 0 → 0 | loc.ashbridge.umland.old_lockhouse_landing, min 650, turn 15, 30 g, HP 6, XP 0, L1, 4 inv, 4 quests, 4 people |
| M4-G-31027 | 3eb7dc23 | 33 | 3 (1 protected) / 2 | 5/5 | 12/12 | 0/0 +5 n.m. | 8/8 | 0/0 +4 n.m. | 0 → 0 | loc.glassmere.umland.ryewell_ford, min 722, turn 14, 25 g, HP 80, XP 0, L1, 3 inv, 5 quests, 3 people |
| M4-H-31014 | c023680d | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.alderwatch.umland.upland_bowl_with_the_line_of_standing_stones, min 840, turn 17, 50 g, HP 85, XP 0, L1, 2 inv, 0 quests, 0 people |
| M4-H-31017 | e061ed2e | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.glassmere.umland.weldsford.master_bradfords_stone_house_past_the_smithy, min 823, turn 17, 50 g, HP 80, XP 0, L1, 3 inv, 0 quests, 6 people |

## Failures (0)

None. Every measured check passed.


## Not measurable (93)

- 45 checks (swipe, regen): the last message is not an active story reply with a current record (no current record). Runs: M1-C-31005@0, M1-F-31010@0, M1-F-31013@0, M1-F-31013-T1@0, M4-G-31015@0.
- 18 checks (swipe, regen): the last message is not an active story reply with a current record (player message). Runs: M1-D-31009-T1@5, M3-W-32041-T1@123.
- 3 checks (regen): the recorded extractor call has no answer (transport failure, e.g. remote completion unknown): a failure of that kind cannot be replayed faithfully. Runs: M3-M-32045@160.
- 27 checks (swipe, regen): the last message is not an active story reply with a current record (system row). Runs: M3-W-32057@164, M4-G-31015-T1@40, M4-G-31027@32.

## Engine drift (information, not a check)

Runs played on an older engine commit are folded and validated here with the probe's engine. Where the run's own final integrity (evaluation.json) differs from this engine's, or (with `--played-engines`) the played commit folds the chat to another state, it is listed here.

No difference.

## Method

- Input: for every finished run (`logs/<RUN>.exit` exists) the newest saved chat `runs/<RUN>/<stamp>/chat.jsonl` (read only). Each run is probed in its own child process; each case starts from a fresh deep copy of the saved messages.
- Host: the real engine (`index.js` + `src/`) of the given checkout, imported unchanged on a minimal fake SillyTavern context like `tests/v4/host_lib.js` (non-modern host; Chat Completion source "custom", non-streaming, as the runs were played). `fetch` is replaced: the engine's own content files are read from disk; every LLM request is answered by the probe or refused and counted; nothing leaves the process.
- SillyTavern 1.19.1 choreography, re-enacted step by step from its `public/script.js`: load = `chat.splice` + `CHAT_CHANGED` (the first load of a child is a page load: index.js imported on the chat); edit = `messageEditDone`/`updateMessage` (trim, `mes`, `swipes[swipe_id]`, `extra.bias`) + `MESSAGE_EDITED`; swipe = `syncMesToSwipe`, overswipe (`swipe_id = swipes.length`, `clearMessageData`, `MESSAGE_SWIPED`, `Generate('swipe')`, `saveReply` with `MESSAGE_RECEIVED` before the swipe_info tail) or `standardSwipe` (`clearMessageData`, `syncSwipeToMes` restoring `mes` and `extra` from `swipe_info`, `MESSAGE_SWIPED`); regenerate = `GENERATION_STARTED`, last reply removed + `MESSAGE_DELETED`, generation interceptor, `CHAT_COMPLETION_SETTINGS_READY`, narrator request through the host's fetch wrapper, `saveReply` (new row, `MESSAGE_RECEIVED`, swipe 0), `GENERATION_ENDED`, then the host's world job (extractor) is awaited. Listeners are awaited one after another with errors caught, as ST's event emitter does.
- Save = what the modern host writes: `[header, ...persistView(chat)]` (src/v4/persist_view.js) as JSON; reload = that file spliced into the same chat + `CHAT_CHANGED` with the same chat id.
- Compared after every step: the whole folded state (canonical JSON) and a mechanical summary (place, minute, turn, HP/MP/STA, gold, XP, level, inventory, equipment, held objects, quests, people, party, encounter, memories); per-message revision flags (inactive/unplayed/protected) and event hashes; the host's own view (`averethProjection.verify()` and its status line turn/events/integrity against a fresh fold); error toasts, `[Avereth]` console errors, listener exceptions; LLM calls by purpose.
- Samples: edits on every 5th player turn, the last one and every protected input (an input whose stored record depends on its exact text: payment, party, HUD action; host `inputRecordError`); edit text "I stay where I am and say nothing for a moment.". Swipes on the last reply, and on every 5th earlier story reply. Regenerate on the last reply.
- Generated swipes are answered with a synthetic narrator text and the extractor's explicit nothing line (`{"type":"nothing"}`); their reading is whatever the host makes of it (applied, or failed after the one emergency retry when the turn owes answer lines; both are host paths).
- Regenerate replays the run: the narrator returns the saved reply text; each extractor request is answered with the recorded response of the identical request in `chat-completions.jsonl` (same messages, role by role). If no identical request exists, a recorded extract call containing the reply is used only if the new reading equals the saved one; a recorded call without an answer (transport failure) or no match is "not measurable". Any planner/board/other call is unexpected and answered with an error.
- Older-reply swipes: ST's arrows swipe only the last message, so the alternative is generated while that reply was the last one (the chat cut after it), swiped back, the original later turns appended and the chat reloaded; this construction is only used if it folds exactly like the saved chat. The alternative is then selected with the swipe picker path (`SWIPE_PICKER`).
- Calibration (below) runs first: the same case functions on a small campaign built with the product's own test helpers, against what `tests/v4/continuity211_revisions.test.js`, `tests/v4/fix145_payment_persistence.test.js`, `tools/st_live/campaign_current_smoke.mjs` and `campaign_base_smoke.mjs` assert, plus negative controls (an edit without `MESSAGE_EDITED`, a swipe back that keeps the new swipe's `extra`, a Regenerate whose player record is stale) that must fail.

### Harness corrections made before these results

- `regen.same_record` first failed on P1-B-31004 and P2-W-24041 only in the reading event's `d.ms` (call latency, 3423 → 6 ms): a harness comparison error; latency is now ignored (the full state was equal).
- P1-D-31007 and P1-D-31007-T1 first failed `regen.same_state` only in `last.extract_error`: the recorded extract call has no answer (`remote_unknown`), and the probe answered it with an HTTP 502, which the host retries (`extract_emergency`) while the original lost transport is not retried. A harness replay error; such a call is now "not measurable".
- Calibration: a bare nothing line is (correctly) invalid when the turn owes an answer line; the calibration turn answers its rest step.

### Check definitions

- `reload.resume_pending`: only for a run saved while its last reply's world sync was running: the first load resumes that extraction once (extract, the emergency retry), the reply is no longer pending, rows before it untouched, no new fold error, no host error; every other case then starts from the chat the host keeps after it.
- `reload.fold_whole`: foldChat of the saved chat: no fold error, no fold failure.
- `reload.validate`: validateState of the folded state (as evaluator.mjs assessFinalIntegrity): no problem.
- `reload.swipe_sync`: each reply's selected swipe_info copy carries the same record (events, text_hash) and text as the message (a swipe back restores from there).
- `reload.host_load`: page load of the saved chat through the real host: no error toast/host error, no LLM call, host fold = saved fold, flags and events unchanged, averethProjection.verify() true, status line (turn, events, integrity) = fresh fold.
- `reload.roundtrip`: saved by the disk projection and reloaded (CHAT_CHANGED): same fold, flags, events; no call, no error.
- `edit.apply`: native edit of a player message: no row deleted, every later row inactive with its record kept, the message unplayed (no events), rows before untouched, state = fold of the messages before it, no new fold error, no LLM call, no error; protected variant: the refusal notice, avereth_protected_edit, the fold blocked at the message, state = before it.
- `edit.restore`: the exact original text restored: flags, events, user record and the full fold as saved; no call, no error.
- `edit.reload`: the edited chat saved and reloaded: same fold, flags, failures.
- `edit.restore_after_reload`: restored on the reloaded edited chat, then saved and reloaded again: the full saved fold and flags.
- `swipe.pending_window`: swipe right on the last reply (overswipe, before the new swipe arrives; what a failed/stopped generation leaves): state unchanged, no call.
- `swipe.generated`: Generate('swipe') answered with a synthetic narrator text and the explicit nothing line: only narrator + extractor calls (no planner/board), swipe 2 of 2 read, the player record unchanged, no new fold error, no error.
- `swipe.back`: swipe left to the original reply: text, flags, events and the full fold as saved.
- `swipe.forward_existing`: swipe right to the existing generated swipe: its state again, no generation.
- `swipe.reload`: back on the original, saved and reloaded: the saved fold; the pending-window save reloaded: the saved fold.
- `swipe.mid_generated`: an older reply, made the last one, gets a generated second swipe (as swipe.generated).
- `swipe.mid_select`: that swipe selected with the swipe picker in the full chat: later rows inactive (kept), state = the fold up to the alternative.
- `swipe.mid_back`: back to the original swipe: every later row active, the full saved fold.
- `swipe.mid_reload`: the alternative saved and reloaded (state and inactive rows kept); back to the original after the reload: the saved fold.
- `regen.no_planner`: Regenerate of the last reply: only narrator and extractor calls (never plan/board/forge/party), not aborted, no error.
- `regen.same_state`: with the recorded narrator text and the recorded extractor answer: the full state (and the mechanical summary), the player record, the length and the fold errors unchanged; host view consistent.
- `regen.same_record`: the new reply record: same events (call latency d.ms ignored), extraction status and text hash.
- `regen.reload`: the regenerated chat saved and reloaded: same fold and flags.

## Limits

- Not the real SillyTavern UI: DOM rendering, the message editor, the swipe arrows and ST's debounced/delayed saves are not run. In real ST the edit save follows `MESSAGE_UPDATED` later; the benign "Stale origin or records before write" notice from that delay (docs/TESTS.md, TECH-17) cannot appear here.
- The modern host path (ST's `/script.js` import: persistence wrapper, action composer, `GENERATION_AFTER_COMMANDS`, `MESSAGE_UPDATED`) is not loaded; saving uses the same disk projection (`persistView`) the modern host writes, `saveChat` is a stub.
- Streaming narrator replies are not exercised (the runs were non-streaming).
- Only player messages are edited (no edit of narrator prose). Edits use one neutral text; restoration needs the original text to be trim-stable (ST trims edits).
- Generated swipes carry synthetic prose and the nothing line, not a rich reading; they test the revision machinery, not the extractor.
- Runs played on an older engine commit are measured with this engine; their Regenerate replays recorded answers only where the current engine sends the identical extractor request. Call latency (`d.ms` in the reading's events) differs by nature and is ignored in `regen.same_record`.

## Calibration

- ok: normal turn: plan, narrator, extract once each; reply read
- ok: regenerate: [narrator, extract], exact replay, same state and input record, same length
- ok: all probe cases pass on the calibration chat
- ok: continuity211: edited older input → state(u), records kept, inactive display
- ok: continuity211: restoring after reload → the full original state
- ok: continuity211: swipe identity → n+1 inactive, turn baseline-1
- ok: continuity211: back to swipe 0 after reload → baseline
- ok: campaign_current_smoke: edit last input → unplayed, reply inactive, state before it, no call
- ok: fix145: a payment source edit is the protected variant and passes apply/restore/reload
- ok: negative control: an edit without MESSAGE_EDITED fails edit.apply
- ok: negative control: a swipe back that keeps the new swipe's extra fails swipe.back
- ok: negative control: a Regenerate that re-plans fails regen.no_planner

Skipped (not finished: no logs/<RUN>.exit, or no chat.jsonl): M1-D-31009 (exit file 1, no run directory), M1-H-31014 (exit file 1, no run directory), M1-H-31017 (exit file 1, no run directory), M3-R-32049 (no chat.jsonl), M3-W-32047 (no chat.jsonl).

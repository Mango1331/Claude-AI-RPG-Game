# Revision probe: Save/Reload/Fold, Edit, Swipe, Regenerate on naturally played chats

Generated 2026-12-11T07:39:50.894Z by `harness/revision_probe.mjs` (revision-probe 1.1). Engine `/home/user/lab/wt-n8/avereth-engine` at commit `b7dc9559`. 42 finished runs; no network, no provider call, no API key.

Calibration: **passed** (12/12 expectations).

## Totals

pass/measured; n.m. = not measurable (never counted as pass).

| check | pass/measured | fail | n.m. |
|---|---|---|---|
| reload.fold_whole | 42/42 | 0 | 0 |
| reload.validate | 42/42 | 0 | 0 |
| reload.swipe_sync | 42/42 | 0 | 0 |
| reload.host_load | 42/42 | 0 | 0 |
| reload.roundtrip | 42/42 | 0 | 0 |
| edit.apply | 194/194 | 0 | 0 |
| edit.apply (protected) | 230/230 | 0 | 0 |
| edit.restore | 194/194 | 0 | 0 |
| edit.restore (protected) | 230/230 | 0 | 0 |
| edit.reload | 194/194 | 0 | 0 |
| edit.reload (protected) | 230/230 | 0 | 0 |
| edit.restore_after_reload | 194/194 | 0 | 0 |
| edit.restore_after_reload (protected) | 230/230 | 0 | 0 |
| swipe.pending_window | 28/28 | 0 | 14 |
| swipe.generated | 28/28 | 0 | 14 |
| swipe.back | 28/28 | 0 | 14 |
| swipe.forward_existing | 28/28 | 0 | 14 |
| swipe.reload | 28/28 | 0 | 14 |
| swipe.mid_generated | 226/226 | 0 | 0 |
| swipe.mid_select | 226/226 | 0 | 0 |
| swipe.mid_back | 226/226 | 0 | 0 |
| swipe.mid_reload | 226/226 | 0 | 0 |
| regen.no_planner | 28/28 | 0 | 14 |
| regen.same_state | 27/27 | 0 | 15 |
| regen.same_record | 27/27 | 0 | 15 |
| regen.reload | 27/27 | 0 | 15 |
| **all** | **3059/3059** | **0** | **129** |

| area | pass/measured | fail | n.m. |
|---|---|---|---|
| Reload/Fold | 210/210 | 0 | 0 |
| Edit + restore | 1696/1696 | 0 | 0 |
| Swipe (last reply) | 140/140 | 0 | 70 |
| Swipe (older replies) | 904/904 | 0 | 0 |
| Regenerate | 109/109 | 0 | 59 |

Reading of the generated swipes (synthetic prose + nothing line): applied 225, failed 29. "failed" = the turn owed answer lines, the emergency retry ran and the host kept the turn's standard results (a host path, checked like any other).

Unexpected LLM requests over all runs: none. Other requests (answered 404, offline): none.

## Per run

Counts are pass/measured (+ n.m.). Integrity: final saved state at play time (evaluation.json) → with this engine (fold errors + validation problems).

| run | played on | msgs | samples (edit / older swipe) | reload | edit | swipe last | swipe older | regenerate | integrity | final state (this engine) |
|---|---|---|---|---|---|---|---|---|---|---|
| N1-B-41001 | a4f346c6 | 49 | 6 (2 protected) / 4 | 5/5 | 24/24 | 5/5 | 16/16 | 4/4 | 0 → 0 | loc.glassmere.umland, min 935, turn 23, 100 g, HP 66, XP 190, L2, 6 inv, 5 quests, 2 people |
| N1-B-41003 | a4f346c6 | 49 | 8 (5 protected) / 3 | 5/5 | 32/32 | 5/5 | 12/12 | 4/4 | 0 → 0 | loc.ashbridge, min 695, turn 22, 110 g, HP 82, XP 110, L4, 4 inv, 5 quests, 1 people |
| N1-G-41001 | a4f346c6 | 1 | 0 / 0 | 5/5 | 0/0 | 0/0 +5 n.m. | 0/0 | 0/0 +4 n.m. | 0 → 0 | loc.alderwatch.verge, min 540, turn 0, 50 g, HP 80, XP 0, L1, 1 inv, 0 quests, 0 people |
| N1-G-41001-T1 | a4f346c6 | 29 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.alderwatch, min 800, turn 14, 30 g, HP 80, XP 0, L1, 4 inv, 5 quests, 3 people |
| N1-G-41004 | a4f346c6 | 26 | 4 (3 protected) / 2 | 5/5 | 16/16 | 0/0 +5 n.m. | 8/8 | 0/0 +4 n.m. | 0 → 0 | loc.ashbridge.verge, min 620, turn 12, 30 g, HP 79, XP 60, L1, 6 inv, 5 quests, 2 people |
| N1-G-41004-T1 | a4f346c6 | 29 | 4 (3 protected) / 2 | 5/5 | 16/16 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge, min 622, turn 14, 30 g, HP 82, XP 60, L1, 8 inv, 5 quests, 4 people |
| N1-GX-41001 | a4f346c6 | 6 | 1 / 0 | 5/5 | 4/4 | 0/0 +5 n.m. | 0/0 | 0/0 +4 n.m. | 0 → 0 | loc.alderwatch.verge, min 540, turn 3, 50 g, HP 80, XP 0, L1, 1 inv, 0 quests, 0 people |
| N1-GX-41001-T2 | a4f346c6 | 29 | 5 (2 protected) / 2 | 5/5 | 20/20 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.alderwatch.umland.the_grassy_banks_of_the_mill_ford.mill_ford, min 695, turn 14, 30 g, HP 49, XP 155, L2, 7 inv, 5 quests, 3 people |
| N1-H-41003 | a4f346c6 | 45 | 5 (1 protected) / 3 | 5/5 | 20/20 | 0/0 +5 n.m. | 12/12 | 0/0 +4 n.m. | 0 → 0 | loc.ashbridge.umland.reedmere_ford_on_the_stream_road_south_of_ashbridge.black_mud_bend, min 690, turn 20, 48 g, HP 66, XP 20, L3, 9 inv, 4 quests, 2 people |
| N1-H-41004 | a4f346c6 | 45 | 6 (3 protected) / 3 | 5/5 | 24/24 | 0/0 +5 n.m. | 12/12 | 0/0 +4 n.m. | 0 → 0 | loc.glassmere.umland.the_scrub_hills_north_of_glassmere.wolf_lair_in_the_hollow_under_the_rock_slab_in_the_dry_gully, min 830, turn 20, 65 g, HP 79, XP 55, L3, 8 inv, 5 quests, 6 people |
| N1-T-41003 | a4f346c6 | 37 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.glassmere, min 745, turn 17, 11 g, HP 80, XP 0, L1, 11 inv, 5 quests, 3 people |
| N1-T-41004 | a4f346c6 | 37 | 4 / 3 | 5/5 | 16/16 | 5/5 | 12/12 | 4/4 | 0 → 0 | loc.alderwatch.guild_hall, min 605, turn 18, 14 g, HP 80, XP 0, L1, 4 inv, 5 quests, 7 people |
| N1-TX-41004 | a4f346c6 | 1 | 0 / 0 | 5/5 | 0/0 | 0/0 +5 n.m. | 0/0 | 0/0 +4 n.m. | 0 → 0 | loc.alderwatch.verge, min 540, turn 0, 50 g, HP 80, XP 0, L1, 1 inv, 0 quests, 0 people |
| N1-TX-41004-T1 | a4f346c6 | 37 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.alderwatch.umland.the_westapple_orchards_in_the_alderwatch_countryside.old_quarry_fallow_beyond_the_verge, min 850, turn 17, 24 g, HP 80, XP 0, L1, 5 inv, 5 quests, 6 people |
| N2-M-42003 | 65d26460 | 165 | 24 (13 protected) / 14 | 5/5 | 96/96 | 5/5 | 56/56 | 4/4 | 0 → 0 | loc.alderwatch.umland.the_old_tannery_fields_on_the_eastern_outskirts_of_alderwatch.the_tannery_sheds_west_along_the_stream, min 2285, turn 77, 69 g, HP 120, XP 295, L4, 20 inv, 10 quests, 7 people |
| N2-R-42002 | 65d26460 | 165 | 32 (19 protected) / 13 | 5/5 | 128/128 | 5/5 | 52/52 | 4/4 | 0 → 0 | loc.glassmere.umland.gram_out_on_the_bar, min 2195, turn 70, 136 g, HP 135, XP 40, L5, 9 inv, 5 quests, 18 people |
| N2-W-42001 | 65d26460 | 77 | 14 (7 protected) / 5 | 5/5 | 56/56 | 5/5 | 20/20 | 4/4 | 0 → 0 | loc.ashbridge.umland.the_westfield_truck_gardens_and_their_hedge_lines_upriver_of_ashbridge.the_willow_scrub_by_the_river, min 1256, turn 33, 65 g, HP 36, XP 5, L4, 10 inv, 4 quests, 3 people |
| N2-W-42001-T1 | c8b496b4 | 165 | 23 (14 protected) / 13 | 5/5 | 92/92 | 5/5 | 52/52 | 4/4 | 0 → 0 | loc.ashbridge.umland.south_meads_orchard_walls, min 3743, turn 71, 315 g, HP 158, XP 35, L7, 4 inv, 15 quests, 10 people |
| N3-M-42006 | a8fe547c | 75 | 13 (9 protected) / 6 | 5/5 | 52/52 | 5/5 | 24/24 | 4/4 | 0 → 0 | loc.mossback_warrens.l1_s2, min 975, turn 33, 145 g, HP 0, XP 330, L4, 11 inv, 4 quests, 3 people |
| N3-M-42007 | a96fc6b6 | 29 | 4 (2 protected) / 2 | 5/5 | 16/16 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside.millbrook_grain_store, min 635, turn 13, 30 g, HP 80, XP 0, L1, 3 inv, 4 quests, 2 people |
| N3-R-42005 | a8fe547c | 59 | 10 (7 protected) / 4 | 5/5 | 40/40 | 5/5 | 16/16 | 4/4 | 0 → 0 | loc.alderwatch.umland.the_alderwatch_countryside_around_the_sheepwash_ford.shepherds_hut_at_the_sheepwash_ford, min 833, turn 25, 59 g, HP 47, XP 95, L3, 8 inv, 5 quests, 2 people |
| N3-R-42005-T1 | a96fc6b6 | 49 | 8 (6 protected) / 3 | 5/5 | 32/32 | 5/5 | 12/12 | 4/4 | 0 → 0 | loc.alderwatch.umland.thornhollow_camp_in_the_eastern_woods, min 712, turn 22, 70 g, HP 0, XP 75, L2, 6 inv, 5 quests, 4 people |
| N3-W-42004 | a8fe547c | 165 | 23 (12 protected) / 13 | 5/5 | 92/92 | 5/5 | 52/52 | 4/4 | 0 → 0 | loc.glassmere.umland.halloway_orchard_and_its_hedgerows_south_road_from_glassmere.the_lower_field_toward_the_water_meadow, min 2607, turn 68, 96 g, HP 92, XP 320, L5, 11 inv, 10 quests, 6 people |
| N4-M-42009 | 2dc1cfc3 | 165 | 22 (9 protected) / 14 | 5/5 | 88/88 | 0/0 +5 n.m. | 56/56 | 0/0 +4 n.m. | 0 → 0 | loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside, min 3515, turn 73, 186 g, HP 125, XP 15, L6, 12 inv, 10 quests, 11 people |
| N4-R-42008 | 2dc1cfc3 | 63 | 6 (2 protected) / 5 | 5/5 | 24/24 | 5/5 | 20/20 | 4/4 | 0 → 0 | loc.ashbridge, min 2000, turn 30, 48 g, HP 80, XP 60, L1, 8 inv, 4 quests, 4 people |
| N5-R-42008 | 4f58f7d3 | 26 | 4 (2 protected) / 2 | 5/5 | 16/16 | 0/0 +5 n.m. | 8/8 | 0/0 +4 n.m. | 0 → 0 | loc.ashbridge.guild_hall, min 715, turn 13, 90 g, HP 80, XP 15, L2, 2 inv, 5 quests, 3 people |
| N5-R-42010 | 4f58f7d3 | 23 | 3 (3 protected) / 1 | 5/5 | 12/12 | 5/5 | 4/4 | 1/1 +3 n.m. | 0 → 0 | loc.glassmere.umland.the_mill_ford_on_the_stream_below_glassmere.the_mill_ford_yard_and_ford, min 642, turn 11, 30 g, HP 75, XP 60, L1, 6 inv, 5 quests, 4 people |
| N6-R-42008 | adb2d3ca | 117 | 14 (9 protected) / 9 | 5/5 | 56/56 | 5/5 | 36/36 | 4/4 | 0 → 0 | loc.ashbridge.guild_hall, min 1970, turn 49, 106 g, HP 115, XP 55, L4, 12 inv, 10 quests, 3 people |
| N6-R-42010 | adb2d3ca | 41 | 6 (3 protected) / 3 | 5/5 | 24/24 | 0/0 +5 n.m. | 12/12 | 0/0 +4 n.m. | 0 → 0 | loc.glassmere.umland.north_common.the_north_gate, min 645, turn 17, 30 g, HP 71, XP 75, L1, 9 inv, 5 quests, 4 people |
| N6-R-42010-T1 | adb2d3ca | 161 | 24 (10 protected) / 14 | 5/5 | 96/96 | 5/5 | 56/56 | 4/4 | 0 → 0 | loc.glassmere.the_wool_exchange, min 2340, turn 75, 294 g, HP 110, XP 350, L4, 9 inv, 10 quests, 19 people |
| P3-M-43003 | d676a605 | 64 | 7 (4 protected) / 5 | 5/5 | 28/28 | 0/0 +5 n.m. | 20/20 | 0/0 +4 n.m. | 0 → 0 | loc.ashbridge.guild_hall, min 950, turn 31, 65 g, HP 66, XP 90, L2, 9 inv, 5 quests, 6 people |
| P3-M-43003-N8 | b7dc9559 | 69 | 11 (7 protected) / 5 | 5/5 | 44/44 | 5/5 | 20/20 | 4/4 | 0 → 0 | loc.mossback_warrens.l1_s2, min 942, turn 31, 72 g, HP 0, XP 5, L3, 6 inv, 5 quests, 7 people |
| P3-M-43003-N8-T1 | b7dc9559 | 132 | 17 (7 protected) / 11 | 5/5 | 68/68 | 0/0 +5 n.m. | 44/44 | 0/0 +4 n.m. | 0 → 0 | loc.ashbridge.kitchen_shop_next_to_the_guild_hall, min 2175, turn 60, 166 g, HP 139, XP 90, L6, 11 inv, 10 quests, 11 people |
| P3-M-43003-N8-T2 | b7dc9559 | 21 | 2 (1 protected) / 1 | 5/5 | 8/8 | 5/5 | 4/4 | 4/4 | 0 → 0 | loc.ashbridge.umland.the_henyard_and_hedge_rows_behind_widow_marlas_coop_ashbridge_countryside, min 620, turn 10, 30 g, HP 80, XP 0, L1, 4 inv, 5 quests, 2 people |
| P3-M-43003-N8-T3 | b7dc9559 | 77 | 9 (6 protected) / 5 | 5/5 | 36/36 | 5/5 | 20/20 | 4/4 | 0 → 0 | loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead, min 1860, turn 33, 50 g, HP 0, XP 90, L2, 8 inv, 5 quests, 9 people |
| P3-R-43002 | d676a605 | 68 | 8 (3 protected) / 4 | 5/5 | 32/32 | 0/0 +5 n.m. | 16/16 | 0/0 +4 n.m. | 0 → 0 | loc.glassmere.umland.willow_holt_stepping_stones, min 920, turn 27, 80 g, HP 67, XP 75, L2, 8 inv, 5 quests, 7 people |
| P3-R-43002-N8 | b7dc9559 | 64 | 10 (7 protected) / 5 | 5/5 | 40/40 | 0/0 +5 n.m. | 20/20 | 0/0 +4 n.m. | 0 → 0 | loc.the_alder_rise_with_the_boar_wallow, min 930, turn 28, 60 g, HP 62, XP 270, L3, 7 inv, 5 quests, 4 people |
| P3-R-43002-N8-T1 | b7dc9559 | 136 | 16 (8 protected) / 11 | 5/5 | 64/64 | 0/0 +5 n.m. | 44/44 | 0/0 +4 n.m. | 0 → 0 | loc.glassmere.umland.the_inn_with_the_painted_ladle_and_lens_sign, min 1800, turn 61, 59 g, HP 90, XP 295, L3, 17 inv, 5 quests, 7 people |
| P3-R-43002-N8-T2 | b7dc9559 | 17 | 2 (1 protected) / 1 | 5/5 | 8/8 | 5/5 | 4/4 | 4/4 | 0 → 0 | loc.glassmere.guild_hall, min 565, turn 8, 30 g, HP 80, XP 0, L1, 3 inv, 5 quests, 2 people |
| P3-R-43002-N8-T3 | b7dc9559 | 155 | 27 (20 protected) / 12 | 5/5 | 108/108 | 5/5 | 48/48 | 4/4 | 0 → 0 | loc.glassmere.guild_hall, min 2235, turn 66, 240 g, HP 145, XP 10, L7, 12 inv, 9 quests, 8 people |
| P3-W-43001 | d676a605 | 51 | 10 (9 protected) / 3 | 5/5 | 40/40 | 5/5 | 12/12 | 4/4 | 0 → 0 | loc.alderwatch.umland, min 712, turn 20, 65 g, HP 0, XP 75, L2, 6 inv, 5 quests, 6 people |
| P3-W-43001-N8 | b7dc9559 | 165 | 23 (11 protected) / 14 | 5/5 | 92/92 | 5/5 | 56/56 | 4/4 | 0 → 0 | loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs, min 4060, turn 75, 190 g, HP 157, XP 490, L5, 11 inv, 15 quests, 7 people |

## Failures (0)

None. Every measured check passed.


## Not measurable (129)

- 18 checks (swipe, regen): the last message is not an active story reply with a current record (no current record). Runs: N1-G-41001@0, N1-TX-41004@0.
- 72 checks (swipe, regen): the last message is not an active story reply with a current record (player message). Runs: N1-G-41004@25, N1-GX-41001@5, N5-R-42008@25, P3-M-43003@63, P3-M-43003-N8-T1@131, P3-R-43002@67, P3-R-43002-N8@63, P3-R-43002-N8-T1@135.
- 36 checks (swipe, regen): the last message is not an active story reply with a current record (system row). Runs: N1-H-41003@44, N1-H-41004@44, N4-M-42009@164, N6-R-42010@40.
- 3 checks (regen): the recorded extractor call has no answer (transport failure, e.g. remote completion unknown): a failure of that kind cannot be replayed faithfully. Runs: N5-R-42010@22.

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

Skipped (not finished: no logs/<RUN>.exit, or no chat.jsonl): N1-TECH-41009 (exit file 1, no run directory), N1-GX-41001-T1 (no chat.jsonl).

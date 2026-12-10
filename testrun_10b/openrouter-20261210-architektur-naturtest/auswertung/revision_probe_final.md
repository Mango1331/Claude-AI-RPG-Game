# Revision probe: Save/Reload/Fold, Edit, Swipe, Regenerate on naturally played chats

Generated 2026-12-10T05:36:37.669Z by `harness/revision_probe.mjs` (revision-probe 1). Engine `/home/user/Claude-AI-RPG-Game/.wt/FA/avereth-engine` at commit `11d7ab1b`. 39 finished runs; no network, no provider call, no API key.

Calibration: **passed** (12/12 expectations).

## Totals

pass/measured; n.m. = not measurable (never counted as pass).

| check | pass/measured | fail | n.m. |
|---|---|---|---|
| reload.fold_whole | 39/39 | 0 | 0 |
| reload.validate | 39/39 | 0 | 0 |
| reload.swipe_sync | 39/39 | 0 | 0 |
| reload.host_load | 39/39 | 0 | 0 |
| reload.roundtrip | 39/39 | 0 | 0 |
| edit.apply | 226/226 | 0 | 0 |
| edit.apply (protected) | 4/4 | 0 | 0 |
| edit.restore | 226/226 | 0 | 0 |
| edit.restore (protected) | 4/4 | 0 | 0 |
| edit.reload | 226/226 | 0 | 0 |
| edit.reload (protected) | 4/4 | 0 | 0 |
| edit.restore_after_reload | 226/226 | 0 | 0 |
| edit.restore_after_reload (protected) | 4/4 | 0 | 0 |
| swipe.pending_window | 33/33 | 0 | 6 |
| swipe.generated | 33/33 | 0 | 6 |
| swipe.back | 33/33 | 0 | 6 |
| swipe.forward_existing | 33/33 | 0 | 6 |
| swipe.reload | 33/33 | 0 | 6 |
| swipe.mid_generated | 185/185 | 0 | 0 |
| swipe.mid_select | 185/185 | 0 | 0 |
| swipe.mid_back | 185/185 | 0 | 0 |
| swipe.mid_reload | 185/185 | 0 | 0 |
| regen.no_planner | 32/32 | 0 | 7 |
| regen.same_state | 30/30 | 0 | 9 |
| regen.same_record | 30/30 | 0 | 9 |
| regen.reload | 30/30 | 0 | 9 |
| **all** | **2142/2142** | **0** | **64** |

| area | pass/measured | fail | n.m. |
|---|---|---|---|
| Reload/Fold | 195/195 | 0 | 0 |
| Edit + restore | 920/920 | 0 | 0 |
| Swipe (last reply) | 165/165 | 0 | 30 |
| Swipe (older replies) | 740/740 | 0 | 0 |
| Regenerate | 122/122 | 0 | 34 |

Reading of the generated swipes (synthetic prose + nothing line): applied 174, failed 44. "failed" = the turn owed answer lines, the emergency retry ran and the host kept the turn's standard results (a host path, checked like any other).

Unexpected LLM requests over all runs: none. Other requests (answered 404, offline): none.

## Per run

Counts are pass/measured (+ n.m.). Integrity: final saved state at play time (evaluation.json) → with this engine (fold errors + validation problems).

| run | played on | msgs | samples (edit / older swipe) | reload | edit | swipe last | swipe older | regenerate | integrity | final state (this engine) |
|---|---|---|---|---|---|---|---|---|---|---|
| P1-A-31001 | 875d765e | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 1 → 0 | loc.glassmere.guild_hall, min 643, turn 17, 48 g, HP 85, XP 0, L1, 2 inv, 5 quests, 8 people |
| P1-A-31002 | 875d765e | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 1 → 0 | loc.alderwatch.umland.fenholt_road, min 710, turn 16, 42 g, HP 80, XP 0, L1, 2 inv, 0 quests, 4 people |
| P1-B-31003 | 875d765e | 35 | 3 / 2 | 5/5 | 12/12 | 0/0 +5 n.m. | 8/8 | 0/0 +4 n.m. | 1 → 0 | loc.ashbridge.east_end_market_square, min 625, turn 16, 48 g, HP 80, XP 0, L1, 1 inv, 0 quests, 9 people |
| P1-B-31004 | 875d765e | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.glassmere.boot_makers_shopfront_among_the_smiths, min 865, turn 17, 42 g, HP 85, XP 0, L1, 3 inv, 0 quests, 8 people |
| P1-C-31005 | 875d765e | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 3 → 0 | loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn, min 3480, turn 17, 12 g, HP 80, XP 0, L1, 2 inv, 0 quests, 8 people |
| P1-C-31006 | 875d765e | 13 | 1 / 0 | 5/5 | 4/4 | 5/5 | 0/0 | 4/4 | 1 → 0 | loc.millbrook.village_inn, min 650, turn 5, 46 g, HP 80, XP 0, L1, 1 inv, 0 quests, 2 people |
| P1-C-31006-T1 | 90c59755 | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 1 → 0 | loc.thornford.the_inn_at_thornford_painted_stag_over_the_door, min 755, turn 17, 45 g, HP 80, XP 0, L1, 2 inv, 0 quests, 6 people |
| P1-D-31007 | 875d765e | 7 | 1 / 0 | 5/5 | 4/4 | 5/5 | 0/0 | 1/1 +3 n.m. | 0 → 0 | loc.glassmere.guild_hall, min 555, turn 3, 50 g, HP 85, XP 0, L1, 1 inv, 4 quests, 0 people |
| P1-D-31007-T1 | 90c59755 | 41 | 4 / 3 | 5/5 | 16/16 | 5/5 | 12/12 | 1/1 +3 n.m. | 1 → 0 | loc.glassmere.the_lens_and_ladle, min 1920, turn 20, 45 g, HP 85, XP 0, L1, 3 inv, 5 quests, 8 people |
| P1-D-31009 | 875d765e | 43 | 4 / 3 | 5/5 | 16/16 | 5/5 | 12/12 | 4/4 | 0 → 0 | loc.alderwatch.guild_hall, min 902, turn 21, 60 g, HP 75, XP 75, L2, 4 inv, 4 quests, 3 people |
| P1-E-31008 | 875d765e | 45 | 4 / 3 | 5/5 | 16/16 | 5/5 | 12/12 | 4/4 | 0 → 0 | loc.mossback_warrens.l1_s3, min 815, turn 22, 30 g, HP 85, XP 0, L1, 2 inv, 5 quests, 7 people |
| P1-E-31011 | 875d765e | 27 | 2 / 1 | 5/5 | 8/8 | 5/5 | 4/4 | 4/4 | 0 → 0 | loc.glimmerdeep_grotto.l1_s1, min 645, turn 12, 30 g, HP 0, XP 0, L1, 3 inv, 4 quests, 2 people |
| P1-F-31010 | 90c59755 | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.alderwatch.general_goods_store, min 630, turn 17, 45 g, HP 80, XP 0, L1, 2 inv, 0 quests, 5 people |
| P1-F-31013 | 90c59755 | 35 | 4 (1 protected) / 2 | 5/5 | 16/16 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.ashbridge.broken_spear, min 600, turn 15, 44 g, HP 80, XP 0, L1, 4 inv, 0 quests, 3 people |
| P1-G-31012 | 90c59755 | 45 | 4 / 3 | 5/5 | 16/16 | 5/5 | 12/12 | 4/4 | 0 → 0 | loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots, min 820, turn 22, 75 g, HP 80, XP 125, L2, 3 inv, 5 quests, 6 people |
| P1-G-31015 | 90c59755 | 45 | 4 / 3 | 5/5 | 16/16 | 5/5 | 12/12 | 4/4 | 0 → 0 | loc.mossback_warrens.l1_s1, min 810, turn 22, 85 g, HP 56, XP 105, L3, 7 inv, 5 quests, 3 people |
| P1-H-31014 | 90c59755 | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope, min 1155, turn 17, 50 g, HP 85, XP 0, L1, 3 inv, 0 quests, 4 people |
| P1-H-31017 | 90c59755 | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | realm.caelreth, min 800, turn 14, 43 g, HP 80, XP 0, L1, 1 inv, 0 quests, 2 people |
| P2-K13-R-24061 | 2d7332ea | 165 | 15 / 14 | 5/5 | 60/60 | 5/5 | 56/56 | 4/4 | 0 → 0 | realm.caelreth, min 3716, turn 77, 96 g, HP 125, XP 0, L5, 17 inv, 10 quests, 12 people |
| P2-K13-W-24063 | 2d7332ea | 156 | 15 / 14 | 5/5 | 60/60 | 0/0 +5 n.m. | 56/56 | 0/0 +4 n.m. | 0 → 0 | loc.alderwatch.wilkins_farm, min 4055, turn 73, 14 g, HP 85, XP 90, L1, 19 inv, 10 quests, 14 people |
| P2-K14-M-24069 | 11d7ab1b | 61 | 6 / 4 | 5/5 | 24/24 | 5/5 | 16/16 | 4/4 | 0 → 0 | realm.caelreth, min 1115, turn 27, 75 g, HP 0, XP 215, L3, 5 inv, 5 quests, 5 people |
| P2-K14-R-24067 |  | 141 | 12 / 10 | 5/5 | 48/48 | 5/5 | 40/40 | 0/0 +4 n.m. | ? → 0 | loc.alderwatch.the_mitre_and_key, min 1202, turn 55, 100 g, HP 58, XP 110, L4, 8 inv, 5 quests, 6 people |
| P2-M-24042 | d75211ce | 132 | 12 / 11 | 5/5 | 48/48 | 0/0 +5 n.m. | 44/44 | 0/0 +4 n.m. | 0 → 0 | realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside, min 3445, turn 60, 192 g, HP 115, XP 235, L5, 9 inv, 10 quests, 9 people |
| P2-M-24051 | d75211ce | 11 | 1 / 0 | 5/5 | 4/4 | 5/5 | 0/0 | 4/4 | 0 → 0 | loc.ashbridge.guild_hall, min 555, turn 5, 30 g, HP 80, XP 0, L1, 2 inv, 5 quests, 1 people |
| P2-M-24051-T1 | d75211ce | 165 | 16 / 14 | 5/5 | 64/64 | 5/5 | 56/56 | 4/4 | 0 → 0 | loc.ashbridge.guild_hall, min 3310, turn 76, 68 g, HP 90, XP 55, L3, 11 inv, 13 quests, 14 people |
| P2-M-24059 | d75211ce | 165 | 17 (3 protected) / 14 | 5/5 | 68/68 | 0/0 +5 n.m. | 56/56 | 0/0 +4 n.m. | 0 → 0 | loc.alderwatch.umland.the_cooper_holding, min 3370, turn 76, 53 g, HP 76, XP 255, L3, 10 inv, 5 quests, 13 people |
| P2-R-24046 | d75211ce | 141 | 13 / 12 | 5/5 | 52/52 | 5/5 | 48/48 | 4/4 | 0 → 0 | loc.ashbridge.umland.the_moor_beyond_the_ford_at_willow_ford, min 3285, turn 66, 190 g, HP 125, XP 285, L4, 11 inv, 10 quests, 12 people |
| P2-R-24053-T1 | d75211ce | 165 | 16 / 14 | 5/5 | 64/64 | 5/5 | 56/56 | 4/4 | 0 → 0 | loc.alderwatch.alderwatch_west_gate, min 2496, turn 77, 60 g, HP 85, XP 75, L2, 11 inv, 4 quests, 18 people |
| P2-W-24041 | d75211ce | 59 | 6 / 5 | 5/5 | 24/24 | 5/5 | 20/20 | 4/4 | 0 → 0 | loc.old_crown_catacombs.l1_s1, min 728, turn 28, 65 g, HP 0, XP 75, L2, 7 inv, 4 quests, 4 people |
| P2-W-24049 | d75211ce | 96 | 9 / 8 | 5/5 | 36/36 | 0/0 +5 n.m. | 32/32 | 0/0 +4 n.m. | 0 → 0 | loc.glassmere.the_coopers_rest, min 1074, turn 42, 142 g, HP 63, XP 205, L4, 7 inv, 5 quests, 10 people |
| P2-W-24057 | d75211ce | 1 | 0 / 0 | 5/5 | 0/0 | 0/0 +5 n.m. | 0/0 | 0/0 +4 n.m. | 0 → 0 | loc.ashbridge.verge, min 540, turn 0, 50 g, HP 80, XP 0, L1, 1 inv, 0 quests, 0 people |
| P2-W-24057-T1 | d75211ce | 161 | 14 / 13 | 5/5 | 56/56 | 5/5 | 52/52 | 4/4 | 0 → 0 | loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end, min 2462, turn 71, 27 g, HP 62, XP 325, L4, 13 inv, 10 quests, 8 people |
| X-B-31105 | 0158f8ef | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.ashbridge.smithy, min 623, turn 16, 30 g, HP 85, XP 0, L1, 3 inv, 0 quests, 6 people |
| X-C-31106 | 0158f8ef | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.harrowden.will_carters_fold, min 880, turn 16, 39 g, HP 80, XP 0, L1, 1 inv, 0 quests, 10 people |
| X-D-31103 | 0158f8ef | 45 | 4 / 3 | 5/5 | 16/16 | 5/5 | 12/12 | 4/4 | 0 → 0 | loc.glassmere.verge, min 860, turn 20, 30 g, HP 77, XP 110, L2, 6 inv, 5 quests, 1 people |
| X-D-31104 | 0158f8ef | 45 | 4 / 3 | 5/5 | 16/16 | 5/5 | 12/12 | 4/4 | 0 → 0 | loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge, min 845, turn 22, 60 g, HP 0, XP 75, L2, 6 inv, 5 quests, 3 people |
| X-F-31107 | 0158f8ef | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.glassmere.inn_with_the_painted_lens_and_ladle_sign, min 1800, turn 17, 38 g, HP 80, XP 0, L1, 4 inv, 0 quests, 4 people |
| X-H-31101 | 0158f8ef | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.cart_path_into_the_wood.marker_camp, min 980, turn 17, 50 g, HP 85, XP 0, L1, 2 inv, 0 quests, 9 people |
| X-H-31102 | 0158f8ef | 35 | 3 / 2 | 5/5 | 12/12 | 5/5 | 8/8 | 4/4 | 0 → 0 | loc.alderwatch.reed_beds_east_of_the_river_past_the_drover_path, min 635, turn 17, 49 g, HP 80, XP 0, L1, 2 inv, 0 quests, 9 people |

## Failures (0)

None. Every measured check passed.


## Not measurable (64)

- 18 checks (swipe, regen): the last message is not an active story reply with a current record (system row). Runs: P1-B-31003@34, P2-M-24059@164.
- 6 checks (regen): the recorded extractor call has no answer (transport failure, e.g. remote completion unknown): a failure of that kind cannot be replayed faithfully. Runs: P1-D-31007@6, P1-D-31007-T1@40.
- 27 checks (swipe, regen): the last message is not an active story reply with a current record (player message). Runs: P2-K13-W-24063@155, P2-M-24042@131, P2-W-24049@95.
- 4 checks (regen): no chat-completions.jsonl with recorded requests. Runs: P2-K14-R-24067@140.
- 9 checks (swipe, regen): the last message is not an active story reply with a current record (no current record). Runs: P2-W-24057@0.

## Engine drift (information, not a check)

Runs played on an older engine commit are folded and validated here with the probe's engine. Where the run's own final integrity (evaluation.json) differs from this engine's, or (with `--played-engines`) the played commit folds the chat to another state, it is listed here.

- P1-A-31001 (played on 875d765e): play time 0 fold errors, 1 problems (offer offer.t16.1 line l1: 1 of a lot of 1 bought and still open); this engine 0 fold errors, 0 problems; played commit re-run: 0 fold errors, 1 problems; mechanical state equal; full state equal.
- P1-A-31002 (played on 875d765e): play time 0 fold errors, 1 problems (offer offer.t10.2 line l1: 1 of a lot of 1 bought and still open); this engine 0 fold errors, 0 problems; played commit re-run: 0 fold errors, 1 problems; mechanical state equal; full state equal.
- P1-B-31003 (played on 875d765e): play time 0 fold errors, 1 problems (offer offer.t16.2 line l1: 1 of a lot of 1 bought and still open); this engine 0 fold errors, 0 problems; played commit re-run: 0 fold errors, 1 problems; mechanical state equal; full state equal.
- P1-C-31005 (played on 875d765e): play time 0 fold errors, 3 problems (offer offer.t8.1 line l1: 1 of a lot of 1 bought and still open; offer offer.t18.2 line l1: 1 of a lot of 1 bought and still open; offer offer.t24.4 line l1: 1 of a lot of 1 bought and still open); this engine 0 fold errors, 0 problems; played commit re-run: 0 fold errors, 3 problems; mechanical state equal; full state equal.
- P1-C-31006 (played on 875d765e): play time 0 fold errors, 1 problems (offer offer.t8.1 line l1: 1 of a lot of 1 bought and still open); this engine 0 fold errors, 0 problems; played commit re-run: 0 fold errors, 1 problems; mechanical state equal; full state equal.
- P1-C-31006-T1 (played on 90c59755): play time 0 fold errors, 1 problems (offer offer.t10.1 line l1: 1 of a lot of 1 bought and still open); this engine 0 fold errors, 0 problems; played commit re-run: 0 fold errors, 1 problems; mechanical state equal; full state equal.
- P1-D-31007-T1 (played on 90c59755): play time 0 fold errors, 1 problems (offer offer.t34.3 line l1: 1 of a lot of 1 bought and still open); this engine 0 fold errors, 0 problems; played commit re-run: 0 fold errors, 1 problems; mechanical state equal; full state equal.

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

Skipped (not finished: no logs/<RUN>.exit, or no chat.jsonl): P2-R-24053 (exit file 1, no run directory).

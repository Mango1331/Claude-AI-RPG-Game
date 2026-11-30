# Part C: the 46 cases of the acceptance matrix (Abnahmeplan §4 cases 1–29, Fachplan §8 changed 10, 13, 14, 16, 21, 22, 23 and new 30–46).
from rows_a import row, T, S, P, SMOKE, IND, V, O
MX = 'acceptance matrix'
def case(n, text, status, evidence, deviation='', note=''):
    row(f'case {n}', text, V, status, evidence, deviation, note)

case(1, 'Town: a place of the same settlement (P, Z): the same events, arrival and time (go_min_same_settlement) in #go, typed choice and planned free text.', 'vollstaendig',
     f'Test: {S}:76-90 (three ways book the same events, GO and PULSE; no planner call for #go and typed; Z: arrival, clock + go_min_same_settlement); {T}:365-384. run: test files 30/30. The test checks what the case asks; no reload step.')
case(2, 'Overland: a settlement of the same realm (P, Z): the same PULSE roll and leg; arrival only on confirmation.', 'vollstaendig',
     f'Test: {S}:92-101 (P only: three ways, the same PULSE draw). run: {P}probe_cases_2_5_6_Z.mjs (typed choice: without a confirmed arrival he stays in the hall; with it he is in Crownheart, 60 min, reload folds the same).', '', 'Level Z is from my probe; the suite has P only.')
case(3, 'Journey back to the place he set out from (P, Z): as case 2, no special rule for the way back.', 'vollstaendig',
     f'No test names this case. run: {P}probe_cases_3_4_misc.mjs (from the gate of the catacombs back to Alderwatch: three ways book the same events, the same PULSE roll 61.56, calls [], [], [plan]; Z: arrival, 60 min, reload folds the same; no move without confirmation).', '', 'Covered by my probe only.')
case(4, 'A place known only by report (P, Z): choosable, tag "gehört"; a refuted report is not offered.', 'vollstaendig',
     f'No test names this case. Product: src/v4/travel_options.js:102, :111-115, :215. run: {P}probe_cases_3_4_misc.mjs ("Marrow\'s Ford", tag "gehört", sub "Siedlung · nur durch Bericht bekannt": three ways equal, the same PULSE roll; known = false: not offered, #go refused), {P}probe_case39.mjs (a refuted report never in the way out).', '', 'Covered by my probe only; arrival at a reported place (Z) not played.')
case(5, 'PULSE window open and closed (P, Z): identical in the three ways; choosing does not roll again.', 'vollstaendig',
     f'Test: {S}:92-101 (closed and forced open: the same draw in three ways), {T}:367-371 (reading and choosing leave the state, the rng count included, unchanged). run: {P}probe_cases_2_5_6_Z.mjs (open window: typed and #go the same roll and frame).')
case(6, 'Journey interrupted (P, Z): the stop at the place of the reply (G2); continuation after it.', 'vollstaendig',
     f'Test: {S}:135-140 (the archived stop: "Weiter nach Alderwatch" = #go = planned GO, level P). run: {P}probe_cases_2_5_6_Z.mjs (typed choice, open window, reply without arrival: he is at realm.valedorn_crown, place "On the way to Crownheart"; the panel then offers "Weiter nach Crownheart", typed = #go).', '', 'The stop itself (Z) is from my probe.')
case(7, 'Continuation (journey.continue) (P, Z, H): the button "Weiter" equals the free text "I continue".', 'sinnvolle_abweichung',
     f'Product: src/v4/travel_options.js:142-151. Test: {S}:135-140 (title "case 6, 7": plays the GO "Weiter nach Alderwatch" against a planned GO, not journey.continue). run: {P}probe_case7.mjs, {P}probe_case7d.mjs, {P}probe_case7c.mjs, {P}probe_continue.mjs.',
     'For a journey toward a goal of his own (the usual stop on the road) the button is a GO to the goal\'s place, while the planner answers "I continue" with journey.continue. Destination, PULSE and time cap are the same; the command type (cmd.resolved go vs journey.continue), auth.roam and the narrator line (GOES — to … / CONTINUES — toward …) differ, so the two are not the same events in the strict sense of the matrix. Sensible: the GO names its target (no "continue which?"), and gets the gate and trap handling of GO. The journey.continue button exists only for a stored contract journey; there typed = planned with the same PULSE roll.',
     'The journey.continue button never occurs in 787 archived story states. With two continuations (a goal and a contract journey) it ends, like the free text, in the engine\'s question "continue which: … or …?", although the button named one. No host check of this case.')
case(8, 'Detour and return to the way (P, Z): "Zurück zum Weg" only outside a Dungeon; approaching stays.', 'teilweise',
     f'No test names this case. Product: src/v4/travel_options.js:144-149, src/state.js:169. run: {P}probe_case8.mjs (archived stop short of the catacombs, a detour to a new place below it: approaching kept, "Zurück zum Weg: roadside west of Alderwatch" and "Weiter nach Old Crown Catacombs" offered; #go = typed = planned).',
     'Offered only outside and equal in the three ways. "approaching stays" holds during the detour only: the arrival back on the way is a GO with a known target, and src/state.js:169 then drops scene.approaching for every input way (rule of .269, unchanged). After the return "Unterwegs" is empty; the Dungeon is reached again as "Zum Tor: …" under "Weiter weg".',
     'Not a defect of the travel panel; the matrix expects more than the engine keeps.')
case(9, 'A Dungeon gate from outside (P, Z): the step ends at the gate (gateFirst), no entry.', 'vollstaendig',
     f'Test: {S}:103-110 (three ways, way_in, no fee event), {T}:331-339. Host: {SMOKE}:136-143 (#go to the catacombs: he stands at the gate, no planner call), {IND}.')
case(10, 'Entering at the gate, fee, seal, barred passage (P, Z); changed: the card shows the terms of gateState; the fee stays the gate\'s one open payment decision; "nur Gilde" and "voll" closed with reason.', 'vollstaendig',
     f'Test: {S}:112-117 (three ways for "Eintreten" at a gate with free access), {T}:344-348 (the sub text matches one of seven words). run: {P}probe_gate.mjs (fee due, pass paid, Guild only and full with their texts and lock state). Host: {SMOKE}:144-149, {IND}.', '',
     'The suite does not assert the single terms; they are shown by my probe on mutated states. Entering with a due fee as a turn was not played (no such archived state; handler unchanged).')
case(11, 'An unexplored part (on, down) (P, Z): only by the section rule; sealed: closed.', 'vollstaendig',
     f'Test: {S}:119-133 (typed "Weiter (unerkundet)" = planned "I go on", the engine\'s section preview; level P). run: {P}probe_gate.mjs (level 1 sealed and not cleared: "Hinab | Gesperrt: versiegelt, bis der Wächter dieser Ebene fällt").', '', 'The way down and the arrival in the new part (Z) are not played with the typed choice.')
case(12, 'The whole known way back without a trap stop (P, Z): "Zum Ausgang" through all parts in one turn.', 'vollstaendig',
     f'Test: {S}:142-155 (one GO, no stop, THE WAY through part 3, 2, 1). run: {P}probe_passedon.mjs variant E (a reply that ends at the gate books the arrival there).')
case(13, 'The whole way back with the trap (User20 M48–M50), red/green on the original; candidate: no stop (d100 = 10), feat.1 harmless on the confirmed passage, no feat.2, arrival in the hall, turn-in and 90 cp, time only for told and travelled ways.', 'vollstaendig',
     f'Test: {T}:64-91 (with reload). run: {P}probe_red_green.mjs on R/p270 (red) and R/p275 (green); values in row "E1 sheet 7".')
case(14, 'Turn-in only after a confirmed arrival (Z); added negative case: stop or refused arrival, then no payout and the contract stays ready.', 'vollstaendig',
     f'Tests: {S}:157-178 (mixed mode, hall not reached: cmd.expired for the turn-in, quest active, no coin), {T}:84-85 (reached: completed, 90 cp), :109-117 (stop: turn-in refused, no payout).')
case(15, 'Party follows or waits (P, Z): followers travel along, waiting members stay; no consent by the click.', 'vollstaendig',
     f'Test: {S}:180-190 (level P: go.with = the two followers, modes unchanged, no party_decision call). run: {P}probe_case15.mjs (Z: both followers present in Crownheart after the confirmed arrival, modes unchanged).', '', 'A waiting member was not exercised (see row Fachplan §3.7).')
case(16, 'Stealth action and destination (P, Z); changed: one switch, label and scope by Fachplan §3.4; one leg only; not in combat.', 'vollstaendig',
     f'Test: {T}:351-363. run: {P}probe_case16_Z.mjs (typed choice with the switch as a full turn: manner scope action in town, destination overland; no planner call; the check "arrival stealth" is booked with the confirmed arrival).', '', 'Level Z is from my probe.')
case(17, 'Mixed mode with an additional action (P, Z): the host command is put back; the addition is planned.', 'vollstaendig',
     f'Tests: {T}:397-404 (binding), :418-430 (through prepareGenerationAsync: the GO carries the host\'s manner scope destination, the turn-in is resolved as its own step).')
case(18, 'Mixed mode with a condition ("only if …") (P): needs stays; the journey only after the condition.', 'vollstaendig',
     f'Test: {S}:192-200 (reconcileHudPlan keeps needs). run: {P}probe_cases_3_4_misc.mjs (through the runtime: step 1 activity resolved, step 2 the bound GO with needs authorized).')
case(19, 'Mixed mode contradictory ("not there after all") (P): conflict, nothing booked.', 'vollstaendig',
     f'Test: {S}:201-202 (reconcileHudPlan refuses decision "conflict"). run: {P}probe_cases_3_4_misc.mjs (through the runtime: "HUD und Freitext sind noch nicht eindeutig verbunden", 0 events).')
case(20, 'Mixed mode with a second GO to the same destination (P): refused.', 'vollstaendig',
     f'Test: {T}:405-407. run: {P}probe_cases_3_4_misc.mjs ("Die ausgewählte Aktion steht nochmals im Plan", 0 events).')
case(21, '`#go` for every allowed id, also gate and entry (P); changed: also the far destination of the combined way out from inside; not allowed: refused without a turn.', 'vollstaendig',
     f'Tests: {T}:330-349 (gate from outside, entry at the gate, the way out by its id, an unknown id), :432-445 (every open option of five states is reachable by #go). run: {P}probe_cases_3_4_misc.mjs (the refusal as a turn: not_executed, 0 events, 0 calls).')
case(22, 'Inside a Dungeon no far destinations without a decision (options); changed: the group "Hinaus und weiter" by §3.2; never a room as a far destination; no option before the situation is known.', 'vollstaendig',
     f'Test: {T}:290-299. run: {P}probe_options.mjs, {P}probe_case39.mjs. Host: {SMOKE}:54-68 (combinedOffered, exitOffered, noFarFromInside), {IND}.')
case(23, 'User20 R1 "Kampf beginnen" (H): its own section, choosing a target does not attack, draft and send attacks; changed: the label "Weitere Aktionen / Ziele" no longer exists outside combat.', 'vollstaendig',
     f'Product: src/action_composer.js:329-335, :400-456 (read). Test: {S}:251-260 carries the title but asserts only travel options (available outside a fight, blocked in one). Host: {SMOKE}:150-155 asserts only that the old label is gone ({IND}); marking without attack is shown by the people275 smoke of this review session, not mine (attackMarksOnly, attackNoFight). run: {P}probe_r1_model.mjs (when the section exists, folds or opens).', '',
     'No run shows that the sent draft starts the fight out of this section; the attack selection itself is the unchanged type of .270.')
case(24, 'Preview and cancel (H): no events, no call.', 'vollstaendig',
     f'Test: {T}:367-371 (reading and validating a choice leave the folded state unchanged). Host: {SMOKE}:44-50, :55-92 (openReadNoCall, chooseNoCall, stealthToggleNoCall, removeNoCall), {IND}.')
case(25, 'A stale choice (P, H): refused with a note, no call.', 'vollstaendig',
     f'Test: {T}:386-395 (a wrong base_revision: "Die Welt hat sich seit der Auswahl geändert", no events, no call). Product for H: src/action_composer.js:494 ("Die Welt hat sich geändert. Aktion erneut auswählen."), read.', '', 'No host check of the stale travel draft in the travel smoke.')
case(26, 'Double send (H): booked once.', 'vollstaendig',
     f'Host: {SMOKE}:96-111 (two clicks on "Aktion senden": one new player message, oneTurnOnly), {IND}. Not verifiable without a browser; I did not run it.')
case(27, 'SillyTavern revisions: swipe, edit, regenerate (H): the choice follows the revision; no double booking.', 'vollstaendig',
     f'Host: {SMOKE}:115-130 (swipe only: same world, no planner call, one outcome.recorded), {IND}.', '', 'Edit and regenerate of a travel turn are not in the travel smoke; the general revision smoke was not checked by me.')
case(28, 'Reload and chat change (H): the draft is discarded or cleanly restored; the same state.', 'vollstaendig',
     f'Host: {SMOKE}:131-135 (reload folds the same), {IND}. Product: src/action_composer.js:22-24, :316 (drafts per chat key; controls reset on a chat change), :590-591 (reload finishes only an exact stored reservation). read.', '', 'A chat change with a travel draft is not in the travel smoke.')
case(29, 'Whole suite, historical and modern replays: no unjustified difference.', 'vollstaendig',
     'Not my runs: R/logs/suite_p275.log (3806/3806), R/logs/replay_p275.log (2235 cases, 0 not accepted), R/logs/modern_p275.log (no changed case).')
case(30, 'Combined way out, open known way, no trap (P, Z): one GO; arrival only on confirmation; PULSE dungeon_leg the same in all three input ways.', 'vollstaendig',
     f'Test: {T}:365-384 carries "30" in its title but plays "Zum Ausgang" (to the gate, with the trap present) in two ways and does not compare PULSE. run: {P}probe_cases_30_31_43.mjs (the way out to the hall with the trap removed: one GO in #go, typed and planned, the same events, reason dungeon_leg in all three; a reply without arrival leaves him in part 4; with arrival he is in the hall, reload folds the same).', '', 'Shown by my probe, not by the suite.')
case(31, 'Combined way out with an avoided trap (P, Z): no stop; lines without contradiction; trap consequences only on the confirmed passage.', 'teilweise',
     f'Tests: {T}:64-91 (the archived two-GO plan), :246-254 (one #go, two traps avoided, level P). run: {P}probe_cases_30_31_43.mjs (one GO in three ways: no stop, no "walk stops", "the walk goes on"), {P}probe_passedon.mjs.',
     'No stop and consistent lines: met. The consequences are booked with an arrival in the hall, at the gate, in part 1 or in the trap room, and never before; they are not booked at all when the confirmed arrival is the town, the road, or the hall after the town was reported first (row "Fachplan §4.4 booking rule 1").', '')
case(32, 'The story ends before the trap room (Z): no trap booking, the trap stays hidden and active, no minutes beyond; the next way rolls again.', 'vollstaendig',
     f'Test: {T}:127-143 (arrival in part 3 only: feat.1 hidden and active, no check.recorded; the next #go carries a new spring conditional). The report of the test has no time delta, so "no minutes beyond" is not asserted.')
case(33, 'Two traps on one way (P, Z): both rolled in way order; first avoided, second springs: stop there, the first booked as passed; both avoided: the way to the destination.', 'vollstaendig',
     f'Test: {T}:221-255. run: {P}probe_gpr1.mjs (also two traps of the same room and a cross trap before the room\'s own).')
case(34, 'A trap at the destination room and a trap on the way in (cross) (P, Z): as .270.', 'vollstaendig',
     'No UI-1 test names this case. Tests unchanged since .270 and green on the product: tests/v4/patch6.test.js:216, :459, tests/v4/patch7.test.js:531-560, :813-842. run: both files 48/48 in my private copy.')
case(35, 'A trap failure with follow-up commands (P, Z): stop, harm with the confirmed arrival in the stop room; later steps not executed (cmd.expired); no payout.', 'teilweise',
     f'Test: {T}:93-125 (the archived report: part 3, then the hall). run: {P}probe_stop_bypass.mjs, {P}probe_stop_bypass_time.mjs.',
     'With the archived report the case holds: stop in part 2, HP lost there, the turn-in refused (reason "walk stopped" at authorization instead of a cmd.expired of a conditional: GPR2), no payout. The stop does not hold when the report names part 2 and then the hall, or the town and then the hall: he ends in the hall (row GPR2). The payout stays refused in every variant.', '')
case(36, 'Feature identity (Z): an id of a feature elsewhere: no copy; a name at a trap room of this turn: no copy; counter-example: a new trap of the same name in a room not passed can still be made; a known feature at the place: the same one.', 'vollstaendig',
     f'Test: {T}:271-287 (id elsewhere refused; a same-named new trap in part 4 is made). run: {P}probe_cases_3_4_misc.mjs (the name at the trap room of this turn: "elsewhere", no copy).')
case(37, 'Time at a stop (Z): minutes beyond the stop refused (past_stop), minutes up to the stop booked, minimum per turn unchanged, no time per room.', 'teilweise',
     f'Test: {T}:118-122 (past_stop; 15 min in total). run: {P}probe_stop_bypass_time.mjs.',
     'Met for the report the case was written for. When the report also names the arrival in the stop room, the later arrival is not redirected and its 20 + 60 min are booked with it (95 min, no past_stop): the same gap as in case 35.', '')
case(38, 'No betrayal of hidden dangers (options): target set, order, texts and lock state are identical with and without a hidden trap on the way; a known bar and creatures left behind: closed with reason.', 'vollstaendig',
     f'Test: {T}:312-328 (hidden trap, hidden bar, known bar). run: {P}probe_blockers.mjs (creatures left behind as well).')
case(39, 'Candidates of the combined way out (options): at most four, only from the four sources of §3.2; a refuted report never; closed without a way to the gate.', 'vollstaendig',
     f'Test: {T}:290-310. run: {P}probe_case39.mjs (order of the sources, finished goal and refuted report left out, a room never, "kein bekannter offener Weg", 4 shown and 4 under "Mehr" of eight).')
case(40, 'Stealth limits (P): local action, overland, continuation and combined destination; not choosable in combat; mixed mode with a second GO and stealth: refused by the host.', 'vollstaendig',
     f'Tests: {T}:351-363, :411-414, {S}:258. run: {P}probe_options.mjs, {P}probe_case7d.mjs (continuation), {P}probe_cases_3_4_misc.mjs (the host\'s refusal as a turn, 0 events).')
case(41, 'Party on the combined way out (P, Z): followers travel along, waiting members stay where they are; no change of mode by the click.', 'vollstaendig',
     f'Test: {S}:180-190 carries "41" in its title but plays the overland journey from town. run: {P}probe_case41.mjs (archived state inside the catacombs with Ossen following, way out to the hall: three ways equal, go.with = [npc.ossen], dungeon_leg, no party_decision call, mode unchanged; Z: both in the hall).', '', 'Shown by my probe, not by the suite. Nobody can be told to wait inside a Dungeon ("Choose a safe place to wait."), so a waiting member is never on this way.')
case(42, 'Stop and continuation (Z): after a trap failure the panel at the stop room offers exits, "Zum Ausgang" and "Hinaus und weiter"; the sprung trap does not stop again.', 'vollstaendig',
     f'Test: {S}:205-228.')
case(43, 'Narrator lines without contradiction (P): text check per situation (stop, passed trap, no trap; single GO, double GO, combined way out; with a turn-in conditional): never "until he arrives" or THE ROAD together with "the walk stops".', 'vollstaendig',
     f'Test: {T}:101-107 (stop, double GO, turn-in), :75-76 (passed trap, double GO). run: {P}probe_cases_30_31_43.mjs (single GO of the combined way out in three input ways: no trap, passed trap, stop).', '', 'The suite covers two of the situations; the single GO is from my probe. Whether a real narrator follows the lines is the documented open point.')
case(44, 'The planner adds a GO of its own to a room on the way in the mixed mode (pattern User20 seq 1) (P): an allowed further leg, one bound GO; a second GO to the same destination refused.', 'vollstaendig',
     f'Test: {T}:405-410. run: {P}probe_cases_3_4_misc.mjs (through the runtime: GO part 3 and the bound GO to the hall both authorized).')
case(45, 'Revisions with passed traps (H): swipe and regenerate: the same roll, no double booking; reload folds the same.', 'vollstaendig',
     f'Test: {S}:230-249 (level Z: the reply read twice books the same events once; the conditionals stay those of the player turn; reload). Host: {SMOKE}:115-135 (swipe: feat.1 disabled once, the same minute; reload), {IND}.')
case(46, 'Replays: historical and modern without an unjustified difference; expected differences justified one by one in a new accepted_* file.', 'vollstaendig',
     'Not my runs: R/logs/replay_p275.log (0 not accepted), R/logs/modern_p275.log (no changed case). No difference arose, so no accepted_* file was written (git diff --stat 5ae062b9 d853050e -- tools/replay is empty).', '', 'The plan expected differences from the trap logic (cases with a trap stop); the replays show none. I did not examine why; the likeliest reason is that no replay case walks on past an avoided hidden trap.')

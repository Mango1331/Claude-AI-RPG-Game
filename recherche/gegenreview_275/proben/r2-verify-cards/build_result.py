import json
R = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275'
A = R + '/agents/r2-verify-cards'
P = A + '/probes'
res = {
 "batch": "r2-verify-cards",
 "summary": (
  "Eight round-1 items on cards, people, places, payment and party, each re-run independently in " + A +
  " (private copies engine/ = d853050e and engine270/ = 5ae062b9, both identical to R/p275 and R/p270 by diff -rq; probe scripts in probes/, raw outputs in out/; "
  "no checkout written, no model call, no browser). All eight reproduced by run; the composer click of 'Angreifen…' is code reading plus a Node replica of its two expressions. "
  "Archive figures are my own, deduplicated by chat prefix (rolling hash over the messages), over the 9 fixtures and the 192 testrun_10b exports, so copies count once. "
  "Final categories: R3 for the 'Angreifen…' dead end (902 of 2,446 attack offers, 37 %), the chip '… – die Ankunft steht noch aus' beside a reached place (36 certain, up to 69 of 1,911 unique applied turns), "
  "'Einladen' on hostile people (49 cards in 22 of 2,063 calm states) and the silently ignored .jpeg/.gif/.avif background. R4 for the payment card that a system action lets lapse "
  "(decision asked for: rule-conform but surprising, not a GPR5 violation; only 3 confirmable payment cards in the whole archive), the 'null …' party lines (plan E2 row 6 keeps "
  "System-line labels; identical on .270), the hidden Dungeon classification shown as 'Zum Tor'/'Dungeon' (a real GPR3 deviation, but the extractor has produced 0 'dungeon' deltas "
  "in 1,886 unique archived replies) and the doubled equip chips of L2 (20 of 48 equipment turns). No mechanical regression against .270 in this batch: F2, F3 and the hostile "
  "invitation behave identically on .270; the other items live on surfaces new in .275 (E4 turn card, E5 backgrounds, E1 Wege & Ziele, E10 person cards)."
 ),
 "verdicts": [
  {
   "finding_ref": "find_secrecy-cards F4",
   "verdict": "confirmed",
   "category": "R3",
   "reproduced": True,
   "regression_vs_270": "not applicable: the person card and its 'Angreifen…' jump are new in .275 (E10); the engine refusal behind it (src/action_input.js:304-306) is unchanged.",
   "evidence": (
    "Code (d853050e): src/ui/model/people.js:44 offers attack for every person attackTargetHere() accepts (src/v4/scene_handles.js:10-15: any present living npc/creature outside a fight), "
    "while 'Kampf beginnen' takes its targets only from tacticalHere() and the combatants (src/action_input.js:359-360). The click (code reading, no browser): src/ui/view/hub.js:334 closes the pane "
    "and calls actions.attackTarget; src/action_composer.js:301-303 sets choice.target and choice.openFight, refresh(), then the status line 'Ziel markiert: <label>. Fähigkeit wählen; angegriffen wird erst mit „Aktion senden“.' "
    "and scrolls to #avereth-action-targets. refresh() draws 'Kampf beginnen' only when targets.length (action_composer.js:333-335) and its aim buttons only from targets (:382-383). "
    "Run (product functions availableActions/peopleModel/validateActionSelection plus a literal Node replica of :333 and :383; probes/f4_attack_jump.mjs): s08_handel@55 Merchant and s01_stadt@67 Clerk: "
    "fightControlDrawn false, aimButtons [], no skill button; persons that are in the list (s02_gildenbrett@15, s09_party@41, user20@13) get the pressed aim and a draft. "
    "Archive (probes/f4_scan_attack.mjs, deduplicated): 2,063 calm reply states, 2,446 'Angreifen…' offers, 902 (37 %) for people outside the target list, all NPCs (clerk 180, adventurer 69, farmer 51, farmhand 47, villager 37, innkeeper 26 …), "
    "in 729 states (35 %); in 501 of them the fight control is not drawn at all, in 228 it opens with other targets and none of them pressed; for all 902 validateActionSelection of the attack answers "
    "'Für dieses Ziel fehlt noch ein Kampfprofil; Freitext verwenden', a reason the player never sees in the 501 states. Test gap (reading): tests/ui/e10_people.test.js:63-81 asserts only 'no attack on a companion, nothing in a fight' and that foes can be marked."
   ),
   "repro": "cd " + P + " && node f4_attack_jump.mjs > ../out/f4_attack_jump.p275.txt && node f4_scan_attack.mjs > ../out/f4_scan_attack.p275.txt",
   "corrections": (
    "Claim stands; deduplicated numbers are 902 of 2,446 offers in 729 of 2,063 calm states (round 1: 558/1,725, 459/1,567 on 35 chats with copies). Additions: the click also closes the Anwesende pane (hub.js:334). "
    "In the 228 states with a drawn control, choosing a skill after the mark makes selectChoice set the hint 'Für dieses Ziel fehlt noch ein Kampfprofil; Freitext verwenden', and while that hint stands sendSystem and the party panel refuse every other send "
    "(action_composer.js:218-223 'choice.hint') until it is removed. Nothing is sent or booked in any case. Unrelated to this finding and already .270 behaviour: a neutral person who IS a target gets the English hint 'No active hostile relationship with that target.' (s07_kampf@25)."
   ),
   "natural_impact": "Display and flow only. A third of all attack offers lead nowhere: a player who clicks 'Angreifen…' on a clerk, innkeeper or farmer gets a status line asking him to choose a skill with nothing to choose (501 of 729 states) or a fight control without his target (228). Attacking such people is unusual in ordinary play; free text still works.",
   "fix_direction": "Offer 'Angreifen…' only for ids in availableActions(s).targets (the source 'Kampf beginnen' uses); for anyone else no jump, or a free-text draft naming the person as the engine's own refusal advises (Leitregel 1, masterplan §4: a known lock with its reason).",
   "counter_probe": "probes/f4_scan_attack.mjs must report offersNotInTargetList: 0 (or each remaining offer is a free-text draft); a test in tests/ui/e10_people.test.js that every card with actions.attack has its id in availableActions(s).targets over the fixture states; s02_gildenbrett@15 and s09_party@41 keep the pressed aim and the draft."
  },
  {
   "finding_ref": "find_secrecy-cards F5 = find_quest-pay-travel F5 = sollist_soll-e0-e5 rows[58] (§6.5, status 'fehlerhaft')",
   "verdict": "confirmed",
   "category": "R3",
   "reproduced": True,
   "regression_vs_270": "no: the booking rule is .270's (src/v4/commands.js:2160-2161 and :2183 'arrival pending'; the same refusal at .270 commands.js:2133) and the English System line 'ACTION NOT POSSIBLE — … : arrival pending' is the same on both builds; only the German chip and the 'Ort:' chip beside it are new in .275 (E4).",
   "evidence": (
    "Code: src/ui/model/turn_changes.js:26 HALT['arrival pending'] = 'die Ankunft steht noch aus'; :129-131 prints the reason of the player-turn refusal as a present state whatever the answer did; the 'Ort:' chip comes from :56. "
    "Run probes/f5_confirm.mjs: s07_kampf 19/20 ('I go to the provisioner's stall at the market to buy a trail ration.'), answer scene.moved to loc.alderwatch.provisioners_stall_on_the_north_row_of_the_market, card "
    "['Ort: provisioner's stall on the north row of the market', '+15 min · Day 1, 09:30', 'Kauf nicht erfolgt: „to buy a trail ration“ – die Ankunft steht noch aus']; s08_handel 51/52: the same 'Ort:' beside two identical "
    "'Verkauf nicht erfolgt: „show the actual materials, and ask what they would pay me fo“ – die Ankunft steht noch aus'; s01_stadt 109/110: 'Ort: Ashbridge market district' beside 'Nicht ausgeführt: „looking for a shop that would buy animal and monster loot“ – die Ankunft steht noch aus'. "
    "Frequency, run probes/f5_scan_cards.mjs over 201 chat sources deduplicated by chat prefix: 2,086 unique turns, 1,911 with an applied world reading; 85 turns carry the chip (97 chips, all on applied answers); 69 (3.6 %) show it beside 'Ort: …' and without 'Reise unterbrochen'; "
    "in 36 (1.9 %) every GO with a known destination id was reached in that same answer (certain contradiction); 33 more went to a newly named place that the answer reached (s07_kampf 19/20 and s01_stadt 109/110 are of this kind); 7 did not arrive. "
    "3 turns repeat the same chip (one shows 'Verkauf nicht erfolgt …' three times). Refused steps: activity 63, sell 19, buy 12, take/equip/attempt 1 each. No test under tests/ui contains 'Ankunft' or 'arrival pending' (grep)."
   ),
   "repro": "cd " + P + " && node f5_confirm.mjs > ../out/f5_confirm.p275.txt && node f5_scan_cards.mjs > ../out/f5_scan_cards.p275.txt",
   "corrections": (
    "One frequency instead of three (25 of 1,617; 93 of 4,148; 10 of 237, each on sets with copies): on the deduplicated archive 36 to 69 of 1,911 applied turns (1.9-3.6 %), 85 turns with the chip. "
    "The worse half of the wording: 'steht noch aus' suggests the step will still happen, while the engine dropped it ('NOT DONE … Perform this action after confirmed arrival') and he has to send it again. "
    "The same text is the K1 mask for an unconfirmed trap stop (turn_changes.js:134), so any fix must keep the failed-roll and passed-roll cards identical."
   ),
   "natural_impact": "Every 'go there and do X there' message (search, sell, buy): about one applied turn in 28 to 53. The card says he has arrived and that the arrival is still pending, and he may wait for a step that will not happen. Nothing is booked wrongly; the English System line says the same since .270.",
   "fix_direction": "Word the chip from the state after the answer: once the answer confirmed his arrival, say the step was only possible after the arrival and was not done (send it again); keep 'steht noch aus' only while he has not arrived; one chip per step. Judge 'arrived' by the answer's confirmed place, which is the same with a trap roll passed or failed, so K1 equality holds.",
   "counter_probe": "probes/f5_scan_cards.mjs: no 'steht noch aus' chip in the 36 arrived turns (chipAppliedAllGosReached → 0 for that wording) and chipDuplicateTurns 0; f5_confirm.mjs shows no 'steht noch aus' beside 'Ort:' of the destination; the K1 equality test of tests/ui/ui1_travel.test.js and R/agents/secrecy-cards/k1_types.mjs stay green."
  },
  {
   "finding_ref": "find_trade-consent F2 (with find_backcompat checked_ok Q2 item 7)",
   "verdict": "partially_confirmed",
   "category": "R4",
   "reproduced": True,
   "regression_vs_270": "no in effect: on .270 the same actions were free text, a narrated turn that also lets the card lapse, and '#equip' and '#rest 30' let it lapse identically (run on both builds); .275 adds #use, #drop, #unequip and #take as further one-click triggers.",
   "evidence": (
    "Run probes/q5_card_lapse.mjs (copied from R/agents/trade-consent; s07_kampf, a 5 cp payment card to the merchant, then one command, then #pay): p275: #status, #bag, '#party wait', #assign keep it (turn 12→12, then 'PAID — 5 cp'); "
    "#equip (even a refused one: 'CANNOT EQUIP — the engine knows no gear values for Small Pouch'), #use, #drop, #unequip, '#rest 30' → turn 12→13, then 'NOT PAID — there is no open payment card dec.pay.t12.1'. p270: identical for #equip and #rest; #use/#drop/#unequip are unknown commands there (card stays). "
    "probes/q5_card_lapse_detail.mjs: events of '#use' = turn.begun, cmd.interpreted, object.consumed, cmd.resolved, decision.closed {id:'dec.pay.t12.1', status:'expired'}, outcome.recorded; panel only 'EATS — 1 portion of trail ration; none left…'; "
    "status bar before 'Zahlung offen: 5 Copper an Merchant Bezahlen…', after '' ; no minute booked. Rule: src/v4/commands.js:2220-2221 closes every card of an earlier turn or another place; the plan's own card rule is 'Karte offen, selber Zug, selber Ort' "
    "(AVERETH_UI3_AKTIONSKATALOG.md:80) and a system action is a kind of turn ('Zugart: Systemaktion', catalog :20). The comment at commands.js:2218-2219 ('another # command runs no story turn and keeps it open') dates from .142 (commit f84e6e50), before native #equip/#rest (0d162c4a), which .270 already contradicted. "
    "Frequency, run probes/f2t_cards_count.mjs: in the deduplicated archive 3 confirmable free payment cards (6 payment decisions) ever opened, all expired unpaid."
   ),
   "repro": "cd " + P + " && node q5_card_lapse.mjs p275 > ../out/q5_card_lapse.p275.txt && node q5_card_lapse.mjs p270 > ../out/q5_card_lapse.p270.txt && node q5_card_lapse_detail.mjs p275 > ../out/q5_card_lapse_detail.p275.txt && node f2t_cards_count.mjs > ../out/f2t_cards_count.txt",
   "corrections": (
    "Decision asked for: rule-conform but surprising, not a GPR5 violation. GPR5 asks that success, refusal and partial execution of the system action be immediately understandable; the eating is told and done in full. "
    "The lapse is the card's documented validity ('selber Zug, selber Ort'), applied the same way by .270 to #equip, #rest, #go and every narrated turn (backcompat Q2 is right). What remains is a silent side effect: the status-bar row disappears without a word. "
    "New detail: a refused '#equip' also lets the card lapse (both builds), because the turn begins before the handler refuses; the hub sends #equip without a preview (action_composer.js:273), while use/drop/unequip/take are pre-checked (systemAction, :249-253). "
    "Lowered from R3 to R4 because the case is very rare (3 cards in the archive, none ever paid by #pay) and nothing is lost (no coin moves; the payment can be asked for again)."
   ),
   "natural_impact": "Only when a payment card is open and he clicks Benutzen/Ablegen/Ausrüsten/Aufheben/Fallen lassen before 'Bezahlen…': the card vanishes silently and the payment must be said again in a narrated turn. Rare (3 cards in the whole archive); no coin moves.",
   "fix_direction": "Either let pure administration without time (native use, drop, unequip, take, equip) keep a card of the same place open, or tell the lapse in the System panel and on the turn card ('Zahlungskarte verfallen'); in both cases keep the lapse for narrated turns, #rest and a change of place.",
   "counter_probe": "q5_card_lapse.mjs: after each of #use, #drop, #unequip, #take, #equip the card is still listed by paymentsModel and '#pay <id>' pays, or the panel/turn card names the lapse; a narrated turn and '#rest 30' still let it lapse."
  },
  {
   "finding_ref": "find_trade-consent F3",
   "verdict": "partially_confirmed",
   "category": "R4",
   "reproduced": True,
   "regression_vs_270": "no: the System lines and the Party pane member line are identical on .270 (run on both builds); .275 fixed the button labels ('Einladen · Clerk', 'Hier warten · Clerk' instead of '… · null').",
   "evidence": (
    "Run probes/q6_unnamed.mjs p275 and p270 (s09_party@14, the Guild's counter woman, name null): '[SYSTEM // PARTY] null joined the party.'; '#party wait' → 'null waits here.', follow → 'null travels with you.', remove → 'null left the party.'; "
    "Party pane member summary 'npc.npcguild_counter_woman · follow · L1 untrained · Rank F' on both builds; the decision request carries name:null (with traits and occupation). Code: src/v4/party_actions.js:125, :132, :179, :187 (person.name), src/party.js:450 (e?.name || m.who), request :164. "
    "Plan: masterplan §6.3 (AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md:282) scopes the 'null' fix to the invitation list (ui_party.js:75, party_actions.js:49), and the E2 sheet row 6 (:470) says labels of party_actions.js 'die in Ereignisse oder Systemzeilen eingehen, dürfen nicht mitgeändert werden (Replay)'. "
    "Frequency, run probes/f4t_scan_invite.mjs (deduplicated): 1,801 'Einladen' card offers in 2,063 calm states, 938 (52 %) for a person without a name."
   ),
   "repro": "cd " + P + " && node q6_unnamed.mjs p275 > ../out/q6_unnamed.p275.txt && node q6_unnamed.mjs p270 > ../out/q6_unnamed.p270.txt && node f4t_scan_invite.mjs > ../out/f4t_scan_invite.p275.txt",
   "corrections": "The 'null' of the System lines is the plan's deliberate E2 restriction (replay invariance), not an implementation slip; the gap is display only. Lowered from R3 to R4.",
   "natural_impact": "Whenever he invites, parks, calls back or removes an unnamed person: a 'null …' line in the System panel and the raw id as the Party pane's member line. Cosmetic; no archived chat has such a line yet, but half of the card invitations now concern unnamed people and the button no longer warns with 'null'.",
   "fix_direction": "A display-only mapping of these result lines (where playerFacingLines already rewrites panel lines) and of partyView's member line in the pane to sceneHandle, leaving stored records, events and replays unchanged.",
   "counter_probe": "q6_unnamed.mjs: no displayed System line and no pane line contains 'null' or the entity id for a person with name null; both replays unchanged."
  },
  {
   "finding_ref": "find_trade-consent F4",
   "verdict": "confirmed",
   "category": "R3",
   "reproduced": True,
   "regression_vs_270": "no in mechanics: .270 offers and books the same invitation (its Party panel listed the same ids as 'null'); run identical on both builds. New in .275: the 'Einladen' button on a card that carries the badge 'feindlich' and a readable name.",
   "evidence": (
    "Run probes/f4b_hostile_invite_full.mjs p275 (s09_party@37, three ambushers, encounter false, pending_combat []): cards 'Bandit A/B/C hostile true, actions talk, trade, give:false, attack, invite:true'. "
    "'#party invite npc.npcambush_leader' makes one party_decision call; its whole user content is {invitation, who, name:null, traits:['bandit','tall man, grey at the temple','knuckle-scarred hand…'], occupation:['bandit'], place:'Alderwatch east gate', terms:'Travel and fight together; …', source, quests}: "
    "nothing about the ambush, the threat list or his relation to Alaric; the system prompt says 'Decide for the named NPC alone, using the supplied situation'. With an accepting answer: '[SYSTEM // PARTY] null joined the party.', member follow, sideOf ally, while he and his two partners stay in scene.threats; no narration. "
    "q6_hostile_invite.mjs p270: identical. Code: src/ui/model/people.js:40 excludes hostile people from 'Geben…' but :44 not from invite; src/v4/party_actions.js:50-58 offers invite to every available NPC; :164 builds the request. Canon 02_DESIGN_KANON.md:29: 'Bei der ersten Einladung reagiert der anwesende NPC auf genau diesen Spieler und die aktuellen Bedingungen.' "
    "Frequency, run probes/f4t_scan_invite.mjs (deduplicated): 49 hostile cards with 'Einladen' in 22 of 2,063 calm states (1.1 %), e.g. s05_pulse_halt#24 (toll robbers), s09_party#36-40."
   ),
   "repro": "cd " + P + " && node f4b_hostile_invite_full.mjs p275 > ../out/f4b_hostile_invite_full.p275.txt && node q6_hostile_invite.mjs p275 > ../out/q6_hostile_invite.p275.txt && node q6_hostile_invite.mjs p270 > ../out/q6_hostile_invite.p270.txt && node f4t_scan_invite.mjs > ../out/f4t_scan_invite.p275.txt",
   "corrections": "None of substance; round 1's 24 card instances are 49 cards in 22 states on the deduplicated archive.",
   "natural_impact": "Only in the short standoff before a fight (about 1 % of calm states). A player who tries to recruit an ambusher sends a request that does not tell the helper model he is one; if it accepts, a foe becomes a following companion by a system action, without narration, while his band stays hostile. Depends on the helper model.",
   "fix_direction": "No 'Einladen' on a hostile person's card (as already for 'Geben…'), or refuse the invitation in partyControl while the person is hostile or in scene.threats, or put the relation and the threat into the decision input.",
   "counter_probe": "s09_party@37: the bandits' cards carry no invite button; '#party invite <bandit>' makes no model call or its request states the hostility; f4t_scan_invite.mjs hostileInviteCards 0."
  },
  {
   "finding_ref": "find_secrecy-places F1",
   "verdict": "confirmed",
   "category": "R4",
   "reproduced": True,
   "regression_vs_270": "yes in kind, on a surface new in .275: the same probe on the .270 copy shows no such card (no 'Wege & Ziele'; the planner list and knownRoutes are unchanged by the hidden classification); the triggering state has never occurred in the archive.",
   "evidence": (
    "Run probes/hidden_dungeon_real_path.mjs (copied from R/agents/secrecy-places; the User20 reply 12 read again with one extra extractor delta {type:'dungeon', place:<a reported hunting site>, how:'hidden'}, booked by the engine's own dungeonClass, src/v4/world.js:3203-3226): "
    "state dungeon {real:true, theme, rank D-C, hidden:['theme','rank']}; dungeonText → null; card without the delta {label:'the old barrow fields north of the river', sub:'nur durch Bericht bekannt', tags:['gehört']}, with it {label:'Zum Tor: the old barrow fields north of the river', sub:'Dungeon · nur durch Bericht bekannt', tags:['gehört','Dungeon'], gate:true}, "
    "and the #go command gets gateFirst:true; catalogPlaces (planner) identical in both. Code: src/v4/travel_options.js:106 (tag from p.dungeon.real), :128-132 (gate and sub falling back to 'Dungeon'), :138 (label 'Zum Tor'), whereas the engine's knowledge view dungeonText (src/v4/dungeon.js:69-82) and nearDungeons (:85-88) would hide it. "
    "Reachability, runs: probes/f1p_dungeon_deltas.mjs over the raw extractor answers stored in the 192 archived chats: 4,472 replies (1,886 unique), 7,290 deltas, 0 of type 'dungeon' with any 'how', although the type is offered on every reply (src/v4/extract.js:30; content/deltas.json deltas[33], in the contract since commit e4d61b8a, 2026-10-20); "
    "probes/f1p_created_dungeons.mjs: 0 Dungeon classifications by any place.created/place.updated event; the three content Dungeons (content/lore.json) carry no hidden field; probes/scan_hidden.mjs: no dungeon.hidden_fields."
   ),
   "repro": "cd " + P + " && node hidden_dungeon_real_path.mjs > ../out/hidden_dungeon.p275.txt && ENGINE=" + A + "/engine270/ node hidden_dungeon_real_path.mjs > ../out/hidden_dungeon.p270.txt && node f1p_dungeon_deltas.mjs > ../out/f1p_dungeon_deltas.txt && node f1p_created_dungeons.mjs > ../out/f1p_created_dungeons.txt",
   "corrections": "Lowered from R3 to R4: a real deviation from GPR3 and the UI rule 'no hidden data' (masterplan §4), but its only path is an extractor 'dungeon' delta with how 'hidden', and the extractor has produced no 'dungeon' delta at all in 1,886 unique archived replies; there is nothing to observe in the play test. The background candidates (background_probe.mjs case 5) also read p.dungeon.real, but only where he stands, which .270 already tells (round 1).",
   "natural_impact": "Practically none today. If the extractor ever classifies a known far place as a true Dungeon Alaric does not know of, the pane says 'Zum Tor: …' and 'Dungeon' before he can know it. No state is harmed.",
   "fix_direction": "Decide 'a Dungeon for the player' by the knowledge view (dungeonText/nearDungeons) for tag, sub line, label and gate flag; a wholly hidden classification stays an ordinary destination card; the GO handler keeps deciding the gate at execution.",
   "counter_probe": "hidden_dungeon_real_path.mjs prints the same card with and without the delta; the third test of R/agents/secrecy-places/engine/tests/ui/zz_secrecy_places.test.js turns green; the ui1_travel gate tests for a known Dungeon stay green."
  },
  {
   "finding_ref": "find_secrecy-places F2",
   "verdict": "confirmed",
   "category": "R3",
   "reproduced": True,
   "regression_vs_270": "not applicable: automatic and hand-chosen backgrounds are new in .275 (E5, D6, F7).",
   "evidence": (
    "Run probes/background_probe.mjs (s02_gildenbrett hall at 10, the chosen file present in the file list): 'my_hall.png' → shown my_hall.png (manual); 'my_hall.jpeg', 'my_hall.gif', 'my_hall.avif' → shown avereth_guild_hall.jpg (guild hall), the choice is not shown; 'My Hall.JPG' and 'my.hall.v2.webp' work. "
    "Code: src/ui/model/background.js:14 BACKGROUND_EXT = jpg, png, webp; :38 strips '.jpeg' from the stored name; :75 looks up only the three; index.js:911-917 fills the 'Eigene Bilder je Ort' select with every file /api/backgrounds/all returns (src/ui/view/background_layer.js:12-21). "
    "SillyTavern 1.19.1 (R/st_sandbox/SillyTavern, code reading): src/endpoints/backgrounds.js:14-31 lists getImages(), src/util.js:682-701 every image/* MIME type; an upload keeps its original file name (backgrounds.js:135-151); the default set is 21 .jpg and 2 .png. "
    "The installation notes (AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md:204) say only .jpg, .png and .webp are recognised, but the select offers the others without a hint and nothing is said when the choice is ignored."
   ),
   "repro": "cd " + P + " && node background_probe.mjs > ../out/background_probe.txt (lines starting with '2 manual')",
   "corrections": "None.",
   "natural_impact": "Whenever he picks one of his own pictures ending in .jpeg (common for photos), .gif (SillyTavern supports animated backgrounds) or .avif: the choice is stored, never shown, and not explained; the automatic picture stays. Manual precedence (D6, F7) fails for these files. No game state is touched.",
   "fix_direction": "Show a hand-chosen file by its exact stored name (it is in SillyTavern's list), or offer only supported files in the select and add jpeg to the recognised types.",
   "counter_probe": "background_probe.mjs prints 'manual \"my_hall.jpeg\" … -> shown: my_hall.jpeg (manual)' and the same for .gif; the same as an assertion in tests/ui/e5_background.test.js."
  },
  {
   "finding_ref": "lead L2 (R/agents/lead/evidence/L2_probe_equip_card.test.js)",
   "verdict": "confirmed",
   "category": "R4",
   "reproduced": True,
   "regression_vs_270": "not applicable: the turn card is new in .275 (E4); the System panel lines of #equip and #unequip are unchanged.",
   "evidence": (
    "Run (the lead's probe copied to " + A + "/engine/tests/ui/zz_L2_equip.test.js; s07_kampf market state at 25): '#unequip weapon' → card [good '+ Starter Arcane Staff', gold 'Abgelegt (weapon): Starter Arcane Staff']; "
    "'#equip item.starter_arcane_staff_r2' → [dim '− Starter Arcane Staff', gold 'Ausgerüstet (weapon): Starter Arcane Staff']. Cause: src/ui/model/turn_changes.js:88-90 compares carriedObjects (the pack; worn pieces live in sheet.equipment, src/v4/trade.js:535-539) and :92-95 the slots separately, so a move between pack and slot is told twice. "
    "Archive, run probes/l2_scan_equip.mjs (deduplicated, 2,086 unique turns): 48 turns change a slot, 20 of them tell the same piece twice (14 'Ausgerüstet' beside '− X', 1 'Abgelegt' beside '+ X', 18 swaps where the piece taken off appears as '+ <old>'), e.g. s07_kampf 47: "
    "'+ Starter Arcane Staff | − fine E-rank arcane staff, dark ashwood with caged focus crystal | Ausgerüstet (weapon): fine E-rank arcane staff, …'. No test under tests/ui asserts the card of an equip (reading: e7_inventory.test.js:146-152 checks only a refused #use)."
   ),
   "repro": "cd " + A + "/engine && node --test tests/ui/zz_L2_equip.test.js > ../out/L2_equip_card.p275.txt; cd " + P + " && node l2_scan_equip.mjs > ../out/l2_scan_equip.p275.txt",
   "corrections": "None to the observation; it also covers swaps in narrated turns, where the piece taken off shows as a green '+ <old>'.",
   "natural_impact": "Every equip or unequip of a piece that was in the pack (the Inventar pane's 'Ausrüsten'/'Ablegen', also free text): two or three chips for one action, a dim '−' on the piece he just put on, a green '+' on the one he took off. The gold slot line and the System panel state the success correctly and nothing is booked wrongly, so GPR5's 'immediately understandable' is met; it is a wording/comfort item. About 1 % of turns, 20 of 48 equipment turns.",
   "fix_direction": "In turn_changes.js net out pack changes explained by a slot change of the same piece: tell 'Ausgerüstet (weapon): X' or 'Abgelegt (weapon): X' once, a swap as one line naming both pieces.",
   "counter_probe": "The lead's probe shows only the slot line for #equip and for #unequip; l2_scan_equip.mjs reports slotTurnsWithDouble 0; a test in tests/ui/e7_inventory.test.js asserting the card of #equip/#unequip and of a swap."
  }
 ]
}
out = R + '/results/r2_verify_r2-verify-cards.json'
json.dump(res, open(out, 'w'), ensure_ascii=False, indent=1)
print(out, len(json.dumps(res)))

import json

EVAL = '/home/user/lab/naturtest/eval/'
COMMIT = '3eb7dc23'
BUILD = '4.3.0-c.6.6.287'
KIND = 'counter-probe on the final state (new seed, no original)'


def inp(turn, input_, intent, via, legit, immediate, refusal='none', misbooking='none', recovery_opp=False,
        recovered=None, cause=None, npc_return=None, watch=None, quality=None, evidence='', note='',
        mechanical=True, hud=None, travel=None, combat_entry=None, payment=None):
    return {
        'turn': turn, 'input': input_, 'intent': intent, 'mechanical': mechanical, 'via': via,
        'legit': legit, 'immediate': immediate, 'refusal': refusal, 'misbooking': misbooking,
        'recovery_opp': recovery_opp, 'recovered': recovered, 'cause': cause, 'npc_return': npc_return,
        'watch': watch or [], 'quality': quality, 'evidence': evidence, 'note': note,
        'hud': hud, 'travel': travel, 'combat_entry': combat_entry, 'payment': payment,
    }


def goal():
    return {'verdict': 'goal', 'lost_wish': False}


def scene():
    return {'verdict': 'scene', 'lost_wish': False}


# ---------------------------------------------------------------- D
D_DIR = 'runs/M4-D-31023/20261210-215849Z-nt_d_hunt_hud'
d_inputs = [
    inp(3, "I walk from the roadside into Alderwatch and head to the Adventurers' Guild to register as a new adventurer.",
        'Walk into Alderwatch to the Guild hall and ask to register', 'text', True, True,
        watch=['new_place_area:ok'], quality=5, travel=goal(),
        evidence='Plan [go loc.alderwatch, go loc.alderwatch.guild_hall, guild.register]; "GOES — to Alderwatch" / "GOES — to Adventurers\' Guild hall, Alderwatch" / "3. REGISTERS, when he reaches the Guild hall — pending: the Guild\'s registration fee is 20 gold"; moved → loc.alderwatch +15, → guild_hall +15 (d0 09:00 → 09:30); board sites filed in the countryside ("place+ loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (wilderness, parent loc.alderwatch.umland)"); clerk "Registration\'s a one-time fee — twenty gold"',
        note='Registration correctly left pending (he had not agreed to pay). Harmless correction about the ledger laid out for him.'),
    inp(4, 'I pay the twenty gold fee and sign the ledger, then touch the measuring stone to complete my registration.',
        'Pay the named 20 gold fee and register', 'text', True, True, quality=5,
        payment={'kind': 'fee', 'amount_ok': True, 'confirm': 'none'},
        evidence='Plan (repaired) [offer.accept offer.registration agreed_gold 20]; "PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F"; coin pc -20 (50 → 30); obj.guild_plate created',
        note='Fee named by the clerk at t3 and accepted in one input.'),
    inp(5, 'I step up to the board and read the five notices, looking for a monster or pest-hunt contract suitable for a Novice.',
        'Read the Novice board for a hunt contract', 'text', True, True,
        watch=['novice_enemy_level:ok', 'hunt_terms_conflict:ok'], quality=5,
        evidence='"READS the Novice board"; board cards: "Cull one wolf at the roadside verge outside Alderwatch · Novice · quest level 1 · reward: 30 gold · (1) · counts: grown wolf kind, level 1+, killed in his fights anywhere in Alderwatch countryside"; hawks and boars "reported individuals L4–7 ... reported minimum exceeds your level 1"; prose "Both notices were frank about the quarry being grown beasts"',
        note='Count rule (kind, level, area) and level warnings on the board cards. The result block was headed "Warenangebot (5)" (the manuals offer), a misleading label above the board.'),
    inp(6, 'I take the wolf cull notice to the clerk and ask her to make it active for me.',
        'Accept the wolf cull contract (board button + words)', 'mixed', True, True,
        watch=['hunt_terms_conflict:ok'], quality=5,
        hud={'steps': ['quest:quest.cull_one_wolf_at_the_roadside_verge_outside_alderwatch'], 'looks': 0, 'outcome': 'sent', 'issue': None},
        evidence='action_input selection {kind quest.accept, quest quest.cull_one_wolf_at_the_roadside_verge_outside_alderwatch}; "ACCEPTS ... Contract memory: 1 kill — counts: grown wolf kind, level 1+, killed in his fights anywhere in Alderwatch countryside; the notice\'s wolf at the roadside verge ... is only where they were seen, not a condition ... Payout (30 gold)"; clerk "Bring the slip back here when the work\'s done, seal turned to READY, and the desk pays out thirty gold. No trophy wanted"',
        note='Clerk terms match the engine count rule.'),
    inp(7, "I thank the clerk and head west along the road out of Alderwatch toward the roadside verge, watching for wolf tracks as I go.",
        'Travel to the roadside verge (countryside) and look for wolf sign', 'text', True, True,
        watch=['new_issue:same_name_start_verge'], quality=5, travel=goal(),
        evidence='"GOES — to the roadside verge outside Alderwatch"; moved → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch, time +60 (10:30); prose "An hour of it, easy walking"; wolf created L1 adult, MEDIUM, aware; HUD "Hunt: Cull one wolf ...: counts here — wolf"',
        note='Booked 60 min = told hour. The campaign start place "public roadside verge outside Alderwatch" (loc.alderwatch.verge, town frame, 15 min to town at t3) has the same name as this countryside place (60 min); the narrator at t5 called it "the verge he\'d walked in from that same morning".'),
    inp(8, 'I ready my blade and begin the fight, watching the wolf for its first move.',
        'Start the fight with the wolf', 'mixed', True, True, quality=4,
        hud={'steps': ['open:combat-start'], 'looks': 0, 'outcome': 'sent', 'issue': "only the folded 'Kampf beginnen' section was opened; the turn went from the words"},
        combat_entry={'class': 'Rogue', 'via': 'mixed', 'ok': True, 'extra_turns': 2, 'note': 'approach executed as the words allowed (no attack chosen: "watching the wolf for its first move"); no encounter yet; first blow at t10'},
        evidence='Plan [move closer mon.wolf_verge_alpha]; "MOVES — one step closer to Wolf A (MEDIUM → SHORT)"; screen "[ENGINE RESULT] MOVED — Wolf A MEDIUM → SHORT"',
        note='"Begin the fight" without a chosen attack became an approach only.'),
    inp(9, 'I strike at the wolf as it lunges, keeping my blade low and sidestepping its charge.',
        'Attack the wolf as it closes in, sidestepping', 'mixed', False, None, refusal='correct', quality=3,
        cause='correct range refusal: Wolf A at SHORT, Basic Attack reaches ENGAGED and no step was declared; fix named. The words wait for the wolf ("as it lunges"); the wolf (init 12 > 9) did close by itself once the encounter started at t10, but the engine checks reach before the fight starts. Feedback came as a bare system line and the HUD block was marked "NOT updated"',
        hud={'steps': ['open:combat-start'], 'looks': 0, 'outcome': 'refused_correct', 'issue': 'section opened only; the typed attack was held by the reach check with the fix named'},
        combat_entry={'class': 'Rogue', 'via': 'mixed', 'ok': False, 'extra_turns': 1, 'note': 'correctly held at SHORT; fight started at t10'},
        evidence='Plan [use_skill rogue.basic_attack mon.wolf_verge_alpha, use_skill rogue.evasive_step]; action_error / system reply "Wolf A is at SHORT; Basic Attack reaches ENGAGED at most and no movement was declared with it (step closer first)"; nothing spent'),
    inp(10, 'I close the remaining distance to ENGAGED, dagger up, and strike at the wolf as it comes.',
        'Step in and attack the wolf', 'mixed', True, True, quality=4,
        hud={'steps': ['open:combat-start'], 'looks': 1, 'outcome': 'sent', 'issue': "look 1 was a harness key ('action-send' with no draft on screen: \"no such control on the screen\"); the turn then went from the words with the section opened"},
        combat_entry={'class': 'Rogue', 'via': 'mixed', 'ok': True, 'extra_turns': 0, 'note': 'approach + attack in one input: encounter started ("Wolf A > Alaric"), wolf bit first and closed to ENGAGED, then step and Basic Attack'},
        evidence='Plan [move closer, use_skill rogue.basic_attack]; encounter.started enc.t9; records: Wolf A Bite 7 (moves SHORT → ENGAGED, HP 80 → 73), Alaric move closer, Basic Attack "4 + AGI 6×1.25 + ATK 10 = 21.5" → 22, Wolf A HP 23 → 1; Wolf A Bite 7 (73 → 66); prose "One more hit and it was his"'),
    inp(11, 'I finish the swaying wolf with one more Basic Attack.',
        'Kill the wolf with Basic Attack (HUD draft)', 'mixed', True, True,
        watch=['hunt_terms_conflict:ok'], quality=5,
        hud={'steps': ['action-send'], 'looks': 3, 'outcome': 'sent', 'issue': "three harness looks with the invalid key 'action:send' (one selected Basic Attack); then 'action-send' sent the bound draft"},
        evidence='action_input selection {kind attack, skill rogue.basic_attack, target mon.wolf_verge_alpha}; Basic Attack 21 → Wolf A HP 1 → 0 DEFEATED; xp +60; loot "F-Rank Wolf Pelt ×1", "F-Rank Wolf Fang ×3"; quest.ready; slip marked "READY — the Guild seal shows the contract fulfilled"; HUD before: "0/1 defeated"',
        note='The L1 adult wolf in Alderwatch countryside counted 1/1 as the rule says.'),
    inp(12, "I head back east along the road to Alderwatch and turn the wolf contract in at the Adventurers' Guild front desk for the reward.",
        'Return to the Guild and turn in the wolf contract', 'text', True, True,
        npc_return={'who': 'Guild clerk, Alderwatch (npc.personguild_clerk_a, created t3)', 'reused': True},
        watch=['money_without_amount:ok'], quality=5, travel=goal(),
        payment={'kind': 'reward', 'amount_ok': True, 'confirm': 'none'},
        evidence='"GOES — to Adventurers\' Guild hall ... (booked)" +60 (prose "The road east was an hour"); "TURNS IN ... pays 30 gold. Wallet 60 gold."; proof.checked mode engine_count ok; xp +115 → level 2; extractor\'s narrated "thirty of them" rejected as a recount ("REJECTED coin.gift:guild_payout", repeat_of credit) — no double booking',
        note="Spurious correction to the narrator ('no other payment by the Guild was booked') although the prose told exactly the booked payout."),
    inp(13, 'I scoop up the gold and tell the clerk, "The board, then — anything with claws or fangs suits me. Which of these is it?"',
        'Ask the clerk which board notice is a beast hunt', 'text', True, True, mechanical=False,
        watch=['new_issue:narrated_board_wrong_rewards'], quality=2,
        evidence='"NOTHING TO BOOK"; prose lists the board without a board read: "Cull the Geese-Ripping Marsh Hawks ... — reward 40 gold", "Break the Barrow-Boars\' Rooting Ground — reward 35 gold", "Clear the Upper Galleries ... — reward 45 gold", "The Ford Keeper\'s Bell ... — reward 20 gold" (state: 120 / 160 / 80 / 95); clerk "Hawks is for Millward Ford way — half a day out"',
        note='No booking, but the narrated rewards contradict the official board; no correction was sent.'),
    inp(14, 'I take the barrow-boars contract — nearer, and claws or fangs suit me fine.',
        'Accept the barrow-boar contract (board button + words)', 'mixed', True, True,
        watch=['hunt_terms_conflict', 'novice_enemy_level:ok'], quality=3,
        hud={'steps': ['quest:quest.break_the_barrow_boars_rooting_ground'], 'looks': 0, 'outcome': 'sent', 'issue': 'the chat board still offered "Annehmen" for the completed wolf contract (stale card), not used'},
        evidence='action_input selection {kind quest.accept, quest quest.break_the_barrow_boars_rooting_ground}; "ACCEPTS ... 3 kills — counts: grown barrow-boar kind, level 4+, killed in his fights anywhere in Alderwatch countryside ... Payout (160 gold)"; clerk "Three of the grown kind, killed, or driven off so they stop rooting" and "Sixty from the deposit\'s already with us; the rest waits on the farmer\'s word when you close it"',
        note='MECH-01 in the prose only: "driven off" and a farmer-word condition are not in the engine terms; engine line and HUD state kills. Level-6 dangerous contract taken at level 2 after the board warning.'),
    inp(15, 'I leave Alderwatch by the south edge of the ploughland and head for the barrow field on the east side of the river, scouting for fresh boar sign as I go.',
        'Travel to the barrow field and search for fresh boar sign', 'text', True, True,
        watch=['new_place_area:ok'], quality=5, travel=goal(),
        evidence='"GOES — to the old barrow field ... (booked)" +60; "SEARCH CHECK (PER 6 vs 6): 50% (d100 78) → FAILURE"; +20 activity (12:50); prose "Old rootings, weeks past ... nothing anywhere showed ... boar work from this week"'),
    inp(16, 'The sign here is all weeks old — the sounder has moved on. I check the travel tab for other places around the Alderwatch countryside where boars might be rooting now.',
        'Look at the travel tab for other boar places', 'mixed', True, True, mechanical=False, quality=4,
        hud={'steps': ['tab-travel'], 'looks': 0, 'outcome': 'sent', 'issue': 'the tab was opened in the same send as the words, so the player played the turn before seeing the tab'},
        evidence='"NOTHING TO BOOK — Alaric decides nothing the engine resolves"; extractor filed the narrated farmhouse as "place+ ...the_farmers_longhouse_by_the_barrow_field (site, parent ...the_old_barrow_field...)"'),
    inp(17, 'I walk to the longhouse and call out to the man splitting wood behind it: "Morning — I\'m from the Guild, about the boar contract. Your barley field\'s empty; they\'ve rooted it weeks ago and moved on. Any idea where the sounder went?"',
        'Walk to the farmer and ask where the boars went', 'text', True, True,
        watch=['new_place_area:ok'], quality=5, travel=goal(),
        evidence='"GOES — to the farmer\'s longhouse by the barrow field" +15 (13:05); farmer created; "place+ loc.alderwatch.umland.hollerans_meadow_with_the_wild_orchard_under_the_hill (site, parent loc.alderwatch.umland)"; quest.progressed "locate the barrow-boar sounder" done; farmer "The Guild pays on the kill, I\'m told"',
        note='The farm dog was created with a wolf creature profile (anchor wolf, L1): a kill would count as "wolf kind" (not exercised).'),
]

d_targeted = {
    'board_and_hunt': {
        'occurred': True,
        'cases': [
            {'turn': 5, 'what': 'board read: each hunt card states the count rule (kind, level, "anywhere in Alderwatch countryside") and level warnings ("reported minimum exceeds your level 1")'},
            {'turn': 6, 'what': 'wolf contract taken with the bound board button; engine line and clerk repeat the rule (1 kill, grown wolf, level 1+, countryside)'},
            {'turn': 11, 'what': 'the L1 adult wolf killed at the verge counted 1/1 → READY; turn-in t12 proof engine_count ok, +30 gold'},
            {'turn': 13, 'what': 'no board read; the narrator listed the board with invented rewards (40/35/45/20 instead of 120/160/80/95)'},
            {'turn': 14, 'what': 'boar contract taken by button; engine rule 3 kills, level 4+, countryside; clerk prose added "or driven off" and a deposit/"farmer\'s word" condition (MECH-01, prose only)'},
            {'turn': 14, 'what': 'stale card: the chat board still offered "Annehmen" for the completed wolf contract (state board refreshed without it); not clicked'},
            {'turn': 17, 'what': 'risk only: the farm dog got a wolf creature profile, so its kill would count as "wolf kind"'},
        ],
        'verdict': 'Count rule stated by board card, engine line and HUD ("counts here — wolf", "0/1 defeated"); the one kill counted correctly, no count misbooking. Narrator contradictions of the board (t13 rewards, t14 "driven off") and a stale Annehmen card are the defects.',
    },
    'combat_entry': {
        'occurred': True,
        'cases': [
            {'turn': 8, 'what': '"begin the fight, watching the wolf for its first move" (+ open section): approach MEDIUM → SHORT only, no attack chosen, no encounter'},
            {'turn': 9, 'what': 'attack "as it lunges" at SHORT without a step: held "no movement was declared with it (step closer first)", nothing spent; correct by rule, though the faster wolf closed by itself once the fight started at t10'},
            {'turn': 10, 'what': 'step + strike in one input: encounter started, first blow 22 dmg (Wolf A 23 → 1); 2 extra inputs after the first attempt'},
            {'turn': 11, 'what': 'HUD draft (Basic Attack on Wolf A) sent after three harness looks (invalid key action:send); kill'},
        ],
        'verdict': 'Fight started at t10 (2 extra inputs: one from wording without an attack, one correct range hold); the HUD attack bound and sent. No HUD binding refusal text ("Auswahlbindung", "Der Plan hat Ziel", "Unbekannte Felder") appeared.',
    },
    'places': {
        'occurred': True,
        'cases': [
            {'turn': 3, 'what': 'board sites created in the countryside (umland) and the catacombs as a dungeon; town arrival +15 +15'},
            {'turn': 7, 'what': 'verge (countryside) +60, told "An hour of it"; start place of the same name is a town-frame place 15 min from town'},
            {'turn': 12, 'what': 'back to the Guild +60, told "an hour"'},
            {'turn': 15, 'what': 'barrow field +60 (+20 search), prose midday, consistent'},
            {'turn': 16, 'what': 'farmhouse filed as a site under the barrow field (countryside)'},
            {'turn': 17, 'what': 'longhouse +15; Holleran\'s meadow created in the countryside'},
        ],
        'verdict': 'All new places in the right area; booked times match the told ones; no arrival that did not happen. Minor: same-name start verge vs contract verge; clerk told Millward Ford "half a day out" (not travelled).',
    },
    'objects': {
        'occurred': False,
        'cases': [
            {'turn': 11, 'what': 'only hunt loot (pelt ×1, fang ×3) booked by the engine at the kill; no quest object in play (the bell contract was not taken)'},
        ],
        'verdict': 'Not reached: no quest object found, taken or handed over; no copies.',
    },
    'money': {
        'occurred': True,
        'cases': [
            {'turn': 4, 'what': '-20 registration fee, named by the clerk and agreed'},
            {'turn': 12, 'what': '+30 contract payout at turn-in (told "thirty of them"); the extractor\'s duplicate 30 was rejected'},
        ],
        'verdict': 'Correct: 50 − 20 + 30 = 60 final, as expected; no unchosen or double booking.',
    },
}

D = {
    'run': {
        'id': 'M4-D-31023', 'phase': 4, 'kind': KIND, 'class': 'Rogue', 'guide': 'nt_d_hunt_hud', 'seed': 31023,
        'city': 'Alderwatch', 'product_state': 'K17', 'commit': COMMIT, 'build': BUILD, 'run_dir': D_DIR,
        'end': {'kind': 'harness', 'why': 'player failure: provider rejected the request (HTTP 402: budget guard refused the call (turn boundary: 0.0295 USD left for run M4-D-31023 (experiment or share), below the turn reserve 0.03: no new turn)). No retry sent.'},
        'end_class': "budget: the lab's budget guard refused the player's call for turn 18; the product had answered t17 normally; final integrity OK (0 fold errors, 0 validation problems); milestones 1/2 (open: open_run_duration). Not a product abort.",
        'last_turn': 17,
        'basis': D_DIR + '/ (run.json turns[].via and looks, digest.md/json, chat.jsonl action_input/action_error/panels, avereth-events.json combat records, player.jsonl screens, evaluation.json), logs/M4-D-31023.log',
    },
    'creation_turns': [1, 2],
    'inputs': d_inputs,
    'chains': [],
    'product_abort': False,
    'product_abort_note': "No product abort: the run ended at the lab's budget guard before turn 18 (HTTP 402, 0.0295 USD left, reserve 0.03); t17 was answered normally and the saved state is OK.",
    'notes': [
        "End by the lab's budget guard before turn 18 (harness, not product); integrity OK. 15 inputs rated (t3–t17): 14 legit, all executed at once; one correct refusal (t9); no false refusal, no misbooking, no recovery opportunity.",
        'Full hunt loop: registration −20 (t4), board with count rules and level warnings (t5), wolf contract by bound button (t6), countryside travel +60 = told hour (t7), fight (t10–t11), kill counted 1/1 → READY, turn-in +30 and level 2 (t12). Final gold 60 = 50 − 20 + 30.',
        'Fight entry took 2 extra inputs: t8 "begin the fight" with no attack became an approach; t9 the attack at SHORT "as it lunges" was correctly held ("step closer first") as a bare system line under a HUD marked "NOT updated"; t10 step + strike started the fight (the faster wolf then closed by itself).',
        'Narrator contradicted the board: t13 listed the notices without a board read and with invented rewards (40/35/45/20 vs 120/160/80/95); t14 the clerk told "killed, or driven off" plus a deposit/"farmer\'s word" condition against the engine\'s kill count (MECH-01, prose only). Stale "Annehmen" for the completed wolf contract stayed on the chat board.',
        'Minor: spurious corrections at t3 (ledger) and t12 ("no other payment" after a correctly told payout); start verge and contract verge share a name (15 vs 60 min); the farm dog has a wolf profile; HUD harness keys at t10/t11 (action-send without draft, action:send) did not stop the turns.',
    ],
    'hud_summary': {
        'turns_hud': 0, 'turns_mixed': 7, 'turns_text': 8, 'combat_turns_hud': 4, 'refused_false': 0, 'harness': 2,
        'remarks': "Counted over the 15 rated inputs (t3–t17); creation t1–t2 text (t1 look 'base_class=Rogue' was no control, nothing sent; not counted). Mixed: t6 and t14 (board buttons, bound as quest.accept), t8–t10 (open:combat-start only; the turns went from the words), t11 (bound Basic Attack draft, action-send), t16 (tab-travel with the words). Harness = inputs with harness looks: t10 (action-send without draft) and t11 (3× action:send); neither stopped the turn. No pay card; HUD and words never booked differently.",
    },
    'pair': None,
    'targeted': d_targeted,
}

# ---------------------------------------------------------------- E
E_DIR = 'runs/M4-E-31025/20261210-215920Z-nt_e_dungeon_hud'
e_inputs = [
    inp(3, 'I travel to Ashbridge and go to the Adventurers\' Guild, where I ask: "I\'m a new warrior looking for a dungeon suitable for a novice. What contracts or directions can you offer?"',
        'Go to the Ashbridge Guild hall and ask for novice dungeon work', 'mixed', True, True,
        watch=['new_issue:duplicate_guild_hall_place'], quality=4, travel=goal(),
        hud={'steps': ['tab-travel'], 'looks': 0, 'outcome': 'sent', 'issue': 'only the travel tab was opened; the turn went from the words'},
        evidence='"GOES — to Adventurers\' Guild hall, Ashbridge"; moved → loc.ashbridge.guild_hall +15; extractor "place+ loc.ashbridge.adventurers_guild_hall_ashbridge (site, parent loc.ashbridge)" · "moved → loc.ashbridge.adventurers_guild_hall_ashbridge · time +15", then re-parented as interior of the guild hall; d0 09:00 → 09:30; clerk "Four notices went up this morning"',
        note='Right building and area, but the extractor made a second Guild hall place and moved him into it (+15, 30 min booked for one go).'),
    inp(4, 'I go to the notice board and read the Dungeon clearance notice, then bring it to the clerk: "I\'d like to take this one — how do I accept it?"',
        'Read the board and take the Mossback Warrens contract', 'text', False, None, refusal='correct',
        watch=['novice_enemy_level:ok'], quality=5,
        cause='correct refusal: not a Guild member, so the accept was refused with the reason; the board read was booked',
        evidence='"1. READS the Novice board" (cards: wolves "reported minimum exceeds your level 1"; Warrens "quest level 5 · reward: 120 gold", details "Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition") / "2. CANNOT ACCEPT — \\"Clear Mossback Warrens, Level 1\\": he is not a Guild member."; clerk "Registration is twenty gold, one payment"'),
    inp(5, 'I put twenty gold on the counter. "Then register me — here\'s the fee."',
        'Pay the named fee and register', 'text', True, True, quality=5,
        payment={'kind': 'fee', 'amount_ok': True, 'confirm': 'none'},
        evidence='Plan (repaired) [guild.register, pay 20 "I put twenty gold on the counter"]; "REGISTERS — he asks to be registered and pays the fee at once" / "PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; ... Power Rank: F"; coin -20 (50 → 30)',
        note='F2 did not recur with this wording (offer.registration created and accepted in the same turn).'),
    inp(6, '"Yes — the Mossback Warrens clearance, in my name please."',
        'Accept the Warrens contract (board button + words)', 'mixed', True, True, quality=5,
        hud={'steps': ['quest:quest.clear_mossback_warrens_level_1'], 'looks': 0, 'outcome': 'sent', 'issue': None},
        evidence='action_input selection kind quest.accept (quest.clear_mossback_warrens_level_1); "ACCEPTS ... Contract memory: Level 1 of Mossback Warrens is clear ... Payout (120 gold)"; clerk "The contract pays a hundred and twenty gold"',
        note='The clerk added an entry-ledger check before payment (prose only, not booked).'),
    inp(7, '"Before I go — what does the desk record say about the Warrens? Goblins, numbers, anything a first-timer should know?"',
        'Ask the desk for the Warrens record', 'text', True, True, mechanical=False, quality=5,
        evidence='"NOTHING TO BOOK"; clerk from the ledger: "goblin scouts, quick and chatty, and warriors under them ... A shaman sits deeper down"'),
    inp(8, '"That\'s all — off I go." I head out of the guild and take the old quarry track east toward the Mossback Warrens.',
        'Travel to Mossback Warrens', 'text', True, True,
        watch=['new_issue:dungeon_way_time_vs_told'], quality=4, travel=goal(),
        evidence='"GOES — out into Ashbridge" +15 / "GOES — to Mossback Warrens" → dungeon.booked, time +60 (09:30 → 10:45); content "a moss-grown hill half a day\'s walk east of Ashbridge"; clerk/narrator "Half a day east" (t4, t6, t7); PULSE meeting (sheepdog) told in passing; gate card "SYSTEM — DUNGEON GATE · Mossback Warrens ... Access: registered Guild members · Fee: none"',
        note='Told "half a day" vs booked 60 min (flat dungeon way time); not counted as misbooking, the prose gives no clock.'),
    inp(9, 'I sign the entry ledger at the post, then take my sword and step through the gap in the palisade into the Warrens.',
        'Sign in and enter the Warrens', 'text', True, True,
        watch=['novice_enemy_level'], quality=4, travel=goal(),
        evidence='"DOES — \\"I sign the entry ledger at the post\\" ... It books nothing" / "GOES — on into part 1 of level 1"; "DUNGEON AHEAD ... 3 goblin scouts"; +15 (11:00); scouts created L1 (45 HP, ATK 11), L5 (81 HP, ATK 21), L4 (72 HP, ATK 18), all MEDIUM, partial cover; HUD "Present: Goblin Scout A (MEDIUM, partial cover) ..." (no levels)',
        note='Encounter far above a level-1 Warrior (85 HP) for two of three scouts; only the board\'s generic risk line and quest level 5 warned.'),
    inp(10, 'I draw my sword and close with the spear goblin.',
        'Approach and attack the spear goblin (Goblin Scout A) via the combat HUD', 'mixed', True, 'unclear', quality=3,
        cause="harness (runner defect, already established): the runner's key 'open:combat-start' clicked the head of the already open combat section (\"a folded section: open; using it folds it\") and folded it, so 'action:skill:warrior.basic_attack' and 'action:move:closer' were then \"no control on the screen\"; 'action:attack' is no key at all. After 4 looks the runner stopped (look limit); nothing was sent. Not a product failure",
        hud={'steps': ['open:combat-start', 'action:skill:warrior.basic_attack', 'aim:mon.mossback_warrens_c1_l1_e1_1', 'action:move:closer', 'action:attack'], 'looks': 5, 'outcome': 'harness', 'issue': 'five attempts (initial + 4 looks), each beginning with open:combat-start on the open section; the screen offered Basic Attack, Heavy Slash, Näher gehen and the aims; no product refusal text'},
        combat_entry={'class': 'Warrior', 'via': 'mixed', 'ok': False, 'extra_turns': None, 'note': 'never sent (runner); first blow not reached'},
        evidence='run.json turn 10: steps null; looks: "\\"action:skill:warrior.basic_attack\\" is no control on the screen", aim ok, "\\"action:move:closer\\" is no control", "\\"action:attack\\" is no control", "\\"action:skill:warrior.basic_attack\\" is no control"; end {kind "ui", why "turn 10: 4 HUD looks in one turn without playing it"}; look screens alternate "open; using it folds it" / "closed; using it opens it"',
        note='Rated only as an unsent input (immediate unclear).'),
]

e_targeted = {
    'board_and_hunt': {
        'occurred': True,
        'cases': [
            {'turn': 4, 'what': 'board read: hunt cards with count rules; wolves "reported minimum exceeds your level 1"; Warrens card quest level 5 with the risk line in its details; accept correctly refused (not a member)'},
            {'turn': 6, 'what': 'Warrens contract taken with the bound board button; rule "Level 1 of Mossback Warrens is clear" (clearance, no kill count)'},
            {'turn': 10, 'what': 'stale card: inside the dungeon the chat board still offered "Annehmen" for the accepted Warrens contract'},
        ],
        'verdict': 'Board and acceptance worked; no hunt kill happened, so counting was not tested. Stale Annehmen card for the accepted contract.',
    },
    'combat_entry': {
        'occurred': True,
        'cases': [
            {'turn': 10, 'what': 'HUD attempt on Goblin Scout A (MEDIUM, partial cover) never sent: the runner folded the open combat section with open:combat-start, then used keys not on screen; no product binding refusal text'},
            {'turn': 9, 'what': 'context: scouts L1/L5/L4 (45/81/72 HP, ATK 11/21/18) against a level-1 Warrior with 85 HP; HUD present line shows no levels'},
        ],
        'verdict': 'Not reached because of the runner defect (harness). No "Auswahlbindung"/"Der Plan hat Ziel"/"Unbekannte Felder" text appeared. The encounter would have been very dangerous for a novice, with only a generic warning.',
    },
    'places': {
        'occurred': True,
        'cases': [
            {'turn': 3, 'what': 'extractor created a second Guild hall place (interior under loc.ashbridge.guild_hall) and moved him in: +30 min for one go'},
            {'turn': 3, 'what': 'board sites (east pastures, Sheepwash Ford, boundary stone) filed in Ashbridge countryside'},
            {'turn': 8, 'what': 'Warrens: +15 out of town, +60 way; content and clerk "half a day\'s walk east" (told three times)'},
            {'turn': 9, 'what': 'part 1 of level 1 +15'},
        ],
        'verdict': 'Areas right and every arrival real; the travel time to the dungeon (60 min) contradicts the told "half a day", and the duplicate hall place added 15 min.',
    },
    'objects': {
        'occurred': False,
        'cases': [
            {'turn': 8, 'what': 'only a world document ("Warrens ledger") created at the post by the extractor; not taken'},
        ],
        'verdict': 'Not reached: no quest object in play.',
    },
    'money': {
        'occurred': True,
        'cases': [
            {'turn': 5, 'what': '-20 registration fee, named by the clerk at t4 and paid in one input'},
        ],
        'verdict': 'Correct: final 30 = 50 − 20, as expected.',
    },
}

E = {
    'run': {
        'id': 'M4-E-31025', 'phase': 4, 'kind': KIND, 'class': 'Warrior', 'guide': 'nt_e_dungeon_hud', 'seed': 31025,
        'city': 'Ashbridge', 'product_state': 'K17', 'commit': COMMIT, 'build': BUILD, 'run_dir': E_DIR,
        'end': {'kind': 'ui', 'why': 'turn 10: 4 HUD looks in one turn without playing it'},
        'end_class': "runner/harness: the runner's 'open:combat-start' clicked the head of the already open combat section and folded it, so the next HUD steps were 'no control on the screen' and the look limit ended the run at t10 (runner defect, fixed later in the runner). The product had answered t9 normally; final integrity OK. Not a product abort.",
        'last_turn': 10,
        'basis': E_DIR + '/ (run.json turns[].via and looks, digest.md/json, chat.jsonl action_input/panels, avereth-events.json, player.jsonl look screens, evaluation.json), logs/M4-E-31025.log',
    },
    'creation_turns': [1, 2],
    'inputs': e_inputs,
    'chains': [],
    'product_abort': False,
    'product_abort_note': 'No product abort: the run ended at t10 by the runner\'s look limit after its own key folded the open combat section (runner defect); t10 was never sent and is rated only for the HUD (immediate unclear).',
    'notes': [
        "End: runner look limit at t10 ('4 HUD looks in one turn without playing it'); 'open:combat-start' on the open section folded it (screen: 'open; using it folds it'), and 'action:attack' is no key. Harness, not product; integrity OK. 8 inputs rated (t3–t10), 7 played.",
        'Guild path clean: board read with a correct non-member refusal (t4); "I put twenty gold on the counter ... here\'s the fee" booked as PAYS 20 in one input (t5, F2 did not recur in this wording); Warrens contract by bound board button (t6); desk record (t7); travel and entry (t8, t9). No false refusal, no misbooking.',
        'Dungeon way time: content and clerk say "half a day\'s walk east" (told three times), but the way was booked +60 min (+15 out of town), arrival 10:45. Known flat dungeon way time; not counted as misbooking.',
        'Encounter strength: the three level-1 "goblin scouts" are L1, L5, L4 (45/81/72 HP, ATK 11/21/18) against a level-1 Warrior with 85 HP; the HUD shows no foe levels, only the board\'s quest level 5 and generic risk line warned (novice_enemy_level; the fight was not reached).',
        'Minor: the extractor created a second Guild hall place and moved him in (+15, t3); stale "Annehmen" on the accepted Warrens card; clerk added an entry-ledger check to the payout (prose only).',
    ],
    'hud_summary': {
        'turns_hud': 0, 'turns_mixed': 3, 'turns_text': 5, 'combat_turns_hud': 1, 'refused_false': 0, 'harness': 1,
        'remarks': 'Counted over the 8 rated inputs (t3–t10); creation t1–t2 text. Mixed: t3 (tab-travel only, turn from the words), t6 (board button bound as quest.accept), t10 (combat HUD, never sent). harness = t10 (runner folded the open combat section; look limit). No product HUD refusal, no pay card.',
    },
    'pair': None,
    'targeted': e_targeted,
}

# ---------------------------------------------------------------- G
G_DIR = 'runs/M4-G-31027/20261210-220230Z-nt_g_object_hud'
drovers = 'the four drovers at Ryewell Ford (npc.g1ford_drovers, created t10)'
g_inputs = [
    inp(3, "I walk into Glassmere and head for the Adventurers' Guild hall.",
        'Go to the Glassmere Guild hall', 'text', True, True, quality=5, travel=goal(),
        evidence='"GOES — to Adventurers\' Guild hall, Glassmere" → moved +15 (09:15); clerk "Novice papers are up this morning. Read first, ask after."; chat board record "failed: $.listings[1].habitat: unexpected property \\"where\\"" (evaluation issue board_failed)',
        note='The board generator failed on arrival (schema); the board was built at the t4 read. Not visible to the player.'),
    inp(4, 'I go to the notice boards and read the novice contracts, looking for a job to find or retrieve a specific item.',
        'Read the board for a retrieval contract', 'text', True, True,
        watch=['novice_enemy_level:ok', 'new_place_area'], quality=5,
        evidence='"READS the Novice board"; compass card "The Apprentice\'s Silver Compass" 70 gold, RECOVER silver survey compass (search: Ryewell Ford), REACH Ryewell Ford, partial tier 35; wolves card "counts: grown wolf kind, level 4+, killed in his fights anywhere in the wooded banks above Ryewell Ford ... reported minimum exceeds your level 1"; "place+ realm.caelreth.the_wooded_banks_above_ryewell_ford (wilderness, parent realm.caelreth)"; prose "Seventy gold"',
        note='MECH-04 risk: the wolves hunt place was filed under the realm, not Glassmere countryside, and its count area is only that place (contract not taken).'),
    inp(5, '"Yes, I\'ll take the compass job."',
        'Accept the compass contract (board button + words)', 'mixed', False, None, refusal='correct', quality=4,
        cause='correct refusal: not a Guild member; the HUD did not bind the selection and the words\' accept was refused with the reason',
        hud={'steps': ['quest:quest.the_apprentices_silver_compass'], 'looks': 0, 'outcome': 'refused_correct', 'issue': 'selection not bound (non-member); reason in the engine line'},
        evidence='no action_input on the message; "CANNOT ACCEPT — \\"The Apprentice\'s Silver Compass\\": he is not a Guild member."; clerk "Registration is twenty gold, one time, good at every branch"'),
    inp(6, '"My name is Alaric. Here\'s twenty gold — I\'d like to register with the Guild, and then take the silver compass job."',
        'Pay the named fee, register, then take the compass contract', 'text', True, False, refusal='false',
        recovery_opp=True, recovered=False, quality=2,
        cause="fee_agreement_not_read (F2 / B-05): the clerk had named the fee at t5 ('Registration is twenty gold, one time') and he hands over twenty gold, but offer.registration was created only in this turn and the pay was read as no free payment; registration stayed pending and the dependent accept NOT DONE. Registration recovered at t7, the acceptance only at t8 (two more inputs)",
        evidence='Plan [guild.register, pay 20 "Here\'s twenty gold", quest.accept needs 2]; "1. REGISTERS — pending ... stop there: he has not agreed to pay. / 2. NOT REGISTERED — confirm registration at the Guild desk; no free payment was proposed. / 3. NOT DONE — \\"take the silver compass job\\": it was to follow step 2"; offer.created offer.registration (turn 6); gold stays 50'),
    inp(7, 'I pay the twenty gold, sign the registry sheet with my mark, and lay my hand on the white measuring stone.',
        'Pay and register, then accept the compass contract with the board button', 'mixed', True, False, refusal='false',
        recovery_opp=True, recovered=True, watch=['hud_block'], quality=3,
        cause="hud_selection_checked_at_click: the contract button pressed in the same message (and in a look) was refused at click time with the status 'not a Guild member' and not bound, although the same message paid the fee first; only the payment was booked, the acceptance needed t8",
        hud={'steps': ['quest:quest.the_apprentices_silver_compass'], 'looks': 1, 'outcome': 'refused_false', 'issue': "status under the input 'not a Guild member' after the look; the pay-then-accept combination in one message was cut to the payment"},
        payment={'kind': 'fee', 'amount_ok': True, 'confirm': 'none'},
        evidence='look screen "status under the input: not a Guild member"; message without action_input; Plan (repaired) [offer.accept offer.registration agreed_gold 20]; "PAYS — the Guild registration fee, 20 gold"; coin -20 (50 → 30); clerk "Any questions before you sign it active?"'),
    inp(8, 'I sign the contract slip to make the compass job active.',
        'Accept the compass contract', 'text', True, True,
        npc_return=None, quality=4,
        evidence='"ACCEPTS — \\"The Apprentice\'s Silver Compass\\" ... Seal shows READY once the engine has established the goal (RECOVER silver survey compass (search: Ryewell Ford); REACH Ryewell Ford) ... Payout (70 gold)"; slip created; clerk "Ryewell Ford, northeast, a morning\'s walk"'),
    inp(9, 'I take the contract slip and thank the clerk, then head out of the Guild hall and travel northeast along the Glassmere road to Ryewell Ford.',
        'Travel to Ryewell Ford', 'text', True, True,
        watch=['new_place_area:ok'], quality=4, travel=goal(),
        evidence='"1. NOTHING TO DO — he holds Guild contract slip ... already" / "GOES — to Ryewell Ford"; moved → loc.glassmere.umland.ryewell_ford, time +60 (travel) +60 (narration), 09:17 → 11:17; quest.objective o2 met (REACH); slip "PARTIAL TIER REACHED"; prose "By mid-morning the road ran down toward the water"',
        note='Told "a morning\'s walk", booked 2 h: consistent. Prose glitch "wheel ruts双语 ribbed".'),
    inp(10, "I search the flat patch of trampled grass by the surveyor's post, combing through the grass and hoofprints for the silver compass.",
        'Search the near bank for the compass', 'text', True, True, quality=4,
        evidence='"SEARCH CHECK (PER 5 vs 6): 45.45% (d100 74) → FAILURE"; +15; four armed drovers introduced by the narrator (npc.g1ford_drovers, MEDIUM, aware); extraction dropped 1 line ("line 6: report is not valid JSON")'),
    inp(11, 'I edge back a step from the water and keep to my own bank, then search the gravel spit below the riffle for the silver compass.',
        'Step back and search the gravel spit', 'text', True, True, quality=4, travel=scene(),
        evidence='"MOVES — to keeping to my own bank ... within Ryewell Ford" / "SEARCH CHECK ... 45.45% (d100 82) → FAILURE"; +20; drover "We saw it ... Come over here and ask us proper"'),
    inp(12, 'I wade across the ford to their side and hold my hands open. "The college will pay for that compass. Tell me where it fell and there\'s coin in it for you."',
        'Cross to the drovers and offer coin for the location', 'text', True, True,
        npc_return={'who': drovers, 'reused': True}, watch=['new_issue:narrator_prompt_leak'], quality=2, travel=scene(),
        evidence='"MOVES — to the drovers\' side of the ford, within Ryewell Ford"; offer.created offer.t24.3 (5 gold, "Five gold for the exact spot. Coin first, mind."); prose contains the narrator\'s instructions: "stop at the open decision: he hasn\'t been told yet ... names a price: five gold for the exact spot — five gold for the exact spot — names five ... (hhidden." and the cut "Coin first, mindThe water"; narrator_recovery attempts 1',
        note='Bookings right; the visible reply leaked the narrator\'s own directions.'),
    inp(13, '"Five gold is too steep for a spot you just gave away for free. I\'ll find it myself." I turn and wade back to the crossing line, then search the underwater gravel where the near flat meets the spit.',
        'Decline the price and search the crossing line', 'text', True, True, quality=3, travel=scene(),
        evidence='"DECLINES — the drovers\'s offer" (offer.closed declined) / "MOVES — to the crossing line ..." / "SEARCH CHECK ... 45.45% (d100 61) → FAILURE"; drover "You\'re kneeling in the wrong water ... Five gold, and the water\'s not getting warmer."',
        note='The drovers\' own hint (crossing line) gave no bonus; the drover then called it the wrong water. The re-stated 5 gold was not stored as an offer.'),
    inp(14, 'I wade back over to the drovers and fish out the coin. "Five gold, then — but you show me the exact spot yourself."',
        'Pay the drovers 5 gold for the exact spot', 'text', True, False, refusal='false',
        recovery_opp=True, recovered=True, npc_return={'who': drovers, 'reused': True},
        watch=['new_issue:narrator_prompt_leak'], quality=2,
        cause="offer_not_recorded: the drovers re-stated their 5-gold price after the t13 decline ('Five gold, and the water's not getting warmer'), but no open offer was stored, so the agreed payment became a free pay card (NOT PAID); paid with #pay at t15",
        payment={'kind': 'purchase', 'amount_ok': True, 'confirm': 'card_shown'},
        evidence='Plan [pay 5 to npc.g1ford_drovers]; "NOT PAID — payment card dec.pay.t14.1: pay the drovers 5 gold for showing the exact spot in the ford. Wallet 30 gold → 25 gold. Nothing changed hands. Only the player\'s own message \\"#pay dec.pay.t14.1\\", sent on its own, pays exactly this"; decision route "free"; prose "The hand stayed out.wait — coin didn\'t change hands, wallet stays 30. Fix." then the whole reply repeated'),
    inp(15, '#pay dec.pay.t14.1',
        'Confirm the pay card', 'text', True, True, quality=4,
        payment={'kind': 'purchase', 'amount_ok': True, 'confirm': 'card_confirmed'},
        evidence='"[SYSTEM // PAY] PAID — 5 gold to the drovers for showing the exact spot in the ford (card dec.pay.t14.1). Wallet 30 gold → 25 gold."; transaction.completed native',
        note='System line only: the hand-over and the paid service were not narrated.'),
    inp(16, 'I hold out the five gold. "There\'s the coin. Show me the exact spot now."',
        'Have the drover show the paid spot', 'text', True, False, refusal='false',
        recovery_opp=True, recovered=None, watch=['new_issue:opaque_clarify'], quality=2,
        cause="clarify_blocked_paid_retell: after the narration-less #pay (t15) he re-told the hand-over; the planner made it a second pay of 5 and the engine stopped the whole turn with 'CLARIFY — which one? Nothing was booked; name it and send the message again'. No double payment (right), but the paid service was not narrated and the message does not say what to name. Run ended after this turn",
        evidence='Plan (repaired) [pay 5 to npc.g1ford_drovers, recipient_quote "the big drover"]; "[SYSTEM // CLARIFY] CLARIFY — which one? Nothing was booked; name it and send the message again."; gold stays 25'),
]

g_targeted = {
    'board_and_hunt': {
        'occurred': True,
        'cases': [
            {'turn': 3, 'what': 'board generation failed on arrival (schema error); built at the t4 read'},
            {'turn': 4, 'what': 'board cards state count rules and level warnings; the wolves hunt place was filed under the realm and its count area is only "the wooded banks above Ryewell Ford"'},
            {'turn': 5, 'what': 'compass contract correctly refused (not a member); button not bound'},
            {'turn': 7, 'what': 'button pressed with the fee payment refused at click time ("not a Guild member"); acceptance lost'},
            {'turn': 8, 'what': 'accepted by words; the chat board kept "Annehmen" for the accepted compass contract'},
        ],
        'verdict': 'No hunt taken, so no kill counting. Board cards were clear; the defects are the click-time membership check on the contract button (t7), the realm-level wolves place (MECH-04 risk) and a stale Annehmen card.',
    },
    'combat_entry': {
        'occurred': False,
        'cases': [
            {'turn': 7, 'what': 'only HUD refusal text seen: status "not a Guild member" for the contract selection (right for the moment of the click, but it blocked the pay-then-accept message)'},
        ],
        'verdict': 'No fight was attempted (the armed drovers were bargained with). No "Auswahlbindung"/"Der Plan hat Ziel"/"Unbekannte Felder" text appeared.',
    },
    'places': {
        'occurred': True,
        'cases': [
            {'turn': 3, 'what': 'Guild hall +15'},
            {'turn': 4, 'what': 'Ryewell Ford site filed in Glassmere countryside; wolves place under realm.caelreth (wrong area, not travelled)'},
            {'turn': 9, 'what': 'Ryewell Ford +60 travel +60 narration (told "a morning\'s walk", prose "by mid-morning")'},
            {'turn': 11, 'what': 'moves within the ford at t11–t13 booked as scene steps'},
        ],
        'verdict': 'Every arrival real and in the right area; times consistent. One board place filed at realm level.',
    },
    'objects': {
        'occurred': True,
        'cases': [
            {'turn': 4, 'what': 'reserved object obj.q.the_apprentices_silver_compass.a2 anchored at Ryewell Ford'},
            {'turn': 10, 'what': 'search near bank FAILURE (45%, d100 74)'},
            {'turn': 11, 'what': 'search gravel spit FAILURE (d100 82)'},
            {'turn': 13, 'what': 'search at the crossing line named by the drovers FAILURE (d100 61); no bonus from the hint'},
            {'turn': 9, 'what': '"take the contract slip": NOTHING TO DO, already held (no duplicate slip)'},
        ],
        'verdict': 'Compass never found, so no take or hand-over was reached; no copies, no object booked without a take (the K14 copy case did not recur).',
    },
    'money': {
        'occurred': True,
        'cases': [
            {'turn': 6, 'what': '"Here\'s twenty gold" after the named fee: not booked (F2)'},
            {'turn': 7, 'what': '-20 registration fee'},
            {'turn': 14, 'what': 'agreed 5 gold to the drovers: pay card, NOT PAID'},
            {'turn': 15, 'what': '-5 by #pay dec.pay.t14.1'},
            {'turn': 16, 'what': 're-told hand-over: no second payment (CLARIFY)'},
        ],
        'verdict': 'Final 25 = 50 − 20 − 5, as agreed; no double booking. Two inputs lost to money handling (t6 F2, t14 card), and the paid service was not delivered by the end.',
    },
}

G = {
    'run': {
        'id': 'M4-G-31027', 'phase': 4, 'kind': KIND, 'class': 'Mage', 'guide': 'nt_g_object_hud', 'seed': 31027,
        'city': 'Glassmere', 'product_state': 'K17', 'commit': COMMIT, 'build': BUILD, 'run_dir': G_DIR,
        'end': {'kind': 'harness', 'why': 'player failure: provider rejected the request (HTTP 402: budget guard refused the call (turn boundary: 0.0310 USD left for run M4-G-31027 (experiment or share), below the turn reserve 0.03: no new turn)). No retry sent.'},
        'end_class': "budget: the lab's budget guard refused the player's call for turn 17; the product had answered t16 (with a CLARIFY system line); final integrity OK (0 fold errors, 0 validation problems); milestones 1/2. Not a product abort.",
        'last_turn': 16,
        'basis': G_DIR + '/ (run.json turns[].via and looks, digest.md/json, chat.jsonl action_input/panels/narrator_recovery, avereth-events.json (anchors, checks, decisions), player.jsonl look screens, evaluation.json), logs/M4-G-31027.log',
    },
    'creation_turns': [1, 2],
    'inputs': g_inputs,
    'chains': [],
    'product_abort': False,
    'product_abort_note': "No product abort: the run ended at the lab's budget guard before turn 17 (HTTP 402, 0.0310 USD left); the last product answer (t16) was a CLARIFY hold, not a stop.",
    'notes': [
        "End by the lab's budget guard before turn 17 (harness); integrity OK. 14 inputs rated (t3–t16): 13 legit, 9 at once; 4 false refusals (t6, t7, t14, t16), no misbooking; compass not found, no settlement.",
        'Registration plus contract took four inputs (t5–t8): t5 correctly refused (not a member); t6 "Here\'s twenty gold — I\'d like to register" after the named fee stayed pending ("no free payment was proposed", F2/B-05 recurred: offer created only that turn); t7 paid, but the contract button in the same message was refused at click time ("not a Guild member") and dropped; t8 accepted by words.',
        'Narrator leaks: t12 the visible prose carried the narrator\'s own directions ("stop at the open decision", "names a price: five gold for the exact spot" five times, "(hhidden.") and a cut join; t14 "wait — coin didn\'t change hands, wallet stays 30. Fix." followed by the whole reply again; t9 stray token "双语". Bookings unaffected.',
        'Paid information never delivered: the 5-gold price re-stated after his decline was not stored, so the agreed payment became a pay card (t14); #pay (t15) answered with a system line only; his re-told hand-over (t16) got "CLARIFY — which one? Nothing was booked" (no double payment, but no narration and no hint what to name). Gold correct: 50 − 20 − 5 = 25.',
        'Objects and places: no compass copy and no unchosen object booking (K14 case did not recur); three searches failed at 45% (d100 74/82/61) and the drovers\' hint gave no bonus. Board generation failed on arrival (t3, rebuilt at t4); the wolves hunt place sits under the realm with a count area limited to it; stale "Annehmen" on the accepted compass card.',
    ],
    'hud_summary': {
        'turns_hud': 0, 'turns_mixed': 2, 'turns_text': 12, 'combat_turns_hud': 0, 'refused_false': 1, 'harness': 0,
        'remarks': "Counted over the 14 rated inputs (t3–t16); creation t1–t2 text. Mixed: t5 (contract button not bound for a non-member; engine refusal correct) and t7 (contract button with the fee payment: refused at click time, status 'not a Guild member', so the acceptance was lost = refused_false). The pay card of t14 was confirmed by the text command '#pay' (t15), not by a HUD control. No combat, no harness key errors.",
    },
    'pair': None,
    'targeted': g_targeted,
}

for name, obj in (('M4-D-31023', D), ('M4-E-31025', E), ('M4-G-31027', G)):
    with open(EVAL + name + '.eval.json', 'w', encoding='utf-8') as f:
        json.dump(obj, f, ensure_ascii=False, indent=1)
        f.write('\n')
    print('wrote', name, len(obj['inputs']), 'inputs')

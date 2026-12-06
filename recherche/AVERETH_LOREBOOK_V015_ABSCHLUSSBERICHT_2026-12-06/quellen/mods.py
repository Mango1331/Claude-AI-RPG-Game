# Changes to existing v0.14 entries for v0.15 (keys and content), applied by build.py.
# Each change is justified in the report (corpus fire counts on the selected corpus of 1,117 generations).
MODS = {
    # "court" fired in every Verdant Fang Court scene (realm name in the Lore Bridge); narrow legal phrases instead
    6: {'keys': ['law', 'city guard', 'guards', 'law court', 'court of law', 'magistrate', 'magistrates', 'crime',
                 'arrest', 'bounty', 'jurisdiction', 'trial']},
    # "wagon" fired in ordinary road scenes (30x) without any question of material culture
    8: {'keys': ['medieval', 'technology', 'communication', 'messenger', 'courier', 'long-distance travel', 'ship',
                 'teleportation']},
    # "academy" fired at Glassmere/Glimmerdeep sites and every Caelreth college scene (58x); the colleges card covers those
    20: {'keys': ['Skill Stone', 'learn skill', 'learning a skill', 'Skill Proficiency', 'skill training', 'teacher',
                  'magic school', 'training school', 'military academy', 'Skill Stone market', 'elite training']},
    # "beast" (74x) and "animal" (60x) fired in ordinary prose; the species cards now carry concrete creatures
    32: {'keys': ['monster ecology', 'fauna', 'wild monster', 'domesticated monster', 'tame monster', 'Monster population']},
}
REMOVE = []

# ---- content corrections after the contract/engine audit (product .286); IDs C*/S* are those of the report ----
def R(*pairs):
    return {'replace': list(pairs)}

CONTENT = {
    # S1: the engine header states the material culture every turn ("Setting: Western-fantasy medieval material culture …")
    0: R(("\n\nMaterial culture: Western-fantasy medieval with mana and high magic, not modern or industrial.", "")),
    # C9: Quests and Class/Evolution themes are the engine's (FREE HELP; contract: only CLASS EVOLVED grants a class)
    1: R(("historical event, Quest or Class/Evolution theme, invent it", "historical event or an NPC's request, invent it")),
    # S2: the engine header names letters and messengers for distance every turn
    8: R(("Ordinary long-distance communication uses letters, messengers, couriers and travelers. Magical", "Magical")),
    # N2: a class evolution grants no extra Skill (contract)
    20: R(("teachers, Skill Stones, rewards/Evolution, established self-development", "teachers, Skill Stones, rewards, established self-development")),
    # C2/C6/S11/S12: proof is what the engine names; one Guild settlement, no client bonus; private work is FREE HELP's
    # GPT-L15-02: Power Rank is the objective Evolution band, set by Level (canon, #11; engine rankOf), not fighting strength;
    # the engine's registration line adds that the crystal reads it ("measured strength"); +5 tokens against the candidate
    # (a longer draft with "the Guild measures it" pushed the Dungeon canon #35 out of one guild scene and was dropped)
    26: R(
        ("is a person's objective Evolution state, with or without membership; the Guild cannot grant it.", "is a person's objective Evolution band, set by Level, with or without membership; the Guild cannot grant it."),
        ("""1. TAKING at a Guild front desk makes it active.
2. THE WORK happens in the world; clients, witnesses and local authorities may inform, grant access, examine trophies and sign, seal or issue proof.
3. LOCAL CONFIRMATION IS PROOF, NOT COMPLETION: nobody outside the Guild closes a Guild contract or pays its reward.
4. TURN-IN: Alaric turns it in himself, with its proof, at the front desk of any branch (every human city and capital has one; branches share the rolls); the desk checks the proof, closes the contract and pays the posted reward. Reaching the city or finishing the work turns nothing in; only the turn-in makes it a completed Guild Quest for promotion.
5. PAYOUT: one fixed, guaranteed Guild payout (e.g. "6 silver"); anything variable, per unit or at the client's discretion is a separate client bonus, posted as such.
6. Registration and other Guild procedures are not contracts; registration costs the standard one-time fee of 2 silver at every branch. Work agreed directly with a person, without the Guild, is private: settled between them, with no Guild credit.""",
         """Taking it at a Guild front desk makes it active. Clients, witnesses and local authorities may inform and grant access, but nobody outside the Guild closes a contract or pays its reward. Alaric turns it in himself at the front desk of any branch (every human city and capital has one; branches share the rolls); the desk checks the proof the engine names for it, closes the contract and pays the Guild's settlement. Registration is no contract: it costs the standard one-time fee of 2 silver at every branch."""),
    ),
    # C3: registration always gives Novice; promotion is five full contracts of the current rank plus the Power Rank minimum
    27: R(
        ("have completed at least FIVE Guild Quests of their CURRENT Guild Rank. Example: Novice -> Proven requires E-rank plus 5 completed Novice Quests; Proven -> Veteran requires D-rank plus 5 Proven Quests. Evolution alone does not raise Guild Rank; the Quest count alone never bypasses the Power Rank.",
         "have completed at least FIVE Guild contracts of their CURRENT Guild Rank in full. Example: Novice -> Proven requires E-rank plus 5 completed Novice contracts; Proven -> Veteran requires D-rank plus 5 Proven contracts. Evolution alone does not raise Guild Rank; the contract count alone never bypasses the Power Rank."),
        ("""LATE ENTRY: a newcomer whose Power Rank and verified experience exceed Novice may take a formal placement examination. Passing it can waive the completed-Quest requirement for the initial placement, but never the Power-Rank minimum: a Level-20 E-rank newcomer may start as Proven, never as Veteran.

EXCEPTIONAL PROMOTION of an existing member may reduce the Quest count only for independently verifiable extraordinary achievement; the Power-Rank minimum stays absolute. Never describe""",
         """Every new member registers as Novice, whatever their Power Rank; there is no placement examination and no shortcut past the five contracts. Never describe"""),
    ),
    # C1/C5/C13/S13: a new board each Guild day, others never take his listings, the four objective kinds; the READS line governs
    28: R(
        ("Every active branch keeps AT LEAST FIVE available contracts for each Guild Rank it supports, mostly routine standing work (escorts, surveys, deliveries, procurement, pest control, investigation, security) rather than daily emergencies.",
         "Every active branch posts five contracts a day for each Guild Rank it supports, mostly routine standing work (hunts and culls, Dungeon clearances, reaching a place, recovering a thing) rather than daily emergencies."),
        ("The board changes once per in-world day, never as a full reroll: valid unresolved contracts stay; taken, completed, expired or withdrawn ones leave; new ones restore the minimum. Other adventurers take work, so an ignored contract can vanish, change or be resolved without Alaric; listings he has seen stay the same until they change for such a reason.",
         "A board holds for the Guild day. The first reading on a new day finds a new board; the notices nobody took have come down. Other adventurers have their own work and never take a listing Alaric is shown."),
        ("Listings show the Quest Rank, never a Recommended Level. When Alaric reads a board, describe only the listings at his own Guild Rank (a glance at the rest at most). When the engine block shows a board, its listings are the board: describe exactly those and invent no other official contract.",
         "Listings show the Quest Rank, never a level."),
    ),
    # C8: the example nearly copied the content Dungeon Mossback Warrens with a third level and D rank; S15: contract covers fees
    35: R(
        ("(Goblin Warrens F–D: scouts on the first level, warriors and shamans on the second, a champion on the third)",
         "(a spider nest F–D: young spinners near the mouth, hunters deeper, a brood mother at the bottom)"),
        (" A fee is paid only when Alaric agrees to pay it.", ""),
    ),
    # C7: LOOT after a fight is already credited by the engine
    37: R(("Do not auto-pick up, harvest, sell", "Beyond the engine's LOOT, do not auto-pick up, harvest, sell")),
    # C14/S21: leg events are the engine's PULSE
    41: R((" Encounter frequency reflects how busy and dangerous the route is, not the need to entertain Alaric every turn.", "")),
    # C10 (ENT-380: seeds change only on contradiction): purpose and pressures are fixed by lore.json and the SETTLEMENT line
    47: R((" and access to the wider kingdom — while giving it one local economic purpose and one local pressure only when play needs them.", " and access to the wider kingdom.")),
}

# C4: the engine offers and confirms class evolutions; the narrator generates no options (contract: only CLASS EVOLVED
# grants a class; ruleset 1 cannot evolve, state.js class.evolved). The two ruleset sentences stay (Patch 9A, legacy #class).
CONTENT[14] = {'content': """CLASS EVOLUTION [CANON FRAME]
Under the three-class rules (the engine's line for Alaric marks his class "(three-class rules)") Class Evolution is due at Power Rank milestones. Only F to E at Level 15 is implemented, through the engine's POSSIBLE CLASS and CLASS EVOLVED. In a campaign without that mark (begun with the five older Base Classes) the standard milestones are Levels 15/30/45/60/75/90 for E/D/C/B/A/S; there, too, nothing evolves until the engine block names it. Never invent options, acquired classes, traits, free Skills or free stats for him.

In the world, Evolutions are not a fixed prewritten tree: a path deepens from what a person actually trained, used and survived, stays recognizably descended from it, and a rare path needs rare established conditions."""}

# C11/C2/C6/S6/S7: the narrator never creates a tracked quest; NPC requests stay human story under FREE HELP
CONTENT[22] = {
    'keys': ['quest generation', 'generate a quest', 'new quest', 'quest offer', 'quest template', 'quest body', 'quest structure', 'mission structure'],
    'content': """QUEST GENERATION [GENERATION SCAFFOLD]
A request is not content vending: it begins because someone or some institution wants the world to differ from how it is now. Generate it from existing people, places, shortages, threats, obligations, trade, politics, ecology and earlier outcomes — never as a crisis manufactured because Alaric is present.

When an NPC asks for help, know silently: GIVER and STAKE (who, and why they care); CAUSE and how the giver knows; CAPABILITY GAP (why outside help); DESIRED END STATE; what the giver can realistically offer; and what changes on success, failure, refusal or delay. Do not pre-author every branch.

Guild contracts come only from the engine's board, with their Quest Rank, payout and proof. Never state a level for a contract or a job; the Guild speaks in Quest Ranks."""}

# C12/S9/S10
CONTENT[25] = R(
    ("earns no Guild credit unless the Guild evaluates or lists it.", "earns no Guild credit."),
    (" A Guild contract's posted reward is one fixed Guild payout, paid at a Guild front desk when the contract is turned in, never by the client in the field; whatever is variable, per unit or added by the client is the client's own.", ""),
    (" The Engine owns Quest XP and Level progression; never substitute a guessed XP amount.", ""),
)

for _uid, _m in CONTENT.items():
    MODS.setdefault(_uid, {})
    for _k, _v in _m.items():
        if _k == 'replace':
            MODS[_uid].setdefault('replace', []).extend(_v)
        else:
            MODS[_uid][_k] = _v

# ---- final pass (06.12.2026): user decision on report §10.1 — #15-#19 become world knowledge about fighting traditions ----
# keys: a class word with class/path/evolution, or "as a <Class>" (registration: "register me as a Rogue"); never the bare word
CLASS_LORE = {
15: dict(comment="CLASS LORE — Warriors", order=210,
 keys=["Warrior class", "Warrior path", "Warrior evolution", "as a Warrior"],
 content="""CLASS LORE — WARRIORS [WORLD KNOWLEDGE]
Warriors are the most common trained fighters: soldiers, guards, house sword-lines, mercenaries and monster hunters. Seasoned ones are known for what they kept doing: holding a line with shield and formation, mastering one weapon family, breaking lines with momentum, outlasting a stronger foe, turning force back with guard-breaking counters, or leading others, a name only those others can give. Valedorn drills in companies, Duskreach learns in garrisons and on hunts. A worn grip or an old wound says more than a title."""),
16: dict(comment="CLASS LORE — Mages", order=210,
 keys=["Mage class", "Mage path", "Mage evolution", "as a Mage"],
 content="""CLASS LORE — MAGES [WORLD KNOWLEDGE]
Mages shape mana by will and study. Many learn in Caelreth's colleges and mage houses, others from a single master, a few alone and badly. A mage is known for what they practised for years, not for one spell: a favoured element or force, wards and barriers, control of a battlefield and of space, casting on the move, or ritual and research. Tells: a focus never put down, ink on the fingers, a held breath before casting, grey exhaustion after heavy work."""),
17: dict(comment="CLASS LORE — Guardians and protectors", order=210,
 keys=["Guardian class", "Guardian path", "Guardian evolution", "as a Guardian"],
 content="""CLASS LORE — GUARDIANS AND PROTECTORS [WORLD KNOWLEDGE]
Protecting is a calling of its own: bodyguards, caravan and temple guards, wall wardens and shield-bearers who stand where others shelter. Seasoned protectors differ in how they protect: sheer endurance, keeping one charge alive, punishing whoever strikes past them, mastery of shield and armour, blocking a way, or wards for the few with magic. Their reputation rests on who came home, not on what they killed."""),
18: dict(comment="CLASS LORE — Rogues and duelists", order=210,
 keys=["Rogue class", "Rogue path", "Rogue evolution", "as a Rogue", "Duelist class", "Duelist path", "Duelist evolution", "as a Duelist", "fencing school", "fencing salle"],
 content="""CLASS LORE — ROGUES AND DUELISTS [WORLD KNOWLEDGE]
Light blades and footwork serve scouts, couriers, thief-takers, salle fencers, sellswords and thieves alike; the word "Rogue" says nothing about honesty. Seasoned ones are known for precision at weak points, slipping in and out of reach, counters and parries, feints and tempo, or a flurry of quick cuts. Caelreth and Valedorn keep fencing salles for the well-born; in Duskreach the same skills are learned in alleys, on patrol and in the hunt."""),
19: dict(comment="CLASS LORE — Archers, rangers and scouts", order=225,
 keys=["Ranger class", "Ranger path", "Ranger evolution", "as a Ranger", "archer evolution", "hunter evolution"],
 content="""CLASS LORE — ARCHERS, RANGERS AND SCOUTS [WORLD KNOWLEDGE]
Bows are everywhere: village hunters, Duskreach's lodges, border scouts and garrison archers. Seasoned shooters are known for long deliberate shots, shooting on the move, tracking and studying their quarry, volleys that keep heads down, or arrows and techniques learned from a teacher. In common speech a ranger is a scout or forest warden; animal companions and nature magic are rare paths, not what the word means."""),
}
for _uid, _d in CLASS_LORE.items():
    MODS.setdefault(_uid, {}).update(keys=_d['keys'], comment=_d['comment'], content=_d['content'], order=_d['order'])
